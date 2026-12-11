import type { CscaExamSchedule, CscaExamSubject } from './csca-exam';

function validDay(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function nextCscaWindow(schedule: Pick<CscaExamSchedule, 'nextExamDate'>, locale: string, now = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const confirmed = validDay(schedule.nextExamDate) && schedule.nextExamDate >= today;
  return {
    confirmed,
    label: confirmed ? new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${schedule.nextExamDate}T00:00:00Z`))
      : locale === 'zh-CN' ? '待官方公布' : locale === 'vi' ? 'Chờ thông báo chính thức' : 'Awaiting official announcement'
  };
}

const TEXT: Record<string, [string, string]> = {
  '请查看官方考试安排': ['Check the official examination schedule', 'Xem lịch thi chính thức'],
  '2026年起每年5次：1月、3月、4月、6月、12月': ['Check the official examination schedule', 'Xem lịch thi chính thức'],
  '在线机考': ['Computer-based examination', 'Thi trên máy tính'],
  '按科目分时段完成': ['Separate sessions for each subject', 'Mỗi môn có một ca thi riêng'],
  '单科报名': ['One subject', 'Một môn'], '两科及以上': ['Two or more subjects', 'Từ hai môn trở lên'],
  '中文或英文': ['Chinese or English', 'Tiếng Trung hoặc tiếng Anh'], '仅中文': ['Chinese only', 'Chỉ tiếng Trung'],
  '代数与函数': ['Algebra and functions', 'Đại số và hàm số'], '解析几何': ['Analytic geometry', 'Hình học giải tích'],
  '概率与统计': ['Probability and statistics', 'Xác suất và thống kê'], '力学': ['Mechanics', 'Cơ học'],
  '电磁学': ['Electromagnetism', 'Điện từ học'], '热学与光学': ['Thermal physics and optics', 'Nhiệt học và quang học'],
  '物质结构': ['Structure of matter', 'Cấu trúc vật chất'], '化学反应原理': ['Chemical reactions', 'Nguyên lý phản ứng hóa học'],
  '有机化学基础': ['Organic chemistry basics', 'Cơ sở hóa học hữu cơ']
};

export function examText(value: string | undefined, locale: string) {
  if (!value) return locale === 'zh-CN' ? '请查看官方说明' : locale === 'vi' ? 'Xem thông tin chính thức' : 'Check official information';
  if (locale === 'zh-CN' || !/[\u3400-\u9fff]/.test(value)) return value;
  if (TEXT[value]) return TEXT[value][locale === 'vi' ? 1 : 0];
  const count = /^(\d+)道选择题$/.exec(value);
  if (count) return locale === 'vi' ? `${count[1]} câu trắc nghiệm` : `${count[1]} multiple-choice questions`;
  // An untranslated CMS fallback is not a translation. Use an honest localized
  // reference instead of exposing Chinese or guessing its meaning.
  return locale === 'vi' ? 'Xem thông tin chính thức' : 'Check official information';
}

export function examSubject(schedule: CscaExamSchedule, subject: 'math' | 'physics' | 'chemistry'): CscaExamSubject | undefined {
  const names = { math: /数学|mathematics|^math$/i, physics: /物理|physics/i, chemistry: /化学|chemistry/i };
  return schedule.subjects.find(row => names[subject].test(row.name.trim()));
}

export function verifiedExamDate(value: string, locale: string, now = new Date()): string | null {
  if (!validDay(value) || value > now.toISOString().slice(0, 10)) return null;
  return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));
}

export function officialCscaUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && ['csca.cn', 'www.csca.cn'].includes(url.hostname) && !url.username && !url.password) return url.href;
  } catch { /* Fall back to the known official information page. */ }
  return 'https://csca.cn/about/examintro';
}
