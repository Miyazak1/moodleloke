'use strict';
// Rehearse ONLY on a fresh, internal Docker Desktop network. No repository .env.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname,'../..');
const [dir,tag,stage] = process.argv.slice(2);
assert.ok(path.isAbsolute(dir));
assert.match(tag,/^m143-imglocal-[0-9-]+$/);
const project = 'local-' + tag;
const dbName = 'moodlelike_math143_diagnostic_acceptance';
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) =>
  /^(PATH|PATHEXT|SYSTEMROOT|USERPROFILE|HOME|TMP|TEMP|APPDATA|LOCALAPPDATA|PROGRAMDATA|WINDIR|COMSPEC|ProgramFiles|ProgramW6432|ProgramFiles\(x86\)|CommonProgramFiles|HOMEDRIVE|HOMEPATH|DOCKER_CONFIG)$/i.test(k)));
const file = name => path.join(dir,name);
const read = name => JSON.parse(fs.readFileSync(file(name),'utf8'));
const save = (name,data) => {
  const tmp=file(name+'.'+process.pid+'.tmp');
  fs.writeFileSync(tmp,JSON.stringify(data,null,2)+'\n',{mode:0o600});
  fs.renameSync(tmp,file(name));
};
const pause = ms => new Promise(r=>setTimeout(r,ms));
function docker(args,input,extras={}) {
  const r=spawnSync('docker',['--context','desktop-linux',...args],{
    windowsHide:true,cwd:root,encoding:'utf8',maxBuffer:64*1024*1024,timeout:900000,input,
    env:{...env,...extras}
  });
  if(r.error)throw r.error;
  if(r.status!==0)throw Error('Docker '+args[0]+' failed: '+String(r.stderr).replace(/postgresql:\/\/\S+/g,'[db]').slice(-960));
  return r.stdout.trim();
}
assert.match(docker(['context','inspect','desktop-linux','--format','{{.Endpoints.docker.Host}}']),/^npipe:\/\/.*dockerDesktopLinuxEngine$/i);
const blank=file('empty.env'),config=file('offline.private.json');
const cfgArgs=['compose','--env-file',blank,'-p',project];
const compose=(args,input)=>docker([...cfgArgs,'-f',config,...args],input);
const exec=(service,args,input)=>compose(['exec','-T',service,...args],input);
const db=(sql,database=dbName)=>exec('db',['psql','-XAtq','-v','ON_ERROR_STOP=1','-U','postgres','-d',database],sql);
const run=(service,args,input)=>compose(['run','-T','--rm','--pull','never','--no-deps',service,...args],input);
const up=(...names)=>compose(['up','--pull','never','--no-build','--no-deps','-d',...names]);
const recordPath='acceptance.json';
let report=fs.existsSync(file(recordPath))?read(recordPath):{project,checks:[],images:{}};
assert.equal(report.project,project);
const mark=(name,value=true)=>{report.checks.push({at:new Date().toISOString(),name,value});save(recordPath,report);console.log(name,JSON.stringify(value).slice(0,360))};
function render(bank=false){
  assert(!fs.existsSync(config),'Use a new isolated directory');
  assert.equal(docker(['ps','-aq','--filter','label=com.docker.compose.project='+project]),'');
  assert.equal(docker(['volume','ls','-q','--filter','label=com.docker.compose.project='+project]),'');
  assert.equal(docker(['network','ls','-q','--filter','name=^'+project+'_']),'');
  fs.writeFileSync(blank,'# local only\n');
  const secret=()=>crypto.randomBytes(36).toString('hex');
  const vars={POSTGRES_DB:dbName,POSTGRES_PASSWORD:secret(),AUTH_SECRET:secret(),PAYMENT_CALLBACK_SECRET:secret(),
    ADMIN_BOOTSTRAP_PASSWORD:secret(),PUBLIC_APP_ORIGIN:'http://frontend',PRISMA_CONNECTION_LIMIT:'16',PRISMA_POOL_TIMEOUT:'30'};
  for(const name of ['backend','migrate','frontend','db','redis']){
    const ref=name==='db'?'postgres:16-alpine':name==='redis'?'redis:7-alpine':'moodlelike-'+name+':'+tag;
    const [info]=JSON.parse(docker(['image','inspect',ref]));
    assert.equal(info.Os+'/'+info.Architecture,'linux/amd64');
    report.images[name]={id:info.Id,size:info.Size,layers:info.RootFS.Layers.length};
    vars['MATH143_RELEASE_'+name.toUpperCase()+'_IMAGE']=info.Id;
  }
  function template(flags){
    return JSON.parse(docker([...cfgArgs,'-f','deploy/docker-compose.prod.yml','-f','deploy/docker-compose.math143-release.yml',
      'config','--no-env-resolution','--format','json'],undefined,{...vars,...flags}));
  }
  const off=template({});
  assert.equal(off.services.backend.environment.MATH143_INVENTORY_ENABLED,'false');
  assert.equal(off.services.backend.environment.QUESTION_ENGINE_PLUGIN_ENABLED,'false');
  const c=template({MATH143_GENERATION_ENABLED:'true',MATH143_INVENTORY_ENABLED:'true',
    MATH143_REFILL_WINDOW:'00:00-23:59',MATH143_DIAGNOSTIC_SETS:'2',MATH143_INVENTORY_BATCHES:'5'});
  assert.deepEqual(c.volumes,off.volumes);
  const b=c.services.backend.environment;
  assert.equal(c.services.backend.init,true);
  assert(['1m0s','60s'].includes(c.services.backend.stop_grace_period));
  assert.equal(b.MATH143_INVENTORY_BATCHES,'5');
  assert.equal(b.MATH143_INVENTORY_ENABLED,'true');
  assert.equal(b.MATH143_REALTIME_ENABLED,'false');
  assert.equal(b.QUESTION_ENGINE_PLUGIN_ID,'verified-math-1.43');
  assert.equal(b.PRACTICE_DAILY_LIMIT_ENABLED,'false');
  assert.match(b.DATABASE_URL,/connection_limit=16&pool_timeout=30/);
  assert.deepEqual(c.services.migrate.command,['node','scripts/prisma-cli.cjs','migrate','deploy']);
  for(const service of Object.keys(c.services))if(!report.images[service])delete c.services[service];
  for(const [name,s] of Object.entries(c.services)){
    delete s.build;delete s.env_file;delete s.ports;delete s.restart;
    s.image=report.images[name].id;
    s.pull_policy='never';
    s.networks=['offline'];
    assert(!s.container_name&&!s.network_mode&&!s.privileged);
    for(const mount of s.volumes||[])assert.equal(mount.type,'volume');
    if(s.healthcheck) s.healthcheck.test=s.healthcheck.test.map(a=>a.replace(/\$+\{/g,'$$'+'$'+'{'));
  }
  c.networks={offline:{internal:true,ipam:{config:[{subnet:'10.252.214.0/28'}]}}};
  for(const [key,v] of Object.entries(c.volumes)){assert(!v.external);c.volumes[key]={};}
  Object.assign(b,{OPS_READY_TOKEN:secret(),AGENT_WEB_ENABLED:'true',CSCA_AGENT_PRACTICE_WRITE_ENABLED:'true',
    MOODLELIKE_HOST_INTEGRATION_MODE:'standalone',MOODLELIKE_HOST_CONTRACT_VERSION:'cscalite-agent-host-v1',
    AI_GATEWAY_ENABLED:'true',AI_DEFAULT_PROVIDER:'deepseek',DEEPSEEK_PERSONAL_DEFAULT_MODEL:'deepseek-flash',
    DEEPSEEK_PERSONAL_API_KEYS:'fake-unused-internal-network',MATH143_DIAGNOSTIC_LOCAL_ACCEPTANCE:'1'});
  c.services.backend.cpus=2;
  c.services.backend.mem_limit='2g';
  c.services.db.cpus=1;
  c.services.db.mem_limit='2g';
  c.services.db.command=['postgres','-c','track_wal_io_timing=on','-c','track_io_timing=on'];
  c.services.redis.mem_limit='192m';
  c.services.frontend.mem_limit='128m';
  c.services.migrate.mem_limit='1g';
  if(bank){
    // Explicit, private /28 even if Docker has exhausted its automatic pools.
    const subnet=process.env.MATH143_LOCAL_SUBNET ?? '10.252.215.0/28';
    assert.match(subnet,/^10\.252\.(?:[1-9]?\d|1\d\d|2[0-4]\d|25[0-5])\.0\/28$/);
    c.networks.offline.ipam.config[0].subnet=subnet;
    c.services.db.healthcheck.start_period='180s';
    Object.assign(b,{MATH143_INVENTORY_ENABLED:'false',MATH143_REFILL_WINDOW:'02:00-06:00',
      MATH143_INVENTORY_BATCHES:'20',MATH143_DIAGNOSTIC_SETS:'10',MATH143_LOW_WATER:'30'});
    for(const [name,cpus,mb] of [['backend',1.8,1216],['db',1,960],['redis',.1,128],['frontend',.1,128],['migrate',1,1024]]){
      Object.assign(c.services[name],{cpus,mem_limit:mb+'m',memswap_limit:mb+'m'});
    }
    report.bank=true;
  }
  save('offline.private.json',c);
  const check=JSON.parse(compose(['config','--format','json']));
  assert(check.networks.offline.internal);
  for(const s of Object.values(check.services)){assert(!s.ports?.length);assert.deepEqual(Object.keys(s.networks),['offline']);}
  mark('isolated_render',{services:Object.keys(check.services),internalOnly:true,envFile:false});
}
function checkLocal(){
  const c=read('offline.private.json');
  assert(c.networks.offline.internal);
  assert.equal(c.name,project);
  assert(!c.networks.offline.external&&!c.networks.offline.name);
  for(const v of Object.values(c.volumes))assert.deepEqual(v,{});
  for(const [name,s] of Object.entries(c.services)){
    assert.equal(s.image,report.images[name].id);assert.deepEqual(s.networks,['offline']);
    assert(!s.container_name&&!s.ports&&!s.env_file&&!s.build&&!s.network_mode&&!s.privileged);
    for(const v of s.volumes||[])assert(v.type==='volume'&&Object.hasOwn(c.volumes,v.source));
  }
  assert.equal(c.services.db.environment.POSTGRES_DB,dbName);
  return c;
}
const schemaCheck=()=>db('select count(*) from _prisma_migrations where finished_at is not null and rolled_back_at is null;');
function snapshot(database){
  // Keep historical small-fixture fingerprints comparable for the original rehearsal.
  if(!report.bank)return db(String.raw`SET TIME ZONE 'UTC';
  SELECT format('SELECT %L,count(*),md5(coalesce(string_agg(row_to_json(t)::text, E''\n'' ORDER BY row_to_json(t)::text COLLATE "C"),'''')) FROM %I.%I t;',tablename,schemaname,tablename)
  FROM pg_tables WHERE schemaname='public' ORDER BY tablename
  \gexec`,database).split('\n').map(x=>x.trim());
  return db(String.raw`SET TIME ZONE 'UTC';
  SELECT format('SELECT %L,count(*),md5(coalesce(string_agg(h, E''\n'' ORDER BY h COLLATE "C"),'''')) FROM (SELECT md5(row_to_json(t)::text) AS h FROM %I.%I t) hashes;',tablename,schemaname,tablename)
  FROM pg_tables WHERE schemaname='public' ORDER BY tablename
  \gexec`,database).split('\n').map(x=>x.trim());
}
function backup(label) {
  assert.match(label,/^[a-z]+$/);
  const db2='moodlelike_math143_restore';
  const before=snapshot(dbName);
  const dump='/tmp/'+label+'.dump';
  const bytes=Number(exec('db',['sh','-ec','pg_dump -U postgres -Fc -d '+dbName+' -f '+dump+' && wc -c <'+dump]));
  assert(bytes>0);
  if(report.bank){
    const sha=exec('db',['sha256sum',dump]).split(' ')[0];
    docker(['cp',project+'-db-1:'+dump,file(label+'.dump')]);
    assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file(label+'.dump'))).digest('hex'),sha);
    mark('export_'+label,{sha,bytes});
  }
  if(label==='before')exec('db',['createdb','-U','postgres',db2]);
  const target=label==='before'?db2:'moodlelike_img_'+label+'_restore';
  if(label!=='before')exec('db',['createdb','-U','postgres',target]);
  if(report.bank){
    docker(['cp',file(label+'.dump'),project+'-db-1:/tmp/replay-'+label+'.dump']);
  }
  exec('db',['pg_restore','--single-transaction','--exit-on-error','-U','postgres','-d',target,
    report.bank?'/tmp/replay-'+label+'.dump':dump]);
  assert.deepEqual(snapshot(target),before);
  save(label+'-tables.json',before);
  mark('restore_'+label,{tables:before.length,bytes,dbBytes:Number(db('select pg_database_size(current_database());'))});
}
function preflight(baseline) {
  const code=fs.readFileSync(path.join(root,'deploy/math143-migration-preflight.cjs'),'utf8');
  const script="process.env.DATABASE_URL=process.env.DATABASE_URL.replace('"+dbName+"','moodlelike_math143_restore');\n"+code;
  const result=JSON.parse(run('migrate',['node','-','--local-rehearsal'],script));
  assert.equal(result.baseline,baseline);assert.equal(result.status,'pass');
  mark('preflight_'+baseline,result);
}
function bootstrap(){
  checkLocal();
  compose(['up','--no-build','--pull','never','--wait','--wait-timeout','300','-d','db','redis']);
  assert.equal(db("select count(*) from pg_tables where schemaname='public';"),'0');
  // Use only the first 102 migration directories on a fresh disposable DB.
  // Never drop or modify migrations in place.
  const makeBaseline=`set -eu
    mkdir -p /tmp/pre/prisma/migrations
    cp backend/prisma/schema.prisma /tmp/pre/prisma/
    cp backend/prisma/migrations/migration_lock.toml /tmp/pre/prisma/migrations/
    for d in backend/prisma/migrations/0*/; do
      case "$d" in */0102_*/|*/0103_*/|*/0104_*/|*/0105_*/) continue;; esac
      cp -r "$d" /tmp/pre/prisma/migrations/
    done
    backend/node_modules/.bin/prisma migrate deploy --schema /tmp/pre/prisma/schema.prisma`;
  run('migrate',['sh','-ec',makeBaseline]);
  assert.equal(schemaCheck(),'102');
  const topics=JSON.parse(fs.readFileSync(path.join(root,'docs/csca-math-syllabus-2025.json'))).topics;
  const fixture=`const {PrismaClient}=require('./backend/node_modules/@prisma/client');const p=new PrismaClient();
  (async()=>{
    for(const t of ${JSON.stringify(topics)})await p.cscaExamTopic.create({data:{code:t.code,subject:'math',title:t.title,module:t.module,weight:t.weight??1,syllabusVersion:'2025',status:'published'}});
    for(const subject of ['math','physics','chemistry']){
      const t=await p.cscaExamTopic.create({data:{code:'LOCAL-BANK-'+subject,subject,title:'Offline sample',status:'published',syllabusVersion:'2025'}});
      await p.cscaQuestion.create({data:{topicId:t.id,subject,status:'approved',sourceType:'external_oer',designedDifficulty:'基础',syllabusVersion:'2025',questionType:'single_choice',prompt:subject+' sample',options:['A','B','C','D'].map(id=>({id,text:id})),correctAnswer:'A',explanation:'A',knowledgeTags:[]}});
    }
  })().finally(()=>p.$disconnect());`;
  run('migrate',['node','-'],fixture);
  mark('baseline_0101',{migrationCount:schemaCheck(),questions:db('select count(*) from csca_questions;')});
}
function upgrade(){
  checkLocal();
  if(db("select count(*) from pg_database where datname='moodlelike_math143_restore';")==='0')backup('before');
  const prior=read('before-tables.json').filter(l=>!l.startsWith('_prisma_migrations|'));
  preflight('0101');
  compose(['up','--no-build','--pull','never','--no-deps','--exit-code-from','migrate','migrate']);
  assert.equal(schemaCheck(),'106');
  assert.equal(db("select to_regclass('public.idx_math_diagnostic_stock') is not null;"),'t');
  assert.equal(db("select to_regclass('public.idx_math_inventory_identity_lookup') is not null;"),'t');
  assert.equal(db("select to_regclass('public.practice_question_usage') is not null and to_regclass('public.student_feedback') is not null;"),'t');
  const keep=snapshot(dbName).filter(l=>!/^(_prisma_migrations|practice_question_usage|student_feedback)\|/.test(l));
  assert.deepEqual(keep,prior);
  const res=run('migrate',['node','scripts/prisma-cli.cjs','migrate','deploy']);
  assert.match(res,/No pending migrations/i);
  mark('upgrade_0105_twice',{unchangedTables:prior.length});
}
function localScript(name){
  return fs.readFileSync(path.join(__dirname,name),'utf8');
}
function probe(mode){
  const result=exec('backend',['node','-',mode],localScript('production-image-student.cjs'));
  const data=JSON.parse(result.split('\n').at(-1));
  save(mode+'.json',data);
  mark(mode,data);
}
function status(){
  return db("select last_status,coalesce(last_summary::text,''),(select count(*) from csca_questions where source_type='verified_math_engine' and status='approved'),(select count(*) from verified_question_generation_tasks where state='failed') from question_supply_scheduler_states where id='verified-math-143-inventory';");
}
async function start(){
  const c=checkLocal();
  assert.equal(schemaCheck(),'106');
  const started=Date.now();
  up('backend','frontend');
  assert.equal(docker(['network','inspect',project+'_offline','--format','{{.Internal}}']),'true');
  for(const s of ['backend','frontend','redis','db']){
    const id=compose(['ps','-q',s]);
    const [info]=JSON.parse(docker(['inspect',id]));
    assert.deepEqual(Object.keys(info.NetworkSettings.Networks),[project+'_offline']);
    assert.equal(info.Image,report.images[s].id);
    assert(!info.Mounts.some(m=>m.Type==='bind'));
  }
  mark('start',{ms:Date.now()-started,production:c.services.backend.environment.NODE_ENV});
  probe('ready');
  mark('cold_start_until_ready_ms',Date.now()-started);
}
async function warm(){
  checkLocal();
  const deadline=Date.now()+1800000;
  while(Date.now()<deadline){
    const row=status();
    console.log('Inventory',row);
    if(row.startsWith('failed'))throw Error('inventory failed');
    if(row.startsWith('succeeded')) {
      const count=Number(row.split('|')[2]);
      assert(count>=920);
      assert(row.endsWith('|0'));
      const sql="select round(extract(epoch from last_completed_at-last_started_at),2) from question_supply_scheduler_states where id='verified-math-143-inventory';";
      mark('warm',{count,seconds:db(sql),bytes:db('select pg_database_size(current_database());')});
      return;
    }
    await pause(18000);
  }
  throw Error('warm timeout');
}
function switches(generation,inventory){
  const c=checkLocal(),e=c.services.backend.environment;
  e.QUESTION_ENGINE_PLUGIN_ENABLED=e.MOODLELIKE_MATH_ENGINE_ENABLED=String(generation);
  e.MATH143_INVENTORY_ENABLED=String(inventory);
  save('offline.private.json',c);
  up('backend');
  probe(generation?'ready':'inactive');
}
async function verify(){
  checkLocal();
  const n=db('select count(*) from verified_question_generation_tasks;');
  switches(false,false);
  probe('bank');
  assert.equal(db('select count(*) from verified_question_generation_tasks;'),n);
  switches(true,false);
  probe('retained');
  mark('on_off_switches_and_data_retention');
}
async function finish(){
  checkLocal();
  const audit=JSON.parse(db(`SELECT json_build_object(
    'drafts',(select count(*) from csca_questions where source_type='ai' and status='pending_review'),
    'draftsIssued',(select count(*) from csca_adaptive_round_items i join csca_questions q on q.id=i.question_id where q.source_type='ai'),
    'approved',(select count(*) from csca_questions where source_type='verified_math_engine' and status='approved'),
    'identities',(select count(distinct (generation_metadata->>'scopeId',generation_metadata->>'mathIdentityHash')) from csca_questions where source_type='verified_math_engine' and status='approved'),
    'feedback',(select count(*) from student_feedback where target_kind='question'),
    'unpublishedTasks',(select count(*) from verified_question_generation_tasks where state<>'published'))`));
  assert.equal(audit.draftsIssued,0);assert.equal(audit.unpublishedTasks,0);
  assert.equal(audit.approved,audit.identities);
  assert(audit.feedback>=1);
  mark('final_audit',audit);
  compose(['stop','--timeout','60','frontend','backend']);
  if(db("select count(*) from pg_database where datname='moodlelike_img_after_restore';")==='0')backup('after');
  assert.deepEqual(snapshot('moodlelike_img_after_restore'),snapshot(dbName));
  const script=fs.readFileSync(path.join(root,'deploy/math143-migration-preflight.cjs'),'utf8');
  const sql="process.env.DATABASE_URL=process.env.DATABASE_URL.replace('"+dbName+"','moodlelike_math143_restore');\n";
  const upgradeCopy="process.env.DATABASE_URL=process.env.DATABASE_URL.replace('"+dbName+"','moodlelike_math143_restore');process.argv=['node','scripts/prisma-cli.cjs','migrate','deploy'];require('./scripts/prisma-cli.cjs');";
  run('migrate',['node','-'],upgradeCopy);
  const result=JSON.parse(run('migrate',['node','-','--local-rehearsal'],sql+script));
  assert.deepEqual(result.pending,[]);assert.equal(result.baseline,'0105');
  mark('preflight_0105',result);
  compose(['stop','--timeout','60','db','redis']);
  assert.equal(compose(['ps','--status','running','-q']),'');
  mark('stopped');
}
async function sample(suffix=''){
  checkLocal();
  const names=['backend','db','frontend','redis'].map(s=>project+'-'+s+'-1');
  const out=file('resource-samples'+suffix+'.ndjson');
  const deadline=Date.now()+1200000;
  while(Date.now()<deadline){
    if(fs.existsSync(file('stop-sampling'+suffix)))break;
    const at=new Date().toISOString();
    const lines=docker(['stats','--no-stream','--format','{{json .}}',...names]);
    const stats=lines.split('\n').filter(Boolean).map(l=>JSON.parse(l)).map(s=>({
      name:s.Name.slice(project.length+1,-2),cpu:s.CPUPerc,memory:s.MemUsage,io:s.BlockIO
    }));
    fs.appendFileSync(out,JSON.stringify({at,stats})+'\n');
    await pause(suffix ? 150 : 1500);
  }
}
function resources(label){
  checkLocal();
  if(label==='preflow'){
    const counts=JSON.parse(db(`WITH cells AS (
      SELECT topic_id,designed_difficulty,
        count(*) FILTER (WHERE review_metadata #>> '{initialDiagnosticPublication,state}'='published') AS diagnostic,
        count(*) FILTER (WHERE review_metadata #>> '{initialDiagnosticPublication,state}' IS DISTINCT FROM 'published') AS practice
      FROM csca_questions WHERE source_type='verified_math_engine' AND status='approved'
      GROUP BY topic_id,designed_difficulty)
      SELECT json_build_object('cells',count(*),'topics',count(DISTINCT topic_id),'diagnostic',sum(diagnostic),
        'practice',sum(practice),'min',min(practice)) FROM cells`));
    assert.equal(counts.cells,36);assert.equal(counts.topics,12);
    assert(counts.diagnostic>=20&&counts.min>=25,JSON.stringify(counts));
    mark('inventory_matrix',counts);
  }
  const stats={};
  for(const s of ['backend','db','frontend','redis']){
    stats[s]=docker(['exec',project+'-'+s+'-1','sh','-ec',
      'cd /sys/fs/cgroup; cat cpu.stat memory.events; echo peak_bytes $(cat memory.peak); grep -E "^(anon|file) " memory.stat; cat io.stat']);
  }
  stats.dbStats=JSON.parse(db(`SELECT json_build_object('db_bytes',pg_database_size(current_database()),
    'wal_bytes',w.wal_bytes,'wal_sync',w.wal_sync,'wal_sync_ms',w.wal_sync_time,'wal_write_ms',w.wal_write_time,
    'connections',d.numbackends,'commits',d.xact_commit,'rollbacks',d.xact_rollback,'deadlocks',d.deadlocks,
    'temp_bytes',d.temp_bytes,'read_ms',d.blk_read_time,'written_ms',d.blk_write_time,
    'questions', (select count(*) from csca_questions), 'tasks',(select count(*) from verified_question_generation_tasks),
    'failed',(select count(*) from verified_question_generation_tasks where state='failed'))
    FROM pg_stat_database d,pg_stat_wal w WHERE d.datname=current_database()`));
  save(label+'.json',stats);
  mark(label,stats.dbStats);
}
function summarize(suffix=''){
  const flow=read('flow'+suffix+'.json'),before=read('preflow'+suffix+'.json'),after=read('postflow'+suffix+'.json');
  const warm=report.checks.find(k=>k.name==='warm');
  const rows=fs.readFileSync(file('resource-samples'+suffix+'.ndjson'),'utf8').trim().split('\n').map(line=>JSON.parse(line));
  const peak=values=>Math.max(...values);
  const mib=s=>parseFloat(s)*(s.includes('GiB')?1024:s.includes('KiB')?1/1024:1);
  const stat=(text,k)=>Number(text.match(new RegExp('^'+k+' (\\d+)','m'))?.[1]);
  const result={timingsMs:{},samples:{},cgroup:{},delta:{}};
  for(const [key,v] of Object.entries(flow.times)){
    const sorted=v.toSorted((a,b)=>a-b);
    result.timingsMs[key]={count:v.length,medianLower:sorted[Math.ceil(v.length/2)-1],p95:sorted[Math.ceil(v.length*.95)-1],max:peak(v)};
  }
  for(const [stage,group] of Object.entries({warm:rows.filter(r=>warm&&r.at<=warm.at),
    flow:rows.filter(r=>r.at>=flow.startedAt&&r.at<=flow.completedAt),all:rows})){
    const values=group.filter(r=>r.stats.length===4);
    if(!values.length)continue;
    const data=result.samples[stage]={count:values.length};
    for(const s of ['backend','db','redis','frontend','total']){
      const total=extract=>values.map(r=>r.stats.filter(v=>s==='total'||v.name===s).reduce((a,v)=>a+extract(v),0));
      data[s]={maxCpuPct:peak(total(v=>parseFloat(v.cpu))),maxWorkingMiB:peak(total(v=>mib(v.memory.split(' ')[0])))};
    }
  }
  for(const s of ['backend','db','redis','frontend']){
    result.cgroup[s]={peakMiB:stat(after[s],'peak_bytes')/1048576,oom:stat(after[s],'oom'),oomKills:stat(after[s],'oom_kill'),
      cpuSeconds:(stat(after[s],'usage_usec')-stat(before[s],'usage_usec'))/1e6,
      throttleSeconds:(stat(after[s],'throttled_usec')-stat(before[s],'throttled_usec'))/1e6};
    assert(Number.isFinite(result.cgroup[s].peakMiB));
    assert.equal(result.cgroup[s].oom,0);
  }
  for(const k of Object.keys(before.dbStats))result.delta[k]=after.dbStats[k]-before.dbStats[k];
  assert.equal(after.dbStats.deadlocks,0);
  assert.equal(after.dbStats.failed,0);
  save('resources'+suffix+'.json',result);
  mark('resource_audit'+suffix,result.samples.all);
}
function exitStatus(){
  const result={};
  for(const s of ['frontend','backend','redis','db']){
    const [i]=JSON.parse(docker(['inspect',project+'-'+s+'-1']));
    assert.equal(i.Image,report.images[s].id);
    assert.equal(i.State.Status,'exited');
    result[s]={exit:i.State.ExitCode,oom:i.State.OOMKilled,defaultTimeout:i.Config.StopTimeout};
  }
  return result;
}
async function stopTest(withStudents=false){
  const config=checkLocal();
  assert(report.checks.some(c=>c.name==='restore_after'));
  mark('previous_shutdown',exitStatus());
  compose(['start','db','redis']);
  exec('db',['sh','-ec','for n in $(seq 1 90); do if pg_isready -U postgres; then exit 0; fi; sleep 1; done; exit 1']);
  assert.deepEqual(snapshot(dbName),read('after-tables.json'));
  mark('restart_matched_backup');
  if(withStudents){
    assert(config.services.backend.init);
    config.services.backend.environment.MATH143_INVENTORY_ENABLED='true';
    save('offline.private.json',config);
  }
  up('backend','frontend');
  probe('ready');
  if(withStudents){
    const deadline=Date.now()+240000;
    async function drain(){
      await pause(3000);
      while(Date.now()<deadline){
        const s=status();
        if(s.startsWith('succeeded')&&s.endsWith('|0')){
          await pause(2500);
          if(status()===s)return;
        }
        await pause(3000);
      }
      throw Error('refill incomplete');
    }
    await drain();
    probe('retest');
    await drain();
    mark('retest_inventory',status());
  }
  for(const s of ['frontend','backend','redis','db']){
    if(s==='db'&&withStudents)backup('retest');
    const t=Date.now();
    compose(s==='backend'&&config.services.backend.init?['stop',s]:['stop','--timeout','60',s]);
    console.log('stop',s,Date.now()-t);
  }
  const result=exitStatus();
  mark('shutdown_60s',result);
  for(const [s,r] of Object.entries(result)){
    assert(!r.oom);
    assert(r.exit===0||(s==='backend'&&r.exit===143),'Unexpected stop: '+s);
  }
}
function loadStock(){
  checkLocal();
  assert(report.bank && report.checks.some(c=>c.name==='upgrade_0105_twice'));
  assert(!report.checks.some(c=>c.name==='stock_restored'));
  assert.equal(compose(['ps','-q','backend']),'');
  const src=process.argv[5];
  assert(path.isAbsolute(src));
  const sha=crypto.createHash('sha256').update(fs.readFileSync(src)).digest('hex');
  assert.equal(sha,'db491a821f7d263bbadf4ef2c3766e520f71486bd275e808818a0d8b05f49a82');
  docker(['cp',src,project+'-db-1:/tmp/bank.dump']);
  assert.equal(exec('db',['sha256sum','/tmp/bank.dump']).split(' ')[0],sha);
  if(db("select count(*) from pg_database where datname='stock_baseline';",'postgres')==='0'){
    exec('db',['createdb','-U','postgres','stock_baseline']);
    exec('db',['pg_restore','--single-transaction','--exit-on-error','-U','postgres','-d','stock_baseline','/tmp/bank.dump']);
  }
  assert.equal(db('select count(*) from csca_questions;','stock_baseline'),'3800');
  assert.equal(db('select count(*) from users;','stock_baseline'),'0');
  assert.equal(db('select count(*) from csca_questions;'),'3');
  db('ALTER DATABASE '+dbName+' RENAME TO stock_upgraded;', 'postgres');
  exec('db',['createdb','-U','postgres','-T','stock_baseline',dbName]);
  assert.equal(schemaCheck(),'106');
  const got=JSON.parse(db(`select json_build_object('questions',count(*),'english',count(distinct generation_metadata#>>'{localizations,en,prompt}'),
    'identities',count(distinct (generation_metadata->>'scopeId',generation_metadata->>'mathIdentityHash')),
    'approved',count(*) filter(where status='approved' and review_metadata#>>'{review,status}'='passed'),
    'diagnostic',count(*) filter(where review_metadata#>>'{initialDiagnosticPublication,state}'='published')) from csca_questions`));
  assert.deepEqual(got,{questions:3800,english:3800,identities:3800,approved:3800,diagnostic:200});
  mark('stock_restored',{sha,...got});
}
async function burst(){
  const c=checkLocal();
  assert(report.bank && report.checks.some(k=>k.name==='stock_restored'));
  const suffix=stage.slice(5);
  const attempt='flow'+suffix;
  assert(!fs.existsSync(file(attempt+'.json')));
  for(const s of ['backend','db','frontend','redis']){
    const [i]=JSON.parse(docker(['inspect',project+'-'+s+'-1']));
    const service=c.services[s],limit=parseInt(service.mem_limit)*1048576;
    assert.equal(i.Image,report.images[s].id);
    assert.equal(i.HostConfig.NanoCpus,service.cpus*1e9);
    assert.equal(i.HostConfig.Memory,limit);
    assert.equal(i.HostConfig.MemorySwap,limit);
  }
  resources('preflow'+suffix);
  const before=read('preflow'+suffix+'.json').dbStats;
  // Quality feedback may file internal review drafts after earlier groups.
  // They must never increase the approved stock or reach a learner.
  assert.equal(db("select count(*) from csca_questions where source_type='verified_math_engine' and status='approved';"),'3800');
  const sampler=sample(suffix);
  try{
    const {execFile}=require('node:child_process');
    const result=await new Promise((resolve,reject)=>{
      const proc=execFile('docker',['--context','desktop-linux','exec','-i',project+'-backend-1','node','-',stage],
        {env,cwd:root,windowsHide:true,timeout:900000,maxBuffer:4*1024*1024},(err,out,stderr)=>{
        if(err)reject(Error(String(stderr||err).slice(-550)));else resolve(out);
      });
      proc.stdin.end(localScript('production-image-student.cjs'));
    });
    const flow=JSON.parse(result.trim().split('\n').at(-1));
    save(attempt+'.json',flow);
    mark(stage,{started:flow.startedAt,completed:flow.completedAt,events:flow.events,errors:flow.errors,addedTasks:flow.addedTasks});
  }finally{
    fs.writeFileSync(file('stop-sampling'+suffix),'');
    await sampler;
  }
  resources('postflow'+suffix);
  summarize(suffix);
  const flow=read(attempt+'.json');
  assert.equal(flow.addedTasks,0);
  assert.deepEqual(flow.errors,[]);
  assert.equal(flow.expected,flow.events);
  assert.equal(flow.feedback,'replay-and-stay-pass');
  assert.equal(read('postflow'+suffix+'.json').dbStats.tasks,before.tasks);
  mark('checked_'+stage,flow.events);
}
function assertEvidence(){
  checkLocal();
  const q=JSON.parse(db(`SELECT json_build_object(
    'taskCount',(select count(*) from verified_question_generation_tasks),
    'stock',(select count(*) from csca_questions where source_type='verified_math_engine' and status='approved'),
    'feedback',(select count(*) from student_feedback where target_kind='question'),
    'usage',(select count(*) from practice_question_usage),
    'submitted',(select count(*) from csca_adaptive_rounds where status='submitted'),
    'items',(select count(*) from csca_adaptive_round_items),
    'exposures',(select count(*) from csca_question_exposures where source='adaptive_round:csca_question'),
    'events',count(*),'outbox',count(o.id),
    'mismatches',count(*) FILTER (WHERE NOT e.first_attempt OR o.payload->>'eventId' IS DISTINCT FROM e.event_id
      OR o.payload->>'eventSequence' IS DISTINCT FROM e.event_sequence::text))
    FROM learning_evidence_events e LEFT JOIN learning_evidence_outbox o ON o.evidence_id=e.id`));
  const flows=report.checks.filter(r=>r.name.startsWith('checked_burst')).map(r=>read(r.name.replace('checked_burst','flow')+'.json'));
  const total=flows.reduce((s,f)=>s+f.expected,0);
  const students=flows.reduce((s,f)=>s+f.students.length,0);
  assert(total>0);
  const usage=total-20*students;
  assert.deepEqual(q,{taskCount:393,stock:3800,feedback:flows.length,usage,submitted:students+usage/5,
    items:total,exposures:total,events:total,outbox:total,mismatches:0});
  const stale=Number(db(`SELECT count(*) FROM (SELECT question_id,count(*) AS n,round(avg(is_correct::int),4) as rate
    FROM csca_adaptive_round_items GROUP BY question_id) r LEFT JOIN csca_question_quality_metrics m ON m.question_id=r.question_id
    WHERE m.attempt_count IS DISTINCT FROM r.n OR ABS(m.correct_rate-r.rate)>0.00001
    OR ABS(m.difficulty_confidence-LEAST(1,r.n/50.0))>0.00001`));
  assert.equal(stale,0);
  const drafts=Number(db("select count(*) from csca_questions where status='pending_review';"));
  assert.equal(db("select count(*) from csca_adaptive_round_items i left join csca_questions q on q.id=i.question_id where q.source_type is distinct from 'verified_math_engine' or q.status is distinct from 'approved';"),'0');
  mark('bank_audit',{...q,students,stale,drafts,draftsIssued:0});
}
function readback(label){
  const result=exec('backend',['node','-','readback',JSON.stringify(read('flow8.json').students[0])],
    localScript('production-image-student.cjs'));
  const summary=JSON.parse(result.split('\n').at(-1));
  assert.equal(summary.reports,2);
  mark(label,summary);
}
function bankBackup(){
  checkLocal();
  assert(report.bank);
  compose(['stop','--timeout','60','frontend','backend']);
  assertEvidence();
  backup('after');
}
// Never change the candidate configuration. Recreate just the two web
// services against one of our verified local database copies.
function changePair(label,database,prior){
  const c=checkLocal();
  assert(report.bank && report.checks.some(r=>r.name==='restore_after'));
  assert([dbName,'moodlelike_img_after_restore','refill_lab','stock_upgraded','moodlelike_math143_restore'].includes(database));
  const e=c.services.backend.environment;
  assert.equal(new URL(e.DATABASE_URL).hostname,'db');
  e.DATABASE_URL=e.DATABASE_URL.replace('/'+dbName+'?','/'+database+'?');
  assert.equal(new URL(e.DATABASE_URL).pathname,'/'+database);
  if(prior){
    for(const name of ['frontend','backend']){
      const [old]=JSON.parse(docker(['image','inspect','moodlelike-'+name+':'+prior]));
      assert.equal(old.Architecture,'amd64');
      assert.notEqual(old.Id,c.services[name].image);
      c.services[name].image=old.Id;
    }
  }
  if(prior==='math143-rc-local'||database==='stock_upgraded'){
    e.QUESTION_ENGINE_PLUGIN_ENABLED=e.MOODLELIKE_MATH_ENGINE_ENABLED='false';
  }
  if(database==='refill_lab'){
    e.MATH143_INVENTORY_ENABLED='true';
    const hour=(new Date().getUTCHours()+8)%24;
    const clock=n=>String((n+24)%24).padStart(2,'0')+':00';
    e.MATH143_REFILL_WINDOW=clock(hour-1)+'-'+clock(hour+2);
  }
  const override=label+'.private.json';
  save(override,c);
  const stop=()=>compose(['stop','--timeout','60','frontend','backend']);
  if(compose(['ps','--status','running','-q','backend','frontend']))stop();
  const tick=Date.now();
  docker([...cfgArgs,'-f',file(override),'up','--no-build','--pull','never','-d','--no-deps','backend','frontend']);
  const pair={};
  for(const name of ['frontend','backend']){
    const [i]=JSON.parse(docker(['inspect',project+'-'+name+'-1']));
    assert.equal(i.Image,c.services[name].image);
    assert.deepEqual(Object.keys(i.NetworkSettings.Networks),[project+'_offline']);
    assert.equal(Object.keys(i.NetworkSettings.Ports||{}).filter(p=>i.NetworkSettings.Ports[p]).length,0);
    pair[name]=i.Image;
  }
  probe(e.QUESTION_ENGINE_PLUGIN_ENABLED==='false'?'inactive':'ready');
  mark(label,{database,prior,pair,ms:Date.now()-tick});
}
function rollBack(){
  checkLocal();
  for(const [source,target] of [[dbName,'moodlelike_img_after_restore'],['stock_upgraded','moodlelike_math143_restore']]){
    const seq="select sequencename,last_value from pg_sequences where schemaname='public' order by sequencename;";
    const actual=db(seq,target).split('\n');
    const prior=new Map(db(seq,source).split('\n').map(row=>row.split('|')));
    for(const r of actual){
      const [name,last]=r.split('|');
      assert.equal(last,prior.get(name),name);
    }
    mark('restored_sequence_values',{target,count:actual.length});
  }
  assert.deepEqual(snapshot(dbName),read('after-tables.json'));
  assert.deepEqual(snapshot('moodlelike_img_after_restore'),read('after-tables.json'));
  changePair('rollback_app',dbName,'m143-imglocal-20261217-1950');
  readback('old_app_on_current_data');
  assertEvidence();
  changePair('recovered_app','moodlelike_img_after_restore');
  readback('new_app_on_restored_data');
}
function rollBackDb(){
  checkLocal();
  assert.deepEqual(snapshot('moodlelike_math143_restore'),read('before-tables.json'));
  if(db("select count(*) from pg_database where datname='bank_legacy_copy';")==='0')
    exec('db',['createdb','-U','postgres','-T','moodlelike_math143_restore','bank_legacy_copy']);
  changePair('rollback_db','moodlelike_math143_restore','math143-rc-local');
  probe('bank');
  mark('old_application_answered_all_three');
}
async function verifyRefill(){
  checkLocal();
  assert(report.bank && report.checks.some(r=>r.name==='restore_after'));
  const lab='refill_lab';
  if(db("SELECT count(*) FROM pg_database WHERE datname='refill_lab';")==='0'){
    exec('db',['createdb','-U','postgres','-T','stock_baseline',lab]);
    // A new internal lab copy only. Simulate three quality holds without
    // deleting any item, including the two held for normal practice.
    const held=db(`WITH t AS (
      (SELECT id FROM csca_questions WHERE review_metadata#>>'{initialDiagnosticPublication,state}'='published' ORDER BY id LIMIT 1)
      UNION ALL
      (SELECT id FROM csca_questions WHERE NOT (review_metadata ? 'initialDiagnosticPublication') ORDER BY id LIMIT 2))
      INSERT INTO csca_question_quality_metrics (question_id,needs_review) SELECT id,true FROM t RETURNING question_id;`,lab);
    assert.equal(held.split('\n').length,3);
    mark('refill_holds',held.split('\n'));
  }
  const tick=Date.now();
  changePair('refill_active',lab);
  const end=Date.now()+600000;
  while(Date.now()<end){
    const state=JSON.parse(db(`select json_build_object('status',last_status,'summary',last_summary,'time',last_completed_at,
      'tasks',(select count(*) from verified_question_generation_tasks),
      'failed',(select count(*) from verified_question_generation_tasks where state<>'published'),
      'ready',(select count(*) from csca_questions q left join csca_question_quality_metrics m on q.id=m.question_id
        where q.source_type='verified_math_engine' and q.status='approved' and m.needs_review is not true),
      'diagnostic',(select count(*) from csca_questions q left join csca_question_quality_metrics m on q.id=m.question_id
        where q.review_metadata#>>'{initialDiagnosticPublication,state}'='published' and m.needs_review is not true))
      from question_supply_scheduler_states where id='verified-math-143-inventory';`,lab));
    if(state.status==='failed')throw Error(JSON.stringify(state));
    if(state.status==='succeeded'&&state.summary?.manual===false&&state.ready===3800){
      assert.equal(state.failed,0);
      assert.equal(state.diagnostic,200);
      assert.equal(state.summary.failed,0);
      assert.equal(state.summary.supplied,3);
      mark('refill_verified',{...state,ms:Date.now()-tick});
      return;
    }
    await pause(4000);
  }
  throw Error('refill timeout');
}
// The HTTP run does not require student files. Exercise the mounted upload
// path using a synthetic file and restore the exported archive elsewhere.
function verifyUploads(){
  checkLocal();
  assert(report.bank && report.checks.some(r=>r.name==='restore_after'));
  const [web]=JSON.parse(docker(['inspect',project+'-backend-1']));
  const v=web.Mounts.find(m=>m.Destination==='/app/uploads');
  assert.equal(v?.Name,project+'_moodlelike-uploads');
  const body=crypto.randomUUID(),name='restore-proof-'+body+'.txt';
  exec('backend',['node','-e',`require('fs').writeFileSync('/app/uploads/'+process.argv[1],process.argv[2],{flag:'wx'})`,name,body]);
  exec('backend',['sh','-ec','tar -cf /tmp/uploads.tar -C /app/uploads .']);
  docker(['cp',project+'-backend-1:/tmp/uploads.tar',file('uploads.tar')]);
  const sha=crypto.createHash('sha256').update(fs.readFileSync(file('uploads.tar'))).digest('hex');
  docker(['cp',file('uploads.tar'),project+'-db-1:/tmp/uploads-check.tar']);
  const out=exec('db',['sh','-ec','p=$(mktemp -d); tar -xf /tmp/uploads-check.tar -C "$p"; cat "$p/$1"','sh',name]);
  assert.equal(out,body);
  mark('upload_archive_restored',{sha,name,bytes:fs.statSync(file('uploads.tar')).size});
}
function stopBank(){
  checkLocal();
  assertEvidence();
  for(const name of ['frontend','backend','redis','db'])compose(['stop','--timeout','60',name]);
  const stopped=exitStatus();
  mark('bank_stopped',stopped);
  for(const [s,r] of Object.entries(stopped)){
    assert(!r.oom);
    assert(r.exit===0||(s==='backend'&&r.exit===143));
  }
}
async function main(){
  switch(stage){
    case 'retest':await stopTest(true);break;
    case 'stop-test':await stopTest();break;
    case 'init':render();bootstrap();break;
    case 'bank-init':render(true);bootstrap();break;
    case 'load-bank':loadStock();break;
    case 'bank-backup':bankBackup();break;
    case 'rollback-app':rollBack();break;
    case 'rollback-db':rollBackDb();break;
    case 'upgraded-bank':changePair('upgraded_bank','stock_upgraded');probe('bank');break;
    case 'refill-lab':await verifyRefill();break;
    case 'bank-stop':stopBank();break;
    case 'bank-uploads':verifyUploads();break;
    case 'return-bank':changePair('return_bank',dbName);readback('returned_reports');assertEvidence();break;
    case 'bank-audit':assertEvidence();break;
    case 'burst4':case 'burst8':case 'burst16':case 'burst32':case 'burstlong':await burst();break;
    case 'sample':await sample();break;
    case 'sample8':await sample('8');break;
    case 'summary8':summarize('8');break;
    case 'preflow8':case 'postflow8':resources(stage);break;
    case 'flow8':checkLocal();probe(stage);break;
    case 'summary':summarize();break;
    case 'preflow':case 'postflow':resources(stage);break;
    case 'bootstrap':bootstrap();break;
    case 'upgrade':upgrade();break;
    case 'start':await start();break;
    case 'warm':await warm();break;
    case 'status':checkLocal();console.log(status());break;
    case 'flow':case 'ready':case 'bank':case 'retained':checkLocal();probe(stage);break;
    case 'switches':await verify();break;
    case 'finish':await finish();break;
    default:throw Error('Unknown local rehearsal stage');
  }
}
main().catch(e=>{console.error(String(e.message).replace(/postgresql:\/\/\S+/g,'[db]').slice(0,950),e.stack.split('\n').filter(x=>x.includes(' at ')).slice(-5));process.exitCode=1});
