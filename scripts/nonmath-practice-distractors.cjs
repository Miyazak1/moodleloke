'use strict';
// Editorial data only. Keep notes outside the special-practice import payload.
const assert=require('node:assert/strict');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const {distractors}=require('./nonmath-independent-slots.cjs');
const ledger=require('../docs/nonmath-practice-distractors-20261215.json');
const ordinary='ordinary_practice_followup';

function applyPracticeDistractors(pack,review=ledger){
  assert.equal(pack.schemaVersion,'nonmath-followup-expansion-review-v4');
  assert.equal(review.schemaVersion,'nonmath-practice-distractors-v1');
  assert.equal(review.formalPublicationAllowed,false);
  assert.equal(review.humanReviewCompleted,false);
  const rows=new Map(review.items.map(row=>[row.key,row]));
  assert.equal(rows.size,review.items.length);
  assert.equal(rows.size,325);
  assert.deepEqual([...rows.keys()].sort(),pack.items.filter(i=>!i.optionMetadata).map(i=>i.key).sort());
  const validator=new QuestionValidatorService();
  const items=pack.items.map(i=>{
    const row=rows.get(i.key);
    if(!row)return i;
    assert.equal(i.role,ordinary,i.key);
    assert.equal(i.localizations._reviewMetadata.externalImport.publicationScope,'ordinary_practice_only');
    assert.equal(row.topicCode,i.topicCode,i.key);
    assert.equal(row.bilingualContentSha256,i.bilingualContentSha256,i.key);
    const {en,zh}=i.localizations;
    assert.equal(sha256({en,zh}),row.bilingualContentSha256,i.key);
    assert.deepEqual(i.body,en,i.key);
    for(const lang of [en,zh]){
      assert.equal(lang.correctAnswer,row.answer,i.key);
      assert.deepEqual(lang.options.map(o=>o.id),[...'ABCD'],i.key);
    }
    const optionMetadata=distractors(row);
    const existingValidator=validator.review({subject:i.subject,topicId:1,syllabusVersion:'2025',
      questionType:'single-choice',designedDifficulty:i.designedDifficulty,...en,knowledgeTags:[i.topicCode],optionMetadata});
    assert.deepEqual(existingValidator.issues,i.existingValidator.issues.filter(issue=>issue.code!=='incomplete_distractor_metadata'),i.key);
    assert.ok(!existingValidator.issues.some(issue=>issue.severity==='error'),i.key);
    return {...i,optionMetadata,existingValidator,distractorReviewSha256:sha256(row)};
  });
  const digest=sha256(review.items);
  assert.equal(digest,'307c3fe5cd34a8ff2dfedc57f94d1b8669fa8bd14dc2d13aeca0e879cf5eeddd','Practice distractor ledger changed');
  for(const i of items){
    assert.deepEqual(i.optionMetadata.map(o=>o.optionId).sort(),[...'ABCD'].filter(id=>id!==i.body.correctAnswer),i.key);
    assert.equal(i.existingValidator.dimensions.find(d=>d.key==='distractor_quality')?.status,'passed',i.key);
  }
  const counts={supplemented:rows.size,questions:items.length,incorrectOptions:items.reduce((n,i)=>n+i.optionMetadata.length,0)};
  return {...pack,items,practiceDistractorsSha256:digest,reviewSummary:{...pack.reviewSummary,distractors:counts}};
}

// Offline reports must match the reviewed item, its revision, language and exact option ID.
function matchDistractor(index,{key,bilingualContentSha256,language,selected}){
  const item=index.get(key);
  if(!item||item.key!==key||!['zh','en'].includes(language)||item.bilingualContentSha256!==bilingualContentSha256)return null;
  const {en,zh}=item.localizations;
  if(sha256({en,zh})!==bilingualContentSha256||selected===en.correctAnswer)return null;
  const notes=(item.optionMetadata??[]).filter(o=>o.optionId===selected);
  const option=item.localizations[language].options.find(o=>o.id===selected);
  if(notes.length!==1||!notes[0].distractorIntent?.trim()||!option)return null;
  return {optionId:selected,text:option.text,possibleMisconception:notes[0].distractorIntent};
}

function renderPracticeDistractors(pack){
  const list=pack.items.filter(i=>i.role===ordinary);
  const lines=['# 物理、化学普通练习逐选项复核','',
    list.length+' 道普通练习，按知识点列出中英文题面和选项。仅供本地编审。每条误区都是一种可能的解释，单次选错不足以确定学生的思路。',''];
  const cell=s=>s.replaceAll('|','\\|').replace(/\r?\n/g,' ');
  for(const t of pack.capacity){
    lines.push('## '+t.code+' · '+t.title,'');
    for(const i of list.filter(i=>i.topicCode===t.code)){
      const {zh,en}=i.localizations;
      lines.push('### '+i.key+' · '+i.designedDifficulty,'',zh.prompt,'',en.prompt,'',
        '| 选项 | 中文 | English | 编审判断 |','| --- | --- | --- | --- |');
      for(const {id,text} of zh.options){
        const note=id===zh.correctAnswer?'**正确答案**':i.optionMetadata.find(o=>o.optionId===id).distractorIntent;
        lines.push('| '+[id,text,en.options.find(o=>o.id===id).text,note].map(cell).join(' | ')+' |');
      }
      lines.push('',zh.explanation,'',en.explanation,'');
    }
  }
  return lines.join('\n');
}
module.exports={applyPracticeDistractors,matchDistractor,renderPracticeDistractors};
