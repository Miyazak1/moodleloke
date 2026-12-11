import { BadRequestException } from '@nestjs/common';
import type { MathCell } from '../question-engine-plugin/verified-math143.adapter';

export const MATH_INITIAL_DIAGNOSTIC_POLICY = 'math143-initial-diagnostic-v1';
export const diagnosticDifficultyBand = (value: string) => /难|提高|挑战|hard/.test(value) ? 'hard' : /中|medium/.test(value) ? 'medium' : 'basic';
type Topic = { id: number; code: string; title: string; module: string | null; weight?: number };
export function buildMathInitialDiagnosticPlan(topics: Topic[], catalog: MathCell[], limit: number) {
  const codes = [...new Set(catalog.map(cell => cell.topicCode))];
  const missing = codes.filter(code => !topics.some(topic => topic.code === code));
  if (limit !== 20 || codes.length !== 12 || missing.length) throw new BadRequestException({ code: 'MATH_DIAGNOSTIC_BLUEPRINT_UNAVAILABLE', message: '数学诊断需要完整的十二个正式数学主题与二十题规划。', missingTopicCodes: missing });
  // Use the existing canonical syllabus rows, never count legacy aliases twice.
  const dimensions = topics.filter(topic => codes.includes(topic.code)).sort((a,b) => (b.weight ?? 1) - (a.weight ?? 1) || a.id - b.id);
  const bands = ['basic','medium','medium','hard','basic','medium','medium','hard','basic','medium','medium','hard','basic','medium','medium','hard','basic','medium','medium','basic'] as const;
  const plannedTopics = bands.map((band,index) => {
    const topic = dimensions[index % dimensions.length];
    if (!catalog.some(cell => cell.topicCode === topic.code && cell.difficulty === band && cell.scopes.length)) throw new BadRequestException({ code:'MATH_DIAGNOSTIC_SCOPE_UNAVAILABLE', topicCode:topic.code, difficulty:band });
    return { topicId:topic.id, code:topic.code, title:topic.title, module:topic.module, targetDifficulty:band === 'basic' ? '基础' : band === 'medium' ? '中等' : '较难', reason:'diagnostic_baseline' };
  });
  return { subject:'math' as const, plannedTopics, strategy:'diagnostic_baseline_balanced', roundSize:20,
    diagnosticBlueprint:{ policyVersion:MATH_INITIAL_DIAGNOSTIC_POLICY, topicCodes:dimensions.map(topic=>topic.code), difficultyCounts:{ basic:6,medium:10,hard:4 }, pluginId:'verified-math-1.43', kind:'initial_learning_diagnostic', studentCalibrated:false } };
}
export function mathInitialDiagnosticBlueprint(snapshot: unknown) {
  const value = (snapshot as { diagnosticBlueprint?: ReturnType<typeof buildMathInitialDiagnosticPlan>['diagnosticBlueprint'] } | null)?.diagnosticBlueprint;
  return value?.policyVersion === MATH_INITIAL_DIAGNOSTIC_POLICY ? value : undefined;
}
