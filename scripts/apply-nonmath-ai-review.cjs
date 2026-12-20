'use strict';
// Apply this dated editorial review to its exact immutable parent. No network,
// publication, approval or database operation takes place in this module.
const assert = require('node:assert/strict');
const { sha256 } = require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const { bilingualChecks } = require('./build-nonmath-bilingual-review.cjs');
const { localRecordsFromWorkspace } = require('./csca-subject-practice-source-corpus-structured-rebuild.cjs');
const { QuestionValidatorService } = require('../backend/src/ai-questioning/question-validator.service');
const { buildSubjectPracticeStructuredSourceQuestionRevision: sourceRevision,
  subjectPracticeStructuredSourceQuestionRevisionValid: validRevision
} = require('../backend/src/ai-questioning/subject-practice-candidate-output-novelty-policy');
const ledger = require('../docs/nonmath-ai-content-review-20261215.json');
const letters = 'ABCD';
const ordinary = 'ordinary_practice_followup';

function paperSource(source, translations) {
  if (!source.file) return false;
  assert.match(source.file, /^docs\/csca-(physics|chemistry)-past-paper-[\w-]+-source\.json$/);
  const paper = require('../'+source.file);
  const q = paper.questions.find(q=>q.questionNumber===source.questionNumber);
  assert.ok(q);
  if (source.namespace==='local_source_translation_draft') {
    const record = translations.find(x=>x.sourceDocumentId===source.file && x.questionNumber===source.questionNumber);
    assert.ok(record);
    assert.equal(sha256(record.fields),source.sourceContentSha256);
  } else assert.equal(sha256(q),source.sourceContentSha256);
  const policy = paper.document.usagePolicy;
  if (source.usagePolicy) assert.deepEqual(policy,source.usagePolicy);
  return [policy.allowStemReuse,policy.allowOptionReuse,policy.allowExplanationReuse].some(flag=>flag!==true);
}

function edit(fields, lang, changes) {
  const result = structuredClone(fields);
  for (const [field, value] of Object.entries(changes ?? {})) {
    assert.match(field, /^[ez][pxABCD]$/);
    assert.ok(typeof value === 'string' && value.trim());
    if (field[0] !== lang) continue;
    if (field[1] === 'p') result.prompt = value;
    else if (field[1] === 'x') result.explanation = value;
    else result.options[letters.indexOf(field[1])].text = value;
  }
  const units = s => s.replace(/ degrees C\b/g, ' °C').replace(/ degrees\b/g, '°')
    .replace(/\bohm\b/g, 'Ω').replace(/\bmicro([CF])\b/g, 'μ$1')
    .replace(/\balpha\b/g, 'α').replace(/\bbeta-minus\b/g, 'β⁻').replace(/\bgamma\b/g, 'γ')
    .replace(/\bphi\b/g, 'φ').replace(/\btheta\b/g, 'θ').replace(/\bmu\b/g, 'μ')
    .replace(/\bpi\b/g, 'π').replace(/(\d)pi\b/g, '$1π').replace(/(\d)(phi|alpha)\b/g, (_,n,x)=>n+(x==='phi'?'φ':'α'))
    .replace(/\b(\d+(?:\.\d+)?)\*(?=[0-9(])/g, '$1×').replace(/([²)])\*/g,'$1×')
    .replace(/。 故选/g, '。故选');
  result.prompt = units(result.prompt);
  result.explanation = units(result.explanation);
  for (const o of result.options) o.text = units(o.text);
  return result;
}

// Only the newly authored sets had the same repeating ABCD key. Use a
// reproducible layout per topic and keep relative order of the distractors.
function positions(items) {
  const positions = new Map(), used = new Set();
  const groups = Map.groupBy(items.filter(i=>i.source.kind==='editorial_followup_extension'), i=>i.topicCode);
  for (const [code, rows] of groups) {
    let pattern, accepted = false;
    for (let salt = 0; salt < 1000; salt++) {
      const ranked = rows.map((r,i)=>({score:sha256([code,salt,r.key]),i})).sort((a,b)=>a.score.localeCompare(b.score));
      pattern = rows.map((r,i)=>letters[(ranked.findIndex(x=>x.i===i)+parseInt(sha256(code)[0],16))%4]).join('');
      if (!/(.)\1\1|ABCD|DCBA|(.{2})\2\2/.test(pattern) && !used.has(pattern)) {
        accepted = true;
        break;
      }
    }
    assert.ok(accepted, 'No valid answer layout for '+code);
    used.add(pattern);
    rows.forEach((r,i)=>positions.set(r.key,pattern[i]));
  }
  return positions;
}

function placeAnswer(fields, position, lang) {
  const old = fields.correctAnswer;
  if (!position || position === old) return;
  const choices = fields.options.map(o=>o.text);
  const [correct] = choices.splice(letters.indexOf(old),1);
  choices.splice(letters.indexOf(position),0,correct);
  fields.options.forEach((option,i)=>option.text=choices[i]);
  fields.correctAnswer = position;
  fields.explanation = lang === 'en'
    ? fields.explanation.replace(/Choose [A-D]\.$/,'Choose '+position+'.')
    : fields.explanation.replace(/故选 [A-D]。$/,'故选 '+position+'。');
}

function reviewInventory(items, {arithmetic, numericOption, questionSignature, allowIncomplete}, review = ledger) {
  assert.equal(review.formalPublicationAllowed,false);
  assert.equal(review.humanReviewCompleted,false);
  assert.equal(review.inputSha256,sha256(items.map(i=>[i.key,i.topicCode,i.designedDifficulty,i.role,i.source,i.localizations,i.calculation,i.skill])));
  assert.equal(items.length,401);
  assert.deepEqual(items.map(i=>i.key), review.items.map(r=>r.key));
  const placement = positions(items);
  const translations = localRecordsFromWorkspace(require('node:path').resolve(__dirname,'..')).records;
  const signatures = {en:new Set(),zh:new Set()};
  const validator = new QuestionValidatorService();
  const result = items.map((old,index)=>{
    const r = review.items[index];
    assert.equal(r.topicCode,old.topicCode);
    assert.equal(r.priorDifficulty,old.designedDifficulty);
    assert.equal(r.decision,old.body.correctAnswer,old.key);
    assert.ok(r.basis.trim());
    assert.equal(old.studentPublicationAllowed,false);
    assert.equal(old.humanReviewCompleted,false);
    assert.ok(!old.technicalHolds.length);
    const isPractice = old.role===ordinary;
    const level = r.regrade ?? old.designedDifficulty;
    if (r.regrade) assert.ok(isPractice && ['basic','medium'].includes(level) && level!==r.priorDifficulty);
    const en=edit(old.body,'e',r.changes), zh=edit(old.localizations.zh,'z',r.changes);
    const beforeOrder = sha256({en,zh});
    const answerTexts = [en,zh].map(f=>f.options.find(o=>o.id===r.decision).text);
    const position=placement.get(r.key);
    placeAnswer(en,position,'en');
    placeAnswer(zh,position,'zh');
    assert.deepEqual([en,zh].map(f=>f.options.find(o=>o.id===f.correctAnswer).text),answerTexts);
    const checks=bilingualChecks(en,zh);
    const technicalHolds=[];
    if (!checks.protectedNotationExact) technicalHolds.push('bilingual_protected_notation_requires_review');
    for (const [lang,f] of Object.entries({en,zh})) {
      const sig=questionSignature(f);
      assert.ok(!signatures[lang].has(sig),r.key+' duplicate '+lang);
      signatures[lang].add(sig);
      assert.equal(new Set(f.options.map(o=>o.text.normalize('NFKC').trim())).size,4,r.key);
      const suffix=lang==='en'?/Choose ([A-D])\.$/:/故选 ([A-D])。$/;
      const label=f.explanation.match(suffix);
      if(label) assert.equal(label[1],f.correctAnswer);
    }
    const existingValidator=validator.review({subject:old.subject,topicId:1,syllabusVersion:'2025',
      questionType:'single-choice',designedDifficulty:level,...en,knowledgeTags:[old.topicCode],optionMetadata:[]});
    technicalHolds.push(...existingValidator.issues.filter(i=>i.severity==='error').map(i=>i.code));
    if (!allowIncomplete) assert.equal(technicalHolds.length,0,r.key+' '+technicalHolds.join(',')+' '+JSON.stringify(checks));
    const calculation = Object.hasOwn(r,'calculation') ? r.calculation : old.calculation;
    let arithmeticCheck=null;
    if (calculation) {
      const [expression,expected]=calculation,value=arithmetic(expression);
      for (const x of [value,...answerTexts.map(numericOption)]) {
        assert.ok(Math.abs(x-expected)<=Math.max(1e-8,Math.abs(expected)*1e-8),r.key+' quantitative mismatch');
      }
      arithmeticCheck={expression,value,kind:'editorial_arithmetic_check'};
    }
    const draftContentSha256=sha256(en), bilingualContentSha256=sha256({en,zh});
    const localizations={...old.localizations,en,zh};
    if (isPractice) {
      const info=localizations._reviewMetadata.externalImport;
      assert.equal(info.publicationScope,'ordinary_practice_only');
      localizations._reviewMetadata={externalImport:{...info,contentSha256:draftContentSha256}};
    }
    const structuredSourceRevision=sourceRevision({sourceSystem:'local_file',documentId:'unpublished-nonmath-ai-review-20261215',
      questionOrdinal:old.key,subject:old.subject,language:'en',prompt:en.prompt,options:en.options,
      answer:en.correctAnswer,explanation:en.explanation,localizations:{zh}});
    assert.ok(validRevision(structuredSourceRevision));
    const notes = {
      parentBilingualSha256:old.bilingualContentSha256, reviewRecordSha256:sha256(r),
      rationale:r.basis, issues:r.issues??[], humanFocus:r.humanFocus??null,
      answerRelocated:en.correctAnswer!==r.decision, previousPosition:r.decision,
      editedBeforeReordering:beforeOrder!==old.bilingualContentSha256,
      previousDifficulty:r.priorDifficulty,
      needsDiagnosticUseReview:!isPractice && [old.source.publicationScope,old.source.previousPublicationScope].includes('ordinary_practice_only'),
      needsPaperUseReview:paperSource(old.source,translations)
    };
    // Keep historical source/parent fingerprints. Do not carry old solution
    // proofs, validator decisions or approval claims onto changed content.
    return {key:r.key,subject:old.subject,topicCode:r.topicCode,role:old.role,slot:old.slot,
      source:old.source,scope:old.scope,skill:r.skill??old.skill,body:en,localizations,
      designedDifficulty:level,studentCalibrated:false,
      difficultyRationale:level==='basic'?'基础档建议。单一概念或直接代入。':level==='medium'?'中等档建议。需结合条件、选择模型或分步求解。':'较难档建议。请复核多步推理与区分度。',
      draftContentSha256,bilingualContentSha256,structuredSourceRevision,semanticIdentity:sha256([en.prompt,en.options,en.correctAnswer]),
      editorialRevision:notes.editedBeforeReordering||notes.answerRelocated,aiReview:notes,
      calculation,arithmeticCheck,bilingualChecks:checks,existingValidator,technicalHolds,
      formalPublicationAllowed:false,studentPublicationAllowed:false,independentHumanApproved:false,
      engineeringTestOnly:true,humanReviewCompleted:false};
  });
  assert.equal(sha256(result.map(i=>[i.key,i.bilingualContentSha256,i.designedDifficulty,i.skill,i.calculation])),
    review.reviewedContentSha256,'Reviewed bilingual content, key, skill, difficulty or calculation changed');
  return result;
}
module.exports={reviewInventory};
