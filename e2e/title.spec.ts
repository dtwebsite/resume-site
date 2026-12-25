import { test, expect } from '@playwright/test'
import { ageOn } from '../src/lib/age'
import { profile } from '../src/data/profile'

test('顯示 DENNIS 與 Lv.年齡', async ({ page }) => {
  await page.goto('/#/')
  await expect(page.getByTestId('title-name')).toHaveText('DENNIS')
  await expect(page.getByText(`Lv.${ageOn(profile.birthday, new Date())}`)).toBeVisible()
})

test('按 ↓ 再 Enter 前往 #/profile', async ({ page, isMobile }) => {
  test.skip(!!isMobile, '鍵盤操作桌機限定')
  await page.goto('/#/')
  // 等選單渲染並取得焦點後再送鍵，避免掛載前的按鍵被吃掉而游標仍在第一項
  await expect(page.getByTestId('menu')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/profile$/)
})

test('點「開始冒險」前往 #/world', async ({ page }) => {
  await page.goto('/#/')
  await page.getByTestId('menu-start').click()
  await expect(page).toHaveURL(/#\/world$/)
})

test('滑鼠移到「直接看代表作」dialog 文字改變', async ({ page, isMobile }) => {
  test.skip(!!isMobile, '滑鼠移入桌機限定')
  await page.goto('/#/')
  await expect(page.getByTestId('dialog')).toContainText('作品小鎮')
  await page.getByTestId('menu-studio').hover()
  await expect(page.getByTestId('dialog')).toContainText('AI Studio 研究所')
})

test('三個選項都在畫面內可點', async ({ page }) => {
  await page.goto('/#/')
  const vp = page.viewportSize()!
  for (const id of ['start', 'profile', 'studio']) {
    const box = await page.getByTestId(`menu-${id}`).boundingBox()
    expect(box).not.toBeNull()
    expect(box!.x).toBeGreaterThanOrEqual(0)
    expect(box!.x + box!.width).toBeLessThanOrEqual(vp.width)
    expect(box!.y + box!.height).toBeLessThanOrEqual(vp.height)
    expect(box!.height).toBeGreaterThanOrEqual(30)
  }
})

test('手機寬度無橫向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
  expect(overflow).toBe(false)
})
