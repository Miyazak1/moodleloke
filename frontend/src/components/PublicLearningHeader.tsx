import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { Icon } from './Icon';
import { SiteHeaderControls } from './SiteHeaderControls';
import { diagnosticCopy } from '../content/diagnostic-copy';
import { useI18n } from '../i18n/useI18n';
import type { User } from '../lib/api';
import { routes } from '../lib/routes';
import '../styles/learning-entry.css';

export type PublicLearningProps = { currentUser: User | null; isResolvingAuth: boolean; onCurrentUserChange: (user: User | null) => void; onNavigate: (path: string) => void };

export function PublicLearningHeader(props: PublicLearningProps & { showLanguage?: boolean; className?: string }) {
  const { locale } = useI18n(); const c = diagnosticCopy(locale);
  const [open, setOpen] = useState(false); const id = useId(); const toggle = useRef<HTMLButtonElement>(null); const header = useRef<HTMLElement>(null);
  const currentPath = window.location.pathname + window.location.search;
  useEffect(() => { setOpen(false); }, [currentPath]);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('keydown', key); document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside); };
  }, [open]);
  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); setOpen(false); props.onNavigate(href);
  }
  return <header className={`learning-header${props.className ? ` ${props.className}` : ''}`} ref={header}><div className="learning-header-inner">
    <a className="learning-brand" href={routes.home} aria-label={c.home} onClick={event => go(event, routes.home)}><img src="/logo-candidate-v2-csca.png" alt="CSCAPilot" /><small>by Holalobe</small></a>
    <div className="learning-navigation-panel" id={id} data-open={open}>
      <nav aria-label={c.menu}>{[[routes.diagnostic, c.diagnostic], [routes.cscaPrep, c.prep], [`${routes.agent}?agentSection=resources`, c.resources]].map(([href, label]) => <a key={href} href={href} aria-current={window.location.pathname === href ? 'page' : undefined} onClick={event => go(event, href)}>{label}</a>)}</nav>
      <SiteHeaderControls {...props} showLanguage={props.showLanguage} currentPath={currentPath} />
    </div>
    <a className="learning-agent-link" href={routes.agent} onClick={event => go(event, routes.agent)}><Icon name="lucide:arrow-right" /><span>{c.agent}</span></a>
    <button className="learning-menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls={id} aria-label={open ? c.closeMenu : c.menu} onClick={() => setOpen(value => !value)}><Icon name={open ? 'lucide:x' : 'lucide:menu'} /></button>
  </div></header>;
}
