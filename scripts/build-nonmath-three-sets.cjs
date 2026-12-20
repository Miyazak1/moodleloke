'use strict';
// Additive local review only. Each dated baseline remains immutable.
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
const ordinary='ordinary_practice_followup';
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const digest=b=>createHash('sha256').update(b).digest('hex');
function createBuilder({subject,label,baseSize,additionCount,version,syllabus,data}){
  const physics=subject==='physics',field=subject+'ThreeSets',name=subject+'-three-sets';
  function expand(base,priority=false){
    assert.ok(!priority||physics);
    const buffer=fs.readFileSync(path.join(base,'reviewed-pack.json'));
    assert.equal(digest(buffer),data.parentPackSha256);
    const parent=JSON.parse(buffer);
    assert.equal(parent.studentPublicationAllowed,false);
    assert.equal(parent.items.length,baseSize);
    const first=physics?parent.physicsMedium.topicCodes:[];
    const order=first.concat(syllabus.topics.map(t=>t.code).filter(code=>!first.includes(code)));
    assert.equal(data.scope,'ordinary_practice_only');
    assert.equal(data.source,'independent_syllabus_editorial');
    for(const k of ['formalPublicationAllowed','studentCalibrated','humanReviewCompleted'])assert.equal(data[k],false);
    const rows=priority?data.items.slice(0,15):data.items;
    assert.equal(rows.length,priority?15:additionCount);
    const seen=new Set(parent.items.flatMap(i=>[questionSignature(i.body),questionSignature(i.localizations.zh)]));
    const skills=new Set(parent.items.map(i=>i.skill)),validator=new QuestionValidatorService();
    const fresh=rows.map(row=>{
      const {key,topicCode,skill,designedDifficulty}=row;
      assert.ok(order.includes(topicCode)&&!skills.has(skill)&&['medium','basic'].includes(designedDifficulty),key);
      skills.add(skill);
      const item=reviewBilingualItem({key,row,topicCode,subject,role:ordinary,designedDifficulty,
        signature:questionSignature,seen,validator,documentId:'unpublished-'+name+'-20261216'});
      assert.equal(item.existingValidator.status,'passed',key+JSON.stringify(item.existingValidator.issues));
      assert.ok(isOrdinaryPracticeOnlyQuestion(item));
      assert.equal(isIndependentVerificationQuestion({...item.body,questionType:'single-choice',localizations:item.localizations}),false);
      return {...item,scope:'ordinary_practice_only_not_initial_diagnostic_or_independent_verification',
        distractorReviewSha256:sha256({key,topicCode,bilingualContentSha256:item.bilingualContentSha256,
          answer:row.answer,misconceptions:row.misconceptions})};
    });
    const items=parent.items.concat(fresh),codes=priority?first:order;
    assert.equal(new Set(items.map(i=>i.key)).size,items.length);
    const capacity=parent.capacity.map(t=>{
      if(!codes.includes(t.code))return t;
      const count=items.filter(i=>i.topicCode===t.code&&i.role===ordinary).length;
      assert.equal(count,15,t.code);
      const n=fresh.filter(i=>i.topicCode===t.code).length;
      assert.equal(t.ordinaryFollowups+n,count);
      return {...t,ordinaryFollowups:count,freshAfterDiagnostic:t.freshAfterDiagnostic+n,threeSetAdditions:n};
    });
    assert.deepEqual(fresh.map(i=>i.key),codes.flatMap(code=>Array.from({length:15-parent.capacity.find(t=>t.code===code).ordinaryFollowups},(_,i)=>subject[0]+'3-'+code.slice(2).toLowerCase()+'-'+(i+1))));
    const s=parent.reviewSummary;
    return {...parent,items,capacity,schemaVersion:priority?'physics-priority-review':version,
      [field]:{parentPackSha256:data.parentPackSha256,rowsSha256:sha256(rows),topicCodes:codes,keys:fresh.map(i=>i.key)},
      reviewSummary:{...s,bilingualPairs:items.length,ordinaryFollowupPairs:s.ordinaryFollowupPairs+fresh.length,
        newEditorialPairs:s.newEditorialPairs+fresh.length,aiReviewed:s.aiReviewed+fresh.length,
        distractors:{...s.distractors,questions:items.length,incorrectOptions:items.length*3}}};
  }
  function review(pack){
    const items=pack.items.slice(baseSize);
    const intro='本轮依照 [项目'+label+'考纲](csca-'+subject+'-syllabus-2025.json) 独立编写，仅供普通练习。每个错项的解释只代表一种可能思路。';
    let view=renderBilingualReview({items}).replace('# 物理、化学逐题中英审阅清单','# '+label+'连续三批练习 · 中英文审阅稿');
    view=physics?view.replace(/\n## 化学\s*$/,'\n').replace('## 物理',intro):view.replace(/## 物理\s*## 化学/,intro);
    for(const t of syllabus.topics){
      const first=items.find(i=>i.topicCode===t.code);
      if(first)view=view.replace('### '+first.key,'## '+t.title+'（'+t.code+'）\n\n'+t.examScope+'\n\n### '+first.key);
    }
    return view.replaceAll('ordinary_practice_followup · medium','中等').replaceAll('ordinary_practice_followup · basic','基础').trimEnd()+'\n';
  }
  function build({base,papers,bank,out,priority}){
    const pack=expand(base,priority),parent=read(path.join(base,'reviewed-pack.json'));
    const screening=screenWording(parent,pack.items.slice(baseSize),bank,read(papers));
    const {payload,manifest}=buildDraftImportPayload(pack);
    const old=read(path.join(base,'draft-import-payload.json'));
    assert.equal(payload.topics.length,old.topics.length);
    for(const [n,t] of old.topics.entries()){
      const current=payload.topics[n];
      assert.deepEqual({...current,questionCount:t.questionCount,questions:current.questions.slice(0,t.questions.length)},t);
    }
    const report={screening,rowsSha256:pack[field].rowsSha256,summary:pack.reviewSummary,
      contentSha256:sha256(payload),unchanged:baseSize,formalPublicationAllowed:false};
    if(out){
      assert.ok(!priority&&path.isAbsolute(out));
      assert.deepEqual(screening.flags,[]);
      fs.mkdirSync(out,{recursive:true});
      const files={'reviewed-pack.json':pack,'draft-import-payload.json':payload,'draft-import-bindings.json':manifest,
        [name+'-review.md']:review(pack),[name+'-checks.json']:report};
      for(const name of Object.keys(files))assert.ok(!fs.existsSync(path.join(out,name)),name+' already exists');
      for(const [name,v] of Object.entries(files))fs.writeFileSync(path.join(out,name),typeof v==='string'?v:JSON.stringify(v,null,2),{flag:'wx'});
    }
    return report;
  }
  function run(){
    const get=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3);
    const report=build({base:get('base'),papers:get('papers'),bank:get('bank'),out:get('out-dir'),priority:process.argv.includes('--priority')});
    console.log(JSON.stringify(report,null,2));
    if(report.screening.flags.length)process.exitCode=1;
  }
  return {expand,review,build,run};
}
module.exports={createBuilder};
