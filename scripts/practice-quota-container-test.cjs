'use strict';
// Only this task's private DB. Run in the default-off candidate container.
const assert = require('node:assert/strict');
const fs = require('node:fs'); const { randomUUID } = require('node:crypto');
const { PrismaClient, Prisma } = require('../backend/node_modules/@prisma/client');
const { PracticeQuotaService, practiceDay } = require('../backend/dist/backend/src/csca-special-practice/practice-quota.service');
const db = new URL(process.env.DATABASE_URL);
assert.equal(db.hostname, 'db'); assert.equal(db.pathname, '/moodlelike_diagnostic_acceptance');
assert.equal(process.env.PRACTICE_QUOTA_LOCAL_ACCEPTANCE, '1');
const prisma = new PrismaClient(); const quota = new PracticeQuotaService(prisma);
const evidence = { state: 'running', runId: randomUUID(), steps: [], externalProvidersDisabled: true };
const output = '/tmp/practice-quota-http.json'; const pass = name => { evidence.steps.push(name); fs.writeFileSync(output, JSON.stringify(evidence,null,2)); console.log('PASS '+name); };
const opts = ['A','B','C','D'].map((id,i)=>({id,text:String(i+1)}));
async function request(base,path,token,body,method=body===undefined?'GET':'POST') {
  const r=await fetch(base+path,{method,headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)});
  const value=await r.json(); return {status:r.status,value,code:value.errorCode??value.code};
}
async function main(){
  const off='http://127.0.0.1:3000', on='http://api-on:3000';
  const auth=await request(off,'/api/v1/auth/register',null,{email:`quota-${evidence.runId}@example.test`,password:'Local-quota-123!'}); assert.ok(auth.status<300,JSON.stringify(auth));
  const userId=Number(auth.value.user.id), token=auth.value.tokens.accessToken; evidence.userId=userId;
  await prisma.user.update({where:{id:userId},data:{emailVerifiedAt:new Date()}});
  const usage=async base=>(await request(base,'/api/v1/csca-special-practice/adaptive/usage',token)).value;
  assert.equal((await request(on,'/api/v1/csca-special-practice/adaptive/usage',null)).status,401);
  assert.equal((await usage(off)).enabled,false); assert.equal((await usage(off)).remaining,null);

  const topic=await prisma.cscaExamTopic.upsert({where:{code:'M-FUNC-001'},create:{code:'M-FUNC-001',subject:'math',title:'函数的概念与性质',module:'函数',syllabusVersion:'2025',status:'published'},update:{}});
  const q=await prisma.cscaQuestion.create({data:{subject:'math',topicId:topic.id,sourceType:'manual',questionType:'single-choice',designedDifficulty:'基础',prompt:`[Quota local ${evidence.runId}] 求 1+1。`,options:opts,correctAnswer:'B',explanation:'1+1=2。',syllabusVersion:topic.syllabusVersion,status:'approved',generationMetadata:{versionGovernance:{status:'manual_published'}}}});
  const identities=Array.from({length:205},(_,i)=>({questionSource:'csca_question',questionId:10000000+userId*1000+i}));
  // The service is tested against real SQL, including its transaction and uniqueness constraints.
  process.env.PRACTICE_DAILY_LIMIT_ENABLED='false';
  await prisma.$transaction(async tx=>{const a=await quota.prepare(tx,userId,identities);await quota.record(tx,a,'adaptive_round',900000+userId)});
  assert.equal((await usage(off)).recordedToday,205); assert.equal((await usage(off)).remaining,null);
  await prisma.$transaction(async tx=>{const a=await quota.prepare(tx,userId,identities);assert.equal(a.questions.length,0);await quota.record(tx,a,'adaptive_round',900001+userId)});
  assert.equal((await usage(off)).recordedToday,205);
  const activation=new Date(); process.env.PRACTICE_DAILY_LIMIT_ENABLED='true'; process.env.PRACTICE_DAILY_LIMIT_EFFECTIVE_AT=activation.toISOString();
  const newlyEnabled=await quota.summary(userId,prisma,new Date(activation.getTime()+1));
  assert.equal(newlyEnabled.used,0); assert.equal(newlyEnabled.recordedToday,205);
  pass('default-off records more than 200 questions without limiting; repeated identities never double-count');

  // Current API-on activation is Jan 2026. Move old usage before that epoch;
  // historical consumption must not be charged to a newly enabled period.
  await prisma.$executeRaw`UPDATE practice_question_usage SET issued_at = '2025-12-01T00:00:00Z'::timestamp WHERE user_id = ${userId}`;
  process.env.PRACTICE_DAILY_LIMIT_ENABLED='true';process.env.PRACTICE_DAILY_LIMIT_EFFECTIVE_AT='2026-01-01T00:00:00Z';process.env.PRACTICE_DAILY_LIMIT='200';
  assert.equal((await usage(on)).remaining,200);
  await prisma.$transaction(async tx=>{const a=await quota.prepare(tx,userId,[{questionId:q.id,questionSource:'csca_question'}]);await quota.record(tx,a,'adaptive_round',900002+userId);throw new Error('simulated allocation failure')}).then(()=>assert.fail('rollback expected'),e=>assert.match(e.message,/simulated allocation failure/));
  assert.equal((await usage(on)).used,0);
  const before=practiceDay(new Date('2026-12-11T15:59:59.999Z')),after=practiceDay(new Date('2026-12-11T16:00:00Z'));
  assert.equal(before.end.toISOString(),after.start.toISOString());
  const clockUser=await prisma.user.create({data:{email:`clock-${evidence.runId}@example.test`,role:'student',status:'active'}});
  await prisma.$executeRaw`INSERT INTO practice_question_usage(user_id,question_source,question_id,allocation_kind,allocation_id,business_day,issued_at,policy_version) VALUES (${clockUser.id},'csca_question',1,'adaptive_round',1,'2026-12-11'::date,'2026-12-11T15:59:59.999Z'::timestamp,'test')`;
  assert.equal((await quota.summary(clockUser.id,prisma,new Date('2026-12-11T15:59:59.999Z'))).used,1);
  assert.equal((await quota.summary(clockUser.id,prisma,new Date('2026-12-11T16:00:00Z'))).used,0);
  pass('real transaction rollback, explicit activation epoch and Beijing midnight do not charge earlier usage');

  const freshIds=identities.map(x=>({...x,questionId:x.questionId+1000000}));
  await prisma.$transaction(async tx=>{const a=await quota.prepare(tx,userId,freshIds.slice(0,199));await quota.record(tx,a,'adaptive_round',900003+userId)});
  assert.equal((await usage(on)).remaining,1);
  const race=await Promise.allSettled([0,1].map(i=>prisma.$transaction(async tx=>{const a=await quota.prepare(tx,userId,[freshIds[199+i]]);await quota.record(tx,a,'adaptive_round',900004+userId+i)})));
  assert.equal(race.filter(x=>x.status==='fulfilled').length,1);
  const rejected=race.find(x=>x.status==='rejected').reason;assert.equal(rejected.getResponse().code,'PRACTICE_DAILY_LIMIT_REACHED');
  assert.equal((await usage(on)).used,200);
  // An actual direct adaptive creation must enforce the same account budget.
  const session=await prisma.cscaAdaptiveSession.create({data:{userId,subject:'math',mode:'practice',questionLanguage:'zh'}});
  const denied=await request(on,`/api/v1/csca-special-practice/adaptive/sessions/${session.id}/rounds`,token,{questionCount:1,focusTopicId:topic.id,topicMode:'single_topic'});
  assert.equal(denied.status,409);assert.equal(denied.code,'PRACTICE_DAILY_LIMIT_REACHED');
  assert.equal(await prisma.cscaAdaptiveRound.count({where:{sessionId:session.id}}),0);
  for (const subject of ['physics','chemistry']) {
    const other=await prisma.cscaAdaptiveSession.create({data:{userId,subject,mode:'practice',questionLanguage:'zh'}});
    const deniedOther=await request(on,`/api/v1/csca-special-practice/adaptive/sessions/${other.id}/rounds`,token,{questionCount:1});
    assert.equal(deniedOther.code,'PRACTICE_DAILY_LIMIT_REACHED');
  }
  const fake=await request(on,`/api/v1/csca-special-practice/adaptive/sessions/${session.id}/rounds`,token,{verification:{topicId:topic.id,patternType:'concept_gap'}});
  assert.equal(fake.status,400);
  pass('199-to-200 concurrent allocations serialize; direct adaptive API cannot exceed the shared allowance or forge an exemption');

  // A previously supplied active round is always resumable after exhaustion.
  const active=await prisma.cscaAdaptiveRound.create({data:{sessionId:session.id,roundIndex:1,plannerSnapshot:{strategy:'adaptive_balanced'},items:{create:{questionSource:'csca_question',questionId:q.id,topicId:topic.id,position:1}}}});
  const restore=await request(on,`/api/v1/csca-special-practice/adaptive/sessions/${session.id}/rounds`,token,{questionCount:5});
  assert.equal(restore.status,201);assert.equal(restore.value.round.id,active.id);
  await request(on,`/api/v1/csca-special-practice/adaptive/rounds/${active.id}`,token,{answers:{[q.id]:'B'},expectedVersion:1},'PATCH').then(r=>assert.equal(r.status,200));
  const submitted=await request(on,`/api/v1/csca-special-practice/adaptive/rounds/${active.id}/submit`,token,{});assert.ok(submitted.status<300,JSON.stringify(submitted));
  const report=await request(on,`/api/v1/csca-special-practice/adaptive/rounds/${active.id}/report`,token);assert.equal(report.status,200);assert.equal((await usage(on)).used,200);
  pass('exhaustion still permits restoring, answering, submitting and reading an already allocated round');

  const diagnostic=await request(on,'/api/v1/agent/diagnostics/start',token,{clientRequestId:randomUUID(),subject:'math',questionLanguage:'zh'});
  assert.ok(diagnostic.status<300,JSON.stringify(diagnostic)); assert.equal(diagnostic.value.mode,'diagnostic'); assert.equal(diagnostic.value.questionCount,20);
  assert.equal((await usage(on)).used,200);
  const review=await prisma.cscaWrongPattern.create({data:{userId,subject:'math',topicId:topic.id,patternType:'concept_gap',status:'active'}});
  const verificationSession=await prisma.cscaAdaptiveSession.create({data:{userId,subject:'math',mode:'practice',questionLanguage:'zh'}});
  const verification=await request(on,`/api/v1/csca-special-practice/adaptive/sessions/${verificationSession.id}/rounds`,token,{questionCount:3,focusTopicId:topic.id,verification:{reviewItemId:review.id,topicId:topic.id,patternType:'concept_gap'}});
  assert.ok(verification.status<300,JSON.stringify(verification));assert.equal(verification.value.questions.length,3); assert.equal((await usage(on)).used,200);
  pass('a fresh twenty-question diagnosis and authenticated due independent verification still start at the 200-question limit');

  const { CscaAdaptiveService }=require('../backend/dist/backend/src/csca-special-practice/csca-adaptive.service');
  const independentRows=[];
  for(let i=0;i<3;i++) independentRows.push(await prisma.cscaQuestion.create({data:{subject:'math',topicId:topic.id,sourceType:'manual',questionType:'single-choice',designedDifficulty:'基础',prompt:`[Local independent ${evidence.runId}] ${i+1}+1=?`,options:opts,correctAnswer:'B',explanation:'Local test',syllabusVersion:topic.syllabusVersion,status:'approved',generationMetadata:{versionGovernance:{status:'manual_published'}}}}));
  const adaptive=new CscaAdaptiveService(prisma,{},{},{},{record:async()=>undefined},{},{},{},{},{},undefined,quota);
  const independent=await adaptive.createInterventionVerificationRound(userId,{subject:'math',topicId:topic.id,verificationId:'local-'+evidence.runId,phase:'immediate',questionLanguage:'zh',questions:independentRows.map(row=>({questionId:row.id,questionSource:'csca_question',questionVersion:row.version,topicId:topic.id,questionDifficulty:'基础',transferSignature:'local-test'}))});
  assert.equal(independent.questions.length,3);assert.equal((await usage(on)).used,200);
  pass('the existing internal intervention verification allocator remains independent of the ordinary-practice quota');

  // Legacy path shares accounting instead of an alternate daily counter.
  const legacyTopic=await prisma.specialPracticeTopic.create({data:{slug:'quota-'+evidence.runId,subject:'math',module:'函数',title:'Local quota fixture',description:'Acceptance only',questionCount:1,status:'published'}});
  const legacyQuestion=await prisma.specialPracticeQuestion.create({data:{topicId:legacyTopic.id,orderNumber:1,prompt:'[Local] 求 1+1。',options:opts,correctAnswer:'B',explanation:'1+1=2。',knowledgeTags:['函数'],status:'published',questionType:'single-choice'}});
  const legacy=await request(on,`/api/v1/csca-special-practice/topics/${legacyTopic.slug}/sessions`,token,{});assert.equal(legacy.code,'PRACTICE_DAILY_LIMIT_REACHED');
  const anonymous=await request(on,`/api/v1/csca-special-practice/topics/${legacyTopic.slug}/sessions`,null,{});assert.equal(anonymous.status,401);
  // The off switch remains off even after >200 records on that account.
  const legacyOff=await request(off,`/api/v1/csca-special-practice/topics/${legacyTopic.slug}/sessions`,token,{});assert.ok(legacyOff.status<300,JSON.stringify(legacyOff));
  assert.equal((await usage(off)).recordedToday,201);
  const legacyReplay=await request(off,`/api/v1/csca-special-practice/topics/${legacyTopic.slug}/sessions`,token,{});assert.ok(legacyReplay.status<300);assert.equal((await usage(off)).recordedToday,201);
  const alias=await prisma.cscaQuestion.create({data:{subject:'math',topicId:topic.id,sourceType:'ai',sourceQuestionId:legacyQuestion.id,questionType:'single-choice',designedDifficulty:'基础',prompt:'alias',options:opts,correctAnswer:'B',explanation:'same question',syllabusVersion:topic.syllabusVersion,status:'approved'}});
  process.env.PRACTICE_DAILY_LIMIT_ENABLED='false';
  await prisma.$transaction(async tx=>{const a=await quota.prepare(tx,userId,[{questionSource:'csca_question',questionId:alias.id}]);assert.equal(a.questions.length,0)});
  pass('legacy sessions use the same ledger; anonymous bypass is rejected; canonical imported IDs and repeated legacy questions do not double-count');

  const untranslatedTopic=await prisma.cscaExamTopic.create({data:{code:'local-translation-'+evidence.runId,subject:'physics',title:'验收力学',module:'力学',syllabusVersion:'2025',status:'published'}});
  await prisma.cscaQuestion.create({data:{subject:'physics',topicId:untranslatedTopic.id,sourceType:'manual',questionType:'single-choice',designedDifficulty:'基础',prompt:'[本地验收] 选正确答案。',options:opts.map(o=>({...o,text:'中文选项'+o.id})),correctAnswer:'A',explanation:'本地测试',syllabusVersion:'2025',status:'approved',generationMetadata:{versionGovernance:{status:'manual_published'}}}});
  const untranslatedSession=await prisma.cscaAdaptiveSession.create({data:{userId,subject:'physics',mode:'practice',questionLanguage:'en'}});
  const beforeFailure=(await usage(off)).recordedToday;
  const translationFailure=await request(off,`/api/v1/csca-special-practice/adaptive/sessions/${untranslatedSession.id}/rounds`,token,{questionCount:1,topicMode:'single_topic',focusTopicId:untranslatedTopic.id});
  assert.equal(translationFailure.code,'QUESTION_TRANSLATION_UNAVAILABLE');
  assert.equal(await prisma.cscaAdaptiveRound.count({where:{sessionId:untranslatedSession.id}}),0);
  const supplyFailure=await request(off,`/api/v1/csca-special-practice/adaptive/sessions/${untranslatedSession.id}/rounds`,token,{questionCount:5,topicMode:'single_topic',focusTopicId:untranslatedTopic.id});
  assert.equal(supplyFailure.code,'ADAPTIVE_PRACTICE_POOL_EXHAUSTED');assert.equal((await usage(off)).recordedToday,beforeFailure);
  pass('missing translations and supply failure create neither an unusable round nor a usage charge');
  evidence.state='pass';fs.writeFileSync(output,JSON.stringify(evidence,null,2));
}
main().catch(error=>{evidence.state='failed';evidence.error=error.stack||String(error);fs.writeFileSync(output,JSON.stringify(evidence,null,2));console.error(error);process.exitCode=1}).finally(()=>prisma.$disconnect());
