export type HandoffSource = 'home' | 'about' | 'diagnostic_report' | 'practice_report';
export type ApplicationLink = { target: 'ucac' | 'consultation'; href: string };

function safeContact(value: string | undefined): string | null {
  if (!value || /[\r\n]|%0[ad]/i.test(value)) return null;
  if (value.startsWith('mailto:')) return /^mailto:[^\s?@]+@[^\s?@]+\.[^\s?@]+$/i.test(value) ? value : null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || !url.hostname.includes('.')
      || /^(127\.|0\.|localhost$)/i.test(url.hostname) || url.hostname.endsWith('.local')) return null;
    return url.href;
  } catch { return null; }
}

export function applicationLinks(source: HandoffSource, config: { ucacUrl?: string; consultationUrl?: string } = {}): ApplicationLink[] {
  const links: ApplicationLink[] = [];
  const ucac = safeContact(config.ucacUrl ?? 'https://ucac.cn/');
  if (ucac) {
    const url = new URL(ucac);
    if (['ucac.cn', 'www.ucac.cn'].includes(url.hostname)) {
      url.searchParams.set('utm_source', 'cscapilot');
      url.searchParams.set('utm_medium', 'referral');
      url.searchParams.set('utm_campaign', 'study_in_china');
      url.searchParams.set('utm_content', source);
      links.push({ target: 'ucac', href: url.href });
    }
  }
  const consultation = safeContact(config.consultationUrl);
  if (consultation) links.push({ target: 'consultation', href: consultation });
  return links;
}
