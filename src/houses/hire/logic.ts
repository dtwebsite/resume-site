export type Candidate = {
  id: string
  name: string
  skills: string[]
  languages: string[]
  years: number
}
export type Job = { id: string; title: string; required: string[]; baseCents: number }
export type Filter = { skills: string[]; languages: string[]; minYears: number }

export const ALL_SKILLS = ['Vue', 'PHP', 'SQL', 'Python', '設計', '測試']
export const ALL_LANGUAGES = ['中文', '英文', '日文']

/** 全為虛構人物 */
export const candidates: Candidate[] = [
  { id: 'c01', name: '林小森', skills: ['Vue', 'SQL'], languages: ['中文', '英文'], years: 3 },
  { id: 'c02', name: '陳阿橘', skills: ['PHP', 'SQL'], languages: ['中文'], years: 6 },
  { id: 'c03', name: '黃小雲', skills: ['設計', 'Vue'], languages: ['中文', '日文'], years: 2 },
  { id: 'c04', name: '張大海', skills: ['Python', 'SQL', '測試'], languages: ['中文', '英文'], years: 8 },
  { id: 'c05', name: '王小米', skills: ['測試'], languages: ['中文'], years: 1 },
  { id: 'c06', name: '李青禾', skills: ['Vue', 'PHP', 'SQL'], languages: ['中文', '英文', '日文'], years: 5 },
  { id: 'c07', name: '吳星野', skills: ['Python'], languages: ['英文'], years: 4 },
  { id: 'c08', name: '趙白露', skills: ['設計'], languages: ['中文', '英文'], years: 7 },
  { id: 'c09', name: '周北辰', skills: ['PHP', '測試'], languages: ['中文', '日文'], years: 3 },
  { id: 'c10', name: '鄭夏至', skills: ['Vue', '設計', '測試'], languages: ['中文', '英文'], years: 4 },
  { id: 'c11', name: '孫立冬', skills: ['SQL', 'Python'], languages: ['中文'], years: 10 },
  { id: 'c12', name: '何春分', skills: ['Vue'], languages: ['中文', '英文', '日文'], years: 0 },
]

export const jobs: Job[] = [
  { id: 'j1', title: '前端工程師', required: ['Vue', '設計'], baseCents: 3_000_000 },
  { id: 'j2', title: '後端工程師', required: ['PHP', 'SQL'], baseCents: 3_500_000 },
  { id: 'j3', title: '資料工程師', required: ['Python', 'SQL'], baseCents: 4_000_000 },
]

/** skills、languages 皆須「全部符合」；年資等於 minYears 也算 */
export function filterCandidates(list: Candidate[], f: Filter): Candidate[] {
  return list.filter(
    (c) =>
      f.skills.every((s) => c.skills.includes(s)) &&
      f.languages.every((l) => c.languages.includes(l)) &&
      c.years >= f.minYears,
  )
}

/** 虛構費率（分）：職缺基本費 + 每年資 100,000 分（上限 10 年）+ 每項符合的必備技能 200,000 分 */
export const YEAR_RATE_CENTS = 100_000
export const SKILL_BONUS_CENTS = 200_000
export function quote(c: Candidate, job: Job): number {
  const years = Math.min(Math.max(c.years, 0), 10)
  const matched = job.required.filter((s) => c.skills.includes(s)).length
  return job.baseCents + years * YEAR_RATE_CENTS + matched * SKILL_BONUS_CENTS
}
