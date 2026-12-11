import type { AdaptiveRoundReport } from '../../lib/api';
import { Icon } from '../Icon';
import { useI18n } from '../../i18n/useI18n';
import type { WeaknessPracticeSelection } from './AgentWeaknessWorkspace';

export function reportPracticeSelection(report: AdaptiveRoundReport): WeaknessPracticeSelection | null {
  const topicId = report.learningDecision?.nextStep.topicId ?? report.weakTopics[0]?.topicId ?? report.items[0]?.topicId;
  if (!topicId) return null;
  const plan = report.round.plannerSnapshot as { requestedDifficulty?: unknown } | null;
  const difficulty = plan?.requestedDifficulty;
  // Construct ordinary-practice input explicitly. Never copy a review identity
  // from a learning decision into a normal practice launch.
  return {
    subject: report.session.subject,
    questionCount: Math.max(1, Math.min(10, report.summary.total)),
    practiceMode: 'single_topic', focusTopicId: topicId,
    ...(difficulty === 'basic' || difficulty === 'medium' || difficulty === 'hard' ? { difficulty } : {})
  };
}

export function AgentReportPracticeActions({ report, busy, onReview, onPractice, onContinue }: {
  report: AdaptiveRoundReport;
  busy: boolean;
  onReview?: () => void;
  onPractice?: (selection: WeaknessPracticeSelection) => void;
  onContinue?: () => void;
}) {
  const { t } = useI18n();
  const selection = reportPracticeSelection(report);
  const next = report.learningDecision?.nextStep;
  const needsReview = report.summary.wrongCount > 0 || report.summary.unansweredCount > 0
    || Boolean(next?.reviewItemId) || next?.type === 'targeted_practice' || next?.type === 'delayed_verification';
  const plan = report.round.plannerSnapshot as { mode?: unknown } | null;
  const isVerification = plan?.mode === 'verification' || plan?.mode === 'intervention_verification';
  return <>
    {needsReview && onReview ? <button type="button" className="primary" disabled={busy} onClick={onReview}><Icon name="lucide:book-open-check" />{next?.type === 'delayed_verification' ? t('agent.practiceActions.reviewTime', '查看复盘与验证时间') : t('agent.practiceActions.reviewVerify', '复盘并独立验证')}</button> : null}
    {selection && onPractice ? <button type="button" disabled={busy} onClick={() => onPractice(selection)} title={t('agent.practiceActions.ordinaryHint', '普通练习会更新学习记录，不计为错因独立验证。')}><Icon name="lucide:play" />{t('agent.practiceActions.ordinary', '练同知识点新题')}</button> : null}
    {onContinue && !isVerification ? <button type="button" disabled={busy} onClick={onContinue}><Icon name={busy ? 'lucide:loader-circle' : 'lucide:arrow-right'} />{busy ? t('agent.freePractice.prepareNextTitle', '正在准备下一批练习') : t('agent.reportVerification.continueBatch', '继续下一批')}</button> : null}
    {selection && onPractice ? <small className="agent-practice-purpose">{t('agent.practiceActions.ordinaryHint', '普通练习会更新学习记录，不计为错因独立验证。')}</small> : null}
  </>;
}
