// 把 #/resume 印成 A4 PDF，輸出到 dist/dennis-resume.pdf（需先 vite build）。
// 用與部署相同的 VITE_BASE 啟動 vite preview，再以 Playwright 的 Chromium 列印。
import { chromium } from '@playwright/test'
import { spawn } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'

const base = process.env.VITE_BASE ?? '/'
const port = Number(process.env.PDF_PORT ?? 4900 + Math.floor(Math.random() * 90))
const out = 'dist/dennis-resume.pdf'

if (!existsSync('dist/index.html')) {
  console.error('找不到 dist/index.html，請先 vite build')
  process.exit(1)
}

const server = spawn('npx', ['vite', 'preview', '--port', String(port), '--strictPort', '--bypass-lock'], {
  stdio: 'ignore',
  env: process.env,
})
const stop = () => server.kill('SIGTERM')

async function waitForServer(url, ms = 30_000) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    try {
      if ((await fetch(url)).ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error('vite preview 沒有在時限內啟動：' + url)
}

try {
  const root = `http://localhost:${port}${base}`
  await waitForServer(root)
  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.goto(root + '#/resume', { waitUntil: 'networkidle' })
  await page.getByTestId('print-resume').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.emulateMedia({ media: 'print' })
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true })
  await browser.close()
  console.log(`PDF 已產生：${out}（${Math.round(statSync(out).size / 1024)} KB）`)
} catch (e) {
  console.error(e)
  process.exitCode = 1
} finally {
  stop()
}
