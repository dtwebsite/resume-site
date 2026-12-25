import { test, expect } from '@playwright/test'

for (const route of ['world', 'studio', 'profile', 'house/inv']) {
  test('#/' + route + ' 看得到 nav-map', async ({ page }) => {
    await page.goto('/#/' + route)
    await expect(page.getByTestId('nav-map')).toBeVisible()
  })
}

test('不合法的作品屋 id 導回 #/world', async ({ page }) => {
  await page.goto('/#/house/xyz')
  await expect(page).toHaveURL(/#\/world$/)
  await expect(page.getByTestId('nav-map')).toBeVisible()
})

test('不存在的路徑導回 #/', async ({ page }) => {
  await page.goto('/#/not-exist')
  await expect(page).toHaveURL(/#\/$/)
})

test('桌機 stage 寬高比 1.6', async ({ page, isMobile }) => {
  test.skip(!!isMobile, '桌機限定')
  await page.goto('/#/world')
  const box = await page.getByTestId('stage').boundingBox()
  expect(box).not.toBeNull()
  expect(Math.abs(box!.width / box!.height - 1.6)).toBeLessThan(0.01)
})

test('視窗從 1440 縮到 390 後無橫向溢出', async ({ page, isMobile }) => {
  test.skip(!!isMobile, '桌機限定')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/#/world')
  await expect(page.getByTestId('stage')).toBeVisible()
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(page.getByTestId('stage')).toHaveCount(0)
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(overflow).toBe(false)
})
