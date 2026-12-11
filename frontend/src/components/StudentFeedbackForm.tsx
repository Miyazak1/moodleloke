import { useId, useRef, useState } from 'react';
import { studentFeedbackCopy } from '../content/student-feedback-copy';
import { useI18n } from '../i18n/useI18n';
import { createStudentFeedback, type FeedbackCategory, type StudentFeedback } from '../lib/api-student-feedback';
import { ApiError } from '../lib/request';
import { Icon } from './Icon';
import '../styles/student-feedback.css';

export function StudentFeedbackForm({ reference, context, expanded = false, onSubmitted, onNavigate }: { reference?: string; context?: 'question' | 'explanation'; expanded?: boolean; onSubmitted?: (row: StudentFeedback) => void; onNavigate?: (path: string) => void }) {
  const { locale } = useI18n(); const c = studentFeedbackCopy(locale); const id = useId();
  const root = useRef<HTMLElement>(null); const trigger = useRef<HTMLButtonElement>(null);
  const inline = Boolean(context); const label = context === 'question' ? c.questionReport : context === 'explanation' ? c.explanationReport : c.report;
  const [open, setOpen] = useState(expanded); const [description, setDescription] = useState(''); const [category, setCategory] = useState<FeedbackCategory>('other');
  const [busy, setBusy] = useState(false); const pending = useRef(false); const [error, setError] = useState(''); const [sent, setSent] = useState<StudentFeedback | null>(null);
  const request = useRef<{ signature: string; id: string; body: { reference?: string; category: FeedbackCategory; description: string; uiLocale: string } } | null>(null);
  async function submit() {
    if (pending.current) return;
    if (description.trim().length < 5 || description.trim().length > 2000) { setError(c.invalid); return; }
    const body = { ...(reference ? { reference } : {}), category, description: description.trim(), uiLocale: locale };
    // Preserve the originally observed reference/language across uncertain
    // retries, even if autosave refreshed the round or the UI language changed.
    const signature = JSON.stringify([category, body.description]); if (request.current?.signature !== signature) request.current = { signature, id: crypto.randomUUID(), body };
    pending.current = true; setBusy(true); setError('');
    try {
      const row = await createStudentFeedback({ ...request.current!.body, clientRequestId: request.current!.id });
      const returnFocus = inline && root.current && (root.current.contains(document.activeElement) || document.activeElement === document.body);
      setSent(row); setDescription(''); request.current = null;
      if (inline) setOpen(false);
      if (returnFocus) requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
      onSubmitted?.(row);
    }
    catch (cause) { if (cause instanceof ApiError && cause.code === 'FEEDBACK_REFERENCE_INVALID') request.current = null; setError(cause instanceof ApiError && cause.code === 'FEEDBACK_REFERENCE_INVALID' ? c.expired : cause instanceof ApiError && cause.code === 'FEEDBACK_RATE_LIMITED' ? c.limited : c.failed); }
    finally { pending.current = false; setBusy(false); }
  }
  return <section ref={root} className={`student-feedback-form${inline ? ' is-inline' : ''}${open ? ' is-open' : ''}`} aria-label={label}>
    {!expanded && <button ref={trigger} type="button" className="student-feedback-trigger" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}><Icon name="lucide:flag" />{open ? c.close : label}</button>}
    {sent && <p role="status">{c.sent} · {c.statuses[sent.status]} {inline ? (context === 'explanation' ? c.stayExplanation : c.stayQuestion) : <a href={`/feedback?ticket=${encodeURIComponent(sent.id)}`} onClick={event => { if (onNavigate && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); onNavigate(`/feedback?ticket=${encodeURIComponent(sent.id)}`); } }}>{c.view}</a>}</p>}
    {open && <form id={id} onSubmit={event => { event.preventDefault(); void submit(); }}>
      <p>{reference ? c.linked : c.general}</p>
      <label>{c.category}<select disabled={busy} value={category} onChange={event => setCategory(event.target.value as FeedbackCategory)}>{Object.entries(c.categories).map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <label>{c.description}<textarea disabled={busy} minLength={5} maxLength={2000} rows={4} value={description} placeholder={c.placeholder} onChange={event => setDescription(event.target.value)} /></label>
      <small>{c.privacy}</small>{error && <p role="alert">{error}</p>}
      <button type="submit" disabled={busy}>{busy ? c.sending : c.submit}</button>
    </form>}
  </section>;
}
