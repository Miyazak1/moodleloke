import { BadRequestException, ServiceUnavailableException } from '@nestjs/common';
import { createHash, createHmac, timingSafeEqual } from 'crypto';
import { z } from 'zod';

const ReferenceSchema = z.object({
  v: z.literal(1), userId: z.number().int().positive(), kind: z.enum(['question', 'report']),
  roundId: z.number().int().positive(), roundVersion: z.number().int().positive(),
  questionLanguage: z.enum(['zh', 'en']), phase: z.enum(['question', 'review', 'report']),
  explanationLanguage: z.enum(['zh', 'en']).optional(),
  questionId: z.number().int().positive().optional(), questionSource: z.enum(['csca_question', 'special_practice']).optional(),
  questionVersion: z.number().int().positive().optional(),
  snapshot: z.object({ excerpt: z.string().max(2000).optional(), contentHash: z.string().regex(/^[a-f0-9]{64}$/).optional(), total: z.number().int().nonnegative().optional(), correct: z.number().int().nonnegative().optional(), wrong: z.number().int().nonnegative().optional(), unanswered: z.number().int().nonnegative().optional() }).strict()
}).strict().superRefine((value, ctx) => {
  if (value.kind === 'question' && (!value.questionId || !value.questionSource || !value.questionVersion || !value.snapshot.contentHash)) ctx.addIssue({ code: 'custom', message: 'Question identity missing' });
  if (value.kind === 'report' && (value.questionId || value.questionSource || value.questionVersion || value.phase !== 'report')) ctx.addIssue({ code: 'custom', message: 'Invalid report identity' });
});
export type FeedbackReference = z.infer<typeof ReferenceSchema>;
const digest = (payload: string, secret: string) => createHmac('sha256', secret).update('student-feedback-reference-v1:' + payload).digest('hex');

/** Hash visible prompt/options/figure/explanation; exclude answer keys, cookies and learner answers. */
export function feedbackQuestionSnapshot(question: { prompt: string; options: unknown; figure?: unknown; explanation?: string }) {
  return { excerpt: question.prompt.slice(0, 2000), contentHash: createHash('sha256').update(JSON.stringify([question.prompt, question.options, question.figure ?? null, question.explanation ?? null])).digest('hex') };
}
export function issueFeedbackReference(input: Omit<FeedbackReference, 'v'>): string | undefined {
  const secret = process.env.AUTH_SECRET;
  // Test hosts without authentication must not break ordinary question rendering.
  if (!secret) return undefined;
  const payload = Buffer.from(JSON.stringify({ v: 1, ...input })).toString('base64url');
  return `${payload}.${digest(payload, secret)}`;
}
export function verifyFeedbackReference(token: string, userId: number): FeedbackReference {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new ServiceUnavailableException({ code: 'FEEDBACK_UNAVAILABLE', message: '问题反馈暂不可用。' });
  const invalid = () => new BadRequestException({ code: 'FEEDBACK_REFERENCE_INVALID', message: '题目或报告关联已失效，请重新打开内容后提交反馈。' });
  const [payload, signature, extra] = token.split('.');
  if (extra || !payload || payload.length > 12000 || !/^[A-Za-z0-9_-]+$/.test(payload) || !/^[a-f0-9]{64}$/.test(signature ?? '')) throw invalid();
  if (!timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(digest(payload, secret), 'hex'))) throw invalid();
  let input: unknown;
  try { input = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')); } catch { throw invalid(); }
  const parsed = ReferenceSchema.safeParse(input);
  if (!parsed.success || parsed.data.userId !== userId) throw invalid();
  return parsed.data;
}
