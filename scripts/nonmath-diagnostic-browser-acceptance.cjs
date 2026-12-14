'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{randomUUID}=require('node:crypto');
const {chromium,expect}=require('../frontend/node_modules/@playwright/test');
const root=process.argv.find(a=>a.startsWith('--evidence-root='))?.slice(16);assert.ok(root&&path.isAbsolute(root));
const base=process.env.NONMATH_BROWSER_BASE_URL??'http://127.0.0.1:5194',api='http://127.0.0.1:3104';
assert.equal(new URL(base).hostname,'127.0.0.1');assert.ok(['5194','5195'].includes(new URL(base).port));
const answers=new Map(JSON.parse(fs.readFileSync(path.join(root,'fixture-answers.private.json'),'utf8')).map(q=>[q.id,q.correctAnswer]));
const result={state:'running',scope:'real_local_browser_with_engineering_fixtures_no_mock_api',formalContentApproved:false,cases:[]};
async function main(){
 const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
 try{for(const width of [1440,393])for(const subject of ['physics','chemistry'])for(const language of ['en','zh']){
  const key=subject+'-'+language+'-'+width,fixture=JSON.parse(fs.readFileSync(path.join(root,'browser-fixture-'+subject+'-'+language+'.private.json'),'utf8'));
  const context=await browser.newContext({viewport:{width,height:width===393?852:1000},deviceScaleFactor:1});
  await context.addInitScript(({token,language})=>{localStorage.setItem('moodlelike.accessToken',token);localStorage.setItem('moodlelike.locale',language==='zh'?'zh-CN':'en');localStorage.setItem('moodlelike.localeSource','manual');},{token:fixture.token,language});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{const url=new URL(route.request().url());return ['127.0.0.1','localhost'].includes(url.hostname)||url.protocol==='data:'?route.continue():route.abort();});
  const request=async(route,body)=>{const r=await context.request.fetch(api+route,{method:body?'POST':'GET',headers:{authorization:'Bearer '+fixture.token},...(body?{data:body}:{})});assert.ok(r.ok(),route+': '+r.status()+' '+await r.text());return r.json();};
  const launch=await request('/api/v1/agent/diagnostics/start',{subject,questionLanguage:language,clientRequestId:randomUUID()});
  const detail=await request('/api/v1/csca-special-practice/adaptive/rounds/'+launch.roundId);assert.equal(detail.questions.length,20);
  await page.goto(base+'/diagnostic?roundId='+launch.roundId,{waitUntil:'domcontentloaded'});
  await expect(page.locator('.diagnostic-question')).toBeVisible({timeout:30000});
  const longest=detail.questions.reduce((a,q,i)=>q.prompt.length>detail.questions[a].prompt.length?i:a,0);
  await page.locator('.diagnostic-question-navigation button').nth(longest).click();
  await expect(page.locator('.diagnostic-question h2')).toHaveText(detail.questions[longest].prompt,{timeout:15000});
  const topicLabel=await page.locator('.diagnostic-question small').innerText();
  if(language==='en'){assert.notEqual(topicLabel,detail.questions[longest].topicCode);assert.ok(!/[\u3400-\u9fff]/.test(topicLabel));}
  await page.screenshot({path:path.join(root,key+'-question.png'),fullPage:true});
  const overflow=()=>page.evaluate(()=>({width:innerWidth,document:document.documentElement.scrollWidth}));
  const questionSize=await overflow();assert.ok(questionSize.document<=width+1,key+' question horizontal overflow '+JSON.stringify(questionSize));
  const focusCode=subject==='physics'?'P-MECH-001':'C-BASIC-001';
  for(let i=0;i<20;i++){
   await page.locator('.diagnostic-question-navigation button').nth(i).click();
   const q=detail.questions[i],correct=answers.get(q.id);assert.ok(correct);
   const selected=q.topicCode===focusCode?q.options.find(o=>o.id!==correct).id:correct;
   const button=page.locator('.diagnostic-options button').filter({has:page.locator('b').filter({hasText:new RegExp('^'+selected+'$')})});
   await button.click();await expect(button).toHaveAttribute('aria-pressed','true');
  }
  await page.locator('.diagnostic-question .diagnostic-actions .primary').click();
  await expect(page.locator('.diagnostic-report')).toBeVisible({timeout:45000});
  await expect(page.locator('.diagnostic-metrics')).toContainText('18/20');
  await page.locator('.diagnostic-report details summary').click();await expect(page.locator('.diagnostic-review-question')).toHaveCount(20);
  assert.equal(await page.locator('.katex-error').count(),0);
  const reportSize=await overflow();assert.ok(reportSize.document<=width+1,key+' report horizontal overflow '+JSON.stringify(reportSize));
  await page.screenshot({path:path.join(root,key+'-report.png'),fullPage:true});
  const focus=page.getByRole('button',{name:language==='zh'?'开始针对练习':'Start focused practice',exact:true});
  await expect(focus).toBeEnabled({timeout:30000});await focus.click();
  await expect(page).toHaveURL(/\/agent\?.*agentTaskType=free_practice/,{timeout:45000});
  await expect(page.locator('.agent-workspace')).toBeVisible({timeout:30000});
  const grade=page.locator('.agent-workspace .page-kicker').filter({hasText:/Q\d/}).first();
  if(language==='zh')await expect(grade).toContainText(/基础|中等|较难/);else await expect(grade).toContainText(/Core|Medium|Advanced|Challenge|Basic|Hard/i);
  const roundId=Number(new URL(page.url()).searchParams.get('agentRoundId'));const practice=await request('/api/v1/csca-special-practice/adaptive/rounds/'+roundId);assert.equal(practice.questions.length,5);assert.equal(practice.session.mode,'practice');assert.ok(practice.questions.every(q=>q.topicCode===focusCode));
  const agentSize=await overflow();assert.ok(agentSize.document<=width+1,key+' Agent horizontal overflow '+JSON.stringify(agentSize));
  await page.screenshot({path:path.join(root,key+'-agent.png'),fullPage:true});
  assert.deepEqual(errors,[],key+' browser exceptions');
  result.cases.push({key,subject,language,width,diagnosticRoundId:launch.roundId,agentRoundId:roundId,answeredInBrowser:20,reportCorrect:18,practiceQuestionCount:5,questionSize,reportSize,agentSize,apiMocked:false});
  fs.writeFileSync(path.join(root,'browser-acceptance.json'),JSON.stringify(result,null,2));console.log('PASS '+key+': real answers, report and focused Agent handoff');await context.close();
 }
 result.state='pass';fs.writeFileSync(path.join(root,'browser-acceptance.json'),JSON.stringify(result,null,2));}
 finally{await browser.close();}
}
main().catch(e=>{result.state='failed';result.error=e.stack??String(e);fs.writeFileSync(path.join(root,'browser-acceptance.json'),JSON.stringify(result,null,2));console.error(e);process.exitCode=1;});
