import { ConflictException, Injectable, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ADAPTIVE_EXPOSURE_SOURCE } from './csca-adaptive.types';

export type PracticeQuestionIdentity = { questionId: number; questionSource: string };
type Allocation = { userId: number; questions: PracticeQuestionIdentity[]; issuedAt: Date; businessDay: string };
const POLICY = 'practice-new-questions-v1';
const DAY_MS = 86400000;
const OFFSET_MS = 8 * 3600000;

export function practiceDay(now: Date) {
  const start = new Date(Math.floor((now.getTime() + OFFSET_MS) / DAY_MS) * DAY_MS - OFFSET_MS);
  return { key: new Date(start.getTime() + OFFSET_MS).toISOString().slice(0, 10), start, end: new Date(start.getTime() + DAY_MS) };
}

export function practiceQuotaPolicy(now = new Date()) {
  const requested = process.env.PRACTICE_DAILY_LIMIT_ENABLED === 'true';
  const limit = Number(process.env.PRACTICE_DAILY_LIMIT ?? 200);
  const effectiveText = process.env.PRACTICE_DAILY_LIMIT_EFFECTIVE_AT ?? '';
  const effectiveAt = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?(?:Z|[+-]\d{2}:\d{2})$/.test(effectiveText) ? new Date(effectiveText) : null;
  if (requested && (!Number.isSafeInteger(limit) || limit < 1 || limit > 100000 || !effectiveAt || !Number.isFinite(effectiveAt.getTime()))) {
    throw new ServiceUnavailableException({ code: 'PRACTICE_QUOTA_CONFIGURATION_INVALID', message: '练习额度配置暂不可用，请稍后重试。' });
  }
  return { enabled: requested && effectiveAt!.getTime() <= now.getTime(), limit: Number.isSafeInteger(limit) && limit > 0 ? limit : 200, effectiveAt, version: POLICY };
}

@Injectable()
export class PracticeQuotaService {
  constructor(private readonly prisma: PrismaService) {}

  async summary(userId: number, tx: Prisma.TransactionClient | PrismaService = this.prisma, now = new Date()) {
    const day = practiceDay(now); const policy = practiceQuotaPolicy(now);
    const since = policy.enabled && policy.effectiveAt! > day.start ? policy.effectiveAt! : day.start;
    const rows = await tx.$queryRaw<Array<{ used: bigint; recorded: bigint }>>(Prisma.sql`
      SELECT COUNT(*) FILTER (WHERE issued_at >= ${since}) AS used, COUNT(*) AS recorded
      FROM practice_question_usage WHERE user_id = ${userId} AND issued_at >= ${day.start} AND issued_at < ${day.end}`);
    const used = Number(rows[0]?.used ?? 0);
    return { enabled: policy.enabled, limit: policy.limit, used, recordedToday: Number(rows[0]?.recorded ?? 0), remaining: policy.enabled ? Math.max(0, policy.limit - used) : null, timezone: 'Asia/Shanghai' as const, resetsAt: day.end.toISOString(), effectiveAt: policy.effectiveAt?.toISOString() ?? null, policyVersion: POLICY };
  }

  async preflight(userId: number | undefined) {
    const policy = practiceQuotaPolicy();
    if (!userId) {
      if (policy.enabled) throw new UnauthorizedException({ code: 'PRACTICE_QUOTA_LOGIN_REQUIRED', message: '请登录后开始练习。' });
      return;
    }
    if (!policy.enabled) return;
    const usage = await this.summary(userId);
    if (usage.remaining === 0) this.exhausted(usage);
  }

  private exhausted(usage: Awaited<ReturnType<PracticeQuotaService['summary']>>) {
    throw new ConflictException({ code: 'PRACTICE_DAILY_LIMIT_REACHED', message: '今日新题额度不足；已有练习、诊断、错题复盘和独立验证仍可使用。', dailyPracticeUsage: usage });
  }

  // Called after the session lock, inside the existing allocation transaction.
  // Never hold this lock while requesting generation or translations.
  async lockAllocation(tx: Prisma.TransactionClient, userId: number) {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(2147001200::int, ${userId}::int)`;
  }
  async prepare(tx: Prisma.TransactionClient, userId: number, input: PracticeQuestionIdentity[]): Promise<Allocation> {
    await this.lockAllocation(tx,userId);
    const directIds = input.filter(q => q.questionSource === 'csca_question').map(q => q.questionId);
    // The old AI import represents the same special-practice question under a
    // second ID. Use its existing source mapping rather than charging it twice.
    const mapped = directIds.length ? await tx.cscaQuestion.findMany({ where: { id: { in: directIds }, sourceType: 'ai', sourceQuestionId: { not: null } }, select: { id: true, sourceQuestionId: true } }) : [];
    const mapping = new Map(mapped.map(q => [q.id, q.sourceQuestionId!]));
    const canonical = input.map(q => ({ ...q, originalSource: q.questionSource, originalId: q.questionId,
      ...(q.questionSource === 'csca_question' && mapping.has(q.questionId) ? { questionSource: 'special_practice', questionId: mapping.get(q.questionId)! } : {}) }));
    const questions = [...new Map(canonical.map(q => [`${q.questionSource}:${q.questionId}`, q])).values()];
    const identities = canonical.map(q => Prisma.sql`(${q.questionSource}, ${q.questionId}, ${q.originalSource}, ${q.originalId})`);
    const known = identities.length ? await tx.$queryRaw<Array<{ source: string; question_id: number }>>(Prisma.sql`
      WITH requested(source, question_id, original_source, original_id) AS (VALUES ${Prisma.join(identities)})
      SELECT r.source, r.question_id FROM requested r WHERE
        EXISTS (SELECT 1 FROM practice_question_usage u WHERE u.user_id = ${userId} AND u.question_source = r.source AND u.question_id = r.question_id)
        OR EXISTS (SELECT 1 FROM csca_question_exposures e WHERE e.user_id = ${userId} AND (
          (e.question_id = r.question_id AND (e.source = ${ADAPTIVE_EXPOSURE_SOURCE + ':'} || r.source OR (r.source = 'special_practice' AND e.source = ${ADAPTIVE_EXPOSURE_SOURCE})))
          OR (e.question_id = r.original_id AND e.source = ${ADAPTIVE_EXPOSURE_SOURCE + ':'} || r.original_source)))
        OR (r.source = 'special_practice' AND EXISTS (SELECT 1 FROM special_practice_sessions s WHERE s.user_id = ${userId}
          AND s.question_snapshot @> jsonb_build_array(jsonb_build_object('id', r.question_id))))`) : [];
    const seen = new Set(known.map(q => `${q.source}:${q.question_id}`));
    const fresh = questions.filter(q => !seen.has(`${q.questionSource}:${q.questionId}`));
    // Use database wall time after lock acquisition (transaction now() may predate midnight).
    const clock = await tx.$queryRaw<Array<{ now: Date }>>`SELECT clock_timestamp() AS now`;
    const issuedAt = clock[0].now;
    const usage = await this.summary(userId, tx, issuedAt);
    if (usage.enabled && fresh.length > usage.remaining!) this.exhausted(usage);
    return { userId, questions: fresh, issuedAt, businessDay: practiceDay(issuedAt).key };
  }

  async record(tx: Prisma.TransactionClient, allocation: Allocation, kind: 'adaptive_round' | 'special_practice_session', id: number) {
    if (!allocation.questions.length) return;
    await tx.$executeRaw(Prisma.sql`INSERT INTO practice_question_usage
      (user_id, question_source, question_id, allocation_kind, allocation_id, business_day, issued_at, policy_version) VALUES
      ${Prisma.join(allocation.questions.map(q => Prisma.sql`(${allocation.userId}, ${q.questionSource}, ${q.questionId}, ${kind}, ${id}, ${allocation.businessDay}::date, ${allocation.issuedAt}, ${POLICY})`))}`);
  }
}
