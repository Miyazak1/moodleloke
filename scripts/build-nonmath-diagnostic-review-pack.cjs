'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
require('../backend/node_modules/ts-node').register({transpileOnly:true,compilerOptions:{module:'commonjs',moduleResolution:'node'}});
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const {auditQuestion,matchReviewSlots}=require('./cscapilot-english-content-inventory.cjs');
const {localRecordsFromWorkspace}=require('./csca-subject-practice-source-corpus-structured-rebuild.cjs');
const {inferAnswer}=require('./nonmath-content-technical-review-test.cjs');
const {AdaptivePlannerService}=require('../backend/src/csca-special-practice/adaptive-planner.service');
const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
const {checkRevisionModel}=require('./nonmath-diagnostic-gap-models.cjs');
const {buildSubjectPracticeStructuredSourceQuestionRevision,subjectPracticeStructuredSourceQuestionRevisionValid}=require('../backend/src/ai-questioning/subject-practice-candidate-output-novelty-policy');
const repo=path.resolve(__dirname,'..'),read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const normalized=value=>String(value).normalize('NFKC').replace(/\s+/g,' ').trim();
const band=value=>/难|挑战|hard/.test(value)?'hard':/中|medium/.test(value)?'medium':'basic';
function numericValue(text){
 const value=normalized(text).replace(/\$/g,'').replace(/[−–]/g,'-');
 const latex=value.match(/^\\+frac\{([\d.+-]+)\}\{([\d.+-]+)\}/);if(latex)return Number(latex[1])/Number(latex[2]);
 const fraction=value.match(/^\(?([\d.+-]+)\s*\/\s*([\d.+-]+)\)?/);if(fraction)return Number(fraction[1])/Number(fraction[2]);
 const radical=value.match(/^([\d.+-]*)√([\d.]+)/);if(radical)return Number(radical[1]||1)*Math.sqrt(Number(radical[2]));
 const scientific=value.match(/^([\d.+-]+)\s*[×x*]\s*10\^\(?([\d+-]+)\)?/);if(scientific)return Number(scientific[1])*10**Number(scientific[2]);
 const number=value.match(/^[+-]?(?:\d+\.?\d*|\.\d+)/);return number?Number(number[0]):NaN;
}
function numericAnswer(body,result,nearest=false){
 const ranked=body.options.map(o=>({id:o.id,value:numericValue(o.text)})).filter(o=>Number.isFinite(o.value)).map(o=>({...o,error:Math.abs(o.value-result)})).sort((a,b)=>a.error-b.error);
 assert.ok(ranked.length);assert.ok(!ranked[1]||ranked[0].error<ranked[1].error,'numerical answer must be unique');
 if(!nearest)assert.ok(ranked[0].error<=Math.max(1e-6,Math.abs(result)*0.001),'no numerical option matches calculation');
 else assert.ok(ranked[0].error<=Math.max(1e-6,Math.abs(result)*0.06),'nearest option is not a reasonable stated approximation');
 return ranked[0].id;
}
function numericProof(formula,a){
 switch(formula){
  case'uniform_distance':return(a[0]+a[1])/2*a[2];
  case'force_then_speed':return Math.sqrt(2*(a[1]-a[2])/a[0]*a[3]);
  case'inelastic_velocity':return(a[0]*a[1]+a[2]*a[3])/(a[0]+a[2]);
  case'two_equal_work_boards':return Math.sqrt(2*a[1]**2-a[0]**2);
  case'orbital_period_radius':return a[0]**(2/3);
  case'field_zero_between':return a[0]/(1+Math.sqrt(a[2]/a[1]));
  case'parallel_then_series':return a[3]/(a[0]*a[1]/(a[0]+a[1])+a[2]);
  case'magnetic_radius':return a[0]*a[1]/(a[2]*a[3]);
  case'faraday_emf':return a[0]*Math.abs(a[2]-a[1])/a[3];
  case'isothermal_pressure':return a[0]*a[1]/a[2];
  case'heat_equilibrium':return(a[0]*a[1]*a[2]+a[3]*a[4]*a[5])/(a[0]*a[1]+a[3]*a[4]);
  case'horizontal_projectile_impact':return Math.sqrt(a[0]**2+2*a[1]*a[2]);
  case'lens_magnification':return(1/(1/a[0]-1/a[1]))/a[1];
  case'standing_string':return 2*a[0]/a[1]*a[2];
  case'density_mass_fraction_molarity':return 1000*a[0]*a[1]/a[2];
  case'electron_balance':return a[0]*a[1]/a[2];
  case'equilibrium_abc':return(a[2]/a[3])/((a[0]-a[2])/a[3]*(a[1]-a[2])/a[3]);
  case'weak_acid_ka':{const h=10**(-a[1]);return h*h/(a[0]-h);}
  case'sodium_solution_fraction':return a[0]*a[3]/(a[0]*a[2]+a[1]-a[0]/2*a[4])*100;
  case'limiting_water':return Math.min(a[0],2*a[1])*a[2];
  case'crystallization':return a[0]*(a[1]-a[2])/100;
  case'impure_carbonate_gas':return a[0]*a[1]/a[2]*a[3];
  case'titration':return a[0]*a[1]/a[2];
  case'chloride_gravimetry':return a[0]*a[1]/a[2]/a[3]*100;
  default:throw Error('unknown bounded numeric model: '+formula);
 }
}
function validatorCandidate(item,explanation=item.body.explanation){return{subject:item.subject,topicId:1,blueprintId:0,sourceType:item.source.sourceType,designedDifficulty:item.designedDifficulty,questionType:'single-choice',prompt:item.body.prompt,options:item.body.options,correctAnswer:item.body.correctAnswer,explanation,knowledgeTags:[item.topicCode],optionMetadata:[],syllabusVersion:'2025'};}
function verifyItem(item,technical,validator){
 const p=item.proof,q=item.body;
 if(p.kind==='gap_revision_model'){
  assert.ok(item.editorialRevision,'Editorial models require a bound revision.');
  assert.equal(sha256(q),item.editorialRevision.draftContentSha256,'Editorial content changed after technical review.');
  return checkRevisionModel(p.model,q);
 }
 if(['numeric','nearest_numeric'].includes(p.kind)){
  const result=numericProof(p.formula,p.inputs);assert.ok(Number.isFinite(result));assert.ok(Math.abs(result-p.result)<Math.max(1e-8,Math.abs(result)*1e-10));
  return{kind:'bounded_numeric_recomputation',answer:numericAnswer(q,result,p.kind==='nearest_numeric'),result,unit:p.unit,formula:p.formula,inputs:p.inputs};
 }
 if(p.kind==='prior_technical_review'){
  const previous=technical.items.find(i=>i.key===p.key);assert.ok(previous);assert.equal(sha256(q),previous.inputDraftSha256);
  const inferred=inferAnswer(previous.proofKind,q);return{kind:inferred?'reused_bounded_technical_model':'reused_qualitative_technical_review',answer:inferred?.answer??previous.expectedAnswerIds[0],computed:inferred?.computed??null,reviewKey:p.key};
 }
 if(p.kind==='existing_equation_validator'){
  const assessments=q.options.map(o=>({id:o.id,unbalanced:validator.review(validatorCandidate({...item,body:{...q,prompt:'Check atom balance in the following chemical equation.'}},o.text)).issues.some(i=>i.code==='chemistry_unbalanced_equation')}));
  const matches=assessments.filter(a=>!a.unbalanced);assert.equal(matches.length,1);return{kind:'existing_chemistry_atom_balance_validator',answer:matches[0].id,assessments};
 }
 if(p.kind==='ion_compatibility'){
  const badPairs=[['Ca2+','CO3^2-'],['CO3^2-','H+'],['Mg2+','OH-']];const matches=q.options.filter(o=>!badPairs.some(pair=>pair.every(ion=>o.text.split(',').map(t=>t.trim()).includes(ion))));assert.equal(matches.length,1);return{kind:'bounded_ionic_compatibility_rules',answer:matches[0].id,badPairs};
 }
 if(p.kind==='empirical_formula'){
  const [mass,co2,water,mco2,mwater,ac,ah,ao]=p.inputs,nc=co2/mco2,nh=2*water/mwater,no=(mass-nc*ac-nh*ah)/ao;const min=Math.min(nc,nh,no),ratio=[nc,nh,no].map(n=>Math.round(n/min));
  const formula='C'+ratio[0]+'H'+ratio[1]+'O'+(ratio[2]===1?'':ratio[2]);const matches=q.options.filter(o=>normalized(o.text)===formula);assert.equal(matches.length,1);return{kind:'element_mass_balance',answer:matches[0].id,moles:[nc,nh,no],ratio};
 }
 if(p.kind==='hydrocarbon_formula'){
  const[n,co2,water]=p.inputs,formula='C'+Math.round(co2/n)+'H'+Math.round(2*water/n),matches=q.options.filter(o=>normalized(o.text)===formula);assert.equal(matches.length,1);return{kind:'combustion_atom_balance',answer:matches[0].id,formula};
 }
 if(p.kind==='carbon_oxygen_products'){
  const carbon=p.inputs[0]/p.inputs[1],co2=2*p.inputs[2]-carbon,co=carbon-co2;assert.ok(co>0&&co2>0);const found=q.options.filter(o=>/both CO and CO2/.test(o.text));assert.equal(found.length,1);return{kind:'coupled_carbon_oxygen_balance',answer:found[0].id,moles:{CO:co,CO2:co2}};
 }
 if(p.kind==='max_mass_charge'){
  const values=q.options.map(o=>({id:o.id,ratio:Number(o.text.match(/m = (\d+)/)?.[1])/Math.abs(Number(o.text.replace('–','-').match(/q = ([+-]?\d+)/)?.[1]))})).sort((a,b)=>b.ratio-a.ratio);assert.ok(values.every(v=>Number.isFinite(v.ratio)));return{kind:'mass_to_charge_comparison',answer:values[0].id,values};
 }
 if(p.kind==='lens_crossing'){
  const[f,u1,u2]=p.inputs,v1=1/(1/f-1/u1),v2=1/(1/f-1/u2);assert.ok(v1>0&&v2<0);return{kind:'thin_lens_branch_comparison',answer:'D',imageDistances:[v1,v2]};
 }
 if(p.kind==='incline_components')return{kind:'bounded_symbolic_argument',answer:'C',argument:'For 0<theta<pi/2, sin(theta)*cos(theta)<=1/2 and sin(theta)^2<1.'};
 return{kind:'qualitative_technical_review',answer:p.answer,reason:p.reason??item.explanation,limitations:['No generic deterministic scientific solver or independent-human review is claimed.']};
}
async function buildPack({sourceBank,specFile=path.join(repo,'docs/nonmath-diagnostic-selection-spec-20261212.json'),revisionsFile}){
 const bank=read(sourceBank);assert.equal(bank.scope,'existing_local_cscalite_readonly_not_current_moodlelike');assert.equal(bank.databaseWrites,0);
 const spec=read(specFile),recovery=read(path.join(repo,'docs/nonmath-diagnostic-source-recovery-candidates-20261211.json')),translations=read(path.join(repo,'docs/csca-chemistry-english-diagnostic-review-drafts-20261211.json')),technical=read(path.join(repo,'docs/nonmath-content-technical-review-20261212.json'));
 const localSource=localRecordsFromWorkspace(repo).records,validator=new QuestionValidatorService();
 const revisions=revisionsFile?read(revisionsFile):null;
 if(revisions){assert.equal(revisions.schemaVersion,'cscapilot-nonmath-diagnostic-editorial-revisions-v1');assert.equal(revisions.studentPublicationAllowed,false);assert.equal(revisions.independentHumanReviewCompleted,false);assert.equal(revisions.items.length,11);assert.equal(new Set(revisions.items.map(i=>i.key)).size,11);assert.ok(revisions.items.every(i=>spec.items.some(d=>d.key===i.key)));}
 function loadSource(key){
  const parts=key.split(':');
  if(parts[0]==='bank'){
   const q=bank.questions.find(q=>q.id===Number(parts[1]));assert.ok(q);assert.equal(q.status,'approved');assert.ok(['external_oer','manual_supervised_pack'].includes(q.source_type));
   return{source:{key,namespace:'historical_local_cscalite_question',id:q.id,version:q.version,sourceType:q.source_type,sourceContentSha256:sha256(q),previousTopicCode:q.topic_code,originalAnswer:q.correct_answer,publicationScope:q.review_metadata?.externalImport?.publicationScope??null},body:{prompt:q.prompt,options:q.options,correctAnswer:q.correct_answer,explanation:q.explanation},figureRequired:false};
  }
  if(parts[0]==='paper'){
   assert.ok(['physics','chemistry'].includes(parts[1]));assert.match(parts[2],/^\d{4}-\d{2}$/);const file=`docs/csca-${parts[1]}-past-paper-${parts[2]}-en-source.json`,document=read(path.join(repo,file)),q=document.questions.find(q=>q.questionNumber===parts[3]);assert.ok(q);
   return{source:{key,namespace:'local_past_paper_source',file,questionNumber:q.questionNumber,sourceType:'past_paper',sourceContentSha256:sha256(q),previousTopicCodes:q.topicCodes,originalAnswer:q.correctAnswer,usagePolicy:document.document.usagePolicy},body:{prompt:q.promptText,options:q.options,correctAnswer:q.correctAnswer,explanation:q.explanation},figureRequired:Boolean(q.analysis?.stemPattern?.hasDiagram||q.analysis?.stemPattern?.hasTable)};
  }
  if(parts[0]==='recovery'){
   const q=recovery.items.find(i=>i.source.questionId===Number(parts[1]));assert.ok(q);assert.equal(sha256(q.draft),q.draftContentSha256);
   return{source:{...q.source,key,sourceType:'source_bound_recovery_draft',originalAnswer:q.draft.correctAnswer,sourceContentSha256:q.source.sourceContentSha256,draftRevision:q.draftRevision??1,revisionKind:q.revisionKind},body:q.draft,figureRequired:false};
  }
  if(parts[0]==='translation'){
   const matches=translations.items.filter(i=>i.questionNumber===parts[1]);assert.equal(matches.length,1);const q=matches[0],source=localSource.find(r=>r.sourceDocumentId===q.sourceDocumentId&&r.questionNumber===q.questionNumber);assert.ok(source);assert.equal(sha256(source.fields),q.sourceContentSha256);
   return{source:{key,namespace:'local_source_translation_draft',file:q.sourceDocumentId,questionNumber:q.questionNumber,sourceType:'past_paper_translation_draft',sourceContentSha256:q.sourceContentSha256,originalAnswer:source.fields.answer,previousTopicCodes:q.topicCodes},body:q.translatedFields,figureRequired:false};
  }
  throw Error('unknown source kind');
 }
 const items=spec.items.map(originalDef=>{
  let def=originalDef;
  const resolved=loadSource(def.source),baseBody={...structuredClone(resolved.body),prompt:def.englishPrompt??resolved.body.prompt,explanation:def.explanation??resolved.body.explanation};
  let body=baseBody;
  const revision=revisions?.items.find(i=>i.key===def.key);
  if(revision){
   assert.equal(revision.revisionKind,'source_based_editorial_rewrite_not_translation');
   assert.equal(revision.studentPublicationAllowed,false);assert.equal(revision.independentHumanReviewCompleted,false);
   assert.equal(revision.baseSourceKey,def.source);assert.equal(revision.baseSourceContentSha256,resolved.source.sourceContentSha256,'Source changed after editorial binding.');
   assert.equal(revision.baseDraftContentSha256,sha256(baseBody),'Base draft changed after editorial binding.');
   assert.deepEqual(revision.originalDraft,baseBody);assert.equal(revision.draftContentSha256,sha256(revision.draft));
   assert.ok(revision.revisionReason&&revision.difficultyRationale&&revision.references.length);
   body=structuredClone(revision.draft);
   def={...def,designedDifficulty:revision.designedDifficulty,proof:revision.proof,reviewNotes:[...def.reviewNotes,revision.revisionReason,'New editorial rewrite, not a faithful translation or a formally approved question.']};
  }
  assert.deepEqual(body.options.map(o=>o.id),['A','B','C','D']);assert.ok(['A','B','C','D'].includes(body.correctAnswer));
  if(!revision)assert.equal(body.correctAnswer,resolved.source.originalAnswer);
  const english=auditQuestion({id:def.key,language:'en',fields:{...body,answer:body.correctAnswer}});assert.equal(english.structuralEnglishComplete,true,def.key+' English incomplete');
  assert.ok(body.options.every(o=>!/(?:\d+:\d+\s*[AP]M|translation pending)/i.test(o.text)),'corrupt option');
  const figureRequired=revision?false:resolved.figureRequired;
  const item={...def,source:resolved.source,body,draftContentSha256:sha256(body),figureRequired,figureStatus:figureRequired?'hold_required_original_figure_missing':revision?'new_self_contained_text_task_original_source_not_repaired':'no_figure_required',humanReviewCompleted:false,studentPublicationAllowed:false};
  if(revision){
   item.editorialRevision={...revision,originalFigureRequired:resolved.figureRequired,originalSourceBody:resolved.body,originalCandidateStillHeld:['c15','c17'].includes(def.key)};
   item.structuredSourceRevision=buildSubjectPracticeStructuredSourceQuestionRevision({sourceSystem:'local_file',documentId:'unpublished-nonmath-editorial-20261212',questionOrdinal:def.key,subject:def.subject,language:'en',prompt:body.prompt,options:body.options,answer:body.correctAnswer,explanation:body.explanation});
   assert.ok(subjectPracticeStructuredSourceQuestionRevisionValid(item.structuredSourceRevision));
  }
  item.semanticIdentity=sha256([normalized(body.prompt).toLowerCase(),body.options.map(o=>normalized(o.text).toLowerCase()).sort(),normalized(body.options.find(o=>o.id===body.correctAnswer).text).toLowerCase()]);
  item.verification=verifyItem(item,technical,validator);assert.equal(item.verification.answer,body.correctAnswer,def.key+' recomputed answer conflict');
  const review=validator.review(validatorCandidate(item));item.existingValidator={status:review.status,issues:review.issues,dimensions:review.dimensions};
  const holds=[];if(item.figureRequired)holds.push('required_source_figure_missing');if(def.key==='c15'&&!revision)holds.push('collection_terminology_and_uniqueness_review');
  if(review.issues.some(i=>i.severity==='error'))holds.push('existing_validator_error_requires_review');
  item.technicalHolds=holds;item.technicalStatus=holds.length?'held_for_specific_review':'technically_reviewable_not_formally_approved';return item;
 });
 assert.equal(items.length,52);assert.equal(new Set(items.map(i=>i.source.key)).size,52,'no source instance reused across the two review sets');
 const subjects=[];
 for(const subject of ['physics','chemistry']){
  const syllabus=read(path.join(repo,`docs/csca-${subject}-syllabus-2025.json`)),topics=syllabus.topics.map((t,i)=>({...t,id:i+1}));
  const plan=await new AdaptivePlannerService({cscaExamTopic:{findMany:async()=>topics}}).planDiagnosticRound(subject,20);
  const slots=plan.plannedTopics.map((t,i)=>({slot:i+1,topicCode:t.code,difficulty:band(t.targetDifficulty)})),pool=items.filter(i=>i.subject===subject),primary=pool.filter(i=>i.role==='primary_candidate').sort((a,b)=>a.slot-b.slot);
  assert.equal(primary.length,20);assert.equal(pool.filter(i=>i.role==='reserve').length,6);assert.equal(new Set(primary.map(i=>i.topicCode)).size,topics.length);assert.deepEqual(primary.map(i=>i.topicCode),slots.map(s=>s.topicCode));
  const eligible=pool.filter(i=>!i.technicalHolds.length).map(i=>({id:i.key,topicCodes:[i.topicCode],difficulty:i.designedDifficulty,sourceIdentity:i.semanticIdentity})),strict=matchReviewSlots(slots,eligible,true);
  subjects.push({subject,primaryCandidateCount:20,reserveCount:6,syllabusTopicCount:topics.length,primaryTopicCoverage:topics.map(t=>t.code),primaryDifficultyCounts:primary.reduce((a,i)=>(a[i.designedDifficulty]=(a[i.designedDifficulty]??0)+1,a),{}),
   blueprintOrigin:'existing AdaptivePlannerService.planDiagnosticRound, canonical syllabus input, no runtime changes',blueprintCaveat:'Preview uses canonical syllabus order; production published topic IDs/legacy aliases must be checked separately.',targetDifficultyCounts:{basic:4,medium:8,hard:8},strictMatchedSlots:strict.filter(s=>s.questionId).length,
   strictSlotPreview:strict,unfilledStrictSlots:strict.filter(s=>!s.questionId),technicalHolds:pool.filter(i=>i.technicalHolds.length).map(i=>({key:i.key,reasons:i.technicalHolds})),readyForFormalTwentyQuestionDiagnostic:false});
 }
 return{schemaVersion:'cscapilot-nonmath-diagnostic-review-pack-v1',scope:'offline_source_bound_review_materials',date:'2026-12-12',specSha256:sha256(spec),sourceBankSha256:sha256(bank),editorialRevisionsSha256:revisions?sha256(revisions):null,subjects,items,
  sourceExclusions:[{source:'bank:1128',reason:'Clock-formatted corrupt options and unstated photon-to-electron efficiency.'},{source:'bank:1208',reason:'Given moving-launcher model optimizes near 43 degrees, not the stored 49-degree answer; cannot preserve answer as a verified candidate.'},{source:'bank:1247',reason:'Halving one mass requires halving one charge, matching B rather than stored D.'},{source:'bank:1233',reason:'Cycle heat/work sign convention is ambiguous; stored opposite-sign statement is unsafe without a scoped revision.'},{source:'bank:2492',reason:'Damaged unit in an option and positronium reduced-mass content beyond this basic atomic-topic review.'},{source:'paper:physics:2026-04:9',reason:'Watermark residue in an option; choose a clean source rather than silently edit the original.'}],
  studentPublicationAllowed:false,independentHumanReviewCompleted:false,completeTwentyQuestionDiagnosticReady:false,databaseWrites:0,providerCalls:0,limitations:['Candidate count and topic-label coverage do not prove the required difficulty mix.','Technical holds remain excluded from strict matching.','All new English solutions, mapping and difficulty suggestions require the existing formal review/admission workflow.','No archived approval, manual Chinese approval or ordinary-practice scope is promoted to new diagnostic approval.']};
}
function buildDraftImportPayload(pack){
 assert.equal(pack.studentPublicationAllowed,false);
 const topics=[],bindings=[];
 for(const subject of ['physics','chemistry']){
  const syllabus=read(path.join(repo,`docs/csca-${subject}-syllabus-2025.json`));
  for(const topic of syllabus.topics){
   const items=pack.items.filter(i=>i.subject===subject&&i.topicCode===topic.code);
   if(!items.length)continue;
   const slug=`review-20261212-${subject}-${topic.code.toLowerCase()}`;
   const questions=items.map((item,index)=>{
    assert.equal(item.studentPublicationAllowed,false);assert.equal(item.technicalHolds.length,0,'Held material cannot enter this draft staging payload.');
    // The existing special-practice store uses Chinese as its default body.
    // English is a localization, even when editorial review started in English.
    const defaultBody=item.localizations?.zh??item.body;
    const fields={prompt:defaultBody.prompt,options:defaultBody.options,correctAnswer:defaultBody.correctAnswer,explanation:defaultBody.explanation,knowledgeTags:[item.topicCode],difficulty:item.designedDifficulty};
    bindings.push({topicSlug:slug,orderNumber:index+1,candidateKey:item.key,canonicalExamTopicCode:topic.code,source:item.source,draftContentSha256:item.draftContentSha256,storedDefaultContentSha256:sha256(defaultBody),defaultLanguage:item.localizations?.zh?'zh':'en',editorialRewrite:Boolean(item.editorialRevision),studentPublicationAllowed:false});
    return{orderNumber:index+1,questionType:'single-choice',...fields,localizations:item.localizations??{en:fields},status:'draft'};
   });
   topics.push({subject,module:topic.module,slug,title:topic.title,description:'Unpublished diagnostic review staging. Formal content review, topic mapping and admission are still required.',overview:topic.examScope,focusItems:topic.skills,studyAdvice:'Review the bound source and every option before any publication.',questionCount:questions.length,status:'draft',questions});
  }
 }
 assert.equal(bindings.length,pack.items.length);
 return{payload:{topics},manifest:{scope:'draft_import_preparation_only_not_executed',existingImportRoute:'/api/v1/admin/special-practice/import',legacyApprovalRouteRetired:true,canonicalMappingApplied:false,bindings,studentPublicationAllowed:false,databaseWrites:0}};
}
async function main(){const args=Object.fromEntries(process.argv.slice(2).map(a=>a.replace(/^--/,'').split(/=(.*)/s).slice(0,2)));if(!args['source-bank']||!args['out-dir'])throw Error('Use --source-bank=<explicit readonly export> [--revisions=<bound editorial revisions>] --out-dir=<new local directory>');const pack=await buildPack({sourceBank:args['source-bank'],revisionsFile:args.revisions});fs.mkdirSync(args['out-dir'],{recursive:true});fs.writeFileSync(path.join(args['out-dir'],'review-pack.json'),JSON.stringify(pack,null,2),{flag:'wx'});
 if(args.revisions){const staging=buildDraftImportPayload(pack);for(const[name,value]of[['draft-import-payload',staging.payload],['draft-import-bindings',staging.manifest]])fs.writeFileSync(path.join(args['out-dir'],name+'.json'),JSON.stringify(value,null,2),{flag:'wx'});}
 const lines=['# 物理、化学二十题候选与备用题审阅包','','仅本地待审材料：两科各20道主候选、6道备用题。不是已发布诊断，严格配比和图示缺项见下表。',''];
 for(const s of pack.subjects){lines.push(`## ${s.subject}：主候选20题、备用6题`,'',`大纲主题：${s.syllabusTopicCount}；按建议难度的严格蓝图匹配：${s.strictMatchedSlots}/20；未补齐题位：${s.unfilledStrictSlots.map(x=>x.slot+' '+x.topicCode+' '+x.difficulty).join('；')||'无（仍需正式审核）'}`,'');for(const i of pack.items.filter(i=>i.subject===s.subject)){lines.push(`### ${i.key} · ${i.role} · ${i.topicCode} · 建议 ${i.designedDifficulty}`,'',`来源：${i.source.key}；源指纹 ${i.source.sourceContentSha256}。`,`技术状态：${i.technicalStatus}；${i.technicalHolds.join(', ')||'仍需正式内容审核'}`,'',i.body.prompt,'',...i.body.options.map(o=>o.id+'. '+o.text),'',`${i.editorialRevision?'新改编稿答案':'原答案（未更改）'}：${i.body.correctAnswer}`,'',i.body.explanation,'',...i.reviewNotes.map(n=>'审查备注：'+n),'');if(i.editorialRevision){const r=i.editorialRevision;lines.push('原候选稿（保留以供差异审核）：','',r.originalDraft.prompt,'',...r.originalDraft.options.map(o=>o.id+'. '+o.text),'',`原候选答案：${r.originalDraft.correctAnswer}；原稿指纹 ${r.baseDraftContentSha256}`,'',...r.references.map(url=>'核对参考：'+url),'');}}}
 fs.writeFileSync(path.join(args['out-dir'],'review-pack.md'),lines.join('\n')+'\n',{flag:'wx'});console.log(JSON.stringify({candidateCount:pack.items.length,subjects:pack.subjects.map(s=>({subject:s.subject,primary:s.primaryCandidateCount,reserve:s.reserveCount,strictMatchedSlots:s.strictMatchedSlots,unfilled:s.unfilledStrictSlots,holds:s.technicalHolds})),publicationAllowed:false},null,2));}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={buildPack,numericValue,numericProof,verifyItem,buildDraftImportPayload};
