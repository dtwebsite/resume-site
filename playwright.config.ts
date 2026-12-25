import { defineConfig, devices } from '@playwright/test'

// E2E 跑在 build 後的靜態檔（vite preview :4417），與實際部署一致
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4417', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: 'npx vite preview --port 4417 --strictPort',
    url: 'http://localhost:4417',
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
