'use strict';
// Local revision of seven existing candidates. Never update a dated pack in place.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {bilingualChecks,renderBilingualReview}=require('./build-nonmath-bilingual-review.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {screenWording}=require('./nonmath-review-evidence.cjs');
const {acceptanceSize}=require('./nonmath-acceptance-size.cjs');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const {buildSubjectPracticeStructuredSourceQuestionRevision:sourceRevision,
  subjectPracticeStructuredSourceQuestionRevisionValid:validRevision
}=require('../backend/src/ai-questioning/subject-practice-candidate-output-novelty-policy');
const {isOrdinaryPracticeOnlyQuestion,isIndependentVerificationQuestion}=require('../backend/src/csca-special-practice/student-question-eligibility');
const ledger=require('../docs/chemistry-review-seven-20261216.json');
const digest=b=>createHash('sha256').update(b).digest('hex');
const read=(root,file)=>JSON.parse(fs.readFileSync(path.join(root,file+'.json')));
const validator=new QuestionValidatorService();

function validate(i,body){
  return validator.review({subject:i.subject,topicId:1,syllabusVersion:'2025',questionType:'single-choice',
    designedDifficulty:i.designedDifficulty,...body,knowledgeTags:[i.topicCode],optionMetadata:i.optionMetadata});
}
function localized(i,edit,lang){
  const old=i.localizations[lang],patch=edit[lang];
  assert.ok(patch.explanation.trim());
  const options=old.options.map(o=>{
    if(!edit.labelHydratePair)return o;
    assert.equal(i.key,'ind-c26');
    const [,n,m]=o.text.match(/^(\d+)[,，]\s*(\d+\.\d+ g)$/);
    return {id:o.id,text:'n = '+n+(lang==='zh'?'，':', ')+'m = '+m};
  });
  return {...old,prompt:patch.prompt??old.prompt,options,explanation:patch.explanation};
}
function revise(i,edit){
  assert.equal(i.subject,'chemistry');
  assert.equal(i.studentPublicationAllowed,false);
  assert.equal(i.formalPublicationAllowed,false);
  assert.equal(i.humanReviewCompleted,false);
  assert.equal(sha256({en:i.localizations.en,zh:i.localizations.zh}),i.bilingualContentSha256);
  const zh=localized(i,edit,'zh'),en=localized(i,edit,'en');
  const bilingualContentSha256=sha256({en,zh}),draftContentSha256=sha256(en);
  assert.notEqual(bilingualContentSha256,i.bilingualContentSha256);
  const checks=bilingualChecks(en,zh);
  assert.ok(checks.protectedNotationExact,i.key+JSON.stringify(checks));
  const localizations={zh,en};
  if(i.role==='ordinary_practice_followup'){
    const metadata=i.localizations._reviewMetadata;
    assert.equal(metadata.externalImport.publicationScope,'ordinary_practice_only');
    localizations._reviewMetadata={...metadata,externalImport:{...metadata.externalImport,
      contentReviewed:false,answerRecomputed:false,contentSha256:draftContentSha256}};
    assert.ok(isOrdinaryPracticeOnlyQuestion({localizations}));
    assert.equal(isIndependentVerificationQuestion({...en,questionType:'single-choice',localizations}),false);
  }else assert.ok(!i.localizations._reviewMetadata);
  const structuredSourceRevision=sourceRevision({sourceSystem:'local_file',documentId:'unpublished-chemistry-review-seven-20261216',
    questionOrdinal:i.key,subject:i.subject,language:'en',prompt:en.prompt,options:en.options,
    answer:en.correctAnswer,explanation:en.explanation,localizations:{zh}});
  assert.ok(validRevision(structuredSourceRevision));
  const reviewRecordSha256=sha256(edit);
  const aiReview={...i.aiReview,parentBilingualSha256:i.bilingualContentSha256,reviewRecordSha256,
    rationale:edit.reason,issues:[],editedBeforeReordering:false,answerRelocated:false,previousPosition:i.body.correctAnswer,previousDifficulty:i.designedDifficulty};
  const revision={parentSourceRevisionId:i.structuredSourceRevision.sourceQuestionRevisionId,
    parentReviewSha256:i.aiReview.reviewRecordSha256,priorNotes:i.aiReview.issues,previousIssue:edit.issue,reviewRecordSha256};
  const misconceptions=Object.fromEntries(i.optionMetadata.map(o=>[o.optionId,o.distractorIntent]));
  return {...i,body:en,localizations,bilingualContentSha256,draftContentSha256,structuredSourceRevision,
    semanticIdentity:sha256([en.prompt,en.options,en.correctAnswer]),editorialRevision:true,
    bilingualChecks:checks,existingValidator:validate(i,en),revision,aiReview,
    distractorReviewSha256:sha256({key:i.key,topicCode:i.topicCode,bilingualContentSha256,answer:en.correctAnswer,misconceptions})};
}
function audit(items){
  const chemistry=items.filter(i=>i.subject==='chemistry');
  assert.equal(chemistry.length,281);
  const findings=[];
  for(const lang of ['zh','en']){
    const stems=new Set();
    for(const i of chemistry){
      const body=i.localizations[lang];
      stems.add(body.prompt.normalize('NFKC').replace(/[\s\p{P}]+/gu,''));
      for(const issue of validate(i,body).issues)findings.push([i.key,lang,issue.code]);
    }
    assert.equal(stems.size,281);
  }
  return findings.sort();
}
function expand(base){
  const buffer=fs.readFileSync(path.join(base,'reviewed-pack.json'));
  assert.equal(ledger.schemaVersion,'chemistry-bilingual-revisions-v1');
  assert.equal(ledger.formalPublicationAllowed,false);
  assert.equal(ledger.humanReviewCompleted,false);
  assert.equal(digest(buffer),ledger.parentPackSha256);
  const parent=JSON.parse(buffer);
  assert.equal(acceptanceSize(parent),577);
  const edits=new Map(ledger.items.map(e=>[e.key,e]));
  assert.equal(edits.size,7);
  const before=audit(parent.items);
  assert.deepEqual(before,ledger.items.map(e=>[e.key,'zh',e.issue]).sort());
  const items=parent.items.map(i=>edits.has(i.key)?revise(i,edits.get(i.key)):i);
  const after=audit(items);
  assert.deepEqual(after,[]);
  const chemistryReview={parentPackSha256:ledger.parentPackSha256,keys:[...edits.keys()],
    rowsSha256:sha256(ledger.items),before,after,checkedPerLanguage:281};
  const pack={...parent,items,chemistryReview};
  assert.equal(acceptanceSize(pack),577);
  return pack;
}
function review(pack){
  const items=pack.chemistryReview.keys.map(k=>pack.items.find(i=>i.key===k));
  return renderBilingualReview({...pack,items}).replace('# 物理、化学逐题中英审阅清单','# 化学七题修订 · 中英审阅稿')
    .replace(/## 物理\s*## 化学/,'## 修订题目')
    .replaceAll('ordinary_practice_followup · basic','普通练习 · 基础')
    .replace('primary_candidate · hard','诊断主选 · 较难').replace('reserve · hard','诊断备用 · 较难').trimEnd()+'\n';
}
function build(base,out,bank,papers){
  const pack=expand(base),{payload,manifest}=buildDraftImportPayload(pack);
  const old=read(base,'draft-import-payload'),changed=[];
  assert.equal(payload.topics.length,old.topics.length);
  for(const [n,t] of old.topics.entries()){
    const current=payload.topics[n];
    assert.deepEqual({...current,questions:t.questions},t);
    assert.equal(current.questions.length,t.questions.length);
    for(const [idx,q] of t.questions.entries()){
      const updated=current.questions[idx];
      if(sha256(updated)===sha256(q))continue;
      const binding=manifest.bindings.find(b=>b.topicSlug===t.slug&&b.orderNumber===q.orderNumber);
      changed.push(binding.candidateKey);
      assert.equal(updated.status,'draft');
      for(const field of ['orderNumber','correctAnswer','questionType','knowledgeTags','difficulty'])assert.deepEqual(updated[field],q[field]);
    }
  }
  assert.deepEqual(changed.sort(),[...pack.chemistryReview.keys].sort());
  const keys=new Set(pack.chemistryReview.keys);
  const screening=screenWording({items:pack.items.filter(i=>!keys.has(i.key))},
    pack.items.filter(i=>keys.has(i.key)),bank,JSON.parse(fs.readFileSync(papers,'utf8')));
  assert.deepEqual(screening,{flags:[],paperQuestions:228,bankSize:273});
  const report={...pack.chemistryReview,screening,unchanged:570,contentSha256:sha256(payload),formalPublicationAllowed:false};
  if(out){
    assert.ok(path.isAbsolute(out));
    fs.mkdirSync(out);
    const files={'reviewed-pack.json':pack,'draft-import-payload.json':payload,'draft-import-bindings.json':manifest,
      'chemistry-seven-checks.json':report,'chemistry-seven-review.md':review(pack)};
    for(const [name,data] of Object.entries(files))fs.writeFileSync(path.join(out,name),
      typeof data==='string'?data:JSON.stringify(data,null,2),{flag:'wx'});
  }
  return report;
}
if(require.main===module){
  const arg=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3);
  console.log(JSON.stringify(build(arg('base'),arg('out-dir'),arg('bank'),arg('papers')),null,2));
}
module.exports={expand,review,build};
