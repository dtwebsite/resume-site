# Resume Site

像素 RPG 風格的個人履歷網站：標題畫面、作品小鎮（七間「房子」各是一個去識別化的系統示範）、角色卡（履歷與冒險紀錄，可列印）、AI Studio 研究所。

線上版：https://dtwebsite.github.io/resume-site/

> 所有示範資料皆為**虛構**，不對應任何真實客戶、公司或個人資料。

## 技術

Vue 3、TypeScript、Vite、Pinia、vue-router（hash 模式）、Tailwind CSS；單元測試用 Vitest，E2E 用 Playwright（桌機 1440×900、手機 390×844）。字型只載入 latin 子集以控制體積（主 CSS、入口 JS 的 gzip 預算由 `tests/unit/bundle.test.ts` 檢查）。

## 執行方式

```bash
npm ci
npm run dev      # 開發伺服器
npm run verify   # 型別檢查 + build → 單元測試 → E2E
```

E2E 埠預設依工作目錄分散，可用環境變數 `E2E_PORT` 覆寫。

## 部署

推上 `main` 後由 GitHub Actions（`.github/workflows/deploy.yml`）跑單元測試、以 `VITE_BASE=/resume-site/` 建置，並部署到 GitHub Pages。

PDF 履歷（`dist/dennis-resume.pdf`）由 `npm run build:pdf` 產生：以 Playwright 的 Chromium 把 `#/resume` 的 A4 版面印成 PDF，角色卡的「下載 PDF 履歷」直接下載這個檔案。

## 由 ai-studio 派工製作

本站由 ai-studio 派工流程製作：需求先拆成工作單（T1…T16，計畫見 `docs/superpowers/plans/`，設計見 `docs/superpowers/specs/`），每張單由作者 agent 實作、審查員審查，合併前必須通過 `npm run verify`。每張工作單對應本 repo 的一筆 commit，可由 `git log` 查看整個製作過程。
