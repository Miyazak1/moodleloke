import { useCallback, useEffect, useRef, useState } from 'react';
import { studentFeedbackCopy } from '../content/student-feedback-copy';
import { useI18n } from '../i18n/useI18n';
import { getStudentFeedback, listStudentFeedback, updateStudentFeedback, type FeedbackStatus, type StudentFeedback } from '../lib/api-student-feedback';
import { ApiError } from '../lib/request';
import '../styles/student-feedback.css';

export function FeedbackInbox({ admin = false, revision = 0 }: { admin?: boolean; revision?: number }) {
  const { locale } = useI18n(); const c = studentFeedbackCopy(locale);
  const [rows,setRows] = useState<StudentFeedback[]>([]); const [status,setStatus] = useState<FeedbackStatus | ''>('');
  const [cursor,setCursor] = useState<string | null>(null); const [loading,setLoading] = useState(false); const [error,setError] = useState('');
  const [selected,setSelected] = useState<StudentFeedback | null>(null); const [response,setResponse] = useState(''); const [nextStatus,setNextStatus] = useState<FeedbackStatus>('in_progress'); const [duplicate,setDuplicate] = useState('');
  const [saving,setSaving] = useState(false); const savingRef = useRef(false); const [saveError,setSaveError] = useState(''); const [saved,setSaved] = useState(false);
  const sequence = useRef(0); const mounted = useRef(true);
  const [ticketId,setTicketId] = useState(() => new URLSearchParams(window.location.search).get('ticket'));
  useEffect(() => {
    const syncTicket = () => setTicketId(new URLSearchParams(window.location.search).get('ticket'));
    window.addEventListener('moodlelike:navigation',syncTicket);
    window.addEventListener('popstate',syncTicket);
    return () => { window.removeEventListener('moodlelike:navigation',syncTicket); window.removeEventListener('popstate',syncTicket); };
  }, []);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; sequence.current++; }; }, []);
  const load = useCallback(async (next?: string) => {
    const generation = next ? sequence.current : ++sequence.current; setLoading(true); setError('');
    try {
      const result = await listStudentFeedback(admin,{ ...(status ? {status} : {}), ...(next ? {cursor:next} : {}) });
      if (!mounted.current || generation !== sequence.current) return;
      setRows(current => next ? [...new Map([...current,...result.items].map(row=>[row.id,row])).values()] : result.items); setCursor(result.nextCursor);
      if (!admin) setSelected(current => current ? result.items.find(row=>row.id===current.id) ?? current : null);
    } catch { if (mounted.current && generation === sequence.current) setError(c.loadFailed); }
    finally { if (mounted.current && generation === sequence.current) setLoading(false); }
  }, [admin,status,c.loadFailed]);
  useEffect(() => { void load(); }, [load,revision]);
  function choose(row: StudentFeedback) { setSelected(row); setResponse(row.response); setNextStatus(row.status === 'submitted' ? 'in_progress' : row.status); setDuplicate(row.duplicateOfId ?? ''); setSaveError(''); setSaved(false); }
  useEffect(() => {
    if (!ticketId) return;
    let active = true; void getStudentFeedback(admin,ticketId).then(row => { if (active) choose(row); }).catch(()=>{ if(active) setError(c.loadFailed); });
    return () => { active=false; };
  }, [admin,c.loadFailed,ticketId]);
  async function refreshDetail() {
    if (!selected || savingRef.current) return;
    try { setSelected(await getStudentFeedback(admin,selected.id)); setSaveError(''); setSaved(false); }
    catch { setSaveError(c.loadFailed); }
  }
  async function save() {
    if (!selected || savingRef.current) return;
    savingRef.current=true;setSaving(true);setSaveError('');setSaved(false);
    try {
      const row=await updateStudentFeedback(selected.id,{expectedVersion:selected.version,status:nextStatus,response,...(nextStatus==='duplicate'?{duplicateOfId:duplicate.trim()}: {})});
      setSelected(row);setSaved(true);void load();
    } catch(cause) {setSaveError(cause instanceof ApiError && cause.code==='FEEDBACK_VERSION_CONFLICT'?c.conflict:c.saveFailed);}
    finally {savingRef.current=false;setSaving(false);}
  }
  return <section className="feedback-inbox" aria-label={admin?c.admin:c.my}>
    <div className="feedback-toolbar"><h2>{admin?c.admin:c.my}</h2><label>{c.status}<select value={status} onChange={event=>setStatus(event.target.value as FeedbackStatus|'')}><option value="">{c.all}</option>{Object.entries(c.statuses).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label><button type="button" disabled={loading||saving} onClick={()=>void load()}>{c.refresh}</button></div>
    {error&&<p role="alert">{error}</p>}{loading&&<p role="status">{c.loading}</p>}
    {!loading&&!error&&!rows.length&&<p>{c.empty}</p>}
    <div className="feedback-list">{rows.map(row=><article key={row.id}><span className="feedback-status">{c.statuses[row.status]}</span><strong>{c.categories[row.category]}</strong><p>{row.description.slice(0,240)}</p><small>{new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format(new Date(row.createdAt))}</small><button type="button" disabled={saving} onClick={()=>choose(row)}>{c.detail}</button></article>)}</div>
    {cursor&&<button type="button" disabled={loading||saving||Boolean(error)} onClick={()=>void load(cursor)}>{c.more}</button>}
    {selected&&<section className="feedback-detail" aria-label={c.selected}>
      <h3>{c.categories[selected.category]} · {c.statuses[selected.status]}</h3><small className="feedback-id">{selected.id}</small>
      <p className="feedback-description">{selected.description}</p>
      {selected.context.snapshot?.excerpt&&<blockquote>{selected.context.snapshot.excerpt}</blockquote>}
      <dl>{selected.roundId&&<><dt>{c.round}</dt><dd>{selected.roundId}</dd></>}{selected.questionId&&<><dt>{c.version}</dt><dd>{selected.questionSource} #{selected.questionId} · v{selected.questionVersion}</dd></>}{selected.questionLanguage&&<><dt>{c.language}</dt><dd>{selected.questionLanguage}</dd></>}{admin&&<><dt>{c.student}</dt><dd>#{selected.userId}</dd></>}</dl>
      {selected.response&&<div className="feedback-public-response"><strong>{c.response}</strong><p>{selected.response}</p></div>}
      {admin&&<form onSubmit={event=>{event.preventDefault();void save();}}>
        <label>{c.status}<select disabled={saving} value={nextStatus} onChange={event=>setNextStatus(event.target.value as FeedbackStatus)}>{Object.entries(c.statuses).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
        <label>{c.response}<textarea required minLength={2} maxLength={2000} rows={4} disabled={saving} value={response} onChange={event=>setResponse(event.target.value)}/></label>
        {nextStatus==='duplicate'&&<label>{c.duplicate}<input required value={duplicate} onChange={event=>setDuplicate(event.target.value)} disabled={saving}/><small>{c.duplicateHint}</small></label>}
        {saveError&&<p role="alert">{saveError}</p>}{saved&&<p role="status">{c.updated}</p>}
        <button type="submit" disabled={saving}>{saving?c.saving:c.save}</button><button type="button" disabled={saving} onClick={()=>void refreshDetail()}>{c.refresh}</button>
      </form>}
    </section>}
  </section>;
}
