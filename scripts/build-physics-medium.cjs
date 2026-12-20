'use strict';
// Additive local review only. The dated 401-question baseline remains immutable.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {questionSignature}=require('./build-nonmath-followup-expansion.cjs');
const {reviewBilingualItem}=require('./nonmath-independent-slots.cjs');
const {renderBilingualReview}=require('./build-nonmath-bilingual-review.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {screenWording}=require('./nonmath-review-evidence.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const {isOrdinaryPracticeOnlyQuestion,isIndependentVerificationQuestion}=require('../backend/src/csca-special-practice/student-question-eligibility');
const data=require('../docs/physics-medium-20261216.json');
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const topicCodes=['P-MECH-006','P-THERM-001','P-OPT-002','P-MODERN-001','P-MODERN-002'];
const ordinary='ordinary_practice_followup';
const hashFile=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex');

function expand(parent,ledger=data){
  assert.equal(ledger.scope,'ordinary_practice_only');
  assert.equal(ledger.designedDifficulty,'medium');
  for(const field of ['formalPublicationAllowed','studentCalibrated','humanReviewCompleted'])assert.equal(ledger[field],false);
  assert.equal(parent.schemaVersion,'nonmath-followup-expansion-review-v4');
  assert.equal(parent.studentPublicationAllowed,false);
  assert.equal(parent.items.length,401);
  assert.equal(ledger.items.length,10);
  const validator=new QuestionValidatorService();
  const seen=new Set(parent.items.flatMap(i=>[questionSignature(i.body),questionSignature(i.localizations.zh)]));
  const skills=new Set(parent.items.map(i=>i.skill));
  const fresh=ledger.items.map(row=>{
    const {key,topicCode,skill}=row;
    assert.ok(topicCodes.includes(topicCode)&&!skills.has(skill),key);
    skills.add(skill);
    assert.ok(row.sources.length&&row.changes.trim());
    const references=row.sources.map(id=>{
      const ref=ledger.sources[id];
      assert.ok(ref?.credit&&ref.title,id);
      const host=new URL(ref.url).hostname;
      assert.ok(['www.qcaa.qld.edu.au','www.siyavula.com'].includes(host));
      assert.equal(ref.license,'https://creativecommons.org/licenses/by/'+(host==='www.siyavula.com'?'3':'4')+'.0/');
      return ref;
    });
    // Keep source answers and editorial notes out of the learner import.
    const sourceInfo={key,kind:'external_oer_editorial_adaptation',references:references.map(({originalAnswer,...r})=>r),
      changes:row.changes,referenceSha256:sha256(references)};
    const item=reviewBilingualItem({key,row,topicCode,subject:'physics',role:ordinary,designedDifficulty:'medium',
      documentId:'physics-medium-20261216',signature:questionSignature,seen,validator,sourceInfo});
    assert.equal(item.existingValidator.status,'passed',key+JSON.stringify(item.existingValidator.issues));
    assert.ok(isOrdinaryPracticeOnlyQuestion(item));
    assert.equal(isIndependentVerificationQuestion({...item.body,questionType:'single-choice',localizations:item.localizations}),false);
    return {...item,scope:'ordinary_practice_only_not_initial_diagnostic_or_independent_verification',
      distractorReviewSha256:sha256({key,topicCode,bilingualContentSha256:item.bilingualContentSha256,
        answer:row.answer,misconceptions:row.misconceptions})};
  });
  const items=parent.items.concat(fresh);
  assert.equal(new Set(items.map(i=>i.key)).size,411);
  const capacity=parent.capacity.map(t=>{
    if(!topicCodes.includes(t.code))return t;
    const n=fresh.filter(i=>i.topicCode===t.code).length;
    assert.equal(n,2);
    assert.equal(parent.items.filter(i=>i.topicCode===t.code&&i.role===ordinary&&i.designedDifficulty!=='basic').length,0);
    return {...t,ordinaryFollowups:t.ordinaryFollowups+n,freshAfterDiagnostic:t.freshAfterDiagnostic+n,externalAdaptations:n};
  });
  assert.equal(capacity.filter(t=>t.externalAdaptations).length,5);
  const summary=parent.reviewSummary;
  return {...parent,date:ledger.date,schemaVersion:'nonmath-followup-expansion-review-v5',items,capacity,
    physicsMedium:{ledgerSha256:sha256(ledger),parentPackSha256:ledger.parentPackSha256,keys:fresh.map(i=>i.key),topicCodes},
    reviewSummary:{...summary,bilingualPairs:items.length,ordinaryFollowupPairs:items.filter(i=>i.role===ordinary).length,
      aiReviewed:summary.aiReviewed+fresh.length,externalMediumAdaptations:fresh.length,
      distractors:{...summary.distractors,questions:items.length,incorrectOptions:items.reduce((s,i)=>s+i.optionMetadata.length,0)}}};
}

function renderMediumReview(fresh){
  const titles=new Map(require('../docs/csca-physics-syllabus-2025.json').topics.map(t=>[t.code,t.title]));
  let text=renderBilingualReview({items:fresh})
    .replace('# 物理、化学逐题中英审阅清单','# 物理中等练习逐题审阅 · 2026-12-16')
    .replace(/\n## 化学\s*$/,'\n')
    .replace('## 物理','本轮仅限普通练习。选错原因供编审参考，单次作答不足以确定学生的思路。');
  for(const i of fresh){
    const source=i.source;
    const links=source.references.map(r=>[
      '['+r.credit+']('+r.url+')',
      '[CC BY '+(r.provider==='Siyavula'?'3.0':'4.0')+']('+r.license+')',
      ...(r.guide?['[原卷评分指南]('+r.guide+')']:[]),
      ...(r.notice?['[素材例外说明]('+r.notice+')']:[])
    ].join(' · '));
    const placeholder='题源 '+i.key;
    assert.ok(text.includes(placeholder));
    text=text.replace('### '+i.key+' · '+i.topicCode+' · '+i.role+' · '+i.designedDifficulty,
      '## '+i.key.slice(-2)+' · '+titles.get(i.topicCode)+'（'+i.topicCode+'）')
      .replace(placeholder,()=>[...links,source.changes].join('\n\n'));
  }
  return text.trimEnd()+'\n';
}

function build({base,papers,bank,out}){
  const file=path.join(base,'reviewed-pack.json');
  assert.equal(hashFile(file),data.parentPackSha256);
  const parent=read(file),pack=expand(parent),fresh=pack.items.slice(parent.items.length);
  const screening=screenWording(parent,fresh,bank,read(papers));
  const {payload,manifest}=buildDraftImportPayload(pack);
  const old=read(path.join(base,'draft-import-payload.json'));
  assert.equal(payload.topics.length,old.topics.length);
  for(const [n,t] of old.topics.entries()){
    const current=payload.topics[n];
    assert.deepEqual({...current,questionCount:t.questionCount,questions:current.questions.slice(0,t.questions.length)},t);
  }
  const report={screening,summary:pack.reviewSummary,contentSha256:sha256(payload),keys:pack.physicsMedium.keys,
    unchanged:parent.items.length,formalPublicationAllowed:false};
  if(out){
    assert.deepEqual(screening.flags,[],'Review potential wording overlap before staging');
    const files={'reviewed-pack.json':pack,'draft-import-payload.json':payload,'draft-import-bindings.json':manifest,
      'physics-medium-review.md':renderMediumReview(fresh),'physics-medium-checks.json':report};
    fs.mkdirSync(out,{recursive:true});
    for(const name of Object.keys(files))assert.ok(!fs.existsSync(path.join(out,name)),name+' already exists');
    for(const [name,v] of Object.entries(files))fs.writeFileSync(path.join(out,name),typeof v==='string'?v:JSON.stringify(v,null,2),{flag:'wx'});
  }
  return report;
}
if(require.main===module){
  const get=key=>process.argv.find(a=>a.startsWith('--'+key+'='))?.slice(key.length+3);
  console.log(JSON.stringify(build({base:get('base'),papers:get('papers'),bank:get('bank'),out:get('out-dir')}),null,2));
}
module.exports={expand,build,renderMediumReview};
