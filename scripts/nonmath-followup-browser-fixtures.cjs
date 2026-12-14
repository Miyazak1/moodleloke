'use strict';
// Dedicated local acceptance accounts only; does not import or alter questions.
const fs=require('node:fs'),assert=require('node:assert/strict'),{randomUUID,createHash}=require('node:crypto');
const {PrismaClient}=require('/app/backend/node_modules/@prisma/client');
const u=new URL(process.env.DATABASE_URL);assert.equal(u.hostname,'db');assert.equal(u.pathname,'/moodlelike_nonmath_followup_acceptance');assert.equal(process.env.NONMATH_DIAGNOSTIC_LOCAL_ACCEPTANCE,'1');
const p=new PrismaClient(),root='/evidence';
async function main(){
 const retest=process.argv.includes('--retest=true'),metaFile=root+(retest?'/browser-fixtures-retest-meta.json':'/browser-fixtures-meta.json'),resultFile=root+(retest?'/followup-topic-retest-browser.json':'/followup-matrix-browser.json');
 const http=JSON.parse(fs.readFileSync(root+(retest?'/followup-topic-retest-http.json':'/followup-matrix-http.json'),'utf8'));assert.equal(http.state,'pass');assert.equal(http.cases.length,retest?2:70);
 const pendingOnly=process.argv.includes('--pending-only=true'),priorMeta=pendingOnly?JSON.parse(fs.readFileSync(metaFile)):null;
 const prior=pendingOnly?JSON.parse(fs.readFileSync(resultFile)):null;
 if(prior){assert.equal(prior.binding.httpRunId,http.runId);assert.equal(prior.binding.fixtureRunId,priorMeta.runId);assert.equal(prior.binding.contentSha256,http.contentSha256);assert.equal(prior.binding.frontendSha256,createHash('sha256').update(fs.readFileSync(root+'/frontend-dist/index.html')).digest('hex'));assert.equal(prior.binding.backendImage,fs.readFileSync(root+'/backend-image-id.txt','utf8').trim());}
 const passKeys=new Set(prior?.cases.map(c=>c.key)??[]),provisioningId=randomUUID(),runId=priorMeta?.runId??provisioningId,history=root+'/browser-fixtures-history/'+provisioningId;fs.mkdirSync(history,{recursive:true});
 const files=[];let provisioned=0;
 for(const c of http.cases)for(const width of [1440,393]){
  const file=(retest?'retest-browser-':'browser-')+c.topicCode+'-'+c.language+'-'+width+'.private.json';files.push(file);if(passKeys.has(c.topicCode+'-'+c.language+'-'+width))continue;if(fs.existsSync(root+'/'+file))fs.copyFileSync(root+'/'+file,history+'/'+file);
  const email='nonmath-browser-'+randomUUID()+'@example.test',password='Local-nonmath-review-123!';
  const r=await fetch('http://127.0.0.1:3000/api/v1/auth/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email,password})});assert.equal(r.status,201);const user=await r.json();await p.user.update({where:{id:Number(user.user.id)},data:{emailVerifiedAt:new Date()}});
  fs.writeFileSync(root+'/'+file,JSON.stringify({email,password,userId:Number(user.user.id),subject:c.subject,language:c.language,width,focusCode:c.topicCode,httpRunId:http.runId,fixtureRunId:runId,accountProvisioningId:provisioningId}));provisioned++;
 }
 assert.equal(files.length,retest?4:140);fs.writeFileSync(metaFile,JSON.stringify({scope:'isolated_engineering_accounts_not_student_accounts',runId,httpRunId:http.runId,files,provisioningHistory:[...(priorMeta?.provisioningHistory??[]),{provisioningId,provisioned,retainedPassed:passKeys.size}]},null,2));console.log('PASS provisioned '+provisioned+' fresh local browser accounts; retained '+passKeys.size+' passed cases; content unchanged.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>p.$disconnect());
