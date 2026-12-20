'use strict';
// Read a private JSON array via stdin. Print only failing configuration keys.
const fs = require('node:fs');
const check = (ok, key) => { if (!ok) throw Error('CONFIG_MISMATCH ' + key); };
let input;
try { input=JSON.parse(fs.readFileSync(0,'utf8')); } catch { throw Error('Invalid configuration stream'); }
const [before, after, running] = input;
const active = Object.fromEntries(running.map(c=>[c.Config.Labels['com.docker.compose.service'],c]));
const values = obj=>Object.fromEntries(obj.Config.Env.map(k=>[k.slice(0,k.indexOf('=')),k.slice(k.indexOf('=')+1)]));
const same = (a,b) => JSON.stringify(a)===JSON.stringify(b);
for(const c of running) {
  check(c.Config.Labels['com.docker.compose.project']==='moodlelike-next' && c.State.Running,'running');
}
for(const cfg of [before,after]){
  check(cfg.name==='moodlelike-next','project');
  const {db,backend,frontend,migrate}=cfg.services;
  check(db.environment.POSTGRES_DB==='moodlelike' && db.environment.POSTGRES_USER==='postgres','db');
  check(backend.environment.UPLOADS_DIR==='/app/uploads','uploads');
  check(frontend.ports.length===1 && +frontend.ports[0].published===18081 && +frontend.ports[0].target===80,'port');
  check(!backend.ports?.length && !migrate.ports?.length,'exposed API');
  check(backend.environment.DATABASE_URL===migrate.environment.DATABASE_URL,'migration connection');
  check(URL.canParse(backend.environment.DATABASE_URL),'database URL');
  const u = new URL(backend.environment.DATABASE_URL);
  check(u.hostname==='db' && u.pathname==='/moodlelike' && u.username==='postgres','target database');
  for (const [name,path] of [['db','/var/lib/postgresql/data'],['backend','/app/uploads'],['backend','/backups']]){
    const mount=cfg.services[name].volumes.find(v=>v.target===path);
    const actual=active[name].Mounts.find(v=>v.Destination===path);
    check(mount?.type==='volume' && actual?.Type==='volume' && actual.Name===cfg.volumes[mount.source].name,path);
  }
}
for (const key of ['volumes','networks']) check(same(before[key],after[key]),key);
for (const key of ['db','redis']) check(same(before.services[key],after.services[key]),key);
for (const s of ['frontend','backend']) check(active[s].Image===before.services[s].image,s+' previous image');
for (const s of ['frontend','backend','migrate']) check(/^sha256:[0-9a-f]{64}$/.test(after.services[s].image),s+' candidate digest');
const prev=before.services.backend.environment, next=after.services.backend.environment, live=values(active.backend);
for(const k of Object.keys(prev)){
  check(String(prev[k]??'')===live[k] || (prev[k]==null && live[k]==null),k+' drift');
  if(!/^MATH143_|^PRACTICE_DAILY_LIMIT/.test(k) && k!=='DATABASE_URL')check(next[k]===prev[k],k);
}
const oldUrl=new URL(prev.DATABASE_URL),newUrl=new URL(next.DATABASE_URL);
for(const u of [oldUrl,newUrl])u.searchParams.delete('connection_limit');
check(oldUrl.href===newUrl.href,'connection');
check(new URL(next.DATABASE_URL).searchParams.get('connection_limit')==='16','connection pool');
check(next.MATH143_REALTIME_ENABLED==='false' && next.MATH143_INVENTORY_ENABLED==='true' &&
  next.MATH143_PREBUILD_ENABLED==='false' && next.PRACTICE_DAILY_LIMIT_ENABLED==='false','switches');
check(same(after.services.migrate.command,['node','scripts/prisma-cli.cjs','migrate','deploy']),'schema-only');
console.log('CONFIG_OK');
