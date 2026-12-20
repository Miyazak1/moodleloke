'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const arg=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3);
const prior=arg('prior-root'),root=arg('evidence-root');
assert.ok(prior&&root,'Expected --prior-root and --evidence-root');
const read=(dir,name)=>fs.readFileSync(path.join(dir,name),'utf8');
const json=(dir,name)=>JSON.parse(read(dir,name).replace(/^\uFEFF/,''));
const oldDir=path.join(prior,'review-final'),dir=path.join(root,'review-final');
const {applyPracticeDistractors,renderPracticeDistractors,matchDistractor}=require('./nonmath-practice-distractors.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const ledger=require('../docs/nonmath-practice-distractors-20261215.json');
const old=json(oldDir,'reviewed-pack.json'),pack=applyPracticeDistractors(old);
const saved=json(dir,'reviewed-pack.json');
const stable=p=>p.items.map(({key,bilingualContentSha256,topicCode,role,optionMetadata,distractorReviewSha256,existingValidator})=>
  [key,bilingualContentSha256,topicCode,role,optionMetadata,distractorReviewSha256,existingValidator.issues]);
assert.deepEqual(stable(saved),stable(pack));
assert.equal(saved.practiceDistractorsSha256,sha256(ledger.items));
assert.equal(read(dir,'ordinary-distractors.md'),renderPracticeDistractors(pack));
assert.deepEqual(pack.reviewSummary.distractors,{supplemented:325,questions:401,incorrectOptions:1203});
const rows=new Map(ledger.items.map(i=>[i.key,i]));
const index=new Map(pack.items.map(i=>[i.key,i]));
assert.equal(index.size,401);
const counts={physics:0,chemistry:0};
const optionNumbers=text=>text.match(/[+-]?\d+(?:\.\d+)?/g)??[];
for(const [n,item] of pack.items.entries()){
  const {key,existingValidator,optionMetadata,distractorReviewSha256,...rest}=item;
  const before=old.items[n],row=rows.get(key);
  assert.equal(item.formalPublicationAllowed,false);
  assert.equal(item.studentPublicationAllowed,false);
  assert.equal(item.humanReviewCompleted,false);
  assert.equal(item.engineeringTestOnly,true);
  const {zh,en}=item.localizations;
  assert.equal(sha256({en,zh}),item.bilingualContentSha256,key);
  assert.equal(zh.correctAnswer,en.correctAnswer,key);
  for(const fields of [zh,en])assert.deepEqual(fields.options.map(o=>o.id),[...'ABCD'],key);
  assert.deepEqual(zh.options.map(o=>optionNumbers(o.text)),en.options.map(o=>optionNumbers(o.text)),key);
  assert.deepEqual(optionMetadata.map(m=>m.optionId).sort(),[...'ABCD'].filter(c=>c!==item.body.correctAnswer));
  assert.equal(new Set(optionMetadata.map(m=>m.distractorIntent.trim())).size,3);
  for(const m of optionMetadata){
    assert.deepEqual(m.misconceptionTags,[m.distractorIntent]);
    if(row)assert.equal(row.misconceptions[m.optionId],m.distractorIntent);
  }
  if(row){
    counts[item.subject]++;
    assert.equal(distractorReviewSha256,sha256(row));
    assert.deepEqual({...rest,key,existingValidator:before.existingValidator},before);
  }else assert.deepEqual(item,before);
}
assert.deepEqual(counts,{physics:168,chemistry:157});
assert.equal(new Set(ledger.items.map(r=>r.topicCode)).size,35);
assert.equal((read(dir,'ordinary-distractors.md').match(/^### /gm)??[]).length,349);
// Blind check: can a reader reconstruct a unique option from column frequencies
// alone? Test its accuracy only after selecting it without the answer key.
function majorityClue(options){
  const rows=options.map(o=>o.text.split(/，|；|;|, |、| \/ /).map(s=>s.trim()));
  if(rows[0].length<2||rows.some(row=>row.length!==rows[0].length))return null;
  const winners=options.filter((_,n)=>rows[n].every((value,j)=>rows.filter(r=>r[j]===value).length>=3));
  return winners.length===1?winners[0].id:null;
}
const priority=['scope-p09','scope-ind-c10'];
for(const language of ['zh','en']){
  const hits=pack.items.filter(i=>majorityClue(i.localizations[language].options)===i.body.correctAnswer);
  assert.deepEqual(hits.map(i=>i.key),priority);
  assert.ok(hits.every(i=>i.aiReview.humanFocus&&i.designedDifficulty==='hard'));
}
assert.equal(pack.items.filter(i=>i.existingValidator.status==='passed').length,397);
const warnings=pack.items.flatMap(i=>i.existingValidator.issues.map(j=>[i.key,j.code,j.severity]));
assert.deepEqual(warnings,[
  ['p-mech-001-followup-03','explanation_missing_answer_reference','warning'],
  ['p-em-001-followup-03','physics_unit_mismatch','warning'],
  ['p-em-001-followup-08','physics_unit_mismatch','warning'],
  ['p-therm-001-followup-04','physics_unit_mismatch','warning']
]);
const draft=buildDraftImportPayload(pack);
for(const [file,obj] of [['draft-import-payload.json',draft.payload],['draft-import-bindings.json',draft.manifest]]){
  assert.deepEqual(json(dir,file),obj);
  assert.ok(read(dir,file)===read(oldDir,file)&&read(dir,file)===read(path.join(prior,'content-v3'),file),file+' changed');
  assert.doesNotMatch(read(dir,file),/"(?:optionMetadata|distractorIntent|misconceptionTags|misconceptions|distractorReviewSha256)"\s*:/);
}
const rawHash=crypto.createHash('sha256').update(read(dir,'draft-import-payload.json')).digest('hex');
const h=json(prior,'followup-matrix-http.json'),live=json(root,'all-options.json');
assert.equal(h.state,'pass');
assert.equal(live.httpRunId,h.runId);
assert.equal(live.contentSha256,rawHash);
assert.equal(h.contentSha256,rawHash);
assert.equal(live.formalPublicationAllowed,false);
assert.equal(live.state,'pass');
assert.equal(live.cases.length,280);
assert.equal(new Set(live.cases.map(c=>c.sessionId)).size,280);
const ids=new Map(h.verifiedInventory.map(q=>[q.questionId,q]));
const prev=new Map(old.items.map(i=>[i.key,i]));
let correct=0,wrong=0,addedMatches=0;
const coverage=new Set();
for(const c of live.cases){
  assert.ok(['zh','en'].includes(c.language)&&[...'ABCD'].includes(c.choice));
  assert.equal(c.results.length,c.keys.length);
  assert.equal(c.results.filter(q=>q.isCorrect).length,c.correct);
  for(const [n,q] of c.results.entries()){
    const {key,topicCode}=ids.get(q.id),original=prev.get(key);
    assert.equal(key,c.keys[n]);
    assert.equal(original.topicCode,topicCode);
    assert.ok(c.topic.endsWith('-'+topicCode.toLowerCase()));
    const localized=original.localizations[c.language];
    assert.equal(q.selected,c.choice);
    assert.equal(q.isCorrect,q.selected===localized.correctAnswer);
    coverage.add([key,c.language,q.selected].join('/'));
    const result=matchDistractor(index,{key,bilingualContentSha256:original.bilingualContentSha256,language:c.language,selected:q.selected});
    if(q.isCorrect){
      assert.equal(result,null);
      correct++;
    }else{
      const row=rows.get(key);
      const expected=row?row.misconceptions[q.selected]:original.optionMetadata.find(m=>m.optionId===q.selected).distractorIntent;
      assert.deepEqual(result,{optionId:q.selected,text:localized.options.find(o=>o.id===q.selected).text,possibleMisconception:expected});
      if(row)addedMatches++;
      wrong++;
    }
  }
}
assert.deepEqual([coverage.size,correct,wrong,addedMatches],[3208,802,2406,1950]);
// Adaptive reports use selectedAnswer, whereas topic sessions return selected.
const mixed=json(root,'agent-mixed.json');
assert.equal(mixed.state,'pass');
assert.equal(mixed.httpRunId,h.runId);
assert.equal(mixed.contentSha256,rawHash);
assert.equal(mixed.formalContentApproved,false);
assert.equal(mixed.cases.length,70);
assert.deepEqual(mixed.verifiedInventory.sort((a,b)=>a.questionId-b.questionId),h.verifiedInventory.sort((a,b)=>a.questionId-b.questionId));
const matched={diagnostic:0,first:0,second:0};
for(const language of ['zh','en']){
  const cases=mixed.cases.filter(c=>c.language===language);
  assert.deepEqual(cases.map(c=>c.topicCode).sort(),pack.capacity.map(t=>t.code).sort());
  for(const c of cases){
    assert.equal(new Set([...c.diagnostic,...c.first,...c.second].map(q=>q.id)).size,30);
    for(const stage of Object.keys(matched)){
      const diagnostic=stage==='diagnostic';
      assert.equal(c[stage].length,diagnostic?20:5);
      if(!diagnostic)assert.equal(c[stage].filter(q=>q.isCorrect).length,2);
      for(const q of c[stage]){
        const original=prev.get(ids.get(q.id).key);
        if(diagnostic)assert.equal(original.role,'primary_candidate');
        else assert.equal(original.topicCode,c.topicCode);
        const {key,bilingualContentSha256}=original;
        assert.equal(q.isCorrect,q.selectedAnswer===original.localizations[language].correctAnswer);
        if(diagnostic)assert.equal(q.isCorrect,original.topicCode!==c.topicCode);
        const hit=matchDistractor(index,{key,bilingualContentSha256,language,selected:q.selectedAnswer});
        if(q.isCorrect)assert.equal(hit,null);
        else{
          matched[stage]++;
          assert.equal(hit.optionId,q.selectedAnswer);
          assert.equal(hit.text,original.localizations[language].options.find(o=>o.id===q.selectedAnswer).text);
          assert.ok(hit.possibleMisconception);
        }
      }
    }
  }
}
assert.deepEqual(matched,{diagnostic:80,first:210,second:210});
const row=ledger.items[0],item=index.get(row.key);
const sample={key:row.key,bilingualContentSha256:row.bilingualContentSha256,language:'zh',selected:Object.keys(row.misconceptions)[0]};
for(const change of [{key:'unknown'},{language:'unknown'},{bilingualContentSha256:'stale'},{selected:'E'},{selected:null},{selected:''}]){
  assert.equal(matchDistractor(index,{...sample,...change}),null);
}
const copy=structuredClone(item),shuffled=new Map([[copy.key,copy]]);
assert.equal(matchDistractor(new Map([[row.key,prev.get(row.key)]]),sample),null);
assert.equal(matchDistractor(new Map([[row.key,{...item,key:'different'}]]),sample),null);
copy.optionMetadata.reverse();
assert.deepEqual(matchDistractor(shuffled,sample),matchDistractor(index,sample));
copy.optionMetadata.push(copy.optionMetadata.at(-1));
assert.equal(matchDistractor(shuffled,sample),null);
for(const mutate of [
  r=>r.items.pop(),r=>r.items.push(row),r=>{r.formalPublicationAllowed=true;},
  r=>{r.items[0].answer='D';},r=>{r.items[0].topicCode='wrong';},
  r=>{r.items[0].misconceptions[row.answer]='指向正确答案';},
  r=>{r.items[0].misconceptions.A=' ';},r=>{r.items[0].misconceptions.A=row.misconceptions.B;},
  r=>{r.items[0].misconceptions.A+='变更';}
]){
  const modified=structuredClone(ledger);
  mutate(modified);
  assert.throws(()=>applyPracticeDistractors(old,modified));
}
for(const language of ['zh','en']){
  const stale=structuredClone(item);
  stale.localizations[language].options.reverse();
  assert.equal(matchDistractor(new Map([[item.key,stale]]),sample),null);
  assert.throws(()=>applyPracticeDistractors({...old,items:old.items.map(i=>i.key===row.key?{...i,localizations:stale.localizations}:i)}));
}
console.log(JSON.stringify({state:'pass',counts,addedMatches,correct,wrong,sessions:live.cases.length,coverage:coverage.size,
  adaptiveCases:mixed.cases.length,matched,warnings:warnings.length,priority,studentImportUnchanged:true,contentSha256:rawHash,formalPublicationAllowed:false}));
