'use strict';
// Loaded only by the localhost-only verification-stock-live harness.
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { VerifiedQuestionSupplyService } = require('../src/question-engine-plugin/verified-question-supply.service');
const { mathEngineIdentityKey, isReadyMathEngineQuestion, isReadyInitialDiagnosticMathQuestion } = require('../src/csca-special-practice/math-engine-question.policy');
const { diagnosticDifficultyBand } = require('../src/csca-special-practice/math-initial-diagnostic.policy');

module.exports = async function inventoryTest({ app, prisma, user, request, root, evidence, save, stage, arg }) {
  const url = new URL(process.env.DATABASE_URL);
  assert.equal(url.hostname,'127.0.0.1');
  assert.equal(url.pathname,'/math143_warm_acceptance');
  const supply = app.get(VerifiedQuestionSupplyService);
  assert.ok(supply.isEnabled());
  const topics = await prisma.cscaExamTopic.findMany({where:{subject:'math'},orderBy:{id:'asc'}});
  const before = await prisma.verifiedQuestionGenerationTask.findMany({select:{id:true}});
  const cold = stage === 'inventory-cold';
  const warmer = !cold && app.get(require('../src/csca-special-practice/math-inventory.service').MathInventoryService);
  if(stage==='inventory-guards'){
    const provider=app.get(require('../src/csca-special-practice/adaptive-question-provider.service').AdaptiveQuestionProviderService);
    const state=prisma.questionSupplySchedulerState;
    const where={id:'verified-math-143-inventory'};
    const prior=await state.findUniqueOrThrow({where});
    const counts=async()=>Promise.all([prisma.cscaAdaptiveRound.count(),prisma.cscaQuestionExposure.count(),
      prisma.$queryRaw`SELECT count(*)::int AS n FROM practice_question_usage`]);
    const history=await counts();
    const plan=require('../src/csca-special-practice/math-initial-diagnostic.policy')
      .buildMathInitialDiagnosticPlan(topics,supply.diagnosticCatalog(),20);
    const surveys=[{topics:plan.plannedTopics,kind:'diagnostic',limit:20}];
    const pick=s=>provider.pickQuestions(null,s.topics,s.limit,s.band,{
      inventory:s.kind,initialMathDiagnostic:s.kind==='diagnostic'
    });
    for(const topic of plan.plannedTopics){
      const practice={topics:[topic],band:'hard',kind:'practice',limit:11};
      if((await pick(practice)).length===10){
        surveys.push({...practice,limit:10});
        break;
      }
    }
    assert.equal(surveys.length,2);
    const held=[];
    let deficits=0;
    for(const s of surveys){
      const q=(await pick(s))[0];
      const metric=await prisma.cscaQuestionQualityMetric.upsert({
        where:{questionId:q.questionId},create:{questionId:q.questionId,needsReview:true},
        update:{needsReview:true}
      });
      held.push(metric.questionId);
      const after=await pick(s);
      assert.ok(!after.some(row=>row.questionId===q.questionId));
      deficits+=s.limit-after.length;
    }
    await warmer.runOnce();
    assert.deepEqual(await state.findUniqueOrThrow({where}),prior,'disabled switch changed scheduler');
    assert.equal(await prisma.verifiedQuestionGenerationTask.count(),before.length);
    // Exercise the boot timer with the same disabled-at-start instance. Poll
    // durable state only, with no direct runOnce call for the enabled path.
    process.env.MATH143_INVENTORY_ENABLED='true';
    warmer.onApplicationBootstrap();
    let status;
    const start=Date.now();
    do {
      await new Promise(r=>setTimeout(r,200));
      status=await state.findUniqueOrThrow({where});
    } while((status.lastCompletedAt<=prior.lastCompletedAt||status.leaseOwner)&&Date.now()-start<120000);
    assert.equal(status.lastStatus,'succeeded');
    assert.ok(status.lastCompletedAt>prior.lastCompletedAt);
    assert.ok(deficits>0);
    assert.equal(status.lastSummary.supplied,deficits);
    for(const s of surveys){
      const rows=await pick(s);
      assert.equal(rows.length,s.limit);
      assert.ok(rows.every(q=>!held.includes(q.questionId)));
    }
    assert.deepEqual(await counts(),history);
    assert.equal(await prisma.cscaQuestionQualityMetric.count({where:{questionId:{in:held},needsReview:true}}),2);
    evidence.summary=status.lastSummary;
    evidence.cases.push('off','boot timer','two holds retained','only deficit replaced','no changes in history');
    console.log('PASS',evidence.cases,status.lastSummary);
    return;
  }
  if(stage==='inventory-check'){
    const state=prisma.questionSupplySchedulerState;
    const where={id:'verified-math-143-inventory'};
    const prior=await state.findUniqueOrThrow({where});
    if(prior.leaseOwner&&prior.leaseUntil>Date.now()){
      await warmer.runOnce();
      assert.equal((await state.findUniqueOrThrow({where})).leaseOwner,prior.leaseOwner);
      console.log('PASS a live lease was respected');
      await new Promise(resolve=>setTimeout(resolve,Math.max(0,prior.leaseUntil.getTime()-Date.now()+500)));
    }
    const Other=warmer.constructor;
    const other=new Other(prisma,app.get(require('../src/csca-special-practice/adaptive-question-provider.service').AdaptiveQuestionProviderService),supply);
    try {await Promise.all([other.runOnce(),warmer.runOnce()])} finally {await other.onModuleDestroy()}
    const status=await state.findUniqueOrThrow({where});
    assert.equal(status.lastStatus,'succeeded');
    assert.equal(status.leaseOwner,null);
    assert.equal(status.lastSummary.supplied,0);
    assert.equal(await prisma.verifiedQuestionGenerationTask.count(),before.length);
    const items=await prisma.cscaQuestion.findMany({where:{sourceType:'verified_math_engine',status:'approved',
      NOT:{qualityMetric:{is:{needsReview:true}}}
    }});
    const pool=items.filter(q=>!isReadyInitialDiagnosticMathQuestion(q));
    assert.ok(items.every(q=>isReadyMathEngineQuestion(q)&&mathEngineIdentityKey(q)));
    assert.equal(new Set(items.map(mathEngineIdentityKey)).size,items.length);
    assert.ok(items.length-pool.length>=20);
    const plan=require('../src/csca-special-practice/math-initial-diagnostic.policy')
      .buildMathInitialDiagnosticPlan(topics,supply.diagnosticCatalog(),20);
    const provider=app.get(require('../src/csca-special-practice/adaptive-question-provider.service').AdaptiveQuestionProviderService);
    const initial=await provider.pickQuestions(null,plan.plannedTopics,20,undefined,{
      inventory:'diagnostic',initialMathDiagnostic:true
    });
    assert.equal(initial.length,20);
    assert.ok(initial.every(q=>items.some(row=>row.id===q.questionId)));
    evidence.availableDiagnostic=initial.length;
    const {present}=require('../../question-engine/figures/presentation.cjs');
    const drawable=items.find(q=>present(q).state==='ready');
    assert.ok(drawable,'exercise a signed-off math figure');
    const publicImage=present(drawable);
    assert.equal(publicImage.display.phase,'question');
    assert.ok(Object.isFrozen(publicImage.display));
    assert.equal(present(structuredClone(drawable)),publicImage);
    assert.notEqual(present(drawable,'question','en'),publicImage);
    assert.notEqual(present(drawable,'review','zh'),publicImage);
    const changed=structuredClone(drawable);
    changed.reviewMetadata.publication.state='withdrawn';
    assert.equal(present(changed).display,undefined);
    assert.equal(present({...drawable,prompt:drawable.prompt+'!'}).display,undefined);
    const invalid=structuredClone(drawable);
    invalid.generationMetadata.questionArtifact.hash='0'.repeat(64);
    assert.equal(present(invalid).display,undefined);
    assert.equal(present(drawable),publicImage);
    for(const topic of topics)for(const band of ['basic','medium','hard']){
      const qualified=pool.filter(q=>q.topicId===topic.id&&diagnosticDifficultyBand(q.designedDifficulty)===band);
      assert.ok(qualified.length>=10);
      evidence.cases.push({topic:topic.code,band,n:qualified.length});
    }
    evidence.summary=status.lastSummary;
    console.log('PASS two instances, no new tasks, unique qualified items',items.length,'practice',pool.length);
    return;
  }
  if(stage==='inventory-warm'){
    const t=performance.now();
    await Promise.all([warmer.runOnce(),warmer.runOnce()]);
    const status=await prisma.questionSupplySchedulerState.findUniqueOrThrow({where:{id:'verified-math-143-inventory'}});
    evidence.warmMs=Math.round(performance.now()-t);
    evidence.summary=status.lastSummary;
    console.log('inventory',evidence.summary,evidence.warmMs);
    assert.equal(status.lastStatus,'succeeded');
    assert.equal(status.leaseOwner,null);
    assert.ok(evidence.summary.scanned>=48);
    assert.equal(await prisma.verifiedQuestionGenerationTask.count({where:{state:{not:'published'}}}),0);
    return;
  }
  if(!cold){
    await warmer.runOnce();
    const status=await prisma.questionSupplySchedulerState.findUniqueOrThrow({where:{id:'verified-math-143-inventory'}});
    assert.equal(status.lastStatus,'succeeded');
    assert.equal(status.lastSummary.supplied,0,'a full pool should not be replenished on restart');
  }
  let prior;
  if(stage==='inventory-third'){
    assert.match(arg('previous'),/^[a-f0-9-]{36}$/);
    prior=JSON.parse(require('node:fs').readFileSync(require('node:path').join(root,'inventory-flow-'+arg('previous')+'.json'),'utf8'));
    assert.equal(prior.state,'pass');
    evidence.previous=prior.runId;
  }
  const codes = prior ? [...new Set(prior.cases.map(c=>c.topic))] : arg('only')==='all' ? topics.map(t=>t.code) : arg('only')?.split(',') || ['M-ALG-001','M-STAT-002'];
  const jobCount = Number(arg('jobs') || 4);
  assert.ok(Number.isInteger(jobCount)&&jobCount>=1&&jobCount<=12);
  const stock=new Set((await prisma.cscaQuestion.findMany({
    where:{sourceType:'verified_math_engine',status:'approved'},select:{id:true},orderBy:{id:'asc'}
  })).map(q=>q.id));
  const refilled=new Set(prior?[...stock].slice(prior.stockBefore):[]);
  evidence.stockBefore=stock.size;
  evidence.jobs=jobCount;
  evidence.doubleClick=arg('duplicate')==='true';
  const queue = prior ? prior.cases.map(c=>({...c,topic:topics.find(t=>t.code===c.topic)})) : codes.flatMap((code,index)=>['zh','en'].map(lang=>({
    lang, topic: topics.find(t=>t.code===code), band: arg('band') || ['basic','medium','hard'][index%3]
  })));
  async function resume(roundId){
    const prev=await prisma.agentArtifact.findFirstOrThrow({where:{type:'learning_task',domainEntityType:'csca_adaptive_round',domainEntityId:String(roundId)}});
    const {email,id}=await prisma.user.findUniqueOrThrow({where:{id:prev.userId}});
    assert.match(email,/^verify-[a-f0-9-]+@example\.test$/);
    const auth=await request(null,'auth/login',{email,password:'Local-verify-123!'});
    return {req:(...args)=>request(auth.tokens.accessToken,...args),userId:id,artifactId:prev.id};
  }
  async function run({lang,topic,band,rounds}) {
    const account=prior?await resume(rounds[2].id):await user();
    const { req,userId } = account;
    const params = {subject:'math',questionLanguage:lang};
    const record = {topic:topic.code,lang,band,rounds:[]};
    const seen = new Set(), identities = new Set(), prompts = new Set();
    const start = async (route,body) => {
      const t = performance.now();
      const response = await req(route,body);
      const ms = Math.round(performance.now()-t);
      return {response,ms};
    };
    const solve = async (launch,n,step) => {
      const uri='csca-special-practice/adaptive/rounds/'+launch.roundId;
      const detail=await req(uri), qs=detail.questions;
      assert.equal(qs.length,n);
      const ids=qs.map(q=>q.id);
      if(!cold)assert.ok(ids.every(id=>stock.has(id)),'the student should use existing approved inventory');
      const rows=await prisma.cscaQuestion.findMany({where:{id:{in:ids}}});
      assert.equal(rows.length,n);
      const answers={}, timeSpent={};
      let right=0;
      for(const q of qs){
        const stored=rows.find(r=>r.id===q.id);
        assert.equal(stored.sourceType,'verified_math_engine');
        assert.equal(stored.status,'approved');
        assert.ok(isReadyMathEngineQuestion(stored));
        if(step==='diagnostic')assert.ok(isReadyInitialDiagnosticMathQuestion(stored));
        else {
          assert.equal(q.topicId,topic.id);
          if(band!=='adaptive')assert.equal(diagnosticDifficultyBand(stored.designedDifficulty),band);
        }
        assert.ok(!('correctAnswer' in q)&&!('explanation' in q));
        const identity=mathEngineIdentityKey(stored);
        assert.ok(identity&&!identities.has(identity)&&!seen.has(q.id)&&!prompts.has(q.prompt));
        seen.add(q.id);identities.add(identity);prompts.add(q.prompt);
        const good=step==='diagnostic'?q.topicId!==topic.id:true;
        answers[q.id]=good?stored.correctAnswer:q.options.find(o=>o.id!==stored.correctAnswer).id;
        timeSpent[q.id]=30;
        if(good)right++;
      }
      if(step==='diagnostic'){
        assert.equal(new Set(rows.map(r=>r.topicId)).size,12);
        assert.deepEqual(['basic','medium','hard'].map(b=>rows.filter(r=>diagnosticDifficultyBand(r.designedDifficulty)===b).length),[6,10,4]);
      }
      await req(uri,{answers,timeSpent,currentQuestion:n,expectedVersion:detail.round.version},200,'PATCH');
      const report=await req(uri+'/submit',{});
      assert.equal(report.summary.correctCount,right);
      assert.equal(report.items.length,n);
      if(step==='diagnostic')assert.equal(report.weakTopics[0].topicId,topic.id);
      await req('agent/practice-rounds/'+launch.roundId+'/settle',{});
      record.rounds.push({step,id:launch.roundId,n});
    };
    const ordinary={...params,practiceMode:'single_topic',focusTopicId:topic.id,questionCount:5,...(band==='adaptive'?{}:{difficulty:band})};
    if(prior){
      const history=await prisma.cscaQuestionExposure.findMany({where:{userId,source:'adaptive_round:csca_question'}});
      assert.equal(history.length,30);
      const old=await prisma.cscaQuestion.findMany({where:{id:{in:history.map(e=>e.questionId)}}});
      for(const item of old){
        seen.add(item.id);identities.add(mathEngineIdentityKey(item));
        prompts.add(lang==='zh'?item.prompt:item.generationMetadata.localizations.en.prompt);
      }
      const route='agent/free-practice/'+account.artifactId+'/continue';
      const third=await start(route,{...ordinary,clientRequestId:randomUUID()});
      assert.equal(third.response.batchIndex,3);
      record.continueMs=third.ms;
      await solve(third.response,5,'third');
      assert.equal(seen.size,35);
      record.distinct=seen.size;
      record.fromRefill=[...seen].slice(-5).filter(id=>refilled.has(id)).length;
      const usage=await prisma.$queryRaw`SELECT count(*)::int AS n FROM practice_question_usage WHERE user_id = ${userId}`;
      assert.equal(usage[0].n,15);
      evidence.cases.push(record);save();
      console.log('PASS third',topic.code,lang,record.continueMs,record.fromRefill);
      return;
    }
    const initial=await start('agent/diagnostics/start',{...params,clientRequestId:randomUUID()});
    record.diagnosticMs=initial.ms;
    await solve(initial.response,20,'diagnostic');
    const first=await start('agent/free-practice/start',{...ordinary,clientRequestId:randomUUID()});
    record.practiceMs=first.ms;
    await solve(first.response,5,'practice');
    const nextRoute='agent/free-practice/'+first.response.artifactId+'/continue';
    const nextBody={...ordinary,clientRequestId:randomUUID()};
    const [second,duplicate]=await Promise.all([start(nextRoute,nextBody),
      ...(!cold&&arg('duplicate')==='true'?[start(nextRoute,{...nextBody,clientRequestId:randomUUID()})]:[])]);
    if(duplicate){
      assert.equal(duplicate.response.roundId,second.response.roundId);
      record.duplicateMs=duplicate.ms;
    }
    record.continueMs=second.ms;
    assert.equal(second.response.batchIndex,2);
    assert.equal((await req(nextRoute,nextBody)).roundId,second.response.roundId);
    await solve(second.response,5,'continue');
    assert.equal(seen.size,30);
    const usage=await prisma.$queryRaw`SELECT count(*)::int AS n FROM practice_question_usage WHERE user_id = ${userId}`;
    assert.equal(usage[0].n,10);
    record.distinct=seen.size;
    evidence.cases.push(record);save();
    console.log('PASS',record.topic,lang,band,record.diagnosticMs,record.practiceMs,record.continueMs);
  }
  async function worker(){
    while(queue.length) {
      const job=queue.shift();
      try {await run(job)} catch(e){queue.length=0;throw e}
    }
  }
  const results=await Promise.allSettled(Array.from({length:jobCount},worker));
  for(const r of results)if(r.status==='rejected')throw r.reason;
  if(!cold){
    await warmer.runOnce();
    await warmer.runOnce();
  }
  const tasks=await prisma.verifiedQuestionGenerationTask.findMany({where:{id:{notIn:before.map(t=>t.id)}}});
  evidence.newTasks=tasks.length;
  evidence.tasks=tasks.map(t=>({source:t.input.source,topic:t.input.topicCode,band:t.input.difficulty,state:t.state,n:t.questionIds.length}));
  save();
  assert.equal(evidence.cases.length,codes.length*2);
  if(cold)assert.ok(evidence.newTasks>0);
  else {
    assert.ok(tasks.every(t=>t.userId===null && t.input.source.startsWith('inventory_') && t.state==='published'),'unexpected foreground generation or failed refill');
    console.log('PASS all starts used verified stock. Background questions',tasks.reduce((n,t)=>n+t.questionIds.length,0));
  }
};
