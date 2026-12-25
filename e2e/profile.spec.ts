import { test, expect } from '@playwright/test'

test('Email 與 GitHub 連結正確', async ({ page }) => {
  await page.goto('/#/profile')
  await expect(page.getByTestId('profile-email')).toHaveAttribute('href', 'mailto:a0981038610@gmail.com')
  await expect(page.getByTestId('profile-github')).toHaveAttribute('href', 'https://github.com/dtwebsite')
  await expect(page.getByTestId('profile-source')).toHaveAttribute('href', 'https://github.com/dtwebsite/resume-site')
})

test('點「AI 協作」徽章顯示多代理人派工', async ({ page }) => {
  await page.goto('/#/profile')
  await page.getByTestId('badge-ai').click()
  await expect(page.getByTestId('badge-detail')).toContainText('多代理人派工')
})

test('career 為空時看不到「冒險紀錄」', async ({ page }) => {
  await page.goto('/#/profile')
  await expect(page.getByText('冒險紀錄')).toHaveCount(0)
})

test('列印樣式只顯示 PrintResume', async ({ page }) => {
  // 合併閘門多 worker 並行時字型載入很慢，不等 load 事件、放寬逾時
  test.setTimeout(90_000)
  await page.goto('/#/profile', { waitUntil: 'domcontentloaded' })
  await page.emulateMedia({ media: 'print' })
  await expect(page.getByTestId('print-resume').getByRole('heading', { name: '技能' })).toBeVisible()
  await expect(page.getByTestId('badge-box')).toBeHidden()
})
