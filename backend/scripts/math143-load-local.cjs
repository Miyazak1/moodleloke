'use strict';
// Called by verification-stock-live.cjs only for cloned, disposable local databases.
// One HTTP client per student, no response mocks or application retries.
const assert = require('node:assert/strict');
const {randomUUID} = require('node:crypto');
const {monitorEventLoopDelay} = require('node:perf_hooks');
const runtime = require('../../question-engine/math-v143/runtime.cjs');
const {MathInventoryService} = require('../src/csca-special-practice/math-inventory.service');
const {VerifiedQuestionSupplyService} = require('../src/question-engine-plugin/verified-question-supply.service');
const {LearningEvidenceWriterService} = require('../src/learning-intelligence/evidence/learning-evidence-writer.service');
const {buildMathInitialDiagnosticPlan,diagnosticDifficultyBand} = require('../src/csca-special-practice/math-initial-diagnostic.policy');
const sleep = ms => new Promise(resolve=>setTimeout(resolve,ms));
function stats(list) {
  if (!list.length) return {n:0};
  const v = list.slice().sort((a,b)=>a-b);
  const pct = p=>v[Math.ceil(v.length*p)-1];
  return {n:v.length,p50:pct(.5),p95:pct(.95),p99:pct(.99),max:v.at(-1)};
}

// Outside the timing window. Re-use actual submitted events and force rollback
// of both the evidence rows and outbox. No writes survive this probe.
async function checkReplay(prisma, expected) {
  const writer = new LearningEvidenceWriterService();
  const [{payload}] = await prisma.learningEvidenceOutbox.findMany({take:1});
  const outbox = await prisma.$queryRaw`
    SELECT o.payload FROM learning_evidence_outbox o JOIN learning_evidence_events e ON e.id=o.evidence_id
    WHERE e.user_id=${payload.userId} AND e.source_id=${payload.sourceId} ORDER BY e.event_sequence LIMIT 5`;
  const inputs = outbox.map(({payload:{recordedAt,eventSequence,firstAttempt,...input}})=>input);
  assert.equal(inputs.length,5);
  const rollback = new Error('intentional-local-rollback');
  await assert.rejects(prisma.$transaction(async tx=>{
    const previous = await tx.learningEvidenceEvent.count({where:{userId:payload.userId}});
    const replay = await writer.appendRoundInTransaction(tx,inputs);
    assert.ok(replay.every(r=>r.duplicate));
    const sourceId = randomUUID();
    const next = inputs.map(input=>({...input,sourceId,eventId:randomUUID()}));
    const written = await writer.appendRoundInTransaction(tx,next);
    assert.ok(written.every(r=>!r.duplicate));
    const rows = await tx.learningEvidenceEvent.findMany({where:{sourceId},orderBy:{eventSequence:'asc'}});
    assert.deepEqual(rows.map(r=>[r.firstAttempt,Number(r.eventSequence)]),next.map((_,i)=>[false,previous+i+1]));
    assert.equal(await tx.learningEvidenceOutbox.count(),expected+5);
    const conflictId = randomUUID();
    const conflict = next.map(input=>({...input,sourceId:conflictId}));
    await assert.rejects(writer.appendRoundInTransaction(tx,conflict),/LEARNING_EVIDENCE_IDEMPOTENCY_CONFLICT/);
    throw rollback;
  },{timeout:15000}),e=>e===rollback);
  assert.equal(await prisma.learningEvidenceEvent.count(),expected);
  assert.equal(await prisma.learningEvidenceOutbox.count(),expected);
}

module.exports=async function runLoad({app,prisma,user,provider,evidence,save,arg}) {
  const url=new URL(process.env.DATABASE_URL);
  assert.equal(url.hostname,'127.0.0.1');
  assert.match(url.pathname,/^\/math143_load_run_[a-z0-9]{1,18}$/);
  assert.equal(await prisma.user.count(),0);
  const jobs=Number(arg('jobs')||16),batches=Number(arg('batches')||4);
  const spread=Number(arg('spread')||4), pause=Number(arg('pause')||0);
  assert.ok([jobs,batches,spread,pause].every(Number.isInteger));
  assert.ok(jobs>=1&&jobs<=40&&batches>=1&&batches<=100&&spread>=1&&spread<=12&&pause>=0&&pause<=60000);
  const diagnostic=arg('diagnostic')!=='off';
  const warmer=app.get(MathInventoryService);
  const supply=app.get(VerifiedQuestionSupplyService);
  const topics=await prisma.cscaExamTopic.findMany({where:{subject:'math'},orderBy:{id:'asc'}});
  const before=await prisma.verifiedQuestionGenerationTask.count();
  const bank=arg('stock')==='bank';
  if(bank){
    assert(!supply.allowsStudentGeneration());
    assert.notEqual(process.env.MATH143_INVENTORY_ENABLED,'true');
  }else await warmer.runOnce();
  const scheduler=async()=>prisma.questionSupplySchedulerState.findUniqueOrThrow({where:{id:'verified-math-143-inventory'}});
  if(!bank)assert.equal((await scheduler()).lastStatus,'succeeded');
  const [stock]=await prisma.$queryRaw`SELECT max(id) AS max,count(*)::int AS n FROM csca_questions WHERE source_type='verified_math_engine' AND status='approved'`;
  if(bank)assert.equal(stock.n,3800);
  const rotate=Number(arg('rotate')||0);
  assert.ok(Number.isInteger(rotate)&&rotate>=0&&(!rotate||bank));
  const config={jobs,batches,spread,pause,diagnostic,bank,rotate,pool:Number(url.searchParams.get('connection_limit')),stock,db:url.pathname,pid:process.pid,reserve:Number(process.env.MATH143_INVENTORY_BATCHES)};
  const students=[];
  for(let i=0;i<jobs;i+=4)students.push(...await Promise.all(Array.from({length:Math.min(4,jobs-i)},()=>user())));
  const delays=monitorEventLoopDelay({resolution:20});
  const calls={},errors=[],samples=[],refills=[];
  Object.assign(evidence,{config,samples,errors,refills,startedAt:new Date().toISOString()});
  const t0=performance.now(),cpu0=process.cpuUsage();
  const now=()=>Math.round(performance.now()-t0);
  let refillsInProgress=0,peakRefills=0;
  for(const name of ['prepareInventory','preparePractice','prepareInitialDiagnostic']){
    const fn=supply[name].bind(supply);
    supply[name]=async(...args)=>{
      const at=now();
      peakRefills=Math.max(peakRefills,++refillsInProgress);
      const row={name,at,topic:name==='prepareInventory'?args[0].code:args[2][0]?.code};
      refills.push(row);
      try{
        const ids=await fn(...args);
        if(ids)row.n=ids.length;
        return ids;
      }catch(e){row.error=e.name;throw e}
      finally{row.ms=now()-at;refillsInProgress--}
    };
  }
  const rawPick=provider.pickQuestions.bind(provider);
  provider.pickQuestions=async(...args)=>{
    const start=now();
    try{return await rawPick(...args)}
    finally{(calls[args[4]?.inventory?'survey':'pick']??=[]).push(now()-start)}
  };
  const counters=async()=>{
    // Read only the dedicated local Docker PG16 cgroup, from the isolated database.
    const [row]=await prisma.$queryRaw`
      SELECT xact_commit::float8 AS commits,xact_rollback::float8 AS rollbacks,deadlocks::int AS deadlocks,
        blks_read::float8 AS reads,blks_hit::float8 AS hits,temp_bytes::float8 AS temp,
        blk_read_time AS "readMs",blk_write_time AS "writeMs",
        (SELECT wal_sync::float8 FROM pg_stat_wal) AS "walSyncs",
        (SELECT wal_sync_time FROM pg_stat_wal) AS "walSyncMs",
        (SELECT wal_write_time FROM pg_stat_wal) AS "walWriteMs",
        pg_database_size(current_database())::float8 AS bytes,
        (split_part(split_part(pg_read_file('/sys/fs/cgroup/cpu.stat',0,200),chr(10),1),' ',2))::float8 AS "pgCpuUs",
        pg_read_file('/sys/fs/cgroup/memory.current',0,64)::float8 AS "pgMem",
        (SELECT count(*)::int FROM pg_stat_activity WHERE datname=current_database() AND pid<>pg_backend_pid()) AS sessions,
        (SELECT count(*)::int FROM pg_stat_activity WHERE datname=current_database() AND state='active' AND pid<>pg_backend_pid()) AS active,
        (SELECT count(*)::int FROM pg_stat_activity WHERE datname=current_database() AND wait_event_type='Lock') AS locks,
        (SELECT count(*)::int FROM pg_stat_activity WHERE datname=current_database() AND wait_event IN ('WALWrite','WALSync')) AS wal,
        (SELECT count(*)::int FROM verified_question_generation_tasks WHERE state IN ('queued','running')) AS queued,
        (SELECT count(*)::int FROM csca_questions WHERE source_type='verified_math_engine' AND status='approved') AS approved,
        (SELECT count(*)::int FROM csca_question_quality_metrics WHERE needs_review) AS held
      FROM pg_stat_database WHERE datname=current_database()`;
    const cpu=process.cpuUsage(cpu0);
    samples.push({...row,ms:now(),cpuUs:cpu.user+cpu.system,rss:process.memoryUsage().rss,worker:runtime.usage(),
      pending:row.queued,lagMaxMs:Math.round(delays.max/1e6)});
    delays.reset();
  };
  let sampling;
  delays.enable();
  await counters();
  const timer=setInterval(()=>{
    if(!sampling)sampling=counters().catch(e=>errors.push({step:'monitor',message:e.code||e.name})).finally(()=>{sampling=null});
  },2000);
  const saveProgress=()=>{
    evidence.elapsed=now();
    evidence.timings=Object.fromEntries(Object.entries(calls).map(([key,list])=>[key,stats(list)]));
    save();
  };
  const progress=setInterval(saveProgress,10000);
  console.log('BEGIN',JSON.stringify(config));
  saveProgress();
  const run=async({req,userId},index)=>{
    const group=index%spread;
    const topic=topics[group],band=['basic','medium','hard'][group%3],lang=index%2?'en':'zh';
    const record={index,code:topic.code,band,lang,rounds:[]};
    evidence.cases.push(record);
    const ids=new Set(),identities=new Set(),prompts=new Set();
    let step,launch,batch;
    const http=async(label,...args)=>{
      step=label;
      const start=now();
      try {return await req(...args)}
      finally{(calls[label]??=[]).push(now()-start)}
    };
    try{
      const params={subject:'math',questionLanguage:lang};
      for(batch=diagnostic?0:1;batch<=batches;batch++){
        const n=batch?5:20,at=now();
        const bandIndex=(group+(rotate?Math.floor((batch-1)/rotate):0))%3;
        const currentBand=rotate&&batch?['basic','medium','hard'][bandIndex]:band;
        const ordinary={...params,clientRequestId:randomUUID(),practiceMode:'single_topic',focusTopicId:topic.id,questionCount:5,difficulty:currentBand};
        const label=batch===0?'diagnostic':batch===1?'practice':'continue';
        if(!batch)launch=await http(label,'agent/diagnostics/start',{...params,clientRequestId:randomUUID()});
        else if(batch===1)launch=await http(label,'agent/free-practice/start',ordinary);
        else launch=await http(label,'agent/free-practice/'+launch.artifactId+'/continue',ordinary);
        const startMs=now()-at;
        if(batch>1)assert.equal(launch.batchIndex,batch);
        const uri='csca-special-practice/adaptive/rounds/'+launch.roundId;
        const detail=await http('read',uri);
        assert.equal(detail.questions.length,n);
        const questionIds=detail.questions.map(q=>q.id);
        const rows=await prisma.$queryRaw`
          SELECT id,correct_answer AS answer,topic_id AS topic,designed_difficulty AS band,
                 CASE WHEN difficulty_confidence>=0.35 AND empirical_difficulty IS NOT NULL
                   THEN empirical_difficulty ELSE designed_difficulty END AS active_band,
                 (generation_metadata->>'scopeId') || ':' || (generation_metadata->>'mathIdentityHash') AS identity,
                 review_metadata->'initialDiagnosticPublication'->>'state' AS diagnostic
          FROM csca_questions WHERE id=ANY(${questionIds}::int[]) AND status='approved' AND source_type='verified_math_engine'`;
        assert.equal(rows.length,n);
        if(!batch){
          assert.equal(new Set(rows.map(row=>row.topic)).size,12);
          assert.ok(rows.every(row=>row.diagnostic==='published'));
          assert.deepEqual(['basic','medium','hard'].map(b=>rows.filter(row=>diagnosticDifficultyBand(row.band)===b).length),[6,10,4]);
        }
        const answers={},timeSpent={};
        let correct=0;
        for(const q of detail.questions){
          const row=rows.find(r=>r.id===q.id);
          assert(!bank||q.id<=stock.max);
          if(batch){
            assert.equal(q.topicId,topic.id);
            assert(!row.diagnostic);
            if(bank){
              assert.equal(diagnosticDifficultyBand(row.active_band),currentBand);
              const labels=lang==='zh'?['基础','中等','较难']:['Core','Medium','Advanced'];
              assert.equal(q.difficulty,labels[['basic','medium','hard'].indexOf(currentBand)]);
            }
          }
          assert.ok(row.identity&&!ids.has(q.id)&&!identities.has(row.identity)&&!prompts.has(q.prompt),'duplicate or missing question identity');
          ids.add(q.id);identities.add(row.identity);prompts.add(q.prompt);
          assert.ok(!('correctAnswer' in q)&&!('explanation' in q));
          if(bank&&lang==='en')assert(!/[\u3400-\u9fff]/.test(JSON.stringify([q.prompt,q.options])));
          const good=(index*17+q.id*13+batch*7)%100<({basic:83,medium:65,hard:42})[diagnosticDifficultyBand(row.band)];
          answers[q.id]=good?row.answer:q.options.filter(o=>o.id!==row.answer)[(index+batch+q.id)%3].id;
          if(good)correct++;
          timeSpent[q.id]=20+index%9;
        }
        if(pause&&batch)await sleep(pause);
        await http('save',uri,{answers,timeSpent,currentQuestion:n,expectedVersion:detail.round.version},200,'PATCH');
        const report=await http(batch?'submit':'diagnosticSubmit',uri+'/submit',{});
        assert.equal(report.summary.correctCount,correct);
        assert.equal(report.items.length,n);
        await http('settle','agent/practice-rounds/'+launch.roundId+'/settle',{});
        record.rounds.push({batch,band:currentBand,at,startMs,ms:now()-at,refill:rows.filter(q=>q.id>stock.max).length});
      }
      step='audit';
      const [usage]=await prisma.$queryRaw`SELECT count(*)::int AS n FROM practice_question_usage WHERE user_id=${userId}`;
      assert.equal(usage.n,batches*5);
      assert.equal(await prisma.cscaQuestionExposure.count({where:{userId,source:'adaptive_round:csca_question'}}),ids.size);
      record.distinct=ids.size;
    }catch(e){
      const msg=String(e.message).replace(/postgresql:\/\/[^\s]+/g,'[db]').slice(0,370);
      errors.push({index,step,batch,at:now(),message:msg});
      console.log('FAIL',index,step,batch,msg);
    }
  };
  try{
    await Promise.all(students.map(run));
    evidence.studentMs=now();
    const until=Date.now()+120000;
    while(warmer.running&&Date.now()<until)await sleep(250);
    evidence.drainMs=now()-evidence.studentMs;
    evidence.pending=await prisma.verifiedQuestionGenerationTask.count({where:{state:{in:['running','queued']}}});
    evidence.refilling=Boolean(warmer.running);
    evidence.peakRefills=peakRefills;
    const tasks=await prisma.$queryRaw`
      SELECT input->>'source' AS source,state,error_code AS error,count(*)::int AS tasks,
        sum(jsonb_array_length(question_ids))::int AS issued,
        round(sum(extract(epoch from updated_at-created_at))*1000)::float8 AS "taskMs"
      FROM verified_question_generation_tasks WHERE created_at >= ${new Date(evidence.startedAt)}
      GROUP BY 1,2,3`;
    evidence.tasks=tasks;
    evidence.addedTasks=await prisma.verifiedQuestionGenerationTask.count()-before;
    const [taskAudit]=await prisma.$queryRaw`
      SELECT count(*)::int AS invalid FROM verified_question_generation_tasks t
      WHERE t.created_at >= ${new Date(evidence.startedAt)} AND (
        t.state <> 'published' OR t.lease_owner IS NOT NULL OR t.lease_until IS NOT NULL OR
        jsonb_array_length(t.question_ids) <> (t.input->>'requestedCount')::int OR
        (SELECT count(DISTINCT q.id) FROM jsonb_array_elements_text(t.question_ids) AS item(value)
          JOIN csca_questions q ON q.id=item.value::int AND q.status='approved'
          AND q.topic_id=(t.input->>'topicId')::int) <> jsonb_array_length(t.question_ids)
      )`;
    evidence.taskAudit=taskAudit;
    evidence.lastStatus=bank?'bank_only':(await scheduler()).lastStatus;
    const [audit]=await prisma.$queryRaw`
      SELECT count(*)::int AS events, count(o.id)::int AS outbox,
        count(*) FILTER (WHERE NOT e.first_attempt OR o.payload->>'eventId' IS DISTINCT FROM e.event_id
          OR o.payload->>'eventSequence' IS DISTINCT FROM e.event_sequence::text)::int AS mismatched
      FROM learning_evidence_events e LEFT JOIN learning_evidence_outbox o ON o.evidence_id=e.id`;
    evidence.audit=audit;
    const [quality]=await prisma.$queryRaw`
      SELECT count(*)::int AS items, count(*) FILTER (WHERE m.attempt_count IS DISTINCT FROM r.n)::int AS stale
      FROM (SELECT i.question_id,count(*) AS n FROM csca_adaptive_round_items i
        JOIN csca_adaptive_rounds r ON r.id=i.round_id AND r.status='submitted' GROUP BY i.question_id) r
      LEFT JOIN csca_question_quality_metrics m ON m.question_id=r.question_id`;
    evidence.quality=quality;
    evidence.slowSql=await prisma.$queryRaw`
      SELECT left(query,150) AS pattern,calls::int,round(total_exec_time)::int AS ms,round(max_exec_time)::int AS peak
      FROM pg_stat_statements WHERE dbid=(SELECT oid FROM pg_database WHERE datname=current_database())
      ORDER BY total_exec_time DESC LIMIT 14`;
  }finally{
    clearInterval(timer);clearInterval(progress);
    await sampling;await counters();delays.disable();
    saveProgress();
  }
  console.log('SUMMARY',evidence.studentMs,evidence.drainMs,JSON.stringify(evidence.timings),JSON.stringify(evidence.tasks));
  assert.equal(errors.length,0);
  assert.equal(evidence.audit.events,jobs*(5*batches+(diagnostic?20:0)));
  assert.equal(evidence.audit.outbox,evidence.audit.events);
  assert.equal(evidence.audit.mismatched,0);
  assert.equal(evidence.quality.stale,0);
  assert.equal(evidence.pending,0);
  assert.equal(evidence.refilling,false);
  assert.equal(evidence.taskAudit.invalid,0);
  assert.equal(evidence.tasks.reduce((n,t)=>n+t.tasks,0),evidence.addedTasks);
  assert.equal(evidence.lastStatus,bank?'bank_only':'succeeded');
  if(bank){
    assert.equal(refills.length,0);
    assert.equal(evidence.addedTasks,0);
    assert.equal(samples.at(-1).approved,stock.n);
    assert.equal(samples.at(-1).worker.starts,samples[0].worker.starts);
    assert.equal(samples.at(-1).worker.cpuUs,samples[0].worker.cpuUs);
  }
  assert.ok(evidence.tasks.every(t=>t.state==='published'));
  assert.ok(refills.every(r=>!r.error));
  if(diagnostic){
    const plan=buildMathInitialDiagnosticPlan(topics,supply.diagnosticCatalog(),20);
    const double=[...plan.plannedTopics,...plan.plannedTopics];
    const stock=await rawPick(null,double,40,undefined,{inventory:'diagnostic',initialMathDiagnostic:true});
    assert.equal(new Set(stock.map(q=>q.questionId)).size,40);
    const held=await prisma.cscaQuestionQualityMetric.findMany({
      where:{needsReview:true,questionId:{in:stock.map(q=>q.questionId)}}
    });
    assert.equal(held.length,0);
    evidence.doubleDiagnostic=stock.length;
  }
  const target=bank?Math.max(0,config.reserve*5-Math.min(rotate||batches,batches)*5-10):Math.max(10,5*(config.reserve-1));
  for(const record of evidence.cases){
    const t=topics.find(t=>t.code===record.code);
    const group={topicId:t.id,code:t.code,title:t.title,module:t.module,targetDifficulty:record.band,reason:'load_check'};
    const available=await rawPick(students[record.index].userId,[group],bank?config.reserve*5:target,record.band,
      {inventory:'practice',unseenOnly:true});
    record.remaining=available.length;
    assert.ok(available.length>=target,'incomplete practice reserve '+record.code);
  }
  await checkReplay(prisma,evidence.audit.events);
  evidence.replayRollback='pass';
};
