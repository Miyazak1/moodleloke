'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const {buildReviewedPack,buildFollowupItems,bilingualChecks,renderBilingualReview}=require('./build-nonmath-bilingual-review.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const {applyPracticeDistractors,renderPracticeDistractors}=require('./nonmath-practice-distractors.cjs');
const root=path.resolve(__dirname,'..');
function questionSignature(fields){const normalized=value=>String(value).normalize('NFKC').replace(/\s+/g,' ').trim();return sha256([normalized(fields.prompt),fields.options.map(o=>normalized(o.text)).sort()]);}
function arithmetic(expression){assert.match(expression,/^[\d\s.+*/()\-]+$/);assert.ok(expression.length<120);const value=vm.runInNewContext(expression,Object.create(null),{timeout:50});assert.equal(typeof value,'number');assert.ok(Number.isFinite(value));return value;}
function numericOption(text){const m=text.trim().match(/^[+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?(?:\/[+-]?\d+(?:\.\d+)?)?/i);assert.ok(m,'A numeric arithmetic check requires a leading numeric answer.');return Number(m[0].includes('/')?arithmetic(m[0]):m[0]);}
function buildExpansion(input){
 const baseline=buildReviewedBaseline(input);
 const {replaceRestrictedSlots,applyScopeReview}=require('./nonmath-independent-slots.cjs');
 const scoped=applyScopeReview(replaceRestrictedSlots(baseline,questionSignature),questionSignature);
 return applyPracticeDistractors(scoped);
}
function buildReviewedBaseline({basePack,sourceBank,allowIncomplete=false,authoredOverride}){
 const base=buildReviewedPack(basePack),followups=buildFollowupItems(path.join(root,'docs/nonmath-agent-followup-review-20261214.json'),sourceBank);
 const authored=authoredOverride??JSON.parse(fs.readFileSync(path.join(root,'docs/nonmath-followup-expansion-20261214.json'),'utf8'));assert.equal(authored.formalPublicationAllowed,false);
 const validator=new QuestionValidatorService(),keys=new Set(),signatures=new Set(base.items.concat(followups).map(i=>questionSignature(i.body)));
 const additions=authored.items.map(row=>{
  assert.equal(row.source.kind,'editorial_followup_extension');assert.equal(row.formalPublicationAllowed,false);assert.equal(row.independentHumanApproved,false);assert.equal(row.studentPublicationAllowed,false);
  assert.equal(row.scope,'ordinary_practice_only_not_initial_diagnostic_or_independent_verification');assert.ok(!keys.has(row.key));keys.add(row.key);
  const parent=base.items.find(i=>i.key===row.source.parentCandidateKey);assert.ok(parent);assert.equal(parent.topicCode,row.topicCode);assert.equal(parent.subject,row.subject);assert.equal(parent.draftContentSha256,row.source.parentContentSha256);assert.deepEqual(row.source.parentSource,parent.source);
  const en=row.englishFields,zh=row.chineseFields;assert.equal(sha256(en),row.englishContentSha256);assert.equal(sha256(zh),row.chineseContentSha256);
  const signature=questionSignature(en);assert.ok(!signatures.has(signature),row.key+' repeats an existing stem and options, ignoring option order');signatures.add(signature);
  const checks=bilingualChecks(en,zh),review=validator.review({subject:row.subject,topicId:1,syllabusVersion:'2025',questionType:'single-choice',designedDifficulty:row.designedDifficulty,...en,knowledgeTags:[row.topicCode],optionMetadata:[]});
  const holds=review.issues.filter(i=>i.severity==='error').map(i=>i.code);if(!checks.protectedNotationExact)holds.push('bilingual_protected_notation_requires_review');
  let arithmeticCheck=null;if(row.calculation){const[expression,expected]=row.calculation,value=arithmetic(expression);assert.ok(Math.abs(value-expected)<=Math.max(1e-8,Math.abs(expected)*1e-8),row.key+' arithmetic conflict');const optionValue=numericOption(en.options.find(o=>o.id===en.correctAnswer).text);assert.ok(Math.abs(optionValue-expected)<=Math.max(1e-8,Math.abs(expected)*1e-8),row.key+' numeric answer conflict');arithmeticCheck={expression,value,kind:'content_hash_bound_editorial_arithmetic_not_general_stem_solver'};}
  return{...row,body:en,localizations:{en,zh},role:'ordinary_practice_followup',draftContentSha256:sha256(en),bilingualContentSha256:sha256({en,zh}),bilingualChecks:checks,existingValidator:review,arithmeticCheck,technicalHolds:holds,engineeringTestOnly:true,humanReviewCompleted:false,studentPublicationAllowed:false};
 });
 const parent=base.items.concat(followups,additions).map(item=>item.role==='ordinary_practice_followup'?{...item,localizations:{...item.localizations,_reviewMetadata:{externalImport:{publicationScope:'ordinary_practice_only',contentReviewed:false,answerRecomputed:false,contentSha256:item.draftContentSha256,sourceLineage:item.source}}}}:item);
 const inventory=require('./apply-nonmath-ai-review.cjs').reviewInventory(parent,{arithmetic,numericOption,questionSignature,allowIncomplete});
 const topics=['physics','chemistry'].flatMap(subject=>require('../docs/csca-'+subject+'-syllabus-2025.json').topics.map(t=>({subject,...t}))),capacity=topics.map(t=>{const rows=inventory.filter(i=>i.topicCode===t.code),newRows=rows.filter(i=>i.source.kind==='editorial_followup_extension');assert.equal(new Set(newRows.map(i=>i.skill)).size,newRows.length,t.code+' repeats an authored skill');const diagnosticSlots=base.subjects.find(s=>s.subject===t.subject).strictSlotPreview.filter(s=>s.topicCode===t.code).length;return{code:t.code,subject:t.subject,title:t.title,authored:newRows.length,diagnosticSlots,freshAfterDiagnostic:rows.length-diagnosticSlots,ordinaryFollowups:rows.filter(i=>i.role==='ordinary_practice_followup').length,technicalHolds:rows.filter(i=>i.technicalHolds.length).map(i=>i.key)};});
 if(!allowIncomplete){assert.equal(additions.length,340);assert.equal(capacity.length,35);assert.ok(capacity.every(t=>t.freshAfterDiagnostic>=10&&t.technicalHolds.length===0),JSON.stringify(capacity.filter(t=>t.freshAfterDiagnostic<10||t.technicalHolds.length)));}
 return{...base,date:'2026-12-15',schemaVersion:'nonmath-followup-expansion-review-v2',scope:'local_ai_review_not_formal_content_admission',items:inventory,capacity,reviewSummary:{...base.reviewSummary,bilingualPairs:inventory.length,diagnosticCandidatePairs:base.items.length,ordinaryFollowupPairs:followups.length+additions.length,newEditorialPairs:additions.length,aiReviewed:inventory.length},reviewedEditorialCount:additions.length,arithmeticChecks:inventory.filter(i=>i.arithmeticCheck).length,studentPublicationAllowed:false,databaseWrites:0,providerCalls:0};
}
function main(){
 const args=Object.fromEntries(process.argv.slice(2).map(a=>a.replace(/^--/,'').split(/=(.*)/s).slice(0,2)));
 const pack=buildExpansion({basePack:args['base-pack'],sourceBank:args['source-bank'],allowIncomplete:args['allow-incomplete']==='true'});
 const out=args['out-dir'];
 if(out){
  fs.mkdirSync(out,{recursive:true});
  const write=(name,data)=>fs.writeFileSync(path.join(out,name),typeof data==='string'?data:JSON.stringify(data,null,2),{flag:'wx'});
  write('reviewed-pack.json',pack);
  write('reviewed-bilingual.md',renderBilingualReview(pack));
  write('independent-bilingual.md',renderBilingualReview({items:pack.items.filter(i=>i.source.kind==='independent_syllabus_editorial')}));
  write('scope-bilingual.md',renderBilingualReview({...pack,items:pack.items.filter(i=>i.scopeReview)}));
  write('diagnostic-bilingual.md',renderBilingualReview({...pack,items:pack.items.filter(i=>i.role!=='ordinary_practice_followup')}));
  write('ordinary-distractors.md',renderPracticeDistractors(pack));
  write('outstanding-editorial-checks.json',pack.items.filter(i=>i.existingValidator.issues.length).map(i=>({
   key:i.key,topicCode:i.topicCode,role:i.role,contentSha256:i.bilingualContentSha256,
   issues:i.existingValidator.issues.map(issue=>issue.code),studentPublicationAllowed:false
  })));
  if(pack.items.every(i=>!i.technicalHolds.length)){
   const draft=buildDraftImportPayload(pack);
   write('draft-import-payload.json',draft.payload);
   write('draft-import-bindings.json',draft.manifest);
  }
 }
 console.log(JSON.stringify({count:pack.items.length,independentReplacements:pack.replacements.length,newEditorialTasks:pack.reviewedEditorialCount,
  arithmeticChecks:pack.arithmeticChecks,holds:pack.items.filter(i=>i.technicalHolds.length).map(i=>({key:i.key,holds:i.technicalHolds,notation:i.bilingualChecks})),
  distractors:pack.reviewSummary.distractors,capacity:pack.capacity,formalPublicationAllowed:false},null,2));
}
if(require.main===module)try{main()}catch(e){console.error(e.message);process.exitCode=1;}
module.exports={buildExpansion,buildReviewedBaseline,arithmetic,numericOption,questionSignature};
