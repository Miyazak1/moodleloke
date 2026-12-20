export type StudentChoiceQuestion = {
  questionType?: string | null;
  options?: unknown;
  correctAnswer?: string | null;
};

export type IndependentVerificationQuestionCandidate = StudentChoiceQuestion & {
  sourceType?: string | null;
  generationMetadata?: unknown;
  reviewMetadata?: unknown;
  localizations?: unknown;
};

export const verificationScopes = new Set(['independent_verification', 'intervention_verification', 'measurement']);

/** Reserve measurement stock before the student sees it in a practice or diagnostic round. */
export function isReservedForVerification(question: Pick<IndependentVerificationQuestionCandidate, 'reviewMetadata' | 'localizations' | 'generationMetadata'>) {
  const generation = recordFrom(question.generationMetadata);
  const reviews = [recordFrom(question.reviewMetadata), recordFrom(recordFrom(question.localizations)._reviewMetadata)];
  return verificationScopes.has(String(generation.targetUseCase ?? ''))
    || verificationScopes.has(String(recordFrom(generation.scope).targetUseCase ?? ''))
    || reviews.some(review => [review.publicationScope, recordFrom(review.externalImport).publicationScope]
      .some(scope => verificationScopes.has(String(scope ?? ''))));
}

type ChoiceOption = { id: string; text: string };

function choiceOptions(value: unknown): ChoiceOption[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
      const record = item as Record<string, unknown>;
      const id = String(record.id ?? '').trim();
      const text = String(record.text ?? '').trim();
      return id && text ? { id, text } : null;
    })
    .filter((item): item is ChoiceOption => Boolean(item));
}

/** Student-facing CSCA practice currently supports standard four-option single-choice questions only. */
export function isStandardStudentChoiceQuestion(question: StudentChoiceQuestion) {
  const questionType = String(question.questionType ?? '').trim().replaceAll('_', '-');
  if (questionType !== 'single-choice') return false;
  const options = choiceOptions(question.options);
  if (options.length !== 4) return false;
  if (new Set(options.map((option) => option.id)).size !== 4) return false;
  const correctAnswer = String(question.correctAnswer ?? '').trim();
  return Boolean(correctAnswer && options.some((option) => option.id === correctAnswer));
}

function recordFrom(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

/** A negative purpose restriction, not a grant of publication or review approval.
 * SpecialPractice preserves the existing external-import review envelope under
 * localizations; direct CSCA questions already carry it in reviewMetadata.
 */
export function isOrdinaryPracticeOnlyQuestion(question: IndependentVerificationQuestionCandidate) {
  const direct = recordFrom(question.reviewMetadata);
  const localizedReview = recordFrom(recordFrom(question.localizations)._reviewMetadata);
  const generation = recordFrom(question.generationMetadata);
  return [direct, localizedReview].some(review =>
    review.publicationScope === 'ordinary_practice_only' || recordFrom(review.externalImport).publicationScope === 'ordinary_practice_only')
    || [generation.targetUseCase, recordFrom(generation.scope).targetUseCase].includes('ordinary_practice_only');
}

/**
 * Public OER may be suitable for ordinary practice after structural checks,
 * while still being too weak for post-intervention measurement. Independent
 * verification requires an explicit human-content and answer recomputation
 * review instead of inferring trust from `approved` alone.
 */
export function isIndependentVerificationQuestion(question: IndependentVerificationQuestionCandidate) {
  if (isOrdinaryPracticeOnlyQuestion(question)) return false;
  if (['ai', 'verified_math_engine', 'math_reading_pilot'].includes(question.sourceType ?? '')) return false;
  if (!isStandardStudentChoiceQuestion(question)) return false;
  if (question.sourceType !== 'external_oer') return true;
  const externalReview = recordFrom(recordFrom(question.reviewMetadata).externalImport);
  const publicationScope = String(externalReview.publicationScope ?? '').trim();
  return externalReview.contentReviewed === true
    && externalReview.answerRecomputed === true
    && verificationScopes.has(publicationScope);
}
