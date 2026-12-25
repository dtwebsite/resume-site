import { test, expect } from '@playwright/test'

test('報價轉發票 → 收訂金 → 收齊餘額，打倒帳單怪', async ({ page }) => {
  await page.goto('/#/house/inv')
  await expect(page.getByTestId('inv-due')).toHaveText('$26,600.00', { timeout: 20_000 })
  await page.getByTestId('inv-to-invoice').click()
  await expect(page.getByTestId('inv-doc-title')).toHaveText('發票')
  await page.getByTestId('inv-deposit').click()
  await expect(page.getByTestId('inv-due')).toHaveText('$21,600.00')
  await page.getByTestId('inv-pay-rest').click()
  await expect(page.getByTestId('inv-due')).toHaveText('$0.00')
  await expect(page.getByTestId('inv-hp-bar')).toHaveCSS('width', '0px')
  await expect(page.getByTestId('inv-defeated')).toBeVisible()
  await expect(page.getByTestId('dialog')).toContainText('打倒', { timeout: 5000 })
})

test('付款後切換折扣為 disabled', async ({ page }) => {
  await page.goto('/#/house/inv')
  await expect(page.getByTestId('inv-toggle-discount')).toBeEnabled({ timeout: 20_000 })
  await page.getByTestId('inv-toggle-discount').click()
  await expect(page.getByTestId('inv-total')).toHaveText('$26,220.00')
  await page.getByTestId('inv-to-invoice').click()
  await page.getByTestId('inv-deposit').click()
  await expect(page.getByTestId('inv-toggle-discount')).toBeDisabled()
})

test('打字中連點指令不重複收款', async ({ page }) => {
  await page.goto('/#/house/inv')
  await page.getByTestId('inv-to-invoice').click({ timeout: 20_000 })
  const dep = page.getByTestId('inv-deposit')
  await dep.click()
  await dep.click()
  await dep.click()
  await expect(page.getByTestId('inv-due')).toHaveText('$21,600.00')
  await expect(page.getByTestId('inv-receipt-count')).toHaveText('收據 1 張')
  await page.getByTestId('inv-pay-rest').dblclick()
  await expect(page.getByTestId('inv-receipt-count')).toHaveText('收據 2 張')
  await expect(page.getByTestId('inv-due')).toHaveText('$0.00')
})

test('手機寬度可完成操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/house/inv')
  await page.getByTestId('inv-to-invoice').click({ timeout: 20_000 })
  await page.getByTestId('inv-deposit').click()
  await page.getByTestId('inv-pay-rest').click()
  await expect(page.getByTestId('inv-defeated')).toBeVisible()
})
