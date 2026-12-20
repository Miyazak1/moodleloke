'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
require('./build-nonmath-diagnostic-review-pack.cjs');
const {reviewBilingualItem}=require('./nonmath-independent-slots.cjs');
const {questionSignature,arithmetic}=require('./build-nonmath-followup-expansion.cjs');
const {screenWording}=require('./nonmath-review-evidence.cjs');
const {renderPackFields}=require('./nonmath-diagnostic-review-pack-test.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const {isReservedForVerification,isIndependentVerificationQuestion}=require('../backend/src/csca-special-practice/student-question-eligibility');
const data=require('./verification-stock-20261217.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const arg=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3);
const names={math:'数学',physics:'物理',chemistry:'化学'};
const syllabus=Object.keys(names).flatMap(subject=>require('../docs/csca-'+subject+'-syllabus-2025.json').topics.map(t=>({...t,subject})));
const splitByTopic=(rows,code)=>rows.filter(x=>x.topicCode===code).sort((a,b)=>a.key.localeCompare(b.key));
function build(base,partial=false,third=false,priorDraft=false){
 const active = third ? require('./verification-stock-review.cjs')[priorDraft?'priorRows':'rows'] : data;
 const rounds = third ? 3 : 2;
 const prior=read(path.join(base,'reviewed-pack.json'));
 assert.equal(prior.items.length,577);
 assert.equal(prior.chemistryReview.rowsSha256,'8961fe8a7d8548a483f94de9cf7d7b12cb47727bc0af67453a9b79219ddf339d');
 assert.equal(prior.items.filter(q=>q.role==='ordinary_practice_followup').length,525);
 const seen=new Set(prior.items.flatMap(q=>['en','zh'].map(l=>questionSignature(q.localizations[l]))));
 const items=[],issues=[],validator=new QuestionValidatorService();
 for(const topic of syllabus){
   const rows=splitByTopic(active,topic.code);
   if(partial&&rows.length<rounds*3)continue;
   assert.equal(rows.length,3*rounds,topic.code);
   assert.equal(new Set(rows.map(r=>r.skill)).size,3);
   for(const [i,row] of rows.entries()){
     const {key,topicCode,designedDifficulty}=row,subject=topic.subject;
     assert.equal(key,topicCode+'-V'+(i+1));
     try{
       const item=reviewBilingualItem({row,key,topicCode,subject,role:'independent_verification',slot:i+1,designedDifficulty,
         documentId:'unpublished-independent-verification-20261217'+(third?'-r3':''),signature:questionSignature,seen,validator});
       // Keep the source note in the revision fingerprint. Reviewers need the
       // revised solution when the source's original calculation has changed.
       if(third && !row.zh[2].includes(row.note.replace(/[。.]$/,''))){
         assert.ok(require('./verification-stock-review.cjs').changes.has(key),key);
         item.difficultyRationale=row.zh[2];
         item.aiReview.rationale=row.zh[2];
       }
       for(const lang of ['zh','en']){
         const body=item.localizations[lang];
         const result=validator.review({subject,topicId:1,syllabusVersion:'2025',questionType:'single-choice',designedDifficulty,
           ...body,knowledgeTags:[topicCode],optionMetadata:item.optionMetadata});
         if(result.issues.length)issues.push([key,lang,result.issues.map(i=>i.code)]);
         if(row.calculation){
           const {expression,result,unit}=row.calculation;
           assert.ok(Math.abs(arithmetic(expression)-Number(result))<1e-9);
           assert.deepEqual(body.options.filter(o=>o.text===result+unit).map(o=>o.id),[row.answer]);
         }
       }
       const reviewMetadata={publicationScope:'independent_verification',engineeringTestOnly:true,humanReviewCompleted:false,
         formalPublicationAllowed:false,bilingualContentSha256:item.bilingualContentSha256,sourceRevisionId:item.structuredSourceRevision.sourceQuestionRevisionId};
       assert.ok(isReservedForVerification({reviewMetadata}));
       assert.ok(isIndependentVerificationQuestion({...item.body,sourceType:'manual',questionType:'single-choice',reviewMetadata}));
       items.push({...item,reviewMetadata,calculation:row.calculation,round:1+Math.floor(i/3)});
     }catch(err){issues.push([key,err.message.slice(0,500)])}
   }
 }
 if(issues.length)console.log(JSON.stringify(issues));
 assert.equal(issues.length,0);
 if(!partial)assert.equal(items.length,syllabus.length*3*rounds);
 if (third && !partial) require('./verification-stock-review.cjs').audit(items,active);
 assert.equal(new Set(items.map(i=>i.bilingualContentSha256)).size,items.length);
 for(const lang of ['zh','en']){
   const stems=items.map(i=>i.localizations[lang].prompt.normalize('NFKC').replace(/[\s\p{P}]/gu,''));
   assert.equal(new Set(stems).size,items.length);
   assert.equal(renderPackFields({items:items.map(i=>({...i,body:i.localizations[lang]}))}),items.length*6);
 }
 const pack={schemaVersion:'independent-verification-20261217'+(third?'-r3':''),formalPublicationAllowed:false,humanReviewCompleted:false,
   studentPublicationAllowed:false,contentDigest:sha256(items.map(i=>[i.key,i.bilingualContentSha256,i.source.sourceContentSha256])),items};
 return {pack,prior};
}
function review(pack){
 const lines=['# 三科独立验证题中英审阅稿','','仅供本地工程验收与内容审核。'+(pack.schemaVersion.endsWith('-r3')?'三':'两')+'轮各三题，均为按项目考纲独立编写的候选稿。未经独立人工签审，未获正式发布资格。',''];
 for(const t of syllabus){
  lines.push('## '+names[t.subject]+' · '+t.code+' '+t.title,'');
  for(const i of splitByTopic(pack.items,t.code)){
    lines.push('### 第 '+i.round+' 组 · '+i.key+' · '+(i.designedDifficulty==='basic'?'基础':'中等'),'');
    for(const l of ['zh','en']){
      const q=i.localizations[l];
      lines.push(q.prompt,'',...q.options.map(o=>'- '+o.id+'. '+o.text),'','**'+q.correctAnswer+'**　'+q.explanation,'');
    }
    lines.push('错误选项核对','',...i.optionMetadata.map(o=>'- '+o.optionId+'　'+o.distractorIntent),'','内容指纹 `'+i.bilingualContentSha256+'`','');
  }
 }
 return lines.join('\n');
}
if(require.main===module){
 const partial=process.argv.includes('--partial');
 const {pack,prior}=build(arg('base'),partial,process.argv.includes('--third'));
 const screening=screenWording(prior,pack.items,arg('bank'),read(arg('papers')));
 console.log('PASS bilingual checks + validator + rendering',pack.items.length,pack.contentDigest);
 console.log('screening',screening.flags.length,[...new Set(screening.flags.filter(x=>x.id<x.key||!x.id.includes('-V')).map(x=>[x.key,x.lang,x.id.split('/').at(-1),x.choices?'choices':'',Math.round(100*x.stem),Math.round(100*x.exp)].join(' ')))].join('\n'));
 const out=arg('out');
 if(out){
   assert.ok(path.isAbsolute(out)&&!partial);
   assert.deepEqual(screening,{flags:[],bankSize:273,paperQuestions:228},'Check reference coverage and resolve wording flags before export');
   fs.mkdirSync(out);
   if(process.argv.includes('--third')){
     const ledger=require('./verification-stock-review.cjs').audit(pack.items);
     fs.writeFileSync(path.join(out,'review-ledger.json'),JSON.stringify(ledger,null,2),{flag:'wx'});
   }
   for(const [name,s] of [['verification.json',JSON.stringify(pack,null,2)],['screening.json',JSON.stringify(screening,null,2)],['review.md',review(pack)]])
     fs.writeFileSync(path.join(out,name),s,{flag:'wx'});
 }
}
module.exports={build,review,syllabus};
