import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { ReviewResult } from '../ai-questioning/ai-questioning.types';
import { ADAPTIVE_EXPOSURE_SOURCE } from '../csca-special-practice/csca-adaptive.types';
import { isStandardStudentChoiceQuestion } from '../csca-special-practice/student-question-eligibility';
import { MATH_ENGINE_SOURCE, hasMathEnglishContent, isReadyMathEngineQuestion, isReadyInitialDiagnosticMathQuestion, mathEngineContentHash } from '../csca-special-practice/math-engine-question.policy';
import { MATH_INITIAL_DIAGNOSTIC_POLICY } from '../csca-special-practice/math-initial-diagnostic.policy';
import { isFigureReadyForMathStock } from '../csca-special-practice/question-figure.policy';
import { evaluateQuestionCandidateWriteGate } from './question-candidate-write-gate';
import { QuestionEnginePluginRegistryService } from './question-engine-plugin-registry.service';
import { VERIFIED_MATH_PLUGIN_ID, type MathGenerationOutput, type MathDifficulty } from './verified-math143.adapter';
import { verifiedMathScopeMatches } from './verified-math-topic-binding';

const json = (value: unknown) => JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
@Injectable()
export class VerifiedQuestionPublicationService {
  constructor(private readonly prisma: PrismaService, private readonly registry: QuestionEnginePluginRegistryService) {}

  async publish(output: MathGenerationOutput, binding: {
    topicId: number; topicCode: string; difficulty: MathDifficulty; userId?: number; excludedIds?: number[];
    taskId: string; leaseOwner: string; purpose?: 'initial_diagnostic'; newOnly?: boolean;
    progress: { previousIds: readonly number[]; total: number };
  }) {
    this.registry.assertVerifiedMath(output);
    const catalog = this.registry.mathCatalog().cells;
    const r = output.result, candidate = r.candidate;
    if (!isStandardStudentChoiceQuestion(candidate) || !r.questionArtifact.identity.identityHash) throw new ServiceUnavailableException('MATH_PUBLICATION_SCHEMA_REJECTED');
    const diagnostic = binding.purpose === 'initial_diagnostic';
    const bilingual = diagnostic || binding.newOnly;
    if (bilingual && !hasMathEnglishContent(candidate, candidate.localizations)) {
      throw new ServiceUnavailableException('MATH_DIAGNOSTIC_TRANSLATION_REJECTED');
    }
    const diagnosticAdmission = { policyVersion:MATH_INITIAL_DIAGNOSTIC_POLICY, state:'ready', contentHash:mathEngineContentHash(candidate), studentCalibrated:false, topicId:binding.topicId, topicCode:binding.topicCode, difficulty:binding.difficulty };
    const diagnosticPublication = { policyVersion:MATH_INITIAL_DIAGNOSTIC_POLICY, state:'published', contentHash:mathEngineContentHash(candidate), kind:'initial_learning_diagnostic', taskId:binding.taskId, publishedAt:new Date().toISOString() };
    const assertBilingualFigure = (question: Parameters<typeof isFigureReadyForMathStock>[0]) => {
      if (bilingual && !isFigureReadyForMathStock(question)) throw new ServiceUnavailableException('MATH_DIAGNOSTIC_FIGURE_REJECTED');
    };
    return this.prisma.$transaction(async tx => {
      const leases = await tx.$queryRaw<Array<{ id: string }>>`SELECT id FROM verified_question_generation_tasks WHERE id = ${binding.taskId}
        AND state = 'running' AND lease_owner = ${binding.leaseOwner} AND lease_until > CURRENT_TIMESTAMP FOR UPDATE`;
      if (!leases.length) throw new ServiceUnavailableException('MATH_PUBLICATION_LEASE_LOST');
      // The task row is locked until commit. A retry must never see an
      // approved question without its corresponding durable checkpoint.
      const checkpoint = async <T extends { id: number }>(question: T) => {
        const questionIds = [...binding.progress.previousIds, question.id];
        const complete = questionIds.length === binding.progress.total;
        await tx.verifiedQuestionGenerationTask.update({
          where: { id: binding.taskId },
          data: complete
            ? { questionIds, state: 'published', leaseOwner: null, leaseUntil: null }
            : { questionIds, leaseUntil: new Date(Date.now() + 180000) }
        });
        return question;
      };
      const topic = await tx.cscaExamTopic.findFirst({ where: { id: binding.topicId, code: binding.topicCode, subject: 'math', status: 'published' } });
      if (!topic || !verifiedMathScopeMatches(topic.code, binding.difficulty, r.questionArtifact.cellId, output.task.scopeId, catalog)) throw new ServiceUnavailableException('MATH_PUBLICATION_TOPIC_REJECTED');
      const scopeId = output.task.scopeId, identityHash = r.questionArtifact.identity.identityHash;
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${scopeId}), hashtext(${identityHash}))`;
      // Match the cross-topic expression index. The topic-first unique
      // constraint remains in place as the final same-topic protection.
      const copies = await tx.$queryRaw<{id:number}[]>`
        SELECT id FROM csca_questions WHERE source_type='verified_math_engine'
          AND generation_metadata->>'scopeId' = ${scopeId}
          AND generation_metadata->>'mathIdentityHash' = ${identityHash}
        ORDER BY id`;
      if (copies.length && binding.newOnly) return null;
      const existing = copies.length ? await tx.cscaQuestion.findUniqueOrThrow({
        where:{id:copies[0].id}, include:{qualityMetric:{select:{needsReview:true}}}
      }) : null;
      if (existing) {
        // A stock refill must grow the pool. It cannot count an existing item
        // or promote a practice-only question on the basis of a collision.
        if (existing.qualityMetric?.needsReview) return null;
        // Alias topics must not create a second copy of the same engine instance.
        // Keep the student's chosen host ID; retry with a fresh instance instead.
        if (existing.topicId !== topic.id) return null;
        if (existing.status !== 'approved' || !isReadyMathEngineQuestion(existing) || binding.excludedIds?.includes(existing.id)) return null;
        if (binding.userId) {
          if (await tx.cscaQuestionExposure.findFirst({ where: { userId: binding.userId, questionId: { in: copies.map(copy => copy.id) }, source: `${ADAPTIVE_EXPOSURE_SOURCE}:csca_question` } })) return null;
        }
        if (diagnostic) {
          if (mathEngineContentHash(existing) !== mathEngineContentHash(candidate)) return null;
          assertBilingualFigure(existing);
          if (!isReadyInitialDiagnosticMathQuestion(existing)) return checkpoint(await tx.cscaQuestion.update({ where:{id:existing.id}, data:{
            generationMetadata:json({ ...(existing.generationMetadata as Prisma.JsonObject), initialDiagnosticAdmission:diagnosticAdmission }),
            reviewMetadata:json({ ...(existing.reviewMetadata as Prisma.JsonObject), initialDiagnosticPublication:diagnosticPublication })
          } }));
        }
        return checkpoint(existing);
      }
      if (await tx.cscaQuestion.findFirst({ where: { topicId: topic.id, prompt: candidate.prompt } })) return null;
      const generation = { generator: 'local-deterministic', intendedUse: 'subject_practice',
        automatedCandidateLeakageGate: { status: 'clear', blocked: false, scope: 'verified_engine_identity_and_exact_prompt' } };
      // The complete frozen engine review remains in sourceVerification. This host
      // review states only the registered deterministic checks, never student calibration.
      const review: ReviewResult = { status: 'passed', issues: [], dimensions: [], sources: ['deterministic'], decision: 'approve', checkedAt: new Date().toISOString() };
      const hostCandidate = { ...candidate, topicId: topic.id, sourceType: MATH_ENGINE_SOURCE,
        designedDifficulty: binding.difficulty === 'basic' ? '基础' : binding.difficulty === 'medium' ? '中等' : '较难',
        syllabusVersion: topic.syllabusVersion, optionMetadata: (candidate.optionMetadata ?? []) as [] };
      const gate = evaluateQuestionCandidateWriteGate({ candidate: { ...hostCandidate, localizations: undefined }, review,
        generationMetadata: generation, sourceSimilarity: { scope: 'exact_prompt_and_verified_identity', legacySemanticSimilarity: 'not_backfilled' },
        verifiedMathEvidence: { pluginId: VERIFIED_MATH_PLUGIN_ID, version: '1.43.0', contentBound: true,
          beforeStorePassed: r.admission.status === 'eligible_before_history', oraclePassed: r.gate.checks.oracle === true, teachingPassed: r.gate.checks.quality === true } });
      if (gate.decision !== 'allow_candidate_write') throw new ServiceUnavailableException('MATH_CANDIDATE_WRITE_GATE_REJECTED');
      const created = await tx.cscaQuestion.create({ data: {
        subject: 'math', topicId: topic.id, sourceType: MATH_ENGINE_SOURCE, status: 'pending_review',
        designedDifficulty: hostCandidate.designedDifficulty, questionType: candidate.questionType, prompt: candidate.prompt, options: json(candidate.options),
        correctAnswer: candidate.correctAnswer, explanation: candidate.explanation, knowledgeTags: json(candidate.knowledgeTags),
        optionMetadata: json(candidate.optionMetadata ?? []), syllabusVersion: topic.syllabusVersion,
        generationMetadata: json({ ...generation, sourceKind: 'verified_math_engine_1_43', pluginId: VERIFIED_MATH_PLUGIN_ID, engineVersion: '1.43.0',
          generationTaskId: binding.taskId, cellId: output.task.cellId, scopeId, seed: output.task.seed, mathIdentityHash: identityHash,
          nativeTopicId: candidate.topicId, hostTopicCode: topic.code, localizations: candidate.localizations, questionPlan: r.plan,
          questionArtifact: r.questionArtifact, generationSource: r.generationSource, sourceCandidate: candidate,
          sourceVerification: { gate: r.gate, admission: r.admission, pedagogy: r.pedagogy }, sourceContentHash: r.contentHash,
          sourceFingerprint: r.fingerprint, candidateWriteGate: gate,
          ...(diagnostic ? {initialDiagnosticAdmission:diagnosticAdmission} : {}),
          practiceAdmission: { version: 'verified-math-practice-v1', state: 'ready', scope: 'ordinary_practice_only',
            contentHash: mathEngineContentHash(candidate), historyDecision: 'verified_engine_identity_and_exact_prompt', studentCalibrated: false } }),
        reviewMetadata: json({ mathEngine: { sourceAdmission: r.admission, checks: r.gate.checks, qualification: 'machine_verified_ordinary_practice',
          independentMeasurementAllowed: false, providerCalls: 0, costUsd: 0 }, candidateWriteGate: gate, review })
      } });
      const reviewMetadata = json({
        mathEngine: { sourceAdmission: r.admission, checks: r.gate.checks, qualification: 'machine_verified_ordinary_practice', independentMeasurementAllowed: false, providerCalls: 0, costUsd: 0 },
        ...(diagnostic ? {initialDiagnosticPublication:diagnosticPublication} : {}),
        candidateWriteGate: gate, review, publication: { policyVersion: 'verified-math-publication-v1', state: 'published', scope: 'ordinary_practice_only',
          pluginId: VERIFIED_MATH_PLUGIN_ID, taskId: binding.taskId, publishedAt: new Date().toISOString() }
      });
      // Check the exact proposed publication in memory. Presenting the pending
      // row skips the native renderer because it has no publication binding.
      const proposed = { ...created, reviewMetadata };
      assertBilingualFigure(proposed);
      return checkpoint(await tx.cscaQuestion.update({ where: { id: created.id }, data: { status: 'approved', reviewMetadata } }));
    }, { maxWait: 10000, timeout: 30000 });
  }
}
