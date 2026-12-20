'use strict';
// Dedicated local acceptance accounts only; does not import or alter questions.
const fs=require('node:fs'),assert=require('node:assert/strict'),{randomUUID,createHash}=require('node:crypto');
const {PrismaClient}=require('/app/backend/node_modules/@prisma/client');
const u=new URL(process.env.DATABASE_URL);assert.equal(u.hostname,'db');assert.equal(u.pathname,'/moodlelike_nonmath_followup_acceptance');assert.equal(process.env.NONMATH_DIAGNOSTIC_LOCAL_ACCEPTANCE,'1');
const p=new PrismaClient(),root='/evidence';
async function provision(){
  const email='nonmath-browser-'+randomUUID()+'@example.test',password='Local-nonmath-review-123!';
  const r=await fetch('http://127.0.0.1:3000/api/v1/auth/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email,password})});assert.equal(r.status,201);const user=await r.json();await p.user.update({where:{id:Number(user.user.id)},data:{emailVerifiedAt:new Date()}});
  return {email,password,userId:Number(user.user.id)};
}
async function main(){
 const retest=process.argv.includes('--retest=true'),metaFile=root+(retest?'/browser-fixtures-retest-meta.json':'/browser-fixtures-meta.json'),resultFile=root+(retest?'/followup-topic-retest-browser.json':'/followup-matrix-browser.json');
 const http=JSON.parse(fs.readFileSync(root+(retest?'/followup-topic-retest-http.json':'/followup-matrix-http.json'),'utf8'));const threeSets=process.argv.includes('--refresh-three-sets=true');
 if(threeSets||process.argv.includes('--refresh-medium=true')){
   assert.ok(!retest&&['running','pass'].includes(http.state));
   const pack=JSON.parse(fs.readFileSync(root+'/content-v3/reviewed-pack.json'));
   const size=require('./nonmath-acceptance-size.cjs').acceptanceSize(pack);
   if(threeSets)assert.ok(size===492||size===577);
   else assert.equal(size,411);
   const meta=JSON.parse(fs.readFileSync(metaFile));
   assert.equal(meta.httpRunId,http.runId);
   const prior=JSON.parse(fs.readFileSync(root+'/followup-sample-browser.json'));
   assert.equal(prior.binding.fixtureRunId,meta.runId);
   assert.equal(prior.binding.contentSha256,http.contentSha256);
   const newRun=process.argv.includes('--new-run=true');
   if(newRun)assert.equal(http.state,'pass');
   else assert.equal(prior.state,'failed');
   const selected=threeSets?prior.binding.sampleTopics:pack.physicsMedium.topicCodes;
   if(threeSets){
     const field=size===577?'chemistryThreeSets':'physicsThreeSets';
     assert.equal(prior.binding[field],true);
     assert.ok(selected.length>0&&selected.every(code=>pack[field].topicCodes.includes(code)));
   }
   assert.deepEqual(prior.binding.sampleTopics,[...selected].sort());
   const passed=new Set(newRun?[]:prior.cases.map(c=>c.key));
   const pending=[];
   for(const c of http.cases.filter(c=>selected.includes(c.topicCode))){
     for(const width of [1440,393]){
       const key=c.topicCode+'-'+c.language+'-'+width;
       if(passed.has(key))continue;
       const file='browser-'+key+'.private.json';
       const entry=JSON.parse(fs.readFileSync(root+'/'+file));
       assert.equal(entry.fixtureRunId,meta.runId);
       const user=await p.user.findUniqueOrThrow({where:{id:entry.userId}});
       assert.equal(user.email,entry.email.toLowerCase());
       if(newRun||await p.cscaQuestionExposure.count({where:{userId:user.id}}))pending.push({file,entry});
     }
   }
   const id=randomUUID(),dir=root+'/browser-fixtures-history/'+id;
   fs.mkdirSync(dir,{recursive:true});
   if(newRun){
     assert.equal(pending.length,selected.length*4);
     fs.copyFileSync(metaFile,dir+'/browser-fixtures-meta.json');
     meta.runId=id;
     meta.files=pending.map(p=>p.file);
   }
   for(const {file,entry} of pending){
     fs.copyFileSync(root+'/'+file,dir+'/'+file);
     const fresh=await provision();
     fs.writeFileSync(root+'/'+file,JSON.stringify({...entry,...fresh,fixtureRunId:meta.runId,accountProvisioningId:id}));
   }
   meta.provisioningHistory.push({provisioningId:id,provisioned:pending.length,retainedPassed:passed.size});
   fs.writeFileSync(metaFile,JSON.stringify(meta,null,2));
   console.log('PASS refreshed '+pending.length+' previously started sample accounts');
   return;
 }
 assert.equal(http.state,'pass');assert.equal(http.cases.length,retest?2:70);
 const pendingOnly=process.argv.includes('--pending-only=true'),priorMeta=pendingOnly?JSON.parse(fs.readFileSync(metaFile)):null;
 const prior=pendingOnly?JSON.parse(fs.readFileSync(resultFile)):null;
 if(prior){assert.equal(prior.binding.httpRunId,http.runId);assert.equal(prior.binding.fixtureRunId,priorMeta.runId);assert.equal(prior.binding.contentSha256,http.contentSha256);assert.equal(prior.binding.frontendSha256,createHash('sha256').update(fs.readFileSync(root+'/frontend-dist/index.html')).digest('hex'));assert.equal(prior.binding.backendImage,fs.readFileSync(root+'/backend-image-id.txt','utf8').trim());}
 const passKeys=new Set(prior?.cases.map(c=>c.key)??[]),provisioningId=randomUUID(),runId=priorMeta?.runId??provisioningId,history=root+'/browser-fixtures-history/'+provisioningId;fs.mkdirSync(history,{recursive:true});
 const files=[];let provisioned=0;
 for(const c of http.cases)for(const width of [1440,393]){
  const file=(retest?'retest-browser-':'browser-')+c.topicCode+'-'+c.language+'-'+width+'.private.json';files.push(file);if(passKeys.has(c.topicCode+'-'+c.language+'-'+width))continue;if(fs.existsSync(root+'/'+file))fs.copyFileSync(root+'/'+file,history+'/'+file);
  const {email,password,userId}=await provision();
  fs.writeFileSync(root+'/'+file,JSON.stringify({email,password,userId,subject:c.subject,language:c.language,width,focusCode:c.topicCode,httpRunId:http.runId,fixtureRunId:runId,accountProvisioningId:provisioningId}));provisioned++;
 }
 assert.equal(files.length,retest?4:140);fs.writeFileSync(metaFile,JSON.stringify({scope:'isolated_engineering_accounts_not_student_accounts',runId,httpRunId:http.runId,files,provisioningHistory:[...(priorMeta?.provisioningHistory??[]),{provisioningId,provisioned,retainedPassed:passKeys.size}]},null,2));console.log('PASS provisioned '+provisioned+' fresh local browser accounts; retained '+passKeys.size+' passed cases; content unchanged.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>p.$disconnect());
