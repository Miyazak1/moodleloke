'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{randomUUID,createHash}=require('node:crypto');
const {chromium,expect}=require('../frontend/node_modules/@playwright/test');
const root=process.argv.find(a=>a.startsWith('--evidence-root='))?.slice(16);assert.ok(root&&path.isAbsolute(root));
const base=process.env.NONMATH_BROWSER_BASE_URL??'http://127.0.0.1:5196',api='http://127.0.0.1:3105';assert.equal(new URL(base).hostname,'127.0.0.1');assert.equal(new URL(base).port,'5196');
const retest=process.argv.includes('--retest=true'),httpFile=retest?'followup-topic-retest-http.json':'followup-matrix-http.json',expectedHttpCases=retest?2:70,expectedBrowserCases=retest?4:140;
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8')),http=read(httpFile),followHttp=process.argv.includes('--follow-http=true');assert.ok(followHttp?['running','pass'].includes(http.state):http.state==='pass');if(!followHttp)assert.equal(http.cases.length,expectedHttpCases);
const answers=new Map(read('fixture-answers.private.json').map(q=>[q.id,q.correctAnswer]));
const sha=file=>createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
const fixtureMeta=read(retest?'browser-fixtures-retest-meta.json':'browser-fixtures-meta.json');assert.equal(fixtureMeta.httpRunId,http.runId);
const binding={httpRunId:http.runId,fixtureRunId:fixtureMeta.runId,contentSha256:sha('content-v3/draft-import-payload.json'),frontendSha256:sha('frontend-dist/index.html'),backendImage:fs.readFileSync(path.join(root,'backend-image-id.txt'),'utf8').trim()};assert.equal(http.contentSha256,binding.contentSha256);
const resultName=retest?'followup-topic-retest-browser.json':'followup-matrix-browser.json',resultFile=path.join(root,resultName);
function safeError(error){const raw=String(error?.stack??error),message=raw.split('Call log:')[0],frames=raw.includes('Call log:')?raw.split(/\r?\n/).filter(line=>/^\s+at /.test(line)).join('\n'):'';return (message+frames).replace(/(authorization|cookie|set-cookie):[^\r\n]*/gi,'$1: [redacted]').replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,'[redacted-token]').slice(0,6000);}
let result={state:'running',scope:'real_local_browser_two_batches_no_api_mock',formalContentApproved:false,binding,expectedCases:expectedBrowserCases,cases:[]};
if(fs.existsSync(resultFile)){const prior=read(resultName);if(prior.error)prior.error=safeError(prior.error);if(process.argv.includes('--new-run=true')||prior.state==='failed'){fs.mkdirSync(path.join(root,'browser-runs'),{recursive:true});fs.writeFileSync(path.join(root,'browser-runs',randomUUID()+'.json'),JSON.stringify(prior,null,2),{flag:'wx'});}if(!process.argv.includes('--new-run=true')){assert.deepEqual(prior.binding,binding,'Source, runtime or HTTP run changed; provision fresh fixtures before a new browser run.');result={...prior,state:'running',error:undefined};}}
result.transportReadRetries=2;
const save=()=>fs.writeFileSync(resultFile,JSON.stringify(result,null,2));
const topics=['physics','chemistry'].flatMap(subject=>require('../docs/csca-'+subject+'-syllabus-2025.json').topics.filter(t=>!retest||t.code==='P-MODERN-002').map(t=>({subject,code:t.code})));
function currentHttp(){const state=read(httpFile);assert.equal(state.runId,http.runId);assert.equal(state.contentSha256,binding.contentSha256);assert.notEqual(state.state,'failed',state.error);return state;}
async function readyFixture(file){for(let i=0;i<3600;i++){currentHttp();if(fs.existsSync(path.join(root,file))){const fixture=read(file);if(fixture.httpRunId===http.runId&&fixture.fixtureRunId===fixtureMeta.runId)return fixture;}if(!followHttp)throw Error('Missing current fixture '+file);await new Promise(resolve=>setTimeout(resolve,500));}throw Error('Timed out waiting for HTTP fixture '+file);}
async function main(){
 const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
 const cases=['physics','chemistry'].flatMap(subject=>['en','zh'].flatMap(language=>topics.filter(t=>t.subject===subject).map(t=>({...t,language}))));
 try{async function worker(width){for(const {subject,code,language} of cases){
  const key=code+'-'+language+'-'+width;if(result.cases.some(c=>c.key===key))continue;
  const fixture=await readyFixture((retest?'retest-browser-':'browser-')+code+'-'+language+'-'+width+'.private.json');assert.equal(fixture.httpRunId,http.runId);
  const context=await browser.newContext({viewport:{width,height:width===393?852:1000},deviceScaleFactor:1});
  try{
   // Real login renews the 15-minute access token just before each independent case.
   const login=await context.request.post(api+'/api/v1/auth/login',{data:{email:fixture.email,password:fixture.password}});assert.ok(login.ok(),'Local fixture login failed: '+login.status());const auth=await login.json(),token=auth.tokens.accessToken;assert.ok(token);
   await context.addInitScript(({token,language})=>{localStorage.setItem('moodlelike.accessToken',token);localStorage.setItem('moodlelike.locale',language==='zh'?'zh-CN':'en');localStorage.setItem('moodlelike.localeSource','manual');},{token,language});
   const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',route=>{const url=new URL(route.request().url());return ['127.0.0.1','localhost'].includes(url.hostname)||url.protocol==='data:'?route.continue():route.abort();});
   const request=async(route,body)=>{const r=await context.request.fetch(api+route,{method:body?'POST':'GET',timeout:90000,maxRetries:body?0:2,headers:{authorization:'Bearer '+token},...(body?{data:body}:{})});assert.ok(r.ok(),key+' '+route+': '+r.status()+' '+await r.text());return r.json();};
   const launch=await request('/api/v1/agent/diagnostics/start',{subject,questionLanguage:language,clientRequestId:randomUUID()});
   const route='/api/v1/csca-special-practice/adaptive/rounds/',detail=await request(route+launch.roundId);assert.equal(detail.questions.length,20);
   const initialIds=new Set(detail.questions.map(q=>q.id));
   await page.goto(base+'/diagnostic?roundId='+launch.roundId,{waitUntil:'domcontentloaded'});await expect(page.locator('.diagnostic-question')).toBeVisible({timeout:30000});
   const longest=detail.questions.reduce((a,q,i)=>q.prompt.length>detail.questions[a].prompt.length?i:a,0);await page.locator('.diagnostic-question-navigation button').nth(longest).click();
   await expect(page.locator('.diagnostic-question h2')).toHaveText(detail.questions[longest].prompt,{timeout:15000});
   const sizes=[];async function inspect(phase){const size=await page.evaluate(()=>({width:innerWidth,document:document.documentElement.scrollWidth}));assert.ok(size.document<=width+1,key+' '+phase+' overflow '+JSON.stringify(size));assert.equal(await page.locator('.katex-error').count(),0);sizes.push({phase,...size});await page.screenshot({path:path.join(root,(retest?'retest-':'')+key+'-'+phase+'.png'),fullPage:true});}
   await inspect('diagnostic-question');
   for(let i=0;i<20;i++){
    await page.locator('.diagnostic-question-navigation button').nth(i).click();const q=detail.questions[i],correct=answers.get(q.id);assert.ok(correct);const chosen=q.topicCode===code?q.options.find(o=>o.id!==correct).id:correct;
    const button=page.locator('.diagnostic-options button').filter({has:page.locator('b').filter({hasText:new RegExp('^'+chosen+'$')})});await button.click();await expect(button).toHaveAttribute('aria-pressed','true');
   }
   await page.locator('.diagnostic-question .diagnostic-actions .primary').click();await expect(page.locator('.diagnostic-report')).toBeVisible({timeout:45000});
   const expectedCorrect=20-detail.questions.filter(q=>q.topicCode===code).length;await expect(page.locator('.diagnostic-metrics')).toContainText(expectedCorrect+'/20');
   await page.locator('.diagnostic-report details summary').click();await expect(page.locator('.diagnostic-review-question')).toHaveCount(20);await inspect('diagnostic-report');
   const startedResponse=page.waitForResponse(r=>r.url().endsWith('/api/v1/agent/free-practice/start')&&r.request().method()==='POST',{timeout:90000});
   await page.getByRole('button',{name:language==='zh'?'开始针对练习':'Start focused practice',exact:true}).click();const startedHttp=await startedResponse;assert.ok(startedHttp.ok(),key+' focus start failed');const first=await startedHttp.json();
   await expect(page).toHaveURL(/\/agent\?.*agentTaskType=free_practice/,{timeout:45000});await expect(page.locator('.agent-workspace')).toBeVisible({timeout:30000});
   const firstDetail=await request(route+first.roundId);assert.equal(firstDetail.questions.length,5);assert.ok(firstDetail.questions.every(q=>q.topicCode===code&&!initialIds.has(q.id)));await inspect('first-agent');
   const continueName=language==='zh'?'继续下一批':'Continue to the next set';
   async function answerBatch(batch){
    for(let i=0;i<5;i++){
     await expect(page.locator('.special-question-card .page-kicker')).toContainText(new RegExp('Q'+(i+1)+'\\s*/'),{timeout:20000});const correct=answers.get(batch.questions[i].id);assert.ok(correct);
     const button=page.locator('.special-answer-options button').filter({has:page.locator('b').filter({hasText:new RegExp('^'+correct+'$')})});await button.click();await expect(page.locator('.special-answer-result.correct')).toBeVisible({timeout:20000});
     await page.locator('.special-footer-primary').click();
    }
    await expect(page.getByRole('button',{name:continueName,exact:true}).first()).toBeVisible({timeout:45000});const report=await request(route+batch.round.id+'/report');assert.equal(report.summary.correctCount,5);assert.equal(report.summary.total,5);
    return report;
   }
   await answerBatch(firstDetail);await inspect('first-report');
   const continuedResponse=page.waitForResponse(r=>/\/api\/v1\/agent\/free-practice\/[^/]+\/continue$/.test(r.url())&&r.request().method()==='POST',{timeout:90000});await page.getByRole('button',{name:continueName,exact:true}).first().click();const continuedHttp=await continuedResponse;assert.ok(continuedHttp.ok(),key+' continue failed: '+continuedHttp.status());const next=await continuedHttp.json();
   assert.equal(next.batchIndex,2);assert.equal(next.journeyId,first.journeyId);assert.notEqual(next.roundId,first.roundId);await expect.poll(()=>new URL(page.url()).searchParams.get('agentRoundId'),{timeout:45000}).toBe(String(next.roundId));
   await expect(page.locator('.special-answer-options')).toBeVisible({timeout:30000});const nextDetail=await request(route+next.roundId);assert.equal(nextDetail.questions.length,5);assert.ok(nextDetail.questions.every(q=>q.topicCode===code));
   const used=new Set([...initialIds,...firstDetail.questions.map(q=>q.id)]);assert.ok(nextDetail.questions.every(q=>!used.has(q.id)),key+' repeated question in the next batch');assert.equal(new Set([...firstDetail.questions,...nextDetail.questions].map(q=>q.id)).size,10);
   if(retest)assert.ok([...firstDetail.questions,...nextDetail.questions].some(q=>q.id===http.revision.changedQuestionId),'The revised question must be exercised in the UI.');
   await inspect('second-agent');await answerBatch(nextDetail);await inspect('second-report');assert.deepEqual(errors,[],key+' browser exceptions');
   result.cases.push({key,subject,topicCode:code,language,width,diagnosticRoundId:launch.roundId,firstRoundId:first.roundId,nextRoundId:next.roundId,diagnosticCorrect:expectedCorrect,firstCorrect:5,nextCorrect:5,diagnosticIds:[...initialIds],firstBatchIds:firstDetail.questions.map(q=>q.id),secondBatchIds:nextDetail.questions.map(q=>q.id),answeredInBrowser:30,apiMocked:false,sizes});save();console.log('PASS '+key+': UI diagnostic, report, five answers, continue, five further answers');
  }finally{await context.close();}
 }}
 await Promise.all([worker(1440),worker(393)]);assert.equal(result.cases.length,expectedBrowserCases);const finalHttp=currentHttp();assert.equal(finalHttp.state,'pass');assert.equal(finalHttp.cases.length,expectedHttpCases);result.state='pass';save();
 }finally{await browser.close();}
}
main().catch(e=>{result.state='failed';result.error=safeError(e);save();console.error(result.error);process.exitCode=1;});
