import { Prisma } from '@prisma/client';
import { verificationScopes } from './student-question-eligibility';

// Match isReservedForVerification in count/lookup queries. SQL NOT alone
// also hides legacy rows whose JSON path is NULL.
function publicPath(field: string, path: string[]) {
  return {
    OR: [
      { [field]: { path, equals: Prisma.AnyNull } },
      { NOT: { OR: [...verificationScopes].map(equals => ({ [field]: { path, equals } })) } }
    ]
  };
}

export const ordinaryQuestionWhere: Prisma.CscaQuestionWhereInput = {
  AND: [
    publicPath('generationMetadata', ['targetUseCase']),
    publicPath('generationMetadata', ['scope', 'targetUseCase']),
    publicPath('reviewMetadata', ['publicationScope']),
    publicPath('reviewMetadata', ['externalImport', 'publicationScope'])
  ]
};

export const ordinarySpecialWhere: Prisma.SpecialPracticeQuestionWhereInput = {
  AND: [
    publicPath('localizations', ['_reviewMetadata', 'publicationScope']),
    publicPath('localizations', ['_reviewMetadata', 'externalImport', 'publicationScope'])
  ]
};
