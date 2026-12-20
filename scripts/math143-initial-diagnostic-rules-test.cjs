'use strict';
const assert=require('node:assert/strict');require('../backend/node_modules/ts-node').register({transpileOnly:true,compilerOptions:{module:'commonjs',moduleResolution:'node'}});
const{buildMathInitialDiagnosticPlan,diagnosticDifficultyBand}=require('../backend/src/csca-special-practice/math-initial-diagnostic.policy');
const{mathEngineContentHash,isReadyMathEngineQuestion,isReadyInitialDiagnosticMathQuestion}=require('../backend/src/csca-special-practice/math-engine-question.policy');
const{AdaptiveQuestionProviderService}=require('../backend/src/csca-special-practice/adaptive-question-provider.service');
const{isIndependentVerificationQuestion}=require('../backend/src/csca-special-practice/student-question-eligibility');
const{VerifiedMathSupplyDemandSchema}=require('../backend/src/agent/question-supply-fulfillment.contract');
const{studentMathExplanation}=require('../backend/src/csca-special-practice/math-engine-explanation.presentation');
const narrative='Check the domain. ';
const conclusion='The final set is [-7/5,-1); choose A.';
const appendix='Effective restriction witnesses: [{"omitted":"first restriction","relaxedSet":"[-7/5,1)","witness":"-1"}]. ';
assert.equal(studentMathExplanation(narrative+appendix+conclusion),narrative+conclusion);
assert.equal(studentMathExplanation(narrative+appendix.replaceAll('"','\\"')+conclusion),narrative+conclusion);
for(const original of [narrative+conclusion,'Use a witness to show x is excluded.',narrative+appendix,narrative+'Effective restriction witnesses: [not valid JSON]. '+conclusion,narrative+'Effective restriction witnesses: [{"omitted":"x","solution":"keep this"}]. '+conclusion])assert.equal(studentMathExplanation(original),original);
const syllabus=require('../docs/csca-math-syllabus-2025.json');
async function main(){
 const topics=syllabus.topics.map((t,i)=>({...t,id:i+1}));const catalog=topics.flatMap(t=>['basic','medium','hard'].map(difficulty=>({id:t.code+':'+difficulty,topicCode:t.code,difficulty,scopes:[{id:'fixture',capacity:5}]})));
 const plan=buildMathInitialDiagnosticPlan([...topics,{...topics[0],id:99,code:'math-set'}],catalog,20);
 assert.equal(new Set(plan.plannedTopics.map(t=>t.topicId)).size,12);assert.equal(plan.plannedTopics.length,20);
 assert.deepEqual(plan.plannedTopics.reduce((r,t)=>(r[diagnosticDifficultyBand(t.targetDifficulty)]++,r),{basic:0,medium:0,hard:0}),{basic:6,medium:10,hard:4});
 assert.throws(()=>buildMathInitialDiagnosticPlan(topics.slice(1),catalog,20));assert.throws(()=>buildMathInitialDiagnosticPlan(topics,catalog,5));
 let rows=plan.plannedTopics.map((slot,i)=>{const q={id:i+1,version:1,sourceType:'verified_math_engine',topicId:slot.topicId,questionType:'single-choice',prompt:`Find ${i}+1.`,options:['A','B','C','D'].map((id,j)=>({id,text:String(j)})),correctAnswer:'A',explanation:'Use addition.',designedDifficulty:slot.targetDifficulty,syllabusVersion:'2025',topic:{...topics.find(t=>t.id===slot.topicId),syllabusVersion:'2025'},generationMetadata:{scopeId:'scope',mathIdentityHash:'identity-'+i,hostTopicCode:slot.code},reviewMetadata:{publication:{state:'published',pluginId:'verified-math-1.43',scope:'ordinary_practice_only'}}};const hash=mathEngineContentHash(q);q.generationMetadata.practiceAdmission={version:'verified-math-practice-v1',state:'ready',scope:'ordinary_practice_only',contentHash:hash};q.generationMetadata.initialDiagnosticAdmission={policyVersion:'math143-initial-diagnostic-v1',state:'ready',contentHash:hash,studentCalibrated:false,topicId:slot.topicId,topicCode:slot.code,difficulty:diagnosticDifficultyBand(slot.targetDifficulty)};q.reviewMetadata.initialDiagnosticPublication={policyVersion:'math143-initial-diagnostic-v1',state:'published',contentHash:hash};return q;});
 const db={
   $queryRaw:async(sql,topicIds)=>{
     if(sql.join('?').includes('FROM csca_question_exposures')) return [];
     assert.match(sql.join('?'),/initialDiagnosticPublication,state/);
     return rows.filter(q=>topicIds.includes(q.topicId)&&q.reviewMetadata.initialDiagnosticPublication?.state==='published')
       .map(({id,topicId,designedDifficulty})=>({id,topicId,designedDifficulty,empiricalDifficulty:null,difficultyConfidence:null}));
   },
   cscaQuestion:{findMany:async({where})=>where.sourceType==='ai'?[]:rows.filter(q=>where.id.in.includes(q.id))},
   cscaTopicMapping:{findMany:async()=>[]},specialPracticeQuestion:{findMany:async()=>[]},
   cscaQuestionExposure:{findMany:async()=>[]},cscaAdaptiveInventoryEvent:{createMany:async()=>assert.fail('unexpected figure hold')}
 };
 const provider=new AdaptiveQuestionProviderService(db),pick=()=>provider.pickQuestions(1,plan.plannedTopics,20,undefined,{initialMathDiagnostic:true,unseenOnly:true});
 const selected=await pick();assert.equal(selected.length,20);selected.forEach((q,i)=>assert.equal(q.questionDifficulty,plan.plannedTopics[i].targetDifficulty));assert.ok(rows.every(q=>!isIndependentVerificationQuestion(q)));
 const originalRows=structuredClone(rows);
 rows[12].generationMetadata.mathIdentityHash=rows[0].generationMetadata.mathIdentityHash;assert.equal((await pick()).length,19,'duplicate math identities across distinct row IDs cannot fill two slots');rows=structuredClone(originalRows);
 const ordinary=structuredClone(rows[0]);delete ordinary.generationMetadata.initialDiagnosticAdmission;delete ordinary.reviewMetadata.initialDiagnosticPublication;assert.equal(isReadyMathEngineQuestion(ordinary),true);assert.equal(isReadyInitialDiagnosticMathQuestion(ordinary),false);
 rows[0]=ordinary;assert.equal((await pick()).length,19,'ordinary qualification cannot fill a diagnostic slot');
 const edited=structuredClone(rows[1]);edited.explanation='Changed';assert.equal(isReadyInitialDiagnosticMathQuestion(edited),false);
 const reclassified=structuredClone(rows[1]);reclassified.designedDifficulty='基础';assert.equal(isReadyInitialDiagnosticMathQuestion(reclassified),false);reclassified.designedDifficulty=rows[1].designedDifficulty;reclassified.topicId=999;assert.equal(isReadyInitialDiagnosticMathQuestion(reclassified),false);
 rows=rows.filter(q=>q.designedDifficulty!=='较难');assert.equal((await pick()).length,15,'do not silently fill hard slots with easier questions');
 const demand={schemaVersion:'question-supply-plugin-v2',source:'student_initial_diagnostic',requestKey:'unit-only',subjectCode:'math',topicId:1,topicCode:'M-SET-001',difficulty:'basic',requestedCount:1,sourcePolicy:'reviewed_published_only'};assert.ok(VerifiedMathSupplyDemandSchema.safeParse(demand).success);assert.equal(VerifiedMathSupplyDemandSchema.safeParse({...demand,source:'intervention_verification'}).success,false);
 console.log('PASS 20-slot/12-topic 6:10:4 blueprint, exact slot selection, purpose/content binding and unchanged verification exclusion.');
}
main().catch(e=>{console.error(e);process.exitCode=1});
