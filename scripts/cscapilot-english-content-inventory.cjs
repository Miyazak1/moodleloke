#!/usr/bin/env node
'use strict';
// Offline content inventory only. No provider, database connection or publication.
const fs=require('node:fs'),path=require('node:path');
const {localRecordsFromWorkspace}=require('./csca-subject-practice-source-corpus-structured-rebuild.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {protectedTokens}=require('./csca-subject-practice-source-corpus-translation-response-gate.cjs');
const subjects=['math','physics','chemistry'];
const han=value=>/[\u3400-\u9fff]/.test(String(value??''));
const text=value=>String(value??'').trim();
const options=value=>Array.isArray(value)?value.map((o,i)=>typeof o==='string'?{id:String.fromCharCode(65+i),text:o}:{id:text(o.id),text:text(o.text)}):[];
function auditQuestion(record){
 const b=record.fields,l=b.localizations?.en??{},native=record.language==='en',en={prompt:native?b.prompt:(l.prompt??b.prompt),options:native?b.options:(l.options??b.options),explanation:native?b.explanation:(l.explanation??b.explanation)};
 const gaps=[],warnings=[],baseOptions=options(b.options),englishOptions=options(en.options);
 for(const k of ['prompt','explanation']){if(!text(en[k]))gaps.push(k+'_missing');else if(han(en[k]))gaps.push(k+'_contains_chinese');}
 if(!englishOptions.length||englishOptions.some(o=>!o.id||!o.text))gaps.push('options_missing');
 if(englishOptions.some(o=>han(o.text)))gaps.push('options_contain_chinese');
 if(JSON.stringify(baseOptions.map(o=>o.id))!==JSON.stringify(englishOptions.map(o=>o.id))||new Set(englishOptions.map(o=>o.id)).size!==englishOptions.length)gaps.push('option_ids_or_order_changed');
 const answers=text(b.answer).split(/[\s,;|]+/).filter(Boolean);
 if(!answers.length||answers.some(a=>!baseOptions.some(o=>o.id===a)))gaps.push('answer_key_invalid_or_missing');
 if(l.correctAnswer!==undefined&&text(l.correctAnswer)!==text(b.answer))gaps.push('localized_answer_changed');
 if(/not translated|translation pending|explanation unavailable|full standard explanation.*not translated/i.test(text(en.explanation)))gaps.push('explanation_placeholder');
 // Historical published seed rows sometimes contain fluent English but no
 // question-specific solution. Do not count that shared template as a translation.
 if(/Analyze the conditions in the question and compare them with choices A-D\.[\s\S]*Review the related rule, formula, or definition before moving to the next question\./i.test(text(en.explanation))&&!gaps.includes('explanation_placeholder'))gaps.push('explanation_placeholder');
 if(englishOptions.some(o=>/^Option\s+[A-Z]$/i.test(o.text)))warnings.push('generic_option_placeholder');
 if(!native&&Object.keys(l).length){const before=protectedTokens(JSON.stringify([b.prompt,b.options,b.explanation])),after=protectedTokens(JSON.stringify([en.prompt,en.options,en.explanation]));if(JSON.stringify(before)!==JSON.stringify(after))warnings.push('protected_notation_requires_review');}
 if(record.diagramRequired)warnings.push('source_diagram_requires_visual_verification');
 if(record.existingIssues?.length)warnings.push('existing_source_quality_issues');
 return {id:record.id,subject:record.subject,layer:record.layer,language:record.language,sourceType:record.sourceType,version:record.version??null,topicCodes:record.topicCodes??[],difficulty:record.difficulty??null,reviewStatus:record.reviewStatus??'not_recorded',demoOnly:Boolean(record.demoOnly),sourceLineageKey:record.sourceLineageKey??null,sourceContentSha256:sha256(b),englishContentSha256:sha256(en),gaps,warnings,structuralEnglishComplete:gaps.length===0,studentPublicationAllowed:false,sourceExcerpt:text(b.prompt).slice(0,160)};
}
function group(rows,key){const result={};for(const row of rows){const name=key(row);(result[name]??=[]).push(row);}return result;}
function summary(rows){return {total:rows.length,demoOnly:rows.filter(r=>r.demoOnly).length,nativeEnglish:rows.filter(r=>r.language==='en').length,structuralEnglishComplete:rows.filter(r=>r.structuralEnglishComplete).length,withContentGaps:rows.filter(r=>r.gaps.length).length,withWarnings:rows.filter(r=>r.warnings.length).length,approved:rows.filter(r=>r.reviewStatus==='approved').length,gaps:Object.fromEntries(Object.entries(group(rows.flatMap(r=>r.gaps.map(g=>({g}))),r=>r.g)).map(([k,v])=>[k,v.length]))};}

// This prepares existing content for review. It never grants runtime admission.
// Match distinct source/content identities globally; a greedy per-topic count can
// incorrectly reuse one multi-topic question for several diagnostic slots.
function matchReviewSlots(slots, rows, exactDifficulty) {
 const owner=new Map(), assignment=new Map();
 function assign(slotIndex, visited) {
  const slot=slots[slotIndex];
  for(const row of rows) {
   if(!row.topicCodes.includes(slot.topicCode)||(exactDifficulty&&row.difficulty!==slot.difficulty))continue;
   const identity=row.sourceIdentity;
   if(visited.has(identity))continue;
   visited.add(identity);
   const previous=owner.get(identity);
   if(previous===undefined||assign(previous,visited)){
    owner.set(identity,slotIndex);assignment.set(slotIndex,row);return true;
   }
  }
  return false;
 }
 slots.forEach((_,index)=>assign(index,new Set()));
 return slots.map((slot,index)=>({...slot,questionId:assignment.get(index)?.id??null}));
}

function auditHistoricalPracticeRows(legacyRows, legacyTopics, externalRows) {
 const targetTopics=[
  ['P-THERM-001','physics-molecular-kinetic',/molecular|molecules|kinetic energy/i],
  ['P-THERM-003','physics-thermodynamics-first-law',/internal energy|first law|work.*heat|heat.*work/i],
  ['P-OPT-002','physics-physical-optics',/interference|diffraction|polariz/i],
  ['P-MODERN-001','physics-photoelectric-effect',/photoelectric|photoelectron|threshold frequency/i],
  ['P-MODERN-002','physics-atomic',/atom.*energy level|energy level.*atom|hydrogen atom/i],
  ['P-MODERN-003','physics-nuclear',/half.life|nuclear|radioactiv|mass defect/i],
  ['C-BASIC-005','chemistry-ideal-gas',/ideal gas|gas law|gas constant|pressure.*gas|gas.*pressure/i]
 ];
 const rows=legacyRows.filter(q=>['physics','chemistry'].includes(q.subject)).map(q=>({
  ...auditQuestion({id:`archive:special_practice:${q.id}:v${q.version}`,subject:q.subject,layer:'historical_legacy_practice',language:'zh',reviewStatus:q.status,
   fields:{prompt:q.prompt,options:q.options,answer:q.correctAnswer,explanation:q.explanation,localizations:q.localizations}}),
  slug:legacyTopics.find(t=>t.id===q.topicId)?.slug??'',
  englishPrompt:text(q.localizations?.en?.prompt)
 }));
 const external=externalRows.map(q=>({...auditQuestion({id:`local:csca_question:${q.id}:v${q.version}`,subject:q.subject,layer:'historical_local_question_bank',language:/[\u3400-\u9fff]/.test(q.prompt)?'zh':'en',reviewStatus:q.status,
  fields:{prompt:q.prompt,options:q.options,answer:q.correct_answer,explanation:q.explanation,localizations:q.generation_metadata?.localizations??{}}}),topicCode:q.topic_code,sourceType:q.source_type,
  publicationScope:q.review_metadata?.externalImport?.publicationScope??null}));
 return {scope:'historical_content_evidence_not_current_moodlelike_inventory',studentPublicationAllowed:false,databaseWrites:0,
  legacyPublishedNonAiRows:rows.filter(r=>r.reviewStatus==='published'&&!r.slug.startsWith('csca-ai-')).length,
  sharedEnglishExplanationPlaceholders:rows.filter(r=>r.gaps.includes('explanation_placeholder')).length,
  existingLocalFourOptionRows:external.length,
  sourceSummary:['physics','chemistry'].map(subject=>({subject,legacy:summary(rows.filter(r=>r.subject===subject&&!r.slug.startsWith('csca-ai-'))),existingFourChoice:summary(external.filter(r=>r.subject===subject))})),
  targetTopics:targetTopics.map(([code,slug,pattern])=>{
   const legacy=rows.filter(r=>r.slug===slug),local=external.filter(r=>r.topicCode===code);
   return {topicCode:code,legacySlug:slug,historicalPublishedRows:legacy.filter(r=>r.reviewStatus==='published').length,
    genericExplanationRows:legacy.filter(r=>r.gaps.includes('explanation_placeholder')).length,
    lexicalReviewLeads:legacy.filter(r=>pattern.test(r.englishPrompt)).map(r=>r.id),
    existingFourOptionRows:local.length,existingFourOptionSourceTypes:[...new Set(local.map(r=>r.sourceType))],
    initialDiagnosticAdmissionEstablished:false,
    warning:'Directory labels, lexical matches and approved/ordinary-practice status do not establish diagnostic topic coverage or a reviewed translation.'};
  }),limitations:['Historical and current local IDs must never be merged without explicit lineage/version mapping.','Lexical matches are review leads only, not semantic approval.','Nonstandard external options must not be truncated into a four-choice question.','Shared legacy explanation templates are not question-specific solutions.']};
}

function diagnosticPreparation(workspaceRoot, rows) {
 return ['physics','chemistry'].map(subject=>{
  const syllabus=JSON.parse(fs.readFileSync(path.join(workspaceRoot,`docs/csca-${subject}-syllabus-2025.json`),'utf8'));
  const topics=syllabus.topics.map((t,index)=>({...t,order:index})).sort((a,b)=>(b.weight??1)-(a.weight??1)||a.order-b.order);
  const papers=rows.filter(r=>r.subject===subject&&r.layer==='source_file'&&r.sourceType==='past_paper'&&!r.demoOnly);
  const sourceCache=new Map();
  const enriched=papers.map(row=>{
   const [file,number]=[row.sourceDocumentId,row.questionNumber];
   if(!sourceCache.has(file))sourceCache.set(file,JSON.parse(fs.readFileSync(path.join(workspaceRoot,file),'utf8')));
   const document=sourceCache.get(file),q=document.questions.find((q,i)=>String(q.questionNumber||i+1)===number);
   const baseOptions=options(q.options);
   return {...row,sourceIdentity:sha256([text(q.promptText),baseOptions,text(q.correctAnswer)]),
    candidateReviewable:row.structuralEnglishComplete&&!row.warnings.length&&baseOptions.length===4&&baseOptions.map(o=>o.id).join('')==='ABCD'&&document.document.usagePolicy?.allowQuestionDisplay===true,
    sourceFields:{prompt:q.promptText,options:q.options,correctAnswer:q.correctAnswer,explanation:q.explanation},sourceLabel:document.document.sourceLabel};
  });
  const reviewable=enriched.filter(r=>r.candidateReviewable);
  const cells=topics.flatMap(topic=>['basic','medium','hard'].map(difficulty=>{
   const matching=enriched.filter(r=>r.topicCodes.includes(topic.code)&&r.difficulty===difficulty);
   return {topicCode:topic.code,title:topic.title,difficulty,
    existingEnglish:matching.filter(r=>r.structuralEnglishComplete).length,
    diagramOrQualityHold:matching.filter(r=>r.structuralEnglishComplete&&!r.candidateReviewable).length,
    reviewableExistingEnglish:reviewable.filter(r=>r.topicCodes.includes(topic.code)&&r.difficulty===difficulty).length,
    translationCandidates:matching.filter(r=>!r.structuralEnglishComplete).map(r=>r.id)};
  }));
  // Mirror current non-math planner order, including its hard/challenge bands.
  // Syllabus order is a source-only preview; actual published DB IDs may differ.
  const bands=['basic','medium','medium','hard','hard'];
  const slots=Array.from({length:20},(_,i)=>({slot:i+1,topicCode:topics[i%topics.length].code,difficulty:bands[i%bands.length]}));
  const strict=matchReviewSlots(slots,reviewable,true),coverage=matchReviewSlots(slots,reviewable,false);
  const selected=new Set([...strict,...coverage].map(s=>s.questionId).filter(Boolean));
  return {subject,scope:'offline_source_review_preparation_not_runtime_inventory',topicCount:topics.length,
   existingEnglishPastPaperCount:enriched.filter(r=>r.structuralEnglishComplete).length,
   reviewableCount:reviewable.length,cells,
   topicsWithoutEnglish:topics.filter(t=>!enriched.some(r=>r.topicCodes.includes(t.code)&&r.structuralEnglishComplete)).map(t=>t.code),
   topicsWithoutAnySource:topics.filter(t=>!enriched.some(r=>r.topicCodes.includes(t.code))).map(t=>t.code),
   requestedPlannerDifficultyCounts:{basic:4,medium:8,hard:8},strictMatchedSlots:strict.filter(s=>s.questionId).length,
   coverageOnlyMatchedSlots:coverage.filter(s=>s.questionId).length,strictReviewSlots:strict,coverageOnlyReviewSlots:coverage,
   reviewQuestions:enriched.filter(r=>selected.has(r.id)),
   translationPriority:enriched.filter(r=>!r.structuralEnglishComplete).map(r=>({id:r.id,sourceDocumentId:r.sourceDocumentId,questionNumber:r.questionNumber,sourceContentSha256:r.sourceContentSha256,
    topicCodes:r.topicCodes,difficulty:r.difficulty,fillsMissingEnglishCell:cells.some(c=>!c.existingEnglish&&c.difficulty===r.difficulty&&r.topicCodes.includes(c.topicCode)),
    blockedByOriginalFigure:r.warnings.includes('source_diagram_requires_visual_verification'),sourceFields:r.sourceFields})).sort((a,b)=>Number(b.fillsMissingEnglishCell)-Number(a.fillsMissingEnglishCell)||a.id.localeCompare(b.id)),
   studentPublicationAllowed:false,independentHumanReviewCompleted:false,
   limitations:['Existing English is structural completeness, not semantic/scientific approval.','The live non-math picker can relax planner difficulty; this report never calls that exact difficulty coverage.','Publication, actual database order, source review and original figures must be verified before real three-subject acceptance.']};
 });
}
function buildInventory({workspaceRoot,snapshot}){
 if(snapshot.schemaVersion!=='cscapilot-local-content-snapshot-v1'||snapshot.scope!=='local_readonly_snapshot'||snapshot.database!=='moodlelike')throw Error('Only explicit local moodlelike content snapshots are accepted');
 const local=localRecordsFromWorkspace(workspaceRoot),documents=new Map();
 for(const record of local.records){if(!documents.has(record.sourceDocumentId)){const payload=JSON.parse(fs.readFileSync(path.join(workspaceRoot,record.sourceDocumentId),'utf8'));documents.set(record.sourceDocumentId,payload);}}
 const rows=local.records.map(record=>{const doc=documents.get(record.sourceDocumentId),q=doc.questions.find((q,i)=>String(q.questionNumber||i+1)===record.questionNumber);return {...auditQuestion({...record,id:record.sourceQuestionId,layer:'source_file',sourceType:doc.document.sourceType,sourceLineageKey:record.documentFamilyIdentity+'|'+record.questionNumber,topicCodes:q.topicCodes??[],difficulty:q.analysis?.difficulty,reviewStatus:q.reviewStatus,diagramRequired:Boolean(q.analysis?.stemPattern?.hasDiagram||q.analysis?.stemPattern?.hasTable),existingIssues:q.analysisIssues??[],fields:record.fields}),sourceDocumentId:record.sourceDocumentId,questionNumber:record.questionNumber};});
 const topicById=new Map(snapshot.topics.map(t=>[t.id,t]));
 for(const q of snapshot.questions){const meta=q.generation_metadata??{},topic=topicById.get(q.topic_id);rows.push(auditQuestion({id:'csca_question:'+q.id,subject:q.subject,layer:'local_question_bank',language:'zh',sourceType:q.source_type,version:q.version,topicCodes:[topic?.code].filter(Boolean),difficulty:q.designed_difficulty,reviewStatus:q.status,demoOnly:/demo|fixture|smoke/i.test(q.source_type)||meta.marker==='LOCAL_DEMO_ONLY',fields:{prompt:q.prompt,options:q.options,answer:q.correct_answer,explanation:q.explanation,localizations:meta.localizations??{}}}));}
 for(const q of snapshot.legacyQuestions){const topic=snapshot.legacyTopics.find(t=>t.id===q.topic_id);rows.push(auditQuestion({id:'special_practice:'+q.id,subject:topic?.subject,layer:'legacy_question_bank',language:'zh',sourceType:'special_practice',version:q.version,topicCodes:[topic?.slug].filter(Boolean),reviewStatus:q.status,fields:{prompt:q.prompt,options:q.options,answer:q.correct_answer,explanation:q.explanation,localizations:q.localizations??{}}}));}
 for(const q of snapshot.sourceQuestions)rows.push(auditQuestion({id:'csca_source_question:'+q.id,subject:q.subject,layer:'local_source_bank',language:q.language,sourceType:'source_question',topicCodes:q.topic_codes,reviewStatus:q.review_status,fields:{prompt:q.prompt_text,options:q.options,answer:q.correct_answer,explanation:q.explanation,localizations:q.analysis?.localizations??{}}}));
 const topicSummary=[];for(const [code,topicRows]of Object.entries(group(rows.filter(r=>r.layer==='source_file').flatMap(r=>(r.topicCodes.length?r.topicCodes:['UNMAPPED']).map(code=>({...r,code}))),r=>r.subject+'|'+r.code)))topicSummary.push({key:code,...summary(topicRows)});
 const overview=subjects.map(subject=>({subject,sourceFiles:summary(rows.filter(r=>r.subject===subject&&r.layer==='source_file')),localBank:summary(rows.filter(r=>r.subject===subject&&['local_question_bank','legacy_question_bank'].includes(r.layer)))}));
 const priorities=rows.filter(r=>!r.demoOnly&&(r.gaps.length||r.warnings.length||r.reviewStatus!=='approved')).map(r=>({id:r.id,subject:r.subject,priority:r.subject==='math'&&r.sourceType==='past_paper'?1:r.sourceType==='past_paper'?2:3,action:r.gaps.some(g=>/chinese|placeholder|missing/.test(g))?'translation_or_source_repair':'review_existing_english_do_not_retranslate',reasons:[...r.gaps,...r.warnings,...(r.reviewStatus!=='approved'?['approval_not_established']:[])],sourceLineageKey:r.sourceLineageKey,sourceContentSha256:r.sourceContentSha256,existingPipeline:'source-corpus-translation-work-pack → response-gate → human-review → revision-materialize → progress',publicationAllowed:false})).sort((a,b)=>a.priority-b.priority||a.id.localeCompare(b.id));
 const syllabus=JSON.parse(fs.readFileSync(path.join(workspaceRoot,'docs/csca-math-syllabus-2025.json'),'utf8'));
 const priorityMathTopics=syllabus.topics.map(topic=>({code:topic.code,title:topic.title,weight:topic.weight,pastPaper:summary(rows.filter(r=>r.layer==='source_file'&&r.subject==='math'&&r.sourceType==='past_paper'&&r.topicCodes.includes(topic.code))),difficultyCounts:Object.fromEntries(Object.entries(group(rows.filter(r=>r.layer==='source_file'&&r.subject==='math'&&r.sourceType==='past_paper'&&r.topicCodes.includes(topic.code)),r=>r.difficulty??'unmapped')).map(([k,v])=>[k,v.length]))}));
 return {schemaVersion:'cscapilot-english-content-inventory-v1',scope:'local_only_not_production_coverage',snapshotSha256:sha256(snapshot),sourceSetSha256:local.sourceSetSha256,sourceFileCount:documents.size,overview,topics:topicSummary,priorityMathTopics,rows,priorities,diagnosticPreparation:diagnosticPreparation(workspaceRoot,rows),diagnosticReadiness:{approvedNonDemoLocalEnglishRows:rows.filter(r=>r.layer==='local_question_bank'&&!r.demoOnly&&r.structuralEnglishComplete&&r.reviewStatus==='approved').length,admissionEstablished:false,reason:'Content and diagnostic admission require existing review/publication and real supply validation; inventory does not approve them.'},excludedSourceQuestions:[...documents].map(([file,d])=>({file,count:d.document?.excludedQuestions?.length??0})),providerCalls:0,costUsd:0,databaseWrites:0,studentPublicationAllowed:false,limitations:['English completeness is structural, not a semantic or scientific approval.','Local demo rows are excluded from real content coverage and repair priorities.','Original-language references and generated ordinary practice are not diagnostic admission.','This report is an inventory input, not a qualified capacity/work-pack or review attestation.']};
}
function loadHistoricalPracticeAudit(archiveSqlPath, bankSnapshotPath) {
 const {parseCopyRows,decodeCopyText}=require('./csca-subject-practice-source-corpus-dump-mirror-audit.cjs');
 const sql=fs.readFileSync(archiveSqlPath,'utf8'),bank=JSON.parse(fs.readFileSync(bankSnapshotPath,'utf8'));
 if(bank.scope!=='existing_local_cscalite_readonly_not_current_moodlelike'||bank.databaseWrites!==0||!Array.isArray(bank.questions))throw Error('Explicit historical local read-only content evidence required');
 const legacyTopics=parseCopyRows(sql,'special_practice_topics').map(t=>({id:Number(t.id),subject:t.subject,slug:t.slug}));
 const legacyRows=parseCopyRows(sql,'special_practice_questions').map(q=>({id:Number(q.id),version:Number(q.version),topicId:Number(q.topic_id),subject:legacyTopics.find(t=>t.id===Number(q.topic_id))?.subject,status:q.status,
  prompt:decodeCopyText(q.prompt),options:JSON.parse(decodeCopyText(q.options)),correctAnswer:decodeCopyText(q.correct_answer),explanation:decodeCopyText(q.explanation),localizations:JSON.parse(decodeCopyText(q.localizations)||'null')}));
 return {...auditHistoricalPracticeRows(legacyRows,legacyTopics,bank.questions),evidence:{archiveSqlPath,archiveContentSha256:sha256(sql),bankSnapshotPath,bankSnapshotSha256:sha256(bank)}};
}

function run(){
 const args=Object.fromEntries(process.argv.slice(2).map(s=>s.replace(/^--/,'').split(/=(.*)/s).slice(0,2)));
 if(!args.snapshot||!args['out-dir'])throw Error('Usage: --snapshot=<readonly content JSON> --out-dir=<new task directory>');
 if(Boolean(args['archive-content-sql'])!==Boolean(args['historical-bank-snapshot']))throw Error('Historical archive and bank snapshot must both be explicit');
 const report=buildInventory({workspaceRoot:path.resolve(__dirname,'..'),snapshot:JSON.parse(fs.readFileSync(args.snapshot,'utf8'))});
 if(args['archive-content-sql'])report.historicalPracticeAudit=loadHistoricalPracticeAudit(args['archive-content-sql'],args['historical-bank-snapshot']);
 fs.mkdirSync(args['out-dir'],{recursive:true});
 for(const [name,data]of [['inventory',report],['priorities',report.priorities],['diagnostic-preparation',report.diagnosticPreparation],...(report.historicalPracticeAudit?[['historical-bank-audit',report.historicalPracticeAudit]]:[])]){
  fs.writeFileSync(path.join(args['out-dir'],name+'.json'),JSON.stringify(data,null,2),{flag:'wx'});
 }
 console.log(JSON.stringify({sourceFileCount:report.sourceFileCount,overview:report.overview,topicCount:report.topics.length,priorityCount:report.priorities.length,historicalEvidenceIncluded:Boolean(report.historicalPracticeAudit),providerCalls:0,databaseWrites:0},null,2));
}
if(require.main===module)try{run()}catch(e){console.error(e.message);process.exitCode=1}
module.exports={auditQuestion,buildInventory,summary,matchReviewSlots,diagnosticPreparation,auditHistoricalPracticeRows,loadHistoricalPracticeAudit};
