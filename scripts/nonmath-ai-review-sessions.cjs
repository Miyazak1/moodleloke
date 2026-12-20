'use strict';
// Exercise every reviewed question in both languages, including surplus rows
// never picked in a two-batch adaptive run. Only the isolated acceptance stack.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash, randomUUID } = require('node:crypto');
const db = new URL(process.env.DATABASE_URL);
assert.equal(db.hostname, 'db');
assert.equal(db.pathname, '/moodlelike_nonmath_followup_acceptance');
assert.equal(process.env.NONMATH_DIAGNOSTIC_LOCAL_ACCEPTANCE, '1');
const read = name => fs.readFileSync('/evidence/'+name, 'utf8');
const h = JSON.parse(read('followup-matrix-http.json'));
if(process.argv.includes('--use-verified-inventory')){
  assert.ok(['running','pass'].includes(h.state));
  assert.ok([492,577].includes(h.verifiedInventory.length));
  assert.ok(h.steps.some(s=>s.startsWith('all '+h.verifiedInventory.length+' stored bilingual pairs')));
}else{
  assert.equal(h.state, 'pass');
  assert.equal(h.cases.length, 70);
}
assert.equal(h.formalContentApproved, false);
assert.equal(h.contentSha256,createHash('sha256').update(read('content-v3/draft-import-payload.json')).digest('hex'));
const {topics} = JSON.parse(read('content-v3/draft-import-payload.json'));
const pack=JSON.parse(read('content-v3/reviewed-pack.json'));
const {items}=pack;
const expectedCount=require('./nonmath-acceptance-size.cjs').acceptanceSize(pack);
const questions = new Map(h.verifiedInventory.map(r=>[r.questionId,items.find(i=>i.key===r.key)]));
assert.equal(questions.size,expectedCount);
assert.ok([...questions.values()].every(i=>i.engineeringTestOnly&&!i.studentPublicationAllowed));
const result = {runId:randomUUID(),httpRunId:h.runId,contentSha256:h.contentSha256,formalPublicationAllowed:false,cases:[]};
const allOptions=process.argv.includes('--all-options');
function checkPublicFields(data){
  assert.doesNotMatch(JSON.stringify(data),/"(?:optionMetadata|distractorIntent|misconceptionTags|misconceptions|distractorReviewSha256)"\s*:/);
}
const { PrismaClient }=require('/app/backend/node_modules/@prisma/client');
const prisma=new PrismaClient();
let token;
async function call(route, body, method=body?'POST':'GET'){
  const response = await fetch('http://127.0.0.1:3000/api/v1/csca-special-practice/'+route,{
    method, redirect:'error', signal:AbortSignal.timeout(30000),
    headers:{'content-type':'application/json',authorization:'Bearer '+token},body:JSON.stringify(body)
  });
  assert.ok(response.ok,route+' '+response.status);
  return response.json();
}
async function run(language,topic,choice) {
  assert.match(topic.slug,/^review-20261212-(physics|chemistry)-[a-z0-9-]+$/);
  const session = await call('topics/'+topic.slug+'/sessions',{language});
  assert.equal(session.language,language);
  const route='sessions/'+session.id, detail=await call(route);
  checkPublicFields(detail);
  assert.equal(detail.questions.length,topic.questions.length);
  const answers={};
  for(const q of detail.questions){
    const i=questions.get(q.id), expected=i.localizations[language];
    assert.equal(i.topicCode,topic.questions[0].knowledgeTags[0]);
    assert.equal(q.prompt,expected.prompt,i.key);
    assert.deepEqual(q.options,expected.options,i.key);
    assert.equal(q.difficulty,i.designedDifficulty);
    assert.ok(!('correctAnswer' in q || 'explanation' in q));
    answers[q.id]=choice ?? expected.correctAnswer;
  }
  await call(route,{answers,currentQuestion:detail.questions.length,expectedVersion:session.version},'PATCH');
  const report = await call(route+'/submit',{});
  checkPublicFields(report);
  assert.equal(report.summary.correctCount,detail.questions.filter(q=>questions.get(q.id).body.correctAnswer===answers[q.id]).length);
  assert.deepEqual(report.items.map(q=>q.id),detail.questions.map(q=>q.id));
  for(const q of report.items) {
    const row=questions.get(q.id),expected=row.localizations[language];
    assert.equal(q.selected,answers[q.id]);
    assert.equal(q.isCorrect,q.selected===expected.correctAnswer);
    assert.equal(q.isUnanswered,false);
    for(const k of ['prompt','options','correctAnswer','explanation'])assert.deepEqual(q[k],expected[k],row.key+' '+k);
  }
  result.cases.push({language,topic:topic.slug,sessionId:session.id,keys:report.items.map(q=>questions.get(q.id).key),correct:report.summary.correctCount,
    ...(allOptions?{choice,results:report.items.map(q=>({id:q.id,selected:q.selected,isCorrect:q.isCorrect}))}:{})});
}
async function main(){
  const registration=await fetch('http://127.0.0.1:3000/api/v1/auth/register',{
    method:'POST',redirect:'error',headers:{'content-type':'application/json'},
    body:JSON.stringify({email:'all-items-'+result.runId+'@example.test',password:randomUUID()+'Aa9!'})
  });
  assert.equal(registration.status,201);
  const auth=await registration.json();
  await prisma.user.update({where:{id:Number(auth.user.id)},data:{emailVerifiedAt:new Date()}});
  token=auth.tokens.accessToken;
  const choices=allOptions?[...'ABCD']:[undefined];
  for(const choice of choices){
    for(const topic of topics)await Promise.all(['zh','en'].map(language=>run(language,topic,choice)));
    for(const language of ['zh','en']){
      const keys=result.cases.filter(c=>c.language===language && c.choice===choice).flatMap(c=>c.keys);
      assert.deepEqual(keys.sort(),items.map(i=>i.key).sort());
    }
  }
  assert.equal(result.cases.length,70*choices.length);
  result.state='pass';
  if(allOptions){
    if(process.argv.includes('--save-evidence')){
      fs.writeFileSync('/evidence/all-options.json',JSON.stringify(result),{flag:'wx'});
      console.log('PASS '+result.cases.length+' bilingual sessions covering '+expectedCount+' questions');
      return;
    }
    return console.log(JSON.stringify(result));
  }
  fs.writeFileSync('/evidence/ai-review-sessions-'+result.runId+'.json',JSON.stringify(result,null,2),{flag:'wx'});
  console.log('PASS '+result.runId+' '+expectedCount+' zh + '+expectedCount+' en student questions, submissions, grades and report explanations');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
