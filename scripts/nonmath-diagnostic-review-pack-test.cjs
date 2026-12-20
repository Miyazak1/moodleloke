'use strict';
const assert = require('node:assert/strict');
const { buildPack, numericProof } = require('./build-nonmath-diagnostic-review-pack.cjs');
const { QuestionValidatorService } = require('../backend/src/ai-questioning/question-validator.service');
const { matchReviewSlots } = require('./cscapilot-english-content-inventory.cjs');

async function main() {
  const sourceBank = process.argv.find(a => a.startsWith('--source-bank='))?.slice(14);
  assert.ok(sourceBank, 'Provide an explicit read-only historical source export.');
  const pack = await buildPack({ sourceBank });
  assert.equal(pack.items.length, 52);
  assert.equal(new Set(pack.items.map(i => i.semanticIdentity)).size, 52);
  assert.deepEqual(pack.subjects.map(s => s.strictMatchedSlots), [14, 15]);
  for (const subject of pack.subjects) {
    assert.equal(subject.primaryCandidateCount, 20);
    assert.equal(subject.reserveCount, 6);
    assert.deepEqual(subject.targetDifficultyCounts, { basic: 4, medium: 8, hard: 8 });
    assert.equal(subject.primaryTopicCoverage.length, subject.subject === 'physics' ? 18 : 17);
    assert.equal(subject.readyForFormalTwentyQuestionDiagnostic, false);
    assert.ok(subject.unfilledStrictSlots.length > 0);
  }
  for (const item of pack.items) {
    assert.equal(item.body.correctAnswer, item.source.originalAnswer);
    assert.equal(item.verification.answer, item.body.correctAnswer);
    assert.equal(item.studentPublicationAllowed, false);
    assert.equal(item.humanReviewCompleted, false);
    assert.ok(!item.existingValidator.issues.some(i => i.severity === 'error'), item.key);
    assert.match(item.source.sourceContentSha256, /^[a-f0-9]{64}$/);
  }
  assert.deepEqual(pack.items.filter(i => i.technicalHolds.length).map(i => i.key), ['c15', 'c17']);
  assert.equal(pack.databaseWrites, 0);
  assert.equal(pack.providerCalls, 0);
  assert.equal(pack.studentPublicationAllowed, false);
  const slots = [{ slot: 1, topicCode: 'topic', difficulty: 'hard' }];
  assert.equal(matchReviewSlots(slots, [{ id: 'basic', topicCodes: ['topic'], difficulty: 'basic', sourceIdentity: 'one' }], true)[0].questionId, null);
  assert.equal(numericProof('two_equal_work_boards', [700, 500]), 100);
  assert.ok(Number.isNaN(numericProof('two_equal_work_boards', [800, 500])), 'Impossible energy data must not yield a real speed.');

  const validator = new QuestionValidatorService();
  const candidate = (values, explanation, correctAnswer = 'A', subject = 'physics') => ({
    subject, topicId: 1, syllabusVersion: '2025', designedDifficulty: 'medium',
    questionType: 'single_choice', prompt: 'Calculate the required physical quantity from the stated data.',
    options: values.map((text, i) => ({ id: 'ABCD'[i], text })),
    correctAnswer, explanation, knowledgeTags: [], optionMetadata: []
  });
  const codes = q => validator.review(q).issues.map(i => i.code);
  assert.ok(!codes(candidate(['0.5', '15', '3', '1.5'], 'The magnification is 0.5.')).includes('equivalent_option_text'));
  assert.ok(codes(candidate(['1.5', '1.5.', '3', '15'], 'The magnification is 1.5.')).includes('equivalent_option_text'));
  assert.ok(!codes(candidate(['200', '100', '250', '300'], 'An intermediate speed is 500 m/s, giving 100 m/s.', 'B')).includes('answer_explanation_numeric_mismatch'));
  assert.ok(codes(candidate(['200', '100', '250', '300'], 'An intermediate speed is 100 m/s, giving 300 m/s.', 'B')).includes('answer_explanation_numeric_mismatch'));
  assert.ok(!codes(candidate(['2', '200', '250', '300'], 'The calculation is complete, giving 2×10^2 m/s.', 'B')).includes('answer_explanation_numeric_mismatch'));
  assert.ok(!codes(candidate(['10.80%', '4.60%', '21.60%', '9.20%'], 'The chloride mass is 0.108 g, matching listed 4.60%.', 'B', 'chemistry')).includes('answer_explanation_numeric_mismatch'));
  assert.ok(codes(candidate(['10.80%', '4.60%', '21.60%', '9.20%'], 'The final fraction is obtained by calculation, matching listed 10.80%.', 'B', 'chemistry')).includes('answer_explanation_numeric_mismatch'));
  const mismatch = (values, explanation, key) =>
    codes(candidate(values, explanation, key, 'chemistry')).includes('answer_explanation_numeric_mismatch');
  const fractions = ['30%', '70%', '42.9%', '50%'];
  assert.equal(mismatch(fractions, '氦所占比例为 3 ÷ (3 + 7) = 30%。选 A。', 'A'), false);
  assert.equal(mismatch(fractions, '氦所占比例为 3 ÷ (3 + 7) = 30%。选 B。', 'B'), true);
  assert.equal(mismatch(fractions, 'The fraction is 3 ÷ (3 + 7) = 30%. Choose B.', 'B'), true);
  assert.equal(mismatch(['0.5%', '50%', '25%', '10%'], '质量分数为 0.5％。选 A。', 'A'), false);
  assert.equal(mismatch(['0.5%', '50%', '25%', '10%'], '质量分数为 0.5％。选 B。', 'B'), true);
  assert.equal(mismatch(fractions, 'An intermediate fraction is 70%. The final fraction is 30%.', 'B'), true);
  assert.equal(mismatch(fractions, 'A first value is 70%, giving 0.30.', 'A'), false);
  assert.ok(!codes(candidate(['1', '2', '3', '4'], 'Use P₁V₁/T₁=P₂V₂/T₂ for the gas.', 'A', 'chemistry')).includes('chemistry_unbalanced_equation'));
  assert.ok(codes(candidate(['1', '2', '3', '4'], 'The reaction is H2 + O2 = H2O.', 'A', 'chemistry')).includes('chemistry_unbalanced_equation'));
  const renderedFields = renderPackFields(pack);
  assert.equal(renderedFields, 312);
  console.log(JSON.stringify({ status: 'pass', candidates: 52, primary: 40, reserve: 12, strictMatches: [14, 15], renderedFields, formalPublicationAllowed: false }));
}
function renderPackFields(pack) {
  // Render the actual application component, without copying its parser or writing frontend build files.
  const fs = require('node:fs'), path = require('node:path'), Module = require('node:module');
  const ts = require('../backend/node_modules/typescript');
  const filename = path.resolve(__dirname, '../frontend/src/components/MathContent.tsx');
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, esModuleInterop: true }
  }).outputText;
  const componentModule = new Module(filename, module);
  componentModule.filename = filename;
  componentModule.paths = Module._nodeModulePaths(path.dirname(filename));
  const previousCssLoader = require.extensions['.css'];
  require.extensions['.css'] = () => {};
  try { componentModule._compile(compiled, filename); }
  finally { if (previousCssLoader) require.extensions['.css'] = previousCssLoader; else delete require.extensions['.css']; }
  const React = require('../frontend/node_modules/react');
  const { renderToStaticMarkup } = require('../frontend/node_modules/react-dom/server');
  let renderedFields = 0;
  for (const item of pack.items) {
    for (const text of [item.body.prompt, ...item.body.options.map(o => o.text), item.body.explanation]) {
      const html = renderToStaticMarkup(React.createElement(componentModule.exports.MathContent, { text, formatPlainMath: true }));
      assert.ok(html.includes('math-content'));
      assert.ok(!html.includes('katex-error'), item.key);
      renderedFields++;
    }
  }
  return renderedFields;
}
if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
module.exports = { renderPackFields };
