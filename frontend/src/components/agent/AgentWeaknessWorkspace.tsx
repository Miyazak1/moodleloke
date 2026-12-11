import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useI18n } from '../../i18n/useI18n';
import type { AgentDailyPlanLaunchContext, AgentJourneyOverview } from '../../lib/api-agent';
import { completeMyCscaWrongQuestionReview, getMyCscaWrongQuestions } from '../../lib/api-me';
import type { CscaWrongQuestionItem, CscaWrongQuestionResponse } from '../../lib/api-types';
import { Icon } from '../Icon';
import { MathContent } from '../MathContent';
import { practiceTopicTitle } from '../../lib/adaptive-report-presentation';

export type WeaknessPracticeSelection = {
  difficulty?: 'basic' | 'medium' | 'hard';
  subject: 'math' | 'physics' | 'chemistry';
  questionCount: number;
  practiceMode?: 'mixed' | 'single_topic';
  focusTopicId?: number;
  reviewItemId?: number;
  patternType?: string;
  dailyPlanContext?: AgentDailyPlanLaunchContext;
};

export type WeaknessReviewFocus = {
  key: string;
  label: string;
  subject?: string;
  topicId?: number;
  topicTitle?: string;
  patternType?: string;
  reviewItemId?: number;
};

export type DailyPlanReviewHandoff = {
  reviewItemId: number;
  subject: 'math' | 'physics' | 'chemistry';
  topicId: number | null;
  patternType: string;
  title: string;
  context: AgentDailyPlanLaunchContext & { taskKind: 'mistake_review' };
};

function subjectLabel(value: unknown, t: (key: string, fallback?: string) => string) {
  if (value === 'math') return t('agent.subject.math', '数学');
  if (value === 'physics') return t('agent.subject.physics', '物理');
  if (value === 'chemistry') return t('agent.subject.chemistry', '化学');
  return t('agent.subject.general', '综合');
}

function answerText(item: CscaWrongQuestionItem, answer: string, unanswered: string) {
  const option = item.options.find((candidate) => candidate.id === answer);
  return option ? `${answer}. ${option.text}` : answer || unanswered;
}

function pendingVerificationDate(status: string | undefined, value: string | null | undefined) {
  if (status !== 'improving' || !value) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.getTime() > Date.now() ? date : null;
}

function formatReviewDate(date: Date, locale: string) {
  return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date);
}

export function AgentWeaknessWorkspace({ overview, loading, error, dailyPlanReview, reviewFocus, onGoPractice, onStartPractice, onReviewCompleted, onRetry }: {
  overview: AgentJourneyOverview | null;
  loading: boolean;
  error: string;
  onRetry: () => void;
  onGoPractice: () => void;
  onStartPractice: (selection: WeaknessPracticeSelection, onFailure?: (message: string) => void) => Promise<boolean>;
  onReviewCompleted: () => void;
  dailyPlanReview: DailyPlanReviewHandoff | null;
  reviewFocus?: WeaknessReviewFocus | null;
}) {
  const { t, locale } = useI18n();
  const [wrongQuestions, setWrongQuestions] = useState<CscaWrongQuestionResponse | null>(null);
  const [wrongQuestionsLoading, setWrongQuestionsLoading] = useState(true);
  const [wrongQuestionsError, setWrongQuestionsError] = useState('');
  const [wrongQuestionsRevision, setWrongQuestionsRevision] = useState(0);
  const [evidenceFilter, setEvidenceFilter] = useState<WeaknessReviewFocus | null>(null);
  const [expandedQuestionKey, setExpandedQuestionKey] = useState<string | null>(null);
  const [startingQuestionKey, setStartingQuestionKey] = useState<string | null>(null);
  const [questionActionError, setQuestionActionError] = useState<Record<string, string>>({});
  const [preparedReviews, setPreparedReviews] = useState<Record<string, { id: number; patternType: string }>>({});
  const topics = (overview?.weaknesses?.subjects ?? [])
    .flatMap((subject) => subject.topics.map((topic) => ({ ...topic, subject: subject.subject })))
    .sort((left, right) => left.score - right.score || left.confidence - right.confidence)
    .slice(0, 8);
  const reviewQueue = useMemo(() => {
    const byTarget = new Map<string, NonNullable<AgentJourneyOverview['weaknesses']>['reviewQueue'][number]>();
    for (const item of overview?.weaknesses?.reviewQueue ?? []) {
      const key = item.topicId ? `${item.subject}:topic:${item.topicId}` : `${item.subject}:general:${item.patternType}`;
      const current = byTarget.get(key);
      if (!current || item.recurrenceCount > current.recurrenceCount || (item.recurrenceCount === current.recurrenceCount && item.priority > current.priority)) byTarget.set(key, item);
    }
    return [...byTarget.values()];
  }, [overview?.weaknesses?.reviewQueue]);

  useEffect(() => {
    if (reviewFocus) {
      setEvidenceFilter(reviewFocus);
      return;
    }
    if (!dailyPlanReview) return;
    setEvidenceFilter({
      key: `review:${dailyPlanReview.reviewItemId}`,
      label: dailyPlanReview.title,
      subject: dailyPlanReview.subject,
      ...(dailyPlanReview.topicId ? { topicId: dailyPlanReview.topicId } : {}),
      topicTitle: dailyPlanReview.title,
      patternType: dailyPlanReview.patternType,
      reviewItemId: dailyPlanReview.reviewItemId
    });
  }, [dailyPlanReview, reviewFocus]);

  useEffect(() => {
    let current = true;
    setWrongQuestionsLoading(true);
    setWrongQuestionsError('');
    void getMyCscaWrongQuestions()
      .then((result) => { if (current) setWrongQuestions(result); })
      .catch((loadError) => {
        if (!current) return;
        setWrongQuestions(null);
        setWrongQuestionsError(loadError instanceof Error ? loadError.message : t('agent.weaknessEvidence.loadError', '错题证据暂时无法读取。'));
      })
      .finally(() => { if (current) setWrongQuestionsLoading(false); });
    return () => { current = false; };
  }, [wrongQuestionsRevision, t]);

  const visibleWrongQuestions = (wrongQuestions?.items ?? []).filter((item) => {
    if (!evidenceFilter) return true;
    if (evidenceFilter.subject && item.subject !== evidenceFilter.subject) return false;
    if (evidenceFilter.patternType && item.patternType !== evidenceFilter.patternType) return false;
    if (evidenceFilter.topicId && item.topicId !== evidenceFilter.topicId) return false;
    if (!evidenceFilter.topicId && evidenceFilter.topicTitle && item.topicTitle !== evidenceFilter.topicTitle) return false;
    return true;
  }).slice(0, 12);

  const startFromQuestion = async (item: CscaWrongQuestionItem) => {
    if (expandedQuestionKey !== item.itemKey || startingQuestionKey) return;
    const waitingUntil = pendingVerificationDate(item.reviewPattern?.status, item.reviewPattern?.nextReviewAt);
    if (waitingUntil) {
      setQuestionActionError((current) => ({ ...current, [item.itemKey]: `${t('agent.spacedVerification.waitingBody', '为避免短时记忆造成假掌握，请在到期后再用新题独立验证。')} ${t('agent.spacedVerification.nextDate', '下次验证')}：${formatReviewDate(waitingUntil, locale)}` }));
      return;
    }
    setStartingQuestionKey(item.itemKey);
    setQuestionActionError((current) => ({ ...current, [item.itemKey]: '' }));
    try {
      const planContext = dailyPlanReview
        && dailyPlanReview.subject === item.subject
        && dailyPlanReview.patternType === item.patternType
        && (!dailyPlanReview.topicId || dailyPlanReview.topicId === item.topicId)
        ? dailyPlanReview.context
        : undefined;
      let review = preparedReviews[item.itemKey]
        ?? (item.reviewPattern?.verificationStatus === 'pending_verification'
          ? { id: item.reviewPattern.id, patternType: item.reviewPattern.patternType }
          : null);
      if (!review) {
        const completed = await completeMyCscaWrongQuestionReview({
          subject: item.subject,
          topicId: item.topicId,
          patternType: item.patternType,
          questionId: item.questionId,
          sourceType: item.sourceType,
          ...(planContext ? { dailyPlanContext: planContext } : {})
        });
        review = { id: completed.id, patternType: item.patternType };
        setPreparedReviews((current) => ({ ...current, [item.itemKey]: review! }));
        onReviewCompleted();
      }
      let failureMessage = '';
      const started = await onStartPractice({
        subject: item.subject as 'math' | 'physics' | 'chemistry',
        questionCount: 3,
        ...(item.topicId ? { focusTopicId: item.topicId } : {}),
        reviewItemId: review.id,
        patternType: review.patternType,
        ...(planContext ? { dailyPlanContext: planContext } : {})
      }, message => { failureMessage = message; });
      if (!started) setQuestionActionError((current) => ({ ...current, [item.itemKey]: failureMessage || t('agent.weaknessEvidence.startFailed', '复盘记录已保存，但验证题暂时没有创建成功。可直接重试，薄弱点绑定不会丢失。') }));
    } catch (actionError) {
      setQuestionActionError((current) => ({ ...current, [item.itemKey]: actionError instanceof Error ? actionError.message : t('agent.weaknessEvidence.verifyError', '暂时无法进入验证，请重试。') }));
    } finally {
      setStartingQuestionKey(null);
    }
  };

  const startOrdinaryPractice = async (item: CscaWrongQuestionItem) => {
    if (startingQuestionKey) return;
    setStartingQuestionKey(`ordinary:${item.itemKey}`);
    try {
      await onStartPractice({ subject: item.subject as 'math' | 'physics' | 'chemistry', questionCount: 3,
        ...(item.topicId ? { focusTopicId: item.topicId, practiceMode: 'single_topic' } : {}) },
        message => setQuestionActionError(current => ({ ...current, [item.itemKey]: message })));
    } finally {
      setStartingQuestionKey(null);
    }
  };

  const startFilteredPractice = async () => {
    if (!evidenceFilter?.subject || startingQuestionKey) return;
    setStartingQuestionKey('empty');
    setQuestionActionError(current => ({ ...current, empty: '' }));
    try {
      await onStartPractice({ subject: evidenceFilter.subject as 'math' | 'physics' | 'chemistry', questionCount: 3,
        ...(evidenceFilter.topicId ? { focusTopicId: evidenceFilter.topicId, practiceMode: 'single_topic' } : {}) },
        message => setQuestionActionError(current => ({ ...current, empty: message })));
    } finally { setStartingQuestionKey(null); }
  };

  return <>
    <section className="agent-context-intro">
      <span className="agent-kicker">{t('agent.journey.weaknessKicker', '真实学习证据')}</span>
      <h2>{t('agent.journey.weaknessTitle', '先处理最影响下一步的薄弱点')}</h2>
      <p>{t('agent.journey.weaknessBody', '这里只读取已投影的作答证据和复习队列，不根据聊天内容猜测掌握度。')}</p>
    </section>
    {loading ? <div className="agent-journey-loading"><Icon name="lucide:loader-circle" />{t('agent.journey.loadingWeakness', '正在读取学习证据')}</div> : error ? (
      <section className="agent-journey-empty"><Icon name="lucide:circle-alert" /><strong>{t('agent.journey.dataUnavailable', '暂时无法读取')}</strong><p>{error}</p><button type="button" onClick={onRetry}><Icon name="lucide:refresh-cw" />{t('agent.journey.retry', '重试读取')}</button></section>
    ) : Boolean(evidenceFilter) || topics.length || reviewQueue.length || wrongQuestionsLoading || Boolean(wrongQuestionsError) || Boolean(wrongQuestions?.items.length) ? <>
      <section className="agent-journey-topic-list" aria-label={t('agent.journey.weakTopics', '薄弱知识点')}>
        {topics.map((topic) => <button type="button" aria-label={`${t('agent.weaknessEvidence.viewWeakPoint', '查看薄弱点')}：${subjectLabel(topic.subject, t)} · ${practiceTopicTitle(topic.code, topic.title, locale)}`} className={evidenceFilter?.key === `topic:${topic.subject}:${topic.topicId}` ? 'active' : ''} key={`${topic.subject}-${topic.topicId}`} onClick={() => setEvidenceFilter({ key: `topic:${topic.subject}:${topic.topicId}`, label: topic.title, subject: topic.subject, topicId: topic.topicId, topicTitle: topic.title })}>
          <span data-subject={topic.subject}>{subjectLabel(topic.subject, t).slice(0, 1)}</span>
          <div><small>{subjectLabel(topic.subject, t)} · {topic.code}</small><strong>{practiceTopicTitle(topic.code, topic.title, locale)}</strong><em>{topic.attemptCount} {t('agent.journey.attempts', '次作答')} · {Math.round(topic.score * 100)}%</em></div>
          <i style={{ '--agent-evidence-score': `${Math.max(4, Math.round(topic.score * 100))}%` } as CSSProperties} />
          <Icon name="lucide:chevron-right" />
        </button>)}
      </section>
      {reviewQueue.length ? <section className="agent-context-card agent-review-queue"><header><Icon name="lucide:refresh-cw" /><strong>{t('agent.journey.reviewQueue', '待复习')}</strong></header>{reviewQueue.slice(0, 5).map((item) => { const waitingUntil = pendingVerificationDate(item.status, item.dueAt); const passed = item.consecutiveVerificationPassCount ?? 0; return <button type="button" aria-label={`${t('agent.weaknessEvidence.viewReview', '查看待复习项')}：${practiceTopicTitle("", item.title, locale)}`} className={evidenceFilter?.key === `review:${item.reviewItemId}` ? 'active' : ''} key={item.reviewItemId} onClick={() => setEvidenceFilter({ key: `review:${item.reviewItemId}`, label: item.title, subject: item.subject, topicId: item.topicId, topicTitle: item.title, patternType: item.patternType, reviewItemId: Number(item.reviewItemId) })}><b>{practiceTopicTitle("", item.title, locale)}</b><span>{waitingUntil ? `${t('agent.spacedVerification.waiting', '等待间隔验证')} · ${formatReviewDate(waitingUntil, locale)}` : passed ? `${t('agent.spacedVerification.due', '间隔验证已到期')} · ${passed}/${item.requiredConsecutiveVerificationPassCount ?? 2}` : `${item.recurrenceCount} ${t('agent.journey.recurrences', '次重复错误')}`}</span><Icon name="lucide:chevron-right" /></button>; })}</section> : null}
      <section className="agent-wrong-evidence" aria-label={t('agent.weaknessEvidence.aria', '具体错题证据')}>
        <header><div><span className="agent-kicker">{t('agent.weaknessEvidence.kicker', '具体错题')}</span><strong>{evidenceFilter ? `${t('agent.weaknessEvidence.viewing', '正在查看')}：${practiceTopicTitle("", evidenceFilter.label, locale)}` : t('agent.weaknessEvidence.title', '从错题中学习并验证')}</strong><small>{t('agent.weaknessEvidence.body', '先看当时为什么错，再做同类题验证是否真正掌握。')}</small></div>{evidenceFilter && <button type="button" onClick={() => setEvidenceFilter(null)}><Icon name="lucide:x" />{t('agent.weaknessEvidence.viewAll', '查看全部')}</button>}</header>
        {wrongQuestionsLoading ? <div className="agent-journey-loading"><Icon name="lucide:loader-circle" />{t('agent.weaknessEvidence.loading', '正在读取具体错题')}</div> : wrongQuestionsError ? <div className="agent-wrong-evidence-state"><Icon name="lucide:circle-alert" /><span>{wrongQuestionsError}</span><button type="button" onClick={() => setWrongQuestionsRevision((current) => current + 1)}>{t('agent.weaknessEvidence.retry', '重试读取错题')}</button></div> : visibleWrongQuestions.length ? <div className="agent-wrong-question-list">
          {visibleWrongQuestions.map((item) => { const expanded = expandedQuestionKey === item.itemKey; const explanation = item.structuredExplanation; const waitingUntil = pendingVerificationDate(item.reviewPattern?.status, item.reviewPattern?.nextReviewAt); const verificationDue = item.reviewPattern?.status === 'improving' && !waitingUntil; return <article key={item.itemKey} className={expanded ? 'expanded' : ''}>
            <header><div><small>{subjectLabel(item.subject, t)} · {practiceTopicTitle(item.topic.slug, item.topicTitle, locale)}</small><span>{locale === "zh-CN" || !/[\u3400-\u9fff]/.test(item.patternLabel) ? item.patternLabel : item.patternType.replace(/_/g, " ")}</span></div><em>{item.status === 'mastered' ? t('agent.weaknessEvidence.mastered', '已掌握') : waitingUntil ? t('agent.spacedVerification.waiting', '等待间隔验证') : verificationDue ? t('agent.spacedVerification.due', '间隔验证已到期') : item.nextReviewAt ? t('agent.weaknessEvidence.dueReview', '待复习') : t('agent.weaknessEvidence.evidence', '错题证据')}</em></header>
            <MathContent text={item.prompt} />
            <div className="agent-wrong-answer-comparison"><span>{t('agent.weaknessEvidence.yourAnswer', '你的答案')} <b><MathContent text={answerText(item, item.selectedAnswer, t('agent.weaknessEvidence.unanswered', '未作答'))} /></b></span><span>{t('agent.weaknessEvidence.correctAnswer', '正确答案')} <b><MathContent text={answerText(item, item.correctAnswer, t('agent.weaknessEvidence.unanswered', '未作答'))} /></b></span></div>
            {expanded && <div className="agent-wrong-question-learning"><div className="agent-wrong-options">{item.options.map((option) => <div key={option.id} className={option.id === item.correctAnswer ? 'correct' : option.id === item.selectedAnswer ? 'selected-wrong' : ''}><b>{option.id}</b><MathContent text={option.text} /></div>)}</div><dl><div><dt>{t('agent.weaknessEvidence.whyWrong', '为什么错')}</dt><dd><MathContent text={explanation?.whyWrong || item.explanation || t('agent.weaknessEvidence.noExplanation', '当前题目暂未提供详细错因。')} /></dd></div>{explanation?.correctApproach && <div><dt>{t('agent.weaknessEvidence.correctApproach', '正确思路')}</dt><dd><MathContent text={explanation.correctApproach} /></dd></div>}{explanation?.avoidNextTime && <div><dt>{t('agent.weaknessEvidence.avoidNextTime', '下次如何避免')}</dt><dd><MathContent text={explanation.avoidNextTime} /></dd></div>}</dl><div className="agent-wrong-completion-rule"><Icon name="lucide:badge-check" /><span><strong>{t('agent.weaknessEvidence.completionRule', '本次完成标准')}</strong><small>{t('agent.weaknessEvidence.completionRuleBody', '先完成错因复盘，再独立完成 3 道同知识点新题；之后仍需连续独立验证，不能用一次答对代替掌握。')}</small></span></div></div>}
            {questionActionError[item.itemKey] && <div className="agent-wrong-action-fallback"><p className="agent-wrong-action-error" role="alert">{questionActionError[item.itemKey]}</p><button type="button" onClick={() => { setPreparedReviews({}); setWrongQuestionsRevision(value => value + 1); onReviewCompleted(); }}>{t('agent.practiceActions.refreshReview', '刷新复盘记录')}</button></div>}
            {waitingUntil ? <p className="agent-verification-wait"><Icon name="lucide:calendar-clock" />{t('agent.spacedVerification.nextDate', '下次验证')}：{formatReviewDate(waitingUntil, locale)}</p> : null}
            <footer><button type="button" className="secondary" onClick={() => setExpandedQuestionKey(expanded ? null : item.itemKey)}><Icon name={expanded ? 'lucide:chevron-up' : 'lucide:book-open-check'} />{expanded ? t('agent.weaknessEvidence.collapse', '收起解析') : t('agent.weaknessEvidence.openExplanation', '查看解析并学习')}</button><button type="button" disabled={!expanded || startingQuestionKey !== null || item.status === 'mastered' || Boolean(waitingUntil)} title={!expanded ? t('agent.weaknessEvidence.reviewFirst', '请先查看错因和正确思路') : waitingUntil ? t('agent.spacedVerification.waitingBody', '为避免短时记忆造成假掌握，请在到期后再用新题独立验证。') : undefined} onClick={() => void startFromQuestion(item)}><Icon name={startingQuestionKey === item.itemKey ? 'lucide:loader-circle' : waitingUntil ? 'lucide:calendar-clock' : 'lucide:refresh-cw'} />{item.status === 'mastered' ? t('agent.weaknessEvidence.verified', '已完成验证') : startingQuestionKey === item.itemKey ? t('agent.weaknessEvidence.preparing', '正在准备验证') : waitingUntil ? t('agent.spacedVerification.waiting', '等待间隔验证') : verificationDue ? t('agent.spacedVerification.startDue', '开始到期验证') : t('agent.weaknessEvidence.startVerification', '已复盘，开始独立验证')}</button><button type="button" disabled={startingQuestionKey !== null} onClick={() => void startOrdinaryPractice(item)} title={t('agent.practiceActions.ordinaryHint', '普通练习会更新学习记录，不计为错因独立验证。')}><Icon name="lucide:play" />{t('agent.practiceActions.ordinary', '练同知识点新题')}</button></footer>
          </article>; })}
        </div> : <div className="agent-wrong-evidence-state"><Icon name="lucide:search-x" /><span>{evidenceFilter ? t('agent.practiceActions.noReviewEvidence', '未找到可复盘的错题，请刷新记录。普通新题练习不会完成错因独立验证。') : t('agent.weaknessEvidence.empty', '当前没有可回看的具体错题。')}</span><button type="button" onClick={() => { setPreparedReviews({}); setWrongQuestionsRevision(value => value + 1); onReviewCompleted(); }}>{t('agent.practiceActions.refreshReview', '刷新复盘记录')}</button>{questionActionError.empty ? <p role="alert">{questionActionError.empty}</p> : null}{evidenceFilter?.subject && <button type="button" disabled={startingQuestionKey !== null} onClick={() => void startFilteredPractice()}>{t('agent.practiceActions.ordinary', '练同知识点新题')}</button>}</div>}
      </section>
      <section className="agent-journey-action"><div><strong>{t('agent.weaknessEvidence.loopTitle', '完成一次“复盘—验证”闭环')}</strong><small>{t('agent.weaknessEvidence.loopBody', '选择上面的薄弱点或错题，查看错因后做 3 道同类题；新结果会自动更新这里。')}</small></div><button type="button" onClick={onGoPractice}>{t('agent.weaknessEvidence.freePractice', '自由做题')}<Icon name="lucide:arrow-right" /></button></section>
    </> : <section className="agent-journey-empty"><Icon name="lucide:scan-search" /><strong>{t('agent.journey.noWeakness', '还没有足够证据')}</strong><p>{t('agent.journey.noWeaknessBody', '完成诊断或练习后，薄弱知识点会出现在这里。')}</p><button type="button" onClick={onGoPractice}><Icon name="lucide:play" />{t('agent.journeyAction.startEvidence', '开始做题积累证据')}</button></section>}
  </>;
}
