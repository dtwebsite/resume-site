import { test, expect } from '@playwright/test'

test('勾選技能後卡片數減少；配對職缺顯示報價', async ({ page }) => {
  await page.goto('/#/house/hire')
  await expect(page.getByTestId('hire-card')).toHaveCount(12, { timeout: 20_000 })
  await page.getByTestId('hire-skill-Vue').check()
  await expect(page.getByTestId('hire-card')).toHaveCount(5)
  await page.getByTestId('hire-card').first().click()
  await page.getByTestId('hire-job-j1').click()
  await expect(page.getByTestId('hire-quote')).toContainText('$')
})

test('手機寬度可完成操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/house/hire')
  await page.getByTestId('hire-skill-Python').check({ timeout: 20_000 })
  await expect(page.getByTestId('hire-card')).toHaveCount(3)
  await page.getByTestId('hire-card').first().click()
  await page.getByTestId('hire-job-j3').click()
  await expect(page.getByTestId('hire-quote')).toBeVisible()
})
