'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { buildPack, verifyItem, buildDraftImportPayload } = require('./build-nonmath-diagnostic-review-pack.cjs');
const { checkRevisionModel } = require('./nonmath-diagnostic-gap-models.cjs');
const { renderPackFields } = require('./nonmath-diagnostic-review-pack-test.cjs');
const { sha256 } = require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const gate = require('./csca-subject-practice-source-corpus-translation-human-review.cjs');
const { materializeTranslationRevisions } = require('./csca-subject-practice-source-corpus-translation-revision-materialize.cjs');
const { subjectPracticeStructuredSourceQuestionRevisionValid } = require('../backend/src/ai-questioning/subject-practice-candidate-output-novelty-policy');
const { CscaSpecialPracticeService } = require('../backend/src/csca-special-practice/csca-special-practice.service');
const { RetiredGenerationRoutesGuard } = require('../backend/src/question-engine-plugin/retired-generation-routes.guard');
const { QuestionReviewerService } = require('../backend/src/ai-questioning/question-reviewer.service');
const { QuestionValidatorService } = require('../backend/src/ai-questioning/question-validator.service');

async function main() {
  const sourceBank = process.argv.find(a => a.startsWith('--source-bank='))?.slice(14);
  assert.ok(sourceBank, 'Explicit read-only source export required.');
  const revisionsFile = path.resolve(__dirname, '../docs/nonmath-diagnostic-gap-revisions-20261212.json');
  const input = JSON.parse(fs.readFileSync(revisionsFile, 'utf8'));
  const original = await buildPack({ sourceBank });
  const pack = await buildPack({ sourceBank, revisionsFile });
  assert.deepEqual(original.subjects.map(s => s.strictMatchedSlots), [14, 15], 'Keep the original evidence reproducible.');
  assert.deepEqual(pack.subjects.map(s => s.strictMatchedSlots), [20, 20]);
  assert.equal(pack.items.length, 52);
  assert.equal(new Set(pack.items.map(i => i.semanticIdentity)).size, 52);
  assert.equal(pack.editorialRevisionsSha256, sha256(input));
  assert.equal(pack.databaseWrites, 0);
  assert.equal(pack.providerCalls, 0);
  assert.equal(pack.completeTwentyQuestionDiagnosticReady, false);
  for (const s of pack.subjects) {
    assert.deepEqual(s.primaryDifficultyCounts, { basic: 4, medium: 8, hard: 8 });
    assert.equal(s.unfilledStrictSlots.length, 0);
    assert.equal(s.technicalHolds.length, 0);
    assert.equal(new Set(s.strictSlotPreview.map(q => q.questionId)).size, 20);
    assert.equal(s.readyForFormalTwentyQuestionDiagnostic, false);
  }
  const changed = pack.items.filter(i => i.editorialRevision);
  assert.equal(changed.length, 11);
  for (const i of pack.items) {
    assert.equal(i.studentPublicationAllowed, false);
    assert.equal(i.humanReviewCompleted, false);
    assert.equal(i.verification.answer, i.body.correctAnswer);
    assert.ok(!i.existingValidator.issues.some(x => x.severity === 'error'), i.key);
    const old = original.items.find(x => x.key === i.key);
    if (i.editorialRevision) {
      assert.deepEqual(i.editorialRevision.originalDraft, old.body);
      assert.equal(i.editorialRevision.baseSourceContentSha256, old.source.sourceContentSha256);
      assert.equal(i.editorialRevision.baseDraftContentSha256, old.draftContentSha256);
      assert.equal(i.editorialRevision.revisionKind, 'source_based_editorial_rewrite_not_translation');
      assert.ok(subjectPracticeStructuredSourceQuestionRevisionValid(i.structuredSourceRevision));
      const broken = structuredClone(i.structuredSourceRevision);
      broken.fields.prompt += ' Changed.';
      assert.equal(subjectPracticeStructuredSourceQuestionRevisionValid(broken), false);
    } else assert.deepEqual(i.body, old.body);
  }
  for (const key of ['c15', 'c17']) {
    const draft = pack.items.find(i => i.key === key);
    assert.equal(draft.editorialRevision.originalCandidateStillHeld, true);
    assert.equal(draft.figureRequired, false);
    assert.ok(original.items.find(i => i.key === key).technicalHolds.length);
  }
  assert.equal(pack.items.find(i => i.key === 'c17').editorialRevision.originalFigureRequired, true);
  // A changed prompt must lead to a fresh calculation, not a stored answer ID.
  const body = key => structuredClone(pack.items.find(i => i.key === key).body);
  const magnetic = body('p09'); magnetic.prompt = magnetic.prompt.replace('m = 2.0e-6', 'm = 4.0e-6');
  assert.equal(checkRevisionModel('magnetic_boundary_arc', magnetic).answer, 'B');
  const induction = body('p10'); induction.prompt = induction.prompt.replace('N = 200', 'N = 100');
  assert.equal(checkRevisionModel('induction_reversal_charge_heat', induction).answer, 'A');
  const lens = body('p14'); lens.prompt = lens.prompt.replace('du = 15.0', 'du = 7.50');
  assert.equal(checkRevisionModel('single_lens_inverse', lens).answer, 'A');
  const hydrogen = body('p17'); hydrogen.prompt = hydrogen.prompt.replace('n = 4', 'n = 3');
  assert.throws(() => checkRevisionModel('hydrogen_transition_comparison', hydrogen));
  const nuclear = body('p18'); nuclear.prompt = nuclear.prompt.replace('t2 = 6.0', 't2 = 3.0');
  assert.equal(checkRevisionModel('activity_then_remaining_fraction', nuclear).answer, 'B');
  const gas = body('c05'); gas.prompt = gas.prompt.replace('dn = 0.0250', 'dn = 0.0000');
  assert.equal(checkRevisionModel('gas_amount_withdrawal', gas).answer, 'A');
  const impossible = body('c05'); impossible.prompt = impossible.prompt.replace('dn = 0.0250', 'dn = 1.0000');
  assert.throws(() => checkRevisionModel('gas_amount_withdrawal', impossible));
  const duplicate = body('p10'); duplicate.options[0].text = duplicate.options[1].text;
  assert.throws(() => checkRevisionModel('induction_reversal_charge_heat', duplicate));
  assert.throws(() => checkRevisionModel('unregistered_model', body('p09')));

  for (const item of changed) {
    const stale = structuredClone(item); stale.body.prompt += ' Changed.';
    assert.throws(() => verifyItem(stale), /changed after technical review/);
  }
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'nonmath-gap-binding-'));
  async function rejectMutation(name, edit, pattern) {
    const fixture = structuredClone(input); edit(fixture.items[0]);
    const file = path.join(temp, name + '.json'); fs.writeFileSync(file, JSON.stringify(fixture), { flag: 'wx' });
    await assert.rejects(() => buildPack({ sourceBank, revisionsFile: file }), pattern);
  }
  await rejectMutation('stale-source', i => i.baseSourceContentSha256 = '0'.repeat(64), /Source changed/);
  await rejectMutation('stale-base', i => i.baseDraftContentSha256 = '0'.repeat(64), /Base draft changed/);
  await rejectMutation('stale-draft', i => i.draft.prompt += ' Changed.', /AssertionError/);
  await rejectMutation('wrong-answer', i => { i.draft.correctAnswer = 'D'; i.draftContentSha256 = sha256(i.draft); }, /recomputed answer conflict/);
  await rejectMutation('pretend-approval', i => i.studentPublicationAllowed = true, /AssertionError/);
  const chain = gate.fixtureChain();
  assert.throws(() => gate.scoreReviewResponse({ ...chain, response: { ...chain.response, reviewerRole: 'automated_technical_auditor' } }), /invalid_or_unbound/);
  assert.throws(() => gate.buildReviewPacket({ promptArtifact: pack, responseGateArtifact: input }), /invalid_or_unbound/);
  assert.throws(() => materializeTranslationRevisions({ prompt: pack, gate: input, packet: pack, response: {} }), /invalid_or_unbound|invalid_or_unattested/);
  const staging = buildDraftImportPayload(pack);
  assert.equal(staging.payload.topics.length, 35);
  assert.equal(staging.manifest.bindings.length, 52);
  assert.equal(staging.manifest.canonicalMappingApplied, false);
  assert.ok(staging.payload.topics.every(t => t.status === 'draft' && t.questions.every(q => q.status === 'draft')));
  // Exercise the existing import validator against an explicit repository fixture.
  // This proves request-shape compatibility, not collision checks against a real DB.
  let reads = 0;
  const fixturePrisma = { specialPracticeTopic: { findUnique: async () => { reads++; return null; } } };
  const service = new CscaSpecialPracticeService(fixturePrisma);
  const validation = await service.validateAdminImport(staging.payload);
  assert.equal(validation.ok, true, JSON.stringify(validation.errors));
  assert.equal(validation.warnings.length, 0);
  assert.equal(reads, 35);
  const malformed = structuredClone(staging.payload); malformed.topics[0].questions[0].options.pop();
  assert.equal((await service.validateAdminImport(malformed)).ok, false);
  const prematurelyPublished = structuredClone(staging.payload); prematurelyPublished.topics[0].status = 'published';
  assert.equal((await service.validateAdminImport(prematurelyPublished)).ok, false);
  const conflictService = new CscaSpecialPracticeService({ specialPracticeTopic: { findUnique: async () => ({ status: 'published', _count: { sessions: 1 } }) } });
  assert.equal((await conflictService.validateAdminImport(staging.payload)).ok, false, 'Do not overwrite topics with existing student attempts.');
  const retiredGuard = new RetiredGenerationRoutesGuard();
  assert.throws(() => retiredGuard.canActivate({ switchToHttp: () => ({ getRequest: () => ({ method: 'POST', originalUrl: '/api/v1/admin/ai-questioning/questions/123/approve' }) }) }), /旧出题接入已停用/);
  // Observe the existing AI-review policy without reviving its approval route or
  // claiming that English-only editorial materials satisfy its bilingual gate.
  const forbiddenProvider = new Proxy({}, { get() { throw Error('Provider calls forbidden in this offline test.'); } });
  const reviewer = new QuestionReviewerService(new QuestionValidatorService(), forbiddenProvider);
  const policyReviews = [];
  for (const item of changed) {
    const topic = require(`../docs/csca-${item.subject}-syllabus-2025.json`).topics.find(t => t.code === item.topicCode);
    const review = await reviewer.review({ subject: item.subject, sourceType: 'ai', topicId: 1,
      questionType: 'single-choice', designedDifficulty: item.designedDifficulty, ...item.body,
      knowledgeTags: [item.topicCode], optionMetadata: [], syllabusVersion: '2025' }, {
      reviewProviderMode: 'deterministic_only', subject: item.subject, topicTitle: topic.title,
      examScope: topic.examScope, excludedScope: topic.excludedScope
    });
    assert.deepEqual(review.sources, ['deterministic']);
    assert.equal(review.provider.status, 'skipped');
    assert.equal(review.status, 'needs_review');
    assert.notEqual(review.decision, 'approve');
    assert.ok(review.issues.some(i => i.code === 'missing_bilingual_localization'));
    assert.ok(!review.issues.some(i => i.severity === 'error'));
    policyReviews.push({ key: item.key, status: review.status, decision: review.decision,
      issueCodes: review.issues.map(i => i.code), boundary: 'AI review policy observation only; not the manual draft-import approval route.' });
  }
  const renderedFields = renderPackFields(pack);
  assert.equal(renderedFields, 312);
  const report = { status: 'pass_offline_editorial_checks_only', totalCandidates: 52, editorialRewrites: 11,
    boundedNumericModels: changed.filter(i => i.verification.kind === 'bounded_editorial_recomputation').length,
    qualitativeReviews: changed.filter(i => i.verification.kind === 'content_bound_qualitative_technical_review').length,
    suggestedDifficultyStrictMatches: [20, 20], renderedFields, originalProblemCandidatesStillHeld: ['c15', 'c17'],
    sourceBindingMutationFailures: 5, numericMutationChecks: 9, independentHumanReviewCompleted: false,
    draftImportShapeValidation: { status: 'pass_fixture_only_not_real_database_validation', draftTopics: 35, draftQuestions: 52, originalValidatorReused: true, legacyApprovalStillRetired: true },
    existingAiReviewPolicy: { providerCalls: 0, formalApprovalClaimed: false, reviews: policyReviews },
    formalPublicationAllowed: false, databaseWrites: 0, providerCalls: 0 };
  const out = process.argv.find(a => a.startsWith('--out='))?.slice(6);
  if (out) { fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' }); }
  console.log(JSON.stringify(report));
}
if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
