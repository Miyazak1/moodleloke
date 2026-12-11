import type { Page, Route } from '@playwright/test';

export async function mockDiagnostic(page: Page) {
  const state = { answers: {} as Record<string, string>, currentQuestion: 1, version: 1, submitted: false, starts: [] as Record<string, unknown>[], practices: [] as Record<string, unknown>[], checks: 0, patches: 0, settlements: 0, saveFailures: 0, syncFailures: 0, reportFailures: 0, startGate: null as Promise<void> | null, startFailure: 0, lostLaunch: false, forbidden: false, language: 'en' };
  const sizing = { count: 2 };
  const feedback = { enabled: false };
  const basis = { enabled: false };
  const fulfill = (route: Route, body: unknown, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
  const session = () => ({ id: 51, userId: 42, subject: 'math', mode: 'diagnostic', status: state.submitted ? 'completed' : 'active', questionLanguage: state.language, startedAt: '2026-12-11T08:00:00Z', completedAt: null, createdAt: '2026-12-11T08:00:00Z', updatedAt: '2026-12-11T08:00:00Z' });
  const round = () => ({ id: 81, sessionId: 51, roundIndex: 1, status: state.submitted ? 'submitted' : 'active', plannerSnapshot: { strategy: 'diagnostic_baseline_balanced' }, answers: state.answers, timeSpent: {}, currentQuestion: state.currentQuestion, correctCount: 1, wrongCount: 1, unansweredCount: 0, startedAt: '2026-12-11T08:00:00Z', submittedAt: state.submitted ? '2026-12-11T08:10:00Z' : null, version: state.version });
  const figure = { schemaVersion: 'student-question-figure-v1', mime: 'image/svg+xml', data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 180"><path d="M30 100H470M250 30V155" stroke="#426588" stroke-width="3"/><path d="M255 100H460" stroke="#315dff" stroke-width="9"/><text x="245" y="130">0</text><text x="475" y="105">x</text></svg>').toString('base64'), alt: 'Number line', phase: 'question' };
  const baseQuestions = () => [
    { id: 101, orderNumber: 1, position: 1, topicId: 11, topicCode: 'M-FUNC-001', topicTitle: '函数', questionType: 'single-choice', difficulty: '基础', prompt: state.language === 'zh' ? '函数 f(x)=ln(x) 的定义域是？' : 'Find the domain of f(x) = ln(x).', figure, options: [{ id: 'A', text: state.language === 'zh' ? '全体实数' : 'All real numbers' }, { id: 'B', text: state.language === 'zh' ? '正数' : 'Positive numbers' }] },
    { id: 102, orderNumber: 2, position: 2, topicId: 11, topicCode: 'M-FUNC-001', topicTitle: '函数', questionType: 'single-choice', difficulty: '基础', prompt: state.language === 'zh' ? '计算 $\\frac{2^2+2}{2+1}$。' : 'Evaluate $\\frac{2^2+2}{2+1}$.', options: [{ id: 'A', text: '2' }, { id: 'B', text: '3' }] }
  ];
  const questions = () => Array.from({ length: sizing.count }, (_, index) => ({ ...baseQuestions()[Math.min(index, 1)], ...(feedback.enabled ? { feedbackReference: 'fixture-question-reference' } : {}), id: 101 + index, orderNumber: index + 1, position: index + 1 }));
  const report = () => ({ ...(basis.enabled ? {diagnosticBasis:{kind:"initial_learning_diagnostic",policyVersion:"math143-initial-diagnostic-v1",pluginId:"verified-math-1.43",studentCalibrated:false,difficultyCounts:{basic:6,medium:10,hard:4},topicCodes:[]}} : {}), ...(feedback.enabled ? { feedbackReference: 'fixture-report-reference' } : {}), session: session(), round: round(), summary: { correctCount: 1, wrongCount: 1, unansweredCount: 0, total: 2, accuracy: 50, totalSeconds: 60 }, weakTopics: [{ topicId: 11, code: 'M-FUNC-001', title: '函数' }], diagnosticCoverage: { coveredCount: 1, totalCount: 12, lowConfidenceCount: 12 }, nextRecommendation: 'continue_weak_topics', items: questions().map((question, index) => ({ ...question, selectedAnswer: state.answers[String(question.id)] || null, correctAnswer: index ? 'A' : 'B', isCorrect: index === 1, isUnanswered: !state.answers[String(question.id)], explanation: state.language === 'zh' ? '代入定义即可得到正确答案。' : 'Use the function definition to find the answer.' })) });
  const launch = { schemaVersion: '1', artifactId: 'artifact-1', conversationId: 'conversation-1', sessionId: 51, roundId: 81, mode: 'diagnostic', questionCount: 2, subject: 'math', taskType: 'diagnostic', toolName: 'start_student_diagnostic', route: '/agent?agentContextId=conversation-1&agentArtifactId=artifact-1&agentRoundId=81&agentTaskType=diagnostic&agentView=practice&agentSubject=math', legacyRoute: '/csca-subjects/math/practice/rounds/81', workspace: { kind: 'adaptive_round', phase: 'practice', taskType: 'diagnostic', subject: 'math', reasonCodes: ['student_initiated'], objective: null } };
  await page.route('**/api/v1/**', async route => {
    const path = new URL(route.request().url()).pathname; const method = route.request().method();
    if (path === '/api/v1/csca-special-practice/adaptive/overview') return fulfill(route, { subjects: [], roundSize: 5, diagnosticRoundSize: sizing.count, requiresLogin: true });
    if (path === '/api/v1/agent/diagnostics/start') {
      const body = route.request().postDataJSON(); state.starts.push(body); state.language = body.questionLanguage;
      if (state.startGate) await state.startGate;
      if (state.startFailure) return fulfill(route, { code: 'ADAPTIVE_PRACTICE_POOL_EXHAUSTED' }, state.startFailure);
      if (state.lostLaunch) { state.lostLaunch = false; return route.abort('failed'); }
      return fulfill(route, { ...launch, questionCount: sizing.count, questionLanguage: state.language });
    }
    if (path === '/api/v1/csca-special-practice/adaptive/rounds/81/report') { if (state.reportFailures-- > 0) return fulfill(route, {}, 503); return fulfill(route, report()); }
    if (path === '/api/v1/csca-special-practice/adaptive/rounds/81/submit') { state.submitted = true; return fulfill(route, report()); }
    if (path === '/api/v1/csca-special-practice/adaptive/rounds/81/check') { state.checks++; return fulfill(route, {}, 409); }
    if (path === '/api/v1/csca-special-practice/adaptive/rounds/81') {
      if (state.forbidden) return fulfill(route, { message: 'Not found' }, 404);
      if (method === 'PATCH') {
        state.patches++;
        if (state.saveFailures-- > 0) return fulfill(route, { message: 'Temporary save failure' }, 503);
        const input = route.request().postDataJSON();
        if (input.expectedVersion !== state.version) return fulfill(route, { code: 'VERSION_CONFLICT' }, 409);
        state.answers = input.answers; state.currentQuestion = input.currentQuestion; state.version++; return fulfill(route, round());
      }
      return fulfill(route, { session: session(), round: round(), questions: questions() });
    }
    if (path === '/api/v1/agent/practice-rounds/81/settle') {
      state.settlements++; if (state.syncFailures-- > 0) return fulfill(route, {}, 503);
      return fulfill(route, { schemaVersion: '1', roundId: 81, artifactId: 'artifact-1', conversationId: 'conversation-1', decision: 'completed' });
    }
    if (path === '/api/v1/agent/free-practice/start') {
      state.practices.push(route.request().postDataJSON());
      return fulfill(route, { ...launch, taskType: 'free_practice', roundId: 82, mode: 'practice', route: '/agent?agentContextId=conversation-1&agentArtifactId=artifact-1&agentRoundId=82&agentView=practice&agentTaskType=free_practice&agentSubject=math' });
    }
    if (path === '/api/v1/csca-special-practice/adaptive/rounds/82') return fulfill(route, { session: { ...session(), mode: 'practice' }, round: { ...round(), id: 82, plannerSnapshot: { strategy: 'adaptive_balanced' }, submittedAt: null, answers: {} }, questions: questions() });
    return route.fallback();
  });
  return Object.assign(state, { sizing, feedback, basis });
}
