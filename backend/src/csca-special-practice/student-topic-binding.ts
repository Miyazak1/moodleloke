import { verifiedMathBinding } from '../question-engine-plugin/verified-math-topic-binding';
import { isReservedForVerification } from './student-question-eligibility';

// Supply relationships only. Never rewrite a student's topic, history or mastery.
const pairs: Record<string, string> = {
  'physics-motion': 'P-MECH-001',
  'physics-force': 'P-MECH-002',
  'physics-momentum': 'P-MECH-003',
  'physics-work-energy': 'P-MECH-004',
  'physics-circular-gravity': 'P-MECH-005',
  'physics-harmonic-wave': 'P-MECH-006',
  'physics-electrostatic-field': 'P-EM-001',
  'physics-circuit': 'P-EM-002',
  'physics-magnetic': 'P-EM-003',
  'physics-electromagnetic-induction': 'P-EM-004',
  'physics-molecular-kinetic': 'P-THERM-001',
  'physics-ideal-gas': 'P-THERM-002',
  'physics-thermodynamics-first-law': 'P-THERM-003',
  'physics-geometric-optics': 'P-OPT-001',
  'physics-physical-optics': 'P-OPT-002',
  'physics-photoelectric-effect': 'P-MODERN-001',
  'physics-atomic': 'P-MODERN-002',
  'physics-nuclear': 'P-MODERN-003',
  'chemistry-classification-state': 'C-BASIC-001',
  'chemistry-notation-equation': 'C-BASIC-002',
  'chemistry-concentration-ph': 'C-BASIC-003',
  'chemistry-amount-calculation': 'C-BASIC-004',
  'chemistry-ideal-gas': 'C-BASIC-005',
  'chemistry-inorganic-properties': 'C-MATTER-001',
  'chemistry-organic-basic': 'C-MATTER-002',
  'chemistry-redox': 'C-MATTER-003',
  'chemistry-ion': 'C-MATTER-004',
  'chemistry-atomic-structure': 'C-THEORY-001',
  'chemistry-chemical-bonding': 'C-THEORY-002',
  'chemistry-equilibrium': 'C-THEORY-003',
  'chemistry-electrolyte-solution': 'C-THEORY-004',
  'chemistry-industrial-process': 'C-EXP-004'
};

const legacy = new Map(Object.entries(pairs).map(([old, code]) => [code, old]));
type Topic = { id: number; code: string; subject: string; syllabusVersion: string };

export function scienceCounterpart(code: string) {
  return legacy.get(code) ?? (Object.prototype.hasOwnProperty.call(pairs, code) ? pairs[code] : undefined);
}

// The legacy generator rotated questions by module. Its first two tags are
// headings, only the final tag describes the actual item.
const seedSkills: Record<string, string[]> = {
  'P-MECH-001':['速度公式'], 'P-MECH-002':['牛顿第二定律','惯性定律'], 'P-MECH-003':['动量'],
  'P-MECH-004':['功'], 'P-MECH-005':['圆周运动'], 'P-MECH-006':['波速','波长'],
  'P-EM-001':['电场力'], 'P-EM-002':['欧姆定律','并联电路'], 'P-EM-003':['安培力','洛伦兹力'], 'P-EM-004':['楞次定律'],
  'P-OPT-001':['平面镜','折射'], 'P-OPT-002':['干涉','偏振'],
  'P-THERM-001':['分子动理论','扩散'], 'P-THERM-002':['理想气体'], 'P-THERM-003':['热力学第一定律'],
  'P-MODERN-001':['光电效应','极限频率'], 'P-MODERN-002':['能级跃迁'], 'P-MODERN-003':['半衰期','质量亏损'],
  'C-BASIC-001':['物质分类','物质变化'], 'C-BASIC-002':['化学用语','方程式配平','化合价'], 'C-BASIC-003':['物质的量浓度','pH','稀释'],
  'C-BASIC-004':['物质的量'], 'C-BASIC-005':['理想气体','状态方程','气体压强'],
  'C-MATTER-001':['无机性质','金属性质'], 'C-MATTER-002':['有机基础','官能团','烯烃性质','同分异构'],
  'C-MATTER-003':['氧化还原','化合价变化','氧化剂'], 'C-MATTER-004':['离子反应','离子方程式','离子反应条件','离子检验'],
  'C-THEORY-001':['原子结构','周期律'], 'C-THEORY-002':['化学键'], 'C-THEORY-003':['化学平衡','反应速率','平衡移动','催化剂'],
  'C-THEORY-004':['电解质','溶液导电','弱电解质','强酸电离'], 'C-EXP-004':['工业流程']
};

const legacyHeading = /^【[^】]+】第\s*\d+\s*题[，,]\s*/;
export function legacyStem(prompt: string) {
  return legacyHeading.test(prompt) ? prompt.replace(legacyHeading, '').trim() : undefined;
}

export function legacyScienceItem(code: string, prompt: string, tags: unknown) {
  const stem = legacyStem(prompt);
  if (!/^(physics|chemistry)-/.test(code) || !stem) return undefined;
  const skill = Array.isArray(tags) ? tags.slice(2) : [];
  const canonical = pairs[code];
  const matches = canonical ? skill.length === 1 && seedSkills[canonical]?.includes(skill[0])
    : code === 'physics-thermal' && skill[0] === '热量' || Boolean(reviewedFacet(code,skill));
  return { stem, matches: Boolean(matches) };
}

export function compatibleScienceTopics(target: Topic, source: Topic) {
  if (source.subject !== target.subject || scienceCounterpart(target.code) !== source.code) return false;
  const canonical = legacy.has(source.code) ? source : target;
  return canonical.syllabusVersion === '2025'
    && canonical.subject === (canonical.code.startsWith('P-') ? 'physics' : 'chemistry');
}

// The mixed bank has five extra chemistry slots after the legacy pass. Reuse
// the planned host, never a new ID for a question drawn from the old syllabus.
export function diagnosticHosts<T extends Topic>(topics: T[]) {
  const byCode = new Map(topics.map(t => [t.code, t]));
  return topics.map(t => {
    if (t.subject !== 'chemistry' || !/^C-BASIC-00[1-5]$/.test(t.code)) return t;
    const host = byCode.get(legacy.get(t.code)!);
    return host && compatibleScienceTopics(host, t) ? host : t;
  });
}

// Use the same grouping for display and mixed planning. Only collapse
// one-to-one pairs; keep every id addressable for history and focus.
export function practiceGroup(t: Topic) {
  const code = Object.prototype.hasOwnProperty.call(pairs, t.code) && pairs[t.code];
  if (code && t.code.startsWith(t.subject + '-')) return code;
  if (t.subject === 'math' && t.code.startsWith('math-')) {
    const binding = verifiedMathBinding(t.code);
    if (!binding.prefix && binding.codes.length === 1) return binding.codes[0];
  }
  return /^[MPC]-/.test(t.code) && t.syllabusVersion !== '2025' ? t.code + '@' + t.syllabusVersion : t.code;
}

// Count equivalent dimensions once. Never add evidence from the other ID.
export function diagnosticDimensions<T extends Topic>(topics: T[], measured: Set<number>) {
  const selected = new Map<string, T>();
  for (const t of topics) {
    const group = practiceGroup(t);
    const current = selected.get(group);
    if (!current || (!measured.has(current.id) && measured.has(t.id))) selected.set(group, t);
  }
  return [...selected.values()];
}

// Broad topics need evidence from the particular mistake. Tags are exact,
// server-stored knowledge tags. General labels and conflicting tags fail closed.
const facets: Record<string, Record<string, string[]>> = {
  'physics-optics': { 'P-OPT-001': ['平面镜', '折射'], 'P-OPT-002': ['干涉', '偏振'] },
  'physics-thermal': { 'P-THERM-001': ['分子动理论', '扩散'], 'P-THERM-002': ['理想气体'], 'P-THERM-003': ['热力学第一定律'] },
  'physics-modern': { 'P-MODERN-001': ['光电效应', '极限频率'], 'P-MODERN-002': ['能级跃迁'], 'P-MODERN-003': ['半衰期', '质量亏损'] },
  'chemistry-experiment-application': {
    'C-EXP-001': ['实验安全', '仪器使用'], 'C-EXP-002': ['气体制备', '气体检验'], 'C-EXP-003': ['物质分离', '分离提纯'],
    'C-EXP-004': ['工业流程'], 'C-MATTER-001': ['无机性质', '金属性质'], 'C-MATTER-002': ['有机基础', '官能团', '烯烃性质', '同分异构'],
    'C-MATTER-004': ['离子检验']
  },
  'math-probability': {
    'M-PROB-001': ['对立事件', '组合', '排列', '古典概型', '独立事件', '并事件', '组合概率', '互斥事件'],
    'M-STAT-001': ['方差', '中位数', '众数', '均值'], 'M-STAT-002': ['正态分布']
  }
};

export function reviewedFacet(host: string, tags: unknown) {
  if (!Object.prototype.hasOwnProperty.call(facets, host) || !Array.isArray(tags)) return undefined;
  const matches = Object.entries(facets[host]).filter(([code, labels]) =>
    tags.includes(code) || labels.some(label => tags.includes(label)));
  return matches.length === 1 ? matches[0][0] : undefined;
}

// A broad historical practice entry can draw from explicitly tagged child
// questions. This is directional, and is not a group or a diagnostic alias.
export function practiceChildren(host: string): string[] {
  if (host === 'chemistry-experiment-application') return ['C-EXP-001', 'C-EXP-002', 'C-EXP-003'];
  if (host.startsWith('physics-') && Object.prototype.hasOwnProperty.call(facets, host)) {
    return Object.keys(facets[host]);
  }
  return [];
}

export function taggedPracticeChild(host: string, source: Topic, tags: unknown) {
  return source.syllabusVersion === '2025' && host.startsWith(source.subject + '-')
    && practiceChildren(host).includes(source.code)
    && Array.isArray(tags) && tags.length === 1 && tags[0] === source.code;
}

export function verificationSourceCodes(target: Pick<Topic, 'code' | 'subject'>, facet?: string) {
  if (Object.prototype.hasOwnProperty.call(facets, target.code)) {
    if (!facet || !Object.prototype.hasOwnProperty.call(facets[target.code], facet)
        || !target.code.startsWith(target.subject + '-')) return [];
    return [facet];
  }
  if (target.subject === 'math') {
    // The 2025 spatial geometry syllabus includes Cartesian coordinates.
    // Only the dedicated verification families below may bridge this narrower entry.
    if (target.code === 'math-coordinate-geometry') return ['M-GEO-002'];
    return verifiedMathBinding(target.code).codes.filter(c => c !== target.code);
  }
  const code = Object.prototype.hasOwnProperty.call(pairs, target.code) && pairs[target.code];
  return code ? [code] : [];
}

export function verificationMatchesTarget(target: Topic, row: {
  subject: string; topic: Topic; generationMetadata: unknown; reviewMetadata: unknown;
}, facet?: string) {
  const source = row.topic;
  if (row.subject !== target.subject || source.subject !== target.subject) return false;
  if (source.id === target.id) return true;
  if (source.syllabusVersion !== '2025' || !verificationSourceCodes(target, facet).includes(source.code)
      || !isReservedForVerification(row)) return false;
  const family = (row.generationMetadata as {taskFamily?: unknown} | null)?.taskFamily;
  if (facet && Object.prototype.hasOwnProperty.call(facets, target.code)) {
    return typeof family === 'string' && family.startsWith(source.code + '-');
  }
  if (target.subject !== 'math') return compatibleScienceTopics(target, source);
  if (target.code === 'math-coordinate-geometry') {
    return family === 'M-GEO-002-coordinate-plane' || family === 'M-GEO-002-coordinate-midpoint'
      || family === 'M-GEO-002-coordinate-distance';
  }
  if (target.code === 'math-solid-vector') return family === 'M-ALG-001-dot' || family === 'M-ALG-001-component';
  if (target.code === 'math-complex') return family === 'M-ALG-001-complex';
  return true;
}
