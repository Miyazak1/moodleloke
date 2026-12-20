'use strict';
// Called only by the isolated loopback verification harness. Never seeds from production.
const assert=require('node:assert/strict');
const {VerifiedQuestionSupplyService}=require('../src/question-engine-plugin/verified-question-supply.service');
const {buildMathInitialDiagnosticPlan,diagnosticDifficultyBand}=require('../src/csca-special-practice/math-initial-diagnostic.policy');
const {verifiedMathSeedLimit}=require('../src/question-engine-plugin/verified-math-topic-binding');
module.exports=async function({app,prisma,provider,evidence,save,stage}){
  const url=new URL(process.env.DATABASE_URL);
  assert.equal(url.hostname,'127.0.0.1');
  assert.equal(url.pathname,'/math143_warm_acceptance');
  assert.equal(await prisma.user.count(),0);
  const supply=app.get(VerifiedQuestionSupplyService);
  if(stage==='inventory-audit'){
    const {readyForMathStock}=require('../../question-engine/figures/presentation.cjs');
    const sample=await prisma.cscaQuestion.findFirst({where:{sourceType:'verified_math_engine',status:'approved',
      generationMetadata:{path:['scopeId'],equals:'math-medium-derivative-application-v1:quadratic_tangent_line_equation'}}});
    if(sample){
      assert(readyForMathStock(sample));
      const copy=structuredClone(sample);
      copy.generationMetadata.sourceVerification.pedagogy.changesGate=!copy.generationMetadata.sourceVerification.pedagogy.changesGate;
      assert(!readyForMathStock(copy));
      assert(!readyForMathStock({...sample,prompt:sample.prompt+' changed'}));
      evidence.figureTamper='rejected';
    }
  }
  if(stage==='inventory-prebuild'){
    process.env.MATH143_PREBUILD_ENABLED='true';
    const service=app.get(require('../src/csca-special-practice/math-inventory.service').MathInventoryService);
    await service.runOnce(true);
    evidence.prebuild=(await prisma.questionSupplySchedulerState.findUniqueOrThrow({where:{id:'verified-math-143-inventory'}})).lastSummary;
    save();
  }
  const catalog=supply.diagnosticCatalog();
  const topics=await prisma.cscaExamTopic.findMany({where:{subject:'math',status:'published'},orderBy:{id:'asc'}});
  assert.equal(catalog.length,36);
  const plan=buildMathInitialDiagnosticPlan(topics,catalog,20).plannedTopics;
  const pick=(t,band,n,diag)=>provider.pickQuestions(null,diag?Array(n).fill(t):[t],n,band,
    {inventory:diag?'diagnostic':'practice',initialMathDiagnostic:diag});
  const cells=catalog.map(cell=>{
    const t=plan.find(p=>p.code===cell.topicCode),band=cell.difficulty;
    const topic={...t,targetDifficulty:{basic:'基础',medium:'中等',hard:'较难'}[band]};
    const slots=plan.filter(p=>p.code===cell.topicCode&&diagnosticDifficultyBand(p.targetDifficulty)===band).length;
    const finite=cell.scopes.filter(s=>s.samplingMode==='finite-stock-index');
    const seeds=finite.reduce((x,s)=>x+verifiedMathSeedLimit(s),0);
    const native=cell.scopes.length-finite.length;
    assert(native||seeds>=100+slots*10,'insufficient declared capacity '+cell.id);
    return {cell:cell.id,topic,band,slots,seeds,native};
  });
  assert.equal(new Set(cells.map(c=>c.cell)).size,36);
  const start=Date.now();
  evidence.catalog=cells;evidence.startedAt=new Date().toISOString();save();
  for(const c of cells)evidence.cases.push({code:c.cell});
  const probe=stage==='inventory-capacity';
  for(const goal of probe?[10]:[100]){
    for(const [i,c] of cells.entries()){
      const row=evidence.cases[i],t=Date.now();
      for(const diag of [true,false]){
        const target=diag?c.slots*(probe?1:10):goal;
        const key=diag?'diagnostic':'practice';
        if(!target){row[key]=0;continue}
        const count=async()=> (await pick(c.topic,c.band,target,diag)).length;
        let before=probe||stage==='inventory-build'?await count():0,retries=0;
        while((probe||stage==='inventory-build') && before<target){
          const n=Math.min(10,target-before);
          const id=[evidence.runId,i,diag,before,retries].join('-');
          try{
            const ids=await supply.prepareInventory(c.topic,c.band,diag,n,id);
            assert.equal(ids.length,n);before+=ids.length;
          }catch(e){
            if(++retries>2)throw e;
            before=await count();
          }
        }
        row[key]=await count();
        assert.equal(row[key],target,c.cell+' '+key);
      }
      row.ms=Date.now()-t;
      evidence.elapsedMs=Date.now()-start;save();
      console.log('pass',c.cell,row.practice,row.diagnostic,row.ms);
    }
  }
  const copies=probe?1:10;
  const check=await provider.pickQuestions(null,Array(copies).fill(plan).flat(),20*copies,undefined,{inventory:'diagnostic',initialMathDiagnostic:true});
  assert.equal(new Set(check.map(x=>x.questionId)).size,20*copies);
  const rows=await prisma.$queryRaw`SELECT count(*)::int AS n,
    count(distinct (generation_metadata->>'scopeId',generation_metadata->>'mathIdentityHash'))::int AS identities,
    count(distinct (topic_id,prompt))::int AS prompts,
    count(distinct (topic_id,generation_metadata#>>'{localizations,en,prompt}'))::int AS english,
    count(*) filter(where review_metadata#>>'{initialDiagnosticPublication,state}'='published')::int AS diagnostic
    FROM csca_questions where source_type='verified_math_engine' AND status='approved'`;
  const s=evidence.summary=rows[0];save();
  assert.equal(s.n,s.identities);assert.equal(s.n,s.prompts);
  assert.equal(s.n,s.english);
  assert.equal(s.diagnostic,20*copies);
  assert.equal(s.n,probe?380:3800);
  const [integrity]=await prisma.$queryRaw`
    WITH issued AS (
      SELECT t.id, t.input, e.value::int AS qid
      FROM verified_question_generation_tasks t, jsonb_array_elements_text(t.question_ids) e
      WHERE t.state='published' AND t.lease_owner IS NULL AND t.lease_until IS NULL
        AND t.user_id IS NULL AND t.input->>'source' IN ('inventory_practice','inventory_initial_diagnostic')
        AND jsonb_array_length(t.question_ids)=(t.input->>'requestedCount')::int)
    SELECT count(*)::int AS issued, count(DISTINCT q.id)::int AS linked,
      count(distinct q.prompt)::int AS unique_zh,
      count(distinct q.generation_metadata#>>'{localizations,en,prompt}')::int AS unique_en,
      (SELECT count(*)::int FROM verified_question_generation_tasks WHERE state <> 'published') AS unfinished
    FROM issued i JOIN csca_questions q ON q.id=i.qid AND q.topic_id=(i.input->>'topicId')::int
      AND q.generation_metadata->>'generationTaskId'=i.id
      AND ((i.input->>'source'='inventory_initial_diagnostic') = (q.review_metadata ? 'initialDiagnosticPublication'))
      AND q.review_metadata#>>'{mathEngine,independentMeasurementAllowed}'='false'
      AND q.review_metadata#>>'{mathEngine,providerCalls}'='0'
      AND q.review_metadata#>>'{mathEngine,costUsd}'='0'
      AND q.review_metadata#>>'{review,status}'='passed'
      AND q.status='approved'`;
  evidence.integrity=integrity;save();
  assert.deepEqual(integrity,{issued:s.n,linked:s.n,unique_zh:s.n,unique_en:s.n,unfinished:0});
  console.log('audit',s,evidence.elapsedMs);
};
