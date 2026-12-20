import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  LearningEvidenceEventV1,
  LearningEvidenceWriteInputV1,
  LearningEvidenceWriteInputV1Schema
} from '../contracts/learning-intelligence.contracts';
import { LearningEvidenceWriter, LearningEvidenceWriteResult } from '../learning-evidence-writer.port';

const EVIDENCE_SEQUENCE_LOCK_NAMESPACE = 2_147_001_211;
export const LEARNING_STATE_PROJECTOR_VERSION = 'ls-v1-shadow-projector-1' as const;
export const LEARNING_STATE_MODEL_VERSION = 'ls-v1-shadow-model-1' as const;

function subjectLockKey(subject: string): number {
  return subject === 'math' ? 1 : subject === 'physics' ? 2 : 3;
}

function evidenceVersion(userId: number, subject: string, sequence: bigint): string {
  return `${userId}:${subject}:${sequence}`;
}

@Injectable()
export class LearningEvidenceWriterService implements LearningEvidenceWriter {
  private eventRow(event: LearningEvidenceEventV1): Prisma.LearningEvidenceEventCreateManyInput {
    const eventSequence = BigInt(event.eventSequence);
    const recordedAt = new Date(event.recordedAt);
    return {
      schemaVersion: event.schemaVersion,
      eventId: event.eventId,
      eventSequence,
      userId: event.userId,
      subjectCode: event.subjectCode,
      occurredAt: new Date(event.occurredAt),
      recordedAt,
      sourceType: event.sourceType,
      sourceId: event.sourceId,
      attemptSequence: event.attemptSequence,
      sessionId: event.sessionId,
      questionId: event.questionId,
      questionVersion: event.questionVersion,
      answerKeyVersion: event.answerKeyVersion,
      topicMappingVersion: event.topicMappingVersion,
      scoringRubricVersion: event.scoringRubricVersion,
      exposureState: event.exposureState,
      topicEvidence: event.topicEvidence as Prisma.InputJsonValue,
      outcome: event.outcome,
      firstAttempt: event.firstAttempt,
      usedHint: event.usedHint,
      usedExplanation: event.usedExplanation,
      timeSpentSeconds: event.timeSpentSeconds,
      difficulty: event.difficulty,
      questionQualityConfidence: event.questionQualityConfidence,
      metadata: event.metadata as Prisma.InputJsonValue | undefined
    };
  }

  // A fresh, single-subject round gets one sequence lock and two bulk inserts
  // inside the caller's submission transaction. Replays use the existing
  // per-event idempotency and conflict handling.
  async appendRoundInTransaction(tx: Prisma.TransactionClient, inputs: LearningEvidenceWriteInputV1[]) {
    if (!inputs.length) return [];
    const rows = inputs.map(input => LearningEvidenceWriteInputV1Schema.parse(input));
    const {userId,subjectCode,sourceType,sourceId} = rows[0];
    const individual = async () => {
      const writes: LearningEvidenceWriteResult[] = [];
      for (const row of rows) writes.push(await this.appendInTransaction(tx,row));
      return writes;
    };
    const ids = rows.map(row => row.questionId);
    if (new Set(ids).size !== ids.length || new Set(rows.map(row => row.eventId)).size !== ids.length ||
      rows.some(row => row.userId !== userId || row.subjectCode !== subjectCode ||
        row.sourceId !== sourceId || row.sourceType !== sourceType)) return individual();
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(${EVIDENCE_SEQUENCE_LOCK_NAMESPACE}::int, ${userId * 10 + subjectLockKey(subjectCode)}::int)`;
    const existing = await tx.learningEvidenceEvent.findFirst({
      where: { OR: [{ eventId: { in: rows.map(row => row.eventId) } }, { sourceId, sourceType, questionId: { in: ids } }] },
      select: { id:true }
    });
    if (existing) return individual();
    const latest = await tx.learningEvidenceEvent.findFirst({
      where: {userId,subjectCode}, orderBy: {eventSequence:'desc'}, select: {eventSequence:true}
    });
    const prior = await tx.learningEvidenceEvent.findMany({
      where: {userId, subjectCode, questionId:{in:ids}}, select:{questionId:true}
    });
    const seen = new Set(prior.map(row => row.questionId));
    const recordedAt = new Date().toISOString();
    const events: LearningEvidenceEventV1[] = rows.map((row,i) => ({
      ...row, eventSequence:String((latest?.eventSequence ?? 0n) + BigInt(i+1)), recordedAt, firstAttempt:!seen.has(row.questionId)
    }));
    const created = await tx.learningEvidenceEvent.createManyAndReturn({
      data:events.map(event => this.eventRow(event)), select:{id:true,eventId:true}
    });
    const byId = new Map(created.map(row => [row.eventId,row.id]));
    await tx.learningEvidenceOutbox.createMany({
      data:events.map(event => ({evidenceId:byId.get(event.eventId)!,payload:event as unknown as Prisma.InputJsonValue}))
    });
    const checkpoint = await tx.learningStateProjectionCheckpoint.findUnique({
      where:{userId_subjectCode_projectorVersion:{userId,subjectCode,projectorVersion:LEARNING_STATE_PROJECTOR_VERSION}},
      select:{lastEvidenceVersion:true,lastEventSequence:true}
    });
    return events.map(event => ({
      eventId:event.eventId, evidenceId:byId.get(event.eventId)!,
      evidenceVersion:evidenceVersion(userId,subjectCode,BigInt(event.eventSequence)),
      projectedStateVersion:checkpoint?.lastEvidenceVersion ?? null,
      adaptationPending:(checkpoint?.lastEventSequence ?? 0n)<BigInt(event.eventSequence), duplicate:false
    }));
  }

  async appendInTransaction(
    transaction: Prisma.TransactionClient,
    evidenceValue: LearningEvidenceWriteInputV1
  ): Promise<LearningEvidenceWriteResult> {
    const evidence = LearningEvidenceWriteInputV1Schema.parse(evidenceValue);
    await transaction.$executeRaw`SELECT pg_advisory_xact_lock(${EVIDENCE_SEQUENCE_LOCK_NAMESPACE}::int, ${(evidence.userId * 10 + subjectLockKey(evidence.subjectCode))}::int)`;

    const duplicate = await transaction.learningEvidenceEvent.findFirst({
      where: {
        OR: [
          { eventId: evidence.eventId },
          {
            sourceType: evidence.sourceType,
            sourceId: evidence.sourceId,
            questionId: evidence.questionId,
            attemptSequence: evidence.attemptSequence,
            schemaVersion: evidence.schemaVersion
          }
        ]
      },
      select: {
        id: true,
        eventId: true,
        eventSequence: true,
        userId: true,
        subjectCode: true,
        sourceType: true,
        sourceId: true,
        questionId: true,
        attemptSequence: true,
        schemaVersion: true
      }
    });
    if (duplicate) {
      const sameBusinessKey = duplicate.sourceType === evidence.sourceType
        && duplicate.sourceId === evidence.sourceId
        && duplicate.questionId === evidence.questionId
        && duplicate.attemptSequence === evidence.attemptSequence
        && duplicate.schemaVersion === evidence.schemaVersion;
      if (duplicate.userId !== evidence.userId || duplicate.subjectCode !== evidence.subjectCode || !sameBusinessKey) {
        throw new Error('LEARNING_EVIDENCE_IDEMPOTENCY_CONFLICT');
      }
      const checkpoint = await transaction.learningStateProjectionCheckpoint.findUnique({
        where: {
          userId_subjectCode_projectorVersion: {
            userId: evidence.userId,
            subjectCode: evidence.subjectCode,
            projectorVersion: LEARNING_STATE_PROJECTOR_VERSION
          }
        },
        select: { lastEvidenceVersion: true, lastEventSequence: true }
      });
      return {
        evidenceId: duplicate.id,
        eventId: duplicate.eventId,
        evidenceVersion: evidenceVersion(evidence.userId, evidence.subjectCode, duplicate.eventSequence),
        projectedStateVersion: checkpoint?.lastEvidenceVersion ?? null,
        adaptationPending: (checkpoint?.lastEventSequence ?? 0n) < duplicate.eventSequence,
        duplicate: true
      };
    }

    const latest = await transaction.learningEvidenceEvent.findFirst({
      where: { userId: evidence.userId, subjectCode: evidence.subjectCode },
      select: { eventSequence: true },
      orderBy: { eventSequence: 'desc' }
    });
    const previousQuestionEvidence = await transaction.learningEvidenceEvent.findFirst({
      where: {
        userId: evidence.userId,
        subjectCode: evidence.subjectCode,
        questionId: evidence.questionId
      },
      select: { id: true }
    });
    const eventSequence = (latest?.eventSequence ?? 0n) + 1n;
    const recordedAt = new Date();
    const event: LearningEvidenceEventV1 = {
      ...evidence,
      eventSequence: String(eventSequence),
      recordedAt: recordedAt.toISOString(),
      firstAttempt: !previousQuestionEvidence
    };
    const created = await transaction.learningEvidenceEvent.create({
      data: {
        ...this.eventRow(event),
        outbox: {
          create: {
            payload: event as unknown as Prisma.InputJsonValue
          }
        }
      },
      select: { id: true }
    });
    const checkpoint = await transaction.learningStateProjectionCheckpoint.findUnique({
      where: {
        userId_subjectCode_projectorVersion: {
          userId: evidence.userId,
          subjectCode: evidence.subjectCode,
          projectorVersion: LEARNING_STATE_PROJECTOR_VERSION
        }
      },
      select: { lastEvidenceVersion: true, lastEventSequence: true }
    });
    return {
      evidenceId: created.id,
      eventId: evidence.eventId,
      evidenceVersion: evidenceVersion(evidence.userId, evidence.subjectCode, eventSequence),
      projectedStateVersion: checkpoint?.lastEvidenceVersion ?? null,
      adaptationPending: (checkpoint?.lastEventSequence ?? 0n) < eventSequence,
      duplicate: false
    };
  }
}
