import { Injectable, Logger, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { createHash, randomInt, randomUUID } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { retryIdempotentTransaction } from '../prisma/retry-idempotent-transaction';
import { PrismaService } from '../prisma/prisma.service';
import type { AdaptivePlannedTopic } from '../csca-special-practice/csca-adaptive.types';
import { VerifiedMathSupplyDemandSchema, type VerifiedMathSupplyDemand, type QuestionSupplyDemandV1, type QuestionSupplyDispatchResult, type QuestionSupplyProductionAdapter } from '../agent/question-supply-fulfillment.contract';
import { QuestionEnginePluginRegistryService } from './question-engine-plugin-registry.service';
import { VerifiedQuestionPublicationService } from './verified-question-publication.service';
import { VERIFIED_MATH_PLUGIN_ID, type MathDifficulty, type MathCell } from './verified-math143.adapter';
import { verifiedMathCellsForTopic, verifiedMathSeedLimit } from './verified-math-topic-binding';
import { diagnosticDifficultyBand } from '../csca-special-practice/math-initial-diagnostic.policy';
import type { AdaptivePlannedQuestion } from '../csca-special-practice/csca-adaptive.types';

const json = (value: unknown) => JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
@Injectable()
export class VerifiedQuestionSupplyService implements QuestionSupplyProductionAdapter {
  private readonly logger = new Logger(VerifiedQuestionSupplyService.name);
  private readonly running = new Map<string, Promise<number[]>>();
  constructor(private readonly prisma: PrismaService, private readonly registry: QuestionEnginePluginRegistryService,
    private readonly publication: VerifiedQuestionPublicationService) {}
  isEnabled() { return this.registry.isVerifiedMathEnabled(); }
  // Keep the frozen catalog and eligibility checks available even when student
  // requests must never dispatch or wait for a generation task.
  allowsStudentGeneration() { return process.env.MATH143_REALTIME_ENABLED === 'true'; }
  diagnosticCatalog() { return this.registry.mathCatalog().cells; }
  topicAvailabilities(topicCodes: string[]) {
    const catalog = this.isEnabled() ? this.registry.mathCatalog().cells : [];
    return new Map(topicCodes.map(code => [code, this.topicAvailability(code, catalog)]));
  }
  topicAvailability(topicCode: string, knownCatalog?: MathCell[]) {
    const catalog = knownCatalog ?? (this.isEnabled() ? this.registry.mathCatalog().cells : []);
    const difficulties = (['basic', 'medium', 'hard'] as const).filter(band => verifiedMathCellsForTopic(topicCode, band, catalog).length > 0);
    return { pluginId: VERIFIED_MATH_PLUGIN_ID, available: difficulties.length > 0, difficulties,
      reason: difficulties.length ? null : topicCode === 'math-coordinate-geometry' ? 'spatial_coordinate_scope_not_in_math143' : 'math143_scope_unavailable' };
  }

  async dispatch(value: QuestionSupplyDemandV1 | VerifiedMathSupplyDemand): Promise<QuestionSupplyDispatchResult> {
    const parsed = VerifiedMathSupplyDemandSchema.safeParse(value);
    if (!parsed.success) return { status: 'unsupported', adapterVersion: VERIFIED_MATH_PLUGIN_ID, externalRequestId: null, generationInvoked: false,
      reason: 'only_math_v2_ordinary_practice_demands_supported' };
    if (!this.isEnabled()) throw new ServiceUnavailableException('VERIFIED_MATH_PLUGIN_NOT_READY');
    const input = parsed.data;
    if (!input.source.startsWith('inventory_') && !this.allowsStudentGeneration()) {
      return { status: 'unsupported', adapterVersion: VERIFIED_MATH_PLUGIN_ID, externalRequestId: null,
        generationInvoked: false, reason: 'student_generation_disabled' };
    }
    const key = createHash('sha256').update(JSON.stringify([VERIFIED_MATH_PLUGIN_ID, input.requestKey, input.userId ?? null,
      input.topicId, input.topicCode, input.difficulty, input.requestedCount, input.sourcePolicy, ...(input.source !== 'student_free_practice' ? [input.source] : []),
      ...(input.scopeTopicCode ? [input.scopeTopicCode] : [])])).digest('hex');
    const task = await this.prisma.verifiedQuestionGenerationTask.upsert({ where: { requestKey: key }, update: {}, create: {
      requestKey: key, userId: input.userId, pluginId: VERIFIED_MATH_PLUGIN_ID, input: json(input)
    } }).catch(error => {
      // Concurrent Prisma upserts with an empty update may race on requestKey.
      if (error?.code !== 'P2002') throw error;
      return this.prisma.verifiedQuestionGenerationTask.findUniqueOrThrow({ where: { requestKey: key } });
    });
    // The durable task owns generation; callers may wait or poll its public status.
    void this.run(task.id).catch(() => undefined);
    return { status: 'queued', adapterVersion: VERIFIED_MATH_PLUGIN_ID, externalRequestId: task.id, generationInvoked: true };
  }

  async preparePractice(userId: number, requestKey: string, topics: AdaptivePlannedTopic[], count: number, difficulty?: MathDifficulty, excludedIds: number[] = []) {
    if (!this.isEnabled() || !topics.length) return;
    const catalog = this.registry.mathCatalog().cells;
    const supported = topics.map(topic => ({ topic,
      band: difficulty ?? (/难|提高|挑战|hard/.test(topic.targetDifficulty) ? 'hard' : /中|medium/.test(topic.targetDifficulty) ? 'medium' : 'basic') as MathDifficulty
    })).filter(item => verifiedMathCellsForTopic(item.topic.code, item.band, catalog).length > 0);
    if (!supported.length) return;
    for (let index = 0; index < count; index++) {
      const { topic, band } = supported[index % supported.length];
      const dispatched = await this.dispatch({ schemaVersion: 'question-supply-plugin-v2', source: 'student_free_practice', subjectCode: 'math',
        requestKey: `${requestKey}:${index}`, topicId: topic.topicId, topicCode: topic.code, difficulty: band,
        requestedCount: 1, userId, excludedIds, sourcePolicy: 'reviewed_published_only' });
      if (dispatched.status !== 'queued') throw new ServiceUnavailableException('MATH_SUPPLY_DEMAND_REJECTED');
      const ids = await this.run(dispatched.externalRequestId);
      excludedIds.push(...ids);
    }
  }
  async prepareInventory(topic: AdaptivePlannedTopic, band: MathDifficulty, diagnostic: boolean, count: number, inventoryKey: string,
    scopeTopicCode?: VerifiedMathSupplyDemand['scopeTopicCode']) {
    const dispatched = await this.dispatch({
      schemaVersion: 'question-supply-plugin-v2', source: diagnostic ? 'inventory_initial_diagnostic' : 'inventory_practice',
      subjectCode: 'math', topicId: topic.topicId, topicCode: topic.code, difficulty: band,
      requestedCount: count, requestKey: 'warm:' + inventoryKey, excludedIds: [], sourcePolicy: 'reviewed_published_only',
      ...(scopeTopicCode ? { scopeTopicCode } : {})
    });
    if (dispatched.status !== 'queued') throw new ServiceUnavailableException('MATH_INVENTORY_DEMAND_REJECTED');
    return this.run(dispatched.externalRequestId);
  }

  async status(userId: number, taskId: string) {
    const task = await this.prisma.verifiedQuestionGenerationTask.findFirst({ where: { id: taskId, userId } });
    if (!task) throw new NotFoundException('出题任务不存在。');
    return { id: task.id, pluginId: task.pluginId, state: task.state, publishedCount: Array.isArray(task.questionIds) ? task.questionIds.length : 0,
      errorCode: task.errorCode, createdAt: task.createdAt, updatedAt: task.updatedAt };
  }
  async prepareInitialDiagnostic(userId: number, requestKey: string, topics: AdaptivePlannedTopic[], selected: AdaptivePlannedQuestion[]) {
    const available = new Map<string, number>();
    for (const question of selected) {
      const key = question.topicId + ':' + diagnosticDifficultyBand(question.questionDifficulty);
      available.set(key, (available.get(key) ?? 0) + 1);
    }
    // Only different canonical topics can overlap. Repeated slots of a topic
    // must see every earlier ID, even for another difficulty of the same topic.
    const missing = new Map<number, number[]>();
    for (const [index, topic] of topics.entries()) {
      const key = topic.topicId + ':' + diagnosticDifficultyBand(topic.targetDifficulty);
      const count = available.get(key) ?? 0;
      if (count > 0) {
        available.set(key, count - 1);
        continue;
      }
      const slots = missing.get(topic.topicId) ?? [];
      slots.push(index);
      missing.set(topic.topicId, slots);
    }
    const groups = [...missing.values()];
    const fill = async () => {
      while (groups.length) {
        const slots = groups.shift()!;
        const excludedIds = selected.map(q => q.questionId);
        for (const index of slots) {
          const topic = topics[index];
          const dispatched = await this.dispatch({
            schemaVersion: 'question-supply-plugin-v2', source: 'student_initial_diagnostic', subjectCode: 'math',
            requestKey: `${requestKey}:slot:${index}`, topicId: topic.topicId, topicCode: topic.code,
            difficulty: diagnosticDifficultyBand(topic.targetDifficulty), requestedCount: 1, userId,
            excludedIds: [...excludedIds], sourcePolicy: 'reviewed_published_only'
          });
          if (dispatched.status !== 'queued') throw new ServiceUnavailableException('MATH_DIAGNOSTIC_SUPPLY_REJECTED');
          excludedIds.push(...await this.run(dispatched.externalRequestId));
        }
      }
    };
    // Drain all in-flight work before releasing the refill to another request.
    const results = await Promise.allSettled(Array.from({ length: Math.min(groups.length, 4) }, fill));
    const failed = results.find(r => r.status === 'rejected');
    if (failed) throw failed.reason;
  }
  private run(taskId: string): Promise<number[]> {
    const existing = this.running.get(taskId);
    if (existing) return existing;
    const work = this.execute(taskId).finally(() => this.running.delete(taskId));
    this.running.set(taskId, work);
    return work;
  }
  private async execute(taskId: string) {
    const task = await this.prisma.verifiedQuestionGenerationTask.findUniqueOrThrow({ where: { id: taskId } });
    if (task.state === 'published') return task.questionIds as number[];
    const input = VerifiedMathSupplyDemandSchema.parse(task.input);
    const owner = randomUUID();
    // A competing owner may have checkpointed more IDs since the first read.
    // Take the current progress from the same write that grants this lease.
    const claim = await this.prisma.$queryRaw<{ questionIds: unknown }[]>`
      UPDATE verified_question_generation_tasks
      SET state = 'running', lease_owner = ${owner}, lease_until = CURRENT_TIMESTAMP + interval '180 seconds',
          attempt_count = attempt_count + 1, error_code = NULL, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${taskId} AND attempt_count < 3 AND
        (state IN ('queued','failed') OR (state = 'running' AND lease_until < CURRENT_TIMESTAMP))
      RETURNING question_ids AS "questionIds"`;
    if (!claim.length) {
      const current = await this.prisma.verifiedQuestionGenerationTask.findUniqueOrThrow({ where: { id: taskId } });
      if (current.state === 'published') return current.questionIds as number[];
      throw new ServiceUnavailableException({ code: 'QUESTION_GENERATION_PENDING', taskId });
    }
    const started = Date.now();
    let stage = 'catalog';
    const ids: number[] = Array.isArray(claim[0].questionIds) ? claim[0].questionIds.filter((id): id is number => typeof id === 'number') : [];
    try {
      const cells = verifiedMathCellsForTopic(input.scopeTopicCode ?? input.topicCode, input.difficulty, this.registry.mathCatalog().cells);
      if (!cells.length) throw Error('MATH_SCOPE_UNSUPPORTED');
      const scopes = cells.flatMap(cell => cell.scopes.filter(scope => verifiedMathSeedLimit(scope) > 0).map(scope => ({ cell, scope })));
      if (!scopes.length) throw Error('MATH_SCOPE_CAPACITY_EXHAUSTED');
      // Reconcile a complete checkpoint left by an older worker.
      if (ids.length === input.requestedCount) {
        const completed = await this.prisma.verifiedQuestionGenerationTask.updateMany({
          where: { id: taskId, state: 'running', leaseOwner: owner },
          data: { state: 'published', leaseOwner: null, leaseUntil: null }
        });
        if (!completed.count) throw Error('MATH_TASK_LEASE_LOST');
        return ids;
      }
      let renewed = started;
      for (let index = ids.length; index < input.requestedCount; index++) {
        let accepted = false;
        const offset = randomInt(scopes.length);
        for (let attempt = 0; attempt < Math.max(8, scopes.length * 2) && !accepted; attempt++) {
          // Each successful publication also renews the lease. Only slow
          // retries without a publication need a separate heartbeat.
          if (Date.now() - renewed >= 60000) {
            stage = 'lease';
            const heartbeat = await this.prisma.verifiedQuestionGenerationTask.updateMany({ where: { id: taskId, state: 'running', leaseOwner: owner }, data: { leaseUntil: new Date(Date.now() + 180000) } });
            if (!heartbeat.count) throw Error('MATH_TASK_LEASE_LOST');
            renewed = Date.now();
          }
          const { cell, scope } = scopes[(index + attempt + offset) % scopes.length];
          let output: Awaited<ReturnType<QuestionEnginePluginRegistryService['generateVerifiedMath']>>;
          // No finite stock row means a parameter-seeded native generator, not
          // a one-question inventory. The frozen API accepts seeds up to 2^31-2.
          stage = 'generate';
          try { output = await this.registry.generateVerifiedMath({ cellId: cell.id, scopeId: scope.id, seed: randomInt(verifiedMathSeedLimit(scope)) }); }
          catch (error) {
            if (error instanceof Error && error.message === 'VERIFIED_MATH_GENERATION_REJECTED') continue;
            throw error;
          }
          stage = 'publish';
          const publish = () => this.publication.publish(output, { topicId: input.topicId, topicCode: input.topicCode, difficulty: input.difficulty,
            userId: input.userId, excludedIds: [...input.excludedIds, ...ids], taskId, leaseOwner: owner,
            progress: { previousIds: ids, total: input.requestedCount },
            newOnly: input.source.startsWith('inventory_'),
            ...(input.source.endsWith('_initial_diagnostic') ? {purpose:'initial_diagnostic' as const} : {}) });
          const question = await retryIdempotentTransaction(publish, code =>
            this.logger.warn({ event: 'math_publication_retry', taskId, code }));
          if (!question) continue;
          renewed = Date.now();
          ids.push(question.id); accepted = true;
        }
        if (!accepted) throw Error('MATH_NO_QUALIFIED_QUESTION');
      }
      return ids;
    } catch (error) {
      const reason = error instanceof Error ? error.message : '';
      const prismaCode = error instanceof Prisma.PrismaClientKnownRequestError ? error.code : undefined;
      const errorCode = /^(?:MATH_|VERIFIED_MATH_|math_lab_)[A-Za-z_0-9]{1,64}$/.test(reason)
        ? reason.toUpperCase() : 'VERIFIED_MATH_TASK_FAILED';
      this.logger.error({ event: 'math_generation_failed', topic: input.topicCode, taskId, stage,
        code: prismaCode ?? errorCode, elapsedMs: Date.now() - started });
      await this.prisma.verifiedQuestionGenerationTask.updateMany({ where: { id: taskId, leaseOwner: owner }, data: {
        state: 'failed', leaseOwner: null, leaseUntil: null, errorCode
      } });
      throw new ServiceUnavailableException({ code: 'VERIFIED_MATH_TASK_FAILED', taskId, message: '数学题目准备未完成，请稍后重试。' });
    }
  }
}
