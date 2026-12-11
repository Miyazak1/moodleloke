import { BadRequestException, ConflictException, HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { createHash, randomUUID } from 'crypto';
import { z } from 'zod';
import { PrismaService } from '../prisma/prisma.service';
import { recordAdminAudit } from '../admin-audit/admin-audit-log';
import { verifyFeedbackReference } from './feedback-reference';

const Category = z.enum(['question', 'answer', 'translation', 'figure', 'operation', 'other']);
const Status = z.enum(['submitted', 'in_progress', 'resolved', 'cannot_reproduce', 'duplicate']);
const Create = z.object({ clientRequestId: z.string().uuid(), reference: z.string().max(12100).optional(), category: Category, description: z.string().trim().min(5).max(2000), uiLocale: z.string().regex(/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/).max(20) }).strict();
const Update = z.object({ expectedVersion: z.number().int().positive(), status: Status, response: z.string().trim().min(2).max(2000), duplicateOfId: z.string().uuid().optional() }).strict();
const Query = z.object({ cursor: z.string().uuid().optional(), status: Status.optional(), category: Category.optional() }).strict();
type FeedbackRow = { id: string; user_id: number; client_request_id: string; request_hash: string; target_kind: string; round_id: number | null; question_source: string | null; question_id: number | null; question_version: number | null; context: Prisma.JsonValue; ui_locale: string; question_language: string | null; category: string; description: string; status: string; public_response: string; duplicate_of_id: string | null; handled_by: number | null; version: number; created_at: Date; updated_at: Date };
function parse<T>(schema: z.ZodType<T>, value: unknown): T { const result = schema.safeParse(value); if (!result.success) throw new BadRequestException({ code: 'FEEDBACK_INPUT_INVALID', message: '请检查反馈类别、描述和关联信息。' }); return result.data; }
function present(row: FeedbackRow, admin = false) {
  return { id: row.id, targetKind: row.target_kind, roundId: row.round_id, questionSource: row.question_source, questionId: row.question_id, questionVersion: row.question_version, context: row.context, uiLocale: row.ui_locale, questionLanguage: row.question_language, category: row.category, description: row.description, status: row.status, response: row.public_response, version: row.version, createdAt: row.created_at.toISOString(), updatedAt: row.updated_at.toISOString(), ...(admin ? { userId: row.user_id, handledBy: row.handled_by, duplicateOfId: row.duplicate_of_id } : {}) };
}

@Injectable()
export class StudentFeedbackService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, body: unknown) {
    const input = parse(Create, body);
    const reference = input.reference ? verifyFeedbackReference(input.reference, userId) : null;
    const hash = createHash('sha256').update(JSON.stringify(input)).digest('hex');
    return this.prisma.$transaction(async tx => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(2147001300::int, ${userId}::int)`;
      const [existing] = await tx.$queryRaw<FeedbackRow[]>`SELECT * FROM student_feedback WHERE user_id=${userId} AND client_request_id=${input.clientRequestId}`;
      if (existing) {
        if (existing.request_hash !== hash) throw new ConflictException({ code: 'FEEDBACK_REQUEST_CONFLICT', message: '同一请求不能用于不同的反馈内容。' });
        return present(existing);
      }
      if (reference) {
        const round = await tx.cscaAdaptiveRound.findFirst({ where: { id: reference.roundId, session: { userId } }, include: { items: true } });
        if (!round || (reference.kind === 'report' && !round.submittedAt) || (reference.kind === 'question' && !round.items.some(item => item.questionId === reference.questionId && item.questionSource === reference.questionSource))) throw new NotFoundException('反馈关联内容不存在。');
      }
      const [rate] = await tx.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*) FROM student_feedback WHERE user_id=${userId} AND created_at > clock_timestamp() - interval '1 hour'`;
      if (Number(rate.count) >= 20) throw new HttpException({ code: 'FEEDBACK_RATE_LIMITED', message: '反馈提交较频繁，请稍后再试；已提交的反馈仍可查看。' }, 429);
      const context = reference ? { kind: reference.kind, roundId: reference.roundId, roundVersion: reference.roundVersion, phase: reference.phase, ...(reference.explanationLanguage ? { explanationLanguage: reference.explanationLanguage } : {}), snapshot: reference.snapshot } : { kind: 'general' };
      const rows = await tx.$queryRaw<FeedbackRow[]>(Prisma.sql`INSERT INTO student_feedback
        (id,user_id,client_request_id,request_hash,target_kind,round_id,question_source,question_id,question_version,context,ui_locale,question_language,category,description)
        VALUES (${randomUUID()},${userId},${input.clientRequestId},${hash},${reference?.kind ?? 'general'},${reference?.roundId ?? null},${reference?.questionSource ?? null},${reference?.questionId ?? null},${reference?.questionVersion ?? null},${JSON.stringify(context)}::jsonb,${input.uiLocale},${reference?.questionLanguage ?? null},${input.category},${input.description}) RETURNING *`);
      return present(rows[0]);
    });
  }

  async list(userId: number | null, query: unknown) {
    const input = parse(Query, query);
    const owner = userId ? Prisma.sql`user_id=${userId}` : Prisma.sql`TRUE`;
    let cursor = Prisma.sql`TRUE`;
    if (input.cursor) {
      const [row] = await this.prisma.$queryRaw<FeedbackRow[]>(Prisma.sql`SELECT * FROM student_feedback WHERE id=${input.cursor} AND ${owner}`);
      if (!row) throw new NotFoundException('反馈分页位置不存在。');
      cursor = Prisma.sql`(created_at,id)<(${row.created_at},${row.id})`;
    }
    const rows = await this.prisma.$queryRaw<FeedbackRow[]>(Prisma.sql`SELECT * FROM student_feedback WHERE ${owner} AND ${cursor}
      ${input.status ? Prisma.sql`AND status=${input.status}` : Prisma.empty} ${input.category ? Prisma.sql`AND category=${input.category}` : Prisma.empty}
      ORDER BY created_at DESC,id DESC LIMIT 21`);
    return { items: rows.slice(0,20).map(row => present(row, userId === null)), nextCursor: rows.length > 20 ? rows[19].id : null };
  }

  async get(userId: number | null, id: string) {
    if (!z.string().uuid().safeParse(id).success) throw new NotFoundException('反馈不存在。');
    const [row] = await this.prisma.$queryRaw<FeedbackRow[]>(Prisma.sql`SELECT * FROM student_feedback WHERE id=${id} ${userId ? Prisma.sql`AND user_id=${userId}` : Prisma.empty}`);
    if (!row) throw new NotFoundException('反馈不存在。');
    return present(row, userId === null);
  }

  async update(actorId: number, id: string, body: unknown) {
    if (!z.string().uuid().safeParse(id).success) throw new NotFoundException('反馈不存在。');
    const input = parse(Update, body);
    return this.prisma.$transaction(async tx => {
      // Serialize deduplication roots as well as targets; concurrent A->B/B->A
      // must never create a duplicate cycle.
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(2147001301::int, 1::int)`;
      const [before] = await tx.$queryRaw<FeedbackRow[]>`SELECT * FROM student_feedback WHERE id=${id} FOR UPDATE`;
      if (!before) throw new NotFoundException('反馈不存在。');
      if (before.version !== input.expectedVersion) throw new ConflictException({ code: 'FEEDBACK_VERSION_CONFLICT', message: '反馈已由其他管理员更新，请刷新后重试。' });
      if (input.status === 'duplicate') {
        const [children] = await tx.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*) FROM student_feedback WHERE duplicate_of_id=${id}`;
        const [root] = input.duplicateOfId ? await tx.$queryRaw<FeedbackRow[]>`SELECT * FROM student_feedback WHERE id=${input.duplicateOfId}` : [];
        if (Number(children.count) || !root || root.id === id || root.status === 'duplicate' || root.target_kind !== before.target_kind || root.question_id !== before.question_id || root.question_source !== before.question_source || root.question_version !== before.question_version || (before.target_kind === 'report' && root.round_id !== before.round_id)) throw new BadRequestException({ code: 'FEEDBACK_DUPLICATE_INVALID', message: '请选择同一内容和版本的原始反馈，不能关联自身或重复链。' });
      } else if (input.duplicateOfId) throw new BadRequestException('只有重复状态可以关联原始反馈。');
      const [row] = await tx.$queryRaw<FeedbackRow[]>(Prisma.sql`UPDATE student_feedback SET status=${input.status},public_response=${input.response},duplicate_of_id=${input.status === 'duplicate' ? input.duplicateOfId! : null},handled_by=${actorId},version=version+1,updated_at=clock_timestamp() WHERE id=${id} RETURNING *`);
      await recordAdminAudit(tx, { actorId, module: 'student_feedback', resourceType: 'student_feedback', resourceId: id, action: 'student_feedback.update', before: { status: before.status, version: before.version }, after: { status: row.status, version: row.version, duplicateOfId: row.duplicate_of_id } });
      return present(row, true);
    });
  }
}
