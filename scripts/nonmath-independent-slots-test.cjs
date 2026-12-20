'use strict';
// Editorial cross-checks for the independently written 2026-12-15 replacements.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {buildReviewedBaseline,questionSignature}=require('./build-nonmath-followup-expansion.cjs');
const {replaceRestrictedSlots}=require('./nonmath-independent-slots.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {isOrdinaryPracticeOnlyQuestion}=require('../backend/src/csca-special-practice/student-question-eligibility');
const ledger=require('../docs/nonmath-independent-bilingual-20261215.json');
const arg=k=>process.argv.find(s=>s.startsWith(k+'='))?.slice(k.length+1);
const sourceBank=arg('--source-bank'),basePack=arg('--base-pack');
const base=buildReviewedBaseline({basePack,sourceBank});
const pack=replaceRestrictedSlots(base,questionSignature);
const fresh=pack.items.filter(i=>i.source.kind==='independent_syllabus_editorial');
const bySlot=new Map(fresh.map(i=>[i.key.slice(4),i]));
assert.equal(fresh.length,37);
assert.equal(pack.items.filter(i=>isOrdinaryPracticeOnlyQuestion(i)).length,349);
assert.equal(pack.items.filter(i=>i.aiReview.humanFocus&&i.role==='ordinary_practice_followup').length,19);
for(const [index,item] of pack.items.entries()){
  const old=base.items[index];
  assert.ok(!item.aiReview.needsDiagnosticUseReview&&!item.aiReview.needsPaperUseReview);
  assert.ok(item.engineeringTestOnly&&!item.studentCalibrated);
  for(const flag of ['formalPublicationAllowed','studentPublicationAllowed','humanReviewCompleted','independentHumanApproved'])assert.equal(item[flag],false);
  assert.equal(isOrdinaryPracticeOnlyQuestion(item),item.role==='ordinary_practice_followup');
  assert.deepEqual(item.technicalHolds,[]);
  if(!old.aiReview.needsDiagnosticUseReview&&!old.aiReview.needsPaperUseReview){
    assert.deepEqual(item,old);
    continue;
  }
  for(const k of ['role','subject','topicCode','designedDifficulty','slot'])assert.equal(item[k],old[k]);
  assert.equal(item.key,'ind-'+old.key);
  assert.ok(!item.source.file&&!item.source.parentSource);
  assert.deepEqual(item.existingValidator.issues,[]);
  assert.notEqual(item.semanticIdentity,old.semanticIdentity);
  assert.equal(item.optionMetadata.length,3);
  assert.equal(item.aiReview.reviewRecordSha256,sha256(ledger.items.find(r=>r.slot===old.key)));
}
for(const [subject,counts] of [['physics',[12,3,0]],['chemistry',[14,3,5]]]){
  const changed=fresh.filter(i=>i.subject===subject);
  assert.deepEqual(['primary_candidate','reserve','ordinary_practice_followup'].map(r=>changed.filter(i=>i.role===r).length),counts);
  const primary=pack.items.filter(i=>i.subject===subject&&i.role==='primary_candidate');
  assert.deepEqual([...'ABCD'].map(k=>primary.filter(i=>i.body.correctAnswer===k).length),[5,5,5,5]);
  assert.equal(new Set(primary.map(i=>i.topicCode)).size,subject==='physics'?18:17);
}
// Recompute from the quantities in the new stems and match the actual displayed
// options in both languages, independently of the stored letter and explanation.
const solved=new Set();
function solve(slot,zh,en=zh){
  const item=bySlot.get(slot);
  assert.ok(!solved.has(slot));
  for(const [lang,text] of Object.entries({en,zh})){
    const fields=item.localizations[lang];
    const matches=fields.options.filter(o=>o.text===text);
    assert.equal(matches.length,1,slot+' '+lang+' expected '+text);
    assert.equal(matches[0].id,fields.correctAnswer,slot+' '+lang);
  }
  solved.add(slot);
}
function pair(slot,x,y){solve(slot,x+'，'+y,x+', '+y);}
function permutations(a){return a.length?a.flatMap(x=>permutations(a.filter(y=>x!==y)).map(rest=>[x,...rest])):[[]];}
const dx=-2-(-7);
solve('p01','向东 '+dx+' m',dx+' m east');
solve('p04',Math.sqrt(2*(2*10*1.8-4*3)/300).toFixed(2)+' m');
const radius=Math.sqrt(9);
pair('p05',(radius-1)+'R',radius+'√'+radius+' T₀');
solve('p06',((6-(-6))/2)+' cm');
solve('p10',(2*20*.5*.2*.1/((.4+.1)/.5)).toFixed(2)+' V');
const pressure=120*450/300;
pair('p12',pressure+' kPa',(2*pressure/120).toFixed(1)+' L');
const angle=90-Math.asin(Math.sin(Math.PI/6)/1.5)*180/Math.PI;
assert.ok(angle>Math.asin(1/1.5)*180/Math.PI);
solve('p14',angle.toFixed(1)+'°，发生全反射',angle.toFixed(1)+'°, total internal reflection');
const order=Array.from({length:10},(_,i)=>i+1).find(m=>m*480%600===0);
const orders=[order,order*480/600,(order*1.2).toFixed(1)+' mm'];
solve('p15',orders.join('，'),orders.join(', '));
const gap=18+3*4-2*4**2/2;
assert.ok(gap>0);
const t=4+gap/(2*4-3);
pair('p19',t.toFixed(1)+' s',(18+3*t).toFixed(1)+' m');
const friction=.40*2*10;
pair('p20',(2+3)*friction+'/3 N',friction+'/3 m/s²');
solve('p24',(45-15-(-10))+' J');
solve('p25',(2*1.6-1.2).toFixed(1)+' N');
pair('c02',2*3+' mol',2*3*2+' mol');
const bottles=permutations(['NaCl','Na2CO3','Ba(NO3)2']).filter(([x,y])=>y==='Na2CO3'&&x==='Ba(NO3)2');
assert.equal(bottles.length,1);
solve('c09',bottles[0][2]+'，Ba²⁺ 与 CO₃²⁻',bottles[0][2]+', Ba²⁺ and CO₃²⁻');
const numbers=[-2,1,2].map(q=>10+q);
const radii=['X²⁻','Y⁺','Z²⁺'].map((symbol,i)=>({symbol,z:numbers[i]})).sort((a,b)=>a.z-b.z).map(i=>i.symbol).join(' > ');
solve('c10',numbers.join('，')+'；'+radii,numbers.join(', ')+'; '+radii);
solve('c13',(.020*2/.01)+'∶'+(.010*3/.01));
const salt=48.70-43.30-.40;
pair('c14',salt.toFixed(2)+' g',(30.20-(50.20-50)+salt).toFixed(2)+' g');
const gases=permutations(['ammonia','oxygen','carbon dioxide']).filter(([x,y,z])=>
  [x==='ammonia',y==='oxygen',z==='oxygen',z==='carbon dioxide'].filter(Boolean).length===3);
assert.equal(gases.length,1);
const names={ammonia:'氨气',oxygen:'氧气','carbon dioxide':'二氧化碳'};
solve('c15',gases[0].map(x=>names[x]).join('、'),gases[0].join(', ').replace(/^a/,'A'));
const feed=40/.8;
pair('c17',feed-40+' t',feed+' t');
const b=4,c=3,d=b,oxygen=2*d-b;
pair('c19','Fe'+'₀₁₂₃₄'[c]+'O'+'₀₁₂₃₄'[oxygen],1+b+c+d);
solve('c20',(200*12*(150-50)/150/(150-50+60))+'%');
solve('c24',Math.round(300*(.30-.20)/(.50-.20))+' mL');
solve('c25','Na⁺ 与 Cl⁻，1∶1','Na⁺ and Cl⁻, 1∶1');
const n=(24.6-12)/18/(12/120);
pair('c26',Math.round(n),(49.2/(120+18*n)*(120+18)).toFixed(1)+' g');
const derived=solved.size;
// Conceptual answers are explicitly bound to their bilingual meaning.

solve('p11','使它们相互靠近','Pull them toward each other');
solve('p16','每秒逸出的光电子已全部被收集','All photoelectrons emitted per second are collected');
solve('p26','向右上升且过原点','Rising through the origin');
solve('c01','升华，属于物理变化','Sublimation, a physical change');
solve('c06','SO2');
solve('c11','萘分子之间的作用力','Attractions between naphthalene molecules');
solve('c16','用合适的滤纸过滤','Filter with suitable filter paper');
solve('c18','只有一种化合物，三种物态中的分子种类相同','There is one compound with the same molecular species in all three phases');
solve('cf01','只含一种元素的混合物','A mixture containing one element');
solve('cf02','盐','Salt');
solve('cf03','燃烧时蜡转化为二氧化碳和水','Burning converts wax into carbon dioxide and water');
solve('cf04','氦原子','Helium atoms');
solve('cf05','MgO');
assert.equal(solved.size,37);
const manual=fs.readFileSync(require.resolve('../docs/nonmath-independent-human-review-20261215.md'),'utf8')
  .split(/\r?\n/).filter(line=>/^\| (?:ind-)?[pc][a-z0-9-]+ · /.test(line));
assert.equal(manual.length,71);
for(const i of pack.items.filter(i=>i.role!=='ordinary_practice_followup'||i.aiReview.humanFocus)){
  const row=manual.find(r=>r.startsWith('| '+i.key+' · '+i.topicCode+' · '));
  const zh=i.localizations.zh;
  const answer=zh.options.find(o=>o.id===zh.correctAnswer);
  assert.ok(row&&row.includes('| '+answer.id+'　'+answer.text+' | '),i.key);
}

// Compare to local material only, including retired rows, in both languages.
// Trigram scores flag wording for inspection and cannot determine rights or novelty.
const {screenWording,verifyEvidence}=require('./nonmath-review-evidence.cjs');
const {flags,paperQuestions,bankSize}=screenWording(base,fresh,sourceBank);
// These are the only pairs reviewed as shared concepts in the dated report.
// A new match to a paper, bank question or another draft requires a fresh review.
assert.deepEqual(flags.map(f=>[f.key,f.lang,f.id,f.choices]),Object.entries({
  'ind-p11':['p-therm-001-followup-08'],
  'ind-p12':['p-therm-002-followup-02','p-therm-002-followup-03','p-therm-002-followup-05'],
  'ind-p26':['p26','p-therm-002-followup-02','p-therm-002-followup-03','p-therm-002-followup-08','p-therm-002-followup-09'],
  'ind-c19':['c-basic-002-followup-06'],
  'ind-cf03':['c-basic-001-followup-03']
}).flatMap(([key,ids])=>ids.map(id=>[key,'en',id,false])));
for(const mutate of [r=>r.items.pop(),r=>r.items[0].zh[2]='故选 A。',r=>r.items[0].en[1].fill('1'),r=>r.humanReviewCompleted=true,
  r=>r.items[0].answer='B',r=>r.items[0].zh[0]+=' 5 m',r=>r.items[0].misconceptions.D='incorrect']){
  const modified=structuredClone(ledger);
  mutate(modified);
  modified.itemsSha256=sha256(modified.items);
  assert.throws(()=>replaceRestrictedSlots(base,questionSignature,modified));
}
assert.throws(()=>replaceRestrictedSlots(base,questionSignature,{...ledger,itemsSha256:'0'.repeat(64)}));
const evidenceRoot=arg('--evidence-root');
console.log(JSON.stringify({state:'pass',replaced:fresh.length,unchanged:pack.items.length-fresh.length,
  physics:20,chemistry:20,derived,concepts:solved.size-derived,paperQuestions,bank:bankSize,
  reviewedSimilarPairs:flags.length,manual:manual.length,formalPublicationAllowed:false,
  evidence:evidenceRoot?verifyEvidence(evidenceRoot,pack,{requiredKeys:fresh.map(i=>i.key),browserCases:24}):undefined}));
