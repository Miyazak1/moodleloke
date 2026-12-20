'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {buildReviewedBaseline,questionSignature}=require('./build-nonmath-followup-expansion.cjs');
const {replaceRestrictedSlots,applyScopeReview}=require('./nonmath-independent-slots.cjs');
const {screenWording,verifyEvidence}=require('./nonmath-review-evidence.cjs');
const {isOrdinaryPracticeOnlyQuestion,isIndependentVerificationQuestion}=require('../backend/src/csca-special-practice/student-question-eligibility');
const review=require('../docs/nonmath-scope-review-20261215.json');
const arg=k=>process.argv.find(s=>s.startsWith(k+'='))?.slice(k.length+1);
const sourceBank=arg('--source-bank');
const parent=buildReviewedBaseline({basePack:arg('--base-pack'),sourceBank});
const prior=replaceRestrictedSlots(parent,questionSignature);
const pack=applyScopeReview(prior,questionSignature);
const focus=pack.items.filter(i=>i.scopeReview);
const byKey=new Map(focus.map(i=>[i.scopeReview.previousKey,i]));
const changed=focus.filter(i=>i.scopeReview.action==='replace');
assert.equal(focus.length,27);
assert.equal(changed.length,24);
assert.equal(new Set(focus.map(i=>i.topicCode)).size,16);
assert.equal(pack.items.length,401);
assert.equal(pack.items.filter(isOrdinaryPracticeOnlyQuestion).length,349);
assert.equal(pack.arithmeticChecks,94);
assert.equal(pack.items.filter(i=>i.aiReview.humanFocus).length,4);
assert.equal(pack.replacements.length,58);
for(const [index,i] of pack.items.entries()){
  const old=prior.items[index];
  assert.ok(i.engineeringTestOnly&&!i.studentPublicationAllowed&&!i.independentHumanApproved&&!i.humanReviewCompleted);
  assert.equal(i.formalPublicationAllowed,false);
  assert.equal(i.studentCalibrated,false);
  assert.deepEqual(i.technicalHolds,[]);
  for(const k of ['slot','subject','topicCode','role','designedDifficulty'])assert.equal(i[k],old[k]);
  if(i.role!=='ordinary_practice_followup'){
    assert.equal(i.existingValidator.status,'passed');
    assert.equal(i.optionMetadata.length,3);
  }
  if(!i.scopeReview){
    if(i.distractorReviewSha256){
      assert.deepEqual(i.localizations,old.localizations);
      assert.equal(i.bilingualContentSha256,old.bilingualContentSha256);
    }else assert.deepEqual(i,old);
    continue;
  }
  assert.ok(old.aiReview.humanFocus);
  assert.equal(old.key,i.scopeReview.previousKey);
  assert.equal(i.existingValidator.status,'passed',i.key);
  assert.deepEqual(i.optionMetadata.map(m=>m.optionId).sort(),[...'ABCD'].filter(k=>k!==i.body.correctAnswer));
  assert.equal(i.body.correctAnswer,old.body.correctAnswer);
  assert.equal(i.body.correctAnswer,i.localizations.zh.correctAnswer);
  assert.equal(Boolean(i.aiReview.humanFocus),i.designedDifficulty==='hard');
  if(i.scopeReview.action==='retain'){
    assert.deepEqual(i.localizations,old.localizations);
    assert.deepEqual(i.source,old.source);
    assert.equal(i.key,old.key);
  }else{
    assert.notEqual(i.bilingualContentSha256,old.bilingualContentSha256);
    assert.equal(i.source.kind,'independent_syllabus_editorial');
    assert.ok(!i.source.file&&!i.source.parentSource);
  }
  if(i.role==='ordinary_practice_followup'){
    assert.ok(isOrdinaryPracticeOnlyQuestion(i));
    assert.ok(!isIndependentVerificationQuestion({questionType:'single-choice',...i.body,localizations:i.localizations}));
  }
}
for(const subject of ['physics','chemistry']){
  const items=pack.items.filter(i=>i.subject===subject&&i.role==='primary_candidate');
  assert.equal(changed.filter(i=>i.subject===subject).length,12);
  assert.equal(items.length,20);
  assert.deepEqual([...'ABCD'].map(id=>items.filter(i=>i.body.correctAnswer===id).length),[5,5,5,5]);
  assert.equal(new Set(items.map(i=>i.topicCode)).size,subject==='physics'?18:17);
}
for(const mutate of [r=>r.items.pop(),r=>r.items[0].anchor='波速',r=>r.items[0].level='basic',r=>r.items[0].priorSha256='',
  r=>r.items[0].zh[1].reverse(),r=>r.items[0].en[2]+=' Other',r=>r.items[0].answer='B',r=>r.humanReviewCompleted=true]){
  const modified=structuredClone(review);
  mutate(modified);
  assert.throws(()=>applyScopeReview(prior,questionSignature,modified));
}

// Match answer text independently in both languages. Quantities are bound to the reviewed stems.
const checked=new Set();
function answer(key,zh,en=zh){
  const i=byKey.get(key);
  assert.ok(!checked.has(key));
  for(const [language,text] of Object.entries({zh,en})){
    const body=i.localizations[language];
    assert.deepEqual(body.options.filter(o=>o.text===text).map(o=>o.id),[body.correctAnswer],key+' '+language);
  }
  checked.add(key);
}
const forceRatio=3,radiusRatio=2*forceRatio;
answer('p09',radiusRatio+' 倍，'+forceRatio+' 倍，向下',radiusRatio+', '+forceRatio+', downward');
const reversal=4/(6/6),east=4*reversal/2,west=(6-reversal)*2/2;
answer('p21','向东 '+(east-west)+' m，'+(east+west)+' m',(east-west)+' m east, '+(east+west)+' m');
answer('p23',((6/(5-1))*(8/2)).toFixed(1)+' m/s');
const z=[-2,1,2].map(charge=>10+charge);
assert.ok(z[1]<z[2]&&Math.max(...z)===z[2]);
answer('ind-c10',(z[0]-2)+'，Y，Z²⁺',(z[0]-2)+', Y, Z²⁺');
function permutations(a){return a.length?a.flatMap(x=>permutations(a.filter(y=>x!==y)).map(rest=>[x,...rest])):[[]];}
const recorded=[[1,1,0],[0,1,0],[0,0,0]];
// A single positive test per pure gas. Columns are litmus, splint, limewater.
const possibilities=permutations([0,1,2]).filter(order=>
  recorded.reduce((n,row,k)=>n+row.filter((bit,col)=>bit!==Number(col===order[k])).length,0)===2);
assert.deepEqual(possibilities,[[0,1,2]]);
answer('ind-c15','氨气、氧气、二氧化碳；丙的石灰水记录','Ammonia, oxygen, carbon dioxide / limewater for Z');
const factor=10**(5-3);
answer('c-basic-003-followup-10',factor+' 倍',String(factor));
const totalTime=(25/5+1)/2;
answer('p-mech-001-followup-05',5*totalTime**2+' m');
const force=.20*(-4-6)/.05;
assert.ok(force<0);
answer('p-mech-003-followup-03','向左 '+(-force)+' N',(-force)+' N left');
answer('p-em-001-followup-06','+'+(12-2-4)+' μC');
answer('p-em-002-followup-03',12/8+' A');
const radii=[2,5].join('/');
answer('p-em-003-followup-09',radii+' 倍',radii);
answer('p-em-004-followup-01',(.080-6*.20/40).toFixed(3)+' Wb');
const length=1.2/(.5*4),rod=length.toFixed(2)+' m',emf=(.5*length*2).toFixed(2)+' V';
answer('p-em-004-followup-05',rod+'，'+emf,rod+', '+emf);
const allowed=[2,5].map(level=>level-0);
const resonant=[4,2,1,3].filter(energy=>allowed.includes(energy));
assert.equal(resonant.length,1);
answer('p-modern-002-followup-02',resonant[0]+' eV');
const derived=checked.size;

answer('ind-p15','相消干涉、衍射、偏振','Destructive interference, diffraction, polarization');
answer('c07','甲是羧酸，乙是酯，两者分子式相同','X is a carboxylic acid and Y is an ester with the same molecular formula as X');
answer('c12','甲增大，乙减小','Increases in X, decreases in Y');
answer('pf02','沿负方向，速率减小','Negative direction, decreasing speed');
answer('c-matter-004-followup-01','Ag⁺ 与 Cl⁻','Ag⁺ and Cl⁻');
answer('c-matter-004-followup-03','Cu²⁺');
answer('c-exp-001-followup-01','冷凝管','Condenser');
answer('c-exp-001-followup-09','无法确认各瓶的物质身份','The identity of each liquid is uncertain');
answer('c-exp-001-followup-10','容易着火','It readily catches fire');
answer('c-exp-002-followup-05','大量气体进入了水溶液','Much of the gas dissolved in water');
answer('c-exp-002-followup-06','样品能支持燃烧，不能由此确定纯度','The sample supports combustion but its purity is undetermined');
answer('p-em-001-followup-07','沿电场线箭头指向的切线方向','The tangent to the field line in the direction of its arrow');
answer('p-opt-002-followup-08','衍射','Diffraction');
assert.equal(checked.size,27);

const corpus={items:prior.items.concat(parent.items.filter(i=>!prior.items.some(j=>j.key===i.key)))};
const {flags,bankSize,paperQuestions}=screenWording(corpus,changed,sourceBank,parent);
assert.deepEqual(flags.map(f=>[f.key,f.lang,f.id,f.choices]),[
  ['scope-ind-c15','en','ind-c15',false],
  ['scope-p-mech-001-followup-05','en','pf03',false],
  ['scope-p-em-002-followup-03','en','p08',false],
  ['scope-p-em-004-followup-05','en','p-em-004-followup-05',false],
  ['scope-p-em-004-followup-05','zh','p-em-004-followup-05',false]
]);
function evidence(root){
  const path=require('node:path');
  const read=f=>fs.readFileSync(path.join(root,f),'utf8');
  const result=verifyEvidence(root,pack,{browserCases:32,reviewDir:'review-final',reviewKeys:focus.map(i=>i.key),
    requiredKeys:focus.filter(i=>i.topicCode!=='C-BASIC-003').map(i=>i.key),
    expectedSample:['P-MECH-001','P-EM-003','P-OPT-002','C-MATTER-002','C-THEORY-001','C-THEORY-003','C-EXP-002','C-EXP-001']});
  const {renderBilingualReview}=require('./build-nonmath-bilingual-review.cjs');
  assert.equal(read('review-final/scope-bilingual.md'),renderBilingualReview({...pack,items:focus}));
  assert.equal(read('review-final/diagnostic-bilingual.md'),renderBilingualReview({...pack,items:pack.items.filter(i=>i.role!=='ordinary_practice_followup')}));
  const http=JSON.parse(read('followup-matrix-http.json')),extra=JSON.parse(read('scope-extra-batches.json'));
  assert.equal(extra.state,'pass');
  assert.equal(extra.contentSha256,http.contentSha256);
  assert.equal(extra.httpRunId,http.runId);
  assert.equal(extra.cases.length,18);
  const inventory=new Map(http.verifiedInventory.map(i=>[i.questionId,i]));
  for(const lang of ['en','zh']){
    const runs=http.cases.filter(c=>c.language===lang);
    const all=runs.flatMap(c=>[...c.diagnosticIds,...c.firstBatchIds,...c.secondBatchIds]);
    const supplemental=extra.cases.filter(c=>c.language===lang);
    assert.equal(supplemental.length,9);
    for(const c of supplemental){
      const prior=runs.find(r=>r.nextRoundId===c.previousRoundId);
      assert.equal(prior.topicCode,c.topicCode);
      assert.equal(c.correct,c.ids.length);
      assert.equal(c.correct,prior.freshAfterDiagnostic-10);
      for(const id of c.ids){
        assert.equal(inventory.get(id).topicCode,c.topicCode);
        assert.ok(!all.includes(id));
        all.push(id);
      }
    }
    assert.deepEqual([...new Set(all)].sort(),[...inventory.keys()].sort());
  }
  return {...result,extraCases:extra.cases.length,allAdaptivePerLanguage:inventory.size};
}
const root=arg('--evidence-root');
console.log(JSON.stringify({state:'pass',focus:focus.length,changed:changed.length,derived,concepts:checked.size-derived,
  bankSize,paperQuestions,similarPairs:flags.length,formalPublicationAllowed:false,evidence:root?evidence(root):undefined}));
