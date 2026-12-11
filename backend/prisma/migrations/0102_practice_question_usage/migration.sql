CREATE TABLE "practice_question_usage" (
  "id" BIGSERIAL PRIMARY KEY,
  "user_id" INTEGER NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "question_source" VARCHAR(60) NOT NULL,
  "question_id" INTEGER NOT NULL,
  "allocation_kind" VARCHAR(40) NOT NULL,
  "allocation_id" INTEGER NOT NULL,
  "business_day" DATE NOT NULL,
  "issued_at" TIMESTAMP(3) NOT NULL,
  "policy_version" VARCHAR(60) NOT NULL,
  CONSTRAINT "uq_practice_usage_user_question" UNIQUE ("user_id", "question_source", "question_id"),
  CONSTRAINT "ck_practice_usage_source" CHECK ("question_source" IN ('special_practice', 'csca_question')),
  CONSTRAINT "ck_practice_usage_allocation" CHECK ("allocation_kind" IN ('adaptive_round', 'special_practice_session'))
);
CREATE INDEX "idx_practice_usage_user_issued" ON "practice_question_usage"("user_id", "issued_at");
CREATE INDEX "idx_practice_usage_allocation" ON "practice_question_usage"("allocation_kind", "allocation_id");
