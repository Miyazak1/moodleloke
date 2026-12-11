import { createHash } from 'node:crypto';
import { diagnosticDifficultyBand, MATH_INITIAL_DIAGNOSTIC_POLICY } from './math-initial-diagnostic.policy';

export const MATH_ENGINE_SOURCE = 'verified_math_engine';
export function mathEngineIdentityKey(question: { generationMetadata?: unknown }): string | null {
  const metadata = question.generationMetadata as { scopeId?: unknown; mathIdentityHash?: unknown } | null;
  return typeof metadata?.scopeId === 'string' && typeof metadata.mathIdentityHash === 'string'
    ? `${metadata.scopeId}:${metadata.mathIdentityHash}` : null;
}
function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).sort(([left], [right]) => left.localeCompare(right)).map(([key, item]) => [key, canonical(item)]));
  return value;
}
type BoundQuestion = { prompt: string; options: unknown; correctAnswer?: string | null; explanation?: string | null; localizations?: unknown; generationMetadata?: unknown; reviewMetadata?: unknown; topicId?:number; designedDifficulty?:string };
export function mathEngineContentHash(question: BoundQuestion) {
  const metadata = question.generationMetadata as { localizations?: unknown } | null;
  return createHash('sha256').update(JSON.stringify(canonical([question.prompt, question.options, question.correctAnswer, question.explanation, question.localizations ?? metadata?.localizations ?? null]))).digest('hex');
}
export function isReadyMathEngineQuestion(question: BoundQuestion) {
  const metadata = question.generationMetadata as { practiceAdmission?: { version?: string; state?: string; contentHash?: string; scope?: string } } | null;
  const admission = metadata?.practiceAdmission;
  const publication = (question.reviewMetadata as { publication?: { state?: string; pluginId?: string; scope?: string } } | null)?.publication;
  return admission?.version === 'verified-math-practice-v1' && admission.state === 'ready'
    && publication?.state === 'published' && publication.pluginId === 'verified-math-1.43' && publication.scope === 'ordinary_practice_only'
    && admission.scope === 'ordinary_practice_only' && admission.contentHash === mathEngineContentHash(question);
}

/** Additive purpose qualification; ordinary publication alone never grants diagnostic use. */
export function isReadyInitialDiagnosticMathQuestion(question: BoundQuestion) {
  if (!isReadyMathEngineQuestion(question)) return false;
  const metadata = question.generationMetadata as { hostTopicCode?:string; initialDiagnosticAdmission?: { policyVersion?: string; state?: string; contentHash?: string; studentCalibrated?: boolean; topicId?:number; topicCode?:string; difficulty?:string } } | null;
  const admission = metadata?.initialDiagnosticAdmission;
  const publication = (question.reviewMetadata as { initialDiagnosticPublication?: { state?: string; policyVersion?: string; contentHash?: string } } | null)?.initialDiagnosticPublication;
  return admission?.policyVersion === MATH_INITIAL_DIAGNOSTIC_POLICY && admission.state === 'ready' && admission.studentCalibrated === false
    && admission.topicId === question.topicId && admission.topicCode === metadata?.hostTopicCode && Boolean(question.designedDifficulty) && admission.difficulty === diagnosticDifficultyBand(question.designedDifficulty!)
    && publication?.state === 'published' && publication.policyVersion === admission.policyVersion
    && admission.contentHash === mathEngineContentHash(question) && publication.contentHash === admission.contentHash;
}
