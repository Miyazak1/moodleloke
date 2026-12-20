'use strict';
// Deliberate faults only in the dedicated local acceptance DB. No host .env.
const assert = require('node:assert/strict');
const {randomUUID} = require('node:crypto');
const url = new URL(process.env.VERIFICATION_ACCEPTANCE_DATABASE_URL);
assert.equal(url.protocol,'postgresql:');
assert.equal(url.hostname,'127.0.0.1');
assert.equal(url.pathname,'/math143_cold_acceptance');
assert.equal(url.search,'?schema=public');
url.searchParams.set('connection_limit','1');
url.searchParams.set('pool_timeout','1');
Object.assign(process.env,{DATABASE_URL:url.href,NODE_ENV:'test',MOODLELIKE_MATH_ENGINE_ENABLED:'true',MATH143_REALTIME_ENABLED:'true',
  QUESTION_ENGINE_PLUGIN_ENABLED:'true',QUESTION_ENGINE_PLUGIN_ID:'verified-math-1.43'});
require('ts-node').register({transpileOnly:true,project:require.resolve('../tsconfig.json')});
require('reflect-metadata');
const {PrismaClient}=require('@prisma/client');
const {AdaptiveQuestionProviderService}=require('../src/csca-special-practice/adaptive-question-provider.service');
const {VerifiedMath143Adapter}=require('../src/question-engine-plugin/verified-math143.adapter');
const {QuestionEnginePluginRegistryService}=require('../src/question-engine-plugin/question-engine-plugin-registry.service');
const {VerifiedQuestionPublicationService}=require('../src/question-engine-plugin/verified-question-publication.service');
const {VerifiedQuestionSupplyService}=require('../src/question-engine-plugin/verified-question-supply.service');
const db=new PrismaClient({datasourceUrl:url.href});
const adapter=new VerifiedMath143Adapter();
const registry=new QuestionEnginePluginRegistryService(adapter);
async function main(){
  const user=await db.user.findFirstOrThrow({where:{email:{endsWith:'@example.test'}}});
  const t=await db.cscaExamTopic.findFirstOrThrow({where:{code:'M-STAT-002'}});
  const topics=[{topicId:t.id,code:t.code,targetDifficulty:'basic'}];
  const provider=new AdaptiveQuestionProviderService(db);
  let poolError, publishError, status;
  try {
    await db.$transaction(tx=>provider.pickQuestions(user.id,topics,1,undefined,{initialMathDiagnostic:true,unseenOnly:true},tx));
  } catch(e) {poolError=e.code; if(!poolError)throw e}
  console.log('one connection transaction',poolError||'pass');
  await registry.onModuleInit();
  assert.equal(registry.isVerifiedMathEnabled(),true);
  let delayed=0;
  const publication=new VerifiedQuestionPublicationService({
    $transaction:(fn,opts)=>db.$transaction(async tx=>{
      if(!delayed++)await tx.$queryRaw`SELECT 1 AS n FROM pg_sleep(5.5)`;
      return fn(tx);
    },opts).catch(e=>{publishError=e.code;throw e})
  },registry);
  const supply=new VerifiedQuestionSupplyService(db,registry,publication);
  try {await supply.preparePractice(user.id,randomUUID(),topics,1,'basic')}
  catch(e){status=e.getStatus?.();console.log('failure',status,e.getResponse?.().code)}
  console.log('slow publication',publishError||'pass','attempts',delayed);
  assert.deepEqual({poolError,publishError,status},{poolError:undefined,publishError:undefined,status:undefined});
  assert.ok(delayed>0);

  // A real rollback *after* the candidate write, a single bounded re-publication
  // of the same evidence, and eight simultaneous submissions of one request.
  const client=new PrismaClient({datasourceUrl:url.href.replace('connection_limit=1&pool_timeout=1','connection_limit=6&pool_timeout=10')});
  try {
    const key=randomUUID();
    const excludedIds=(await client.cscaQuestion.findMany({
      where:{topicId:t.id,sourceType:'verified_math_engine'},select:{id:true}
    })).map(q=>q.id);
    let rollbacks=0, first, second;
    const fault=new VerifiedQuestionPublicationService({
      $transaction:(fn,opts)=>client.$transaction(async tx=>{
        const question=await fn(tx);
        if(question && !rollbacks++){
          first=question;
          throw Object.assign(Error('forced transaction rollback'),{code:'P2034'});
        }
        if(question)second=question;
        return question;
      },opts)
    },registry);
    const publisher=new VerifiedQuestionSupplyService(client,registry,fault);
    const round=()=>publisher.preparePractice(user.id,key,topics,1,'basic',[...excludedIds]);
    await Promise.all(Array.from({length:8},round));
    await round();
    const tasks=await client.verifiedQuestionGenerationTask.findMany({where:{input:{path:['requestKey'],equals:key+':0'}}});
    assert.equal(tasks.length,1);
    assert.equal(tasks[0].state,'published');
    assert.equal(tasks[0].attemptCount,1);
    assert.equal(rollbacks,2);
    assert.deepEqual(tasks[0].questionIds,[second.id]);
    assert.notEqual(first.id,second.id);
    assert.equal(first.generationMetadata.mathIdentityHash,second.generationMetadata.mathIdentityHash);
    assert.equal(await client.cscaQuestion.count({where:{id:first.id}}),0);
    console.log('PASS 8 concurrent requests + replay, one lease, rollback then one publication');

    // Force the second publication in a three-item stock task to roll back.
    // A retry must keep the first committed ID and append exactly two more.
    const stockKey=randomUUID();
    let committed,aborted;
    const interrupted=new VerifiedQuestionPublicationService({
      $transaction:(fn,opts)=>client.$transaction(async tx=>{
        const question=await fn(tx);
        if(question && committed && !aborted){
          aborted=question.id;
          throw Error('MATH_TEST_CHECKPOINT_INTERRUPTED');
        }
        if(question && !committed)committed=question.id;
        return question;
      },opts)
    },registry);
    const inventory=new VerifiedQuestionSupplyService(client,registry,interrupted);
    const refill=()=>inventory.prepareInventory(topics[0],'basic',false,3,stockKey);
    const stockTask=()=>client.verifiedQuestionGenerationTask.findFirstOrThrow({
      where:{input:{path:['requestKey'],equals:'warm:'+stockKey}}
    });
    await assert.rejects(refill(),e=>e.getResponse?.().code==='VERIFIED_MATH_TASK_FAILED');
    const partial=await stockTask();
    assert.equal(partial.state,'failed');
    assert.deepEqual(partial.questionIds,[committed]);
    assert.ok(aborted);
    assert.equal(await client.cscaQuestion.count({where:{id:aborted}}),0);
    const completed=await refill();
    assert.equal(completed[0],committed);
    assert.equal(completed.length,3);
    assert.equal(new Set(completed).size,3);
    assert.deepEqual(await refill(),completed);
    const saved=await stockTask();
    assert.equal(saved.state,'published');
    assert.equal(saved.attemptCount,2);
    assert.equal(saved.leaseOwner,null);
    assert.deepEqual(saved.questionIds,completed);
    console.log('PASS interrupted inventory publication, checkpoint resume and replay');
  } finally {await client.$disconnect()}

}
main().catch(e=>{console.error(e.code||e.message);process.exitCode=1}).finally(async()=>{
  await db.$disconnect();
  await adapter.onModuleDestroy();
});
