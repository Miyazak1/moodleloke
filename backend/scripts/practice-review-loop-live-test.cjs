'use strict';
// Real HTTP acceptance. Dedicated loopback database only; never loads .env.
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const path = require('node:path');
const fs = require('node:fs');
const database = process.env.MATH_ENGINE_ACCEPTANCE_DATABASE_URL;
assert.ok(database, 'Set MATH_ENGINE_ACCEPTANCE_DATABASE_URL to the migrated local acceptance database');
const url = new URL(database);
assert.ok(['127.0.0.1', 'localhost'].includes(url.hostname) && url.pathname === '/moodlelike_math_engine_acceptance', 'Refusing a non-acceptance database');
const output = process.argv.find(arg => arg.startsWith('--output='))?.slice(9);
const questionLanguage = process.argv.find(arg => arg.startsWith('--question-language='))?.split('=')[1] || 'zh';
assert.ok(['zh', 'en'].includes(questionLanguage), 'Supported acceptance languages: zh, en');
assert.ok(output && path.isAbsolute(output), 'Pass an absolute --output= path for the acceptance evidence');
for (const key of Object.keys(process.env)) if (/KEY|TOKEN|SECRET|SMTP|DATABASE|REDIS|PROVIDER|^CSCA_|^AGENT_|^MOODLELIKE_|^CSC_ENV$/.test(key)) delete process.env[key];
Object.assign(process.env, {
  NODE_ENV: 'test', MOODLELIKE_ENV: 'test', DATABASE_URL: database, AUTH_SECRET: 'local-review-loop-acceptance-only',
  AGENT_WEB_ENABLED: 'true', CSCA_AGENT_PRACTICE_WRITE_ENABLED: 'true', CSCA_AGENT_FOUNDATION_ENABLED: 'true',
  CSCA_LEARNING_EVIDENCE_WRITE_ENABLED: 'true', CSCA_LEARNING_SHADOW_PROJECTION_ENABLED: 'true',
  MOODLELIKE_MATH_ENGINE_ENABLED: 'true', QUESTION_ENGINE_PLUGIN_ENABLED: 'true', QUESTION_ENGINE_PLUGIN_ID: 'verified-math-1.43',
  CSCA_AI_QUESTION_GENERATION_ENABLED: 'false', CSCA_AI_QUESTIONING_SCHEDULER_ENABLED: 'false', CSCA_SUBJECT_PRACTICE_PRODUCTION_ENABLED: 'false'
});
const realFetch = globalThis.fetch;
globalThis.fetch = (address, options) => {
  assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(address).hostname), 'External Provider forbidden');
  return realFetch(address, options);
};
require('ts-node').register({ transpileOnly: true, project: path.resolve(__dirname, '../tsconfig.json') });
require('reflect-metadata');
const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('../src/app.module');
const { PrismaService } = require('../src/prisma/prisma.service');

async function main() {
  const app = await NestFactory.create(AppModule, { logger: false });
  const evidence = { state: 'running', questionLanguage, runId: randomUUID(), steps: [], fixtureTimeAdvances: [], providerCalls: 0 };
  const save = () => { fs.mkdirSync(path.dirname(output), { recursive: true }); fs.writeFileSync(output, JSON.stringify(evidence, null, 2)); };
  const passed = name => { evidence.steps.push(name); save(); console.log('PASS ' + name); };
  try {
    await app.listen(0, '127.0.0.1');
    const prisma = app.get(PrismaService), base = await app.getUrl();
    let token;
    async function request(route, method = 'GET', body, expected = 200) {
      const response = await fetch(base + route, { method, signal: AbortSignal.timeout(180000), headers: {
        'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {})
      }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
      const value = await response.json();
      assert.ok(expected === 200 ? response.ok : response.status === expected, `${route}: ${response.status} ${JSON.stringify(value)}`);
      return value;
    }
    const auth = await request('/api/v1/auth/register', 'POST', { email: 'review-loop-' + evidence.runId + '@example.test', password: 'Local-review-loop-123!' });
    token = auth.tokens.accessToken;
    const userId = Number(auth.user.id);
    evidence.userId = userId;
    await prisma.user.update({ where: { id: userId }, data: { emailVerifiedAt: new Date() } });
    const topic = await prisma.cscaExamTopic.upsert({ where: { code: 'M-FUNC-001' }, create: { code: 'M-FUNC-001', subject: 'math', title: '函数的概念与性质', status: 'published', syllabusVersion: '2025' }, update: {} });
    // Expose old stock for this new test user only, forcing ordinary generation
    // and allowing an honest shortage check before adding verification fixtures.
    const [stock, legacyStock] = await Promise.all([
      prisma.cscaQuestion.findMany({ where: { topicId: topic.id }, select: { id: true } }),
      prisma.specialPracticeQuestion.findMany({ select: { id: true } })
    ]);
    await prisma.cscaQuestionExposure.createMany({ data: [
      ...stock.map(q => ({ userId, questionId: q.id, source: 'adaptive_round:csca_question' })),
      ...legacyStock.map(q => ({ userId, questionId: q.id, source: 'adaptive_round:special_practice' }))
    ], skipDuplicates: true });
    const normalInput = { subject: 'math', questionCount: 3, questionLanguage, practiceMode: 'single_topic', focusTopicId: topic.id, difficulty: 'hard' };
    const start = input => request('/api/v1/agent/free-practice/start', 'POST', { clientRequestId: randomUUID(), ...input });
    const roundPath = launch => '/api/v1/csca-special-practice/adaptive/rounds/' + launch.roundId;
    async function answerRound(launch, correct) {
      const route = roundPath(launch), detail = await request(route);
      assert.equal(detail.questions.length, 3);
      if (questionLanguage === 'en') assert.ok(detail.questions.every(q => !/[\u3400-\u9fff]/.test(q.prompt + q.options.map(option => option.text).join(''))), 'English questions must use real translations');
      assert.ok(!JSON.stringify(detail.questions).includes('"correctAnswer"'), 'No answers before answering');
      const answers = {};
      const refs = await prisma.cscaAdaptiveRoundItem.findMany({ where: { roundId: launch.roundId } });
      for (const q of detail.questions) {
        const ref = refs.find(row => row.questionId === q.id);
        const stored = await (ref.questionSource === 'csca_question' ? prisma.cscaQuestion : prisma.specialPracticeQuestion).findUniqueOrThrow({ where: { id: q.id } });
        answers[String(q.id)] = correct ? stored.correctAnswer : q.options.find(option => option.id !== stored.correctAnswer).id;
      }
      await request(route, 'PATCH', { answers, timeSpent: Object.fromEntries(detail.questions.map(q => [String(q.id), 20])) });
      const report = await request(route + '/submit', 'POST', {});
      assert.equal(report.summary.correctCount, correct ? 3 : 0);
      const settled = await request('/api/v1/agent/practice-rounds/' + launch.roundId + '/settle', 'POST', {});
      return { detail, report, settled };
    }
    const initial = await start(normalInput);
    const initialResult = await answerRound(initial, false);
    const generated = await prisma.cscaQuestion.findMany({ where: { id: { in: initialResult.detail.questions.map(q => q.id) } } });
    assert.equal(generated.length, 3);
    assert.ok(generated.every(q => q.sourceType === 'verified_math_engine'));
    passed('ordinary Math 1.43 generation, wrong answers, submission, settlement');
    const wrongs = await request('/api/v1/me/csca/wrong-questions');
    const wrong = wrongs.items.find(q => q.topicId === topic.id);
    assert.ok(wrong, 'Submitted mistakes must be persisted and readable');
    const reviewInput = { subject: 'math', topicId: topic.id, patternType: wrong.patternType, questionId: wrong.questionId, sourceType: wrong.sourceType };
    const review = await request('/api/v1/me/csca/wrong-questions/review-complete', 'POST', reviewInput);
    assert.equal(review.status, 'active'); assert.equal(review.verificationRequired, true);
    const verificationInput = { subject: 'math', questionCount: 3, questionLanguage, focusTopicId: topic.id, reviewItemId: review.id, patternType: wrong.patternType };
    assert.equal(await prisma.cscaAdaptiveSession.count({ where: { userId, mode: 'diagnostic', status: 'completed' } }), 0);
    let fixtureIndex = 0;
    async function seedVerificationQuestions(count) {
      for (let i = 0; i < count; i++) {
        const n = ++fixtureIndex;
        await prisma.cscaQuestion.create({ data: { subject: 'math', topicId: topic.id, sourceType: 'manual', designedDifficulty: '基础', questionType: 'single-choice',
          prompt: `[Local review acceptance ${evidence.runId}] 设 f(x)=x+${n}，则 f(1)=？`,
          options: [{ id: 'A', text: String(n + 1) }, { id: 'B', text: String(n) }, { id: 'C', text: String(n + 2) }, { id: 'D', text: String(n + 3) }],
          correctAnswer: 'A', explanation: `代入 x=1，得 ${n + 1}。`, knowledgeTags: ['函数'], syllabusVersion: topic.syllabusVersion,
          generationMetadata: { localAcceptanceFixture: evidence.runId, versionGovernance: { status: 'manual_published' }, localizations: { en: { prompt: `[Local review acceptance ${evidence.runId}] Given f(x) = x + ${n}, find f(1).`, options: [{ id: 'A', text: String(n + 1) }, { id: 'B', text: String(n) }, { id: 'C', text: String(n + 2) }, { id: 'D', text: String(n + 3) }], explanation: `Substitute x = 1 to obtain ${n + 1}.` } } }, status: 'approved' } });
      }
    }
    await seedVerificationQuestions(3);
    const failedVerification = await start(verificationInput);
    const failedDetail = await request(roundPath(failedVerification));
    assert.equal(failedDetail.round.plannerSnapshot.mode, 'verification', 'No silent diagnostic substitution');
    assert.equal(failedDetail.round.plannerSnapshot.focus.reviewItemId, review.id);
    await request(roundPath(failedVerification) + '/check', 'POST', { questionId: failedDetail.questions[0].id, selected: 'A' }, 409);
    await answerRound(failedVerification, false);
    let pattern = await prisma.cscaWrongPattern.findUniqueOrThrow({ where: { id: review.id } });
    assert.equal(pattern.status, 'improving'); assert.equal(pattern.metadata.consecutiveVerificationPassCount, 0);
    const before = pattern.updatedAt.toISOString();
    const blocked = await request('/api/v1/agent/free-practice/start', 'POST', { clientRequestId: randomUUID(), ...verificationInput }, 409);
    assert.equal(blocked.code, 'AGENT_VERIFICATION_NOT_DUE');
    const blockedReview = await request('/api/v1/me/csca/wrong-questions/review-complete', 'POST', reviewInput, 409);
    assert.equal(blockedReview.code, 'ADAPTIVE_VERIFICATION_NOT_DUE');
    assert.equal((await prisma.cscaWrongPattern.findUniqueOrThrow({ where: { id: review.id } })).updatedAt.toISOString(), before);
    passed('bound first verification without diagnostic, failure persistence, no early reentry or review reset');
    const ordinary = await start(normalInput);
    await answerRound(ordinary, true);
    pattern = await prisma.cscaWrongPattern.findUniqueOrThrow({ where: { id: review.id } });
    assert.notEqual(pattern.status, 'resolved'); assert.equal(pattern.metadata.consecutiveVerificationPassCount, 0);
    const continueInput = { clientRequestId: randomUUID(), ...normalInput };
    const continued = await request('/api/v1/agent/free-practice/' + ordinary.artifactId + '/continue', 'POST', continueInput);
    const repeated = await request('/api/v1/agent/free-practice/' + ordinary.artifactId + '/continue', 'POST', continueInput);
    assert.equal(continued.roundId, repeated.roundId);
    const continuedDetail = await request(roundPath(continued));
    const seen = new Set([...initialResult.detail.questions.map(q => q.id), ...(await request(roundPath(ordinary))).questions.map(q => q.id)]);
    assert.ok(continuedDetail.questions.every(q => !seen.has(q.id)));
    await answerRound(continued, true);
    passed('ordinary practice during verification wait, no false repair, unseen continuation and idempotency');
    // Advance only this isolated test user's fixture, never the system clock.
    await prisma.cscaWrongPattern.update({ where: { id: review.id }, data: { nextReviewAt: new Date(Date.now() - 1000) } });
    evidence.fixtureTimeAdvances.push('failed review due date moved into past for this test user');
    const shortage = await request('/api/v1/agent/free-practice/start', 'POST', { clientRequestId: randomUUID(), ...verificationInput }, 400);
    assert.equal(shortage.code, 'ADAPTIVE_VERIFICATION_POOL_EXHAUSTED');
    passed('verification shortage is explicit; generated or seen questions cannot substitute');
    await seedVerificationQuestions(6);
    const firstPass = await start(verificationInput);
    const firstPassed = await answerRound(firstPass, true);
    assert.equal(firstPassed.settled.verificationResult.consecutivePassCount, 1);
    assert.equal(firstPassed.settled.verificationResult.verdict, 'needs_consolidation');
    pattern = await prisma.cscaWrongPattern.findUniqueOrThrow({ where: { id: review.id } });
    assert.equal(pattern.status, 'improving');
    const aged = new Date(Date.now() - 4 * 86400000);
    await prisma.cscaWrongPattern.update({ where: { id: review.id }, data: { nextReviewAt: new Date(Date.now() - 1000), lastCorrectAt: aged,
      metadata: { ...pattern.metadata, lastVerificationPassedAt: aged.toISOString() } } });
    evidence.fixtureTimeAdvances.push('first successful verification aged four days for this test user');
    const secondPass = await start(verificationInput);
    const secondPassed = await answerRound(secondPass, true);
    assert.ok(secondPassed.detail.questions.every(q => !firstPassed.detail.questions.some(old => old.id === q.id)));
    assert.equal(secondPassed.settled.verificationResult.consecutivePassCount, 2);
    assert.equal(secondPassed.settled.verificationResult.verdict, 'repaired');
    assert.equal((await prisma.cscaWrongPattern.findUniqueOrThrow({ where: { id: review.id } })).status, 'resolved');
    const stale = await request('/api/v1/agent/free-practice/start', 'POST', { clientRequestId: randomUUID(), ...verificationInput }, 409);
    assert.equal(stale.code, 'AGENT_REVIEW_ITEM_UNAVAILABLE');
    assert.equal((await request(roundPath(secondPass) + '/report')).summary.accuracy, 100);
    passed('two separated passes resolve the wrong pattern; stale review is rejected and report reload persists');
    evidence.state = 'pass'; save();
  } catch (error) {
    evidence.state = 'failed'; evidence.error = error.message; save(); throw error;
  } finally { await app.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
