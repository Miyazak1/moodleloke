import { Injectable, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { createHash, randomInt, randomUUID } from 'node:crypto';
import { Prisma } from '@prisma/client';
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
  private readonly running = new Map<string, Promise<number[]>>();
  constructor(private readonly prisma: PrismaService, private readonly registry: QuestionEnginePluginRegistryService,
    private readonly publication: VerifiedQuestionPublicationService) {}
  isEnabled() { return this.registry.isVerifiedMathEnabled(); }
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
    const key = createHash('sha256').update(JSON.stringify([VERIFIED_MATH_PLUGIN_ID, input.requestKey, input.userId ?? null,
      input.topicId, input.topicCode, input.difficulty, input.requestedCount, input.sourcePolicy, ...(input.source === 'student_initial_diagnostic' ? [input.source] : [])])).digest('hex');
    const task = await this.prisma.verifiedQuestionGenerationTask.upsert({ where: { requestKey: key }, update: {}, create: {
      requestKey: key, userId: input.userId, pluginId: VERIFIED_MATH_PLUGIN_ID, input: json(input)
    } });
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
  async status(userId: number, taskId: string) {
    const task = await this.prisma.verifiedQuestionGenerationTask.findFirst({ where: { id: taskId, userId } });
    if (!task) throw new NotFoundException('出题任务不存在。');
    return { id: task.id, pluginId: task.pluginId, state: task.state, publishedCount: Array.isArray(task.questionIds) ? task.questionIds.length : 0,
      errorCode: task.errorCode, createdAt: task.createdAt, updatedAt: task.updatedAt };
  }
  async prepareInitialDiagnostic(userId:number, requestKey:string, topics:AdaptivePlannedTopic[], selected:AdaptivePlannedQuestion[]) {
    const available = new Map<string,number>();
    for (const question of selected) { const key=question.topicId+':'+diagnosticDifficultyBand(question.questionDifficulty); available.set(key,(available.get(key)??0)+1); }
    const excludedIds=selected.map(question=>question.questionId);
    for (let index=0;index<topics.length;index++) {
      const topic=topics[index],difficulty=diagnosticDifficultyBand(topic.targetDifficulty),key=topic.topicId+':'+difficulty;
      if ((available.get(key)??0)>0) { available.set(key,available.get(key)!-1); continue; }
      const dispatched=await this.dispatch({schemaVersion:'question-supply-plugin-v2',source:'student_initial_diagnostic',subjectCode:'math',requestKey:`${requestKey}:slot:${index}`,topicId:topic.topicId,topicCode:topic.code,difficulty,requestedCount:1,userId,excludedIds:[...excludedIds],sourcePolicy:'reviewed_published_only'});
      if(dispatched.status!=='queued')throw new ServiceUnavailableException('MATH_DIAGNOSTIC_SUPPLY_REJECTED');
      excludedIds.push(...await this.run(dispatched.externalRequestId));
    }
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
    const claim = await this.prisma.verifiedQuestionGenerationTask.updateMany({ where: { id: taskId, attemptCount: { lt: 3 },
      OR: [{ state: { in: ['queued', 'failed'] } }, { state: 'running', leaseUntil: { lt: new Date() } }] },
      data: { state: 'running', leaseOwner: owner, leaseUntil: new Date(Date.now() + 180000), attemptCount: { increment: 1 }, errorCode: null } });
    if (!claim.count) throw new ServiceUnavailableException({ code: 'QUESTION_GENERATION_PENDING', taskId });
    const ids: number[] = Array.isArray(task.questionIds) ? task.questionIds.filter((id): id is number => typeof id === 'number') : [];
    try {
      const cells = verifiedMathCellsForTopic(input.topicCode, input.difficulty, this.registry.mathCatalog().cells);
      if (!cells.length) throw Error('MATH_SCOPE_UNSUPPORTED');
      const scopes = cells.flatMap(cell => cell.scopes.filter(scope => verifiedMathSeedLimit(scope) > 0).map(scope => ({ cell, scope })));
      if (!scopes.length) throw Error('MATH_SCOPE_CAPACITY_EXHAUSTED');
      for (let index = ids.length; index < input.requestedCount; index++) {
        let accepted = false;
        const offset = randomInt(scopes.length);
        for (let attempt = 0; attempt < Math.max(8, scopes.length * 2) && !accepted; attempt++) {
          const heartbeat = await this.prisma.verifiedQuestionGenerationTask.updateMany({ where: { id: taskId, state: 'running', leaseOwner: owner }, data: { leaseUntil: new Date(Date.now() + 180000) } });
          if (!heartbeat.count) throw Error('MATH_TASK_LEASE_LOST');
          const { cell, scope } = scopes[(index + attempt + offset) % scopes.length];
          let output;
          // No finite stock row means a parameter-seeded native generator, not
          // a one-question inventory. The frozen API accepts seeds up to 2^31-2.
          try { output = await this.registry.generateVerifiedMath({ cellId: cell.id, scopeId: scope.id, seed: randomInt(verifiedMathSeedLimit(scope)) }); }
          catch { continue; }
          const question = await this.publication.publish(output, { topicId: input.topicId, topicCode: input.topicCode, difficulty: input.difficulty,
            userId: input.userId, excludedIds: [...input.excludedIds, ...ids], taskId, leaseOwner: owner,
            ...(input.source === 'student_initial_diagnostic' ? {purpose:'initial_diagnostic' as const} : {}) });
          if (!question) continue;
          ids.push(question.id); accepted = true;
          const saved = await this.prisma.verifiedQuestionGenerationTask.updateMany({ where: { id: taskId, state: 'running', leaseOwner: owner }, data: { questionIds: ids } });
          if (!saved.count) throw Error('MATH_TASK_LEASE_LOST');
        }
        if (!accepted) throw Error('MATH_NO_QUALIFIED_QUESTION');
      }
      const completed = await this.prisma.verifiedQuestionGenerationTask.updateMany({ where: { id: taskId, state: 'running', leaseOwner: owner }, data: { state: 'published', leaseOwner: null, leaseUntil: null, questionIds: ids } });
      if (!completed.count) throw Error('MATH_TASK_LEASE_LOST');
      return ids;
    } catch (error) {
      await this.prisma.verifiedQuestionGenerationTask.updateMany({ where: { id: taskId, leaseOwner: owner }, data: {
        state: 'failed', leaseOwner: null, leaseUntil: null, errorCode: error instanceof Error && /^[A-Z_]+$/.test(error.message) ? error.message : 'VERIFIED_MATH_TASK_FAILED'
      } });
      throw new ServiceUnavailableException({ code: 'VERIFIED_MATH_TASK_FAILED', taskId, message: '数学题目准备未完成，请稍后重试。' });
    }
  }
}
