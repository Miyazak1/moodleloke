'use strict';
const assert=require('node:assert/strict'),path=require('node:path');
const {buildReviewedPack,buildFollowupItems,bilingualChecks}=require('./build-nonmath-bilingual-review.cjs');
const {replacementProof}=require('./nonmath-reviewed-content-models.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {renderPackFields}=require('./nonmath-diagnostic-review-pack-test.cjs');
const {CscaSpecialPracticeService}=require('../backend/src/csca-special-practice/csca-special-practice.service');
async function main(){
 const arg=n=>process.argv.find(a=>a.startsWith(n+'='))?.slice(n.length+1),pack=buildReviewedPack(arg('--base-pack'));
 const followup=buildFollowupItems(path.resolve(__dirname,'../docs/nonmath-agent-followup-review-20261214.json'),arg('--source-bank'));
 assert.equal(pack.items.length,52);assert.equal(followup.length,9);assert.deepEqual(pack.subjects.map(s=>s.strictMatchedSlots),[20,20]);
 for(const s of pack.subjects){assert.deepEqual(s.primaryDifficultyCounts,{basic:4,medium:8,hard:8});assert.deepEqual(s.technicalHolds,[]);assert.equal(s.readyForFormalTwentyQuestionDiagnostic,false);}
 const replacements=pack.items.filter(i=>i.difficultyReplacement);assert.equal(replacements.length,6);
 for(const i of replacements){assert.equal(i.technicalContentReview.difficultyReview.recommendedDifficulty,'medium');assert.equal(i.difficultyReplacement.revisionKind,'new_multi_step_editorial_task_not_relabeling');assert.notEqual(i.body.prompt,i.technicalContentReview.englishFields.prompt);assert.equal(replacementProof(i.difficultyReplacement).answer,i.body.correctAnswer);}
 for(const i of [...pack.items,...followup]){assert.deepEqual(i.technicalHolds,[]);assert.equal(i.bilingualChecks.protectedNotationExact,true);assert.equal(i.studentPublicationAllowed,false);assert.equal(i.humanReviewCompleted,false);}
 const changed=structuredClone(pack.items.find(i=>i.key==='p10').localizations.zh);changed.prompt=changed.prompt.replace('B2 = -0.50','B2 = +0.50');assert.equal(bilingualChecks(pack.items.find(i=>i.key==='p10').body,changed).protectedNotationExact,false,'A sign change must not slip past the existing unsigned-number token check.');
 const flipped=structuredClone(pack.items.find(i=>i.key==='p09').localizations.zh);flipped.prompt=flipped.prompt.replace('x > 0','x < 0');assert.equal(bilingualChecks(pack.items.find(i=>i.key==='p09').body,flipped).protectedNotationExact,false);
 const orbital=structuredClone(replacements.find(i=>i.key==='p05').difficultyReplacement);orbital.englishFields.prompt=orbital.englishFields.prompt.replace('T1 = 2.0','T1 = 1.0');assert.equal(replacementProof(orbital).answer,'B');
 const burette=structuredClone(replacements.find(i=>i.key==='c14').difficultyReplacement);burette.englishFields.prompt=burette.englishFields.prompt.replace('Vread2 = 18.75','Vread2 = 19.35');assert.equal(replacementProof(burette).answer,'B');
 const staging=buildDraftImportPayload({...pack,items:[...pack.items,...followup]});assert.equal(staging.payload.topics.flatMap(t=>t.questions).length,61);assert.ok(staging.manifest.bindings.every(b=>b.defaultLanguage==='zh'));for(const topic of staging.payload.topics)for(const q of topic.questions){assert.ok(/[\u3400-\u9fff]/.test(q.prompt));assert.equal(q.status,'draft');assert.ok(q.localizations.en.prompt&&q.localizations.zh.prompt);}
 // A partial admin edit must not discard a reviewed bilingual version.
 const locales=pack.items[0].localizations;
 let saved={id:1,topicId:1,orderNumber:1,version:1,difficulty:'basic',questionType:'single-choice',prompt:'中文题干',options:pack.items[0].body.options,correctAnswer:'A',explanation:'中文解析',knowledgeTags:['P-MECH-001'],localizations:locales,status:'draft',topic:{status:'draft'},createdAt:new Date(),updatedAt:new Date()};
 const tx={specialPracticeQuestion:{findFirst:async()=>saved,updateMany:async({data})=>{saved={...saved,...data,version:saved.version+1};return{count:1};},findFirstOrThrow:async()=>saved}};
 const service=new CscaSpecialPracticeService({$transaction:async cb=>cb(tx),specialPracticeSession:{count:async()=>0},adminAuditLog:{create:async()=>({})}});
 await service.updateAdminQuestion('1',{status:'published',expectedVersion:1},1);assert.deepEqual(saved.localizations,locales,'Status-only publication must preserve both translations.');
 const enFields=renderPackFields({items:[...pack.items,...followup]});
 const zhFields=renderPackFields({items:[...pack.items,...followup].map(i=>({...i,body:i.localizations.zh}))});assert.equal(enFields,366);assert.equal(zhFields,366);
 console.log(JSON.stringify({state:'pass_technical_checks_not_formal_approval',reviewedBilingualPairs:61,newReasoningReplacements:6,strictBlueprintMatches:[20,20],renderedFields:enFields+zhFields,formalPublicationAllowed:false}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
