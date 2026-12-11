import { useEffect, useRef, useState } from 'react';
import type { PublicLearningProps } from '../components/PublicLearningHeader';
import { practiceQuotaError } from '../components/PracticeUsageNotice';
import { StudentFeedbackForm } from '../components/StudentFeedbackForm';
import { useConfirmDialog } from '../components/ConfirmDialogProvider';
import { MathContent } from '../components/MathContent';
import { QuestionFigure } from '../components/QuestionFigure';
import { ApplicationHandoff } from '../components/ApplicationHandoff';
import { Icon } from '../components/Icon';
import { diagnosticCopy } from '../content/diagnostic-copy';
import { useI18n } from '../i18n/useI18n';
import { getAdaptivePracticeOverview, getAdaptivePracticeRound, getAdaptivePracticeRoundReport, patchAdaptivePracticeRound, submitAdaptivePracticeRound } from '../lib/api-special-practice';
import { startAgentDiagnostic, startAgentFreePractice, settleAgentPractice, type AgentPracticeLaunch } from '../lib/api-agent';
import type { AdaptiveRoundDetail, AdaptiveRoundReport } from '../lib/api-types';
import { presentAdaptiveReport, practiceTopicTitle } from '../lib/adaptive-report-presentation';
import { buildAuthRedirectUrl } from '../lib/app-navigation';
import { ApiError } from '../lib/request';
import { routes } from '../lib/routes';
import '../styles/student-question.css';
import '../styles/diagnostic.css';

type Subject = 'math' | 'physics' | 'chemistry';
type Lang = 'zh' | 'en';
type Draft = { answers: Record<string, string>; timeSpent: Record<string, number>; currentQuestion: number; baseVersion: number; revision: number };
type Intent = { clientRequestId: string; subject: Subject; questionLanguage: Lang; launch?: AgentPracticeLaunch };
const subjects: Subject[] = ['math', 'physics', 'chemistry'];
function readStored<T>(key: string): T | null { try { return JSON.parse(localStorage.getItem(key) || 'null') as T | null; } catch { return null; } }
function store(key: string, value: unknown) { try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(value)); } catch { /* Server persistence still works without browser storage. */ } }
function diagnosticUrl(launch: Pick<AgentPracticeLaunch, 'roundId'>, report = false) { return `${routes.diagnostic}?roundId=${launch.roundId}${report ? '&view=report' : ''}`; }

export function DiagnosticPage(props: PublicLearningProps) {
  const { locale } = useI18n(); const c = diagnosticCopy(locale); const copy = useRef(c); copy.current = c;
  const confirm = useConfirmDialog();
  const [search, setSearch] = useState(window.location.search);
  const params = new URLSearchParams(search); const rawId = params.get('roundId'); const roundId = rawId && /^[1-9]\d{0,9}$/.test(rawId) ? Number(rawId) : null;
  const [subject, setSubject] = useState<Subject>(() => subjects.includes(params.get('subject') as Subject) ? params.get('subject') as Subject : 'math');
  const [language, setLanguage] = useState<Lang>(() => params.get('language') === 'zh' || (!params.has('language') && locale === 'zh-CN') ? 'zh' : 'en');
  const [count, setCount] = useState<number | null>(null); const [detail, setDetail] = useState<AdaptiveRoundDetail | null>(null); const [report, setReport] = useState<AdaptiveRoundReport | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({}); const [index, setIndex] = useState(0); const [elapsed, setElapsed] = useState(0);
  const [loading, setLoading] = useState(false); const [busy, setBusy] = useState(false); const busyRef = useRef(false);
  const [saving, setSaving] = useState(false); const [saveFailed, setSaveFailed] = useState(false); const [conflict, setConflict] = useState(false);
  const [error, setError] = useState(''); const [synced, setSynced] = useState(false); const [syncError, setSyncError] = useState(false); const [artifactId, setArtifactId] = useState('');
  const [contextId, setContextId] = useState('');
  const [reload, setReload] = useState(0); const [intentRevision, setIntentRevision] = useState(0);
  const version = useRef(0); const revision = useRef(0); const answerRef = useRef(answers); const time = useRef<Record<string, number>>({}); const indexRef = useRef(0);
  const generation = useRef(0); const currentRound = useRef(roundId); currentRound.current = roundId;
  const pending = useRef<Draft | null>(null); const inFlight = useRef<Promise<void> | null>(null); const autosave = useRef<() => void>(() => undefined); const mounted = useRef(true);
  const userId = props.currentUser?.id;
  const intentKey = `moodlelike.diagnostic.intent.${userId}.${subject}.${language}`;
  const draftKey = `moodlelike.diagnostic.draft.${userId}.${roundId}`;
  const savedIntent = readStored<Intent>(intentKey);
  const validIntent = savedIntent?.subject === subject && savedIntent.questionLanguage === language ? savedIntent : null;
  const routeToSetup = `${routes.diagnostic}?subject=${subject}&language=${language}`;
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  useEffect(() => { const sync = () => setSearch(window.location.search); window.addEventListener('popstate', sync); window.addEventListener('moodlelike:navigation', sync); return () => { window.removeEventListener('popstate', sync); window.removeEventListener('moodlelike:navigation', sync); }; }, []);
  useEffect(() => { let active = true; void getAdaptivePracticeOverview().then(result => { if (active) setCount(result.diagnosticRoundSize); }).catch(() => undefined); return () => { active = false; }; }, []);
  useEffect(() => {
    if (rawId) return;
    const next = new URLSearchParams(search);
    setSubject(subjects.includes(next.get('subject') as Subject) ? next.get('subject') as Subject : 'math');
    setLanguage(next.get('language') === 'zh' || (!next.has('language') && locale === 'zh-CN') ? 'zh' : 'en');
  }, [search]);

  function explain(cause: unknown) {
    const text = copy.current;
    if (cause instanceof ApiError) {
      if (cause.code === 'PRACTICE_DAILY_LIMIT_REACHED') return practiceQuotaError(locale);
      if (cause.status === 401) return text.loginBody;
      if (cause.code === 'EMAIL_UNVERIFIED') return text.verify;
      if (cause.code === 'VERSION_CONFLICT') return text.conflict;
      if (cause.code === 'AGENT_FREE_PRACTICE_CREATE_IN_PROGRESS') return text.creatingBody;
      if (cause.code === 'QUESTION_TRANSLATION_UNAVAILABLE') return text.translation;
      if (cause.code === 'AGENT_PRACTICE_WRITE_DISABLED') return text.disabled;
      if (cause.status === 403 || cause.status === 404) return text.unavailable;
      if (['ADAPTIVE_PRACTICE_POOL_EXHAUSTED','DIAGNOSTIC_SUPPLY_UNAVAILABLE','MATH_ENGINE_TOPIC_UNSUPPORTED','MATH_DIAGNOSTIC_BLUEPRINT_UNAVAILABLE','MATH_DIAGNOSTIC_SCOPE_UNAVAILABLE','MATH_DIAGNOSTIC_SUPPLY_INCOMPLETE'].includes(cause.code ?? '')) return text.noSupply;
    }
    return text.failed;
  }

  async function syncReport(id: number) {
    setSyncError(false); setSynced(false);
    try { const result = await settleAgentPractice(id); if (!mounted.current || currentRound.current !== id) return; setArtifactId(result.artifactId); setContextId(result.conversationId || ''); setSynced(true); }
    catch { if (mounted.current && currentRound.current === id) setSyncError(true); }
  }

  useEffect(() => {
    generation.current++; pending.current = null; inFlight.current = null; setSaving(false);
    if (!roundId || !props.currentUser) { setDetail(null); setReport(null); setError(rawId ? copy.current.unavailable : ''); return; }
    let active = true; setLoading(true); setError(''); setReport(null); setDetail(null); setSaveFailed(false); setConflict(false); setSynced(false); setArtifactId('');
    void (async () => {
      const result = await getAdaptivePracticeRound(roundId);
      if (!active) return;
      if (result.session.mode !== 'diagnostic') throw new Error('not_diagnostic');
      setSubject(result.session.subject); setLanguage(result.session.questionLanguage === 'zh' ? 'zh' : 'en');
      version.current = result.round.version; revision.current = 0; pending.current = null; setDetail(result);
      if (result.round.submittedAt) {
        const saved = await getAdaptivePracticeRoundReport(roundId, result.session.questionLanguage, 'zh-CN');
        if (!active) return; setReport(saved); store(draftKey, null); void syncReport(roundId);
        return;
      }
      if (!result.questions.length) throw new Error('empty_diagnostic');
      const draft = readStored<Draft>(draftKey);
      const canRestore = draft && draft.baseVersion === result.round.version;
      const restored = canRestore ? draft.answers : result.round.answers;
      const clean = Object.fromEntries(result.questions.filter(q => q.options.some(option => option.id === restored?.[String(q.id)])).map(q => [String(q.id), restored[String(q.id)]]));
      answerRef.current = clean; setAnswers(clean);
      time.current = canRestore ? draft.timeSpent : result.round.timeSpent;
      indexRef.current = Math.max(0, Math.min(result.questions.length - 1, (canRestore ? draft.currentQuestion : result.round.currentQuestion) - 1)); setIndex(indexRef.current);
      setElapsed(Object.values(time.current).reduce((sum, seconds) => sum + seconds, 0));
      if (draft && !canRestore && JSON.stringify(draft.answers) !== JSON.stringify(result.round.answers)) { setConflict(true); setError(copy.current.conflict); }
      else if (!canRestore) store(draftKey, null);
    })().catch(cause => { if (active) setError(cause instanceof Error && cause.message === 'not_diagnostic' ? copy.current.unavailable : explain(cause)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [roundId, userId, reload]);

  function snapshot(nextAnswers = answerRef.current, nextIndex = indexRef.current): Draft {
    return { answers: { ...nextAnswers }, timeSpent: { ...time.current }, currentQuestion: nextIndex + 1, baseVersion: version.current, revision: ++revision.current };
  }
  function flush(): Promise<void> {
    if (inFlight.current) return inFlight.current;
    if (!roundId || !pending.current) return Promise.resolve();
    const owner = generation.current;
    setSaving(true);
    const job = (async () => {
      while (pending.current && generation.current === owner) {
        const item = pending.current; pending.current = null;
        try {
          const updated = await patchAdaptivePracticeRound(roundId, { answers: item.answers, timeSpent: item.timeSpent, currentQuestion: item.currentQuestion, expectedVersion: version.current });
          if (generation.current !== owner) return;
          version.current = updated.version;
          if (revision.current === item.revision) store(draftKey, null);
          else if (pending.current) store(draftKey, { ...(pending.current as Draft), baseVersion: updated.version });
          if (mounted.current) { setSaveFailed(false); setError(''); }
        } catch (cause) {
          if (generation.current !== owner) return;
          pending.current ??= item;
          if (mounted.current) { setSaveFailed(true); setError(explain(cause)); if (cause instanceof ApiError && cause.code === 'VERSION_CONFLICT') setConflict(true); }
          throw cause;
        }
      }
    })();
    inFlight.current = job.finally(() => { if (generation.current === owner) { inFlight.current = null; if (mounted.current) setSaving(false); } });
    return inFlight.current;
  }
  function queue(nextAnswers = answerRef.current, nextIndex = indexRef.current) { const draft = snapshot(nextAnswers, nextIndex); pending.current = draft; store(draftKey, draft); return flush(); }
  autosave.current = () => { if (!conflict && !saveFailed && !busyRef.current) void queue().catch(() => undefined); };
  useEffect(() => {
    if (!detail || detail.round.submittedAt || report || busy || conflict || loading) return;
    let seconds = 0;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const question = detail.questions[indexRef.current]; if (!question) return;
      time.current[String(question.id)] = (time.current[String(question.id)] ?? 0) + 1;
      setElapsed(value => value + 1);
      if (++seconds % 10 === 0) autosave.current();
    }, 1000);
    const stash = () => store(draftKey, snapshot()); window.addEventListener('pagehide', stash);
    return () => { clearInterval(timer); window.removeEventListener('pagehide', stash); };
  }, [detail, report, busy, conflict, loading, draftKey]);

  async function start() {
    if (busyRef.current) return;
    if (!props.currentUser) { props.onNavigate(buildAuthRedirectUrl(routeToSetup)); return; }
    if (validIntent?.launch) { props.onNavigate(diagnosticUrl(validIntent.launch)); return; }
    const location = window.location.pathname + window.location.search;
    const intent: Intent = validIntent ?? { clientRequestId: crypto.randomUUID(), subject, questionLanguage: language };
    store(intentKey, intent); busyRef.current = true; setBusy(true); setError('');
    try {
      const launch = await startAgentDiagnostic(intent);
      store(intentKey, { ...intent, launch }); if (mounted.current && window.location.pathname + window.location.search === location) { setIntentRevision(value => value + 1); props.onNavigate(diagnosticUrl(launch)); }
    } catch (cause) {
      if (cause instanceof ApiError && (cause.status < 500 || cause.code === 'VERIFIED_MATH_TASK_FAILED') && cause.code !== 'AGENT_FREE_PRACTICE_CREATE_IN_PROGRESS') { store(intentKey, null); setIntentRevision(value => value + 1); }
      setError(explain(cause));
    } finally { busyRef.current = false; setBusy(false); }
  }
  async function finish() {
    if (!detail || busyRef.current || conflict) return;
    busyRef.current = true; setBusy(true); setError('');
    const location = window.location.pathname + window.location.search;
    try {
      if (Object.keys(answerRef.current).length < detail.questions.length && !(await confirm({ title: c.confirmTitle, body: c.confirmBody, confirmLabel: c.confirm, cancelLabel: c.cancel }))) return;
      await queue(); await submitAdaptivePracticeRound(detail.round.id, detail.session.questionLanguage);
      if (mounted.current && window.location.pathname + window.location.search === location) { props.onNavigate(diagnosticUrl({ roundId: detail.round.id }, true)); setReload(value => value + 1); }
    } catch (cause) { setError(explain(cause)); }
    finally { busyRef.current = false; setBusy(false); }
  }
  async function practise() {
    if (!report || !synced || busyRef.current) return;
    busyRef.current = true; setBusy(true); setError('');
    const location = window.location.pathname + window.location.search;
    const key = `moodlelike.diagnostic.practice.${userId}.${report.round.id}`;
    const clientRequestId = readStored<string>(key) ?? crypto.randomUUID(); store(key, clientRequestId);
    const focus = report.weakTopics[0]?.topicId;
    try {
      const launch = await startAgentFreePractice({ clientRequestId, subject: report.session.subject, questionLanguage: report.session.questionLanguage === 'zh' ? 'zh' : 'en', questionCount: 5, practiceMode: focus ? 'single_topic' : 'mixed', ...(focus ? { focusTopicId: focus } : {}) });
      if (mounted.current && window.location.pathname + window.location.search === location) props.onNavigate(launch.route);
    } catch (cause) { if (cause instanceof ApiError && cause.code !== 'AGENT_FREE_PRACTICE_CREATE_IN_PROGRESS') store(key, null); setError(explain(cause)); }
    finally { busyRef.current = false; setBusy(false); }
  }

  const displayReport = report ? presentAdaptiveReport(report, locale) : null;
  const question = detail?.questions[index];
  return <><div className="diagnostic-page">
    <div className="diagnostic-heading"><span>{c.diagnostic}</span><h1>{report ? c.report : roundId ? c.diagnostic : c.setupTitle}</h1><p>{report ? c.reportBody : detail && roundId ? `${c.subjects[detail.session.subject]} · ${detail.session.questionLanguage === 'zh' ? c.zh : c.en} · ${detail.questions.length} ${c.total}` : c.setupBody}</p></div>
    {error && <div className="diagnostic-notice" role="alert">{error}{roundId && <button type="button" disabled={saving || busy} onClick={() => { store(draftKey, null); setReload(value => value + 1); }}>{c.reload}</button>}</div>}
    {props.isResolvingAuth || loading ? <div role="status" className="diagnostic-card">{c.loading}</div> : !props.currentUser && roundId ? <section className="diagnostic-card"><p>{c.loginBody}</p><button className="primary" onClick={() => props.onNavigate(buildAuthRedirectUrl(rawId ? window.location.pathname + search : routeToSetup))}>{c.login}</button></section> : !roundId ? <section className="diagnostic-card diagnostic-setup">
      <label>{c.subject}<select aria-label={c.subject} value={subject} disabled={busy} onChange={event => { setSubject(event.target.value as Subject); setError(''); props.onNavigate(`${routes.diagnostic}?subject=${event.target.value}&language=${language}`); }}>{subjects.map(value => <option value={value} key={value}>{c.subjects[value]}</option>)}</select></label>
      <label>{c.language}<select aria-label={c.language} value={language} disabled={busy} onChange={event => { setLanguage(event.target.value as Lang); setError(''); props.onNavigate(`${routes.diagnostic}?subject=${subject}&language=${event.target.value}`); }}><option value="en">{c.en}</option><option value="zh">{c.zh}</option></select></label>
      {count && <p>{c.preparingQuestions}: {count} {c.total}</p>}
      <ol>{c.steps.map(step => <li key={step}>{step}</li>)}</ol>
      {!props.currentUser ? <p>{c.loginBody}</p> : !props.currentUser.emailVerifiedAt ? <p>{c.verify} <button onClick={() => props.onNavigate(routes.me)}>{c.verifyAction}</button></p> : null}
      <button className="primary" disabled={busy || Boolean(props.currentUser && !props.currentUser.emailVerifiedAt)} onClick={() => void start()}>{busy ? c.creating : !props.currentUser ? c.login : validIntent?.launch ? c.resume : c.start}</button>
      {busy && <p role="status">{c.creatingBody}</p>}
    </section> : displayReport ? <section className="diagnostic-card diagnostic-report" aria-label={c.report}>
      <div className="diagnostic-metrics"><div><span>{c.correct}</span><strong>{displayReport.summary.correctCount}/{displayReport.summary.total}</strong></div><div><span>{c.accuracy}</span><strong>{displayReport.summary.accuracy}%</strong></div><div><span>{c.duration}</span><strong>{Math.floor(displayReport.summary.totalSeconds / 60)}:{String(displayReport.summary.totalSeconds % 60).padStart(2, '0')}</strong></div></div>
      <h2>{displayReport.weakTopics.length ? c.weak : c.moreEvidence}</h2><div className="diagnostic-tags">{displayReport.weakTopics.map(topic => <span key={topic.topicId}>{topic.title}</span>)}</div>
      {displayReport.diagnosticCoverage && <p>{c.coverage}: {displayReport.diagnosticCoverage.coveredCount}/{displayReport.diagnosticCoverage.totalCount}</p>}
      <p>{c.feedbackRule}</p>
      {displayReport.diagnosticBasis?.kind === 'initial_learning_diagnostic' && <p role="note">{c.generatedBasis}</p>}
      {displayReport.feedbackReference && <StudentFeedbackForm onNavigate={props.onNavigate} key={`report:${displayReport.round.id}`} reference={displayReport.feedbackReference} />}
      <p role="status">{synced ? c.synced : syncError ? c.syncFailed : c.syncing}</p>
      {syncError && <button onClick={() => void syncReport(displayReport.round.id)}>{c.retry}</button>}
      <div className="diagnostic-actions"><button className="primary" disabled={busy || !synced} onClick={() => void practise()}>{busy ? c.preparingPractice : displayReport.weakTopics.length ? c.focus : c.general}</button><button disabled={!synced || !contextId} onClick={() => props.onNavigate(`${routes.agent}?agentContextId=${encodeURIComponent(contextId)}&agentArtifactId=${encodeURIComponent(artifactId)}&agentRoundId=${displayReport.round.id}&agentView=report&agentTaskType=diagnostic&agentSubject=${displayReport.session.subject}`)}>{c.review}</button></div>
      {busy && <p role="status">{c.preparingPractice}</p>}
      <details><summary>{c.details}</summary>{displayReport.items.map(item => <article className="diagnostic-review-question" key={item.id}><MathContent text={item.prompt} formatPlainMath /><QuestionFigure figure={item.figure} /><p>{c.yourAnswer}: {item.selectedAnswer || c.unanswered} · {c.correctAnswer}: {item.correctAnswer}</p><MathContent text={item.explanation} formatPlainMath />{item.feedbackReference && <StudentFeedbackForm context="explanation" onNavigate={props.onNavigate} key={`${displayReport.round.id}:${item.questionSource}:${item.id}`} reference={item.feedbackReference} />}</article>)}</details>
      <ApplicationHandoff source="diagnostic_report" />
      <button onClick={() => { store(intentKey, null); setIntentRevision(value => value + 1); props.onNavigate(routeToSetup); }}>{c.fresh}</button>
    </section> : detail && !detail.round.submittedAt && question ? <section className="diagnostic-card diagnostic-question" aria-label={c.diagnostic}>
      <div className="diagnostic-progress"><strong>{c.question} {index + 1} {c.of} {detail.questions.length}</strong><span>{Object.keys(answers).length}/{detail.questions.length} {c.answered} · {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}</span></div>
      <progress max={detail.questions.length} value={Object.keys(answers).length} />
      <p className="diagnostic-independent"><Icon name="lucide:shield-check" />{c.independent}</p>
      <div className="diagnostic-question-navigation" role="group" aria-label={c.question}>{detail.questions.map((q, position) => <button key={q.id} type="button" disabled={busy || conflict} aria-current={index === position ? 'step' : undefined} aria-label={`${c.question} ${position + 1}${answers[String(q.id)] ? ` · ${c.answered}` : ''}`} onClick={() => { indexRef.current = position; setIndex(position); void queue(answerRef.current, position).catch(() => undefined); }}>{position + 1}{answers[String(q.id)] ? ' ✓' : ''}</button>)}</div>
      <small>{practiceTopicTitle(question.topicCode, question.topicTitle, locale)}</small><h2><MathContent text={question.prompt} formatPlainMath /></h2><QuestionFigure figure={question.figure} />
      {question.feedbackReference && <StudentFeedbackForm context="question" onNavigate={props.onNavigate} key={`${detail.round.id}:${question.questionSource}:${question.id}`} reference={question.feedbackReference} />}
      <div className="diagnostic-options" role="group" aria-label={c.question}>{question.options.map(option => <button key={option.id} type="button" aria-pressed={answers[String(question.id)] === option.id} disabled={busy || conflict} onClick={() => { const next = { ...answerRef.current, [String(question.id)]: option.id }; answerRef.current = next; setAnswers(next); void queue(next).catch(() => undefined); }}><b>{option.id}</b><MathContent text={option.text} formatPlainMath /></button>)}</div>
      <p role="status">{saveFailed ? c.saveFailed : saving ? c.saving : c.saved}</p>{saveFailed && !conflict && <button onClick={() => void flush().catch(() => undefined)}>{c.retry}</button>}
      <div className="diagnostic-actions"><button disabled={!index || busy || conflict} onClick={() => { const next = index - 1; indexRef.current = next; setIndex(next); void queue(answerRef.current, next).catch(() => undefined); }}>{c.previous}</button>{index < detail.questions.length - 1 && <button disabled={busy || conflict} onClick={() => { const next = index + 1; indexRef.current = next; setIndex(next); void queue(answerRef.current, next).catch(() => undefined); }}>{c.next}</button>}<button className="primary" disabled={busy || conflict} onClick={() => void finish()}>{busy ? c.submitting : c.submit}</button></div>
    </section> : <section className="diagnostic-card"><button onClick={() => props.onNavigate(routeToSetup)}>{c.chooseAgain}</button></section>}
  </div></>;
}
