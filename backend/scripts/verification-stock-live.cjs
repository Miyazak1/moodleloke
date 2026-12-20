'use strict';
// Run against a NEW disposable DB only. No .env, remote endpoints or external AI.
const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path');
const {randomUUID,createHash}=require('node:crypto');
const arg=k=>process.argv.find(x=>x.startsWith('--'+k+'='))?.slice(k.length+3);
const revised=arg('stock')==='stock-v6';
const expanded=revised||['stock-v4','stock-v5'].includes(arg('stock')), perTopic=expanded?9:6;
const root=arg('dir'),base=arg('base'),stage=arg('stage'),db=process.env.VERIFICATION_ACCEPTANCE_DATABASE_URL;
assert.ok(path.isAbsolute(root));
const url=new URL(db);
assert.equal(url.protocol,'postgresql:');assert.equal(url.hostname,'127.0.0.1');assert.ok(url.port);
const browserFixture=process.argv.includes('--fresh-browser-db');
if(browserFixture)assert.ok(['seed','measure','browser'].includes(stage));
const loadTest=stage==='inventory-load';
const bankLoad=loadTest&&arg('stock')==='bank';
const policyTest=stage==='inventory-policy';
const batchTest=policyTest||['inventory-capacity','inventory-build','inventory-audit','inventory-prebuild'].includes(stage);
const inventory=loadTest||batchTest||['inventory-init','inventory-cold','inventory-warm','inventory-flow','inventory-check','inventory-third','inventory-guards'].includes(stage);
if(!inventory)assert.ok(path.isAbsolute(base));
if(policyTest)assert.match(url.pathname,/^\/math143_load_run_policy\d*$/);
else if(loadTest)assert.match(url.pathname,/^\/math143_load_run_[a-z0-9]{1,18}$/);
else assert.equal(url.pathname,inventory?'/math143_warm_acceptance':revised?'/math143_cold_acceptance':browserFixture?'/moodlelike_verification_browser_acceptance':'/moodlelike_verification_acceptance');
assert.equal(url.search,'?schema=public');
// Optional for bulk checks on disposable local volumes with high sync latency.
// Applies to this runner's connections only. Never change a database default.
const asyncCommit=process.argv.includes('--local-async-commit');
const coldRefill=process.argv.includes('--cold-refill');
if(coldRefill)assert.ok(revised && stage==='recovery' && !asyncCommit && arg('subject')==='math');
assert.ok(inventory||['seed','measure','flow','negative','guards','browser','recovery','rollback','contention'].includes(stage));
if(inventory)assert.ok(!asyncCommit&&!coldRefill&&!browserFixture);
for(const key of Object.keys(process.env))if(/KEY|SECRET|TOKEN|DATABASE|SMTP|PROVIDER|REDIS|^CSCA_|^AGENT_|^MOODLELIKE_|^MATH143_|^QUESTION_ENGINE_|^CSC_ENV$/.test(key))delete process.env[key];
Object.assign(process.env,{DATABASE_URL:asyncCommit?db+'&options=-c%20synchronous_commit%3Doff':db,NODE_ENV:'test',MOODLELIKE_ENV:'test',AUTH_SECRET:randomUUID(),
 AGENT_WEB_ENABLED:'true',CSCA_AGENT_PRACTICE_WRITE_ENABLED:'true',CSCA_AGENT_FOUNDATION_ENABLED:'true',
 CSCA_LEARNING_EVIDENCE_WRITE_ENABLED:'true',CSCA_LEARNING_SHADOW_PROJECTION_ENABLED:'true',
 MOODLELIKE_MATH_ENGINE_ENABLED:'true',MATH143_GENERATION_ENABLED:'true',QUESTION_ENGINE_PLUGIN_ENABLED:'true',
 QUESTION_ENGINE_PLUGIN_ID:'verified-math-1.43',CSCA_AI_QUESTION_GENERATION_ENABLED:'false',
 CSCA_AI_QUESTIONING_SCHEDULER_ENABLED:'false',CSCA_SUBJECT_PRACTICE_PRODUCTION_ENABLED:'false',
 CSCA_READINESS_CALIBRATION_SCHEDULE_ENABLED:'false',PRACTICE_DAILY_LIMIT_ENABLED:'false'});
if (['inventory-capacity','inventory-build','inventory-prebuild'].includes(stage))process.env.MATH143_PREBUILD_ENABLED='true';
if (!bankLoad&&!batchTest)Object.assign(process.env,{
 MATH143_REALTIME_ENABLED:'true',MATH143_INVENTORY_BATCHES:'2',MATH143_DIAGNOSTIC_SETS:'1',
 MATH143_REFILL_WINDOW:'00:00-23:59'
});
if(inventory && !bankLoad && !batchTest && !['inventory-init','inventory-cold','inventory-guards'].includes(stage))process.env.MATH143_INVENTORY_ENABLED='true';
if(loadTest||stage==='inventory-warm'){
  const limit=Number(arg('pool')||16);
  const batches=Number(arg('reserve')||(bankLoad?20:2));
  assert.ok(Number.isInteger(batches)&&batches>=2&&batches<=60);
  process.env.MATH143_INVENTORY_BATCHES=String(batches);
  assert.ok(Number.isInteger(limit)&&limit>=4&&limit<=32);
  if(loadTest)process.env.DATABASE_URL=db+'&connection_limit='+limit+'&pool_timeout=30';
}
if(stage==='browser')Object.assign(process.env,{CSCA_LEARNING_INTERVENTION_SHADOW_ENABLED:'true',
 CSCA_LEARNING_INTERVENTION_DELIVERY_ENABLED:'true',CSCA_LEARNING_INTERVENTION_VERIFICATION_ENABLED:'true',
 CSCA_LEARNING_INTERVENTION_ROLLOUT_MODE:'shadow'});
const local=globalThis.fetch;
globalThis.fetch=(uri,...args)=>{assert.equal(new URL(uri).hostname,'127.0.0.1');return local(uri,...args)};
require('ts-node').register({transpileOnly:true,project:path.resolve(__dirname,'../tsconfig.json')});
require('reflect-metadata');
const {NestFactory}=require('@nestjs/core');
const {AppModule}=require('../src/app.module');
const {PrismaService}=require('../src/prisma/prisma.service');
const {AdaptiveQuestionProviderService}=require('../src/csca-special-practice/adaptive-question-provider.service');
const {CscaAdaptiveService}=require('../src/csca-special-practice/csca-adaptive.service');
const {QuestionSupplyCoverageService}=require('../src/agent/question-supply-coverage.service');
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const syllabus=['math','physics','chemistry'].flatMap(subject=>require('../../docs/csca-'+subject+'-syllabus-2025.json').topics.map(t=>({...t,subject})));
const payload=inventory?null:read(path.join(base,'draft-import-payload.json'));
const bindings=inventory?[]:read(path.join(base,'draft-import-bindings.json')).bindings;
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
if(!inventory)assert.equal(bindings.length,577);
const runId=randomUUID(),evidence={state:'running',stage,runId,browserFixture,isolatedAcceptanceOnly:true,humanReviewCompleted:false,formalPublicationAllowed:false,legacyDigest:hash(payload),cases:[]};
const save=()=>fs.writeFileSync(path.join(root,stage+'-'+runId+'.json'),JSON.stringify(evidence,null,2));
async function main(){
 const app=await NestFactory.create(AppModule,{logger:['error'],abortOnError:false,bodyParser:false});
 app.use(require('express').json({limit:'2mb'}));
 if(stage==='browser'){
   // Vite build with VITE_AGENT_WEB_ENABLED and VITE_AGENT_PRACTICE_WRITE_ENABLED.
   const client=path.join(root,arg('stock')==='stock-v5'?'agent-client-verified':'agent-client');
   app.use(require('express').static(client));
   app.use((req,res,next)=>req.method==='GET'&&['/agent','/diagnostic'].includes(req.path)?res.sendFile(path.join(client,'index.html')):next());
 }
 const beforeListen=Date.now();
 await app.listen(0,'127.0.0.1');
 // The in-process HTTP client can otherwise reuse a socket during a slow
 // database operation just as the default 5-second keepalive expires.
 app.getHttpServer().keepAliveTimeout=120000;
 evidence.listenMs=Date.now()-beforeListen;
 const prisma=app.get(PrismaService),host=await app.getUrl(),provider=app.get(AdaptiveQuestionProviderService);
 async function request(token,route,body,expected,method=body===undefined?'GET':'POST'){
   const res=await fetch(host+'/api/v1/'+route,{method,signal:AbortSignal.timeout(360000),headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)});
   const value=await res.json();
   assert.ok(expected?res.status===expected:res.ok,route+' '+res.status+' '+JSON.stringify(value).slice(0,360));
   return value;
 }
 async function user(role='student'){
   const auth=await request(null,'auth/register',{email:'verify-'+randomUUID()+'@example.test',password:'Local-verify-123!'});
   const userId=Number(auth.user.id),token=auth.tokens.accessToken;
   await prisma.user.update({where:{id:userId},data:{emailVerifiedAt:new Date(),...(role==='admin'?{role}:{})}});
   return {userId,token,req:(...args)=>request(token,...args)};
 }
 try{
   evidence.synchronousCommit=(await prisma.$queryRaw`SHOW synchronous_commit`)[0].synchronous_commit;
   if(asyncCommit)assert.equal(evidence.synchronousCommit,'off');
   save();
   if(inventory){
     assert.equal(evidence.synchronousCommit,'on');
     assert.equal(await prisma.user.count({where:{NOT:{email:{endsWith:'@example.test'}}}}),0);
     const topics=syllabus.filter(t=>t.subject==='math');
     if(stage==='inventory-init'){
       assert.equal(await prisma.cscaExamTopic.count(),0);
       for(const t of topics)await prisma.cscaExamTopic.create({data:{code:t.code,subject:t.subject,title:t.title,module:t.module,weight:t.weight??1,status:'published',syllabusVersion:'2025'}});
     }
     assert.equal(await prisma.cscaExamTopic.count(),12);
     if(policyTest)await require('./math143-bank-policy-local.cjs')({app,prisma,provider,user,evidence,save});
     else if(batchTest)await require('./math143-batch-local.cjs')({app,prisma,provider,root,evidence,save,stage,arg});
     else if(loadTest)await require('./math143-load-local.cjs')({app,prisma,user,provider,root,evidence,save,arg});
     else if(stage!=='inventory-init')await require('./math143-inventory-local.cjs')({app,prisma,user,request,root,evidence,save,stage,arg});
   }else if(stage==='seed'){
     assert.equal(await prisma.user.count({where:{NOT:{email:{endsWith:'@example.test'}}}}),0);
     assert.equal(await prisma.cscaQuestion.count(),0);
     assert.equal(await prisma.specialPracticeQuestion.count(),0);
     for(const t of syllabus)await prisma.cscaExamTopic.upsert({where:{code:t.code},update:{},create:{code:t.code,subject:t.subject,title:t.title,module:t.module,weight:t.weight??1,status:'published',syllabusVersion:'2025'}});
     const {req}=await user('admin');
     const prefix='admin/special-practice/';
     assert.equal((await req(prefix+'import/validate',payload)).ok,true);
     assert.equal((await req(prefix+'import',payload)).questionsUpserted,577);
     const groups=await prisma.specialPracticeTopic.findMany({include:{questions:true}});
     assert.equal(groups.length,35);
     for(const g of groups){
       for(const q of g.questions){
         assert.equal(q.status,'draft');
         const bind=bindings.find(b=>b.topicSlug===g.slug&&b.orderNumber===q.orderNumber);
         const topic=await prisma.cscaExamTopic.findUniqueOrThrow({where:{code:bind.canonicalExamTopicCode}});
         const localizations={...q.localizations,_localAcceptance:{engineeringOnly:true,formalContentApproved:false,runId}};
         await req(prefix+'questions/'+q.id,{status:'published',expectedVersion:q.version,localizations},200,'PATCH');
         await prisma.cscaTopicMapping.create({data:{sourceType:'special_practice_question',sourceId:q.id,topicId:topic.id,confidence:1}});
       }
       await req(prefix+'topics/'+g.id+'/publish',{expectedVersion:g.version});
       evidence.cases.push({topic:g.slug,count:g.questions.length});save();
     }
     assert.equal(await prisma.specialPracticeQuestion.count({where:{status:'published'}}),577);
     console.log('PASS isolated activation: 577 diagnostic and ordinary items');
   }else{
     assert.equal(await prisma.cscaExamTopic.count(),47);
     assert.equal(await prisma.specialPracticeQuestion.count({where:{status:'published'}}),577);
     const context={app,prisma,provider,user,topics:await prisma.cscaExamTopic.findMany({orderBy:{id:'asc'}})};
     if(stage==='contention'){
       assert.ok(revised&&!asyncCommit);
       await contention(context);
     }
     if(stage==='measure')await measure(context);
     if(stage==='flow')await flow(context);
     if(stage==='negative')await negative(context);
     if(stage==='recovery'){
       assert.ok(expanded);
       const before=await prisma.verifiedQuestionGenerationTask.findMany({select:{id:true}});
       if(coldRefill){
         // Simulate exhausted students with distinct new accounts. Never remove
         // existing inventory or alter another student's history.
         context.seenBefore=await prisma.cscaQuestion.findMany({where:{sourceType:'verified_math_engine'},select:{id:true}});
         evidence.priorInventory=context.seenBefore.length;
       }
       await flow(context,true,true);
       const tasks=await prisma.verifiedQuestionGenerationTask.findMany({where:{id:{notIn:before.map(t=>t.id)}},select:{state:true,input:true}});
       evidence.generated=tasks.map(t=>({state:t.state,source:t.input.source,topic:t.input.topicCode}));
       assert.ok(tasks.every(t=>t.state==='published'));
       if(coldRefill){
         const diagnostics=tasks.filter(t=>t.input.source==='student_initial_diagnostic');
         assert.equal(diagnostics.length,20);
         assert.equal(new Set(diagnostics.map(t=>t.input.topicCode)).size,12);
         assert.deepEqual(['basic','medium','hard'].map(b=>diagnostics.filter(t=>t.input.difficulty===b).length),[6,10,4]);
         assert.equal(tasks.length,20+5*new Set(evidence.cases.map(c=>c.topic)).size);
         const count=topic=>tasks.filter(t=>t.input.source==='student_free_practice'&&t.input.topicCode===topic).length;
         for(const c of evidence.cases)assert.equal(count(c.topic),5);
         console.log('PASS cold concurrent refill',evidence.listenMs,diagnostics.length,tasks.length);
       }
     }
     if(stage==='rollback'){assert.ok(expanded);await flow(context,true,true)}
     if(stage==='guards')await guards(context);
     if(stage==='browser')await browserCheck(context);
   }
   evidence.state='pass';save();
 }finally{await app.close()}
}
main().catch(e=>{evidence.state='failed';evidence.error=String(e.stack).replaceAll(db,'[local]').replaceAll(url.password,'[redacted]').slice(0,1700);save();console.error(evidence.error);process.exitCode=1}).finally(()=>process.exit(process.exitCode||0));
function stock(){
 const name=arg('stock')||'stock-v3';
 assert.match(name,/^stock-v\d+$/);
 const p=read(path.join(root,name,'verification.json'));
 assert.equal(p.schemaVersion,'independent-verification-20261217'+(expanded?'-r3':''));
 assert.equal(p.items.length,47*perTopic);assert.equal(p.formalPublicationAllowed,false);
 assert.equal(p.contentDigest,hash(p.items.map(i=>[i.key,i.bilingualContentSha256,i.source.sourceContentSha256])));
 if(expanded){
   assert.equal(p.contentDigest,revised?'4bf502e499c8a7db21f507236fdad36841b52d4b4790b3ba232465b41a41fa2e':'fe40823790eff4236b93bfcdfa5ee68261db970a6c1b1a47fc2f02c5c16d0458');
   assert.equal(p.humanReviewCompleted,false);assert.equal(p.studentPublicationAllowed,false);
   const review=require('../../scripts/verification-stock-review.cjs');
   review.audit(p.items,revised?review.rows:review.priorRows);
 }
 evidence.digest=p.contentDigest;
 return p;
}
// Exercise a real pool/transaction timeout on the HTTP creation path. Scope
// the injected delay to the adaptive allocator of this disposable Nest app.
async function contention({app,prisma,user,topics}){
 const adaptive=app.get(CscaAdaptiveService);
 const {userId,req}=await user();
 const focusTopicId=topics.find(t=>t.code==='M-ALG-001').id;
 const params={subject:'math',questionLanguage:'en',practiceMode:'single_topic',focusTopicId,questionCount:5,clientRequestId:randomUUID()};
 const start=()=>req('agent/free-practice/start',params);
 let attempts=0;
 const original=adaptive.prisma;
 adaptive.prisma=new Proxy(original,{get(target,key){
   if(key!=='$transaction')return Reflect.get(target,key);
   return (fn,options)=>{
     if(++attempts!==1)return target.$transaction(fn,options);
     return target.$transaction(async tx=>{
       const result=await fn(tx);
       await tx.$queryRaw`SELECT 1 AS n FROM pg_sleep(1.5)`;
       await tx.$queryRaw`SELECT 1 AS n`;
       return result;
     },{...options,timeout:1000}).catch(error=>{
       evidence.injectedCode=error.code;
       save();
       throw error;
     });
   };
 }});
 let launch;
 try {launch=await start()} finally {adaptive.prisma=original}
 assert.equal(evidence.injectedCode,'P2028');
 assert.equal(attempts,2);
 assert.equal((await start()).roundId,launch.roundId);
 const rounds=await prisma.cscaAdaptiveRound.findMany({where:{session:{userId}},include:{items:true}});
 assert.equal(rounds.length,1);
 assert.equal(rounds[0].items.length,5);
 const exposed=await prisma.cscaQuestionExposure.findMany({where:{userId}});
 assert.equal(exposed.length,5);
 assert.ok(exposed.every(e=>e.seenCount===1));
 assert.equal((await prisma.$queryRaw`SELECT count(*)::int AS n FROM practice_question_usage WHERE user_id = ${userId}`)[0].n,5);
 evidence.cases.push({attempts,round:launch.roundId,items:5,usage:5,replayed:true});
 console.log('PASS allocation rollback, retry, one round, one exposure per item');
}
async function measure({app,prisma,provider,user,topics}){
 const p=stock(),{userId}=await user();
 const coverage=()=>new QuestionSupplyCoverageService(prisma).getCoverage();
 const where={sourceType:'manual',generationMetadata:{path:['localAcceptanceFixture'],equals:'independent-verification-20261217'}};
 assert.equal(await prisma.user.count({where:{NOT:{email:{endsWith:'@example.test'}}}}),0);
 assert.equal(await prisma.cscaQuestion.count({where:{sourceType:'manual'}}),await prisma.cscaQuestion.count({where}));
 await prisma.cscaQuestion.updateMany({where,data:{status:'archived'}});
 const check=async(expected)=>{
   const c=await coverage();
   assert.equal(c.summary.verificationReadyTopicCount,expected?47:0);
   for(const t of topics){
     const found=await provider.pickIndependentVerificationQuestions(userId,t.id,perTopic+1);
     assert.equal(found.length,expected,t.code);
     assert.equal(c.topics.find(x=>x.code===t.code).verification.availableCount,expected);
     if(expected){
       assert.equal(new Set(found.map(x=>x.questionId)).size,perTopic);
       assert.ok(found.every(x=>x.questionSource==='csca_question'&&x.topicId===t.id));
       for(const opts of [{},{initialDiagnostic:true}]){
         const normal=await provider.pickQuestions(userId,[{topicId:t.id,code:t.code,title:t.title,module:t.module}],5,undefined,opts);
         assert.ok(!normal.some(n=>n.questionSource==='csca_question'&&found.some(f=>f.questionId===n.questionId)));
       }
       evidence.cases.push({code:t.code,subject:t.subject,before:0,draft:0,activated:found.length,keys:found.map(x=>x.questionId)});
     }
   }
   return c.summary;
 };
 evidence.before=await check(0);
 const data=p.items.map(i=>{
   const t=topics.find(x=>x.code===i.topicCode);
   assert.equal(t.subject,i.subject);assert.equal(i.role,'independent_verification');
   assert.equal(require('../../scripts/csca-subject-practice-source-corpus-translation-work-pack.cjs').sha256(i.localizations),i.bilingualContentSha256);
   return {subject:t.subject,topicId:t.id,sourceType:'manual',designedDifficulty:i.designedDifficulty,
     syllabusVersion:t.syllabusVersion,questionType:'single-choice',...i.localizations.zh,
     knowledgeTags:[t.code,t.title],optionMetadata:i.optionMetadata,reviewMetadata:i.reviewMetadata,status:'draft',
     generationMetadata:{localAcceptanceFixture:'independent-verification-20261217',runId,key:i.key,
       taskFamily:i.skill,targetUseCase:'independent_verification',localizations:i.localizations}};
 });
 await prisma.cscaQuestion.createMany({data});
 evidence.drafts=await check(0);
 const activation=await prisma.cscaQuestion.updateMany({where:{...where,status:'draft',AND:[{generationMetadata:{path:['runId'],equals:runId}}]},data:{status:'approved'}});
 assert.equal(activation.count,47*perTopic);
 evidence.after=await check(perTopic);
 console.log('PASS 47 x '+perTopic+' isolated verification fixtures');
}
async function flow(ctx,fail=false,recover=false){
 const p=stock(),refs=new Map(p.items.map(i=>[i.key,i])),queue=[];
 for(const t of ctx.topics)for(const lang of ['zh','en']){
   if(stage==='rollback'&&(t.code!=='M-ALG-001'||lang!=='en'))continue;
   if(arg('skip')?.split(',').includes(t.code)||arg('subject')&&arg('subject')!==t.subject||arg('only')&&!arg('only').split(',').includes(t.code)||arg('lang')&&arg('lang')!==lang)continue;
   if(fail&&!recover&&(lang!=='en'||queue.some(j=>j.t.subject===t.subject)))continue;
   queue.push({t,lang});
 }
 assert.ok(queue.length);
 evidence.expected=queue.length;
 async function run(t,lang){
   const {prisma,provider}=ctx,{req,userId}=await ctx.user();
   if(ctx.seenBefore?.length)await prisma.cscaQuestionExposure.createMany({
     data:ctx.seenBefore.map(q=>({userId,questionId:q.id,source:'adaptive_round:csca_question'}))
   });
   const record={topic:t.code,subject:t.subject,lang,rounds:[]};
   const params={subject:t.subject,questionLanguage:lang},seen=new Set(),stems=new Set();
   const start=(input={},status)=>req('agent/free-practice/start',{clientRequestId:randomUUID(),...params,...input},status);
   const pathOf=l=>'csca-special-practice/adaptive/rounds/'+l.roundId;
   async function answer(launch,kind,reviewId,bad=false){
     const diag=kind==='diagnostic',verify=!!reviewId,n=diag?20:verify?3:5;
     const uri=pathOf(launch),detail=await req(uri),questions=detail.questions;
     assert.equal(questions.length,n);assert.equal(new Set(questions.map(q=>q.id)).size,n);
     assert.ok(questions.every(q=>!('correctAnswer' in q)&&!('explanation' in q)));
     if(!diag)assert.ok(questions.every(q=>q.topicId===t.id),t.code+' focus');
     if(verify){
       assert.equal(detail.round.plannerSnapshot.mode,'verification');
       assert.equal(detail.round.plannerSnapshot.focus.reviewItemId,reviewId);
       await req(uri+'/check',{questionId:questions[0].id,selected:'A'},409);
     }
     const rows=await prisma.cscaAdaptiveRoundItem.findMany({where:{roundId:launch.roundId}});
     const keys=[],answers={},sources=new Set(),expected=new Map();let right=0;
     for(const [j,q] of questions.entries()){
       const row=rows.find(r=>r.questionId===q.id),identity=row.questionSource+':'+q.id;
       assert.ok(!seen.has(identity)&&!stems.has(q.prompt),identity+' repeated in '+kind);seen.add(identity);stems.add(q.prompt);
       const direct=row.questionSource==='csca_question';
       const stored=await (direct?prisma.cscaQuestion:prisma.specialPracticeQuestion).findUniqueOrThrow({where:{id:q.id}});
       sources.add(direct?stored.sourceType:'special_practice');
       if(coldRefill&&!verify)assert.ok(!ctx.seenBefore.some(old=>old.id===q.id));
       const key=stored.generationMetadata?.key;
       if(verify){
         assert.equal(stored.sourceType,'manual');assert.equal(stored.reviewMetadata.publicationScope,'independent_verification');
         const item=refs.get(key);
         assert.equal(item.topicCode,t.code);
         assert.equal(stored.reviewMetadata.bilingualContentSha256,item.bilingualContentSha256);
         keys.push(key);const body=item.localizations[lang];
         assert.equal(q.prompt,body.prompt);assert.deepEqual(q.options.map(o=>o.text),body.options.map(o=>o.text));
         assert.equal(stored.correctAnswer,body.correctAnswer);expected.set(q.id,body.explanation);
       }else{
         assert.ok(!refs.has(key));assert.equal(direct,t.subject==='math');
         if(direct)assert.equal(stored.sourceType,'verified_math_engine');
         if(diag)assert.notEqual(stored.localizations?._reviewMetadata?.externalImport?.publicationScope,'ordinary_practice_only');
       }
       const correct=diag?q.topicId!==t.id:verify&&(!bad||j>0);
       answers[q.id]=correct?stored.correctAnswer:q.options.find(o=>o.id!==stored.correctAnswer).id;
       if(correct)right++;
     }
     await req(uri,{answers,timeSpent:Object.fromEntries(questions.map(q=>[q.id,24])),currentQuestion:n,expectedVersion:detail.round.version},200,'PATCH');
     const report=await req(uri+'/submit',{});
     assert.equal(report.summary.correctCount,right);
     assert.equal(report.items.length,n);
     if(verify)for(const exp of expected.values())assert.ok(report.items.some(x=>x.explanation===exp),'Missing localized report '+keys.join());
     if(diag){
       assert.equal(report.weakTopics[0]?.topicId,t.id,t.code+' diagnosis');
       assert.equal(report.diagnosticCoverage.coveredCount,ctx.topics.filter(s=>s.subject===t.subject).length);
     }
     const settle=expected=>req('agent/practice-rounds/'+launch.roundId+'/settle',{},expected);
     const rollback=stage==='rollback'&&kind==='verification3';
     const calls=()=>prisma.agentToolCall.findMany({where:{userId,toolName:'settle_learning_task',input:{path:['roundId'],equals:Number(launch.roundId)}}});
     if(rollback){
       // Fail after the report and assistant message are written, before commit.
       const events=ctx.app.get(require('../src/agent/agent-event.service').AgentEventService);
       const append=events.append;
       events.append=async function(tx,event){
         if(event.eventType==='practice.settled')throw new (require('@nestjs/common').ServiceUnavailableException)('simulated-report-rollback');
         return append.call(this,tx,event);
       };
       try{assert.equal((await settle(503)).message,'simulated-report-rollback')}
       finally{events.append=append}
       const failed=await calls();
       assert.deepEqual(failed.map(c=>c.status),['pending']);
       assert.equal(failed[0].output,null);
       assert.equal(await prisma.agentMessage.count({where:{clientMessageId:'assistant:free-practice-settled:'+failed[0].input.artifactId}}),0);
       record.rollbackChecked=true;
     }
     const settled=await settle();
     if(rollback){
       assert.deepEqual(await settle(),settled);
       assert.deepEqual((await calls()).map(c=>c.status),['completed']);
       assert.equal(await prisma.agentMessage.count({where:{clientMessageId:'assistant:free-practice-settled:'+settled.artifactId}}),1);
       record.replayChecked=true;
     }
     record.rounds.push({kind,round:launch.roundId,n,right,sources:[...sources],keys,verdict:settled.verificationResult?.verdict});
     return {report,questions,result:settled.verificationResult};
   }
   const started=Date.now();
   const diag=await req('agent/diagnostics/start',{clientRequestId:randomUUID(),...params});
   record.diagnosticMs=Date.now()-started;
   const first=await answer(diag,'diagnostic');
   const ordinary={questionCount:5,practiceMode:'single_topic',focusTopicId:first.report.weakTopics[0].topicId};
   const beforePractice=Date.now();
   const launchId=randomUUID();
   const practice=await start({...ordinary,clientRequestId:launchId});
   record.practiceMs=Date.now()-beforePractice;
   if(coldRefill)assert.equal((await start({...ordinary,clientRequestId:launchId})).roundId,practice.roundId);
   const result=await answer(practice,'practice');
   const wrongs=await req('me/csca/wrong-questions');
   const wrong=wrongs.items.find(q=>q.topicId===t.id&&q.questionId===result.questions[0].id);
   assert.ok(wrong,'practice mistake '+t.code);
   const reviewInput={subject:t.subject,topicId:t.id,patternType:wrong.patternType,questionId:wrong.questionId,sourceType:wrong.sourceType};
   const review=await req('me/csca/wrong-questions/review-complete',reviewInput);
   assert.equal(review.status,'active');assert.equal(review.verificationRequired,true);
   const v={questionCount:fail?5:3,focusTopicId:t.id,reviewItemId:review.id,patternType:wrong.patternType};
   const pattern=()=>prisma.cscaWrongPattern.findUniqueOrThrow({where:{id:review.id}});
   const pool=async()=> (await provider.pickIndependentVerificationQuestions(userId,t.id,perTopic+1)).length;
   assert.equal(await pool(),perTopic);
   if(fail)assert.equal((await start({...v,focusTopicId:ctx.topics.find(x=>x.subject===t.subject&&x.id!==t.id).id},409)).code,'AGENT_REVIEW_ITEM_UNAVAILABLE');
   const key=randomUUID(),launch=await start({...v,clientRequestId:key});
   assert.equal((await start({...v,clientRequestId:key})).roundId,launch.roundId);
   const a=await answer(launch,'verification1',review.id,fail);
   assert.equal(a.result.consecutivePassCount,fail?0:1);
   assert.equal(a.report.summary.correctCount,fail?2:3);
   const delay=(new Date((await pattern()).nextReviewAt).getTime()-Date.now())/86400000;
   assert.ok(Math.abs(delay-(fail?2:3))<0.1);
   assert.equal((await pattern()).status,'improving');
   assert.equal(await pool(),perTopic-3);
   assert.equal((await start(v,409)).code,'AGENT_VERIFICATION_NOT_DUE');
   assert.equal((await req('me/csca/wrong-questions/review-complete',reviewInput,409)).code,'ADAPTIVE_VERIFICATION_NOT_DUE');
   const due=async()=>{
     const prior=await pattern(),aged=new Date(Date.now()-4*86400000);
     await prisma.cscaWrongPattern.update({where:{id:review.id},data:{nextReviewAt:new Date(Date.now()-1000),
       ...(prior.metadata.consecutiveVerificationPassCount?{lastCorrectAt:aged,metadata:{...prior.metadata,lastVerificationPassedAt:aged.toISOString()}}:{})}});
   };
   await due();
   const b=await answer(await start(v),'verification2',review.id);
   assert.equal(b.result.consecutivePassCount,fail?1:2);
   assert.equal(b.result.verdict,fail?'needs_consolidation':'repaired');
   assert.equal((await pattern()).status,fail?'improving':'resolved');
   assert.equal(await pool(),perTopic-6);
   let last=b;
   if(fail&&expanded){
     assert.equal((await start(v,409)).code,'AGENT_VERIFICATION_NOT_DUE');
     assert.ok(Math.abs((new Date((await pattern()).nextReviewAt).getTime()-Date.now())/86400000-3)<0.1);
     await due();
     const launch3=await start(v);
     last=await answer(launch3,'verification3',review.id,!recover);
     assert.equal(last.report.summary.correctCount,recover?3:2);
     assert.equal(last.result.consecutivePassCount,recover?2:0);
     assert.equal(last.result.verdict,recover?'repaired':'needs_consolidation');
     assert.equal((await pattern()).status,recover?'resolved':'improving');
     assert.equal(await pool(),0);
   }
   if(fail&&!recover){
     await due();
     assert.equal((await start(v,400)).code,'ADAPTIVE_VERIFICATION_POOL_EXHAUSTED');
     assert.equal((await pattern()).status,'improving');
   }else await start(v,409);
   assert.equal(seen.size,fail&&expanded?34:31);
   assert.equal((await prisma.$queryRaw`SELECT count(*)::int AS n FROM practice_question_usage WHERE user_id = ${userId}`)[0].n,5);
   evidence.cases.push({...record,distinct:seen.size,passCount:last.result.consecutivePassCount,exhaustionChecked:fail&&!recover});
   save();console.log('PASS',t.code,lang,recover?'recovery':fail?'negative':'positive',evidence.cases.length);
 }
 async function worker(){
   while(queue.length){
     const {t,lang}=queue.shift();
     try{await run(t,lang)}catch(err){queue.length=0;throw new Error(t.code+' '+lang+' '+err.stack+(err.cause?' '+err.cause:''))}
   }
 }
 const results=await Promise.allSettled(Array.from({length:Math.min(queue.length,Number(arg('jobs')||2))},worker));
 const error=results.find(r=>r.status==='rejected');if(error)throw error.reason;
 assert.equal(evidence.cases.length,evidence.expected);
}
async function negative(ctx){await flow(ctx,true)}
async function guards({app,prisma,user,provider,topics}){
 stock();
 const {ordinaryQuestionWhere,ordinarySpecialWhere}=require('../src/csca-special-practice/verification-stock.filter');
 const {isReservedForVerification}=require('../src/csca-special-practice/student-question-eligibility');
 const {eligibleVerificationRow}=require('../src/csca-special-practice/adaptive-question-provider.service');
 const {userId,req}=await user(),t=topics.find(t=>t.code==='P-MECH-001');
 const service=app.get(CscaAdaptiveService);
 const all=await prisma.cscaQuestion.findMany({where:{status:'approved'}});
 const visible=await prisma.cscaQuestion.findMany({where:{...ordinaryQuestionWhere,status:'approved'},select:{id:true}});
 assert.deepEqual(visible.map(r=>r.id).sort(),all.filter(x=>!isReservedForVerification(x)).map(r=>r.id).sort());
 assert.equal(visible.length,all.length-47*perTopic);
 assert.equal(await prisma.specialPracticeQuestion.count({where:ordinarySpecialWhere}),577);
 const pick=()=>provider.pickIndependentVerificationQuestions(userId,t.id,perTopic+1);
 const initial=await pick();
 assert.equal(initial.length,perTopic);
 const sample={...all.find(x=>x.id===initial[0].questionId),topic:t};
 assert.ok(eligibleVerificationRow(sample));
 for(const overrides of [{sourceType:'ai'},{sourceType:'external_oer'},{sourceType:'verified_math_engine'},
    {sourceType:'math_reading_pilot'},{sourceQuestionId:10},{qualityMetric:{needsReview:true}},{syllabusVersion:'other'},
    {generationMetadata:{targetUseCase:'online_mock_exam'}},{generationMetadata:{fallbackUsed:true}},
    {options:sample.options.slice(1)},{reviewMetadata:{publicationScope:'ordinary_practice_only'}},
    {reviewMetadata:{externalImport:{publicationScope:'ordinary_practice_only',answerRecomputed:true,contentReviewed:true}}},
    {sourceType:'external_oer',reviewMetadata:{externalImport:{publicationScope:'independent_verification',answerRecomputed:true}}}]){
   assert.equal(eligibleVerificationRow({...sample,...overrides}),false,JSON.stringify(overrides));
 }
 assert.equal(eligibleVerificationRow({...sample,sourceType:'external_oer',reviewMetadata:{externalImport:{
   publicationScope:'independent_verification',answerRecomputed:true,contentReviewed:true}}}),true);
 evidence.cases.push('scope, quality, published inventory, review gates and counts');
 await prisma.cscaQuestionExposure.create({data:{userId,questionId:sample.id,source:'adaptive_round:special_practice'}});
 assert.equal((await pick()).length,perTopic);
 await prisma.assessmentItemExposure.create({data:{userId,itemId:String(sample.id),itemType:'csca_question',subjectCode:t.subject,itemVersion:'1',exposureState:'prompt_seen'}});
 assert.equal((await pick()).length,perTopic-1);
 await prisma.learningEvidenceEvent.create({data:{userId,eventSequence:1n,eventId:randomUUID(),schemaVersion:'1',subjectCode:t.subject,
  occurredAt:new Date(),sourceType:'review',sourceId:randomUUID(),attemptSequence:1,questionId:'csca_question:'+initial[1].questionId,
  questionVersion:1,answerKeyVersion:'1',topicMappingVersion:'1',exposureState:'prompt_seen',topicEvidence:[],outcome:'correct',firstAttempt:true,questionQualityConfidence:1}});
 assert.equal((await pick()).length,perTopic-2);
 await prisma.cscaQuestionExposure.create({data:{userId,questionId:initial[2].questionId,source:'adaptive_round:csca_question'}});
 assert.deepEqual((await pick()).map(x=>x.questionId),initial.slice(3).map(x=>x.questionId));
 evidence.cases.push('source-aware collisions and three prior-exposure gates');
 const review=await prisma.cscaWrongPattern.create({data:{userId,subject:t.subject,topicId:t.id,patternType:'calculation_error'}});
 const input={subject:t.subject,focusTopicId:t.id,reviewItemId:review.id,patternType:review.patternType,clientRequestId:randomUUID()};
 const launch=await req('agent/free-practice/start',input);
 assert.equal(launch.questionCount,3);
 const uri='csca-special-practice/adaptive/rounds/'+launch.roundId,detail=await req(uri);
 assert.deepEqual(detail.questions.map(q=>q.id),initial.slice(3,6).map(x=>x.questionId));
 await assert.rejects(service.createRound(userId,String(launch.sessionId),{}),e=>e.getResponse().code==='ADAPTIVE_REVIEW_ITEM_UNAVAILABLE');
 const a=detail.questions[0],where={id:a.id};
 await req(uri,{answers:Object.fromEntries(detail.questions.map(x=>[x.id,'A']))},200,'PATCH');
 // Only change rows isolated to this acceptance DB. Restore before other tests.
 const prior=await prisma.cscaQuestion.findUniqueOrThrow({where});
 assert.equal(prior.generationMetadata.localAcceptanceFixture,'independent-verification-20261217');
 for(const data of [{status:'archived'},{version:prior.version+1},{reviewMetadata:{externalImport:{publicationScope:'ordinary_practice_only'}}}]){
   try{
     await prisma.cscaQuestion.update({where,data});
     assert.equal((await req(uri+'/submit',{},409)).code,'INTERVENTION_VERIFICATION_SUPPLY_CHANGED');
     assert.equal((await prisma.cscaAdaptiveRound.findUniqueOrThrow({where:{id:launch.roundId}})).submittedAt,null);
     assert.equal((await prisma.cscaWrongPattern.findUniqueOrThrow({where:{id:review.id}})).status,'active');
   }finally{await prisma.cscaQuestion.update({where,data:{version:prior.version,status:prior.status,reviewMetadata:prior.reviewMetadata}})}
 }
 evidence.cases.push('wrong session refused, default batch, withdrawn, changed version and scope refused before settlement');
 console.log('PASS',evidence.cases);
}
async function browserCheck({app,prisma,topics,user}){
 const {chromium,expect}=require('../../frontend/node_modules/@playwright/test');
 const site=await app.getUrl(),pack=stock(),browser=await chromium.launch({headless:true,channel:'msedge'});
 const rootDir=path.join(root,'browser-'+runId);fs.mkdirSync(rootDir);
 console.log('Browser evidence',path.basename(rootDir));
 try{
  for(const code of (arg('only')?[arg('only')]:['M-FUNC-001','P-MECH-001','C-BASIC-001']))for(const lang of ['zh','en']){
   const t=topics.find(x=>x.code===code),width=lang==='en'?393:1440;
   const {userId,req,token}=await user();
   const c=await browser.newContext({viewport:{width,height:width<500?852:1000},serviceWorkers:'block'});
   await c.route('**/*',r=>new URL(r.request().url()).origin===site?r.continue():r.abort());
   await c.addInitScript(({token,lang})=>{
     localStorage.setItem('moodlelike.accessToken',token);localStorage.setItem('moodlelike.locale',lang==='zh'?'zh-CN':'en');
     localStorage.setItem('moodlelike.localeSource','manual');
   },{token,lang});
   const page=await c.newPage();page.setDefaultTimeout(60000);
   const visited=new Set(), verificationKeys=[];
   const errors=[],requests=[],prefix=code+'-'+lang+'-';
   page.on('pageerror',e=>errors.push(e.message));
   page.on('response',r=>{if(r.status()>=400)errors.push(new URL(r.url()).pathname+' '+r.status())});
   const inspect=async stage=>{
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     assert.equal(await page.locator('.katex-error').count(),0);
     await page.screenshot({path:path.join(rootDir,prefix+stage+'.png')});
   };
   const route='csca-special-practice/adaptive/rounds/';
   async function choices(launch,mode){
     const detail=await req(route+launch.roundId);
     const items=await prisma.cscaAdaptiveRoundItem.findMany({where:{roundId:launch.roundId}});
     assert.equal(detail.questions.length,mode==='diag'?20:mode==='practice'?5:3);
     const keys=[];
     for(const q of detail.questions){
       const item=items.find(x=>x.questionId===q.id);
       const ref=item.questionSource+':'+item.questionId;assert.ok(!visited.has(ref));visited.add(ref);
       const stored=await (item.questionSource==='special_practice'?prisma.specialPracticeQuestion:prisma.cscaQuestion).findUniqueOrThrow({where:{id:q.id}});
       if(mode==='verify'){
         assert.equal(q.topicId,t.id);
         const i=pack.items.find(i=>i.key===stored.generationMetadata.key);
         assert.equal(q.prompt,i.localizations[lang].prompt);
         verificationKeys.push(i.key);
       }
       keys.push(((mode==='verify'&&(!expanded||requests.length!==1||keys.length!==0))||(mode==='diag'&&q.topicId!==t.id))?stored.correctAnswer:q.options.find(o=>o.id!==stored.correctAnswer).id);
     }
     return keys;
   }
   const capture=async(pathEnd,act)=>{
     const [r]=await Promise.all([page.waitForResponse(r=>r.request().method()==='POST'&&r.url().endsWith(pathEnd),{timeout:60000}),act()]);
     const data=await r.json();
     assert.ok(r.ok(),pathEnd+' '+r.status()+' '+String(data.code??''));return data;
   };
   const option=(parent,key)=>page.locator(parent+' button').filter({has:page.locator('b').filter({hasText:new RegExp('^'+key+'$')})});
   try{
     const diag=await req('agent/diagnostics/start',{subject:t.subject,questionLanguage:lang,clientRequestId:randomUUID()});
     const nums=await choices(diag,'diag');
     await page.goto(site+'/diagnostic?roundId='+diag.roundId,{waitUntil:'domcontentloaded'});
     for(const [i,key] of nums.entries()){
       await page.locator('.diagnostic-question-navigation button').nth(i).click();
       const pick=option('.diagnostic-options',key);await pick.click();await expect(pick).toHaveAttribute('aria-pressed','true');
     }
     await page.locator('.diagnostic-question .diagnostic-actions .primary').click();
     await expect(page.locator('.diagnostic-report')).toBeVisible({timeout:30000});
     const practice=await capture('/agent/free-practice/start',()=>page.getByRole('button',{name:lang==='zh'?'开始针对练习':'Start focused practice',exact:true}).click());
     const answer=async(l,mode)=>{
       const keys=await choices(l,mode);
       const settle=capture('/practice-rounds/'+l.roundId+'/settle',async()=>{
         for(const [i,key] of keys.entries()){
           await expect(page.locator('.special-question-card .page-kicker')).toContainText(new RegExp('Q'+(i+1)+'\\s*/'),{timeout:60000});
           await option('.special-answer-options',key).click();
           if(mode==='practice'){
             if(width<500){
               const close=page.locator('.agent-practice-help-close:visible');
               await expect(close.or(page.locator('.special-answer-result:visible')).first()).toBeVisible();
               if(await close.count())await close.click();
             }
             await expect(page.locator('.special-answer-result')).toBeVisible();
           }
           else {
             await expect(page.locator('.special-answer-result')).toHaveCount(0);
             if(!i)await inspect(mode+'-'+l.roundId);
           }
           await page.locator('.special-footer-primary').click();
         }
       });
       return settle;
     };
     await answer(practice,'practice');
     let priorId=null;
     for(const phase of (expanded?[1,2,3]:[1,2])){
       await page.goto(site+'/agent?agentSection=weakness',{waitUntil:'domcontentloaded'});
       const card=page.locator('.agent-wrong-question-list article').first();
       const buttons=card.locator('footer button');
       await expect(buttons).toHaveCount(3,{timeout:60000});await expect(buttons.nth(1)).toBeDisabled();
       await buttons.first().click();await expect(buttons.nth(1)).toBeEnabled();
       if(phase===1)await inspect('review');
       const v=await capture('/agent/free-practice/start',()=>buttons.nth(1).click());
       const reviewId=(await req(route+v.roundId)).round.plannerSnapshot.focus.reviewItemId;
       if(priorId)assert.equal(reviewId,priorId);priorId=reviewId;
       requests.push(v.roundId);
       const settled=await answer(v,'verify');
       assert.equal(settled.verificationResult.consecutivePassCount,expanded?phase-1:phase);
       const verdict=phase<perTopic/3?'needs_consolidation':'repaired';
       const resultCard=page.locator('.agent-verification-result[data-verdict="'+verdict+'"]').first();
       await expect(resultCard).toBeVisible({timeout:20000});
       await resultCard.scrollIntoViewIfNeeded();
       await expect(resultCard).toBeInViewport();
       const copy=await resultCard.locator('div').first().boundingBox();
       const action=await resultCard.locator('button').boundingBox();
       assert.ok(copy && action && (action.y>=copy.y+copy.height-1 || action.x>=copy.x+copy.width-1),'Verification action overlaps verdict');
       if(width<500)assert.ok(action.y>=copy.y+copy.height-1);
       if(phase>1){
         const heading=await page.locator('.agent-report-object-head strong').first().innerText();
         assert.ok(heading.trim() && !/More evidence is needed|本轮知识点/.test(heading),heading);
       }
       await inspect('report-'+phase);
       if(phase<perTopic/3){
         const prior=await prisma.cscaWrongPattern.findUniqueOrThrow({where:{id:priorId}}),aged=new Date(Date.now()-4*86400000);
         assert.equal(prior.userId,userId);
         assert.ok(new Date(prior.nextReviewAt).getTime()>Date.now());
         await prisma.cscaWrongPattern.update({where:{id:priorId},data:{nextReviewAt:new Date(Date.now()-1000),
           ...(prior.metadata.consecutiveVerificationPassCount?{lastCorrectAt:aged,metadata:{...prior.metadata,lastVerificationPassedAt:aged.toISOString()}}:{})}});
       }
     }
     assert.deepEqual(errors,[]);
     assert.equal(visited.size,25+perTopic);
     assert.deepEqual(verificationKeys,Array.from({length:perTopic},(_,n)=>code+'-V'+(n+1)));
     evidence.cases.push({code,lang,width,questions:visited.size,verificationRounds:requests,verificationKeys,result:'repaired'});save();
     console.log('PASS browser',code,lang);
   }catch(e){
     await page.screenshot({path:path.join(rootDir,prefix+'failure.png')}).catch(()=>{});
     console.log('browser errors',errors.slice(-5),new URL(page.url()).pathname,(await page.locator('body').innerText()).slice(-330));throw e;
   }finally{await c.close()}
  }
 }finally{await browser.close()}
}
