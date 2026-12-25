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
