'use strict';
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {MathInventoryService,mathRefillWindow}=require('../src/csca-special-practice/math-inventory.service');
const {VerifiedQuestionSupplyService}=require('../src/question-engine-plugin/verified-question-supply.service');
module.exports=async({app,prisma,provider,user,evidence,save})=>{
  const url=new URL(process.env.DATABASE_URL);
  assert.equal(url.hostname,'127.0.0.1');assert.match(url.pathname,/^\/math143_load_run_policy\d*$/);
  const record=(check,data=true)=>{evidence.cases.push({check,data});save();console.log('PASS',check,JSON.stringify(data))};
  const supply=app.get(VerifiedQuestionSupplyService);
  const warmer=app.get(MathInventoryService);
  assert.equal(supply.allowsStudentGeneration(),false);
  const at=s=>new Date('2026-12-18T'+s+':00+08:00');
  assert.deepEqual(['01:59','02:00','05:59','06:00'].map(s=>mathRefillWindow(at(s))),[false,true,true,false]);
  process.env.MATH143_REFILL_WINDOW='23:00-02:00';
  assert.deepEqual(['22:59','23:00','00:00','02:00'].map(s=>mathRefillWindow(at(s))),[false,true,true,false]);
  process.env.MATH143_REFILL_WINDOW='bad';assert(!mathRefillWindow(new Date()));
  const h=(new Date().getUTCHours()+8)%24;
  const hour=delta=>String((h+24+delta)%24).padStart(2,'0')+':00';
  const day=hour(3)+'-'+hour(5),night=hour(-1)+'-'+hour(2);
  Object.assign(process.env,{MATH143_REFILL_WINDOW:day,MATH143_INVENTORY_ENABLED:'true',
    MATH143_DIAGNOSTIC_SETS:'1',MATH143_INVENTORY_BATCHES:'2',MATH143_LOW_WATER:'5'});
  const tasks=()=>prisma.verifiedQuestionGenerationTask.count();
  const count=await tasks();
  await warmer.runOnce();await warmer.runOnce(true);
  assert.equal(await tasks(),count);
  record('daytime disabled, manual disabled, window boundaries');
  const topics=await prisma.cscaExamTopic.findMany({where:{subject:'math'}});
  const set=topics.find(t=>t.code==='M-SET-001');
  const row=(code,topicId)=>({code,topicId,title:code,module:'math',targetDifficulty:'基础',reason:'check'});
  const learners=await Promise.all([user(),user()]);
  const a=learners[0],kind='adaptive_round:csca_question';
  const legacy=['math-plane-geometry','math-solid-vector','math-complex','math-solid-geometry','math-function-basic',
    'math-sequence','math-function','math-calculus','math-probability','math-inequality','math-set'];
  const aliases=[];
  for(const code of legacy){
    const t=await prisma.cscaExamTopic.create({data:{code,title:code,subject:'math',status:'published',syllabusVersion:'2025'}});
    for(const band of ['basic','medium','hard']){
      const expected=5;
      const group=await provider.pickQuestions(a.userId,[row(code,t.id)],expected,band,{unseenOnly:true});
      assert.equal(group.length,expected,code+' '+band);
      assert(group.every(q=>q.topicId===t.id));
      const qs=await prisma.cscaQuestion.findMany({where:{id:{in:group.map(q=>q.questionId)}}});
      assert(qs.every(q=>!q.reviewMetadata.initialDiagnosticPublication));
      if(code==='math-solid-vector'||code==='math-complex')assert(qs.every(q=>q.generationMetadata.scopeId.includes(code==='math-complex'?':complex_':':vector_')));
    }
    aliases.push(t);
  }
  record('legacy host topics x three bands',aliases.length*3);
  const input={subject:'math',questionLanguage:'en',practiceMode:'single_topic',difficulty:'basic',questionCount:5};
  const launch=(t,actor=a,expected)=>actor.req('agent/free-practice/start',{...input,focusTopicId:t.id,clientRequestId:randomUUID()},expected);
  const open=await launch(aliases.at(-1));
  const uri='csca-special-practice/adaptive/rounds/'+open.roundId;
  const detail=await a.req(uri);
  assert(detail.questions.every(q=>q.topicId===aliases.at(-1).id));
  const aliasIds=detail.questions.map(q=>q.id);
  const answers=Object.fromEntries(aliasIds.map(id=>[id,'A']));
  await a.req(uri,{answers,currentQuestion:5,expectedVersion:detail.round.version},200,'PATCH');
  await a.req(uri+'/submit',{});
  await a.req('agent/practice-rounds/'+open.roundId+'/settle',{});
  const all=await provider.pickQuestions(null,[row(set.code,set.id)],500,'basic',{inventory:'practice'});
  const after=await provider.pickQuestions(a.userId,[row(set.code,set.id)],500,'basic',{unseenOnly:true});
  assert.equal(after.length,all.length-5);
  assert(after.every(q=>!aliasIds.includes(q.questionId)));
  record('legacy round and canonical history',aliasIds.length);
  // Both students share the same four remaining questions. No automatic
  // generation, no diagnostic leakage and no partially charged round.
  const ids=all.map(q=>q.questionId);
  const subgroup=aliases.find(t=>t.code==='math-complex');
  const complex=()=>provider.pickQuestions(a.userId,[row(subgroup.code,subgroup.id)],500,'basic',{unseenOnly:true});
  const complexIds=(await complex()).map(q=>q.questionId);
  await prisma.cscaQuestionExposure.createMany({
    data:complexIds.slice(0,-1).map(questionId=>({userId:a.userId,source:kind,questionId}))});
  assert.equal((await complex()).length,1);
  for(const actor of learners)await prisma.cscaQuestionExposure.createMany({
    data:ids.slice(0,-4).map(questionId=>({userId:actor.userId,source:kind,questionId})),skipDuplicates:true});
  const history=async()=>Promise.all([prisma.cscaQuestionExposure.count(),prisma.cscaAdaptiveRound.count(),
    prisma.$queryRaw`SELECT count(*)::int AS n FROM practice_question_usage`]);
  const before=await history();
  const err=await launch(set,learners[1],400);
  assert.equal(err.code,'ADAPTIVE_PRACTICE_POOL_EXHAUSTED');
  assert.equal(err.shortage.available,4);assert.deepEqual(await history(),before);
  assert.equal(await tasks(),count);
  record('partial batch refused without any generation or charges',err.shortage);
  const {buildMathInitialDiagnosticPlan,diagnosticDifficultyBand}=require('../src/csca-special-practice/math-initial-diagnostic.policy');
  const plan=buildMathInitialDiagnosticPlan(topics,supply.diagnosticCatalog(),20);
  const slot=plan.plannedTopics.find(t=>t.code==='M-STAT-002');
  const held=await provider.pickQuestions(null,Array(100).fill(slot),100,diagnosticDifficultyBand(slot.targetDifficulty),
    {initialMathDiagnostic:true,inventory:'diagnostic'});
  const heldIds=new Set(held.map(q=>q.questionId));
  assert.equal(heldIds.size,10);
  for(const questionId of heldIds)await prisma.cscaQuestionQualityMetric.upsert({
    where:{questionId},create:{questionId,needsReview:true},update:{needsReview:true}});
  const denied=await learners[1].req('agent/diagnostics/start',{subject:'math',questionLanguage:'en',clientRequestId:randomUUID()},400);
  assert.equal(denied.code,'MATH_DIAGNOSTIC_SUPPLY_INCOMPLETE');
  assert.deepEqual(await history(),before);
  assert.equal(await tasks(),count);
  record('incomplete diagnostic refused on quality hold');
  const state=()=>prisma.questionSupplySchedulerState.findUniqueOrThrow({where:{id:'verified-math-143-inventory'}});
  process.env.MATH143_REFILL_WINDOW=night;
  const other=new MathInventoryService(prisma,provider,supply);
  try{
    await Promise.all([other.runOnce(),warmer.runOnce()]);
    const s=await state();
    assert.equal(s.lastStatus,'succeeded');assert.equal(s.leaseOwner,null);
    const fresh=await provider.pickQuestions(a.userId,[row(set.code,set.id)],100,'basic',{inventory:'practice',unseenOnly:true});
    assert.equal(fresh.length,10);
    const filled=await complex();
    assert.equal(filled.length,5);
    assert.equal(filled.filter(q=>!complexIds.includes(q.questionId)).length,4);
    record('complex subset refilled independently of vector inventory',filled.length);
    const picked=await provider.pickQuestions(null,plan.plannedTopics,20,undefined,{initialMathDiagnostic:true,inventory:'diagnostic'});
    assert.equal(picked.length,20);assert(picked.every(q=>!heldIds.has(q.questionId)));
    assert.equal(s.lastSummary.supplied,11);
    const n=await tasks();assert(n>count);assert.deepEqual(await history(),before);
    await other.runOnce();
    assert.equal(await tasks(),n);
    record('two schedulers, shared deficit, held replacement, restart idempotence',s.lastSummary);
  }finally{await other.onModuleDestroy()}
};
