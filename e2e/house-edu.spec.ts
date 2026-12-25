import { test, expect } from '@playwright/test'

test('切換學歷所在國家，學校 1 的文件清單改變', async ({ page }) => {
  await page.goto('/#/house/edu')
  await expect(page.getByTestId('house-title')).toBeVisible({ timeout: 20_000 })
  await page.getByTestId('edu-student-a').click()
  const list = page.getByTestId('edu-docs-s1')
  await expect(list).toContainText('甲國學歷鑑定報告')
  await expect(page.getByTestId('edu-count-s1')).toHaveText('需要 3 份文件')
  await page.getByTestId('edu-country-乙國').click()
  await expect(list).not.toContainText('甲國學歷鑑定報告')
  await expect(list).toContainText('學歷文件公證認證')
  await page.getByTestId('edu-country-丙國').click()
  await expect(list).not.toContainText('甲國學歷鑑定報告')
  await expect(page.getByTestId('edu-count-s1')).toHaveText('需要 2 份文件')
  await expect(page.getByTestId('dialog')).toContainText('學歷所在國家', { timeout: 10_000 })
})
