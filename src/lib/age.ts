/** 足歲：生日 YYYY-MM-DD，以 today 的年月日計算 */
export function ageOn(birthday: string, today: Date): number {
  const [y, m, d] = birthday.split('-').map(Number)
  let age = today.getFullYear() - y
  const tm = today.getMonth() + 1
  const td = today.getDate()
  if (tm < m || (tm === m && td < d)) age--
  return age
}
