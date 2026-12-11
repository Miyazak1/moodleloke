const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('../backend/node_modules/typescript');
require('../backend/node_modules/ts-node').register({ transpileOnly: true, compilerOptions: { module: 'commonjs', moduleResolution: 'node' } });

// Load pure frontend helpers without changing the application's ESM configuration.
const cache = new Map();
function load(relative) {
  const filename = path.resolve(__dirname, '..', relative);
  if (cache.has(filename)) return cache.get(filename).exports;
  const mod = { exports: {} }; cache.set(filename, mod);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const nativeRequire = Module.createRequire(filename);
  const localRequire = name => name.startsWith('.') ? load(path.relative(path.resolve(__dirname, '..'), path.resolve(path.dirname(filename), name + '.ts'))) : nativeRequire(name);
  new Function('require', 'module', 'exports', compiled)(localRequire, mod, mod.exports);
  return mod.exports;
}

async function main() {
  const exam = load('frontend/src/content/csca-exam-presentation.ts');
  const { DEFAULT_CSCA_EXAM_SCHEDULE: schedule } = load('frontend/src/content/csca-exam.ts');
  const now = new Date('2026-12-11T16:01:00Z'); // December 12 in Beijing.
  for (const date of ['', '2026-12-11', '2026-02-30', 'not-a-date']) {
    assert.equal(exam.nextCscaWindow({ nextExamDate: date }, 'en', now).confirmed, false);
  }
  assert.equal(exam.nextCscaWindow({ nextExamDate: '2026-12-12' }, 'en', now).confirmed, true);
  assert.equal(exam.verifiedExamDate('2099-01-01', 'en', now), null);
  assert.equal(exam.verifiedExamDate('', 'en', now), null);
  assert.equal(exam.examSubject({ ...schedule, subjects: [...schedule.subjects].reverse() }, 'math').name, '数学');
  assert.equal(exam.examText('48道选择题', 'en'), '48 multiple-choice questions');
  assert.doesNotMatch(exam.examText('尚未翻译的新内容', 'en'), /[\u3400-\u9fff]/);
  assert.equal(exam.officialCscaUrl('https://csca.cn.evil.example/a'), 'https://csca.cn/about/examintro');
  assert.deepEqual(schedule.fees, []);
  assert.equal(schedule.lastVerifiedAt, '');

  const { applicationLinks } = load('frontend/src/lib/application-handoff.ts');
  const defaults = applicationLinks('practice_report');
  assert.equal(defaults.length, 1);
  const url = new URL(defaults[0].href);
  assert.equal(url.hostname, 'ucac.cn');
  assert.equal(url.searchParams.get('utm_content'), 'practice_report');
  assert.deepEqual([...url.searchParams.keys()].sort(), ['utm_campaign', 'utm_content', 'utm_medium', 'utm_source']);
  for (const bad of ['javascript:alert(1)', 'http://example.org', 'https://user:pass@example.org', 'mailto:a@b.org%0abcc:c@d.org']) {
    assert.equal(applicationLinks('home', { consultationUrl: bad }).length, 1);
  }
  assert.equal(applicationLinks('home', { consultationUrl: 'mailto:help@example.org' }).length, 2);
  assert.equal(applicationLinks('home', { ucacUrl: 'https://ucac.cn.evil.example' }).length, 0);

  const { presentAdaptiveReport, practiceTopicTitle } = load('frontend/src/lib/adaptive-report-presentation.ts');
  assert.equal(practiceTopicTitle('M-ALG-001', '向量与复数', 'en'), 'Vectors and complex numbers');
  assert.equal(practiceTopicTitle('M-STAT-002', '正态分布的基本概念', 'en'), 'Normal distribution');
  const report = { summary: { accuracy: 20 }, round: { id: 65 }, weakTopics: [{ code: 'M-GEO-002', title: '空间几何' }], items: [{ questionId: 9, prompt: '原题不可篡改', correctAnswer: 'B', topicCode: 'M-GEO-002', topicTitle: '空间几何' }], learningDecision: { status: 'needs_review', headline: '需要复盘', explanation: '先复盘', topics: [], nextStep: { type: 'review_mistakes', label: '复盘', reason: '检查错题', reviewItemId: 92 } } };
  const translated = presentAdaptiveReport(report, 'en');
  assert.equal(translated.items[0].prompt, report.items[0].prompt);
  assert.equal(translated.items[0].correctAnswer, 'B');
  assert.deepEqual(translated.summary, report.summary);
  assert.equal(translated.learningDecision.nextStep.reviewItemId, 92);
  assert.doesNotMatch(translated.learningDecision.headline + translated.weakTopics[0].title, /[\u3400-\u9fff]/);
  assert.equal(presentAdaptiveReport(report, 'zh-CN'), report);

  const { CscaAdaptiveService } = require('../backend/src/csca-special-practice/csca-adaptive.service');
  const adaptive = new CscaAdaptiveService({});
  const question = { id: 9, orderNumber: 1, prompt: '求函数的定义域', options: [{ id: 'A', text: 'R' }, { id: 'B', text: 'x > 0' }], correctAnswer: 'B', difficulty: '基础', questionType: 'single-choice', explanation: '中文解析' };
  adaptive.findRound = async () => ({ session: { questionLanguage: 'en' }, submittedAt: null, plannerSnapshot: {}, items: [{ questionId: 9, topicId: 11, position: 1 }] });
  adaptive.roundQuestionMap = async () => new Map([['special_practice:9', question]]);
  adaptive.topicMap = async () => new Map([[11, { id: 11, code: 'M-FUNC-001', title: '函数' }]]);
  adaptive.sessionSummary = value => value;
  adaptive.roundSummary = value => value;
  await assert.rejects(() => adaptive.getRound(1, '81', 'en'), error => error.getResponse().code === 'QUESTION_TRANSLATION_UNAVAILABLE');
  question.localizations = { en: { prompt: 'Find the domain of f(x) = ln(x).', options: question.options, explanation: 'The logarithm requires x > 0.' } };
  const english = await adaptive.getRound(1, '81', 'en');
  assert.equal(english.questions[0].prompt, question.localizations.en.prompt);
  assert.equal(english.questions[0].correctAnswer, undefined);
  question.localizations.en.options = [{ id: 'A', text: '实数' }];
  await assert.rejects(() => adaptive.getRound(1, '81', 'en'), error => error.getResponse().code === 'QUESTION_TRANSLATION_UNAVAILABLE');

  const { TrainingEventService } = require('../backend/src/csca-special-practice/training-event.service');
  const rows = [];
  const events = new TrainingEventService({ cscaTrainingEvent: { create: async value => { rows.push(value); return value.data; } } });
  for (const target of ['ucac', 'consultation', 'diagnostic']) await events.recordPublicSiteEvent(null, { eventType: 'public_cta_click', visitId: '11111111-1111-4111-8111-111111111111', route: 'agent', locale: 'en', target });
  await events.recordPublicSiteEvent(null, { eventType: 'public_cta_click', visitId: '11111111-1111-4111-8111-111111111111', route: 'diagnostic', locale: 'en', target: 'agent' });
  assert.equal(rows.length, 4);
  await assert.rejects(() => events.recordPublicSiteEvent(null, { eventType: 'public_cta_click', route: 'agent', target: 'ucac', email: 'private@example.org' }), /telemetry/i);
  console.log('PASS: exam dates, English display, configured handoff, report integrity and telemetry privacy.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
