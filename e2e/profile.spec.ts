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
  for (const skill of ['Laravel', 'Vue 3', 'MySQL / MariaDB', 'Docker', 'GCP / AWS / Linode', 'Playwright E2E', '多代理人派工']) {
    await expect(box.getByText(skill, { exact: true })).toBeVisible()
  }
})

test('桌機冒險紀錄與技能盒都完整在舞台內，不用捲動', async ({ page, isMobile }) => {
  test.skip(!!isMobile, '桌機舞台限定')
  await page.goto('/#/profile')
  const stage = (await page.getByTestId('stage').boundingBox())!
  for (const id of ['adventure-log', 'badge-box']) {
    const box = (await page.getByTestId(id).boundingBox())!
    expect(box.y + box.height, id).toBeLessThanOrEqual(stage.y + stage.height)
  }
  // 連視窗外框也要完整：舞台內的捲動容器不可以有可捲的內容
  const grid = page.getByTestId('profile-grid')
  const overflow = await grid.evaluate((el) => el.scrollHeight - el.clientHeight)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('冒險紀錄排在技能盒上方', async ({ page }) => {
  await page.goto('/#/profile')
  const log = (await page.getByTestId('adventure-log').boundingBox())!
  const skills = (await page.getByTestId('badge-box').boundingBox())!
  expect(log.y).toBeLessThan(skills.y)
})

test('每筆工作經歷顯示負責內容', async ({ page }) => {
  await page.goto('/#/profile')
  const log = page.getByTestId('adventure-log')
  await expect(log.locator('li').nth(0)).toContainText('submodule')
  await expect(log.locator('li').nth(1)).toContainText('前後端分離')
  await expect(log.locator('li').nth(2)).toContainText('金流')
  await expect(log.locator('li').nth(3)).toContainText('JavaScript')
})

const ADVENTURE = [
  ['KOHI STUDIO', '全端工程師', '2024-10 ～ 在職中'],
  ['創想知識股份有限公司', '網頁工程師', '2022-03 ～ 2024-09'],
  ['捷爾威資訊有限公司', 'PHP 後端工程師', '2017-07 ～ 2022-01'],
  ['川流資訊', '實習生', '2017-04 ～ 2017-07'],
  ['靜宜大學', '資訊工程學系 學士', '2013-10 ～ 2017-07'],
]

test('冒險紀錄顯示每一筆工作經歷與學歷', async ({ page }) => {
  await page.goto('/#/profile')
  const log = page.getByTestId('adventure-log')
  await log.scrollIntoViewIfNeeded()
  await expect(log).toBeVisible()
  for (const [org, role, period] of ADVENTURE) {
    await expect(log).toContainText(org)
    await expect(log).toContainText(role)
    await expect(log).toContainText(period)
  }
  // 最新一筆在最上面
  await expect(log.locator('li').first()).toContainText('KOHI STUDIO')
})

test('列印版也有工作經歷與學歷', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('/#/profile', { waitUntil: 'domcontentloaded' })
  await page.emulateMedia({ media: 'print' })
  const resume = page.getByTestId('print-resume')
  for (const [org, role] of ADVENTURE) {
    await expect(resume).toContainText(org)
    await expect(resume).toContainText(role)
  }
})

test('列印樣式只顯示 PrintResume', async ({ page }) => {
  // 合併閘門多 worker 並行時字型載入很慢，不等 load 事件、放寬逾時
  test.setTimeout(90_000)
  await page.goto('/#/profile', { waitUntil: 'domcontentloaded' })
  await page.emulateMedia({ media: 'print' })
  await expect(page.getByTestId('print-resume').getByRole('heading', { name: '技能' })).toBeVisible()
  await expect(page.getByTestId('badge-box')).toBeHidden()
})
