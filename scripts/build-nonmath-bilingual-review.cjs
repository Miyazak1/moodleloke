'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {protectedTokens}=require('./csca-subject-practice-source-corpus-translation-response-gate.cjs');
const {auditQuestion,matchReviewSlots}=require('./cscapilot-english-content-inventory.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const {replacementProof}=require('./nonmath-reviewed-content-models.cjs');
const {buildSubjectPracticeStructuredSourceQuestionRevision,subjectPracticeStructuredSourceQuestionRevisionValid}=require('../backend/src/ai-questioning/subject-practice-candidate-output-novelty-policy');
const root=path.resolve(__dirname,'..'),read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
function difference(a,b){const remaining=[...b],missing=[];for(const value of a){const i=remaining.indexOf(value);if(i<0)missing.push(value);else remaining.splice(i,1);}return{sourceOnly:missing,targetOnly:remaining};}
function directionalBindings(fields){
 const value=JSON.stringify([fields.prompt,fields.options,fields.explanation]).normalize('NFKC').replace(/[−–]/g,'-');
 return Array.from(value.matchAll(/\b([A-Za-z][A-Za-z0-9_]*)\s*([<>=≤≥])\s*([+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?)/g))
  .filter(m=>value[(m.index??0)-1]!==':'&&(m[1].length<=3||['alpha','theta','Vread1','Vread2'].includes(m[1])))
  .map(m=>m[1]+m[2]+m[3]).sort();
}
function bilingualChecks(en,zh){
 assert.deepEqual(en.options.map(o=>o.id),['A','B','C','D']);assert.deepEqual(zh.options.map(o=>o.id),['A','B','C','D']);assert.equal(en.correctAnswer,zh.correctAnswer);
 assert.ok(/[\u3400-\u9fff]/.test(zh.prompt)&&/[\u3400-\u9fff]/.test(zh.explanation));
 assert.equal(auditQuestion({id:'reviewed',language:'en',fields:{...en,answer:en.correctAnswer}}).structuralEnglishComplete,true);
 const enText=JSON.stringify([en.prompt,en.options,en.explanation]),zhText=JSON.stringify([zh.prompt,zh.options,zh.explanation]);
 const delta=difference(protectedTokens(enText),protectedTokens(zhText));
 const directions=difference(directionalBindings(en),directionalBindings(zh));
 return{answerAndOptionBinding:true,chineseFieldsPresent:true,englishStructure:true,protectedNotationExact:!delta.sourceOnly.length&&!delta.targetOnly.length&& !directions.sourceOnly.length&&!directions.targetOnly.length,protectedNotationDifferences:delta,signedRelationDifferences:directions};
}
function buildReviewedPack(baseFile){
 const base=read(baseFile),review=read(path.join(root,'docs/nonmath-bilingual-content-review-20261214.json')),replacements=read(path.join(root,'docs/nonmath-reviewed-hard-slot-replacements-20261214.json'));
 assert.equal(sha256(base),review.basePackContentSha256);assert.equal(sha256(review),replacements.parentReviewSha256);
 assert.equal(review.items.length,52);assert.equal(replacements.items.length,6);assert.equal(review.formalPublicationAllowed,false);assert.equal(replacements.formalPublicationAllowed,false);
 const validator=new QuestionValidatorService(),items=base.items.map(original=>{
  const record=review.items.find(r=>r.key===original.key);assert.ok(record);assert.equal(record.baseDraftContentSha256,original.draftContentSha256);
  assert.equal(sha256(record.englishFields),record.englishContentSha256);assert.equal(sha256(record.chineseFields),record.chineseContentSha256);
  const replacement=replacements.items.find(r=>r.key===original.key);
  if(replacement){assert.equal(replacement.parentReviewedEnglishSha256,record.englishContentSha256);assert.equal(replacement.parentReviewedChineseSha256,record.chineseContentSha256);assert.equal(sha256(replacement.englishFields),replacement.englishContentSha256);assert.equal(sha256(replacement.chineseFields),replacement.chineseContentSha256);assert.equal(replacement.formalPublicationAllowed,false);}
  const en=structuredClone(replacement?.englishFields??record.englishFields),zh=structuredClone(replacement?.chineseFields??record.chineseFields);
  const designedDifficulty=replacement?.proposedDesignedDifficulty??record.difficultyReview.recommendedDifficulty;
  const proof=replacement?replacementProof(replacement):{...original.verification,kind:record.sourceRevision?'new_scoped_technical_recheck_same_answer':'reused_content_bound_technical_check'};
  assert.equal(proof.answer,en.correctAnswer,original.key+' rechecked answer conflict');
  const candidate={subject:original.subject,topicId:1,syllabusVersion:'2025',questionType:'single-choice',designedDifficulty,...en,knowledgeTags:[original.topicCode],optionMetadata:[]};
  const validation=validator.review(candidate);
  const checks=bilingualChecks(en,zh);
  const holds=validation.issues.filter(i=>i.severity==='error').map(i=>i.code);
  if(!checks.protectedNotationExact)holds.push('bilingual_protected_notation_requires_review');
  const structuredSourceRevision=buildSubjectPracticeStructuredSourceQuestionRevision({sourceSystem:'local_file',documentId:'unpublished-nonmath-reviewed-20261214',questionOrdinal:original.key,subject:original.subject,language:'en',prompt:en.prompt,options:en.options,answer:en.correctAnswer,explanation:en.explanation,localizations:{zh}});
  assert.ok(subjectPracticeStructuredSourceQuestionRevisionValid(structuredSourceRevision));
  return{...original,body:en,localizations:{en,zh},designedDifficulty,draftContentSha256:sha256(en),bilingualContentSha256:sha256({en,zh}),structuredSourceRevision,
   technicalContentReview:record,difficultyReplacement:replacement??null,verification:proof,bilingualChecks:checks,existingValidator:validation,
   semanticIdentity:sha256([en.prompt,en.options,en.correctAnswer]),technicalHolds:holds,
   engineeringTestOnly:true,humanReviewCompleted:false,studentPublicationAllowed:false};
 });
 const subjects=base.subjects.map(s=>{const pool=items.filter(i=>i.subject===s.subject),primary=pool.filter(i=>i.role==='primary_candidate');const rows=pool.filter(i=>!i.technicalHolds.length).map(i=>({id:i.key,topicCodes:[i.topicCode],difficulty:i.designedDifficulty,sourceIdentity:i.semanticIdentity}));const slots=s.strictSlotPreview.map(q=>({...q,questionId:undefined}));const matches=matchReviewSlots(slots,rows,true);return{...s,primaryDifficultyCounts:primary.reduce((a,i)=>(a[i.designedDifficulty]=(a[i.designedDifficulty]??0)+1,a),{}),strictMatchedSlots:matches.filter(q=>q.questionId).length,strictSlotPreview:matches,unfilledStrictSlots:matches.filter(q=>!q.questionId),technicalHolds:pool.filter(i=>i.technicalHolds.length).map(i=>({key:i.key,reasons:i.technicalHolds})),readyForFormalTwentyQuestionDiagnostic:false};});
 return{...base,schemaVersion:'cscapilot-nonmath-bilingual-reviewed-candidates-v1',date:'2026-12-14',scope:'bilingual_technical_review_and_engineering_acceptance_not_formal_admission',reviewSha256:sha256(review),hardReplacementSha256:sha256(replacements),items,subjects,
  reviewSummary:{bilingualPairs:52,originalDifficultyDowngrades:6,newReasoningReplacements:6,formalHumanReviewCompleted:false},studentPublicationAllowed:false,databaseWrites:0,providerCalls:0};
}
function buildFollowupItems(file,sourceBank){
 const input=read(file),bank=read(sourceBank);assert.equal(input.formalPublicationAllowed,false);assert.equal(input.items.length,9);assert.equal(bank.scope,'existing_local_cscalite_readonly_not_current_moodlelike');
 return input.items.map(r=>{
  assert.equal(r.formalPublicationAllowed,false);assert.equal(sha256(r.englishFields),r.englishContentSha256);assert.equal(sha256(r.chineseFields),r.chineseContentSha256);
  const source=r.source.kind==='historical_bank'?bank.questions.find(q=>q.id===r.source.id):read(path.join(root,r.source.file)).questions.find(q=>q.questionNumber===r.source.questionNumber);
  assert.ok(source);assert.equal(sha256(source),r.source.sourceContentSha256);assert.equal(r.source.originalAnswer,r.englishFields.correctAnswer);
  const checks=bilingualChecks(r.englishFields,r.chineseFields);
  const numeric=r.proof.kind==='free_fall_height'?r.proof.speed**2/(2*r.proof.g):null;
  if(numeric!==null)assert.equal(parseFloat(r.englishFields.options.find(o=>o.id===r.englishFields.correctAnswer).text),numeric);
  return{key:r.key,subject:r.subject,topicCode:r.topicCode,role:'ordinary_practice_followup',source:r.source,body:r.englishFields,localizations:{en:r.englishFields,zh:r.chineseFields},designedDifficulty:r.designedDifficulty,
   draftContentSha256:r.englishContentSha256,bilingualContentSha256:sha256({en:r.englishFields,zh:r.chineseFields}),semanticIdentity:sha256(r.englishFields),proof:r.proof,
   bilingualChecks:checks,technicalHolds:checks.protectedNotationExact?[]:['bilingual_protected_notation_requires_review'],humanReviewCompleted:false,studentPublicationAllowed:false,engineeringTestOnly:true};
 });
}
function renderBilingualReview(pack,followup=[]){
 const lines=['# 物理、化学逐题中英审阅清单','','本材料是技术复核与工程验收稿，未获独立人工签署或正式发布资格。设计难度不是学生实测校准。',''];
 for(const subject of ['physics','chemistry']){lines.push('## '+(subject==='physics'?'物理':'化学'),'');for(const i of [...pack.items,...followup].filter(i=>i.subject===subject)){
  if(i.aiReview){
   const a=i.aiReview;
   const parent=i.source.parentCandidateKey;
   const retired=pack.replacements?.find(r=>r.previousKey===parent)??pack.priorReplacements?.find(r=>r.previousKey===parent);
   lines.push('### '+i.key+' · '+i.topicCode+' · '+i.role+' · '+i.designedDifficulty,'',
    retired?'历史参考题 '+parent+'（已退出本版，原记录仅供追溯）':'题源 '+(parent||i.source.key||(i.source.file?i.source.file+' #'+i.source.questionNumber:'bank:'+i.source.id)),
    '','双语内容指纹 '+i.bilingualContentSha256,'');
   if(a.needsDiagnosticUseReview)lines.push('**待核对用途**　历史记录限普通练习。','');
   if(a.needsPaperUseReview)lines.push('**待核对来源**　区分原卷展示、翻译和改编复用。','');
   if(a.humanFocus)lines.push('**人工判断**　'+(pack.reviewFocusOverrides?.[i.key]??a.humanFocus),'');
   if(i.scopeReview)lines.push('**考纲复核**　'+i.scopeReview.anchor+' · '+(i.scopeReview.action==='retain'?'保留原题':'重编自题位 '+i.scopeReview.previousKey)+'　'+i.scopeReview.reason,'');
   for(const [label,q] of [['中文',i.localizations.zh],['English',i.body]]){
    lines.push('**'+label+'**','',q.prompt,'',...q.options.map(o=>'- '+o.id+'. '+o.text),'',
     '**'+q.correctAnswer+'**　'+q.explanation,'');
   }
   if(i.scopeReview?.reason!==a.rationale)lines.push('**AI 复核依据**　'+a.rationale,'');
   if(i.optionMetadata?.length){
    lines.push('**干扰项对应的误解**','',...i.optionMetadata.map(o=>'- '+o.optionId+'　'+o.distractorIntent),'');
   }
   for(const issue of a.issues)lines.push('- '+issue);
   if(a.answerRelocated)lines.push('- 正确选项位置由 '+a.previousPosition+' 调整为 '+i.body.correctAnswer);
   if(a.previousDifficulty!==i.designedDifficulty)lines.push('- 建议难度由 '+a.previousDifficulty+' 调整为 '+i.designedDifficulty);
   lines.push('');
   continue;
  }
  lines.push(`### ${i.key} · ${i.topicCode} · ${i.role} · 建议 ${i.designedDifficulty}`,'',`来源指纹：${i.source.sourceContentSha256}；当前英文指纹：${i.draftContentSha256}`,'');
  if(i.source.kind==='editorial_followup_extension')lines.push('新编普通练习稿：在已绑定题源与大纲主题上扩写，不是原真题译文。',`父候选：${i.source.parentCandidateKey}；父内容指纹：${i.source.parentContentSha256}；技能：${i.skill}。`,i.difficultyRationale,'');
  if(i.difficultyReplacement)lines.push('原稿难度复核：中等；本题为另写的多步推理新稿，未把原稿改回较难。',i.difficultyReplacement.difficultyRationale,'');
  lines.push('中文题干：',i.localizations.zh.prompt,'',...i.localizations.zh.options.map(o=>o.id+'. '+o.text),'','English:',i.body.prompt,'',...i.body.options.map(o=>o.id+'. '+o.text),'',`答案 / Answer: ${i.body.correctAnswer}`,'','中文解析：',i.localizations.zh.explanation,'','English explanation:',i.body.explanation,'');
 }}return lines.join('\n')+'\n';
}
function main(){const arg=n=>process.argv.find(a=>a.startsWith(n+'='))?.slice(n.length+1),pack=buildReviewedPack(arg('--base-pack'));const followup=arg('--followup')?buildFollowupItems(arg('--followup'),arg('--source-bank')):[];const out=arg('--out-dir');if(out){fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'reviewed-pack.json'),JSON.stringify(pack,null,2),{flag:'wx'});fs.writeFileSync(path.join(out,'reviewed-bilingual.md'),renderBilingualReview(pack,followup),{flag:'wx'});if([...pack.items,...followup].every(i=>!i.technicalHolds.length)){const s=buildDraftImportPayload({...pack,items:[...pack.items,...followup]});fs.writeFileSync(path.join(out,'draft-import-payload.json'),JSON.stringify(s.payload,null,2),{flag:'wx'});fs.writeFileSync(path.join(out,'draft-import-bindings.json'),JSON.stringify(s.manifest,null,2),{flag:'wx'});fs.writeFileSync(path.join(out,'followup-candidates.json'),JSON.stringify(followup,null,2),{flag:'wx'});}}
 console.log(JSON.stringify({subjects:pack.subjects.map(s=>({subject:s.subject,matched:s.strictMatchedSlots,holds:s.technicalHolds})),followupCount:followup.length,notationMismatches:[...pack.items,...followup].filter(i=>!i.bilingualChecks.protectedNotationExact).map(i=>({key:i.key,...i.bilingualChecks.protectedNotationDifferences,directions:i.bilingualChecks.signedRelationDifferences})),formalPublicationAllowed:false},null,2));}
if(require.main===module)try{main()}catch(e){console.error(e);process.exitCode=1;}
module.exports={buildReviewedPack,bilingualChecks,buildFollowupItems,renderBilingualReview};
