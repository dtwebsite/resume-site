import { describe, it, expect } from 'vitest'
import { requiredDocs, schools, students, type School } from '@/houses/edu/logic'

const school: School = {
  id: 'x',
  name: '測試學校',
  docs: [
    { id: 'all', name: '通用文件', countries: [] },
    { id: 'b', name: '乙國專屬', countries: ['乙國'] },
    { id: 'ab', name: '甲乙共用', countries: ['甲國', '乙國'] },
  ],
}

describe('requiredDocs', () => {
  it('countries 為空的文件對任何國家都要求', () => {
    for (const c of ['甲國', '乙國', '丙國', '不存在']) {
      expect(requiredDocs(school, c)).toContain('通用文件')
    }
  })
  it('指定國家的文件只對該國要求', () => {
    expect(requiredDocs(school, '乙國')).toEqual(['通用文件', '乙國專屬', '甲乙共用'])
    expect(requiredDocs(school, '甲國')).toEqual(['通用文件', '甲乙共用'])
    expect(requiredDocs(school, '丙國')).toEqual(['通用文件'])
  })
  it('國籍與學歷所在國家不同時以學歷所在國家為準', () => {
    const b = students.find((s) => s.nationality !== s.educationCountry)!
    expect(requiredDocs(schools[0], b.educationCountry)).not.toEqual(
      requiredDocs(schools[0], b.nationality),
    )
  })
})
