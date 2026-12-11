# Separate ordinary practice from mistake review and verification

The original contract remains: review the old question, explicitly complete
review, then verify the bound wrong pattern using unseen questions. Ordinary
new-question practice is a separate action and does not count as verification.

## Student flow

Both report-body and desktop-rail controls share AgentReportPracticeActions.
“练同知识点新题” preserves batch size and explicit difficulty but never includes
review identity or marks review complete. “复盘并独立验证” opens current mistake
evidence filtered by subject/topic/pattern; it never starts from a stale report
review ID. Opening the explanation remains required before verification.

Waiting checks show their date. Shortage and changed-record failures show their
specific reason locally, retain review for retry and provide an explicit ordinary
practice action. Empty evidence cannot silently launch unbound verification.
Ordinary continuation preserves batch configuration and idempotency. Verification
reports offer explicitly labelled ordinary practice rather than ambiguous renewal.

## Backend corrections found by full-flow acceptance

- Validated review verification owns a practice session even without a completed
  diagnostic, and cannot reuse unrelated unfinished sessions.
- Verification excludes generated ordinary-practice and already-exposed questions.
  Shortage returns ADAPTIVE_VERIFICATION_POOL_EXHAUSTED.
- Review completion enforces the spaced gate and compares the row status/version
  when writing, preventing stale review from reopening a pending check.
- Math 1.43 mistakes use their publication/content-binding policy in the wrong
  bank; legacy AI governance metadata is not required. Tampered content is excluded.
- Verification withholds live checking, hints and explanations before submission;
  draft reload preserves selected answers without exposing correct answers.
- Minimum target count, passing threshold, separated-pass counter and scheduling
  rules are retained. Ordinary practice does not resolve reviewed wrong patterns.

## Validation

The agent-runtime browser suite covers report/rail entry points, ordinary inputs,
current review identity, explanation-first behavior, retry, waiting, shortage,
changed/empty records, ordinary fallback, reload and narrow-screen layout.

Source-based rules:

```powershell
node scripts/csca-learning-dashboard-rules-test.cjs
node scripts/csca-wrong-questions-rules-test.cjs
```

Real HTTP acceptance is backend/scripts/practice-review-loop-live-test.cjs.
Set MATH_ENGINE_ACCEPTANCE_DATABASE_URL to the dedicated migrated loopback
moodlelike_math_engine_acceptance database and pass an absolute --output path,
preferably under E:/CodexData/build/moodlelike/practice-review-loop-20261210.

The script uses a unique test user, the unchanged frozen runtime and clearly
marked manual-question fixtures for verification. It rejects remote/non-acceptance
databases, never loads .env and blocks external fetches. Only the test user's
fixture dates are advanced to exercise separated passes; the system clock stays
unchanged. Fixtures do not demonstrate production verification-stock availability.
Failed or interrupted runs must not be counted as passes.

There is no schema migration, frozen-bundle change, production or test-site
operation. Both backend and frontend changed; this is not a frontend-only release.

## Completed local acceptance, 2026-12-10

- Backend and frontend TypeScript checks passed.
- Dashboard/wrong-question source rules, i18n parity and icon coverage passed.
- Final Vite production bundle built in the isolated E-drive build directory.
- Production-bundle browser acceptance: 32 distinct cases passed across the
  final runs; four desktop-rail cases do not apply to tablet/mobile and were
  skipped. The settlement-retry fixture was corrected to stop assuming React
  development-mode duplicate requests; its three production cases then passed.
- Real HTTP acceptance passed all five recorded stages: native generation and
  wrong-answer persistence, bound review verification without a diagnostic,
  failed/waiting verification plus ordinary practice and unseen continuation,
  explicit verification shortage, and two separated passes with persisted repair
  and stale-record rejection. Provider calls were zero.
- Evidence is under
  `E:/CodexData/build/moodlelike/practice-review-loop-20261210/`:
  `live-http-final.json`, `production-browser/`,
  `production-verification-report/` and `frontend-dist/`.
  Earlier failed/interrupted evidence remains available and is not counted as
  acceptance. The passing HTTP run uses its own test user, ID 69.
