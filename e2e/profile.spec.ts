import { test, expect } from '@playwright/test'

test('Email 與 GitHub 連結正確', async ({ page }) => {
  await page.goto('/#/profile')
  await expect(page.getByTestId('profile-email')).toHaveAttribute('href', 'mailto:a0981038610@gmail.com')
  await expect(page.getByTestId('profile-github')).toHaveAttribute('href', 'https://github.com/dtwebsite')
  await expect(page.getByTestId('profile-source')).toHaveAttribute('href', 'https://github.com/dtwebsite/resume-site')
})

test('不用點擊，所有技能組與標籤都直接顯示', async ({ page }) => {
  await page.goto('/#/profile')
  const box = page.getByTestId('badge-box')
  for (const id of ['backend', 'frontend', 'data', 'ops', 'test', 'ai']) {
    await expect(box.getByTestId('badge-' + id)).toBeVisible()
  }
  for (const skill of ['Laravel', 'Vue 3', 'MySQL', 'Docker', 'Playwright E2E', '多代理人派工']) {
    await expect(box.getByText(skill, { exact: true })).toBeVisible()
  }
})

test('桌機技能盒完整在舞台內，不用捲動', async ({ page, isMobile }) => {
  test.skip(!!isMobile, '桌機舞台限定')
  await page.goto('/#/profile')
  const stage = (await page.getByTestId('stage').boundingBox())!
  const box = (await page.getByTestId('badge-box').boundingBox())!
  expect(box.y + box.height).toBeLessThanOrEqual(stage.y + stage.height)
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
