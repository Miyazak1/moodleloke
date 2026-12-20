'use strict';
// Supply rendered old/new files with synthetic values only. No live containers.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const [before,after]=process.argv.slice(2).map(file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')));
const active=['frontend','backend','db'].map(s=>{
  const service=before.services[s];
  return {State:{Running:true},Image:service.image,
    Config:{Labels:{'com.docker.compose.project':before.name,'com.docker.compose.service':s},
      Env:Object.entries(service.environment||{}).map(([k,v])=>k+'='+v)},
    Mounts:(service.volumes||[]).map(v=>({Type:v.type,Destination:v.target,Name:before.volumes[v.source].name}))};
});
function run(mutate,code) {
  const input=structuredClone([before,after,active]);
  mutate(...input);
  const r=spawnSync(process.execPath,[path.join(__dirname,'math143-compare-config.cjs')],{encoding:'utf8',input:JSON.stringify(input)});
  if(code) {
    assert.notEqual(r.status,0);
    assert(r.stderr.includes('CONFIG_MISMATCH '+code),r.stderr);
  } else {
    assert.equal(r.status,0,r.stderr);
    assert.match(r.stdout,/CONFIG_OK/);
  }
}
run(()=>{});
run((_,b)=>b.services.frontend.ports[0].published='18080','port');
run((_,b)=>b.services.backend.environment.MATH143_REALTIME_ENABLED='true','switches');
run((_,b)=>b.services.migrate.command=['node','scripts/deploy-migrate-and-seed.cjs'],'schema-only');
run((_,b,c)=>c[2].Mounts[0].Name='wrong','/var/lib/postgresql/data');
run((_,b,c)=>c[0].Image='another-image','frontend previous image');
run((_,b)=>b.services.backend.environment.AUTH_SECRET='drift','AUTH_SECRET');
run((_,b)=>b.services.migrate.environment.DATABASE_URL='postgresql://postgres@db:5432/wrong','migration connection');
console.log('CONFIG_TEST_OK 1 valid deployment, 7 rejected changes');
