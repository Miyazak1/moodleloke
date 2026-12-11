'use strict';
const assert=require('node:assert/strict');const{auditQuestion,summary,buildInventory}=require('./cscapilot-english-content-inventory.cjs');
const base={id:'local:1',subject:'math',layer:'test',language:'zh',fields:{prompt:'求 $x^2$。',options:[{id:'A',text:'1'},{id:'B',text:'2'}],answer:'A',explanation:'取 $x=1$。',localizations:{en:{prompt:'Find $x^2$.',options:[{id:'A',text:'1'},{id:'B',text:'2'}],explanation:'Use $x=1$.'}}}};
let row=auditQuestion(base);assert.equal(row.structuralEnglishComplete,true);assert.equal(row.studentPublicationAllowed,false);assert.deepEqual(row.warnings,[]);
row=auditQuestion({...base,fields:{...base.fields,localizations:{}}});assert.ok(row.gaps.includes('prompt_contains_chinese'));assert.ok(row.gaps.includes('explanation_contains_chinese'));
row=auditQuestion({...base,fields:{...base.fields,localizations:{en:{...base.fields.localizations.en,options:[{id:'B',text:'1'},{id:'A',text:'2'}],correctAnswer:'B'}}}});assert.ok(row.gaps.includes('option_ids_or_order_changed'));assert.ok(row.gaps.includes('localized_answer_changed'));
row=auditQuestion({...base,fields:{...base.fields,localizations:{en:{...base.fields.localizations.en,explanation:'The translation pending for this explanation.'}}}});assert.ok(row.gaps.includes('explanation_placeholder'));
row=auditQuestion({...base,fields:{...base.fields,localizations:{en:{...base.fields.localizations.en,prompt:'Find $x^3$.'}}}});assert.ok(row.warnings.includes('protected_notation_requires_review'));
row=auditQuestion({...base,demoOnly:true});assert.equal(summary([row]).demoOnly,1);assert.equal(row.studentPublicationAllowed,false);
row=auditQuestion({...base,language:'en',fields:{...base.fields,prompt:'Find x.',explanation:'Use the definition.',localizations:{}}});assert.equal(row.structuralEnglishComplete,true);assert.equal(row.reviewStatus,'not_recorded');
assert.throws(()=>buildInventory({workspaceRoot:process.cwd(),snapshot:{database:'production'}}),/local moodlelike/);
console.log('PASS English inventory: missing/placeholder text, stable option and answer binding, protected notation, demo isolation and no implicit approval.');

const {matchReviewSlots}=require('./cscapilot-english-content-inventory.cjs');
const slots=[{topicCode:'T1',difficulty:'basic'},{topicCode:'T2',difficulty:'hard'}];
const candidate=(id,codes,band,identity=id)=>({id,topicCodes:codes,difficulty:band,sourceIdentity:identity});
// Augmenting path: choose T1-only for slot one, reserve the multi-topic row for T2.
let matched=matchReviewSlots(slots,[candidate('both',['T1','T2'],'basic'),candidate('one',['T1'],'basic')],false);
assert.equal(matched.filter(s=>s.questionId).length,2);
assert.equal(matched[1].questionId,'both');
matched=matchReviewSlots(slots,[candidate('both',['T1','T2'],'basic')],false);
assert.equal(matched.filter(s=>s.questionId).length,1);
matched=matchReviewSlots(slots,[candidate('a',['T1'],'basic','same'),candidate('b',['T2'],'hard','same')],true);
assert.equal(matched.filter(s=>s.questionId).length,1);
matched=matchReviewSlots(slots,[candidate('one',['T1'],'basic'),candidate('two',['T2'],'basic')],true);
assert.equal(matched[1].questionId,null);
assert.equal(matchReviewSlots(slots,[],true).filter(s=>s.questionId).length,0);
console.log('PASS diagnostic review preparation: global distinct matching, shared content identity, strict difficulty and no silent filler.');

const fs=require('node:fs'),path=require('node:path');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {protectedTokens}=require('./csca-subject-practice-source-corpus-translation-response-gate.cjs');
const {localRecordsFromWorkspace}=require('./csca-subject-practice-source-corpus-structured-rebuild.cjs');
const workspace=path.resolve(__dirname,'..');
const draft=JSON.parse(fs.readFileSync(path.join(workspace,'docs/csca-chemistry-english-diagnostic-review-drafts-20261211.json'),'utf8'));
const records=localRecordsFromWorkspace(workspace).records;
assert.equal(draft.studentPublicationAllowed,false);assert.equal(draft.formalWorkPack,false);assert.equal(draft.reviewAttestation,null);
assert.equal(new Set(draft.items.map(i=>i.sourceLineageKey)).size,draft.items.length);
for(const item of draft.items){
 const source=records.find(r=>r.sourceDocumentId===item.sourceDocumentId&&r.questionNumber===item.questionNumber);assert.ok(source);
 assert.equal(item.sourceContentSha256,sha256(source.fields));assert.equal(item.draftContentSha256,sha256(item.translatedFields));
 assert.equal(item.studentPublicationAllowed,false);assert.equal(item.translatedFields.correctAnswer,source.fields.answer);
 const audit=auditQuestion({id:item.sourceLineageKey,language:source.language,fields:{...source.fields,localizations:{en:item.translatedFields}}});
 assert.equal(audit.structuralEnglishComplete,true);assert.deepEqual(audit.warnings,[]);
 assert.deepEqual(protectedTokens(JSON.stringify([source.fields.prompt,source.fields.options,source.fields.explanation])),protectedTokens(JSON.stringify([item.translatedFields.prompt,item.translatedFields.options,item.translatedFields.explanation])));
}
const inventory=buildInventory({workspaceRoot:workspace,snapshot:{schemaVersion:'cscapilot-local-content-snapshot-v1',scope:'local_readonly_snapshot',database:'moodlelike',topics:[],questions:[],legacyQuestions:[],legacyTopics:[],sourceQuestions:[]}});
for(const subject of inventory.diagnosticPreparation){
 assert.equal(subject.studentPublicationAllowed,false);
 assert.ok(subject.strictReviewSlots.every(s=>!s.questionId||subject.reviewQuestions.some(q=>q.id===s.questionId&&q.difficulty===s.difficulty&&q.topicCodes.includes(s.topicCode))));
 assert.equal(new Set(subject.strictReviewSlots.filter(s=>s.questionId).map(s=>s.questionId)).size,subject.strictMatchedSlots);
 assert.ok(subject.reviewQuestions.every(q=>q.sourceType==='past_paper'&&q.candidateReviewable&&!q.demoOnly&&q.studentPublicationAllowed===false));
}
console.log('PASS current source bindings and eight editorial drafts: notation/answer/English checks, prediction isolation, immutable source references and no approval claims.');
