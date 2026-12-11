const assert = require('node:assert/strict');
require('../backend/node_modules/ts-node').register({ transpileOnly: true, compilerOptions: { module: 'commonjs', moduleResolution: 'node' } });
const { CscaAdaptiveService } = require('../backend/src/csca-special-practice/csca-adaptive.service');
const { AgentPracticeActionService } = require('../backend/src/agent/agent-practice-action.service');
const { StartAgentDiagnosticInputSchema } = require('../backend/src/agent/agent.types');
const { ADAPTIVE_DIAGNOSTIC_ROUND_SIZE } = require('../backend/src/csca-special-practice/csca-adaptive.types');

async function main() {
  const input = { clientRequestId: 'diagnostic-unique-request', subject: 'math', questionLanguage: 'en' };
  for (const extra of [{ questionCount: 1 }, { difficulty: 'basic' }, { reviewItemId: 19 }, { mode: 'practice' }]) assert.equal(StartAgentDiagnosticInputSchema.safeParse({ ...input, ...extra }).success, false);
  const modes = [];
  const adaptive = new CscaAdaptiveService({ cscaAdaptiveSession: { findFirst: async () => null, create: async ({ data }) => { modes.push(data.mode); return { id: 51, ...data, startedAt: new Date(), createdAt: new Date(), updatedAt: new Date(), completedAt: null }; } } }, {}, {}, { record: async () => undefined });
  // Constructor dependencies differ from the test stub; bind the used event port explicitly.
  adaptive.trainingEvents = { record: async () => undefined };
  adaptive.hasCompletedDiagnostic = async () => true;
  await adaptive.createSession(42, { subject: 'math', mode: 'diagnostic', questionLanguage: 'en' }, { explicitDiagnostic: true });
  await adaptive.createSession(42, { subject: 'math', mode: 'diagnostic', questionLanguage: 'en' });
  assert.deepEqual(modes, ['diagnostic', 'practice'], 'Explicit re-diagnosis must not silently become practice; legacy behavior stays intact.');
  const draftRound = { session: { mode: 'diagnostic', questionLanguage: 'en' }, plannerSnapshot: { strategy: 'diagnostic_baseline_balanced' }, submittedAt: null, items: [{ questionId: 101, topicId: 11, selectedAnswer: 'A', isCorrect: true }] };
  adaptive.findRound = async () => draftRound;
  adaptive.sessionSummary = value => value; adaptive.roundSummary = value => value;
  adaptive.roundQuestionMap = async () => new Map([['special_practice:101', { id: 101, orderNumber: 1, prompt: 'Find f(1).', options: ['A', 'B', 'C', 'D'].map(id => ({ id, text: id })), correctAnswer: 'B', explanation: 'Private solution', difficulty: 'basic', questionType: 'single-choice' }]]);
  adaptive.topicMap = async () => new Map([[11, { id: 11, code: 'M-FUNC-001', title: 'Functions' }]]);
  const draftDetail = await adaptive.getRound(42, '81');
  assert.equal(draftDetail.questions[0].correctAnswer, undefined);
  assert.equal(draftDetail.questions[0].explanation, undefined);
  assert.equal(draftDetail.questions[0].isCorrect, null);
  await assert.rejects(() => adaptive.checkAnswer(42, '81', { questionId: 101, selected: 'A' }), error => error.getResponse().code === 'DIAGNOSTIC_NO_LIVE_CHECK');
  await assert.rejects(() => adaptive.getReport(42, '81'));
  const { AICoachService } = require('../backend/src/csca-special-practice/ai-coach.service');
  const coach = new AICoachService({ cscaAdaptiveRoundItem: { findFirst: async () => ({ round: draftRound }) } });
  await assert.rejects(() => coach.questionContext(42, 101, 81), error => error.getResponse().code === 'DIAGNOSTIC_ASSISTANCE_DISABLED');

  const calls = new Map(); const artifacts = []; let sessions = 0; let roundInput;
  const noop = async () => undefined;
  const tx = { agentRun: { create: async () => ({ id: 'run-1' }), update: noop }, agentToolCall: { create: async ({ data }) => { const row = { id: 'call-1', ...data }; calls.set(data.idempotencyKeyHash, row); return row; }, update: async ({ data }) => Object.assign([...calls.values()].at(-1), data) }, agentMessage: { create: noop }, agentConversation: { update: noop }, agentArtifact: { update: noop } };
  const prisma = { agentToolCall: { findFirst: async ({ where }) => calls.get(where.idempotencyKeyHash) || null }, agentConversation: { create: async () => ({ id: 'conversation-1' }) }, agentArtifact: { create: async ({ data }) => { const artifact = { id: 'artifact-1', ...data }; artifacts.push(artifact); return artifact; } }, $transaction: async work => work(tx) };
  const sessionPort = { createSession: async (user, data, options) => { sessions++; assert.equal(options.explicitDiagnostic, true); assert.equal(data.mode, 'diagnostic'); return { id: 51 }; }, createRound: async (user, id, data) => { roundInput = data; return { session: { id: 51, mode: 'diagnostic', subject: 'math', questionLanguage: 'en' }, round: { id: 81 }, questions: Array.from({ length: ADAPTIVE_DIAGNOSTIC_ROUND_SIZE }, (_, id) => ({ id })) }; } };
  const actions = new AgentPracticeActionService(prisma, sessionPort, { isWebEnabled: () => true, isPracticeWriteEnabled: () => true }, { append: noop }, {});
  const first = await actions.startDiagnostic(42, input);
  const repeated = await actions.startDiagnostic(42, input);
  assert.deepEqual(repeated, first); assert.equal(sessions, 1); assert.equal(first.questionCount, ADAPTIVE_DIAGNOSTIC_ROUND_SIZE);
  assert.deepEqual(roundInput, {}, 'Diagnostics must retain the diagnostic planner’s full size and mixed coverage.');
  assert.equal(first.taskType, 'diagnostic'); assert.equal(artifacts[0].snapshot.task.type, 'diagnostic');
  assert.equal(artifacts[0].snapshot.freePracticeJourneyId, undefined);
  assert.ok(first.route.includes('agentTaskType=diagnostic'));
  assert.notEqual([...calls.keys()][0], undefined);
  await assert.rejects(() => actions.startDiagnostic(42, { ...input, reviewItemId: 9 }));
  console.log('PASS: explicit diagnosis, unchanged legacy mode, strict input, shared Agent task and idempotent start.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
