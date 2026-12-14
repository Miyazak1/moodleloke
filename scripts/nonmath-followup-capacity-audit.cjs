'use strict';
// Read-only inventory audit for the dedicated engineering acceptance database.
const fs=require('node:fs'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const {PrismaClient}=require('/app/backend/node_modules/@prisma/client');
const url=new URL(process.env.DATABASE_URL);assert.equal(url.hostname,'db');assert.equal(url.pathname,'/moodlelike_nonmath_diagnostic_acceptance');assert.equal(process.env.NONMATH_DIAGNOSTIC_LOCAL_ACCEPTANCE,'1');
const prisma=new PrismaClient(),root='/evidence';
async function main(){
 const http=JSON.parse(fs.readFileSync(root+'/http-acceptance.json','utf8'));assert.equal(http.state,'pass');
 const rows=[];
 for(const subject of ['physics','chemistry']){
  const test=http.cases.find(c=>c.subject===subject&&c.language==='en');assert.ok(test);
  const used=new Set((await prisma.cscaAdaptiveRoundItem.findMany({where:{roundId:test.diagnosticRoundId},select:{questionId:true}})).map(i=>i.questionId));assert.equal(used.size,20);
  const syllabus=JSON.parse(fs.readFileSync('/app/acceptance-docs/csca-'+subject+'-syllabus-2025.json','utf8'));
  for(const t of syllabus.topics){
   const topic=await prisma.cscaExamTopic.findUniqueOrThrow({where:{code:t.code}});
   const maps=await prisma.cscaTopicMapping.findMany({where:{topicId:topic.id,sourceType:'special_practice_question'},select:{sourceId:true}});
   const questions=await prisma.specialPracticeQuestion.findMany({where:{id:{in:maps.map(m=>m.sourceId)},status:'published',topic:{status:'published'}},select:{id:true,localizations:true}});
   const fixtures=questions.filter(q=>q.localizations?._localAcceptance?.engineeringOnly===true&&q.localizations._localAcceptance.formalContentApproved===false);
   const fresh=fixtures.filter(q=>!used.has(q.id)).length;
   rows.push({subject,code:t.code,title:t.title,diagnosticRoundId:test.diagnosticRoundId,reviewedEngineeringItems:fixtures.length,diagnosticItems:fixtures.filter(q=>used.has(q.id)).length,freshItemsAfterDiagnostic:fresh,fiveFreshTargetedPracticeReady:fresh>=5});
  }
 }
 const evidence={scope:'engineering_candidate_capacity_not_formal_admission',httpRunId:http.runId,contentSha256:createHash('sha256').update(fs.readFileSync(root+'/acceptance-content-v3/draft-import-payload.json')).digest('hex'),rows,readyTopics:rows.filter(r=>r.fiveFreshTargetedPracticeReady).length,totalTopics:rows.length,formalPublicationAllowed:false};
 assert.equal(rows.length,35);assert.equal(evidence.readyTopics,2,'Capacity changed; update the documented scope before accepting the result.');
 fs.writeFileSync(root+'/followup-capacity.json',JSON.stringify(evidence,null,2));console.log(JSON.stringify({readyTopics:evidence.readyTopics,totalTopics:evidence.totalTopics,formalPublicationAllowed:false}));
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
