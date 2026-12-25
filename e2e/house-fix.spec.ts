import { test, expect } from '@playwright/test'

test('報案 → 派工 → 完工，長條圖對應類別 +1', async ({ page }) => {
  await page.goto('/#/house/fix')
  await expect(page.getByTestId('house-title')).toBeVisible({ timeout: 20_000 })
  await expect(page.getByTestId('fix-count-水電')).toHaveText('0')
  await page.getByTestId('fix-new-call').click()
  await page.getByTestId('fix-dispatch-c1').click()
  await expect(page.getByTestId('fix-status-c1')).toContainText('處理中（小河）')
  await page.getByTestId('fix-done-c1').click()
  await expect(page.getByTestId('fix-status-c1')).toContainText('已完工')
  await expect(page.getByTestId('fix-count-水電')).toHaveText('1')
  await expect(page.getByTestId('fix-count-電器')).toHaveText('0')
})
