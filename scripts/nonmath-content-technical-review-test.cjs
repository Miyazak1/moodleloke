'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {auditQuestion}=require('./cscapilot-english-content-inventory.cjs');
const reviewGate=require('./csca-subject-practice-source-corpus-translation-human-review.cjs');
const root=path.resolve(__dirname,'..');
function uniqueOption(question,predicate){const found=question.options.filter(predicate);assert.equal(found.length,1,'scientific model must identify one unique option');return found[0].id;}
function fraction(text){const value=text.replace(/\$/g,'').trim(),m=value.match(/\\+frac\{(-?\d+)\}\{(\d+)\}/);return m?Number(m[1])/Number(m[2]):Number(value);}
function inferAnswer(kind,q){
 switch(kind){
  case 'isothermal_heat':{
   assert.match(q.prompt,/isothermal.*ideal gas/i);const m=q.prompt.match(/does ([\d.]+) J of work/i);assert.ok(m);const heat=Number(m[1]);
   return{answer:uniqueOption(q,o=>Number(o.text.match(/^[\d.]+/)?.[0])===heat&&/heat was added/i.test(o.text)),computed:{deltaU:0,heatJ:heat}};
  }
  case 'half_life':{
   const m=q.prompt.match(/(\d+) half-lives/i);assert.ok(m);const remaining=2**(-Number(m[1]));
   return{answer:uniqueOption(q,o=>Math.abs(fraction(o.text)-remaining)<1e-12),computed:{halfLives:Number(m[1]),remainingFraction:remaining}};
  }
  case 'combined_gas_law':{
   const pressures=[...q.prompt.matchAll(/pressure is ([\d.]+) kPa/g)].map(m=>Number(m[1]));
   const temperatures=[...q.prompt.matchAll(/temperature is ([\d.]+) ℃/g)].map(m=>Number(m[1]));
   const volume=q.prompt.match(/volume is ([\d.]+) L/);assert.equal(pressures.length,2);assert.equal(temperatures.length,2);assert.ok(volume);
   const values=[273,273.15].map(offset=>Number(volume[1])*pressures[0]/pressures[1]*(temperatures[1]+offset)/(temperatures[0]+offset));
   const answers=values.map(v=>uniqueOption(q,o=>Number(o.text.match(/^[\d.]+/)?.[0])===Number(v.toFixed(2))));assert.equal(answers[0],answers[1]);
   return{answer:answers[0],computed:{kelvinOffsets:[273,273.15],volumesL:values,roundedVolumeL:Number(values[1].toFixed(2))}};
  }
  case 'double_slit':{
   assert.match(q.prompt,/double-slit interference/i);
   const spacingRatios=q.options.map(o=>{if(/shorter wavelength|screen closer|lower wave speed/i.test(o.text))return{id:o.id,ratio:0.5};if(/slits closer/i.test(o.text))return{id:o.id,ratio:2};throw Error('unmodeled interference option');});
   return{answer:uniqueOption(q,o=>spacingRatios.find(r=>r.id===o.id).ratio>1),computed:{model:'spacing proportional to wavelength*screenDistance/slitSeparation, other conditions fixed',spacingRatios}};
  }
  case 'photoelectric_threshold':{
   assert.match(q.prompt,/single-photon/i);assert.match(q.prompt,/below.*threshold/i);assert.match(q.prompt,/wavelength remains fixed/i);
   return{answer:uniqueOption(q,o=>/Nothing would happen/i.test(o.text)),computed:{thresholdExplicit:true,model:'single photon below threshold cannot eject an electron'}};
  }
  case 'radiative_transition':{
   assert.match(q.prompt,/radiative.*higher.*lower/i);
   return{answer:uniqueOption(q,o=>/emits a photon/i.test(o.text)),computed:{model:'positive downward radiative energy difference carried by emitted photon'}};
  }
  case 'element_constraints':{
   assert.match(q.prompt,/yellow-green/);assert.match(q.prompt,/VU4 is the simplest organic compound/);
   const required={U:'H',V:'C',W:'O',Z:'Cl'};
   return{answer:uniqueOption(q,o=>o.text.split(',').map(s=>s.trim()).join(',')===Object.values(required).join(',')),computed:{constraints:['Z2 is chlorine','VU4 is methane','VW2 is carbon dioxide'],solution:required}};
  }
  case 'sulfate_reagents':{
   assert.match(q.prompt,/sulfate|SO42/);
   return{answer:uniqueOption(q,o=>/BaCl2/.test(o.text)&&/hydrochloric acid/i.test(o.text)),computed:{required:['hydrochloric acid acidification','barium chloride'],excluded:'sulfuric acid adds the analyte'}};
  }
  default:return null;
 }
}
function auditBatch(review,recovery,chemistry){
 assert.equal(review.humanReviewCompleted,false);assert.equal(review.studentPublicationAllowed,false);assert.equal(review.reviewAttestation,null);
 assert.equal(review.items.length,15);assert.equal(new Set(review.items.map(i=>i.key)).size,15);
 const results=[];
 for(const item of review.items){
  const source=item.key[0]==='r'?recovery.items.find(i=>i.source.questionId===Number(item.key.slice(1))):chemistry.items.find(i=>i.questionNumber===item.key.slice(1));assert.ok(source,item.key);
  const q=source.draft??source.translatedFields;assert.equal(sha256(q),item.inputDraftSha256,'technical review must be invalidated by content changes');
  assert.equal(item.sourceContentSha256,source.source?.sourceContentSha256??source.sourceContentSha256);assert.equal(source.studentPublicationAllowed,false);
  assert.deepEqual(q.options.map(o=>o.id),['A','B','C','D']);assert.equal(auditQuestion({id:item.key,language:'en',fields:{...q,answer:q.correctAnswer}}).structuralEnglishComplete,true);
  const proof=inferAnswer(item.proofKind,q);if(proof)assert.equal(proof.answer,q.correctAnswer,item.key+' independent model disagrees with stored answer');
  assert.deepEqual(item.expectedAnswerIds,[q.correctAnswer]);assert.ok(item.scientificReasoning.length>=2);assert.equal(item.humanReviewCompleted,false);assert.equal(item.studentPublicationAllowed,false);
  const syllabus=JSON.parse(fs.readFileSync(path.join(root,'docs/csca-'+(source.subject??'chemistry')+'-syllabus-2025.json'),'utf8'));assert.ok(syllabus.topics.some(t=>t.code===item.proposedPrimaryTopicCode));
  results.push({key:item.key,inputDraftSha256:item.inputDraftSha256,answer:q.correctAnswer,verificationKind:proof?'limited_reproducible_model':'qualitative_ai_technical_review',computed:proof?.computed??null,proposedTopicCode:item.proposedPrimaryTopicCode,designedDifficulty:item.proposedDesignedDifficulty,studentCalibrated:false,studentPublicationAllowed:false});
 }
 const groups=new Map();for(const i of review.items)if(i.semanticEquivalenceGroup){const entries=groups.get(i.semanticEquivalenceGroup)??[];entries.push(i.key);groups.set(i.semanticEquivalenceGroup,entries);}
 const duplicates=[...groups].filter(([,keys])=>keys.length>1).map(([group,keys])=>({group,keys,maxPerDiagnostic:1}));
 return{state:'pass_technical_checks_only',reviewKind:review.reviewKind,itemCount:results.length,reproducibleModelCount:results.filter(r=>r.computed).length,qualitativeReviewCount:results.filter(r=>!r.computed).length,
  results,semanticDuplicates:duplicates,distinctTaskCountUpperBound:results.length-duplicates.reduce((n,g)=>n+g.keys.length-1,0),difficultyCounts:results.reduce((a,r)=>(a[r.designedDifficulty]=(a[r.designedDifficulty]??0)+1,a),{}),
  independentHumanReviewCompleted:false,reviewAttestation:null,studentPublicationAllowed:false,completeTwentyQuestionDiagnosticReady:false,databaseWrites:0,providerCalls:0};
}
function main(){
 const read=file=>JSON.parse(fs.readFileSync(path.join(root,'docs',file),'utf8'));
 const review=read('nonmath-content-technical-review-20261212.json'),recovery=read('nonmath-diagnostic-source-recovery-candidates-20261211.json'),chemistry=read('csca-chemistry-english-diagnostic-review-drafts-20261211.json');
 const report=auditBatch(review,recovery,chemistry);
 // Mutations verify calculations and role boundaries, not just fixed expected answers.
 const half=recovery.items.find(i=>i.source.questionId===624).draft;
 assert.equal(inferAnswer('half_life',{...half,prompt:half.prompt.replace('4 half-lives','2 half-lives')}).answer,'B');
 const heat=recovery.items.find(i=>i.source.questionId===1177).draft;assert.equal(inferAnswer('isothermal_heat',{...heat,prompt:heat.prompt.replace('150 J','300 J')}).answer,'C');
 const gas=recovery.items.find(i=>i.source.questionId===941).draft;assert.equal(inferAnswer('combined_gas_law',{...gas,prompt:gas.prompt.replace('2.40 L','1.80 L')}).answer,'A');
 assert.throws(()=>inferAnswer('photoelectric_threshold',{...recovery.items.find(i=>i.source.questionId===1184).draft,prompt:'Light produced no electrons at low intensity.'}));
 const changed=structuredClone(recovery);changed.items[0].draft.prompt+=' Changed.';assert.throws(()=>auditBatch(review,changed,chemistry),/invalidated/);
 const wrongAnswer=structuredClone(recovery),wrongReview=structuredClone(review),wrongHalf=wrongAnswer.items.find(i=>i.source.questionId===624),wrongCase=wrongReview.items.find(i=>i.key==='r624');wrongHalf.draft.correctAnswer='B';wrongCase.inputDraftSha256=sha256(wrongHalf.draft);wrongCase.expectedAnswerIds=['B'];assert.throws(()=>auditBatch(wrongReview,wrongAnswer,chemistry),/independent model disagrees/);
 const fixture=reviewGate.fixtureChain();assert.throws(()=>reviewGate.scoreReviewResponse({...fixture,response:{...fixture.response,reviewerRole:'automated_technical_auditor'}}),/invalid_or_unbound/);
 assert.throws(()=>reviewGate.buildReviewPacket({promptArtifact:review,responseGateArtifact:chemistry}),/invalid_or_unbound/);
 report.gateIntegration={automatedRoleCannotImpersonateIndependentHuman:true,technicalLedgerCannotBypassPromptResponseGate:true,preflight:reviewGate.preflight()};
 const out=process.argv.find(a=>a.startsWith('--out='))?.slice(6);if(out){fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n',{flag:'wx'});}
 console.log(JSON.stringify({state:report.state,items:report.itemCount,modelChecks:report.reproducibleModelCount,qualitativeReviews:report.qualitativeReviewCount,duplicates:report.semanticDuplicates,difficultyCounts:report.difficultyCounts,formalPublicationAllowed:false},null,2));
}
if(require.main===module)try{main()}catch(e){console.error(e);process.exitCode=1;}
module.exports={inferAnswer,auditBatch};
