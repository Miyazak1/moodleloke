'use strict';
// Engineering fixtures only. Never point this runner at an ordinary local,
// shared, test-site or production database, even if its contents appear empty.
const fs=require('node:fs'),assert=require('node:assert/strict'),{randomUUID,createHash}=require('node:crypto');
const {PrismaClient}=require('/app/backend/node_modules/@prisma/client');
const url=new URL(process.env.DATABASE_URL);assert.equal(url.hostname,'db');assert.equal(url.pathname,'/moodlelike_nonmath_followup_acceptance');assert.equal(process.env.NONMATH_DIAGNOSTIC_LOCAL_ACCEPTANCE,'1');
const retestTopic=process.argv.find(a=>a.startsWith('--retest-topic='))?.slice(15);
const chemistryBatch=process.argv.includes('--chemistry-default-batch');
assert.ok(!chemistryBatch||!process.argv.includes('--physics-default-batch'));
const focusSubject=chemistryBatch?'chemistry':'physics';
const defaultBatch=chemistryBatch||process.argv.includes('--physics-default-batch');
const mixedAnswers=defaultBatch||process.argv.includes('--mixed-answers');
const useVerifiedInventory=process.argv.includes('--use-verified-inventory');
if(useVerifiedInventory)assert.ok(defaultBatch);
assert.ok(!mixedAnswers||!retestTopic);
const prisma=new PrismaClient(),root='/evidence',contentDirectory=root+'/content-v3',content=JSON.parse(fs.readFileSync(contentDirectory+'/reviewed-pack.json','utf8')),
 payload=JSON.parse(fs.readFileSync(contentDirectory+'/draft-import-payload.json','utf8')),
 bindings=JSON.parse(fs.readFileSync(contentDirectory+'/draft-import-bindings.json','utf8'));
const expectedCount=require('./nonmath-acceptance-size.cjs').acceptanceSize(content);
assert.ok(!retestTopic||expectedCount===401);
const chemistrySets=expectedCount===577;
const threeSets=expectedCount===492||chemistrySets;
if(chemistryBatch)assert.ok(chemistrySets);
if(threeSets)assert.equal(content.physicsThreeSets.topicCodes.length,18);
if(defaultBatch)assert.ok(expectedCount===411||threeSets);
assert.equal(content.studentPublicationAllowed,false);assert.equal(bindings.studentPublicationAllowed,false);
const runId=randomUUID(),evidence={state:'running',runId,contentDirectory:'content-v3',contentSha256:createHash('sha256').update(fs.readFileSync(contentDirectory+'/draft-import-payload.json')).digest('hex'),scope:'isolated_engineering_acceptance_not_formal_content_publication',formalContentApproved:false,providerCallsExpected:0,steps:[],cases:[]};
const save=()=>{fs.mkdirSync(root+'/followup-http-runs',{recursive:true});const text=JSON.stringify(evidence,null,2);fs.writeFileSync(root+'/followup-http-runs/'+runId+'.json',text);fs.writeFileSync(root+(retestTopic?'/followup-topic-retest-http.json':'/followup-matrix-http.json'),text);};
function pass(name){evidence.steps.push(name);if(!mixedAnswers){save();console.log('PASS '+name);}}
async function req(route,body,token,expected=body===undefined?200:201,method=body===undefined?'GET':'POST'){
 const response=await fetch('http://127.0.0.1:3000'+route,{method,signal:AbortSignal.timeout(90000),headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const text=await response.text();let result;try{result=JSON.parse(text);}catch{throw Error(route+': invalid JSON '+response.status);}
 assert.ok((Array.isArray(expected)?expected:[expected]).includes(response.status),route+': '+response.status+' '+JSON.stringify(result));return result;
}
async function register(prefix){const email=`nonmath-${prefix}-${runId}@example.test`,password='Local-nonmath-review-123!';const auth=await req('/api/v1/auth/register',{email,password});return{email,password,userId:Number(auth.user.id),token:auth.tokens.accessToken};}
async function main(){
 for(let attempt=0;attempt<30;attempt++){try{const health=await fetch('http://127.0.0.1:3000/health',{signal:AbortSignal.timeout(1000)});if(health.ok)break;}catch(error){if(attempt===29)throw error;}await new Promise(resolve=>setTimeout(resolve,500));}
 assert.equal(await prisma.verifiedQuestionGenerationTask.count(),0);
 let topics;const canonical=new Map();
 if(mixedAnswers){
  // Reuse a verified fixture without importing again or replacing its acceptance records.
  const previous=JSON.parse(fs.readFileSync(root+'/followup-matrix-http.json','utf8'));
  assert.equal(previous.formalContentApproved,false);
  if(useVerifiedInventory){
    assert.ok(threeSets&&['pass','running'].includes(previous.state));
    assert.equal(previous.verifiedInventory.length,expectedCount);
    assert.ok(previous.steps.some(s=>s.startsWith('all '+expectedCount+' stored bilingual pairs')));
  }else{
    assert.equal(previous.state,'pass');
    assert.equal(previous.cases.length,70);
  }
  assert.equal(previous.contentSha256,evidence.contentSha256);
  evidence.httpRunId=previous.runId;
  topics=await prisma.specialPracticeTopic.findMany({where:{slug:{in:payload.topics.map(t=>t.slug)}},include:{questions:true}});
  assert.equal(topics.length,35);assert.ok(topics.every(t=>t.status==='published'));
  const codes=[...new Set(previous.verifiedInventory.map(row=>row.topicCode))];
  for(const t of await prisma.cscaExamTopic.findMany({where:{code:{in:codes}}}))canonical.set(t.code,t);
  assert.equal(canonical.size,35);
 }else{
 const admin=await register('admin');await prisma.user.update({where:{id:admin.userId},data:{role:'admin',emailVerifiedAt:new Date()}});
 const validated=await req('/api/v1/admin/special-practice/import/validate',payload,admin.token);assert.equal(validated.ok,true);assert.deepEqual(validated.errors,[]);
 if(retestTopic){
  assert.equal(retestTopic,'P-MODERN-002');const prior=JSON.parse(fs.readFileSync(root+'/followup-matrix-http.json')),browser=JSON.parse(fs.readFileSync(root+'/followup-matrix-browser.json'));assert.equal(prior.state,'pass');assert.equal(prior.cases.length,70);assert.equal(browser.state,'pass');assert.equal(browser.cases.length,140);
  const oldPayload=JSON.parse(fs.readFileSync(root+'/content-v2/draft-import-payload.json')),changes=[];
  for(const topic of payload.topics){const old=oldPayload.topics.find(t=>t.slug===topic.slug);assert.ok(old);assert.equal(old.questions.length,topic.questions.length);for(const q of topic.questions)if(JSON.stringify(q)!==JSON.stringify(old.questions.find(p=>p.orderNumber===q.orderNumber)))changes.push({topic,q});}
  assert.equal(changes.length,1,'Targeted revalidation requires exactly one changed question.');const change=changes[0],binding=bindings.bindings.find(b=>b.topicSlug===change.topic.slug&&b.orderNumber===change.q.orderNumber);assert.equal(binding.candidateKey,'p-modern-002-followup-04');assert.equal(binding.canonicalExamTopicCode,retestTopic);
  topics=await prisma.specialPracticeTopic.findMany({where:{slug:{in:payload.topics.map(t=>t.slug)}},include:{questions:true}});assert.equal(topics.length,35);assert.ok(topics.every(t=>t.status==='published'));
  const semantic=q=>[q.prompt,q.options,q.correctAnswer,q.explanation,q.difficulty,q.localizations?.en,q.localizations?.zh,q.localizations?._reviewMetadata];
  for(const t of topics)for(const q of t.questions){const old=oldPayload.topics.find(p=>p.slug===t.slug).questions.find(p=>p.orderNumber===q.orderNumber);assert.deepEqual(semantic(q),semantic(old),'Existing DB must match the validated baseline before a targeted revision.');}
  for(const subject of ['physics','chemistry'])for(const t of JSON.parse(fs.readFileSync('/app/acceptance-docs/csca-'+subject+'-syllabus-2025.json')).topics){const row=await prisma.cscaExamTopic.findUniqueOrThrow({where:{code:t.code}});canonical.set(row.code,row);}
  const existing=topics.find(t=>t.slug===change.topic.slug).questions.find(q=>q.orderNumber===change.q.orderNumber);await req('/api/v1/admin/special-practice/questions/'+existing.id,{prompt:change.q.prompt,localizations:{...change.q.localizations,_localAcceptance:{...existing.localizations._localAcceptance,contentRevision:'content-v3',retestRunId:runId}},status:'published',expectedVersion:existing.version},admin.token,200,'PATCH');
  const after=await prisma.specialPracticeQuestion.findMany({where:{topicId:{in:topics.map(t=>t.id)}}}),before=new Map(topics.flatMap(t=>t.questions).map(q=>[q.id,q]));assert.equal(after.length,401);const changedIds=after.filter(q=>JSON.stringify(semantic(q))!==JSON.stringify(semantic(before.get(q.id)))).map(q=>q.id);assert.deepEqual(changedIds,[existing.id]);
  evidence.revision={baselineHttpRunId:prior.runId,baselineContentSha256:prior.contentSha256,changedQuestionId:existing.id,changedQuestionKey:binding.candidateKey,changedTopicCode:retestTopic,unchangedPayloadQuestions:400,baselineSemanticDbValidated:401,actualChangedQuestionIds:changedIds};pass('validated all 401 revised drafts; patched exactly one engineering question; 400 payload questions unchanged');
 }else{
 const imported=await req('/api/v1/admin/special-practice/import',payload,admin.token);assert.equal(imported.questionsUpserted,expectedCount);
 topics=await prisma.specialPracticeTopic.findMany({where:{slug:{in:payload.topics.map(t=>t.slug)}},include:{questions:true}});assert.equal(topics.length,35);assert.equal(topics.flatMap(t=>t.questions).length,expectedCount);assert.ok(topics.every(t=>t.status==='draft'&&t.questions.every(q=>q.status==='draft')));
 // Register canonical host topics in syllabus order, never reuse historical IDs.
 for(const subject of ['physics','chemistry']){const syllabus=JSON.parse(fs.readFileSync('/app/acceptance-docs/csca-'+subject+'-syllabus-2025.json','utf8'));for(const t of syllabus.topics){const row=await prisma.cscaExamTopic.upsert({where:{code:t.code},update:{},create:{code:t.code,title:t.title,subject,module:t.module,weight:t.weight??1,syllabusVersion:'2025',status:'published'}});canonical.set(row.code,row);}}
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
 }
 }
 const allQuestions=await prisma.specialPracticeQuestion.findMany({where:{topicId:{in:topics.map(t=>t.id)}}});const byId=new Map(allQuestions.map(q=>[q.id,q]));
 if(content.reviewSummary?.aiReviewed){
  const records=[];
  for(const topic of topics){
   const draft=payload.topics.find(t=>t.slug===topic.slug);
   for(const saved of topic.questions){
    const q=byId.get(saved.id),source=draft.questions.find(x=>x.orderNumber===q.orderNumber);
    const binding=bindings.bindings.find(b=>b.topicSlug===topic.slug&&b.orderNumber===q.orderNumber);
    for(const k of ['prompt','options','explanation','difficulty','correctAnswer'])assert.deepEqual(q[k],source[k],binding.candidateKey+' '+k);
    for(const k of ['en','zh','_reviewMetadata'])assert.deepEqual(q.localizations[k],source.localizations[k],binding.candidateKey+' '+k);
    assert.equal(q.localizations._localAcceptance.formalContentApproved,false);
    records.push({questionId:q.id,key:binding.candidateKey,topicCode:binding.canonicalExamTopicCode});
   }
  }
  assert.equal(new Set(records.map(r=>r.key)).size,expectedCount);
  evidence.verifiedInventory=records;
  pass('all '+expectedCount+' stored bilingual pairs, answer keys, levels and purpose metadata match the revised drafts');
 }
 const cases=(chemistrySets?['chemistry','physics']:['physics','chemistry']).flatMap(subject=>['en','zh'].flatMap(language=>[...canonical.values()]
   .filter(t=>t.subject===subject&&(!retestTopic||t.code===retestTopic)&&(!defaultBatch||(threeSets?t.subject===focusSubject:content.physicsMedium.topicCodes.includes(t.code))))
   .map(plannedFocus=>({subject,language,plannedFocus}))));
 const keysById=new Map((evidence.verifiedInventory??[]).map(r=>[r.questionId,r.key]));
 if(content.replacements&&!retestTopic&&!mixedAnswers){
  const selected=new Set(keysById.values());
  for(const r of content.replacements)assert.ok(selected.has(r.key)&&!selected.has(r.previousKey));
  fs.writeFileSync(root+'/fixture-answers.private.json',JSON.stringify(allQuestions.map(q=>({id:q.id,correctAnswer:q.correctAnswer}))));
  const files=cases.flatMap(c=>[1440,393].map(w=>'browser-'+c.plannedFocus.code+'-'+c.language+'-'+w+'.private.json'));
  fs.writeFileSync(root+'/browser-fixtures-meta.json',JSON.stringify({scope:'isolated_engineering_accounts_not_student_accounts',runId,httpRunId:runId,files,provisioningHistory:[]}));
 }
 async function runCase({subject,language,plannedFocus}){
  const user=await register(subject+'-'+language+'-'+plannedFocus.code),input={subject,questionLanguage:language,clientRequestId:randomUUID()};
  await req('/api/v1/agent/diagnostics/start',input,null,401);await req('/api/v1/agent/diagnostics/start',input,user.token,403);await prisma.user.update({where:{id:user.userId},data:{emailVerifiedAt:new Date()}});
  const launch=await req('/api/v1/agent/diagnostics/start',input,user.token);assert.equal(launch.questionCount,20);assert.equal(launch.taskType,'diagnostic');assert.equal(launch.mode,'diagnostic');assert.equal((await req('/api/v1/agent/diagnostics/start',input,user.token)).roundId,launch.roundId);
  const route='/api/v1/csca-special-practice/adaptive/rounds/'+launch.roundId,detail=await req(route,undefined,user.token);assert.equal(detail.questions.length,20);assert.equal(new Set(detail.questions.map(q=>q.id)).size,20);
  assert.ok(detail.questions.every(q=>byId.get(q.id).localizations?._reviewMetadata?.externalImport?.publicationScope!=='ordinary_practice_only'),'Ordinary-only additions cannot enter the initial diagnostic.');
  if(content.replacements){
   const expected=content.subjects.find(s=>s.subject===subject).strictSlotPreview.map(q=>q.questionId);
   assert.deepEqual(detail.questions.map(q=>keysById.get(q.id)).sort(),expected.sort(),'Unexpected diagnostic candidates');
  }
  const expectedTopics=subject==='physics'?18:17;assert.equal(new Set(detail.questions.map(q=>q.topicCode)).size,expectedTopics);
  assert.ok(detail.questions.every(q=>!('correctAnswer'in q)&&!('explanation'in q)));
  assert.ok(detail.questions.every(q=>language==='zh'?/[\u3400-\u9fff]/.test(q.prompt):!/[\u3400-\u9fff]/.test(q.prompt)));
  const bands=detail.questions.reduce((a,q)=>{const d=byId.get(q.id).difficulty;a[d]=(a[d]??0)+1;return a;},{});assert.deepEqual(bands,{basic:4,medium:8,hard:8});
  const displayedBands=language==='zh'?{basic:'基础',medium:'中等',hard:'较难'}:{basic:'Core',medium:'Medium',hard:'Advanced'};
  for(const q of detail.questions)assert.equal(q.difficulty,displayedBands[byId.get(q.id).difficulty],'Displayed difficulty must match the selected design band.');
  await req(route+'/report',undefined,user.token,400);await req(route+'/check',{questionId:detail.questions[0].id,selected:'A'},user.token,409);
  const first=detail.questions[0];await req(route,{answers:{[first.id]:'A'},currentQuestion:2,expectedVersion:detail.round.version},user.token,200,'PATCH');const resumed=await req(route,undefined,user.token);assert.equal(resumed.round.answers[first.id],'A');
  // Make the selected syllabus topic weak, so the actual report CTA's
  // five-question focus is tested with source-bound follow-up inventory.
  const focusCode=plannedFocus.code;
  const answers=Object.fromEntries(detail.questions.map(q=>{const correct=byId.get(q.id).correctAnswer;return[q.id,q.topicCode===focusCode?q.options.find(o=>o.id!==correct).id:correct];}));
  await req(route,{answers,currentQuestion:20,expectedVersion:resumed.round.version},user.token,200,'PATCH');const report=await req(route+'/submit',{},user.token);
  assert.equal(report.summary.total,20);assert.equal(report.summary.correctCount,20-detail.questions.filter(q=>q.topicCode===focusCode).length);assert.equal(report.diagnosticCoverage.coveredCount,expectedTopics);assert.equal(report.diagnosticCoverage.totalCount,expectedTopics);
  assert.ok(report.items.every(i=>i.explanation&&(language==='zh'?/[\u3400-\u9fff]/.test(i.explanation):!/[\u3400-\u9fff]/.test(i.explanation))));
  const focus=report.weakTopics[0];assert.equal(focus.topicId,canonical.get(focusCode).id);await req('/api/v1/agent/practice-rounds/'+launch.roundId+'/settle',{},user.token);
  const practice=await req('/api/v1/agent/free-practice/start',{clientRequestId:randomUUID(),subject,questionLanguage:language,questionCount:5,practiceMode:'single_topic',focusTopicId:focus.topicId},user.token);
  assert.equal(practice.taskType,'free_practice');assert.equal(practice.mode,'practice');assert.match(practice.route,/^\/agent\?/);
  const practiceRoute='/api/v1/csca-special-practice/adaptive/rounds/'+practice.roundId,practiceDetail=await req(practiceRoute,undefined,user.token);assert.equal(practiceDetail.questions.length,5);assert.ok(practiceDetail.questions.every(q=>q.topicId===focus.topicId));
  const diagnosticIds=new Set(detail.questions.map(q=>q.id));assert.ok(practiceDetail.questions.every(q=>!diagnosticIds.has(q.id)),'Focus practice must prefer the five fresh reviewed follow-ups.');
  async function submitPractice(uri,batch){
   const answers={};
   for(const [n,q] of batch.questions.entries()){
    const correct=byId.get(q.id).correctAnswer;
    answers[q.id]=mixedAnswers&&n<3?q.options.filter(o=>o.id!==correct)[n].id:correct;
   }
   await req(uri,{answers,currentQuestion:5,expectedVersion:batch.round.version},user.token,200,'PATCH');
   const submitted=await req(uri+'/submit',{},user.token);
   assert.equal(submitted.summary.correctCount,mixedAnswers?2:5);
   if(mixedAnswers||content.physicsMedium){
    assert.deepEqual(submitted.items.map(q=>q.id),batch.questions.map(q=>q.id));
    assert.doesNotMatch(JSON.stringify([batch,submitted]),/"(?:optionMetadata|distractorIntent|misconceptionTags|misconceptions|distractorReviewSha256)"\s*:/);
    for(const q of submitted.items){
     const original=byId.get(q.id).localizations[language];
     assert.equal(q.questionSource,'special_practice');
     assert.equal(q.selectedAnswer,answers[q.id]);
     assert.equal(q.isCorrect,q.selectedAnswer===original.correctAnswer);
     assert.equal(q.prompt,original.prompt);
     assert.deepEqual(q.options,original.options);
     assert.equal(q.correctAnswer,original.correctAnswer);
     if(content.physicsMedium)assert.equal(q.explanation,original.explanation);
    }
   }
   return submitted;
  }
  const practiceReport=await submitPractice(practiceRoute,practiceDetail);
  assert.equal(await prisma.practiceQuestionUsage.count({where:{userId:user.userId}}),5);
  const nextInput={clientRequestId:randomUUID(),subject,questionLanguage:language,questionCount:5,practiceMode:'single_topic',focusTopicId:focus.topicId};
  await req('/api/v1/agent/free-practice/'+practice.artifactId+'/continue',nextInput,user.token,409);
  await req('/api/v1/agent/practice-rounds/'+practice.roundId+'/settle',{},user.token);
  const next=await req('/api/v1/agent/free-practice/'+practice.artifactId+'/continue',nextInput,user.token);
  assert.equal(next.batchIndex,2);assert.equal(next.journeyId,practice.journeyId);assert.notEqual(next.artifactId,practice.artifactId);assert.equal(next.mode,'practice');
  const nextRoute='/api/v1/csca-special-practice/adaptive/rounds/'+next.roundId,nextDetail=await req(nextRoute,undefined,user.token);assert.equal(nextDetail.questions.length,5);assert.ok(nextDetail.questions.every(q=>q.topicId===focus.topicId));
  const priorIds=new Set([...diagnosticIds,...practiceDetail.questions.map(q=>q.id)]);assert.ok(nextDetail.questions.every(q=>!priorIds.has(q.id)),'Continuation must use five further fresh questions.');
  assert.equal(new Set([...practiceDetail.questions,...nextDetail.questions].map(q=>q.id)).size,10);
  if(retestTopic){const changed=[...practiceDetail.questions,...nextDetail.questions].find(q=>q.id===evidence.revision.changedQuestionId);assert.ok(changed,'The corrected question must be exercised.');assert.equal(changed.prompt,language==='en'?byId.get(changed.id).localizations.en.prompt:byId.get(changed.id).prompt);}
  const repeated=await req('/api/v1/agent/free-practice/'+practice.artifactId+'/continue',nextInput,user.token);assert.equal(repeated.roundId,next.roundId);
  const successor=await req('/api/v1/agent/free-practice/'+practice.artifactId+'/continue',{...nextInput,clientRequestId:randomUUID()},user.token);assert.equal(successor.roundId,next.roundId,'Double click must not create another successor.');
  const nextReport=await submitPractice(nextRoute,nextDetail);
  await req('/api/v1/agent/practice-rounds/'+next.roundId+'/settle',{},user.token);assert.equal(await prisma.practiceQuestionUsage.count({where:{userId:user.userId}}),10);
  for(const q of [...practiceDetail.questions,...nextDetail.questions])assert.ok(q.prompt&&q.options.length===4&&(language==='zh'?/[\u3400-\u9fff]/.test(q.prompt):!/[\u3400-\u9fff]/.test(q.prompt)));
  if(mixedAnswers){
   const compact=report=>report.items.map(({id,selectedAnswer,isCorrect})=>({id,selectedAnswer,isCorrect}));
   const entry={topicCode:focusCode,language,diagnostic:compact(report),first:compact(practiceReport),second:compact(nextReport)};
   if(defaultBatch){
    // The student UI keeps the batch size at five with no explicit difficulty filter.
    const third=await req('/api/v1/agent/free-practice/'+next.artifactId+'/continue',
      {...nextInput,clientRequestId:randomUUID()},user.token);
    assert.equal(third.batchIndex,3);
    assert.equal(third.journeyId,practice.journeyId);
    const uri='/api/v1/csca-special-practice/adaptive/rounds/'+third.roundId;
    const detail=await req(uri,undefined,user.token);
    assert.equal(detail.questions.length,5);
    assert.ok(detail.questions.every(q=>q.topicCode===focusCode));
    const seen=new Set([...priorIds,...nextDetail.questions.map(q=>q.id)]);
    const ids=detail.questions.map(q=>q.id);
    assert.equal(new Set(ids).size,5);
    entry.freshIds=ids.filter(id=>!seen.has(id));
    entry.reusedIds=ids.filter(id=>seen.has(id));
    const addedKeys=threeSets?content[focusSubject+'ThreeSets'].keys:content.physicsMedium.keys;
    entry.newKeys=entry.freshIds.map(id=>keysById.get(id)).filter(k=>addedKeys.includes(k));
    entry.third=compact(await submitPractice(uri,detail));
    await req('/api/v1/agent/practice-rounds/'+third.roundId+'/settle',{},user.token);
    // Quota counts first exposures in ordinary practice. Earlier diagnostic exposures stay free.
    const distinct=new Set([...entry.first,...entry.second,...entry.third].map(q=>q.id).filter(id=>!diagnosticIds.has(id)));
    const usage=await prisma.practiceQuestionUsage.findMany({where:{userId:user.userId},select:{questionId:true}});
    assert.deepEqual(new Set(usage.map(q=>q.questionId)),distinct);
    entry.recordedNewPracticeCount=usage.length;
    if(threeSets){
      assert.equal(entry.freshIds.length,5);
      assert.equal(entry.reusedIds.length,0);
      assert.equal(usage.length,15);
    }
    console.log('PASS',focusCode,language,'fresh',entry.freshIds.length,'reused',entry.reusedIds.length,'added items',entry.newKeys.length);
   }
   evidence.cases.push(entry);
   return;
  }
  const extra={};
  if(chemistrySets||(threeSets&&subject==='physics')){
    const endpoint='/api/v1/agent/free-practice/'+next.artifactId+'/continue';
    const thirdInput={...nextInput,clientRequestId:randomUUID()};
    const third=await req(endpoint,thirdInput,user.token);
    assert.equal(third.batchIndex,3);
    assert.equal(third.journeyId,practice.journeyId);
    assert.notEqual(third.artifactId,next.artifactId);
    assert.equal((await req(endpoint,thirdInput,user.token)).roundId,third.roundId);
    assert.equal((await req(endpoint,{...thirdInput,clientRequestId:randomUUID()},user.token)).roundId,third.roundId);
    const uri='/api/v1/csca-special-practice/adaptive/rounds/'+third.roundId;
    const last=await req(uri,undefined,user.token);
    assert.equal(last.questions.length,5);
    assert.ok(last.questions.every(q=>q.topicCode===focusCode&&q.topicId===focus.topicId&&q.options.length===4));
    const all=[...detail.questions,...practiceDetail.questions,...nextDetail.questions,...last.questions];
    assert.equal(new Set(all.map(q=>q.id)).size,35,focusCode+' repeated ID');
    assert.equal(new Set(all.map(q=>q.prompt.normalize('NFKC').replace(/\s/g,''))).size,35,focusCode+' repeated prompt');
    extra.thirdBatchIds=last.questions.map(q=>q.id);
    extra.thirdRoundId=third.roundId;
    extra.thirdSummary=(await submitPractice(uri,last)).summary;
    await req('/api/v1/agent/practice-rounds/'+third.roundId+'/settle',{},user.token);
    const usage=await prisma.practiceQuestionUsage.findMany({where:{userId:user.userId},select:{questionId:true}});
    assert.equal(usage.length,15);
    assert.deepEqual(new Set(usage.map(q=>q.questionId)),new Set(all.slice(20).map(q=>q.id)));
  }
  for(const width of [1440,393]){
   const {email,password,userId}=await register('browser-'+focusCode+'-'+language+'-'+width);
   await prisma.user.update({where:{id:userId},data:{emailVerifiedAt:new Date()}});
   fs.writeFileSync(root+(retestTopic?'/retest-browser-':'/browser-')+focusCode+'-'+language+'-'+width+'.private.json',
    JSON.stringify({email,password,userId,subject,language,width,focusCode,httpRunId:runId,fixtureRunId:runId}));
  }
  const topicQuestionIds=bindings.bindings.filter(b=>b.canonicalExamTopicCode===focusCode).map(b=>{const topic=topics.find(t=>t.slug===b.topicSlug);return topic.questions.find(q=>q.orderNumber===b.orderNumber).id;});assert.ok(topicQuestionIds.filter(id=>!diagnosticIds.has(id)).length>=10);
  const other=await register('other-'+subject+'-'+language+'-'+focusCode);await req(route,undefined,other.token,404);
  evidence.cases.push({subject,language,topicCode:focusCode,userId:user.userId,diagnosticRoundId:launch.roundId,practiceRoundId:practice.roundId,nextRoundId:next.roundId,diagnosticIds:[...diagnosticIds],firstBatchIds:practiceDetail.questions.map(q=>q.id),secondBatchIds:nextDetail.questions.map(q=>q.id),freshAfterDiagnostic:topicQuestionIds.filter(id=>!diagnosticIds.has(id)).length,coverage:report.diagnosticCoverage,summary:report.summary,practiceSummary:practiceReport.summary,nextSummary:nextReport.summary,practiceRoute:practice.route,nextRoute:next.route,formalContentApproved:false,...extra});

  pass(focusCode+' '+language+': twenty-question diagnostic, focused Agent, '+(extra.thirdBatchIds?'three':'two')+' fresh five-question batches and idempotent continuation');
 }
 for(let i=0;i<cases.length;i+=2)await Promise.all(cases.slice(i,i+2).map(runCase));
 const focusedCount=chemistryBatch?17:threeSets?18:5;
 assert.equal(evidence.cases.length,defaultBatch?focusedCount*2:retestTopic?2:70);assert.equal(new Set(evidence.cases.map(c=>c.topicCode)).size,defaultBatch?focusedCount:retestTopic?1:35);
 if(mixedAnswers){
  assert.equal(await prisma.verifiedQuestionGenerationTask.count(),0);
  evidence.state='pass';
  if(defaultBatch){
   fs.writeFileSync(root+'/'+focusSubject+'-default-batch.json',JSON.stringify(evidence,null,2),{flag:'wx'});
   return;
  }
  console.log(JSON.stringify(evidence));return;
 }
 fs.writeFileSync(root+'/fixture-answers.private.json',JSON.stringify(allQuestions.map(q=>({id:q.id,correctAnswer:q.correctAnswer}))));
 assert.equal(await prisma.verifiedQuestionGenerationTask.count(),0);assert.equal(await prisma.cscaQuestion.count({where:{sourceType:'verified_math_engine'}}),0);
 evidence.state='pass';evidence.math143GenerationTasks=0;evidence.candidateCount=expectedCount;save();
}
main().catch(e=>{evidence.state='failed';evidence.error=e.stack??String(e);if(!mixedAnswers)save();console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
