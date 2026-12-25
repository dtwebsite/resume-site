/** 金額一律以「分」的整數運算，避免浮點誤差 */
export function toCents(n: number): number {
  return Math.round(n * 100)
}

export function formatMoney(cents: number): string {
  const sign = cents < 0 ? '-' : ''
  const abs = Math.abs(Math.round(cents))
  const whole = Math.floor(abs / 100).toLocaleString('en-US')
  const frac = String(abs % 100).padStart(2, '0')
  return sign + '$' + whole + '.' + frac
}
