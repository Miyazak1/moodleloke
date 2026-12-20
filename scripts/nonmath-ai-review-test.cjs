'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
// This suite records the immutable pre-replacement review and its original scope gaps.
const {buildReviewedBaseline:buildExpansion}=require('./build-nonmath-followup-expansion.cjs');
const {verifyItem}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {checkRevisionModel}=require('./nonmath-diagnostic-gap-models.cjs');
const {replacementProof}=require('./nonmath-reviewed-content-models.cjs');
const {matchReviewSlots}=require('./cscapilot-english-content-inventory.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const path=require('node:path');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const ledger=require('../docs/nonmath-ai-content-review-20261215.json');
const arg=k=>process.argv.find(s=>s.startsWith(k+'='))?.slice(k.length+1);
const args={basePack:arg('--base-pack'),sourceBank:arg('--source-bank')};
const base=JSON.parse(fs.readFileSync(args.basePack,'utf8'));
const bank=JSON.parse(fs.readFileSync(args.sourceBank,'utf8'));
const pack=buildExpansion(args);
const diagnostic=pack.items.filter(i=>i.role!=='ordinary_practice_followup');
const ordinary=pack.items.filter(i=>i.role==='ordinary_practice_followup');
const authored=ordinary.filter(i=>i.source.kind==='editorial_followup_extension');
const models={
  p09:'magnetic_boundary_arc',p10:'induction_reversal_charge_heat',p14:'single_lens_inverse',
  p17:'hydrogen_transition_comparison',p18:'activity_then_remaining_fraction',c05:'gas_amount_withdrawal'
};
const replacements={p05:'orbital_relative_period',p15:'three_polarizer_maximum',p20:'incline_inverse_friction',c14:'burette_dead_volume'};
const validator=new QuestionValidatorService();
function normalized(body){
  return JSON.parse(JSON.stringify(body).replaceAll('α','alpha').replaceAll('θ','theta')
    .replaceAll('φ','phi').replaceAll('μ','mu').replaceAll('°',' degrees'));
}
function derive(i) {
  const body=normalized(i.body);
  if(models[i.key])return checkRevisionModel(models[i.key],body).answer;
  if(replacements[i.key])return replacementProof({proofModel:replacements[i.key],englishFields:body}).answer;
  if(i.key==='c26'){
    for(const q of [i.body,i.localizations.zh]){
      const valid=q.options.filter(o=>{
        const [x,y]=o.text.split(',').map(parseFloat);
        return Math.abs(x+y-12/12)<1e-8 && Math.abs(x+2*y-2*0.8)<1e-8;
      });
      assert.deepEqual(valid.map(o=>o.id),[q.correctAnswer]);
    }
    return body.correctAnswer;
  }
  const proof=structuredClone(base.items.find(p=>p.key===i.key).proof);
  if(i.key==='p04'){
    assert.match(body.prompt,/7\.0 m\/s to 5\.0 m\/s/);
    proof.inputs=[7,5];
    proof.result=1;
  }
  if(['numeric','nearest_numeric','max_mass_charge','existing_equation_validator','empirical_formula','hydrocarbon_formula'].includes(proof.kind)){
    const answer=verifyItem({...i,proof},null,validator).answer;
    if(proof.kind!=='max_mass_charge')assert.equal(verifyItem({...i,body:i.localizations.zh,proof},null,validator).answer,answer,i.key);
    return answer;
  }
  return null; // Qualitative judgements are recorded separately in the ledger.
}
const computed=[];
for(const i of diagnostic){
  const answer=derive(i);
  if(answer){assert.equal(answer,i.body.correctAnswer,i.key);computed.push(i.key);}
}
assert.equal(computed.length,36);
assert.equal(diagnostic.length,52);
assert.equal(ordinary.length,349);
assert.equal(authored.length,340);
assert.equal(pack.arithmeticChecks,99);
assert.equal(pack.items.filter(i=>i.aiReview.issues.length).length,133);
assert.equal(ordinary.filter(i=>i.designedDifficulty!==i.aiReview.previousDifficulty).length,26);
assert.equal(pack.items.filter(i=>i.aiReview.answerRelocated).length,254);
assert.equal(diagnostic.filter(i=>i.aiReview.needsDiagnosticUseReview).length,18);
assert.equal(diagnostic.filter(i=>i.aiReview.needsPaperUseReview).length,14);
assert.equal(ordinary.filter(i=>i.aiReview.needsPaperUseReview||i.aiReview.humanFocus).length,24);
// Screen authored extensions against every question in their five source
// papers. Short numerical or formula choices often coincide by themselves.
const clean=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const grams=s=>new Set(Array.from({length:s.length-2},(_,i)=>s.slice(i,i+3)));
function signature(q){
  return {prompt:grams(clean(q.prompt??q.promptText)),explanation:grams(clean(q.explanation)),
    options:(q.options??[]).map(o=>clean(o.text)).sort()};
}
const similarity=(a,b)=>2*a.intersection(b).size/(a.size+b.size)||0;
const files=new Map(pack.items.filter(i=>i.source.file).map(i=>[i.source.file,i.subject]));
const sources=[];
for(const [file,subject] of files){
  const paper=require('../'+file);
  assert.equal(paper.document.usagePolicy.allowSimilarityCheck,true);
  for(const q of paper.questions)sources.push({...signature(q),subject});
}
assert.equal(sources.length,228);
const screen=new Set();
for(const i of authored)for(const language of ['en','zh']){
  const draft=signature(i.localizations[language]);
  for(const source of sources){
    if(source.subject!==i.subject)continue;
    const stem=similarity(draft.prompt,source.prompt),exp=similarity(draft.explanation,source.explanation);
    assert.ok(stem<1&&exp<1,i.key+' full text overlap');
    if(stem>=0.45||exp>=0.45||JSON.stringify(draft.options)===JSON.stringify(source.options))screen.add(i.key);
  }
}
for(const i of pack.items){
  assert.ok(i.engineeringTestOnly && !i.studentCalibrated);
  for(const f of ['formalPublicationAllowed','studentPublicationAllowed','humanReviewCompleted','independentHumanApproved'])assert.equal(i[f],false);
  assert.deepEqual(i.technicalHolds,[]);
  assert.equal(i.localizations.zh.correctAnswer,i.body.correctAnswer);
  assert.equal(i.bilingualChecks.protectedNotationExact,true);
  if(i.source.id||i.source.scope==='existing_local_cscalite_question_bank'){
    const record=bank.questions.find(q=>q.id===(i.source.id??i.source.questionId));
    assert.equal(sha256(record),i.source.sourceContentSha256);
    assert.equal(i.role!=='ordinary_practice_followup' && record.review_metadata?.externalImport?.publicationScope==='ordinary_practice_only',i.aiReview.needsDiagnosticUseReview);
  }
}
const layouts=new Set();
for(const rows of Map.groupBy(authored,i=>i.topicCode).values()){
  const pattern=rows.map(i=>i.body.correctAnswer).join('');
  assert.doesNotMatch(pattern,/(.)\1\1|ABCD|DCBA/);
  const counts=Array.from('ABCD',c=>pattern.split(c).length-1);
  assert.ok(Math.max(...counts)-Math.min(...counts)<=1);
  layouts.add(pattern);
}
assert.equal(layouts.size,35);
const shortlist=fs.readFileSync(path.resolve(__dirname,'../docs/nonmath-human-review-20261215.md'),'utf8');
const entries=shortlist.split(/\r?\n/).filter(line=>/^\| [pc][a-z0-9-]+ · /.test(line));
assert.equal(entries.length,76);
for(const i of [...diagnostic,...ordinary.filter(i=>i.aiReview.needsPaperUseReview||i.aiReview.humanFocus)]){
  const line=entries.find(row=>row.startsWith('| '+i.key+' · '+i.topicCode+' | '));
  assert.ok(line && line.includes('| '+i.body.correctAnswer+'　'),i.key+' missing or outdated manual entry');
  if(i.role!=='ordinary_practice_followup')assert.ok(line.includes(computed.includes(i.key)?' · 重算 · ':' · 推理 · '));
}
const coverage={};
for(const subject of pack.subjects){
  const slots=subject.strictSlotPreview.map(q=>({...q,questionId:undefined}));
  coverage[subject.subject]=[()=>true,i=>!i.aiReview.needsDiagnosticUseReview,
    i=>!i.aiReview.needsDiagnosticUseReview&&!i.aiReview.needsPaperUseReview].map(include=>{
    const rows=diagnostic.filter(i=>i.subject===subject.subject&&include(i))
      .map(i=>({id:i.key,topicCodes:[i.topicCode],difficulty:i.designedDifficulty,sourceIdentity:i.semanticIdentity}));
    return matchReviewSlots(slots,rows,true).filter(s=>s.questionId).length;
  });
}
assert.deepEqual(coverage,{physics:[20,10,8],chemistry:[20,17,6]});
// Deliberate in-memory mutations must fail without rewriting any fixture.
const old=ledger.items[0].changes.ep;
try {
  ledger.items[0].changes.ep=old+' Extra text.';
  assert.throws(()=>buildExpansion(args),/Reviewed bilingual content/);
}finally{ledger.items[0].changes.ep=old;}
assert.throws(()=>derive({...diagnostic[3],body:{...diagnostic[3].body,prompt:'Changed inputs'}}));
console.log(JSON.stringify({state:'pass',diagnosticRecomputed:computed.length,keys:computed,arithmetic:pack.arithmeticChecks,
  distinctLayouts:layouts.size,coverage,manual:entries.length,screen:[...screen],formalPublicationAllowed:false}));
