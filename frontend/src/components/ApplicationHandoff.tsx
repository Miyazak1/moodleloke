import { useId } from 'react';
import { useI18n } from '../i18n/useI18n';
import { applicationLinks, type HandoffSource } from '../lib/application-handoff';
import { trackPublicEvent } from '../lib/public-telemetry';
import { Icon } from './Icon';
import './ApplicationHandoff.css';

export function ApplicationHandoff({ source }: { source: HandoffSource }) {
  const { t, locale } = useI18n();
  const titleId = useId();
  const links = applicationLinks(source, {
    ucacUrl: import.meta.env.VITE_UCAC_URL || undefined,
    consultationUrl: import.meta.env.VITE_PUBLIC_CONSULTATION_URL
  });
  if (!links.length) return null;
  return <aside className="application-handoff" aria-labelledby={titleId}>
    <div><h3 id={titleId}>{t('applicationHandoff.title', '准备下一步选校与申请')}</h3>
      <p>{t('applicationHandoff.body', '在 UCAC 了解院校与申请服务。学习诊断用于辅助准备，不代表官方成绩或录取结论。')}</p></div>
    <div className="application-handoff-actions">{links.map(link => <a key={link.target} href={link.href} target="_blank" rel="noopener noreferrer" onClick={() => trackPublicEvent({
      eventType: 'public_cta_click', route: source === 'home' ? 'home' : source === 'about' ? 'about' : 'agent', locale, target: link.target
    })}>{link.target === 'ucac' ? t('applicationHandoff.ucac', '前往 UCAC 选校与申请') : t('applicationHandoff.consult', '咨询留学申请')}<Icon name="lucide:arrow-up-right" /></a>)}</div>
  </aside>;
}
