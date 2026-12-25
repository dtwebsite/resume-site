import { test, expect } from '@playwright/test'

const ROUTES = [
  '/',
  '/world',
  '/studio',
  '/profile',
  '/resume',
  '/house/inv',
  '/house/edu',
  '/house/eng',
  '/house/book',
  '/house/erp',
  '/house/hire',
  '/house/fix',
]

test('只用鍵盤：標題 → 角色卡 → Esc 回小鎮', async ({ page, isMobile }) => {
  test.skip(!!isMobile, '鍵盤操作桌機限定')
  await page.goto('/#/')
  await expect(page.getByTestId('menu')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/profile$/)
  await expect(page.getByTestId('profile-idno')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page).toHaveURL(/#\/world$/)
})

test('各路由無橫向溢出', async ({ page }) => {
  for (const r of ROUTES) {
    await page.goto('/#' + r)
    await page.waitForLoadState('networkidle')
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(overflow, `route ${r}`).toBe(false)
  }
})

// 桌機視窗小於 1280×800（常見 1366×768 筆電、窄視窗）時，舞台要縮放後完整置中在畫面內
for (const vp of [
  { width: 1366, height: 768 },
  { width: 1024, height: 900 },
]) {
  test(`${vp.width}×${vp.height} 舞台完整在畫面內且置中`, async ({ page, isMobile }) => {
    test.skip(!!isMobile, '桌機舞台限定')
    await page.setViewportSize(vp)
    await page.goto('/#/')
    const box = await page.getByTestId('stage').boundingBox()
    expect(box).not.toBeNull()
    const b = box!
    expect(b.x).toBeGreaterThanOrEqual(-0.5)
    expect(b.y).toBeGreaterThanOrEqual(-0.5)
    expect(b.x + b.width).toBeLessThanOrEqual(vp.width + 0.5)
    expect(b.y + b.height).toBeLessThanOrEqual(vp.height + 0.5)
    // 左右（或上下）留白相等
    expect(Math.abs(b.x - (vp.width - b.x - b.width))).toBeLessThanOrEqual(1)
    expect(Math.abs(b.y - (vp.height - b.y - b.height))).toBeLessThanOrEqual(1)
  })
}

test.describe('reducedMotion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('dialog 立即顯示全文', async ({ page }) => {
    await page.goto('/#/')
    // 標題畫面預設 dialog 文字含「作品小鎮」（見 title.spec.ts）；不等打字機
    await expect(page.getByTestId('dialog')).toContainText('作品小鎮', { timeout: 500 })
  })
})

test('全站沒有 console error', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(String(e)))
  for (const r of ROUTES) {
    await page.goto('/#' + r)
    await page.waitForLoadState('networkidle')
  }
  expect(errors).toEqual([])
})
