'use strict';
// Replace candidates in a new local pack. The dated parent and its restrictions remain intact.
const assert=require('node:assert/strict');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {bilingualChecks}=require('./build-nonmath-bilingual-review.cjs');
const {matchReviewSlots}=require('./cscapilot-english-content-inventory.cjs');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const {buildSubjectPracticeStructuredSourceQuestionRevision:sourceRevision,
  subjectPracticeStructuredSourceQuestionRevisionValid:validRevision
}=require('../backend/src/ai-questioning/subject-practice-candidate-output-novelty-policy');
const ledger=require('../docs/nonmath-independent-bilingual-20261215.json');
const ordinary='ordinary_practice_followup';
const letters=[...'ABCD'];

function fields([prompt,texts,explanation],answer,lang){
  assert.ok(prompt.trim() && texts.every(t=>t.trim()));
  assert.equal(texts.length,4);
  assert.equal(new Set(texts.map(t=>t.normalize('NFKC').trim())).size,4);
  assert.ok(explanation.endsWith(lang==='en'?'Choose '+answer+'.':'选 '+answer+'。'),prompt);
  return {prompt,options:texts.map((text,i)=>({id:letters[i],text})),correctAnswer:answer,explanation};
}

function replaceRestrictedSlots(base,signature,review=ledger){
  assert.equal(review.schemaVersion,'nonmath-independent-bilingual-v1');
  assert.equal(review.formalPublicationAllowed,false);
  assert.equal(review.humanReviewCompleted,false);
  assert.equal(review.itemsSha256,sha256(review.items),'Independent content changed');
  assert.equal(review.parentContentSha256,sha256(base.items.map(i=>[i.key,i.bilingualContentSha256,i.designedDifficulty,i.skill,i.calculation])));
  const restricted=base.items.filter(i=>i.aiReview.needsDiagnosticUseReview||i.aiReview.needsPaperUseReview);
  assert.deepEqual(review.items.map(r=>r.slot),restricted.map(i=>i.key));
  assert.equal(restricted.length,37);
  const {items,subjects,replacements}=applyRows(base,signature,review.items,'ind-','unpublished-nonmath-independent-20261215');
  return {...base,schemaVersion:'nonmath-followup-expansion-review-v3',items,subjects,replacements,
    reviewFocusOverrides:{pf02:'确认斜抛是否属于运动学练习范围。新主选题 ind-p19 已改为直线追及。'},
    independentContentSha256:review.itemsSha256,formalPublicationAllowed:false,
    reviewSummary:{...base.reviewSummary,independentReplacements:replacements.length}};
}

function distractors(row){
  assert.deepEqual(Object.keys(row.misconceptions).sort(),letters.filter(c=>c!==row.answer));
  assert.equal(new Set(Object.values(row.misconceptions)).size,3);
  return Object.entries(row.misconceptions).map(([optionId,distractorIntent])=>{
    assert.ok(distractorIntent.trim());
    return {optionId,distractorIntent,misconceptionTags:[distractorIntent]};
  });
}

function reviewBilingualItem({row,key,subject,topicCode,role,slot,designedDifficulty,signature,seen,validator,documentId,sourceInfo}){
  const topic=require('../docs/csca-'+subject+'-syllabus-2025.json').topics.find(t=>t.code===topicCode);
  assert.ok(topic && row.skill.trim() && row.note.trim());
  const skill=row.skill,answer=row.answer;
  assert.ok(letters.includes(answer));
  const optionMetadata=distractors(row);
  const en=fields(row.en,answer,'en'),zh=fields(row.zh,answer,'zh');
  for(const f of [en,zh]){
    const id=signature(f);
    assert.ok(!seen.has(id),key+' duplicates another question');
    seen.add(id);
  }
  const checks=bilingualChecks(en,zh);
  assert.ok(checks.protectedNotationExact,key+JSON.stringify(checks));
  const existingValidator=validator.review({subject,topicId:1,syllabusVersion:'2025',questionType:'single-choice',
    designedDifficulty,...en,knowledgeTags:[topicCode],optionMetadata});
  assert.deepEqual(existingValidator.issues.filter(i=>i.severity==='error'),[],key);
  const structuredSourceRevision=sourceRevision({sourceSystem:'local_file',documentId,
    questionOrdinal:key,subject,language:'en',prompt:en.prompt,options:en.options,answer,explanation:en.explanation,localizations:{zh}});
  assert.ok(validRevision(structuredSourceRevision));
  const source={key:'syllabus-2025-'+topicCode+'-'+skill,kind:'independent_syllabus_editorial',...sourceInfo,
    sourceContentSha256:sha256(row),syllabusTopicSha256:sha256(topic)};
  const draftContentSha256=sha256(en),localizations={en,zh};
  if(role===ordinary)localizations._reviewMetadata={externalImport:{publicationScope:'ordinary_practice_only',
    contentReviewed:false,answerRecomputed:false,contentSha256:draftContentSha256,sourceLineage:source}};
  return {key,subject,topicCode,role,slot,designedDifficulty,source,skill,body:en,localizations,optionMetadata,
    draftContentSha256,bilingualContentSha256:sha256({en,zh}),semanticIdentity:sha256([en.prompt,en.options,answer]),
    structuredSourceRevision,bilingualChecks:checks,existingValidator,technicalHolds:[],difficultyRationale:row.note,
    aiReview:{reviewRecordSha256:sha256(row),rationale:row.note,issues:[],answerRelocated:false,
      humanFocus:row.note.includes('请核')?row.note:null,previousDifficulty:designedDifficulty,
      needsDiagnosticUseReview:false,needsPaperUseReview:false},
    studentCalibrated:false,engineeringTestOnly:true,formalPublicationAllowed:false,studentPublicationAllowed:false,
    independentHumanApproved:false,humanReviewCompleted:false};
}

function applyRows(base,signature,rows,prefix,documentId){
  const changes=new Map(rows.map(r=>[r.slot,r])),replacements=[];
  const validator=new QuestionValidatorService();
  const seen=new Set(base.items.flatMap(i=>[signature(i.body),signature(i.localizations.zh)]));
  const items=base.items.map(old=>{
    const row=changes.get(old.key);
    if(!row)return old;
    const {subject,topicCode,role,slot,designedDifficulty}=old;
    const key=prefix+row.slot;
    const item=reviewBilingualItem({row,key,subject,topicCode,role,slot,designedDifficulty,signature,seen,validator,documentId});
    replacements.push({previousKey:old.key,previousBilingualSha256:old.bilingualContentSha256,key,topicCode,role,slot,
      difficulty:designedDifficulty,previousOrdinaryOnly:old.aiReview.needsDiagnosticUseReview,previousPaperSource:old.aiReview.needsPaperUseReview});
    return item;
  });
  assert.equal(new Set(items.map(i=>i.key)).size,401);
  assert.equal(new Set(rows.map(i=>i.skill)).size,rows.length);
  assert.equal(replacements.length,rows.length);
  for(const i of items){
    assert.ok(!i.source.file&&!i.aiReview.needsDiagnosticUseReview&&!i.aiReview.needsPaperUseReview,i.key);
    assert.ok(i.engineeringTestOnly&&!i.studentPublicationAllowed&&!i.independentHumanApproved,i.key);
    if(i.role===ordinary)assert.equal(i.localizations._reviewMetadata.externalImport.publicationScope,'ordinary_practice_only');
    else assert.ok(![i.source.publicationScope,i.source.previousPublicationScope].includes('ordinary_practice_only'),i.key);
  }
  const subjects=base.subjects.map(s=>{
    const pool=items.filter(i=>i.subject===s.subject&&i.role==='primary_candidate'&&!i.technicalHolds.length);
    const rows=pool.map(i=>({id:i.key,topicCodes:[i.topicCode],difficulty:i.designedDifficulty,sourceIdentity:i.semanticIdentity}));
    const matches=matchReviewSlots(s.strictSlotPreview.map(({questionId,...q})=>q),rows,true);
    assert.equal(matches.length,20);
    for(const m of matches)assert.equal(pool.find(i=>i.key===m.questionId)?.slot,m.slot,s.subject+' slot '+m.slot);
    assert.deepEqual(pool.reduce((a,i)=>{a[i.designedDifficulty]++;return a;},{basic:0,medium:0,hard:0}),{basic:4,medium:8,hard:8});
    return {...s,strictSlotPreview:matches,strictMatchedSlots:matches.length,unfilledStrictSlots:[]};
  });
  return {items,subjects,replacements};
}

function applyScopeReview(base,signature,review=require('../docs/nonmath-scope-review-20261215.json')){
  assert.equal(review.schemaVersion,'nonmath-scope-review-v1');
  assert.equal(review.formalPublicationAllowed,false);
  assert.equal(review.humanReviewCompleted,false);
  const reviewed=base.items.filter(i=>i.aiReview.humanFocus);
  assert.equal(reviewed.length,27);
  assert.deepEqual(review.items.map(r=>r.slot),reviewed.map(i=>i.key));
  const decisions=review.items.map((row,n)=>{
    const old=reviewed[n];
    assert.equal(row.priorSha256,old.bilingualContentSha256,old.key);
    assert.equal(row.topicCode,old.topicCode);
    assert.equal(row.level,old.designedDifficulty);
    assert.equal(row.answer,old.body.correctAnswer);
    const topic=require('../docs/csca-'+old.subject+'-syllabus-2025.json').topics.find(t=>t.code===old.topicCode);
    assert.ok(topic.skills.includes(row.anchor)&&topic.difficultyRange.includes(row.level),row.slot);
    assert.ok(row.note.trim()&&['retain','replace'].includes(row.action));
    const key=row.action==='retain'?row.slot:'scope-'+row.slot;
    return {previousKey:row.slot,key,action:row.action,anchor:row.anchor,reason:row.note,
      previousFocus:base.reviewFocusOverrides?.[row.slot]??old.aiReview.humanFocus,syllabusTopicSha256:sha256(topic)};
  });
  assert.equal(sha256(review.items),'feed280e1c2a69ed2fac8d05b61406fdf301cb4f79f89cd4216d3cdc7bafc322','Scope review changed');
  const changes=review.items.filter(r=>r.action==='replace');
  const {items,subjects,replacements}=applyRows(base,signature,changes,'scope-','unpublished-nonmath-scope-20261215');
  const decisionsByKey=new Map(decisions.map(d=>[d.key,d]));
  const supplement=require('../docs/nonmath-diagnostic-distractors-20261215.json');
  assert.equal(supplement.formalPublicationAllowed,false);
  assert.deepEqual(supplement.items.map(r=>r.key),items.filter(i=>i.role!==ordinary&&!i.optionMetadata).map(i=>i.key));
  const diagnosticNotes=new Map(supplement.items.map(r=>[r.key,r]));
  const validator=new QuestionValidatorService();
  const current=items.map(i=>{
    const decision=decisionsByKey.get(i.key);
    const supplementRow=diagnosticNotes.get(i.key);
    if(!decision&&!supplementRow)return i;
    if(supplementRow){
      assert.equal(supplementRow.bilingualContentSha256,i.bilingualContentSha256);
      assert.equal(supplementRow.answer,i.body.correctAnswer);
    }
    const optionMetadata=distractors(supplementRow??review.items.find(r=>r.slot===decision.previousKey));
    const existingValidator=decision?.action!=='replace'?validator.review({subject:i.subject,topicId:1,
      syllabusVersion:'2025',questionType:'single-choice',designedDifficulty:i.designedDifficulty,...i.body,
      knowledgeTags:[i.topicCode],optionMetadata}):i.existingValidator;
    assert.deepEqual(existingValidator.issues,[],i.key);
    if(supplementRow)return {...i,optionMetadata,existingValidator,distractorReviewSha256:sha256(supplementRow)};
    const pending=i.designedDifficulty==='hard'?'请用真实分层作答数据确认较难档区分度。':null;
    return {...i,scopeReview:decision,optionMetadata,existingValidator,aiReview:{...i.aiReview,humanFocus:pending}};
  });
  const capacity=base.capacity.map(t=>{
    const rows=current.filter(i=>i.topicCode===t.code);
    const skills=rows.flatMap(i=>i.skill?[i.skill]:[]);
    assert.equal(new Set(skills).size,skills.length,t.code);
    assert.equal(rows.filter(i=>i.role!=='primary_candidate').length,t.freshAfterDiagnostic);
    return {...t,authored:rows.filter(i=>i.source.kind==='editorial_followup_extension').length};
  });
  const activeKeys=new Set(current.map(i=>i.key));
  const activeReplacements=[...base.replacements.filter(r=>activeKeys.has(r.key)),...replacements];
  return {...base,items:current,subjects,capacity,schemaVersion:'nonmath-followup-expansion-review-v4',
    reviewFocusOverrides:{},scopeReview:decisions,scopeReviewSha256:sha256(review.items),
    priorReplacements:base.replacements,replacements:activeReplacements,
    arithmeticChecks:current.filter(i=>i.arithmeticCheck).length,
    reviewSummary:{...base.reviewSummary,independentReplacements:activeReplacements.length,
      scopeReviewed:decisions.length,scopeReplacements:changes.length,retainedFromExtension:capacity.reduce((n,t)=>n+t.authored,0)}};
}
module.exports={replaceRestrictedSlots,applyScopeReview,distractors,reviewBilingualItem};
