'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{randomUUID,createHash}=require('node:crypto');
const {chromium,expect}=require('../frontend/node_modules/@playwright/test');
const root=process.argv.find(a=>a.startsWith('--evidence-root='))?.slice(16);assert.ok(root&&path.isAbsolute(root));
const base=process.env.NONMATH_BROWSER_BASE_URL??'http://127.0.0.1:5196';
const api={'http://127.0.0.1:5196':'http://127.0.0.1:3105','http://127.0.0.1:5197':'http://127.0.0.1:3106','http://127.0.0.1:5198':'http://127.0.0.1:3107','http://127.0.0.1:5199':'http://127.0.0.1:3108'}[base];
assert.ok(typeof api==='string');
const sampleArg=process.argv.find(a=>a.startsWith('--sample-topics='));
const sample=sampleArg?new Set(sampleArg.slice('--sample-topics='.length).split(',')):null;
const retest=process.argv.includes('--retest=true'),httpFile=retest?'followup-topic-retest-http.json':'followup-matrix-http.json',expectedHttpCases=retest?2:70,expectedBrowserCases=sample?sample.size*4:retest?4:140;
assert.ok(!sample||!retest);
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8')),http=read(httpFile),followHttp=process.argv.includes('--follow-http=true');assert.ok(followHttp?['running','pass'].includes(http.state):http.state==='pass');if(!followHttp)assert.equal(http.cases.length,expectedHttpCases);
const medium=process.argv.includes('--physics-medium');
const chemistry=process.argv.includes('--chemistry-three-sets');
const threeSets=chemistry||process.argv.includes('--physics-three-sets');
const field=chemistry?'chemistryThreeSets':'physicsThreeSets';
const revisedIds=new Map(),revisedContent=new Map();
if(threeSets){
 const pack=read('content-v3/reviewed-pack.json');
 assert.equal(require('./nonmath-acceptance-size.cjs').acceptanceSize(pack),chemistry?577:492);
 assert.ok(!medium&&sample&&[...sample].every(code=>pack[field].topicCodes.includes(code)));
 if(chemistry&&pack.chemistryReview){
   for(const r of http.verifiedInventory)if(pack.chemistryReview.keys.includes(r.key))revisedIds.set(r.questionId,r.key);
   assert.equal(revisedIds.size,pack.chemistryReview.keys.length);
   for(const [id,key] of revisedIds)revisedContent.set(id,pack.items.find(q=>q.key===key));
 }
}
const mediumIds=new Map();
if(medium){
 const pack=read('content-v3/reviewed-pack.json');
 assert.equal(require('./nonmath-acceptance-size.cjs').acceptanceSize(pack),411);
 assert.deepEqual([...sample].sort(),[...pack.physicsMedium.topicCodes].sort());
 for(const entry of http.verifiedInventory)if(pack.physicsMedium.keys.includes(entry.key))mediumIds.set(entry.questionId,entry.key);
 assert.equal(mediumIds.size,10);
}
const answers=new Map(read('fixture-answers.private.json').map(q=>[q.id,q.correctAnswer]));
const sha=file=>createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
const fixtureMeta=read(retest?'browser-fixtures-retest-meta.json':'browser-fixtures-meta.json');assert.equal(fixtureMeta.httpRunId,http.runId);
const frontendIndex=process.env.NONMATH_FRONTEND_DIST
 ? path.join(process.env.NONMATH_FRONTEND_DIST,'index.html') : path.join(root,'frontend-dist/index.html');
const binding={httpRunId:http.runId,fixtureRunId:fixtureMeta.runId,contentSha256:sha('content-v3/draft-import-payload.json'),frontendSha256:createHash('sha256').update(fs.readFileSync(frontendIndex)).digest('hex'),backendImage:fs.readFileSync(path.join(root,'backend-image-id.txt'),'utf8').trim()};assert.equal(http.contentSha256,binding.contentSha256);
if(sample)binding.sampleTopics=[...sample].sort();
if(threeSets)binding[field]=true;
const resultName=sample?'followup-sample-browser.json':retest?'followup-topic-retest-browser.json':'followup-matrix-browser.json',resultFile=path.join(root,resultName);
function safeError(error){const raw=String(error?.stack??error),message=raw.split('Call log:')[0],frames=raw.includes('Call log:')?raw.split(/\r?\n/).filter(line=>/^\s+at /.test(line)).join('\n'):'';return (message+frames).replace(/(authorization|cookie|set-cookie):[^\r\n]*/gi,'$1: [redacted]').replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,'[redacted-token]').slice(0,6000);}
let result={state:'running',scope:threeSets?'real_local_browser_three_batches_no_api_mock':'real_local_browser_two_batches_no_api_mock',formalContentApproved:false,binding,expectedCases:expectedBrowserCases,cases:[]};
if(fs.existsSync(resultFile)){const prior=read(resultName);if(prior.error)prior.error=safeError(prior.error);if(process.argv.includes('--new-run=true')||prior.state==='failed'){fs.mkdirSync(path.join(root,'browser-runs'),{recursive:true});fs.writeFileSync(path.join(root,'browser-runs',randomUUID()+'.json'),JSON.stringify(prior,null,2),{flag:'wx'});}if(!process.argv.includes('--new-run=true')){assert.deepEqual(prior.binding,binding,'Source, runtime or HTTP run changed; provision fresh fixtures before a new browser run.');result={...prior,state:'running',error:undefined};}}
result.transportReadRetries=2;
const save=()=>fs.writeFileSync(resultFile,JSON.stringify(result,null,2));
const topics=['physics','chemistry'].flatMap(subject=>require('../docs/csca-'+subject+'-syllabus-2025.json').topics.filter(t=>sample?sample.has(t.code):!retest||t.code==='P-MODERN-002').map(t=>({subject,code:t.code})));
assert.equal(topics.length*4,expectedBrowserCases,'Unknown sample topic');
function currentHttp(){const state=read(httpFile);assert.equal(state.runId,http.runId);assert.equal(state.contentSha256,binding.contentSha256);assert.notEqual(state.state,'failed',state.error);return state;}
async function readyFixture(file){
 for(let i=0;i<3600;i++){
  // Windows can briefly see an empty bind-mounted file while the HTTP worker is saving a case.
  let state,fixture;
  try{
   state=currentHttp();
   if(fs.existsSync(path.join(root,file)))fixture=read(file);
  }catch(err){
   if(!followHttp||!(err instanceof SyntaxError)||i>=3599)throw err;
  }
  if(fixture?.httpRunId===http.runId&&fixture.fixtureRunId===fixtureMeta.runId)return fixture;
  if(!followHttp||state?.state==='pass'&&!fs.existsSync(path.join(root,file)))throw Error('Missing current fixture '+file);
  await new Promise(resolve=>setTimeout(resolve,500));
 }
 throw Error('Timed out waiting for HTTP fixture '+file);
}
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
   await page.route(url=>!['127.0.0.1','localhost'].includes(url.hostname)&&url.protocol!=='data:',route=>route.abort());
   const request=async(route,body)=>{const r=await context.request.fetch(api+route,{method:body?'POST':'GET',timeout:90000,maxRetries:body?0:2,headers:{authorization:'Bearer '+token},...(body?{data:body}:{})});assert.ok(r.ok(),key+' '+route+': '+r.status()+' '+await r.text());return r.json();};
   const launch=await request('/api/v1/agent/diagnostics/start',{subject,questionLanguage:language,clientRequestId:randomUUID()});
   const route='/api/v1/csca-special-practice/adaptive/rounds/',detail=await request(route+launch.roundId);assert.equal(detail.questions.length,20);
   const initialIds=new Set(detail.questions.map(q=>q.id));
   const rejected=[];
   const noteFailure=req=>rejected.push([req.method(),new URL(req.url()).pathname,req.failure()?.errorText]);
   const noteResponse=res=>{if(res.status()>=400)rejected.push([res.request().method(),new URL(res.url()).pathname,res.status()]);};
   page.on('requestfailed',noteFailure);
   page.on('response',noteResponse);
   await page.goto(base+'/diagnostic?roundId='+launch.roundId,{waitUntil:'domcontentloaded'});
   async function expectPage(selector,step){
    try{
     await expect(page.locator(selector)).toBeVisible({timeout:30000});
    }catch(error){
     await page.screenshot({path:path.join(root,key+'-'+step+'-load-failure.png')}).catch(()=>{});
     throw new Error(key+' '+step+' '+new URL(page.url()).pathname+' '+JSON.stringify({rejected,errors})+' '+error.message);
    }
   }
   await expectPage('.diagnostic-question','diagnostic');
   const longest=detail.questions.reduce((a,q,i)=>q.prompt.length>detail.questions[a].prompt.length?i:a,0);await page.locator('.diagnostic-question-navigation button').nth(longest).click();
   await expect(page.locator('.diagnostic-question h2')).toHaveText(detail.questions[longest].prompt,{timeout:15000});
   const sizes=[];async function inspect(phase,id){const size=await page.evaluate(()=>({width:innerWidth,document:document.documentElement.scrollWidth}));assert.ok(size.document<=width+1,key+' '+phase+' overflow '+JSON.stringify(size));assert.equal(await page.locator('.katex-error').count(),0);if(id===undefined)sizes.push({phase,...size});else revisedViews.push({id,phase,...size});await page.screenshot({path:path.join(root,(retest?'retest-':'')+key+'-'+phase+'.png'),fullPage:true});}
   const revisedViews=[],verifiedReports=[];
   function verifyRevisions(report){
     for(const item of report.items){
       const revised=revisedContent.get(item.id);
       if(!revised)continue;
       const original=revised.localizations[language];
       for(const field of ['prompt','explanation','correctAnswer','options'])assert.deepEqual(item[field],original[field],key+' '+field+' '+revised.key);
       verifiedReports.push(revised.key);
     }
   }
   async function inspectRevision(q,phase){
     const target=revisedIds.get(q.id);
     if(!target)return;
     const name=target+'-'+phase;
     await inspect(name,q.id);
   }
   await inspect('diagnostic-question');
   for(let i=0;i<20;i++){
    await page.locator('.diagnostic-question-navigation button').nth(i).click();const q=detail.questions[i],correct=answers.get(q.id);assert.ok(correct);const chosen=q.topicCode===code?q.options.find(o=>o.id!==correct).id:correct;
    if(revisedIds.has(q.id)&&q.topicCode===code)await inspectRevision(q,'diagnostic');
    const button=page.locator('.diagnostic-options button').filter({has:page.locator('b').filter({hasText:new RegExp('^'+chosen+'$')})});await button.click();await expect(button).toHaveAttribute('aria-pressed','true');
   }
   await page.locator('.diagnostic-question .diagnostic-actions .primary').click();await expect(page.locator('.diagnostic-report')).toBeVisible({timeout:45000});
   const expectedCorrect=20-detail.questions.filter(q=>q.topicCode===code).length;await expect(page.locator('.diagnostic-metrics')).toContainText(expectedCorrect+'/20');
   await page.locator('.diagnostic-report details summary').click();await expect(page.locator('.diagnostic-review-question')).toHaveCount(20);await inspect('diagnostic-report');
   if(revisedIds.size)verifyRevisions(await request(route+launch.roundId+'/report'));
   const startedResponse=page.waitForResponse(r=>r.url().endsWith('/api/v1/agent/free-practice/start')&&r.request().method()==='POST',{timeout:90000});
   await page.getByRole('button',{name:language==='zh'?'开始针对练习':'Start focused practice',exact:true}).click();const startedHttp=await startedResponse;assert.ok(startedHttp.ok(),key+' focus start failed');const first=await startedHttp.json();
   await expect(page).toHaveURL(/\/agent\?.*agentTaskType=free_practice/,{timeout:45000});await expectPage('.agent-workspace','agent');
   const firstDetail=await request(route+first.roundId);assert.equal(firstDetail.questions.length,5);assert.ok(firstDetail.questions.every(q=>q.topicCode===code&&!initialIds.has(q.id)));await inspect('first-agent');
   const continueName=language==='zh'?'继续下一批':'Continue to the next set';
   const positions=[];
   async function answerBatch(batch){
    for(let i=0;i<batch.questions.length;i++){
     await expect(page.locator('.special-question-card .page-kicker')).toContainText(new RegExp('Q'+(i+1)+'\\s*/'),{timeout:20000});const correct=answers.get(batch.questions[i].id);assert.ok(correct);
     const mediumKey=mediumIds.get(batch.questions[i].id);
     if(medium||threeSets){
       const position=await page.locator('.special-question-card .student-question-prompt').evaluate(stem=>{
         const pane=stem.closest('.agent-task-rail-body');
         const top=stem.getBoundingClientRect().top;
         return {top,bar:pane.querySelector('.special-taking-bar').getBoundingClientRect().bottom,
           bottom:Math.min(pane.getBoundingClientRect().bottom,pane.querySelector('.special-taking-footer').getBoundingClientRect().top),
           overflow:stem.scrollWidth-stem.clientWidth};
       });
       assert.ok(position.top>=position.bar-1&&position.top+16<=position.bottom&&position.overflow<=1,
         key+' stem outside reading area '+JSON.stringify(position));
       positions.push({id:batch.questions[i].id,...position});
     }
     if(revisedIds.has(batch.questions[i].id)){
       await expect(page.locator('.special-answer-options button')).toHaveCount(4);
       await inspectRevision(batch.questions[i],'prompt');
     }
     if(mediumKey){
      const stem=page.locator('.special-question-card .student-question-prompt');
      await expect(stem).toBeVisible();
      // Read each KaTeX span once via its TeX annotation, not the duplicated MathML and visual DOM.
      const rendered=await stem.evaluate(el=>{
        const copy=el.cloneNode(true);
        for(const math of copy.querySelectorAll('.katex')){
          const tex=math.querySelector('annotation')?.textContent;
          if(!tex)throw Error('Formula without source');
          math.replaceWith(tex.replace(/\\displaystyle/g,'').replace(/\\frac\{(\d+)\}\{(\d+)\}/g,'$1/$2'));
        }
        return copy.textContent;
      });
      const normalize=s=>s.replace(/[\s\u200b]/g,'').replace(/−/g,'-').replace(/\\cdot/g,'·');
      assert.equal(normalize(rendered),normalize(batch.questions[i].prompt));
      assert.equal(await page.locator('.special-answer-options button').count(),4);
      await inspect(mediumKey+'-prompt');
     }
     const button=page.locator('.special-answer-options button').filter({has:page.locator('b').filter({hasText:new RegExp('^'+correct+'$')})});await button.click();await expect(page.locator('.special-answer-result.correct')).toBeVisible({timeout:20000});
     if(mediumKey)await inspect(mediumKey+'-solution');
     if(revisedIds.size)await inspectRevision(batch.questions[i],'solution');
     await page.locator('.special-footer-primary').click();
    }
    await expect(page.getByRole('button',{name:continueName,exact:true}).first()).toBeVisible({timeout:45000});const report=await request(route+batch.round.id+'/report');assert.equal(report.summary.correctCount,batch.questions.length);assert.equal(report.summary.total,batch.questions.length);
    if(revisedIds.size)verifyRevisions(report);
    return report;
   }
   await answerBatch(firstDetail);await inspect('first-report');
   const continuedResponse=page.waitForResponse(r=>/\/api\/v1\/agent\/free-practice\/[^/]+\/continue$/.test(r.url())&&r.request().method()==='POST',{timeout:90000});await page.getByRole('button',{name:continueName,exact:true}).first().click();const continuedHttp=await continuedResponse;assert.ok(continuedHttp.ok(),key+' continue failed: '+continuedHttp.status());const next=await continuedHttp.json();
   assert.equal(next.batchIndex,2);assert.equal(next.journeyId,first.journeyId);assert.notEqual(next.roundId,first.roundId);await expect.poll(()=>new URL(page.url()).searchParams.get('agentRoundId'),{timeout:45000}).toBe(String(next.roundId));
   await expect(page.locator('.special-answer-options')).toBeVisible({timeout:30000});const nextDetail=await request(route+next.roundId);assert.equal(nextDetail.questions.length,5);assert.ok(nextDetail.questions.every(q=>q.topicCode===code));
   const used=new Set([...initialIds,...firstDetail.questions.map(q=>q.id)]);assert.ok(nextDetail.questions.every(q=>!used.has(q.id)),key+' repeated question in the next batch');assert.equal(new Set([...firstDetail.questions,...nextDetail.questions].map(q=>q.id)).size,10);
   if(retest)assert.ok([...firstDetail.questions,...nextDetail.questions].some(q=>q.id===http.revision.changedQuestionId),'The revised question must be exercised in the UI.');
   const settlement=medium?page.waitForResponse(r=>r.request().method()==='POST'&&
     r.url().endsWith('/api/v1/agent/practice-rounds/'+next.roundId+'/settle')&&r.ok(),{timeout:90000}):null;
   settlement?.catch(()=>{}); // answerBatch can fail before we await the response
   await inspect('second-agent');await answerBatch(nextDetail);await inspect('second-report');
   const extra=revisedIds.size?{revisedViews,verifiedReports}:{};
   if(threeSets){
    const continued=page.waitForResponse(r=>r.url().endsWith('/api/v1/agent/free-practice/'+next.artifactId+'/continue')&&r.request().method()==='POST',{timeout:90000});
    await page.getByRole('button',{name:continueName,exact:true}).first().click();
    const response=await continued;
    assert.ok(response.ok(),key+' third batch failed '+response.status());
    const third=await response.json();
    assert.equal(third.batchIndex,3);
    assert.equal(third.journeyId,first.journeyId);
    await expect.poll(()=>new URL(page.url()).searchParams.get('agentRoundId'),{timeout:45000}).toBe(String(third.roundId));
    await expect(page.locator('.special-answer-options')).toBeVisible({timeout:30000});
    const more=await request(route+third.roundId);
    assert.equal(more.questions.length,5);
    assert.ok(more.questions.every(q=>q.topicCode===code));
    const all=[...detail.questions,...firstDetail.questions,...nextDetail.questions,...more.questions];
    assert.equal(new Set(all.map(q=>q.id)).size,35);
    assert.equal(new Set(all.map(q=>q.prompt.normalize('NFKC').replace(/\s/g,''))).size,35);
    await inspect('third-agent');
    await answerBatch(more);
    await inspect('third-report');
    assert.equal(positions.length,15);
    Object.assign(extra,{positions,thirdRoundId:third.roundId,thirdBatchIds:more.questions.map(q=>q.id),thirdCorrect:5});
   }
   if(medium){
    // Two items per topic, explicitly requested after completing both ordinary batches.
    await settlement; // The report already starts settlement. Do not race it.
    const third=await request('/api/v1/agent/free-practice/'+next.artifactId+'/continue',{
      clientRequestId:randomUUID(),subject,questionLanguage:language,questionCount:2,practiceMode:'single_topic',
      difficulty:'medium',focusTopicId:nextDetail.questions[0].topicId
    });
    assert.equal(third.batchIndex,3);
    const more=await request(route+third.roundId);
    const seen=new Set([...used,...nextDetail.questions.map(q=>q.id)]);
    assert.equal(more.questions.length,2);
    assert.ok(more.questions.every(q=>mediumIds.has(q.id)&&q.topicCode===code&&!seen.has(q.id)));
    assert.ok(third.route.startsWith('/agent?'));
    await page.goto(base+third.route,{waitUntil:'domcontentloaded'});
    await answerBatch(more);
    extra.mediumKeys=more.questions.map(q=>mediumIds.get(q.id));
    assert.equal(new Set(extra.mediumKeys).size,2);
    extra.mediumRoundId=third.roundId;
    assert.equal(positions.length,12);
    extra.positions=positions;
   }
   assert.deepEqual(errors,[],key+' browser exceptions');
   result.cases.push({key,subject,topicCode:code,language,width,diagnosticRoundId:launch.roundId,firstRoundId:first.roundId,nextRoundId:next.roundId,diagnosticCorrect:expectedCorrect,firstCorrect:5,nextCorrect:5,diagnosticIds:[...initialIds],firstBatchIds:firstDetail.questions.map(q=>q.id),secondBatchIds:nextDetail.questions.map(q=>q.id),answeredInBrowser:threeSets?35:medium?32:30,apiMocked:false,sizes,...extra});save();console.log('PASS '+key+': UI diagnostic, report and '+(threeSets?'three':'two')+' batches');
  }finally{await context.close();}
 }}
 await Promise.all([worker(1440),worker(393)]);assert.equal(result.cases.length,expectedBrowserCases);
 if(followHttp)await expect.poll(()=>currentHttp().state,{timeout:1800000,intervals:[1000,3000]}).toBe('pass');
 const finalHttp=currentHttp();assert.equal(finalHttp.state,'pass');assert.equal(finalHttp.cases.length,expectedHttpCases);result.state='pass';save();
 }finally{await browser.close();}
}
main().catch(e=>{result.state='failed';result.error=safeError(e);save();console.error(result.error);process.exitCode=1;});
