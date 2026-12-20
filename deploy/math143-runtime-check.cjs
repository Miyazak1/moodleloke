'use strict';
// Execute inside the running backend. No secrets are sent to the terminal.
const assert=require('node:assert/strict');
const env=process.env;
async function main() {
  const mode=process.argv[2];
  const url=new URL(env.DATABASE_URL);
  assert(['previous','candidate'].includes(mode));
  assert(url.hostname==='db' && url.pathname===(process.argv[3]==='--local-rehearsal'?'/moodlelike_math143_diagnostic_acceptance':'/moodlelike'));
  const headers=env.OPS_READY_TOKEN?{authorization:'Bearer '+env.OPS_READY_TOKEN}:{};
  const r=await fetch('http://127.0.0.1:3000/api/v1/ops/ready',{headers,signal:AbortSignal.timeout(5000)});
  const b=await r.json();
  assert(r.ok && b.status==='ready' && b.database.connected);
  if(mode==='candidate'){
    assert.equal(b.studentAgent.status,'ready');
    assert.equal(b.questionEngine.status,'ready');
    assert.equal(b.questionEngine.selectedPluginId,'verified-math-1.43');
    assert.equal(env.MATH143_REALTIME_ENABLED,'false');
    assert.equal(env.MATH143_PREBUILD_ENABLED,'false');
    assert.equal(env.MATH143_INVENTORY_ENABLED,'true');
    assert.equal(env.MATH143_REFILL_WINDOW,'02:00-06:00');
    assert.notEqual(env.PRACTICE_DAILY_LIMIT_ENABLED,'true');
  }
  console.log(JSON.stringify({mode,status:b.status,engine:b.questionEngine?.status,agent:b.studentAgent?.status}));
}
main().catch(()=>{console.error('RUNTIME_CHECK_FAILED');process.exitCode=1});
