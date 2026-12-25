import { test, expect } from '@playwright/test'

async function bookFirstFree(page: import('@playwright/test').Page) {
  const free = page.locator('[data-testid^="book-slot-"][data-booked="false"]').first()
  await expect(free).toBeVisible({ timeout: 20_000 })
  const testid = await free.getAttribute('data-testid')
  await free.click()
  await page.getByTestId('book-pay-btn').click()
  const slot = page.getByTestId(testid!)
  await expect(slot).toContainText('已預約')
  await expect(slot).toBeDisabled()
}

test('選教練與服務 → 點可用時段 → 付款 → 該格變已預約', async ({ page }) => {
  await page.goto('/#/house/book')
  await expect(page.getByTestId('book-brand')).toHaveText('晨光瑜珈工作室', { timeout: 20_000 })
  await page.getByTestId('book-coach').selectOption({ index: 1 })
  await page.getByTestId('book-service').selectOption({ index: 1 })
  await expect(page.getByTestId('book-package')).toHaveText('剩餘套票 2 次')
  await bookFirstFree(page)
  await expect(page.getByTestId('book-package')).toHaveText('剩餘套票 1 次')
  await expect(page.getByTestId('dialog')).toContainText('預約成功', { timeout: 5000 })
})

test('切換租戶後配色與服務名稱改變，無套票付單次價', async ({ page }) => {
  await page.goto('/#/house/book')
  await expect(page.getByTestId('book-brand')).toHaveText('晨光瑜珈工作室', { timeout: 20_000 })
  const before = await page.getByTestId('book-brand').evaluate((el) => getComputedStyle(el).color)
  await page.getByTestId('book-tenant-pet').click()
  await expect(page.getByTestId('book-brand')).toHaveText('毛毛星球美容院')
  const after = await page.getByTestId('book-brand').evaluate((el) => getComputedStyle(el).color)
  expect(after).not.toBe(before)
  await expect(page.getByTestId('book-service')).toContainText('全身洗護')
  await expect(page.getByTestId('book-pay')).toContainText('$800.00')
  await bookFirstFree(page)
})

test('手機寬度可完成預約', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/house/book')
  await expect(page.getByTestId('book-brand')).toBeVisible({ timeout: 20_000 })
  await bookFirstFree(page)
})
