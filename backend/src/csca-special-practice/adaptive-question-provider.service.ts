import { isFigureReadyForMathStock, isFigureReadyForPractice, questionFigure } from './question-figure.policy';
import { Injectable } from '@nestjs/common';
import {
  subjectPracticeCurrentPolicyBlockReasons
} from '../ai-questioning/subject-practice-task-family-policy';
import { isStudentConsumableAiVersionStatus } from '../ai-questioning/question-version-governance';
import type { Prisma } from '@prisma/client';
import {
  compatibleScienceTopics, legacyScienceItem, legacyStem, practiceChildren, scienceCounterpart,
  taggedPracticeChild, verificationMatchesTarget, verificationSourceCodes
} from './student-topic-binding';
import { PrismaService } from '../prisma/prisma.service';
import { ADAPTIVE_EXPOSURE_SOURCE, AdaptivePlannedQuestion, AdaptivePlannedTopic, IndependentVerificationQuestion } from './csca-adaptive.types';
import { isIndependentVerificationQuestion, isOrdinaryPracticeOnlyQuestion, isReservedForVerification, isStandardStudentChoiceQuestion } from './student-question-eligibility';
import { MATH_ENGINE_SOURCE, hasMathEnglishContent, isReadyMathEngineQuestion, isReadyInitialDiagnosticMathQuestion, mathEngineIdentityKey } from './math-engine-question.policy';
import { diagnosticDifficultyBand } from './math-initial-diagnostic.policy';
import { verifiedMathBinding } from '../question-engine-plugin/verified-math-topic-binding';

type CandidateQuestion = {
  stem?: string;
  paired?: boolean;
  mathIdentity?: string;
  id: number;
  source: 'special_practice' | 'csca_question';
  difficulty: string;
  exposurePenalty: number;
  profilePriority: number;
  topicId: number;
  topicCode: string;
  topicTitle: string;
};

// When an old module has off-topic rows, swap difficulty slots, never the
// actual question's topic. Keep all distinct hosts and the exact band mix.
function repairScienceDiagnostic(slots: AdaptivePlannedTopic[], pools: Map<number, CandidateQuestion[]>) {
  const band = diagnosticDifficultyBand;
  const hosts = [...new Map(slots.map(t => [t.topicId, t])).values()];
  const remaining = new Set(slots.map((_, i) => i));
  const ids = new Set<number>(), stems = new Set<string>();
  const result: AdaptivePlannedQuestion[] = [];
  const ordered = [...slots].sort((a,b) => (pools.get(a.topicId)?.length ?? 0) - (pools.get(b.topicId)?.length ?? 0));
  const unique = new Map(ordered.map(t => [t.topicId,t]));
  const first = [...unique.values()];
  const repeats = ordered.filter((t,i) => ordered.findIndex(s=>s.topicId===t.topicId) !== i);
  const consumed = new Set<number>();
  let budget = 1000;
  function place(index: number, flexible: boolean): boolean {
    if (!remaining.size) return true;
    if (--budget < 0) return false;
    const mandatory = index < first.length;
    const preferred = mandatory ? first[index] : repeats[index-first.length];
    const choices = mandatory || !flexible ? [preferred] : [preferred,...hosts.filter(t=>t.topicId!==preferred.topicId)];
    for (const host of choices) {
      if (!mandatory && consumed.has(host.topicId)) continue;
      for (const q of pools.get(host.topicId) ?? []) {
        if (ids.has(q.id) || (q.stem && stems.has(q.stem))) continue;
        const available = [...remaining].filter(i=>band(slots[i].targetDifficulty)===band(q.difficulty));
        if (!available.length) continue;
        const i = available.find(i=>slots[i].topicId===host.topicId) ?? available[0];
        remaining.delete(i);
        ids.add(q.id);
        if (q.stem) stems.add(q.stem);
        if (!mandatory) consumed.add(host.topicId);
        result[i] = { ...host, targetDifficulty:slots[i].targetDifficulty,
          questionId:q.id, questionSource:q.source, questionDifficulty:q.difficulty };
        if (place(index+1,flexible)) return true;
        if (!mandatory) consumed.delete(host.topicId);
        remaining.add(i);
        ids.delete(q.id);
        if (q.stem) stems.delete(q.stem);
        if (budget < 0) return false;
      }
    }
    return false;
  }
  if (place(0,false)) return result;
  budget = 1000;
  return place(0,true) ? result : [];
}

function recordFrom(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function cleanStringArray(value: unknown) {
  return Array.isArray(value) ? value.map((item) => String(item).trim()).filter(Boolean) : [];
}

export function trustedQuestionTransferSignature(question: {
  questionType?: string | null;
  knowledgeTags?: unknown;
  generationMetadata?: unknown;
  reviewMetadata?: unknown;
  blueprint?: { skill?: string | null } | null;
}) {
  const generation = recordFrom(question.generationMetadata);
  const questionPlan = recordFrom(generation.questionPlan);
  const review = recordFrom(question.reviewMetadata);
  const reviewPlan = recordFrom(review.questionPlan);
  const taskFamily = String(questionPlan.taskFamily ?? generation.taskFamily ?? reviewPlan.taskFamily ?? '').trim();
  if (taskFamily) return `task_family:${taskFamily}`;
  const blueprintSkill = String(question.blueprint?.skill ?? '').trim();
  if (blueprintSkill) return `blueprint_skill:${blueprintSkill}`;
  const tags = [...new Set(cleanStringArray(question.knowledgeTags))].sort();
  if (tags.length) return `taxonomy:${String(question.questionType ?? 'unknown')}|${tags.join('+')}`;
  return null;
}

function exposurePenaltyFromGovernance(reviewMetadata: unknown) {
  const qualityGovernance = recordFrom(recordFrom(reviewMetadata).qualityGovernance);
  return qualityGovernance.disposition === 'reduce_exposure' ? 1000 : 0;
}

function profilePriorityFromGenerationMetadata(value: unknown) {
  const metadata = recordFrom(value);
  const sourceKind = String(metadata.sourceKind ?? metadata.generationSource ?? '');
  return sourceKind === 'syllabus_and_past_paper_profile' ? -50 : 0;
}

function isOnlineMockExamApproval(value: unknown) {
  const review = recordFrom(value);
  const approval = recordFrom(review.mockExamApproval);
  return ['approved_for_mock_exam_assembly', 'assembled_in_mock_exam_draft'].includes(String(approval.status ?? ''));
}

function isOnlineMockExamQuestion(generationMetadata: unknown, reviewMetadata?: unknown) {
  const metadata = recordFrom(generationMetadata);
  const scope = recordFrom(metadata.scope);
  const mockExamSlot = recordFrom(metadata.mockExamSlot);
  const generationMode = String(metadata.generationMode ?? '');
  return (
    scope.targetUseCase === 'online_mock_exam' ||
    metadata.targetUseCase === 'online_mock_exam' ||
    generationMode === 'online_mock_exam_candidate' ||
    generationMode.startsWith('online_mock_candidate_') ||
    Boolean(mockExamSlot.slotId || mockExamSlot.blueprintId || mockExamSlot.sourcePaperId) ||
    isOnlineMockExamApproval(reviewMetadata)
  );
}

function isPublishedSubjectPracticeAiQuestion(reviewMetadata: unknown) {
  const review = recordFrom(reviewMetadata);
  const approval = recordFrom(review.subjectPracticeAutoApproval);
  return approval.status === 'published_to_subject_practice'
    && approval.targetUseCase === 'subject_practice'
    && approval.targetQuestionBank === 'special_practice_questions';
}

function isFallbackOrSmokeQuestion(generationMetadata: unknown) {
  const metadata = recordFrom(generationMetadata);
  const sourceKind = String(metadata.sourceKind ?? '').toLowerCase();
  const generationSource = String(metadata.generationSource ?? '').toLowerCase();
  const generationMode = String(metadata.generationMode ?? '').toLowerCase();
  return (
    metadata.fallbackUsed === true ||
    metadata.generator === 'rule-fallback' ||
    metadata.status === 'generator_disabled' ||
    sourceKind.includes('smoke') ||
    generationSource.includes('smoke') ||
    generationMode.includes('smoke')
  );
}

function isUsableQuestionVersion(generationMetadata: unknown) {
  const metadata = recordFrom(generationMetadata);
  const governance = recordFrom(metadata.versionGovernance);
  const status = String(governance.status ?? '');
  return isStudentConsumableAiVersionStatus(status);
}

function isFormalSubjectPracticeAiRow(row: {
  subject: string;
  status: string;
  topicId: number;
  syllabusVersion: string;
  designedDifficulty: string;
  prompt: string;
  options: unknown;
  explanation: string;
  generationMetadata: unknown;
  reviewMetadata: unknown;
}, topicId: number, syllabusVersion: string) {
  return (
    row.status === 'approved' &&
    row.topicId === topicId &&
    row.syllabusVersion === syllabusVersion &&
    isPublishedSubjectPracticeAiQuestion(row.reviewMetadata) &&
    !isOnlineMockExamQuestion(row.generationMetadata, row.reviewMetadata) &&
    !isFallbackOrSmokeQuestion(row.generationMetadata) &&
    isUsableQuestionVersion(row.generationMetadata) &&
    subjectPracticeCurrentPolicyBlockReasons(row).length === 0
  );
}

export function eligibleVerificationRow(item: Parameters<typeof isIndependentVerificationQuestion>[0] & {
  prompt?: string; version?: number; sourceQuestionId?: number | null; syllabusVersion?: string;
  topic?: { syllabusVersion?: string }; qualityMetric?: { needsReview: boolean } | null;
}) {
  return !item.qualityMetric?.needsReview && item.sourceQuestionId == null
    && item.syllabusVersion === item.topic?.syllabusVersion
    && !isOnlineMockExamQuestion(item.generationMetadata, item.reviewMetadata)
    && !isFallbackOrSmokeQuestion(item.generationMetadata)
    && isIndependentVerificationQuestion(item) && isFigureReadyForPractice(item);
}

@Injectable()
export class AdaptiveQuestionProviderService {
  constructor(private readonly prisma: PrismaService) {}

  async pickIndependentVerificationQuestions(
    userId: number,
    topicId: number,
    limit: number,
    excludedRefs: string[] = [],
    constraints: { requireDifferentTransferSignature?: boolean; excludedTransferSignatures?: string[]; reviewedFacet?: string; requireEnglish?: boolean } = {}
  ): Promise<IndependentVerificationQuestion[]> {
    const target = await this.prisma.cscaExamTopic.findFirst({
      where: { id: topicId, status: 'published' },
      select: { id: true, code: true, title: true, subject: true, syllabusVersion: true }
    });
    if (!target) return [];
    const candidates = await this.prisma.cscaQuestion.findMany({
      where: {
        subject: target.subject, status: 'approved', sourceType: { notIn: ['ai', MATH_ENGINE_SOURCE, 'math_reading_pilot'] }, sourceQuestionId: null,
        topic: { status: 'published', subject: target.subject, OR: [{ id: topicId }, { code: { in: verificationSourceCodes(target, constraints.reviewedFacet) } }] }
      },
      select: {
        subject: true,
        id: true, version: true, prompt: true, explanation: true, designedDifficulty: true, empiricalDifficulty: true, syllabusVersion: true,
        difficultyConfidence: true, qualityMetric: { select: { needsReview: true } },
        sourceType: true, questionType: true, options: true, correctAnswer: true,
        knowledgeTags: true, generationMetadata: true, reviewMetadata: true,
        blueprint: { select: { skill: true } },
        topic: { select: { id: true, code: true, title: true, subject: true, syllabusVersion: true } }
      },
      // Filter holds and prior exposures before limiting. A topic can have many generated rows.
      orderBy: [{ version: 'desc' }, { id: 'asc' }]
    });
    const excludedSignatures = new Set(constraints.excludedTransferSignatures ?? []);
    const allowed = candidates.filter((item) => {
      if (!verificationMatchesTarget(target, item, constraints.reviewedFacet)) return false;
      if (!eligibleVerificationRow(item) || excludedRefs.includes(`csca_question:${item.id}:v${item.version}`)) return false;
      if (constraints.requireEnglish) {
        const loc = recordFrom(item.generationMetadata).localizations;
        const answer = recordFrom(recordFrom(loc).en).correctAnswer;
        if (!hasMathEnglishContent(item, loc) || (answer && answer !== item.correctAnswer)) return false;
      }
      const signature = trustedQuestionTransferSignature(item);
      return !constraints.requireDifferentTransferSignature || Boolean(signature && !excludedSignatures.has(signature));
    }).sort((a, b) => Number(isReservedForVerification(b)) - Number(isReservedForVerification(a)));
    if (!allowed.length) return [];
    const ids = allowed.map((item) => item.id);
    const questionIds = ids.map((id) => `csca_question:${id}`);
    const [adaptiveExposures, measurementExposures, evidenceRows] = await Promise.all([
      this.prisma.cscaQuestionExposure.findMany({ where: { userId, questionId: { in: ids }, source: { not: `${ADAPTIVE_EXPOSURE_SOURCE}:special_practice` } }, select: { questionId: true } }),
      this.prisma.assessmentItemExposure.findMany({ where: { userId, itemType: 'csca_question', itemId: { in: ids.map(String) } }, select: { itemId: true } }),
      this.prisma.learningEvidenceEvent.findMany({ where: { userId, questionId: { in: questionIds } }, select: { questionId: true } })
    ]);
    const exposed = new Set<string>([
      ...adaptiveExposures.map((item) => String(item.questionId)),
      ...measurementExposures.map((item) => item.itemId),
      ...evidenceRows.map((item) => item.questionId.replace(/^csca_question:/, ''))
    ]);
    return allowed
      .filter((item) => !exposed.has(String(item.id)))
      .slice(0, limit)
      .map((item) => ({
        questionId: item.id, questionSource: 'csca_question' as const, questionVersion: item.version,
        topicId, topicCode: target.code, topicTitle: target.title,
        transferSignature: trustedQuestionTransferSignature(item),
        questionDifficulty: item.empiricalDifficulty && (item.difficultyConfidence ?? 0) >= .35
          ? item.empiricalDifficulty : item.designedDifficulty
      }));
  }

  async pickQuestions(userId: number | null, plannedTopics: AdaptivePlannedTopic[], limit: number, difficulty?: 'basic' | 'medium' | 'hard', options: {
    requireEnglish?: boolean;
    unseenOnly?: boolean; excludeGenerated?: boolean; initialMathDiagnostic?: boolean; initialDiagnostic?: boolean;
    // A read-only inventory survey uses exactly the student eligibility rules.
    inventory?: 'practice' | 'diagnostic';
    inventoryScope?: 'math-solid-vector' | 'math-complex';
    fullScan?: boolean;
  } = {}, db: Prisma.TransactionClient = this.prisma): Promise<AdaptivePlannedQuestion[]> {
    if (userId === null && !options.inventory) throw Error('math_inventory_scope_required');
    const matchesDifficulty = (value: string) => !difficulty || (/难|提高|挑战|hard/.test(value) ? 'hard' : /中|medium/.test(value) ? 'medium' : 'basic') === difficulty;
    const topicIds = [...new Set(plannedTopics.map((topic) => topic.topicId))];
    // A legacy student-facing topic can draw from canonical stock. Keep the
    // requested topic for mastery and do not widen the external/OER pool.
    const aliases = new Map<string,AdaptivePlannedTopic[]>();
    if(options.unseenOnly && !options.inventory && !options.initialMathDiagnostic){
      for(const topic of plannedTopics){
        for(const code of verifiedMathBinding(topic.code).codes){
          if(code===topic.code)continue;
          const targets=aliases.get(code)??[];
          if(!targets.some(t=>t.topicId===topic.topicId))targets.push(topic);
          aliases.set(code,targets);
        }
      }
    }
    const canonical=aliases.size ? await db.cscaExamTopic.findMany({
      where:{code:{in:[...aliases.keys()]},subject:'math',status:'published'},select:{id:true,code:true}
    }) : [];
    const mathTopics=[...new Set([...topicIds,...canonical.map(t=>t.id)])];
    // A verified item carries its full frozen artifact. Narrow the working
    // set using cheap columns first. Keep all eligibility and alias checks on
    // the fetched rows, including the transactional re-read.
    const narrow = options.inventory || options.unseenOnly;
    // Match the partial index with literal predicates, also on prepared query
    // plans. These IDs are hints only. Re-read and verify the full publication below.
    const candidates = options.initialMathDiagnostic ? await db.$queryRaw<{
      id: number; topicId: number; designedDifficulty: string; empiricalDifficulty: null; difficultyConfidence: null;
    }[]>`
      SELECT id, topic_id AS "topicId", designed_difficulty AS "designedDifficulty",
             NULL::text AS "empiricalDifficulty", NULL::float AS "difficultyConfidence"
      FROM csca_questions
      WHERE source_type = 'verified_math_engine' AND source_question_id IS NULL AND status = 'approved'
        AND review_metadata #>> '{initialDiagnosticPublication,state}' = 'published'
        AND topic_id = ANY(${mathTopics}::int[])
      ORDER BY id
    ` : narrow ? await db.cscaQuestion.findMany({
      where: { topicId: { in: mathTopics }, status: 'approved', sourceType: MATH_ENGINE_SOURCE, sourceQuestionId: null },
      select: { id: true, topicId:true, designedDifficulty: true, empiricalDifficulty: true, difficultyConfidence: true },
      orderBy:{id:'asc'}
    }) : [];
    const known = narrow && userId !== null && options.unseenOnly && candidates.length
      ? await db.cscaQuestionExposure.findMany({
          where: { userId, source: ADAPTIVE_EXPOSURE_SOURCE + ':csca_question', questionId: { in: candidates.map(q => q.id) } },
          select: { questionId: true }
        }) : [];
    const exposed = new Set(known.map(row => row.questionId));
    const eligible = candidates.filter(row => !exposed.has(row.id) && matchesDifficulty(
      !options.initialDiagnostic && !options.initialMathDiagnostic && row.empiricalDifficulty && (row.difficultyConfidence ?? 0) >= 0.35
        ? row.empiricalDifficulty : row.designedDifficulty
    ));
    let candidateIds = eligible.map(row=>row.id);
    // Deterministic per learner (including the locked diagnostic re-read).
    // If any mandatory slots are missed, retry with every eligible ID.
    if(userId!==null && narrow && !options.inventory && !options.fullScan && !aliases.size){
      const ids=new Set(plannedTopics.flatMap(t=>t.preferredQuestionIds??[]));
      for(const topicId of topicIds){
        const slots=plannedTopics.filter(t=>t.topicId===topicId);
        const bands=options.initialMathDiagnostic?[...new Set(slots.map(t=>diagnosticDifficultyBand(t.targetDifficulty)))]:[undefined];
        for(const band of bands){
          const rows=eligible.filter(q=>q.topicId===topicId&&(!band||diagnosticDifficultyBand(q.designedDifficulty)===band));
          const size=options.initialMathDiagnostic ? slots.filter(t=>diagnosticDifficultyBand(t.targetDifficulty)===band).length : limit;
          // Spread different learners across the ten prebuilt diagnostic
          // sets. Every slot takes the same copy number within its band.
          const step = options.initialMathDiagnostic ? size : 1;
          const offset=((userId*37+topicId*13)*step)%Math.max(1,rows.length);
          const take = options.initialMathDiagnostic ? size : size + 2;
          for(let i=0;i<Math.min(take,rows.length);i++)ids.add(rows[(offset+i)%rows.length].id);
        }
      }
      candidateIds=candidateIds.filter(id=>ids.has(id));
    }
    const directQuestions = await db.cscaQuestion.findMany({
      where: {
        topicId: { in: mathTopics },
        status: 'approved',
        sourceType: options.initialMathDiagnostic || options.inventory ? MATH_ENGINE_SOURCE : { not: 'ai' },
        ...(options.initialMathDiagnostic || options.inventory ? {id:{in:candidateIds}} :
          narrow ? { OR: [{ topicId:{in:topicIds}, sourceType: { not: MATH_ENGINE_SOURCE } }, { sourceType:MATH_ENGINE_SOURCE,id: { in: candidateIds } }] } : {}),
        sourceQuestionId: null,
        topic: { status: 'published' }
      },
      select: {
        id: true,
        version: true,
        sourceType: true,
        topicId: true,
        questionType: true,
        options: true,
        correctAnswer: true,
        prompt: true,
        explanation: true,
        designedDifficulty: true,
        empiricalDifficulty: true,
        difficultyConfidence: true,
        qualityMetric: { select: { needsReview: true } },
        generationMetadata: true,
        reviewMetadata: true,
        syllabusVersion: true,
        topic: { select: { code: true, title: true, subject: true, syllabusVersion: true } }
      }
    });
    // A small sample must not promote a reduced-exposure row over unpenalized stock.
    if (!options.fullScan && candidateIds.length < eligible.length &&
        directQuestions.some(q => q.sourceType === MATH_ENGINE_SOURCE && exposurePenaltyFromGovernance(q.reviewMetadata))) {
      return this.pickQuestions(userId, plannedTopics, limit, difficulty, { ...options, fullScan: true }, db);
    }
    // Only admit mapped, bilingual special-practice rows. Direct questions
    // (including OER) retain their original scope and approval requirements.
    const sourceHosts = new Map<number, { id: number; code: string; child: boolean }[]>();
    const peers = options.initialMathDiagnostic || options.inventory ? []
      : plannedTopics.flatMap(t => {
        const peer = scienceCounterpart(t.code);
        return peer ? [peer] : options.initialDiagnostic ? [] : practiceChildren(t.code);
      });
    if (peers.length) {
      const topics = await db.cscaExamTopic.findMany({
        where: { status: 'published', OR: [{ id: { in: topicIds } }, { code: { in: peers } }] },
        select: { id: true, code: true, subject: true, syllabusVersion: true }
      });
      for (const source of topics) {
        const hosts = topics.filter(t => topicIds.includes(t.id) && t.subject === source.subject
          && (compatibleScienceTopics(t, source) || (!options.initialDiagnostic && practiceChildren(t.code).includes(source.code))));
        if (hosts.length) sourceHosts.set(source.id, hosts.map(t => ({
          id: t.id, code: t.code, child: !compatibleScienceTopics(t, source)
        })));
      }
    }
    const mappings = options.initialMathDiagnostic || options.inventory ? [] : await db.cscaTopicMapping.findMany({
      where: { sourceType: 'special_practice_question', topicId: { in: [...topicIds, ...sourceHosts.keys()] }, topic: { status: 'published' } },
      include: { topic: true }
    });
    const questionIds = Array.from(new Set(mappings.map((mapping) => mapping.sourceId)));
    const aiBackedQuestions = !questionIds.length ? [] : await db.cscaQuestion.findMany({
      where: { sourceType: 'ai', sourceQuestionId: { in: questionIds } },
      select: {
        sourceQuestionId: true,
        subject: true,
        status: true,
        syllabusVersion: true,
        topicId: true,
        designedDifficulty: true,
        prompt: true,
        options: true,
        explanation: true,
        generationMetadata: true,
        reviewMetadata: true
      }
    });
    const aiRowsBySourceQuestionId = new Map<number, typeof aiBackedQuestions>();
    for (const row of aiBackedQuestions) {
      if (!row.sourceQuestionId) continue;
      const rows = aiRowsBySourceQuestionId.get(row.sourceQuestionId) ?? [];
      rows.push(row);
      aiRowsBySourceQuestionId.set(row.sourceQuestionId, rows);
    }
    const questions = !questionIds.length ? [] : await db.specialPracticeQuestion.findMany({
      where: { id: { in: questionIds }, status: 'published' },
      select: { id: true, difficulty: true, version: true, questionType: true, knowledgeTags: true, prompt: true, options: true, correctAnswer: true, explanation: true, localizations: true,
        topic: { select: { status: true, subject: true } } }
    });
    const figureHolds = options.inventory ? [] : directQuestions.filter(question => !isFigureReadyForPractice(question));
    if (userId !== null && !options.inventory && db === this.prisma && figureHolds.length) await db.cscaAdaptiveInventoryEvent.createMany({ data: figureHolds.map(question => ({
      userId, subject: question.topic.subject, topicId: question.topicId, questionId: question.id,
      eventType: 'required_figure_unavailable', questionType: question.questionType,
      metadata: { questionSource: 'csca_question', questionVersion: question.version, reason: questionFigure(question).reason ?? 'figure_unverified' }
    })) });
    const seenMathIdentities = new Set<string>();
    if (userId !== null && options.unseenOnly && directQuestions.some(question => question.sourceType === MATH_ENGINE_SOURCE)) {
      // Keep cross-topic alias protection, without transferring the entire frozen
      // artifact of every previous attempt for each inventory check.
      // Extract JSON only after joining the student's actual exposures.
      // jsonb_typeof predicates on the question table cause the planner to
      // decompress the full bank before checking the exposure index.
      // 0100 enforces uniqueness of (topic, scope, identity). For a single
      // topic the exposure ID check below covers all same-topic matches.
      // Only other topics can contain aliases of the selected identities.
      const singleTopic = mathTopics.length === 1 ? mathTopics[0] : null;
      const seen = await db.$queryRaw<{ scopeId: unknown; mathIdentityHash: unknown }[]>`
        WITH exposed AS MATERIALIZED (
          SELECT q.generation_metadata AS metadata
          FROM csca_question_exposures e JOIN csca_questions q ON q.id = e.question_id
          WHERE e.user_id = ${userId} AND e.source = ${ADAPTIVE_EXPOSURE_SOURCE + ':csca_question'}
            AND q.source_type = ${MATH_ENGINE_SOURCE}
            AND q.topic_id IS DISTINCT FROM ${singleTopic}::int
        )
        SELECT metadata->'scopeId' AS "scopeId", metadata->'mathIdentityHash' AS "mathIdentityHash" FROM exposed`;
      for (const row of seen) {
        const key = mathEngineIdentityKey({ generationMetadata: row });
        if (key) seenMathIdentities.add(key);
      }
    }
    const scopePrefix = options.inventory && options.inventoryScope ? verifiedMathBinding(options.inventoryScope).prefix : null;
    const directCurrentQuestions: typeof directQuestions = [];
    let sliceStart = Date.now();
    for (const question of directQuestions) {
      if (options.inventory && Date.now() - sliceStart >= 20) {
        await new Promise<void>(resolve => setImmediate(resolve));
        sliceStart = Date.now();
      }
      if (
      (!scopePrefix || String(recordFrom(question.generationMetadata).scopeId ?? '').split(':').slice(1).join(':').startsWith(scopePrefix)) &&
      question.syllabusVersion === question.topic.syllabusVersion &&
      !isReservedForVerification(question) &&
      (!options.initialDiagnostic || !isOrdinaryPracticeOnlyQuestion(question)) &&
      (options.inventory || isFigureReadyForPractice(question)) &&
      (question.sourceType !== MATH_ENGINE_SOURCE || (!question.qualityMetric?.needsReview &&
        (options.initialMathDiagnostic || isReadyMathEngineQuestion(question)))) &&
      (!options.inventory || (Boolean(mathEngineIdentityKey(question)) && isStandardStudentChoiceQuestion(question) &&
        hasMathEnglishContent(question, recordFrom(question.generationMetadata).localizations) &&
        isFigureReadyForMathStock(question))) &&
      // Reserve the diagnostic allowance when sizing the ordinary buffer.
      (options.initialMathDiagnostic || !(options.inventory==='practice'||options.unseenOnly) || !isReadyInitialDiagnosticMathQuestion(question)) &&
      (!options.initialMathDiagnostic || (question.sourceType === MATH_ENGINE_SOURCE && isReadyInitialDiagnosticMathQuestion(question) && Boolean(mathEngineIdentityKey(question)) && isStandardStudentChoiceQuestion(question))) &&
      (question.sourceType !== MATH_ENGINE_SOURCE || !seenMathIdentities.has(mathEngineIdentityKey(question) ?? '')) &&
      (!options.excludeGenerated || ![MATH_ENGINE_SOURCE, 'math_reading_pilot'].includes(question.sourceType)) &&
      !isOnlineMockExamQuestion(question.generationMetadata, question.reviewMetadata) &&
      (question.sourceType !== 'external_oer' || isStandardStudentChoiceQuestion(question))
      ) directCurrentQuestions.push(question);
    }
    const exposureIds = Array.from(new Set([...questionIds, ...directCurrentQuestions.map((question) => question.id)]));
    const exposureRows = userId !== null && exposureIds.length ? await db.cscaQuestionExposure.findMany({
      where: {
        userId,
        questionId: { in: exposureIds },
        source: { in: [`${ADAPTIVE_EXPOSURE_SOURCE}:special_practice`, `${ADAPTIVE_EXPOSURE_SOURCE}:csca_question`, ADAPTIVE_EXPOSURE_SOURCE] }
      }
    }) : [];
    const exposureMap = new Map(exposureRows.map((row) => [`${row.source ?? ADAPTIVE_EXPOSURE_SOURCE}:${row.questionId}`, row]));
    const questionMap = new Map(questions.map((question) => [question.id, question]));
    const seenLegacyStems = new Set<string>();
    // Module seeds repeat under different IDs and headings (e.g. optics vs.
    // geometric optics). Include previous exposures outside this topic's pool.
    if (userId !== null && !options.initialDiagnostic && questions.some(q =>
        q.topic?.subject !== 'math' && legacyStem(q.prompt))) {
      const seen = await db.$queryRaw<{prompt: string}[]>`
        SELECT q.prompt FROM special_practice_questions q
        JOIN csca_question_exposures e ON e.question_id = q.id
        WHERE e.user_id = ${userId} AND e.source IN (${ADAPTIVE_EXPOSURE_SOURCE}, ${ADAPTIVE_EXPOSURE_SOURCE + ':special_practice'})
          AND q.prompt LIKE '【%】第%'`;
      for (const q of seen) {
        const stem = legacyStem(q.prompt);
        if (stem) seenLegacyStems.add(stem);
      }
    }
    const candidatesByTopic = new Map<number, CandidateQuestion[]>();
    // Both language paths should use the same fresh, bilingual science stock
    // before falling back to monolingual rows. Keep diagnostic ordering intact.
    const ordinaryScience = !options.initialDiagnostic && !options.initialMathDiagnostic && !options.inventory
      && plannedTopics.length > 0 && plannedTopics.every(t => /^(P-|C-|physics-|chemistry-)/.test(t.code));
    const pairedScience = (q: {prompt: string; explanation: string | null; correctAnswer: string | null; options: unknown; questionType: string}, loc: unknown) => {
      const zh = recordFrom(recordFrom(loc).zh);
      const en = recordFrom(recordFrom(loc).en);
      return !!q.prompt.trim() && !!q.explanation?.trim() && /[\u3400-\u9fff]/.test(q.prompt + q.explanation)
        && isStandardStudentChoiceQuestion(q) && hasMathEnglishContent(q, loc)
        && (!zh.correctAnswer || zh.correctAnswer === q.correctAnswer)
        && (!en.correctAnswer || en.correctAnswer === q.correctAnswer);
    };
    const freshFirst = (a: number, b: number) => ordinaryScience ? Number(a > 0) - Number(b > 0) : 0;

    for (const question of directCurrentQuestions) {
      const targets=topicIds.includes(question.topicId)?[question.topicId]:[];
      if(question.sourceType===MATH_ENGINE_SOURCE) {
        for(const alias of aliases.get(question.topic.code)??[]){
          const prefix=verifiedMathBinding(alias.code).prefix;
          const scope=String(recordFrom(question.generationMetadata).scopeId??'').split(':').slice(1).join(':');
          if(!prefix||scope.startsWith(prefix))targets.push(alias.topicId);
        }
      }
      for(const id of targets){
        const items = candidatesByTopic.get(id) ?? [];
        items.push({
        id: question.id,
        source: 'csca_question',
        paired: ordinaryScience
          ? !question.qualityMetric?.needsReview && !isFallbackOrSmokeQuestion(question.generationMetadata)
            && question.sourceType !== 'math_reading_pilot' && pairedScience(question, recordFrom(question.generationMetadata).localizations)
          : options.requireEnglish && hasMathEnglishContent(question, recordFrom(question.generationMetadata).localizations),
        difficulty: !options.initialMathDiagnostic && !options.initialDiagnostic && question.empiricalDifficulty && (question.difficultyConfidence ?? 0) >= 0.35 ? question.empiricalDifficulty : question.designedDifficulty,
        mathIdentity: mathEngineIdentityKey(question) ?? undefined,
        exposurePenalty: exposurePenaltyFromGovernance(question.reviewMetadata),
        profilePriority: profilePriorityFromGenerationMetadata(question.generationMetadata),
        topicId: id,
        topicCode: question.topic.code,
        topicTitle: question.topic.title
      });
        candidatesByTopic.set(id,items);
      }
    }

    for (const mapping of mappings) {
      if (options.initialMathDiagnostic) continue;
      const question = questionMap.get(mapping.sourceId);
      if (!question) continue;
      if (isReservedForVerification(question)) continue;
      if (options.initialDiagnostic && isOrdinaryPracticeOnlyQuestion(question)) continue;
      const legacyItem = legacyScienceItem(mapping.topic.code, question.prompt, question.knowledgeTags);
      if (legacyItem && (!legacyItem.matches || (!options.initialDiagnostic && seenLegacyStems.has(legacyItem.stem)))) continue;
      const aiRows = aiRowsBySourceQuestionId.get(mapping.sourceId) ?? [];
      const subjectPracticeAiRows = aiRows.filter((row) => !isReservedForVerification(row) && !isOnlineMockExamQuestion(row.generationMetadata, row.reviewMetadata) && !isFallbackOrSmokeQuestion(row.generationMetadata) && isUsableQuestionVersion(row.generationMetadata));
      if (aiRows.length && !subjectPracticeAiRows.some((row) => isFormalSubjectPracticeAiRow(row, mapping.topicId, mapping.topic.syllabusVersion))) {
        continue;
      }
      const activeAiRow = subjectPracticeAiRows.find((row) => isFormalSubjectPracticeAiRow(row, mapping.topicId, mapping.topic.syllabusVersion));
      const figureCandidate = { ...question, sourceType: activeAiRow ? 'ai' : 'special_practice', sourceQuestionId: activeAiRow?.sourceQuestionId ?? null, generationMetadata: activeAiRow?.generationMetadata };
      if (!isFigureReadyForPractice(figureCandidate)) {
        if (userId !== null) await db.cscaAdaptiveInventoryEvent.create({ data: { userId, subject: mapping.topic.subject, topicId: mapping.topicId, questionId: question.id,
          eventType: 'required_figure_unavailable', metadata: { questionSource: 'special_practice', questionVersion: question.version, reason: questionFigure(figureCandidate).reason ?? 'figure_unverified' } } });
        continue;
      }
      const en = recordFrom(recordFrom(question.localizations).en);
      const zh = recordFrom(recordFrom(question.localizations).zh);
      const paired = (peers.length > 0 || options.requireEnglish) && isStandardStudentChoiceQuestion(question)
        && hasMathEnglishContent(question, question.localizations)
        && (!zh.correctAnswer || zh.correctAnswer === question.correctAnswer)
        && (!en.correctAnswer || en.correctAnswer === question.correctAnswer);
      const targets = topicIds.includes(mapping.topicId) ? [mapping.topicId] : [];
      if (paired && question.topic?.status === 'published' && question.topic.subject === mapping.topic.subject) {
        for (const host of sourceHosts.get(mapping.topicId) ?? []) {
          if (host.child && (!isOrdinaryPracticeOnlyQuestion(question)
            || !taggedPracticeChild(host.code, mapping.topic, question.knowledgeTags))) continue;
          targets.push(host.id);
        }
      }
      for (const id of targets) {
        const items = candidatesByTopic.get(id) ?? [];
        items.push({
          stem: legacyItem?.stem,
          paired: ordinaryScience
            ? question.topic?.status === 'published' && question.topic.subject === mapping.topic.subject && pairedScience(question, question.localizations)
            : options.requireEnglish && paired,
          id: question.id,
          source: 'special_practice',
          difficulty: question.difficulty,
          exposurePenalty: exposurePenaltyFromGovernance(activeAiRow?.reviewMetadata),
          profilePriority: profilePriorityFromGenerationMetadata(activeAiRow?.generationMetadata),
          topicId: id,
          topicCode: mapping.topic.code,
          topicTitle: mapping.topic.title
        });
        candidatesByTopic.set(id, items);
      }
    }

    const selected: AdaptivePlannedQuestion[] = [];
    // Round answer/time maps are keyed by the numeric question id. Until that
    // persisted contract is migrated to composite source:id keys, never place
    // equal numeric ids from two source tables in the same round.
    const selectedIds = new Set<number>();
    const selectedStems = new Set<string>();
    const diagnosticPools = new Map<number, CandidateQuestion[]>();
    const selectedIdentities = new Set<string>();
    for (const plannedTopic of plannedTopics) {
      const preferredQuestionIds = new Set(plannedTopic.preferredQuestionIds ?? []);
      const candidates = (candidatesByTopic.get(plannedTopic.topicId) ?? [])
        .filter(candidate => matchesDifficulty(candidate.difficulty))
        .filter(candidate => !candidate.mathIdentity || !selectedIdentities.has(candidate.mathIdentity))
        .filter(candidate => !options.initialMathDiagnostic || (diagnosticDifficultyBand(candidate.difficulty) === diagnosticDifficultyBand(plannedTopic.targetDifficulty) && Boolean(candidate.mathIdentity)))
        .filter(candidate => !options.unseenOnly || !exposureMap.has(`${ADAPTIVE_EXPOSURE_SOURCE}:${candidate.source}:${candidate.id}`))
        .sort((a, b) => {
          const aPreferred = a.source === 'csca_question' && preferredQuestionIds.has(a.id) ? 0 : 1;
          const bPreferred = b.source === 'csca_question' && preferredQuestionIds.has(b.id) ? 0 : 1;
          const aExposure = exposureMap.get(`${ADAPTIVE_EXPOSURE_SOURCE}:${a.source}:${a.id}`)?.seenCount
            ?? (a.source === 'special_practice' ? exposureMap.get(`${ADAPTIVE_EXPOSURE_SOURCE}:${a.id}`)?.seenCount : undefined)
            ?? 0;
          const bExposure = exposureMap.get(`${ADAPTIVE_EXPOSURE_SOURCE}:${b.source}:${b.id}`)?.seenCount
            ?? (b.source === 'special_practice' ? exposureMap.get(`${ADAPTIVE_EXPOSURE_SOURCE}:${b.id}`)?.seenCount : undefined)
            ?? 0;
          return (
            freshFirst(aExposure, bExposure) ||
            Number(!!b.paired) - Number(!!a.paired) ||
            a.exposurePenalty - b.exposurePenalty ||
            a.profilePriority - b.profilePriority ||
            aPreferred - bPreferred ||
            aExposure - bExposure ||
            (a.source === b.source ? 0 : a.source === 'csca_question' ? -1 : 1) ||
            a.id - b.id
          );
        });
      if (options.initialDiagnostic) diagnosticPools.set(plannedTopic.topicId, candidates);
      const next = candidates.find(q => !selectedIds.has(q.id) && (!q.stem || !selectedStems.has(q.stem))
        && (!options.initialDiagnostic || diagnosticDifficultyBand(q.difficulty) === diagnosticDifficultyBand(plannedTopic.targetDifficulty)));
      if (!next) continue;
      selectedIds.add(next.id);
      if (next.stem) selectedStems.add(next.stem);
      if(next.mathIdentity)selectedIdentities.add(next.mathIdentity);
      selected.push({
        ...plannedTopic,
        questionId: next.id,
        questionSource: next.source,
        questionDifficulty: next.difficulty
      });
      if (selected.length >= limit) return selected;
    }

    if (options.initialDiagnostic && selected.length < limit && plannedTopics.length === limit && limit === 20
        && plannedTopics.some(t=>/^(chemistry|physics)-/.test(t.code))) {
      const repaired = repairScienceDiagnostic(plannedTopics, diagnosticPools);
      if (repaired.length === limit) return repaired;
    }
    const complete=()=>{
      if(selected.length<limit && !options.fullScan && candidateIds.length<eligible.length){
        return this.pickQuestions(userId,plannedTopics,limit,difficulty,{...options,fullScan:true},db);
      }
      return selected;
    };
    if (selected.length >= limit || options.initialMathDiagnostic || options.initialDiagnostic) return complete();

    const fallbackCandidates = Array.from(candidatesByTopic.values()).flat()
      .filter(candidate => matchesDifficulty(candidate.difficulty))
      .filter((candidate) => !selectedIds.has(candidate.id))
      .filter(candidate => !options.unseenOnly || !exposureMap.has(`${ADAPTIVE_EXPOSURE_SOURCE}:${candidate.source}:${candidate.id}`))
      .sort((a, b) => {
        const aExposure = exposureMap.get(`${ADAPTIVE_EXPOSURE_SOURCE}:${a.source}:${a.id}`)?.seenCount
          ?? (a.source === 'special_practice' ? exposureMap.get(`${ADAPTIVE_EXPOSURE_SOURCE}:${a.id}`)?.seenCount : undefined)
          ?? 0;
        const bExposure = exposureMap.get(`${ADAPTIVE_EXPOSURE_SOURCE}:${b.source}:${b.id}`)?.seenCount
          ?? (b.source === 'special_practice' ? exposureMap.get(`${ADAPTIVE_EXPOSURE_SOURCE}:${b.id}`)?.seenCount : undefined)
          ?? 0;
        return (
          freshFirst(aExposure, bExposure) ||
          Number(!!b.paired) - Number(!!a.paired) ||
          a.exposurePenalty - b.exposurePenalty ||
          a.profilePriority - b.profilePriority ||
          aExposure - bExposure ||
          (a.source === b.source ? 0 : a.source === 'csca_question' ? -1 : 1) ||
          a.id - b.id
        );
      });
    for (const candidate of fallbackCandidates) {
      if (selectedIds.has(candidate.id)) continue;
      if (candidate.stem && selectedStems.has(candidate.stem)) continue;
      if (candidate.mathIdentity && selectedIdentities.has(candidate.mathIdentity)) continue;
      const plannedTopic = plannedTopics.find((topic) => topic.topicId === candidate.topicId);
      if (!plannedTopic) continue;
      selectedIds.add(candidate.id);
      if (candidate.stem) selectedStems.add(candidate.stem);
      if (candidate.mathIdentity) selectedIdentities.add(candidate.mathIdentity);
      selected.push({
        ...plannedTopic,
        questionId: candidate.id,
        questionSource: candidate.source,
        questionDifficulty: candidate.difficulty
      });
      if (selected.length >= limit) break;
    }
    return complete();
  }
}
