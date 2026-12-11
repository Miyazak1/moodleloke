import { FeedbackInbox } from '../components/FeedbackInbox';
import { studentFeedbackCopy } from '../content/student-feedback-copy';
import { useI18n } from '../i18n/useI18n';
import type { User } from '../lib/api';

export function AdminStudentFeedbackPage({currentUser,onBack}:{currentUser:User|null;onBack:()=>void}){
  const {locale}=useI18n();const c=studentFeedbackCopy(locale);
  return <section className="student-feedback-page"><h1>{c.admin}</h1>{currentUser?.role==='admin'&&<FeedbackInbox admin/>}<button onClick={onBack}>{c.backAdmin}</button></section>;
}
