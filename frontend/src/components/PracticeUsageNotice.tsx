import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import { requestJson } from '../lib/request';
import type { DailyPracticeUsage } from '../lib/api-types';
import '../styles/practice-usage.css';

export function practiceQuotaError(locale: string) {
  return locale === 'zh-CN' ? '今日新题额度不足。请查看剩余题数；已有练习、免费诊断、错题复盘和独立验证仍可使用。'
    : locale === 'vi' ? 'Không đủ hạn mức câu mới hôm nay. Hãy xem số câu còn lại; bài đã mở, chẩn đoán, ôn lỗi sai và xác minh độc lập vẫn dùng được.'
      : 'Not enough new-question allowance today. Check the remaining count; existing practice, free diagnostics, mistake review and independent verification remain available.';
}

export function PracticeUsageNotice({ refreshKey, batchSize, onUseRemaining, disabled }: { refreshKey: string; batchSize: number; onUseRemaining: (count: number) => void; disabled?: boolean }) {
  const { locale } = useI18n(); const [usage, setUsage] = useState<DailyPracticeUsage | null>(null);
  useEffect(() => {
    let active = true; let pending = false;
    const load = async () => {
      if (pending) return; pending = true;
      try { const value = await requestJson<DailyPracticeUsage>('/api/v1/csca-special-practice/adaptive/usage', { withAuth: true }); if (active) setUsage(value); }
      catch { if (active) setUsage(null); } finally { pending = false; }
    };
    void load(); const timer = window.setInterval(() => { if (!document.hidden) void load(); }, 60000);
    window.addEventListener('focus', load); window.addEventListener('moodlelike:practice-usage-changed', load);
    return () => { active = false; window.clearInterval(timer); window.removeEventListener('focus', load); window.removeEventListener('moodlelike:practice-usage-changed', load); };
  }, [refreshKey]);
  if (!usage?.enabled || usage.remaining === null) return null;
  const zh = locale === 'zh-CN', vi = locale === 'vi';
  const reset = new Intl.DateTimeFormat(locale, { timeZone: usage.timezone, month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(usage.resetsAt));
  return <aside className="practice-usage-notice" aria-label={zh ? '今日练习额度' : vi ? 'Hạn mức luyện tập hôm nay' : 'Daily practice allowance'}>
    <p>{zh ? `今日新题 ${usage.used}/${usage.limit}，剩余 ${usage.remaining} 题（三科合计）` : vi ? `Câu mới hôm nay ${usage.used}/${usage.limit}, còn ${usage.remaining} (tổng ba môn)` : `New questions today ${usage.used}/${usage.limit}, ${usage.remaining} remaining across all three subjects`}</p>
    <small>{zh ? `${reset}（北京时间）重置。诊断、错题复盘和独立验证不占额度。` : vi ? `Đặt lại ${reset} (giờ Bắc Kinh). Chẩn đoán, ôn lỗi sai và xác minh độc lập không trừ hạn mức.` : `Resets ${reset} (Beijing time). Diagnostics, mistake review and independent verification do not use this allowance.`}</small>
    {usage.remaining > 0 && usage.remaining < batchSize && <button type="button" disabled={disabled} onClick={() => onUseRemaining(usage.remaining!)}>{zh ? `练剩余 ${usage.remaining} 题` : vi ? `Luyện ${usage.remaining} câu còn lại` : `Practise the remaining ${usage.remaining} questions`}</button>}
  </aside>;
}
