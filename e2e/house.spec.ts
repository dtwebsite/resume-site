import { test, expect } from '@playwright/test'
import { houseMeta, houseContent, type HouseId } from '../src/data/houses'

const ids = Object.keys(houseMeta) as HouseId[]

for (const id of ids) {
  test(`#/house/${id} 顯示名稱、虛構聲明與功能清單`, async ({ page }) => {
    await page.goto('/#/house/' + id)
    // 作品屋元件為 lazy chunk，冷啟動並行時首次載入可能超過預設 5 秒
    await expect(page.getByTestId('house-title')).toHaveText(houseMeta[id].name, { timeout: 20_000 })
    await expect(page.getByTestId('house-fictional')).toHaveText('示範資料皆為虛構')
    await page.getByTestId('house-features-toggle').click()
    await expect(page.getByTestId('house-feature')).toHaveCount(houseContent[id].features.length)
    await page.getByTestId('house-features-close').click()
    await expect(page.getByTestId('house-features-modal')).toHaveCount(0)
  })
}

test('回地圖按鈕到 #/world', async ({ page }) => {
  await page.goto('/#/house/inv')
  await page.getByTestId('back-to-map').click()
  await expect(page).toHaveURL(/#\/world$/)
})

test('#/house/xyz 導回 #/world', async ({ page }) => {
  await page.goto('/#/house/xyz')
  await expect(page).toHaveURL(/#\/world$/)
})
