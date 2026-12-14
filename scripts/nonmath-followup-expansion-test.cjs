'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {buildExpansion,arithmetic,questionSignature}=require('./build-nonmath-followup-expansion.cjs');
const {renderPackFields}=require('./nonmath-diagnostic-review-pack-test.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {isOrdinaryPracticeOnlyQuestion,isIndependentVerificationQuestion}=require('../backend/src/csca-special-practice/student-question-eligibility');
const {AdaptiveQuestionProviderService}=require('../backend/src/csca-special-practice/adaptive-question-provider.service');
async function main(){
 const arg=n=>process.argv.find(a=>a.startsWith(n+'='))?.slice(n.length+1),input={basePack:arg('--base-pack'),sourceBank:arg('--source-bank')},pack=buildExpansion(input);
 assert.equal(pack.items.length,401);assert.equal(pack.reviewedEditorialCount,340);assert.equal(pack.capacity.length,35);assert.ok(pack.capacity.every(t=>t.freshAfterDiagnostic>=10));
 assert.equal(pack.items.filter(i=>isOrdinaryPracticeOnlyQuestion(i)).length,349);assert.ok(pack.items.filter(i=>i.role==='ordinary_practice_followup').every(i=>!isIndependentVerificationQuestion({questionType:'single-choice',options:i.body.options,correctAnswer:i.body.correctAnswer,localizations:i.localizations})));
 assert.throws(()=>arithmetic('process.exit()'));assert.equal(arithmetic('2*(3+4)'),14);
 assert.equal(questionSignature(pack.items[0].body),questionSignature({...pack.items[0].body,options:[...pack.items[0].body.options].reverse()}),'Reordering options must not create a new question identity.');
 const staging=buildDraftImportPayload(pack);assert.equal(staging.payload.topics.flatMap(t=>t.questions).length,401);assert.ok(staging.payload.topics.every(t=>t.status==='draft'&&t.questions.every(q=>q.status==='draft')));
 const ordinary=pack.items.find(i=>i.role==='ordinary_practice_followup'),topic={id:1,code:ordinary.topicCode,title:'Topic',subject:ordinary.subject,syllabusVersion:'2025',status:'published'};
 const row={id:1,difficulty:'basic',version:1,questionType:'single-choice',...ordinary.body,localizations:ordinary.localizations};
 const db={cscaQuestion:{findMany:async()=>[]},cscaTopicMapping:{findMany:async()=>[{sourceId:1,topicId:1,topic}]},specialPracticeQuestion:{findMany:async()=>[row]},cscaQuestionExposure:{findMany:async()=>[]},cscaAdaptiveInventoryEvent:{create:async()=>assert.fail('unexpected figure hold')}};
 const provider=new AdaptiveQuestionProviderService(db),slots=[{topicId:1,code:topic.code,title:topic.title,module:'Topic',targetDifficulty:'基础',reason:'diagnostic_baseline'}];
 assert.equal((await provider.pickQuestions(1,slots,1,undefined,{initialDiagnostic:true})).length,0,'An ordinary-only SpecialPractice row cannot fill a diagnostic slot.');assert.equal((await provider.pickQuestions(1,slots,1)).length,1,'The same row remains available for ordinary practice.');
 const direct={...row,id:2,sourceType:'external_oer',topicId:1,designedDifficulty:'基础',empiricalDifficulty:null,syllabusVersion:'2025',topic,generationMetadata:{},reviewMetadata:{externalImport:{publicationScope:'ordinary_practice_only'}}};
 db.cscaQuestion.findMany=async args=>args.where.sourceType==='ai'?[]:[direct];db.cscaTopicMapping.findMany=async()=>[];db.specialPracticeQuestion.findMany=async()=>[];
 assert.equal((await provider.pickQuestions(1,slots,1,undefined,{initialDiagnostic:true})).length,0,'The existing direct-question scope envelope must also restrict diagnostics.');assert.equal((await provider.pickQuestions(1,slots,1)).length,1);
 const approvedMeasurement={questionType:'single-choice',options:row.options,correctAnswer:row.correctAnswer,sourceType:'external_oer',reviewMetadata:{externalImport:{contentReviewed:true,answerRecomputed:true,publicationScope:'independent_verification'}}};assert.equal(isIndependentVerificationQuestion(approvedMeasurement),true,'Existing explicitly approved measurement remains eligible.');
 const rendered=renderPackFields(pack)+renderPackFields({...pack,items:pack.items.map(i=>({...i,body:i.localizations.zh}))});assert.equal(rendered,4812);
 const jsonFile=path.resolve(__dirname,'../docs/nonmath-followup-expansion-20261214.json'),original=JSON.parse(fs.readFileSync(jsonFile,'utf8'));
 // Mutate in memory; never rewrite the authoritative review file.
 for(const mutate of [r=>{r.items[0].englishFields.prompt+=' Changed.';},r=>{r.items[0].source.parentContentSha256='0'.repeat(64);},r=>{r.items[0].independentHumanApproved=true;},r=>{r.items.find(i=>i.calculation).calculation[1]+=1;}]){const changed=structuredClone(original);mutate(changed);assert.throws(()=>buildExpansion({...input,authoredOverride:changed}));}
 console.log(JSON.stringify({state:'pass_technical_review_not_formal_admission',bilingualPairs:401,newEditorialTasks:340,arithmeticChecks:pack.arithmeticChecks,topicsWithTenFreshItems:35,renderedFields:rendered,purposeRestriction:'ordinary_only_excluded_from_diagnostic_and_verification'}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
