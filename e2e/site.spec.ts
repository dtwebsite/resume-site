import { test, expect } from '@playwright/test'

const ROUTES = [
  '/',
  '/world',
  '/studio',
  '/profile',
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
