import { test, expect } from '@playwright/test'
import { houseContent } from '../src/data/houses'

const ids = ['studio', 'profile', 'inv', 'edu', 'eng', 'book', 'erp', 'hire', 'fix']

test('點報價發票系統 → dialog 含 oneLiner、進去看看到 #/house/inv；回小鎮計數 1/9', async ({ page }) => {
  await page.goto('/#/world')
  await page.getByTestId('world-building-inv').click()
  await expect(page.getByTestId('dialog')).toContainText(houseContent.inv.oneLiner)
  await page.getByTestId('world-enter').click()
  await expect(page).toHaveURL(/#\/house\/inv$/)
  await page.goto('/#/world')
  await expect(page.getByTestId('world-count')).toContainText('1 / 9')
})

test('依序點 9 棟 → 恭喜訊息；重新整理後計數保留', async ({ page }) => {
  await page.goto('/#/world')
  await expect(page.getByTestId('world-congrats')).toHaveCount(0)
  for (const id of ids) await page.getByTestId('world-building-' + id).click()
  await expect(page.getByTestId('world-count')).toContainText('9 / 9')
  await expect(page.getByTestId('world-congrats')).toBeVisible()
  await page.reload()
  await expect(page.getByTestId('world-count')).toContainText('9 / 9')
})

test('手機寬度只有地圖容器可橫捲、整頁不橫捲', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/world')
  await expect(page.getByTestId('world-list')).toBeVisible()
  const r = await page.evaluate(() => {
    const el = document.querySelector('[data-testid="world-map-scroll"]') as HTMLElement
    return {
      page: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      map: el.scrollWidth > el.clientWidth,
    }
  })
  expect(r.page).toBe(false)
  expect(r.map).toBe(true)
  await page.getByTestId('world-list-fix').click()
  await expect(page.getByTestId('world-enter')).toBeVisible()
})
