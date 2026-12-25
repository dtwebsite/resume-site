import { test, expect } from '@playwright/test'

test('點格子售出 → 數量減 1、紀錄多一筆；賣到低庫存出現警示', async ({ page }) => {
  await page.goto('/#/house/erp')
  await page.getByTestId('erp-slot-RING-01').click({ timeout: 20_000 })
  await page.getByTestId('erp-sell').click()
  await expect(page.getByTestId('erp-qty-RING-01')).toHaveText('3')
  await expect(page.getByTestId('erp-movement-count')).toHaveText('1')
  await expect(page.getByTestId('erp-low-RING-01')).toHaveCount(0)
  await page.getByTestId('erp-sell').click()
  await expect(page.getByTestId('erp-qty-RING-01')).toHaveText('2')
  await expect(page.getByTestId('erp-low-RING-01')).toBeVisible()
})

test('轉訂製單後出現訂製單項目', async ({ page }) => {
  await page.goto('/#/house/erp')
  await page.getByTestId('erp-slot-EAR-03').click({ timeout: 20_000 })
  await page.getByTestId('erp-custom').click()
  await expect(page.getByTestId('erp-custom-item')).toHaveCount(1)
  await expect(page.getByTestId('erp-qty-EAR-03')).toHaveText('5')
})

test('手機寬度可售出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/house/erp')
  await page.getByTestId('erp-slot-PEND-05').click({ timeout: 20_000 })
  await page.getByTestId('erp-sell').click()
  await expect(page.getByTestId('erp-qty-PEND-05')).toHaveText('4')
})
