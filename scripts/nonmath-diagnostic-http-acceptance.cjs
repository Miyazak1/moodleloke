'use strict';
// Engineering fixtures only. Never point this runner at an ordinary local,
// shared, test-site or production database, even if its contents appear empty.
const fs=require('node:fs'),assert=require('node:assert/strict'),{randomUUID}=require('node:crypto');
const {PrismaClient}=require('/app/backend/node_modules/@prisma/client');
const url=new URL(process.env.DATABASE_URL);assert.equal(url.hostname,'db');assert.equal(url.pathname,'/moodlelike_nonmath_diagnostic_acceptance');assert.equal(process.env.NONMATH_DIAGNOSTIC_LOCAL_ACCEPTANCE,'1');
const prisma=new PrismaClient(),root='/evidence',contentDirectory=root+'/acceptance-content-v3',content=JSON.parse(fs.readFileSync(contentDirectory+'/reviewed-pack.json','utf8')),
 payload=JSON.parse(fs.readFileSync(contentDirectory+'/draft-import-payload.json','utf8')),
 bindings=JSON.parse(fs.readFileSync(contentDirectory+'/draft-import-bindings.json','utf8'));
assert.equal(content.studentPublicationAllowed,false);assert.equal(bindings.studentPublicationAllowed,false);
const runId=randomUUID(),evidence={state:'running',runId,scope:'isolated_engineering_acceptance_not_formal_content_publication',formalContentApproved:false,providerCallsExpected:0,steps:[],cases:[]};
const save=()=>{fs.mkdirSync(root+'/http-runs',{recursive:true});const text=JSON.stringify(evidence,null,2);fs.writeFileSync(root+'/http-runs/'+runId+'.json',text);fs.writeFileSync(root+'/http-acceptance.json',text);};
function pass(name){evidence.steps.push(name);save();console.log('PASS '+name);}
async function req(route,body,token,expected=body===undefined?200:201,method=body===undefined?'GET':'POST'){
 const response=await fetch('http://127.0.0.1:3000'+route,{method,signal:AbortSignal.timeout(90000),headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const text=await response.text();let result;try{result=JSON.parse(text);}catch{throw Error(route+': invalid JSON '+response.status);}
 assert.ok((Array.isArray(expected)?expected:[expected]).includes(response.status),route+': '+response.status+' '+JSON.stringify(result));return result;
}
async function register(prefix){const email=`nonmath-${prefix}-${runId}@example.test`,password='Local-nonmath-review-123!';const auth=await req('/api/v1/auth/register',{email,password});return{email,password,userId:Number(auth.user.id),token:auth.tokens.accessToken};}
async function main(){
 for(let attempt=0;attempt<30;attempt++){try{const health=await fetch('http://127.0.0.1:3000/health',{signal:AbortSignal.timeout(1000)});if(health.ok)break;}catch(error){if(attempt===29)throw error;}await new Promise(resolve=>setTimeout(resolve,500));}
 assert.equal(await prisma.verifiedQuestionGenerationTask.count(),0);
 const admin=await register('admin');await prisma.user.update({where:{id:admin.userId},data:{role:'admin',emailVerifiedAt:new Date()}});
 const validated=await req('/api/v1/admin/special-practice/import/validate',payload,admin.token);assert.equal(validated.ok,true);assert.deepEqual(validated.errors,[]);
 const imported=await req('/api/v1/admin/special-practice/import',payload,admin.token);assert.equal(imported.questionsUpserted,61);
 const topics=await prisma.specialPracticeTopic.findMany({where:{slug:{in:payload.topics.map(t=>t.slug)}},include:{questions:true}});assert.equal(topics.length,35);assert.equal(topics.flatMap(t=>t.questions).length,61);assert.ok(topics.every(t=>t.status==='draft'&&t.questions.every(q=>q.status==='draft')));
 // Register canonical host topics in syllabus order, never reuse historical IDs.
 const canonical=new Map();for(const subject of ['physics','chemistry']){const syllabus=JSON.parse(fs.readFileSync('/app/acceptance-docs/csca-'+subject+'-syllabus-2025.json','utf8'));for(const t of syllabus.topics){const row=await prisma.cscaExamTopic.upsert({where:{code:t.code},update:{},create:{code:t.code,title:t.title,subject,module:t.module,weight:t.weight??1,syllabusVersion:'2025',status:'published'}});canonical.set(row.code,row);}}
 const unavailable=await register('draft-hidden');await prisma.user.update({where:{id:unavailable.userId},data:{emailVerifiedAt:new Date()}});
 await req('/api/v1/agent/diagnostics/start',{subject:'physics',questionLanguage:'en',clientRequestId:randomUUID()},unavailable.token,400);
 assert.equal(await prisma.cscaQuestionExposure.count({where:{userId:unavailable.userId}}),0);pass('real admin import validation and draft import; draft content cannot start a student diagnostic');
 const partialDraft=topics[0].questions[0];await req('/api/v1/admin/special-practice/questions/'+partialDraft.id,{status:'draft',expectedVersion:partialDraft.version},admin.token,200,'PATCH');
 const partialSaved=await prisma.specialPracticeQuestion.findUniqueOrThrow({where:{id:partialDraft.id}});assert.deepEqual(partialSaved.localizations,partialDraft.localizations);partialDraft.version=partialSaved.version;
 pass('real status-only admin PATCH preserves both reviewed translations');
 // An explicit local-only fixture activation exercises the existing publication
 // mechanics. It is NOT a human attestation and cannot be exported as one.
 for(const topic of topics){
  for(const q of topic.questions){
   const locales={...q.localizations,_localAcceptance:{engineeringOnly:true,formalContentApproved:false,runId}};
   const updated=await req('/api/v1/admin/special-practice/questions/'+q.id,{status:'published',expectedVersion:q.version,localizations:locales},admin.token,200,'PATCH');
   assert.equal(updated.status,'published');
   const after=await prisma.specialPracticeQuestion.findUniqueOrThrow({where:{id:q.id}});assert.deepEqual(after.localizations.zh,q.localizations.zh);assert.deepEqual(after.localizations.en,q.localizations.en);
   const binding=bindings.bindings.find(b=>b.topicSlug===topic.slug&&b.orderNumber===q.orderNumber);assert.ok(binding);const host=canonical.get(binding.canonicalExamTopicCode);assert.ok(host);
   await prisma.cscaTopicMapping.upsert({where:{sourceType_sourceId_topicId:{sourceType:'special_practice_question',sourceId:q.id,topicId:host.id}},update:{},create:{sourceType:'special_practice_question',sourceId:q.id,topicId:host.id,confidence:1}});
  }
  await req('/api/v1/admin/special-practice/topics/'+topic.id+'/publish',{expectedVersion:topic.version},admin.token);
 }
 pass('fixture-only activation through existing admin publication with bilingual preservation and canonical code mapping');
 const allQuestions=await prisma.specialPracticeQuestion.findMany({where:{topicId:{in:topics.map(t=>t.id)}}});const byId=new Map(allQuestions.map(q=>[q.id,q]));
 for(const subject of ['physics','chemistry'])for(const language of ['en','zh']){
  const user=await register(subject+'-'+language),input={subject,questionLanguage:language,clientRequestId:randomUUID()};
  await req('/api/v1/agent/diagnostics/start',input,null,401);await req('/api/v1/agent/diagnostics/start',input,user.token,403);await prisma.user.update({where:{id:user.userId},data:{emailVerifiedAt:new Date()}});
  const launch=await req('/api/v1/agent/diagnostics/start',input,user.token);assert.equal(launch.questionCount,20);assert.equal(launch.taskType,'diagnostic');assert.equal(launch.mode,'diagnostic');assert.equal((await req('/api/v1/agent/diagnostics/start',input,user.token)).roundId,launch.roundId);
  const route='/api/v1/csca-special-practice/adaptive/rounds/'+launch.roundId,detail=await req(route,undefined,user.token);assert.equal(detail.questions.length,20);assert.equal(new Set(detail.questions.map(q=>q.id)).size,20);
  const expectedTopics=subject==='physics'?18:17;assert.equal(new Set(detail.questions.map(q=>q.topicCode)).size,expectedTopics);
  assert.ok(detail.questions.every(q=>!('correctAnswer'in q)&&!('explanation'in q)));
  assert.ok(detail.questions.every(q=>language==='zh'?/[\u3400-\u9fff]/.test(q.prompt):!/[\u3400-\u9fff]/.test(q.prompt)));
  const bands=detail.questions.reduce((a,q)=>{const d=byId.get(q.id).difficulty;a[d]=(a[d]??0)+1;return a;},{});assert.deepEqual(bands,{basic:4,medium:8,hard:8});
  const displayedBands=language==='zh'?{basic:'基础',medium:'中等',hard:'较难'}:{basic:'Core',medium:'Medium',hard:'Advanced'};
  for(const q of detail.questions)assert.equal(q.difficulty,displayedBands[byId.get(q.id).difficulty],'Displayed difficulty must match the selected design band.');
  await req(route+'/report',undefined,user.token,400);await req(route+'/check',{questionId:detail.questions[0].id,selected:'A'},user.token,409);
  const first=detail.questions[0];await req(route,{answers:{[first.id]:'A'},currentQuestion:2,expectedVersion:detail.round.version},user.token,200,'PATCH');const resumed=await req(route,undefined,user.token);assert.equal(resumed.round.answers[first.id],'A');
  // Make exactly the first syllabus topic weak, so the actual report CTA's
  // five-question focus is tested with source-bound follow-up inventory.
  const focusCode=subject==='physics'?'P-MECH-001':'C-BASIC-001';
  const answers=Object.fromEntries(detail.questions.map(q=>{const correct=byId.get(q.id).correctAnswer;return[q.id,q.topicCode===focusCode?q.options.find(o=>o.id!==correct).id:correct];}));
  await req(route,{answers,currentQuestion:20,expectedVersion:resumed.round.version},user.token,200,'PATCH');const report=await req(route+'/submit',{},user.token);
  assert.equal(report.summary.total,20);assert.equal(report.summary.correctCount,18);assert.equal(report.diagnosticCoverage.coveredCount,expectedTopics);assert.equal(report.diagnosticCoverage.totalCount,expectedTopics);
  assert.ok(report.items.every(i=>i.explanation&&(language==='zh'?/[\u3400-\u9fff]/.test(i.explanation):!/[\u3400-\u9fff]/.test(i.explanation))));
  const focus=report.weakTopics[0];assert.equal(focus.topicId,canonical.get(focusCode).id);await req('/api/v1/agent/practice-rounds/'+launch.roundId+'/settle',{},user.token);
  const practice=await req('/api/v1/agent/free-practice/start',{clientRequestId:randomUUID(),subject,questionLanguage:language,questionCount:5,practiceMode:'single_topic',focusTopicId:focus.topicId},user.token);
  assert.equal(practice.taskType,'free_practice');assert.equal(practice.mode,'practice');assert.match(practice.route,/^\/agent\?/);
  const practiceRoute='/api/v1/csca-special-practice/adaptive/rounds/'+practice.roundId,practiceDetail=await req(practiceRoute,undefined,user.token);assert.equal(practiceDetail.questions.length,5);assert.ok(practiceDetail.questions.every(q=>q.topicId===focus.topicId));
  const diagnosticIds=new Set(detail.questions.map(q=>q.id));assert.ok(practiceDetail.questions.every(q=>!diagnosticIds.has(q.id)),'Focus practice must prefer the five fresh reviewed follow-ups.');
  const practiceAnswers=Object.fromEntries(practiceDetail.questions.map(q=>[q.id,byId.get(q.id).correctAnswer]));await req(practiceRoute,{answers:practiceAnswers,currentQuestion:5,expectedVersion:practiceDetail.round.version},user.token,200,'PATCH');const practiceReport=await req(practiceRoute+'/submit',{},user.token);assert.equal(practiceReport.summary.correctCount,5);
  assert.equal(await prisma.practiceQuestionUsage.count({where:{userId:user.userId}}),5);
  const other=await register('other-'+subject+'-'+language);await req(route,undefined,other.token,404);
  evidence.cases.push({subject,language,userId:user.userId,diagnosticRoundId:launch.roundId,practiceRoundId:practice.roundId,coverage:report.diagnosticCoverage,summary:report.summary,practiceSummary:practiceReport.summary,practiceRoute:practice.route,formalContentApproved:false});
  fs.writeFileSync(root+'/browser-fixture-'+subject+'-'+language+'.private.json',JSON.stringify({email:user.email,password:user.password,token:user.token,diagnosticRoundId:launch.roundId,practiceRoundId:practice.roundId,practiceRoute:practice.route}));
  pass(subject+' '+language+': twenty-question diagnosis, persistence, report, settlement and actual five-question Agent focus practice');
 }
 assert.equal(await prisma.verifiedQuestionGenerationTask.count(),0);assert.equal(await prisma.cscaQuestion.count({where:{sourceType:'verified_math_engine'}}),0);
 evidence.state='pass';evidence.math143GenerationTasks=0;evidence.candidateCount=61;save();
}
main().catch(e=>{evidence.state='failed';evidence.error=e.stack??String(e);save();console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
