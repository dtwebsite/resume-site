import { defineConfig, devices } from '@playwright/test'

// E2E 跑在 build 後的靜態檔（vite preview），與實際部署一致。
// 埠依工作目錄雜湊分散（多個 worktree 並行跑 verify 不會互撞 4417），可用 E2E_PORT 覆寫。
function pickPort(): number {
  if (process.env.E2E_PORT) return Number(process.env.E2E_PORT)
  let h = 0
  for (const ch of process.cwd()) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return 4417 + (h % 500)
}
const port = pickPort()

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: `http://localhost:${port}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: `npx vite preview --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
