CREATE TABLE "student_feedback" (
  "id" TEXT PRIMARY KEY,
  "user_id" INTEGER NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "client_request_id" VARCHAR(100) NOT NULL,
  "request_hash" VARCHAR(64) NOT NULL,
  "target_kind" VARCHAR(24) NOT NULL,
  "round_id" INTEGER REFERENCES "csca_adaptive_rounds"("id") ON DELETE SET NULL,
  "question_source" VARCHAR(60), "question_id" INTEGER, "question_version" INTEGER,
  "context" JSONB NOT NULL, "ui_locale" VARCHAR(20) NOT NULL, "question_language" VARCHAR(20),
  "category" VARCHAR(24) NOT NULL, "description" TEXT NOT NULL,
  "status" VARCHAR(24) NOT NULL DEFAULT 'submitted', "public_response" TEXT NOT NULL DEFAULT '',
  "duplicate_of_id" TEXT REFERENCES "student_feedback"("id") ON DELETE SET NULL,
  "handled_by" INTEGER REFERENCES "users"("id") ON DELETE SET NULL,
  "version" INTEGER NOT NULL DEFAULT 1,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "uq_student_feedback_request" UNIQUE ("user_id","client_request_id"),
  CONSTRAINT "ck_student_feedback_kind" CHECK ("target_kind" IN ('general','question','report')),
  CONSTRAINT "ck_student_feedback_status" CHECK ("status" IN ('submitted','in_progress','resolved','cannot_reproduce','duplicate')),
  CONSTRAINT "ck_student_feedback_category" CHECK ("category" IN ('question','answer','translation','figure','operation','other')),
  CONSTRAINT "ck_student_feedback_duplicate" CHECK ("duplicate_of_id" <> "id")
);
CREATE INDEX "idx_student_feedback_user_created" ON "student_feedback"("user_id","created_at","id");
CREATE INDEX "idx_student_feedback_status_created" ON "student_feedback"("status","created_at","id");
CREATE INDEX "idx_student_feedback_question" ON "student_feedback"("question_source","question_id","question_version");
