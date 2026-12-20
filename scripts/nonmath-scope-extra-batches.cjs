'use strict';
// Continue the already settled engineering journeys only for topics with spare
// inventory. Never reuse an ordinary account or a non-acceptance database.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createHash,randomUUID}=require('node:crypto');
const db=new URL(process.env.DATABASE_URL);
assert.equal(db.hostname,'db');
assert.equal(db.pathname,'/moodlelike_nonmath_followup_acceptance');
assert.equal(process.env.NONMATH_DIAGNOSTIC_LOCAL_ACCEPTANCE,'1');
const read=file=>fs.readFileSync('/evidence/'+file);
const http=JSON.parse(read('followup-matrix-http.json'));
const pack=JSON.parse(read('content-v3/reviewed-pack.json'));
const expectedCount=require('./nonmath-acceptance-size.cjs').acceptanceSize(pack);
if(expectedCount===401)assert.equal(pack.schemaVersion,'nonmath-followup-expansion-review-v4');
const threeSets=expectedCount===492||expectedCount===577;
const hasThird=subject=>expectedCount===577||(threeSets&&subject==='physics');
const expectedCases=threeSets?20:expectedCount===411?26:18;
assert.equal(pack.studentPublicationAllowed,false);
assert.equal(http.formalContentApproved,false);
assert.equal(http.state,'pass');
assert.equal(http.cases.length,70);
assert.equal(http.contentSha256,createHash('sha256').update(read('content-v3/draft-import-payload.json')).digest('hex'));
const index=new Map(http.verifiedInventory.map(r=>[r.questionId,pack.items.find(i=>i.key===r.key)]));
assert.equal(index.size,expectedCount);
const result={httpRunId:http.runId,contentSha256:http.contentSha256,formalPublicationAllowed:false,cases:[]};
async function call(route,token,body,method=body?'POST':'GET'){
  const r=await fetch('http://127.0.0.1:3000/api/v1/'+route,{method,redirect:'error',signal:AbortSignal.timeout(90000),
    headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},
    ...(body?{body:JSON.stringify(body)}:{})});
  assert.ok(r.ok,route+' '+r.status);
  return r.json();
}
async function run(c){
  const {subject,topicCode,language}=c;
  const third=hasThird(subject);
  const used=new Set([...c.diagnosticIds,...c.firstBatchIds,...c.secondBatchIds,...(third?c.thirdBatchIds:[])]);
  const missing=[...index].filter(([id,i])=>i.topicCode===topicCode&&!used.has(id)).map(([id])=>id);
  assert.equal(missing.length,c.freshAfterDiagnostic-(third?15:10));
  if(!missing.length)return;
  assert.ok((expectedCount===411?[1,2,3]:[1,3]).includes(missing.length));
  const uri=new URL(c.nextRoute,'http://127.0.0.1');
  const artifact=uri.searchParams.get('agentArtifactId');
  assert.match(artifact,/^[A-Za-z0-9_-]+$/);
  assert.equal(uri.searchParams.get('agentRoundId'),String(c.nextRoundId));
  // Created by register() in nonmath-followup-matrix-http for this run.
  const email='nonmath-'+[subject,language,topicCode,http.runId].join('-')+'@example.test';
  const auth=await call('auth/login',null,{email,password:'Local-nonmath-review-123!'});
  assert.equal(Number(auth.user.id),c.userId);
  const token=auth.tokens.accessToken,rounds='csca-special-practice/adaptive/rounds/';
  const prior=await call(rounds+c.nextRoundId,token);
  assert.deepEqual(prior.questions.map(q=>q.id),c.secondBatchIds);
  // Recover the idempotent third launch rather than constructing an artifact URL.
  const input={subject,questionLanguage:language,focusTopicId:prior.questions[0].topicId,
    practiceMode:'single_topic',questionCount:missing.length,clientRequestId:randomUUID()};
  let previousArtifact=artifact;
  if(third){
    const last=await call('agent/free-practice/'+artifact+'/continue',token,
      {...input,questionCount:5,clientRequestId:randomUUID()});
    assert.equal(last.batchIndex,3);
    assert.equal(last.roundId,c.thirdRoundId);
    previousArtifact=last.artifactId;
  }
  const next=await call('agent/free-practice/'+previousArtifact+'/continue',token,input);
  assert.equal(next.batchIndex,third?4:3);
  const route=rounds+next.roundId;
  const detail=await call(route,token);
  const ids=detail.questions.map(q=>q.id);
  assert.deepEqual([...ids].sort(),missing.sort());
  const answers={};
  for(const q of detail.questions){
    assert.equal(q.topicCode,topicCode);
    assert.ok(!('correctAnswer' in q||'explanation' in q));
    const text=index.get(q.id).localizations[language];
    assert.equal(q.prompt,text.prompt);
    assert.deepEqual(q.options,text.options);
    answers[q.id]=text.correctAnswer;
  }
  if(detail.round.status!=='submitted'){
    await call(route,token,{answers,currentQuestion:ids.length,expectedVersion:detail.round.version},'PATCH');
    await call(route+'/submit',token,{});
  }
  const report=await call(route+'/report',token);
  assert.equal(report.summary.correctCount,ids.length);
  assert.equal(report.summary.total,ids.length);
  if(pack.physicsMedium){
    assert.deepEqual(report.items.map(q=>q.id),ids);
    for(const q of report.items){
      const original=index.get(q.id).localizations[language];
      for(const k of ['prompt','options','correctAnswer','explanation'])assert.deepEqual(q[k],original[k]);
    }
  }
  await call('agent/practice-rounds/'+next.roundId+'/settle',token,{});
  result.cases.push({language,topicCode,roundId:next.roundId,previousRoundId:third?c.thirdRoundId:c.nextRoundId,ids,correct:report.summary.correctCount});
  console.log('PASS '+topicCode+' '+language+' '+ids.length);
}
async function main(){
  const cases=http.cases.filter(c=>c.freshAfterDiagnostic>(hasThird(c.subject)?15:10));
  assert.equal(cases.length,expectedCases);
  for(let n=0;n<cases.length;n+=2)await Promise.all(cases.slice(n,n+2).map(run));
  assert.equal(result.cases.length,expectedCases);
  result.state='pass';
  fs.writeFileSync('/evidence/scope-extra-batches.json',JSON.stringify(result,null,2),{flag:'wx'});
}
main().catch(e=>{console.error(e);process.exitCode=1;});
