import { useState } from 'react';
import { FeedbackInbox } from '../components/FeedbackInbox';
import { StudentFeedbackForm } from '../components/StudentFeedbackForm';
import type { PublicLearningProps } from '../components/PublicLearningHeader';
import { studentFeedbackCopy } from '../content/student-feedback-copy';
import { useI18n } from '../i18n/useI18n';
import { buildAuthRedirectUrl } from '../lib/app-navigation';
import { routes } from '../lib/routes';

export function StudentFeedbackPage({currentUser,isResolvingAuth,onNavigate}:PublicLearningProps){
  const {locale}=useI18n();const c=studentFeedbackCopy(locale);const[revision,setRevision]=useState(0);
  return <div className="student-feedback-page"><h1>{c.title}</h1><p>{c.intro}</p>{isResolvingAuth?<p role="status">{c.loading}</p>:currentUser?<><StudentFeedbackForm expanded onNavigate={onNavigate} onSubmitted={()=>setRevision(n=>n+1)}/><FeedbackInbox revision={revision}/></>:<button onClick={()=>onNavigate(buildAuthRedirectUrl(window.location.pathname+window.location.search))}>{c.login}</button>}<button onClick={()=>onNavigate(routes.agent)}>{c.back}</button></div>;
}
