'use strict';
// Run inside this task's private Docker network. No repository .env or real mail.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { randomUUID } = require('node:crypto');
const { PrismaClient } = require('../backend/node_modules/@prisma/client');
const database = new URL(process.env.DATABASE_URL);
assert.equal(database.hostname, 'db'); assert.ok(['/moodlelike_diagnostic_acceptance', '/moodlelike_feedback_acceptance'].includes(database.pathname));
assert.equal(process.env.DIAGNOSTIC_LOCAL_ACCEPTANCE, '1');
const output = '/tmp/diagnostic-entry-http.json';
const evidence = { state: 'running', runId: randomUUID(), steps: [], externalProvidersDisabled: true, fixtures: 'Dedicated local database; manual questions exercise the diagnostic planner, not production content coverage.' };
const save = () => fs.writeFileSync(output, JSON.stringify(evidence, null, 2));
const prisma = new PrismaClient();
async function main() {
  let token;
  async function request(route, method = 'GET', body, expected = 200, access = token) {
    assert.ok(route.startsWith('/api/v1/'));
    const response = await fetch('http://127.0.0.1:3000' + route, { method, signal: AbortSignal.timeout(180000), headers: { 'content-type': 'application/json', ...(access ? { authorization: 'Bearer ' + access } : {}) }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    const value = await response.json();
    if (!(expected === 200 ? response.ok : response.status === expected)) {
      throw Object.assign(new Error(`${method} ${route}: ${response.status} ${JSON.stringify(value)}`), { httpStatus: response.status, businessCode: value.code ?? value.errorCode });
    }
    return { status: response.status, value };
  }
  const pass = name => { evidence.steps.push(name); save(); console.log('PASS ' + name); };
  const topic = await prisma.cscaExamTopic.upsert({ where: { code: 'M-FUNC-001' }, create: { code: 'M-FUNC-001', subject: 'math', title: '函数的概念与性质', module: '函数', syllabusVersion: '2025', status: 'published' }, update: {} });
  for (let n = 1; n <= 45; n++) {
    const options = ['A', 'B', 'C', 'D'].map((id, index) => ({ id, text: String(n + 1 + index) }));
    await prisma.cscaQuestion.create({ data: { subject: 'math', topicId: topic.id, sourceType: 'manual', questionType: 'single-choice', designedDifficulty: ['基础', '中等', '较难', '挑战'][n % 4], prompt: `[Local diagnostic ${evidence.runId}] 已知 f(x)=x+${n}，求 f(1)。`, options, correctAnswer: 'A', explanation: `代入 x=1，得 ${n + 1}。`, knowledgeTags: ['函数'], syllabusVersion: topic.syllabusVersion, status: 'approved', generationMetadata: { localAcceptanceFixture: evidence.runId, versionGovernance: { status: 'manual_published' }, localizations: { en: { prompt: `[Local diagnostic ${evidence.runId}] Given f(x) = x + ${n}, find f(1).`, options, explanation: `Substitute x = 1 to obtain ${n + 1}.` } } } } });
  }
  const body = { subject: 'math', questionLanguage: 'en', clientRequestId: randomUUID() };
  await request('/api/v1/agent/diagnostics/start', 'POST', body, 401, null);
  const auth = (await request('/api/v1/auth/register', 'POST', { email: `diagnostic-${evidence.runId}@example.test`, password: 'Local-diagnostic-123!' })).value;
  token = auth.tokens.accessToken; const userId = Number(auth.user.id); evidence.userId = userId;
  await request('/api/v1/agent/diagnostics/start', 'POST', body, 403);
  await prisma.user.update({ where: { id: userId }, data: { emailVerifiedAt: new Date() } });
  await request('/api/v1/agent/diagnostics/start', 'POST', { ...body, questionCount: 1 }, 400);
  pass('authentication, verified account and strict diagnostic contract');

  const attempted = await Promise.allSettled([request('/api/v1/agent/diagnostics/start', 'POST', body), request('/api/v1/agent/diagnostics/start', 'POST', body)]);
  const success = attempted.find(result => result.status === 'fulfilled'); assert.ok(success);
  for (const result of attempted) if (result.status === 'rejected') { assert.equal(result.reason.httpStatus, 409); assert.equal(result.reason.businessCode, 'AGENT_FREE_PRACTICE_CREATE_IN_PROGRESS'); }
  const launch = success.value.value;
  const replay = (await request('/api/v1/agent/diagnostics/start', 'POST', body)).value;
  assert.equal(replay.roundId, launch.roundId); assert.equal(replay.artifactId, launch.artifactId);
  assert.equal(launch.taskType, 'diagnostic'); assert.equal(launch.mode, 'diagnostic'); assert.equal(launch.questionCount, 20);
  assert.equal(await prisma.agentToolCall.count({ where: { userId, toolName: 'start_student_diagnostic', status: 'completed' } }), 1);
  const route = `/api/v1/csca-special-practice/adaptive/rounds/${launch.roundId}`;
  const initial = (await request(route)).value;
  assert.equal(initial.questions.length, 20);
  assert.ok(initial.questions.every(q => !/[\u3400-\u9fff]/.test(q.prompt)));
  assert.ok(!JSON.stringify(initial.questions).includes('"correctAnswer"'));
  await request(route + '/report', 'GET', undefined, 400);
  await request(route + '/check', 'POST', { questionId: initial.questions[0].id, selected: 'A' }, 409);
  await request('/api/v1/csca-special-practice/adaptive/ai/hint', 'POST', { roundId: launch.roundId, questionId: initial.questions[0].id, language: 'en' }, 409);
  pass('idempotent start, native twenty-question diagnostic and no early answers or hints');

  const patchBody = { answers: { [initial.questions[0].id]: 'B' }, currentQuestion: 2, expectedVersion: initial.round.version };
  const patchResults = await Promise.allSettled([request(route, 'PATCH', patchBody), request(route, 'PATCH', patchBody)]);
  assert.equal(patchResults.filter(result => result.status === 'fulfilled').length, 1, 'Only one concurrent save can own a version');
  for (const result of patchResults) if (result.status === 'rejected') { assert.equal(result.reason.httpStatus, 409); assert.equal(result.reason.businessCode, 'VERSION_CONFLICT'); }
  const restored = (await request(route)).value;
  assert.equal(restored.round.answers[String(initial.questions[0].id)], 'B'); assert.equal(restored.round.currentQuestion, 2);
  assert.ok(restored.questions.every(q => !('correctAnswer' in q) && !('explanation' in q) && q.isCorrect === null));
  const directAnswers = await prisma.cscaQuestion.findMany({ where: { id: { in: initial.questions.filter(q => q.questionSource === 'csca_question').map(q => q.id) } }, select: { id: true, correctAnswer: true } });
  const legacyAnswers = await prisma.specialPracticeQuestion.findMany({ where: { id: { in: initial.questions.filter(q => q.questionSource !== 'csca_question').map(q => q.id) } }, select: { id: true, correctAnswer: true } });
  const correctByIdentity = new Map([...directAnswers.map(q => [`csca_question:${q.id}`, q.correctAnswer]), ...legacyAnswers.map(q => [`special_practice:${q.id}`, q.correctAnswer])]);
  const answers = Object.fromEntries(initial.questions.map((q, index) => {
    const correct = correctByIdentity.get(`${q.questionSource || 'special_practice'}:${q.id}`); assert.ok(correct);
    return [String(q.id), index % 2 ? correct : q.options.find(option => option.id !== correct).id];
  }));
  await request(route, 'PATCH', { answers, timeSpent: Object.fromEntries(initial.questions.map(q => [String(q.id), 15])), currentQuestion: 20, expectedVersion: restored.round.version });
  const submitted = (await request(route + '/submit?language=en', 'POST', {})).value;
  assert.equal(submitted.summary.total, 20); assert.equal(submitted.summary.correctCount, 10);
  const repeatSubmit = (await request(route + '/submit?language=en', 'POST', {})).value;
  assert.equal(repeatSubmit.round.id, submitted.round.id);
  const settlement = (await request(`/api/v1/agent/practice-rounds/${launch.roundId}/settle`, 'POST', {})).value;
  assert.equal(settlement.artifactId, launch.artifactId); assert.equal(settlement.conversationId, launch.conversationId);
  const settledAgain = (await request(`/api/v1/agent/practice-rounds/${launch.roundId}/settle`, 'POST', {})).value;
  assert.equal(settledAgain.conversationId, launch.conversationId);
  const report = (await request(route + '/report?language=en')).value;
  assert.equal(report.summary.accuracy, 50); assert.equal(report.diagnosticCoverage.coveredCount, 1);
  const wrongs = (await request('/api/v1/me/csca/wrong-questions')).value;
  assert.equal(wrongs.items.filter(item => item.sourceId === launch.roundId).length, 10);
  assert.ok(wrongs.items.filter(item => item.sourceId === launch.roundId).every(item => !/[\u3400-\u9fff]/.test(item.prompt)));
  pass('versioned autosave, restore, submission, report, Agent settlement and English mistakes');

  const second = (await request('/api/v1/auth/register', 'POST', { email: `diagnostic-other-${evidence.runId}@example.test`, password: 'Local-diagnostic-123!' })).value;
  await request(route, 'GET', undefined, 404, second.tokens.accessToken);
  await request(route + '/report', 'GET', undefined, 404, second.tokens.accessToken);
  await request(route, 'PATCH', { answers: {} }, 404, second.tokens.accessToken);
  const repeatDiagnostic = (await request('/api/v1/agent/diagnostics/start', 'POST', { ...body, questionLanguage: 'zh', clientRequestId: randomUUID() })).value;
  assert.equal(repeatDiagnostic.mode, 'diagnostic'); assert.notEqual(repeatDiagnostic.sessionId, launch.sessionId);
  const repeatedDetail = (await request(`/api/v1/csca-special-practice/adaptive/rounds/${repeatDiagnostic.roundId}`)).value;
  assert.ok(repeatedDetail.questions.every(q => /[\u3400-\u9fff]/.test(q.prompt)));
  pass('account isolation and explicit Chinese re-diagnosis after a completed diagnostic');

  const stock = await prisma.cscaQuestion.findMany({ where: { topicId: topic.id }, select: { id: true } });
  await prisma.cscaQuestionExposure.createMany({ data: stock.map(q => ({ userId, questionId: q.id, source: 'adaptive_round:csca_question' })), skipDuplicates: true });
  const practice = (await request('/api/v1/agent/free-practice/start', 'POST', { clientRequestId: randomUUID(), subject: 'math', questionCount: 5, questionLanguage: 'en', practiceMode: 'single_topic', focusTopicId: topic.id })).value;
  assert.equal(practice.taskType, 'free_practice'); assert.equal(practice.mode, 'practice');
  const practiceRound = (await request(`/api/v1/csca-special-practice/adaptive/rounds/${practice.roundId}`)).value;
  assert.equal(practiceRound.questions.length, 5);
  const generated = await prisma.cscaQuestion.findMany({ where: { id: { in: practiceRound.questions.map(q => q.id) } } });
  assert.equal(generated.length, 5); assert.ok(generated.every(q => q.sourceType === 'verified_math_engine'));
  const shortage = (await request('/api/v1/agent/diagnostics/start', 'POST', { ...body, subject: 'chemistry', clientRequestId: randomUUID() }, 400)).value;
  assert.ok(['ADAPTIVE_PRACTICE_POOL_EXHAUSTED', 'DIAGNOSTIC_SUPPLY_UNAVAILABLE'].includes(shortage.code ?? shortage.errorCode));
  pass('diagnostic-to-real-Math-1.43 ordinary practice and explicit diagnostic supply shortage');
  evidence.state = 'pass'; save();
}
main().catch(error => { evidence.state = 'failed'; evidence.error = error.message; save(); console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());
