'use strict';
const assert=require('node:assert/strict');
const {quantity}=require('./nonmath-diagnostic-gap-models.cjs');
function pair(body,values,tol=0.00001){
 const found=body.options.filter(o=>Object.entries(values).every(([label,value])=>Math.abs(quantity(o.text,label)-value)<=Math.max(1e-8,Math.abs(value)*tol)));
 assert.equal(found.length,1,'Exactly one full derived option is required.');return found[0].id;
}
function replacementProof(row){
 const b=row.englishFields,q=k=>quantity(b.prompt,k);let computed,answer;
 switch(row.proofModel){
 case'orbital_relative_period':{
  const k=q('k'),T1=q('T1');assert.ok(k>1&&T1>0);const T2=T1*k**1.5,tc=1/(1/T1-1/T2);
  computed={T2,tc};answer=pair(b,computed);break;
 }
 case'three_polarizer_maximum':{
  assert.match(b.prompt,/Unpolarized/);assert.match(b.prompt,/0 degrees and 90 degrees/);assert.match(b.prompt,/I_out=I_in cos²\(theta\)/);
  const measurements=Array.from({length:181},(_,i)=>{const phi=i/2,a=phi*Math.PI/180;return{phi,fraction:0.5*Math.cos(a)**2*Math.sin(a)**2};}).sort((a,b)=>b.fraction-a.fraction);
  computed=measurements[0];answer=pair(b,computed);assert.equal(computed.phi,45);break;
 }
 case'incline_inverse_friction':{
  const theta=q('theta')*Math.PI/180,v=q('v0'),s=q('s'),g=q('g');assert.ok(theta>0&&theta<Math.PI/2&&v>0&&s>0&&g>0);
  const a=v*v/(2*s),mu=(a/g-Math.sin(theta))/Math.cos(theta);assert.ok(mu>=0);computed={mu,ax:a*Math.cos(theta)};answer=pair(b,computed);break;
 }
 case'burette_dead_volume':{
  const actual1=q('mw')/q('rho'),retained=q('Vread1')-actual1,actual2=q('Vread2')-retained;assert.ok(retained>0&&actual2>0);
  const found=b.options.filter(o=>Math.abs(parseFloat(o.text)-actual2)<0.005&&/fill the tip before/.test(o.text));assert.equal(found.length,1);answer=found[0].id;computed={actual1,retained,actual2};break;
 }
 case'sequential_ion_test_contamination':
  return{answer:'A',kind:'bound_qualitative_technical_review',model:row.proofModel,reason:'CO2 after acid establishes carbonate; acid-insoluble BaSO4 establishes sulfate; both added HCl and BaCl2 contaminate the chloride test.'};
 case'gas_test_reagent_generated_signal':
  return{answer:'C',kind:'bound_qualitative_technical_review',model:row.proofModel,reason:'A separate nitric-acid/silver trapping test proves inlet HCl; NaHCO3 wash can generate outlet CO2 from HCl and cannot prove inlet CO2.'};
 default:throw Error('Unknown reviewed replacement model');
 }
 return{answer,kind:'bounded_reviewed_task_recomputation',model:row.proofModel,computed};
}
module.exports={replacementProof};
