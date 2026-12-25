export type Doc = { id: string; name: string; countries: string[] }
export type School = { id: string; name: string; docs: Doc[] }
export type Student = { id: string; name: string; nationality: string; educationCountry: string }

/** 回傳該學校依「學歷所在國家」需要的文件名稱；countries 為空代表所有國家都要。 */
export function requiredDocs(school: School, educationCountry: string): string[] {
  return school.docs
    .filter((d) => d.countries.length === 0 || d.countries.includes(educationCountry))
    .map((d) => d.name)
}

export const countries = ['甲國', '乙國', '丙國']

export const students: Student[] = [
  { id: 'a', name: '學生 A', nationality: '甲國', educationCountry: '甲國' },
  { id: 'b', name: '學生 B', nationality: '乙國', educationCountry: '甲國' },
  { id: 'c', name: '學生 C', nationality: '丙國', educationCountry: '乙國' },
]

export const schools: School[] = [
  {
    id: 's1',
    name: '星河大學',
    docs: [
      { id: 'passport', name: '護照影本', countries: [] },
      { id: 'transcript', name: '成績單', countries: [] },
      { id: 'apostille', name: '學歷文件公證認證', countries: ['乙國'] },
      { id: 'credential-a', name: '甲國學歷鑑定報告', countries: ['甲國'] },
    ],
  },
  {
    id: 's2',
    name: '遠嶺學院',
    docs: [
      { id: 'passport', name: '護照影本', countries: [] },
      { id: 'diploma', name: '畢業證書', countries: [] },
      { id: 'translation', name: '官方中文翻譯本', countries: ['乙國', '丙國'] },
    ],
  },
  {
    id: 's3',
    name: '海灣科技大學',
    docs: [
      { id: 'passport', name: '護照影本', countries: [] },
      { id: 'recommend', name: '推薦信', countries: [] },
      { id: 'credential-c', name: '丙國學歷驗證函', countries: ['丙國'] },
    ],
  },
]
