'use strict';
// Piped to the container via stdin. Runs real HTTP through the internal Nginx service.
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {PrismaClient}=require('./backend/node_modules/@prisma/client');
const db=new URL(process.env.DATABASE_URL);
assert.equal(db.hostname,'db');
assert.ok(['/moodlelike_math143_diagnostic_acceptance','/moodlelike_img_after_restore',
  '/moodlelike_math143_restore','/stock_upgraded','/refill_lab'].includes(db.pathname));
assert.equal(process.env.MATH143_DIAGNOSTIC_LOCAL_ACCEPTANCE,'1');
assert.equal(process.env.NODE_ENV,'production');
const prisma=new PrismaClient(), mode=process.argv[2], pauses=ms=>new Promise(r=>setTimeout(r,ms));
const origin='http://frontend', data={mode}, times={};
const page=(path,opts)=>fetch(origin+path,{redirect:'error',signal:AbortSignal.timeout(120000),...opts});
async function ready(expected) {
  const start=Date.now();
  let info;
  while(Date.now()-start<200000){
    try{
      const r=await page('/api/v1/ops/ready',{headers:{authorization:'Bearer '+process.env.OPS_READY_TOKEN},signal:AbortSignal.timeout(3500)});
      if(r.ok){
        const v=await r.json();
        info={status:v.status,engine:v.questionEngine.status,agent:v.studentAgent.status,db:v.database.connected};
        if(info.status==='ready'&&info.engine===expected&&info.agent==='ready'&&info.db){
          for(const path of ['/','/csca-prep','/diagnostic','/agent']){
            const p=await page(path),html=await p.text();
            assert.equal(p.status,200);
            const js=html.match(/src="(\/assets\/[^"]+\.js)"/);
            assert(js);
            const asset=await page(js[1]);
            assert.match(asset.headers.get('content-type'),/javascript/);
            await asset.arrayBuffer();
          }
          Object.assign(data,info,{pages:4,ms:Date.now()-start});
          return;
        }
      }
    }catch(e){
      if(e.code==='ERR_ASSERTION')throw e;
    }
    await pauses(1500);
  }
  throw Error('not ready '+JSON.stringify(info));
}
// Only the isolated fixture can derive this student's password. Neither the
// password nor the bearer token is written to the test results.
const fixturePassword=email=>'Tmp!9'+require('node:crypto').createHmac('sha256',process.env.OPS_READY_TOKEN).update(email).digest('hex').slice(0,36);
async function account(existing){
  let token;
  async function req(path,body,method=body?'POST':'GET',key){
    const start=performance.now();
    const r=await page('/api/v1/'+path,{method,headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});
    const v=await r.json();
    if(!r.ok)throw Error(path+' '+r.status+' '+(v.code||v.errorCode||v.message||'http error'));
    if(key)(times[key]??=[]).push(Math.round(performance.now()-start));
    return v;
  }
  const email=existing||'img-'+randomUUID()+'@example.test';
  const auth=await req(existing?'auth/login':'auth/register',{email,password:fixturePassword(email)});
  token=auth.tokens.accessToken;
  const userId=Number(auth.user.id);
  if(!existing)await prisma.user.update({where:{id:userId},data:{emailVerifiedAt:new Date()}});
  return {req,userId};
}
async function student({req,userId},i,batches=3){
  const params={subject:'math',questionLanguage:i%2?'en':'zh'};
  const seen=new Set(),identities=new Set(),prompts=new Set();
  let launch,topicId,first;
  for(let b=0;b<=batches;b++){
    if(!b)launch=await req('agent/diagnostics/start',{...params,clientRequestId:randomUUID()},'POST','diagnostic');
    else{
      const url=b===1?'agent/free-practice/start':'agent/free-practice/'+launch.artifactId+'/continue';
      launch=await req(url,{...params,clientRequestId:randomUUID(),questionCount:5,practiceMode:'single_topic',focusTopicId:topicId,difficulty:['basic','medium','hard'][i%3]},'POST',b===1?'start':'continue');
      if(b>1)assert.equal(launch.batchIndex,b);
    }
    const path='csca-special-practice/adaptive/rounds/'+launch.roundId;
    const detail=await req(path);
    const n=b?5:20;
    assert.equal(detail.questions.length,n);
    const rows=await prisma.$queryRaw`SELECT id,topic_id AS "topicId",correct_answer AS "correctAnswer",
      CASE WHEN difficulty_confidence>=0.35 AND empirical_difficulty IS NOT NULL AND ${b}>0
        THEN empirical_difficulty ELSE designed_difficulty END AS "designedDifficulty",
      review_metadata#>>'{initialDiagnosticPublication,state}' AS diagnostic,
      generation_metadata->>'scopeId' AS scope,generation_metadata->>'mathIdentityHash' AS identity
      FROM csca_questions WHERE id=ANY(${detail.questions.map(q=>q.id)}::int[]) AND status='approved' AND source_type='verified_math_engine'`;
    assert.equal(rows.length,n);
    if(!b){
      assert.equal(new Set(rows.map(q=>q.topicId)).size,12);
      assert.deepEqual(['基础','中等','较难'].map(v=>rows.filter(q=>q.designedDifficulty===v).length),[6,10,4]);
      assert(rows.every(q=>q.diagnostic==='published'));
      first=launch.roundId;
    }else assert(rows.every(q=>!q.diagnostic&&q.topicId===topicId&&q.designedDifficulty===['基础','中等','较难'][i%3]));
    const answers={},timeSpent={};
    for(const [j,q] of detail.questions.entries()){
      assert(!('correctAnswer'in q)&&!('explanation'in q)&&!('generationMetadata'in q));
      assert(q.prompt&&q.options.length===4);
      if(i%2)assert(!/[\u3400-\u9fff]/.test(q.prompt));
      const row=rows.find(r=>r.id===q.id);
      assert(row.scope&&row.identity);
      const id=row.scope+':'+row.identity;
      assert(!seen.has(q.id)&&!identities.has(id)&&!prompts.has(q.prompt));
      seen.add(q.id);identities.add(id);prompts.add(q.prompt);
      timeSpent[q.id]=20+i;
      answers[q.id]=j%2?q.options.find(o=>o.id!==row.correctAnswer).id:row.correctAnswer;
    }
    if(!i&&b===1){
      const reference=detail.questions[0].feedbackReference;
      assert(reference);
      const msg={reference,clientRequestId:randomUUID(),category:'figure',description:'本地生产镜像图示反馈验收',uiLocale:'zh'};
      const a=await req('me/student-feedback',msg);
      assert(a.id);assert.equal((await req('me/student-feedback',msg)).id,a.id);
      const same=await req(path);
      assert.equal(same.round.version,detail.round.version);assert.equal(same.questions[0].id,detail.questions[0].id);
      data.feedback='replay-and-stay-pass';
    }
    await req(path,{answers,timeSpent,currentQuestion:n,expectedVersion:detail.round.version},'PATCH','save');
    const report=await req(path+'/submit',{},'POST',b?'submit':'report');
    assert.equal(report.summary.correctCount,Math.ceil(n/2));assert.equal(report.items.length,n);
    if(!b){
      assert.equal(report.diagnosticCoverage.coveredCount,12);
      topicId=report.weakTopics[i%report.weakTopics.length].topicId;
      assert(topicId);
    }
    await req('agent/practice-rounds/'+launch.roundId+'/settle',{},'POST','settle');
  }
  const total=20+5*batches;
  assert.equal(await prisma.practiceQuestionUsage.count({where:{userId}}),total-20);
  assert.equal(await prisma.cscaQuestionExposure.count({where:{userId,source:'adaptive_round:csca_question'}}),total);
  assert.equal(identities.size,total);
  return {userId,lang:params.questionLanguage,topicId,first,last:launch.roundId,distinct:seen.size};
}
async function main(){
  if(mode==='ready'||mode==='inactive')return ready(mode);
  if(mode==='readback'){
    const {userId,first,last,distinct}=JSON.parse(process.argv[3]);
    const saved=await prisma.user.findUniqueOrThrow({where:{id:userId}});
    assert.match(saved.email,/^img-[0-9a-f-]+@example\.test$/);
    const actor=await account(saved.email);
    assert.equal(actor.userId,userId);
    for(const [id,n] of [[first,20],[last,5]]){
      const report=await actor.req('csca-special-practice/adaptive/rounds/'+id+'/report');
      assert.equal(report.items.length,n);assert.equal(report.summary.correctCount,Math.ceil(n/2));
      if(n===20)assert.equal(report.diagnosticCoverage.coveredCount,12);
    }
    assert.equal(await prisma.practiceQuestionUsage.count({where:{userId}}),distinct-20);
    Object.assign(data,{userId,first,last,distinct,reports:2});
    return;
  }
  if(/^burst(4|8|16|32|long)$/.test(mode)){
    assert.equal(process.env.MATH143_REALTIME_ENABLED,'false');
    assert.equal(process.env.MATH143_INVENTORY_ENABLED,'false');
    const jobs=mode==='burstlong'?8:Number(mode.slice(5)),batches=mode==='burstlong'?12:5;
    const accounts=[];
    for(let i=0;i<jobs;i+=4)accounts.push(...await Promise.all(Array.from({length:4},()=>account())));
    const tasks=await prisma.verifiedQuestionGenerationTask.count();
    data.startedAt=new Date().toISOString();
    const results=await Promise.allSettled(accounts.map((actor,i)=>student(actor,i,batches)));
    data.completedAt=new Date().toISOString();
    data.students=results.filter(r=>r.status==='fulfilled').map(r=>r.value);
    data.errors=results.filter(r=>r.status==='rejected').map(r=>r.reason.message.slice(0,180));
    data.addedTasks=await prisma.verifiedQuestionGenerationTask.count()-tasks;
    data.events=await prisma.learningEvidenceEvent.count({where:{userId:{in:accounts.map(a=>a.userId)}}});
    data.expected=jobs*(20+5*batches);
    data.times=times;
    return;
  }
  if(['flow','flow8','retest'].includes(mode)){
    const accounts=[];
    for(let i=0;i<(mode==='flow'?4:8);i++)accounts.push(await account());
    const before=await prisma.verifiedQuestionGenerationTask.count({where:{userId:{not:null}}});
    data.startedAt=new Date().toISOString();
    data.students=await Promise.all(accounts.map(student));
    data.completedAt=new Date().toISOString();
    data.foreground=(await prisma.verifiedQuestionGenerationTask.count({where:{userId:{not:null}}}))-before;
    assert.equal(data.foreground,0);
    data.events=await prisma.learningEvidenceEvent.count({where:{userId:{in:accounts.map(a=>a.userId)}}});
    assert.equal(data.events,35*accounts.length);
    data.times=times;
    return;
  }
  if(mode==='bank'){
    const {req,userId}=await account();
    data.answered=[];
    for(const subject of ['math','physics','chemistry']){
      const topic=await prisma.cscaExamTopic.findUniqueOrThrow({where:{code:'LOCAL-BANK-'+subject}});
      const session=await prisma.cscaAdaptiveSession.create({data:{userId,subject,mode:'practice',questionLanguage:'zh'}});
      const base='csca-special-practice/adaptive/';
      const detail=await req(base+'sessions/'+session.id+'/rounds',{questionCount:1,focusTopicId:topic.id,topicMode:'single_topic',difficulty:'basic'});
      const path=base+'rounds/'+detail.round.id;
      const question=detail.questions[0];
      assert.equal(question.topicId,topic.id);
      await req(path,{answers:{[question.id]:'A'},expectedVersion:detail.round.version},'PATCH');
      const report=await req(path+'/submit',{});
      assert.equal(report.items[0].isCorrect,true);
      data.answered.push(subject);
    }
    return;
  }
  assert.equal(mode,'retained');
  data.inventory=await prisma.cscaQuestion.count({where:{sourceType:'verified_math_engine',status:'approved'}});
  assert(data.inventory>=920);
  data.feedback=Number((await prisma.$queryRawUnsafe('select count(*) as n from student_feedback'))[0].n);
  assert(data.feedback>=1);
  const {req}=await account();
  const start=await req('agent/diagnostics/start',{clientRequestId:randomUUID(),subject:'math',questionLanguage:'zh'});
  assert.equal(start.questionCount,20);
}
main().then(()=>console.log(JSON.stringify(data))).catch(e=>{console.error(e.message.slice(0,350),e.stack.split('\n').filter(s=>s.includes('at ')).slice(0,4));process.exitCode=1}).finally(()=>prisma.$disconnect());
