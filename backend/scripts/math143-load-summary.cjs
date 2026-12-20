'use strict';
// Read only the isolated HTTP runner's evidence, never its DB connection file.
// node backend/scripts/math143-load-summary.cjs <absolute results directory>
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const dir = process.argv[2];
assert.ok(dir && path.isAbsolute(dir));
function percentile(values, probability) {
  if (!values.length) return null;
  const sorted = [...values].sort((a,b) => a-b);
  return sorted[Math.ceil(probability*values.length)-1];
}
const rounded = n => Number.isFinite(n) ? Number(n.toFixed(2)) : null;
function summarize(run) {
  const {samples,config,timings} = run;
  const first = samples[0], last = samples.at(-1);
  const delta = k => last[k]-first[k];
  const peak = k => Math.max(...samples.map(s => s[k] || 0));
  const cpu = k => {
    const rates = samples.slice(1).flatMap((s,i) => {
      const dt = s.ms - samples[i].ms;
      return dt < 500 ? [] : [(s[k]-samples[i][k])/dt/10];
    });
    return {mean:rounded(delta(k)/delta('ms')/10),p95:rounded(percentile(rates,.95))};
  };
  const tasks = run.tasks ?? [];
  const background = tasks.filter(t => t.source.startsWith('inventory_'));
  const sum = (rows,k) => rows.reduce((acc,row) => acc + row[k],0);
  const produced = sum(background,'issued');
  const rounds = run.cases.flatMap(c => c.rounds);
  const span = Math.max(1,Math.floor(config.batches/4));
  const nextBatch = rs => {
    const starts = rs.map(x => x.startMs);
    return {count:rs.length,p50:percentile(starts,.5),p95:percentile(starts,.95),max:percentile(starts,1)};
  };
  const continued = rounds.filter(r => r.batch>1);
  return {
    run:run.runId,db:config.db,state:run.state,students:config.jobs,rounds:rounds.length,errors:run.errors.length,
    studentMs:run.studentMs,drainMs:run.drainMs,pool:config.pool,reserve:config.reserve,
    p95Ms:Object.fromEntries(Object.entries(timings).map(([k,v])=>[k,v.p95])),
    continueMs:nextBatch(continued),
    firstQuarter:nextBatch(continued.filter(r=>r.batch<=span+1)),
    lastQuarter:nextBatch(continued.filter(r=>r.batch>config.batches-span)),
    stock:{initial:config.stock.n,approved:last.approved,qualityHolds:last.held,
      generatedAfterStartServed:sum(rounds,'refill'),background:produced,foreground:sum(tasks,'issued')-produced,
      foregroundCalls:run.refills.filter(r=>r.name!=='prepareInventory').length,
      perActiveSecond:rounded(1000*produced/sum(background,'taskMs')),
      perWallSecond:rounded(1000*produced/delta('ms')),peakHints:peak('pending'),pending:run.pending},
    cpuPct:{node:cpu('cpuUs'),postgres:cpu('pgCpuUs'),
      workerMean:rounded((last.worker?.cpuUs-first.worker?.cpuUs)/delta('ms')/10)},
    peakMiB:{node:rounded(peak('rss')/1048576),postgres:rounded(peak('pgMem')/1048576),
      worker:rounded(last.worker?.peakRss/1048576)},
    workerStarts:last.worker?.starts,workerStartsInTest:last.worker?.starts-first.worker?.starts,maxInitMs:last.worker?.maxInitMs,
    combinedCpuCores:rounded((delta('cpuUs')+delta('pgCpuUs')+last.worker?.cpuUs-first.worker?.cpuUs)/delta('ms')/1000),
    peakCombinedCores:rounded(Math.max(...samples.slice(1).map((s,i)=>{
      const prior=samples[i],dt=s.ms-prior.ms;
      if(dt<500)return 0;
      return (s.cpuUs-prior.cpuUs+s.pgCpuUs-prior.pgCpuUs+s.worker.cpuUs-prior.worker.cpuUs)/dt/1000;
    }))),
    dbStats:{commits:delta('commits'),rollbacks:delta('rollbacks'),deadlocks:delta('deadlocks'),
      peakSessions:peak('sessions'),peakActive:peak('active'),peakWalWait:peak('wal'),peakLocks:peak('locks'),
      walSyncMeanMs:rounded(delta('walSyncMs')/delta('walSyncs')),
      hitPct:rounded(100*delta('hits')/(delta('hits')+delta('reads'))),growthMiB:rounded(delta('bytes')/1048576)},
    audit:run.audit,quality:run.quality,taskAudit:run.taskAudit,replayRollback:run.replayRollback,
    doubleDiagnostic:run.doubleDiagnostic,
    minRemaining:run.cases.length && run.cases.every(c=>Number.isInteger(c.remaining))
      ? Math.min(...run.cases.map(c=>c.remaining)) : null
  };
}
const results = fs.readdirSync(dir).filter(f=>/^inventory-load-[a-f0-9-]{36}\.json$/.test(f))
  .map(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')))
  .filter(r=>r.isolatedAcceptanceOnly && r.stage==='inventory-load' && r.state!=='running' &&
    r.samples?.length>1 && r.config && r.timings)
  .sort((a,b)=>a.startedAt.localeCompare(b.startedAt)).map(summarize);
console.log(JSON.stringify(results,null,2));
