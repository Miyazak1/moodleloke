'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');const{randomUUID}=require('node:crypto');
const{PrismaClient,Prisma}=require('../backend/node_modules/@prisma/client');
const url=new URL(process.env.DATABASE_URL);assert.equal(url.hostname,'db');assert.equal(url.pathname,'/moodlelike_feedback_acceptance');assert.equal(process.env.STUDENT_FEEDBACK_LOCAL_ACCEPTANCE,'1');
const prisma=new PrismaClient(),evidence={state:'running',runId:randomUUID(),steps:[],externalProvidersDisabled:true};const output='/tmp/student-feedback-http.json';
const pass=name=>{evidence.steps.push(name);fs.writeFileSync(output,JSON.stringify(evidence,null,2));console.log('PASS '+name)};
async function req(path,token,body,method=body===undefined?'GET':'POST'){
 const response=await fetch('http://127.0.0.1:3000'+path,{method,headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)});const value=await response.json();return{status:response.status,value,code:value.errorCode??value.code};
}
async function account(name,admin=false){const auth=await req('/api/v1/auth/register',null,{email:`feedback-${name}-${evidence.runId}@example.test`,password:'Local-feedback-123!'});assert.equal(auth.status,201,JSON.stringify(auth));const id=Number(auth.value.user.id);await prisma.user.update({where:{id},data:{emailVerifiedAt:new Date(),...(admin?{role:'admin'}:{})}});if(!admin)return{id,token:auth.value.tokens.accessToken};const login=await req('/api/v1/auth/login',null,{email:auth.value.user.email,password:'Local-feedback-123!'});assert.equal(login.status,201);return{id,token:login.value.tokens.accessToken};}
async function main(){
 const a=await account('a'),b=await account('b'),admin=await account('admin',true);evidence.userId=a.id;evidence.otherUserId=b.id;evidence.adminId=admin.id;
 const mine='/api/v1/me/student-feedback',manage='/api/v1/admin/student-feedback';
 assert.equal((await req(mine,null)).status,401);assert.equal((await req(mine,null,{})).status,401);assert.equal((await req(manage,a.token)).status,403);
 const general={clientRequestId:randomUUID(),category:'operation',description:'The navigation failed on my phone.',uiLocale:'en'};
 const race=await Promise.all([req(mine,a.token,general),req(mine,a.token,general),req(mine,a.token,general)]);race.forEach(r=>assert.equal(r.status,201,JSON.stringify(r)));assert.equal(new Set(race.map(r=>r.value.id)).size,1);const first=race[0].value;
 const count=await prisma.$queryRaw`SELECT COUNT(*) AS count FROM student_feedback WHERE user_id=${a.id}`;assert.equal(Number(count[0].count),1);
 assert.equal((await req(mine,a.token,{...general,description:'Different content under the same request key.'})).code,'FEEDBACK_REQUEST_CONFLICT');
 for(const change of [{userId:b.id},{description:'tiny'},{description:'a'.repeat(2001)},{status:'resolved'},{category:'not-a-category'}])assert.equal((await req(mine,a.token,{...general,clientRequestId:randomUUID(),...change})).status,400);
 assert.equal((await req(`${mine}/${first.id}`,b.token)).status,404);assert.equal((await req(mine+'?cursor='+first.id,b.token)).status,404);assert.equal((await req(mine+'?userId='+a.id,b.token)).status,400);
 assert.equal((await req(`${manage}/${first.id}`,a.token,{expectedVersion:1,status:'resolved',response:'Forged admin.'},'PATCH')).status,403);
 assert.equal('userId' in first,false);assert.equal('requestHash'in first,false);assert.equal('handledBy'in first,false);
 pass('authenticated submission, concurrent idempotency, strict input, cross-user isolation and admin access control');

 const topic=await prisma.cscaExamTopic.upsert({where:{code:'M-FUNC-001'},create:{code:'M-FUNC-001',subject:'math',title:'函数的概念与性质',module:'函数',syllabusVersion:'2025',status:'published'},update:{}});
 const options=['A','B','C','D'].map((id,i)=>({id,text:String(i+1)}));
 const q=await prisma.cscaQuestion.create({data:{subject:'math',topicId:topic.id,sourceType:'manual',questionType:'single-choice',designedDifficulty:'基础',prompt:'[本地反馈验收] 求 1+1。',options,correctAnswer:'B',explanation:'1+1=2。',knowledgeTags:['函数'],syllabusVersion:topic.syllabusVersion,status:'approved',generationMetadata:{versionGovernance:{status:'manual_published'},localizations:{en:{prompt:'[Local feedback] Find 1 + 1.',options,explanation:'1 + 1 = 2.'}}}}});
 async function roundFor(user){return prisma.cscaAdaptiveRound.create({data:{session:{create:{userId:user.id,subject:'math',mode:'practice',questionLanguage:'en'}},roundIndex:1,plannerSnapshot:{strategy:'adaptive_balanced'},items:{create:{questionSource:'csca_question',questionId:q.id,topicId:topic.id,position:1}}}})}
 const ra=await roundFor(a),rb=await roundFor(b);const detailA=(await req(`/api/v1/csca-special-practice/adaptive/rounds/${ra.id}`,a.token)).value,detailB=(await req(`/api/v1/csca-special-practice/adaptive/rounds/${rb.id}`,b.token)).value;
 const reference=detailA.questions[0].feedbackReference,referenceB=detailB.questions[0].feedbackReference;assert.ok(reference&&referenceB);
 const capsule=JSON.parse(Buffer.from(reference.split('.')[0],'base64url').toString());assert.equal(capsule.questionVersion,1);assert.equal(capsule.questionLanguage,'en');assert.equal('correctAnswer'in capsule,false);assert.equal('answers'in capsule,false);assert.equal('email'in capsule,false);
 const linked={clientRequestId:randomUUID(),reference,category:'answer',description:'<img src=x onerror=alert(1)> Please recheck the explanation.',uiLocale:'vi'};
 assert.equal((await req(mine,b.token,linked)).code,'FEEDBACK_REFERENCE_INVALID');assert.equal((await req(mine,a.token,{...linked,reference:reference+'.tampered'})).code,'FEEDBACK_REFERENCE_INVALID');
 await prisma.cscaQuestion.update({where:{id:q.id},data:{version:{increment:1},prompt:'[Edited version] 求 2+2。'}});
 const submitted=await req(mine,a.token,linked);assert.equal(submitted.status,201,JSON.stringify(submitted));const questionFeedback=submitted.value;
 assert.equal(questionFeedback.questionVersion,1);assert.equal(questionFeedback.questionId,q.id);assert.equal(questionFeedback.uiLocale,'vi');assert.equal(questionFeedback.questionLanguage,'en');assert.equal(questionFeedback.context.snapshot.excerpt,'[Local feedback] Find 1 + 1.');
 const unchanged=await prisma.cscaAdaptiveRound.findUnique({where:{id:ra.id}});assert.deepEqual(unchanged.answers,{});assert.equal(unchanged.correctCount,0);
 const bFeedback=(await req(mine,b.token,{...linked,clientRequestId:randomUUID(),reference:referenceB,description:'Please check the same old question version.',uiLocale:'en'})).value;
 pass('server-signed question ownership, immutable displayed version and language snapshot; feedback does not change answers or score');

 await req(`/api/v1/csca-special-practice/adaptive/rounds/${ra.id}`,a.token,{answers:{[q.id]:'B'},expectedVersion:1},'PATCH').then(r=>assert.equal(r.status,200));
 const submit=await req(`/api/v1/csca-special-practice/adaptive/rounds/${ra.id}/submit`,a.token,{});assert.equal(submit.status,201,JSON.stringify(submit));
 const report=submit.value;assert.ok(report.feedbackReference);
 const mixed=(await req(`/api/v1/csca-special-practice/adaptive/rounds/${ra.id}/report?language=zh`,a.token)).value;
 const mixedReference=JSON.parse(Buffer.from(mixed.items[0].feedbackReference.split('.')[0],'base64url').toString());
 assert.equal(mixedReference.questionLanguage,'zh');assert.equal(mixedReference.explanationLanguage,'zh');
 const {createHash}=require('node:crypto');const visible=mixed.items[0];
 assert.equal(mixedReference.snapshot.contentHash,createHash('sha256').update(JSON.stringify([visible.prompt,visible.options,visible.figure??null,visible.explanation??null])).digest('hex'));
 const reportFeedback=await req(mine,a.token,{clientRequestId:randomUUID(),reference:report.feedbackReference,category:'operation',description:'Please check the numbers in this report.',uiLocale:'en'});assert.equal(reportFeedback.status,201);assert.equal(reportFeedback.value.targetKind,'report');assert.equal(reportFeedback.value.context.snapshot.total,1);
 pass('report feedback binds the actual submitted round and report snapshot without collecting learner answers');

 const update={expectedVersion:1,status:'in_progress',response:'We are checking this question version.'};
 const progress=await req(`${manage}/${questionFeedback.id}`,admin.token,update,'PATCH');assert.equal(progress.status,200,JSON.stringify(progress));assert.equal(progress.value.version,2);
 const own=await req(`${mine}/${questionFeedback.id}`,a.token);assert.equal(own.value.status,'in_progress');assert.equal(own.value.response,update.response);assert.equal('handledBy'in own.value,false);
 const competing=await Promise.all([req(`${manage}/${questionFeedback.id}`,admin.token,{expectedVersion:2,status:'resolved',response:'The issue has been checked.'},'PATCH'),req(`${manage}/${questionFeedback.id}`,admin.token,{expectedVersion:2,status:'cannot_reproduce',response:'Please add reproduction steps.'},'PATCH')]);assert.deepEqual(competing.map(r=>r.status).sort(),[200,409]);
 assert.equal(competing.find(r=>r.status===409).code,'FEEDBACK_VERSION_CONFLICT');
 assert.equal(await prisma.adminAuditLog.count({where:{resourceType:'student_feedback',resourceId:questionFeedback.id,action:'student_feedback.update'}}),2);
 const duplicate=await req(`${manage}/${bFeedback.id}`,admin.token,{expectedVersion:1,status:'duplicate',response:'The same version is already being investigated.',duplicateOfId:questionFeedback.id},'PATCH');assert.equal(duplicate.status,200,JSON.stringify(duplicate));
 const bView=(await req(`${mine}/${bFeedback.id}`,b.token)).value;assert.equal(bView.status,'duplicate');assert.equal('duplicateOfId'in bView,false);assert.equal('userId'in bView,false);assert.equal((await req(`${mine}/${questionFeedback.id}`,b.token)).status,404);
 const rootNow=(await req(`${manage}/${questionFeedback.id}`,admin.token)).value;
 assert.equal((await req(`${manage}/${questionFeedback.id}`,admin.token,{expectedVersion:rootNow.version,status:'duplicate',response:'Try circular merge.',duplicateOfId:bFeedback.id},'PATCH')).code,'FEEDBACK_DUPLICATE_INVALID');
 assert.equal((await req(`${manage}/${first.id}`,admin.token,{expectedVersion:1,status:'duplicate',response:'Wrong target kind.',duplicateOfId:questionFeedback.id},'PATCH')).code,'FEEDBACK_DUPLICATE_INVALID');
 pass('admin optimistic updates, student-visible responses, atomic audit and safe deduplication without leaking another student’s feedback');

 // Deliberately fail only this task's audit inserts to prove status/audit atomicity.
 await prisma.$executeRawUnsafe(`CREATE FUNCTION feedback_acceptance_fail_audit() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF NEW.module='student_feedback' THEN RAISE EXCEPTION 'local acceptance audit failure'; END IF; RETURN NEW; END $$`);
 await prisma.$executeRawUnsafe(`CREATE TRIGGER feedback_acceptance_fail_audit BEFORE INSERT ON admin_audit_logs FOR EACH ROW EXECUTE FUNCTION feedback_acceptance_fail_audit()`);
 try{const failed=await req(`${manage}/${first.id}`,admin.token,{expectedVersion:1,status:'resolved',response:'This update must roll back.'},'PATCH');assert.equal(failed.status,500);const after=(await req(`${mine}/${first.id}`,a.token)).value;assert.equal(after.status,'submitted');assert.equal(after.version,1);}finally{await prisma.$executeRawUnsafe('DROP TRIGGER feedback_acceptance_fail_audit ON admin_audit_logs');await prisma.$executeRawUnsafe('DROP FUNCTION feedback_acceptance_fail_audit()');}
 pass('a failed audit transaction rolls back the feedback state and never acknowledges a false success');

 for(let i=0;i<23;i++)await prisma.$executeRaw(Prisma.sql`INSERT INTO student_feedback(id,user_id,client_request_id,request_hash,target_kind,context,ui_locale,category,description) VALUES(${randomUUID()},${a.id},${randomUUID()},${'0'.repeat(64)},'general','{}'::jsonb,'en','other',${'Local pagination fixture '+i})`);
 const page1=(await req(mine,a.token)).value;assert.equal(page1.items.length,20);assert.ok(page1.nextCursor);
 const page2=(await req(mine+'?cursor='+page1.nextCursor,a.token)).value;assert.ok(page2.items.length);const all=[...page1.items,...page2.items];assert.equal(new Set(all.map(x=>x.id)).size,all.length);assert.ok(!all.some(x=>x.id===bFeedback.id));
 assert.equal((await req(mine,a.token,{...general,clientRequestId:randomUUID()})).code,'FEEDBACK_RATE_LIMITED');assert.equal((await req(mine,a.token,general)).value.id,first.id);
 pass('stable owner-scoped pagination and bounded submission rate preserve successful idempotent retries');
 evidence.state='pass';fs.writeFileSync(output,JSON.stringify(evidence,null,2));
}
main().catch(error=>{evidence.state='failed';evidence.error=error.stack||String(error);fs.writeFileSync(output,JSON.stringify(evidence,null,2));console.error(error);process.exitCode=1}).finally(()=>prisma.$disconnect());
