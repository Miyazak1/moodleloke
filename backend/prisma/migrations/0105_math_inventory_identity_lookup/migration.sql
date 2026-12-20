-- The 0100 unique index starts with topic_id. A publication must also check
-- other topics (including aliases) without reading every frozen artifact.
CREATE INDEX "idx_math_inventory_identity_lookup"
ON "csca_questions" (("generation_metadata"->>'scopeId'), ("generation_metadata"->>'mathIdentityHash'))
INCLUDE ("id")
WHERE "source_type" = 'verified_math_engine';
