'use strict';
// Reproduce the seven previous findings, then verify the revised content and actual student sessions.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {expand,review}=require('./build-chemistry-review-seven.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {verifyJourneyEvidence}=require('./nonmath-three-sets-test-helpers.cjs');
const {renderPackFields}=require('./nonmath-diagnostic-review-pack-test.cjs');
const {matchDistractor}=require('./nonmath-practice-distractors.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const arg=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3);
const base=arg('base'),root=arg('evidence-root');
const parent=JSON.parse(fs.readFileSync(path.join(base,'reviewed-pack.json')));
const pack=expand(base);
const expected=new Map([
  ['c05',['B','C-BASIC-005','primary_candidate']],
  ['ind-c26',['B','C-BASIC-004','reserve']],
  ['c-basic-002-followup-06',['A','C-BASIC-002']],
  ['c-matter-001-followup-06',['D','C-MATTER-001']],
  ['c-matter-002-followup-05',['C','C-MATTER-002']],
  ['c-matter-002-followup-03',['A','C-MATTER-002']],
  ['c-theory-002-followup-06',['C','C-THEORY-002']]
]);
const sampleTopics=[...new Set([...expected.values()].map(v=>v[1]))].sort();
const {keys,before,after,rowsSha256}=pack.chemistryReview;
assert.deepEqual(keys,[...expected.keys()]);
assert.equal(rowsSha256,'8961fe8a7d8548a483f94de9cf7d7b12cb47727bc0af67453a9b79219ddf339d');
assert.equal(before.length,7);
assert.deepEqual(after,[]);
assert.deepEqual(parent.subjects,pack.subjects);
assert.deepEqual(parent.capacity,pack.capacity);
const index=new Map(pack.items.map(q=>[q.key,q]));
const edits=keys.map(k=>index.get(k));
assert.equal(index.size,577);
let count=0;
for(const [n,q] of pack.items.entries()){
  const prior=parent.items[n];
  if(!expected.has(q.key)){
    assert.deepEqual(q,prior);
    continue;
  }
  count++;
  const [answer,code,role='ordinary_practice_followup']=expected.get(q.key);
  assert.deepEqual([q.body.correctAnswer,q.topicCode,q.role],[answer,code,role]);
  for(const field of ['subject','key','designedDifficulty','role','slot','source','optionMetadata',
    'studentCalibrated','engineeringTestOnly','formalPublicationAllowed','studentPublicationAllowed','humanReviewCompleted']){
    assert.deepEqual(q[field],prior[field],q.key+' '+field);
  }
  assert.ok(q.engineeringTestOnly&&!q.formalPublicationAllowed&&!q.humanReviewCompleted);
  assert.equal(q.studentPublicationAllowed,false);
  assert.equal(q.aiReview.humanFocus,null);
  assert.deepEqual(q.technicalHolds,[]);
  assert.deepEqual(q.existingValidator.issues,[]);
  assert.deepEqual(q.body,q.localizations.en);
  assert.equal(q.draftContentSha256,sha256(q.body));
  assert.equal(q.aiReview.parentBilingualSha256,prior.bilingualContentSha256);
  assert.equal(q.revision.parentSourceRevisionId,prior.structuredSourceRevision.sourceQuestionRevisionId);
  assert.notEqual(q.structuredSourceRevision.sourceQuestionRevisionId,q.revision.parentSourceRevisionId);
  assert.equal(q.bilingualContentSha256,sha256({en:q.body,zh:q.localizations.zh}));
  assert.ok(q.bilingualChecks.protectedNotationExact);
  if(role==='ordinary_practice_followup'){
    const meta=q.localizations._reviewMetadata.externalImport;
    assert.equal(meta.contentSha256,q.draftContentSha256);
    assert.ok(!meta.answerRecomputed&&!meta.contentReviewed&&meta.publicationScope==='ordinary_practice_only');
  }
  for(const language of ['zh','en']){
    const old=prior.localizations[language],body=q.localizations[language];
    assert.equal(body.correctAnswer,answer);
    assert.equal(old.correctAnswer,answer);
    assert.notEqual(old.explanation,body.explanation);
    assert.ok(body.explanation.endsWith(language==='zh'?'选 '+answer+'。':'Choose '+answer+'.'));
    if(q.key!=='c-basic-002-followup-06')assert.equal(body.prompt,old.prompt);
    else assert.match(body.prompt,language==='zh'?/题设指定的唯一产物/:/sole product/);
    for(const [j,o] of body.options.entries()){
      const priorText=old.options[j].text;
      assert.equal(o.id,old.options[j].id);
      assert.equal(q.key==='ind-c26'?o.text.replace('n = ','').replace('m = ',''):o.text,priorText);
      const request={key:q.key,language,selected:o.id};
      assert.equal(matchDistractor(index,{...request,bilingualContentSha256:prior.bilingualContentSha256}),null);
      const result=matchDistractor(index,{...request,bilingualContentSha256:q.bilingualContentSha256});
      if(o.id===answer)assert.equal(result,null);
      else {
        assert.equal(result.text,o.text);
        assert.equal(result.possibleMisconception,prior.optionMetadata.find(m=>m.optionId===o.id).distractorIntent);
      }
    }
  }
}
assert.equal(count,7);
assert.equal(fs.readFileSync(path.join(__dirname,'../docs/chemistry-review-seven-bilingual-20261216.md'),'utf8')
  .replace(/\r\n/g,'\n').trimEnd(),review(pack).trimEnd());

// Calculate from the quantities in the question, independently of the option letters.
const n1=100*2.40/(8.314*300),n2=n1-.025;
const volume=(n2*8.314*400/120).toFixed(2)+' L';
const salt=12/120,water=(24.6-12)/18;
const n=Math.round(water/salt);
assert.ok(Math.abs(water/salt-n)<1e-10);
const mass=(49.2/(120+n*18)*(120+18)).toFixed(1)+' g';
for(const lang of ['zh','en']){
  const items=edits.map(i=>({...i,body:i.localizations[lang]}));
  assert.equal(renderPackFields({items}),42);
  const zh=lang==='zh';
  const [gas,hydrate,iron,oxide,ester,alcohol,copper]=items.map(i=>i.body);
  function unique(body,test){
    assert.deepEqual(body.options.filter(o=>test(o.text)).map(o=>o.id),[body.correctAnswer]);
  }
  unique(gas,s=>s===volume);
  assert.ok(gas.explanation.includes(volume)&&gas.explanation.includes(n2.toFixed(6)));
  unique(hydrate,s=>s==='n = '+n+(zh?'，':', ')+'m = '+mass);
  assert.ok(hydrate.explanation.includes('= '+n+'.')||hydrate.explanation.includes('= '+n+'。'));
  assert.ok(hydrate.explanation.includes(mass));
  unique(iron,s=>{
    const [a,b,c]=s.split(';').map(Number);
    return a===2*c&&2*b===3*c&&[a,b,c].every(x=>Number.isInteger(x)&&x>0)&&c===2;
  });
  unique(oxide,s=>s==='CaO');
  unique(ester,s=>s===(zh?'水':'Water'));
  unique(alcohol,s=>s==='CH3CH2OH');
  unique(copper,s=>s===(zh?'含可移动的离域电子':'It contains mobile delocalized electrons'));
}
console.log('PASS 7 prior issues reproduced, zero issues across 562 localized chemistry records');
console.log('PASS 7 bilingual answers, 21 distractor notes, 84 rendered fields, 570 unchanged questions');
if(root){
  const read=name=>JSON.parse(fs.readFileSync(path.join(root,'content-v3',name+'.json')));
  const snap=read('reviewed-pack');
  for(const [idx,item] of pack.items.entries()){
    if(!expected.has(item.key))continue;
    const result=snap.items[idx].existingValidator;
    assert.equal(new Date(result.checkedAt).toISOString(),result.checkedAt);
    result.checkedAt=item.existingValidator.checkedAt;
  }
  assert.equal(sha256(snap),sha256(pack));
  const {payload,manifest}=buildDraftImportPayload(pack);
  const report=read('chemistry-seven-checks');
  assert.deepEqual(report,{...pack.chemistryReview,screening:{flags:[],paperQuestions:228,bankSize:273},
    unchanged:570,contentSha256:sha256(payload),formalPublicationAllowed:false});
  const {h,byId,mixed,ui,options}=verifyJourneyEvidence({pack,payload,manifest,sampleTopics,subject:'chemistry'});
  const revised=new Map([...byId].filter(([,q])=>expected.has(q.key)));
  assert.equal(revised.size,7);
  let compared=0;
  for(const run of ui.cases){
    const ids=[...run.diagnosticIds,...run.firstBatchIds,...run.secondBatchIds,...run.thirdBatchIds];
    const expectedReports=ids.filter(id=>revised.has(id)).map(id=>revised.get(id).key);
    assert.deepEqual([...run.verifiedReports].sort(),expectedReports.sort(),run.key+' report contents');
    compared+=expectedReports.length;
  }
  assert.equal(compared,48);
  assert.equal(ui.cases.reduce((n,run)=>n+run.revisedViews.length,0),52);
  for(const [id,q] of revised){
    for(const language of ['zh','en']){
      const match=c=>c.language===language&&c.topicCode===q.topicCode;
      const c=h.cases.find(match),d=mixed.cases.find(match);
      const diagnostic=q.role==='primary_candidate';
      for(const group of [c.diagnosticIds.concat(c.firstBatchIds,c.secondBatchIds,c.thirdBatchIds),
        d.diagnostic.concat(d.first,d.second,d.third).map(i=>i.id)]){
        assert.ok(group.includes(id));
        assert.equal(group.indexOf(id)<20,diagnostic);
      }
      const choices=options.cases.filter(a=>a.language===language).flatMap(a=>a.results)
        .filter(i=>i.id===id).map(i=>i.selected).sort();
      assert.deepEqual(choices,[...'ABCD']);
      for(const width of [393,1440]){
        const run=ui.cases.find(x=>match(x)&&x.width===width);
        const views=run.revisedViews.filter(v=>v.id===id);
        const phases=diagnostic?['diagnostic']:['prompt','solution'];
        assert.deepEqual(views.map(v=>v.phase),phases.map(s=>q.key+'-'+s));
        for(const v of views){
          assert.ok(v.width===width&&v.document<=width+1);
          assert.ok(fs.statSync(path.join(root,run.key+'-'+v.phase+'.png')).size>1000);
        }
      }
    }
  }
  console.log('PASS all seven reached in both languages and both viewports, 56 answer submissions, 48 report entries, 52 targeted screenshots');
}
