-- Only the published 1.43 diagnostic subset. No eligibility or content changes.
CREATE INDEX "idx_math_diagnostic_stock"
ON "csca_questions" ("id", "topic_id") INCLUDE ("designed_difficulty")
WHERE "source_type" = 'verified_math_engine' AND "source_question_id" IS NULL
  AND "status" = 'approved'
  AND "review_metadata" #>> '{initialDiagnosticPublication,state}' = 'published';
