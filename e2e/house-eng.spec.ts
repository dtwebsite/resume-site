import { test, expect } from '@playwright/test'

// 隱含前置條件：EngHouse 種子資料含 j3（45 天前開票、已開發票、未收款），
// 因此進頁面時欠款提醒必為亮起（count=1）。若種子資料改動，本 spec 需同步調整。

test.describe('工程派工看板', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#/house/eng')
    await expect(page.getByTestId('house-title')).toBeVisible({ timeout: 20_000 })
  })

  test('指派 → 完工 → 開發票，卡片逐欄移動', async ({ page }) => {
    const col = (s: string) => page.getByTestId(`eng-col-${s}`)
    const card = page.getByTestId('eng-card-j1')

    await expect(col('pending').getByTestId('eng-card-j1')).toBeVisible()

    await page.getByTestId('eng-worker-j1').selectOption('小河')
    await page.getByTestId('eng-assign-j1').click()
    await expect(col('working').getByTestId('eng-card-j1')).toBeVisible()
    await expect(col('pending').getByTestId('eng-card-j1')).toHaveCount(0)
    await expect(card).toContainText('工人：小河')

    await page.getByTestId('eng-complete-j1').click()
    await expect(col('done').getByTestId('eng-card-j1')).toBeVisible()
    await expect(col('working').getByTestId('eng-card-j1')).toHaveCount(0)
    await expect(page.getByTestId('eng-report-j1')).toBeVisible()

    await page.getByTestId('eng-invoice-j1').click()
    await expect(col('invoiced').getByTestId('eng-card-j1')).toBeVisible()
    await expect(col('done').getByTestId('eng-card-j1')).toHaveCount(0)
    await expect(card).toContainText('發票日：')
  })

  test('欠款提醒：種子 j3 逾 30 天未收款，提醒亮起', async ({ page }) => {
    await expect(page.getByTestId('eng-overdue-alert')).toHaveAttribute('data-active', 'true')
    await expect(page.getByTestId('eng-overdue-count')).toHaveText('1')
    await expect(page.getByTestId('eng-col-invoiced').getByTestId('eng-card-j3')).toContainText('逾期未收款')
  })
})
