-- Run explicitly against the verified local moodlelike container only.
-- Content tables only: no accounts, student answers, uploads or credentials.
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SET LOCAL statement_timeout = '30s';
SELECT json_build_object(
 'schemaVersion','cscapilot-local-content-snapshot-v1','scope','local_readonly_snapshot','database',current_database(),'capturedAt',clock_timestamp(),
 'questions',(SELECT coalesce(json_agg(q ORDER BY q.id),'[]') FROM (SELECT id,subject,topic_id,source_type,source_question_id,designed_difficulty,question_type,prompt,options,correct_answer,explanation,knowledge_tags,syllabus_version,generation_metadata,review_metadata,status,version FROM csca_questions) q),
 'legacyQuestions',(SELECT coalesce(json_agg(q ORDER BY q.id),'[]') FROM (SELECT id,topic_id,order_number,difficulty,question_type,prompt,options,correct_answer,explanation,knowledge_tags,localizations,status,version FROM special_practice_questions) q),
 'topics',(SELECT coalesce(json_agg(t ORDER BY t.id),'[]') FROM (SELECT id,subject,code,title,module,syllabus_version,status,weight FROM csca_exam_topics) t),
 'legacyTopics',(SELECT coalesce(json_agg(t ORDER BY t.id),'[]') FROM (SELECT id,subject,slug,title,module,localizations,status,version FROM special_practice_topics) t),
 'sourceDocuments',(SELECT coalesce(json_agg(d ORDER BY d.id),'[]') FROM (SELECT id,subject,source_type,title,exam_year,exam_session,language,file_hash,license_scope,usage_policy,status FROM csca_source_documents) d),
 'sourceQuestions',(SELECT coalesce(json_agg(q ORDER BY q.id),'[]') FROM (SELECT id,document_id,subject,question_number,language,prompt_hash,prompt_text,options,correct_answer,explanation,topic_id,topic_codes,analysis,analysis_status,review_status FROM csca_source_questions) q)
);
COMMIT;
