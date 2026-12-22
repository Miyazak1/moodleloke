import type { AdaptiveMasteryTopic, AdaptiveRoundReport } from './api-types';
import { CSCA_PRACTICE_TOPIC_LABELS } from '../content/localized/csca-subjects';

const ALIASES: Record<string, string> = {
  'M-SET-001': 'math-set', 'M-INEQ-001': 'math-inequality', 'M-FUNC-001': 'math-function', 'M-FUNC-002': 'math-function-basic',
  'M-CALC-001': 'math-calculus', 'M-SEQ-001': 'math-sequence', 'M-GEO-001': 'math-plane-geometry', 'M-GEO-002': 'math-solid-geometry',
  'P-MECH-001': 'physics-motion', 'P-MECH-002': 'physics-force', 'P-MECH-003': 'physics-momentum',
  'P-MECH-004': 'physics-work-energy', 'P-MECH-005': 'physics-circular-gravity', 'P-MECH-006': 'physics-harmonic-wave',
  'P-EM-001': 'physics-electrostatic-field', 'P-EM-002': 'physics-circuit', 'P-EM-003': 'physics-magnetic', 'P-EM-004': 'physics-electromagnetic-induction',
  'P-THERM-001': 'physics-molecular-kinetic', 'P-THERM-002': 'physics-ideal-gas', 'P-THERM-003': 'physics-thermodynamics-first-law',
  'P-OPT-001': 'physics-geometric-optics', 'P-OPT-002': 'physics-physical-optics',
  'P-MODERN-001': 'physics-photoelectric-effect', 'P-MODERN-002': 'physics-atomic', 'P-MODERN-003': 'physics-nuclear',
  'C-BASIC-001': 'chemistry-classification-state', 'C-BASIC-002': 'chemistry-notation-equation',
  'C-BASIC-003': 'chemistry-concentration-ph', 'C-BASIC-004': 'chemistry-amount-calculation', 'C-BASIC-005': 'chemistry-ideal-gas',
  'C-MATTER-001': 'chemistry-inorganic-properties', 'C-MATTER-002': 'chemistry-organic-basic', 'C-MATTER-003': 'chemistry-redox', 'C-MATTER-004': 'chemistry-ion',
  'C-THEORY-001': 'chemistry-atomic-structure', 'C-THEORY-002': 'chemistry-chemical-bonding', 'C-THEORY-003': 'chemistry-equilibrium', 'C-THEORY-004': 'chemistry-electrolyte-solution',
  'C-EXP-001': 'chemistry-laboratory-safety', 'C-EXP-002': 'chemistry-gas-preparation', 'C-EXP-003': 'chemistry-separation-purification', 'C-EXP-004': 'chemistry-industrial-process'
};
const CANONICAL: Record<string, [string, string]> = {
  'M-PROB-001': ['Classical probability and counting', 'Xác suất cổ điển và phép đếm'],
  'M-ALG-001': ['Vectors and complex numbers', 'Vectơ và số phức'],
  'M-STAT-001': ['Statistical characteristics of data', 'Đặc trưng thống kê của dữ liệu'],
  'M-STAT-002': ['Normal distribution', 'Phân phối chuẩn']
};
const han = (value: string) => /[\u3400-\u9fff]/.test(value);
const TITLE_CODES: Record<string, string> = {
  '函数': 'math-function', '函数的概念与性质': 'math-function', '基本初等函数': 'math-function-basic',
  '立体几何': 'math-solid-geometry', '空间几何': 'math-solid-geometry', '平面解析几何': 'math-plane-geometry',
  '向量': 'math-solid-vector', '复数': 'math-complex', '空间直角坐标系': 'math-coordinate-geometry',
  '数列': 'math-sequence', '导数与微积分': 'math-calculus', '导数与微积分初步': 'math-calculus',
  '概率与统计': 'math-probability', '古典概型与概率计算': 'M-PROB-001', '集合': 'math-set',
  '集合的定义、运算及表示方法': 'math-set', '不等式': 'math-inequality', '不等式的基本性质与解法': 'math-inequality',
  '向量与复数': 'M-ALG-001', '数据的数字特征': 'M-STAT-001', '正态分布的基本概念': 'M-STAT-002'
};

export function practiceTopicChoices(topics: AdaptiveMasteryTopic[], selected: number | null) {
  const choices = new Map<string, AdaptiveMasteryTopic>();
  for (const item of topics) {
    const group = item.practiceGroup || item.code;
    const previous = choices.get(group);
    if (!previous || item.topicId === selected || (previous.topicId !== selected &&
        (item.lastPracticedAt ?? '') > (previous.lastPracticedAt ?? ''))) choices.set(group, item);
  }
  return [...choices.values()];
}

export function practiceTopicTitle(code: string, title: string, locale: string) {
  if (locale === 'zh-CN' || locale === 'zh' || !han(title)) return title;
  const labels = CSCA_PRACTICE_TOPIC_LABELS[locale === 'vi' ? 'vi' : 'en'] ?? {};
  const key = ALIASES[code] ?? TITLE_CODES[title] ?? code;
  if (CANONICAL[key]) return CANONICAL[key][locale === 'vi' ? 1 : 0];
  return labels[key] ?? (han(code) || !code ? (locale === 'vi' ? 'Chủ đề học tập' : 'Learning topic') : code);
}

export function presentAdaptiveReport(report: AdaptiveRoundReport, locale?: string): AdaptiveRoundReport {
  if (!locale || locale === 'zh' || locale === 'zh-CN') return report;
  const vi = locale === 'vi';
  const decision = report.learningDecision;
  const headings = {
    needs_review: vi ? 'Ôn lại điểm yếu của lượt này' : 'Review the weak points from this round',
    needs_verification: vi ? 'Đã tiến bộ, vẫn cần xác minh độc lập' : 'Improving; independent verification is still needed',
    building: vi ? 'Tiếp tục tích lũy bằng chứng học tập' : 'Continue building reliable learning evidence',
    verified_mastery: vi ? 'Bằng chứng cho thấy mức độ nắm vững ổn định' : 'Evidence supports stable mastery'
  };
  const nextCopy = {
    review_mistakes: vi ? ['Ôn lại câu sai', 'Xem lại lỗi sai và cách làm đúng trước khi xác minh bằng câu mới.'] : ['Review this round’s mistakes', 'Review the mistakes and correct reasoning before independent verification with new questions.'],
    targeted_practice: vi ? ['Bắt đầu xác minh độc lập', 'Tự làm câu mới cùng chủ đề để kiểm tra mức độ hiểu.'] : ['Start independent verification', 'Use new questions on the same topic to verify independent understanding.'],
    delayed_verification: vi ? ['Chờ xác minh giãn cách', 'Xác minh lại khi đến hạn để tránh nhầm trí nhớ ngắn hạn với nắm vững.'] : ['Wait for spaced verification', 'Verify again when due so short-term memory is not mistaken for stable mastery.'],
    continue_practice: vi ? ['Tiếp tục luyện tập', 'Luyện câu mới để tích lũy bằng chứng học tập.'] : ['Continue practice', 'Use new questions to build further learning evidence.'],
    broaden_coverage: vi ? ['Mở rộng chủ đề', 'Tiếp tục luyện tập ở các chủ đề khác.'] : ['Broaden topic coverage', 'Continue practice across other topics.']
  };
  return { ...report,
    weakTopics: report.weakTopics.map(topic => ({ ...topic, title: practiceTopicTitle(topic.code, topic.title, locale) })),
    items: report.items.map(item => ({ ...item, topicTitle: practiceTopicTitle(item.topicCode, item.topicTitle, locale) })),
    ...(decision ? { learningDecision: { ...decision,
      headline: han(decision.headline) ? headings[decision.status] : decision.headline,
      explanation: han(decision.explanation) ? nextCopy[decision.nextStep.type][1] : decision.explanation,
      topics: decision.topics.map(topic => ({ ...topic, title: practiceTopicTitle(topic.code, topic.title, locale),
        reasons: topic.reasons.map(reason => han(reason) ? headings[topic.status] : reason) })),
      nextStep: { ...decision.nextStep,
        label: han(decision.nextStep.label) ? nextCopy[decision.nextStep.type][0] : decision.nextStep.label,
        reason: han(decision.nextStep.reason) ? nextCopy[decision.nextStep.type][1] : decision.nextStep.reason }
    } } : {})
  };
}
