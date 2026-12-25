import { test, expect } from '@playwright/test'

test('連按 ▼ 6 次 → 自動合併站點亮、log 含 385 passed 與 3f3f415', async ({ page }) => {
  await page.goto('/#/studio')
  for (let i = 0; i < 6; i++) await page.getByTestId('studio-next').click()
  await expect(page.getByTestId('studio-station-5')).toHaveAttribute('data-lit', 'true')
  await expect(page.getByTestId('studio-log')).toContainText('385 passed')
  await expect(page.getByTestId('studio-log')).toContainText('3f3f415')
  await expect(page.getByTestId('studio-why')).toBeVisible()
})

test('打字中連點 ▼ 10 次 → 不超過第 6 步、不報錯', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/#/studio')
  for (let i = 0; i < 10; i++) await page.getByTestId('studio-next').click({ force: true })
  const n = Number(await page.getByTestId('studio-step').textContent())
  expect(n).toBeGreaterThanOrEqual(1)
  expect(n).toBeLessThanOrEqual(6)
  expect(errors).toEqual([])
})

test('走完 6 步 → 成果視窗顯示三項數字與派工製作連結', async ({ page }) => {
  await page.goto('/#/studio')
  await expect(page.getByTestId('studio-finale')).toHaveCount(0)
  for (let i = 0; i < 6; i++) await page.getByTestId('studio-next').click()
  const finale = page.getByTestId('studio-finale')
  await expect(finale).toBeVisible()
  const expected = [
    ['派工完成工作單', '1,121 張'],
    ['涵蓋專案', '19 個'],
    ['第二大腦經驗記憶', '743 條'],
  ]
  await expect(page.locator('[data-testid^="studio-stat-"]')).toHaveCount(expected.length)
  for (const [label, value] of expected) {
    await expect(finale).toContainText(label)
    await expect(finale).toContainText(value)
  }
  const link = page.getByTestId('studio-built-by')
  await expect(link).toHaveText('這個網站由 ai-studio 派工製作')
  await expect(link).toHaveAttribute('href', 'https://github.com/dtwebsite/resume-site/commits/main')
})

test('「重來」回到第 0 步', async ({ page }) => {
  await page.goto('/#/studio')
  await page.getByTestId('studio-next').click()
  await page.getByTestId('studio-next').click()
  await page.getByTestId('studio-restart').click()
  await expect(page.getByTestId('studio-step')).toHaveText('0')
  await expect(page.getByTestId('studio-station-1')).toHaveAttribute('data-lit', 'false')
})

test('手機寬度無橫向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/studio')
  await expect(page.getByTestId('studio-next')).toBeVisible()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(overflow).toBe(false)
})
