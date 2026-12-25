# Dennis 互動履歷網站 實作計畫

> **For agentic workers:** 本計畫由 ai-studio 派工執行：每個 Task 是一張工作單（ref 即 T 編號），依 `depends_on` 順序派出。作者只做自己那張單；Interfaces 區塊是與其他單的約定，名稱與型別不可自行更改。Steps 用 checkbox（`- [ ]`）。

**Goal:** 做出設計文件描述的像素冒險風互動履歷網站，5 種場景、7 間可操作作品屋，桌機與手機都能玩。

**Architecture:** 純前端 SPA。T1 建好共用 UI 元件、路由與每個場景的空殼檔，之後每張單只替換自己的檔案，平行開發不互踩。業務邏輯（金額、文件判斷、時段、庫存）放 `logic.ts` 純函式並寫單元測試；畫面用 E2E 驗。

**Tech Stack:** Vue 3（`<script setup lang="ts">`）、Vite 8、Vue Router 4（hash）、Pinia 3、Tailwind 3、Vitest 5 + @vue/test-utils、Playwright 1.62.1。

**Spec:** `docs/superpowers/specs/2026-12-25-resume-site-design.md`（每張單先讀相關章節）。視覺草稿的配色、版面以設計文件 §5、§6 文字為準。

## Global Constraints

- 所有畫面文字為繁體中文書面語（台灣用語），不可用簡體、不可用粵語口語。
- 配色只用設計文件 §5 列的色票（Tailwind 已設 `grass` `tree` `path` `water` `roof.*` `ink` `hilite` `win.*`）。
- 美術全部原創 inline SVG 像素圖（`<svg class="pixel">`，crispEdges），**不可**使用寶可夢或任何既有遊戲的角色、圖像、名稱；不加圖片檔。
- 不得出現任何真實客戶名稱、品牌、網址、人名、地址；假資料一律虛構。作品屋角落顯示「示範資料皆為虛構」。
- 個人資料只從 `src/data/profile.ts` 讀；作品內容只從 `src/data/houses.ts` 讀；不在元件裡寫死。
- 年齡／Lv 以 `ageOn(profile.birthday, new Date())` 計算，不寫死數字。
- 金額以「分」為整數計算，顯示一律兩位小數（`formatMoney`）。
- 可點擊的東西一律是 `<button>` 或 `<a>`，有可讀文字或 `aria-label`。
- 桌機 1440×900、手機 390×844 都不可出現橫向捲軸；手機上按鈕至少 40×40px、文字至少 14px。
- `prefers-reduced-motion: reduce` 時不做打字機與移動動畫。
- 不新增 runtime 依賴（dependencies）；devDependencies 也盡量不加。
- `npm run verify`（= `scripts/verify.sh`）必須通過才算完成。每張單的 E2E 放 `e2e/<場景>.spec.ts`，單元測試放 `tests/unit/`。
- 不改 `scripts/verify.sh`、`playwright.config.ts`、`.aistudio/`，除非單上明寫。

## Review Focus

1. **連點**：對話打字中、劇情推進中連續快速點擊／連按 Enter → 狀態只前進一步、不跳步、不錯亂（T1 DialogBox、T5 劇情、T8 對戰各有測試）。
2. **壞網址**：直接開 `#/house/xyz` 或不存在路徑 → 導回小鎮（`/world`），不出現空白頁（T1、T7 測試）。
3. **localStorage 壞掉**：值不是合法 JSON 或被瀏覽器禁用 → 進度從空開始，網站照常運作（T1 測試）。
4. **轉向／縮放**：場景開著時視窗從桌機寬度縮到手機寬度 → 版面切換、無橫向溢出（T1 SceneFrame 測試、T16 全站掃描）。
5. **浮點金額**：0.1 + 0.2 類誤差、百分比折扣除不盡 → 以分為整數、四捨五入到分，總額 = 各項加總（T8、T11、T12 單元測試）。

---

### Task T1: 共用基礎（UI 元件、路由、進度、場景空殼）

**Files:**
- Create: `src/lib/age.ts`、`src/lib/money.ts`、`src/lib/viewport.ts`
- Create: `src/stores/progress.ts`
- Create: `src/ui/PixelWindow.vue`、`src/ui/DialogBox.vue`、`src/ui/MenuList.vue`、`src/ui/SceneFrame.vue`、`src/ui/TopNav.vue`
- Create: `src/sprites/Hero.vue`
- Create（空殼，各顯示場景名稱即可）: `src/scenes/TitleScene.vue`、`WorldScene.vue`、`StudioScene.vue`、`ProfileScene.vue`、`HouseScene.vue`
- Modify: `src/router.ts`（刪掉 PlaceholderScene 與其檔案）、`src/data/houses.ts`（加 `HouseId`、`houseMeta`）
- Test: `tests/unit/age.test.ts`、`tests/unit/money.test.ts`、`tests/unit/progress.test.ts`、`tests/unit/dialog.test.ts`、`tests/unit/menu.test.ts`、`e2e/foundation.spec.ts`

**Interfaces（Produces，之後所有單依此使用）:**
- `ageOn(birthday: string, today: Date): number` — 足歲。
- `toCents(n: number): number`、`formatMoney(cents: number): string` → `"$12,345.00"`。
- `useViewport(): { isMobile: Ref<boolean> }` — 寬度 < 768 為手機，監聽 resize。
- `useProgress()`（Pinia，id `progress`）：`visited: string[]`、`visit(id: string): void`、`total: 9`、`allVisited: boolean`；存 localStorage key `resume-progress`。
- `<PixelWindow :title?>` 預設 slot。樣式：#F8F8F8 底、4px #484878 外框、圓角 10、內框 #A8B8E8。
- `<DialogBox :text :speaker?>` emits `done`；打字機逐字；打字中點擊或 Enter → 立即顯示全文；`data-testid="dialog"`。
- `<MenuList :items="{id,label,hint?,disabled?}[]" v-model="cursorIndex">` emits `select(id)`；渲染 `<button>`，游標項前顯示 ▶；↑↓ 移動、Enter／空白選取；滑鼠移入改游標。
- `<SceneFrame :bg?>` 桌機：1280×800 舞台等比縮放置中（`data-testid="stage"`）；手機：寬 100%、高度自然、不縮放。slot 參數 `{ isMobile }`。
- `<TopNav />` 右上角「地圖」(`data-testid="nav-map"` → `/world`)、「角色卡」(`data-testid="nav-profile"` → `/profile`)。Esc 鍵：不在 `/` 時回 `/world`。
- `<Hero :size?=48 />` 紅帽藍衣主角像素圖。
- `src/data/houses.ts` 新增：`export type HouseId = 'inv'|'edu'|'eng'|'book'|'erp'|'hire'|'fix'`、`export const houseMeta: Record<HouseId, { name: string; roof: string }>`（名稱：報價發票系統、留學代辦系統、工程派工系統、預約 SaaS、珠寶 ERP、招聘平台、維修派工記錄；roof 依設計草稿紅 #E0503C／藍 #3878D0 交錯）。
- 路由：`/` TitleScene、`/world` WorldScene、`/studio` StudioScene、`/profile` ProfileScene、`/house/:id` HouseScene（id 不在 HouseId 內 → redirect `/world`）、其他 → redirect `/`。全部 lazy import。

- [ ] **Step 1: 寫失敗的單元測試**
  - `ageOn('1994-11-24', new Date('2026-11-23'))` = 31；`new Date('2026-11-24')` = 32。
  - `formatMoney(toCents(0.1) + toCents(0.2))` = `"$0.30"`；`formatMoney(1234500)` = `"$12,345.00"`。
  - progress：`visit('inv')` 兩次 → `visited` 長度 1；localStorage 預先放 `"{壞掉"` → store 建立不丟例外、`visited` 為 `[]`；`localStorage.setItem` 丟例外時 `visit` 不丟例外。
  - DialogBox（假計時器）：打字中觸發 click → 顯示全文且 emit `done` 一次；全文後再 click 不再 emit；連續 5 次 click → `done` 只 1 次。
  - MenuList：按 ↓ 兩次游標到 index 2；在最後一項按 ↓ 停在最後；disabled 項 Enter 不 emit。
- [ ] **Step 2: `npx vitest run` 確認失敗**
- [ ] **Step 3: 實作上述檔案**
- [ ] **Step 4: E2E `e2e/foundation.spec.ts`**：`#/world`、`#/studio`、`#/profile`、`#/house/inv` 都看得到 `nav-map`；`#/house/xyz` 最後網址為 `#/world`；`#/not-exist` 回到 `#/`；桌機 `stage` 寬高比 1.6（±0.01）；把視窗從 1440 改成 390 寬後無橫向溢出。
- [ ] **Step 5: `npm run verify` 通過後 commit**

### Task T2: 標題畫面（depends_on: T1）

**Files:** Modify `src/scenes/TitleScene.vue`；Create `src/sprites/TitleBackdrop.vue`；Test `e2e/title.spec.ts`
**Consumes:** SceneFrame、PixelWindow、MenuList、DialogBox、Hero、ageOn、profile。

設計文件 §6.1。藍天、雲、樹林、草地；黃色描邊大字「DENNIS」；紅色徽章「網頁工程師 冒險記」；Hero。左側角色資料（生日、Lv＝年齡、經驗、出身）；右側選單三項：開始冒險 → `/world`、快速看履歷 → `/profile`、直接看代表作 → `/studio`；底部 DialogBox 顯示游標項 hint。手機：標題、主角、選單、資料由上往下疊。

- [ ] E2E：顯示 `DENNIS` 與 `Lv.${年齡}`（年齡在測試中用同一公式算）；按 ↓ 再 Enter → 網址 `#/profile`；點「開始冒險」→ `#/world`；滑鼠移到「直接看代表作」→ dialog 文字改變；手機寬度三個選項都在畫面內可點。
- [ ] 實作、`npm run verify`、commit。

### Task T3: 作品小鎮（depends_on: T1）

**Files:** Modify `src/scenes/WorldScene.vue`；Create `src/data/world.ts`、`src/sprites/House.vue`、`src/sprites/Tree.vue`；Test `e2e/world.spec.ts`
**Consumes:** houseMeta、houseContent、useProgress、DialogBox、SceneFrame、TopNav。
**Produces:** `src/data/world.ts`：`buildings: { id: HouseId|'studio'|'profile'; x: number; y: number }[]`（9 筆，座標以 1280×800 舞台計）。

設計文件 §6.2。點建築 → 底部對話框顯示名稱與 `oneLiner`，附「▶ 進去看看」按鈕（studio → `/studio`、profile → `/profile`、house → `/house/:id`），並 `visit(id)`。右上「探索 x / 9」。全部探索完顯示恭喜訊息。手機：地圖區可左右捲動（舞台不縮放），對話框固定在畫面底部；地圖下方另列 9 棟建築的清單按鈕。

- [ ] E2E：點「報價發票系統」→ dialog 含其 oneLiner、按「進去看看」到 `#/house/inv`；回小鎮後計數為 1/9；依序點 9 棟 → 出現恭喜訊息；重新整理後計數保留；手機寬度只有地圖容器可橫捲、整頁不橫捲。
- [ ] 實作、`npm run verify`、commit。

### Task T4: 技能道館・角色卡與列印履歷（depends_on: T1）

**Files:** Modify `src/scenes/ProfileScene.vue`；Create `src/data/career.ts`、`src/ui/PrintResume.vue`；Test `e2e/profile.spec.ts`
**Produces:** `src/data/career.ts`：`export interface CareerEntry { period: string; org: string; role: string; summary: string }`、`export const career: CareerEntry[] = []`、`export const education: CareerEntry[] = []`。

設計文件 §6.5。角色卡（IDNo. 19941124、職業、生日與年齡、經驗、出身、Email mailto、GitHub 連結、「原始碼」連結 `https://github.com/dtwebsite/resume-site`、Hero 頭像）。冒險紀錄：`career`／`education` 為空時**整區不顯示**。徽章盒：`badges` 6 枚，點擊顯示 desc 與技能 chips。「列印履歷」按鈕 → `window.print()`；`@media print` 只顯示 `PrintResume`（一般排版：姓名、聯絡、技能、經歷、作品清單取 houseMeta+oneLiner 與 AI Studio 一句），隱藏像素畫面。

- [ ] E2E：Email 連結 href 為 `mailto:a0981038610@gmail.com`；GitHub 連結正確；點「AI 協作」徽章顯示「多代理人派工」；career 為空時看不到「冒險紀錄」；`page.emulateMedia({ media: 'print' })` 後看得到 PrintResume 的「技能」標題、看不到徽章盒。
- [ ] 實作、`npm run verify`、commit。

### Task T5: AI Studio 研究所劇情（depends_on: T1）

**Files:** Modify `src/scenes/StudioScene.vue`；Create `src/data/studio.ts`、`src/sprites/Desk.vue`、`src/sprites/Worker.vue`；Test `tests/unit/studio.test.ts`、`e2e/studio.spec.ts`
**Produces:** `src/data/studio.ts`：`stations: string[]`（進件、拆單、寫程式、雙軸審查、測試把關、自動合併）、`desks: { id: 'planner'|'author'|'critic'|'tester'; role: string; agent: string }[]`（拆單員/Claude、作者/Claude Code、批判者/Codex、測試員/Playwright）、`steps: { station: number; desk: string|null; bubble: string; narration: string; log: string[] }[]`（7 筆，index 0–6）；`StudioScene` 匯出插槽 `#finale`（第 6 步之後顯示，T6 填內容）。

設計文件 §6.3。**劇情改用一張真的派工完成的單（使用者 2026-12-26 決定）**，內容必須照下列真實紀錄，不可加油添醋；不提客戶或系統名稱，只說「一套商業後台」：

| step | station | desk | 真實內容（改寫成書面語台詞即可） |
|---|---|---|---|
| 0 | 0 進件 | null | 12/17 下午，Dennis 寫下需求：使用者打開已有照片的資料，只改備註就按儲存，原有照片竟被刪除。 |
| 1 | 1 拆單 | planner | 原因已查清：畫面把照片路徑原樣送回，後端把「有路徑、沒新檔」誤判成「要刪照片」。一張單就夠，附驗收標準：3 種情境的後端測試＋前端「X」按鈕要清乾淨。 |
| 2 | 2 寫程式 | author | 規則是先寫測試、看它變紅：`Tests: 1 failed, 4 passed`。再改後端判斷（網址被清空才算移除）與前端 X 按鈕。 |
| 3 | 3 雙軸審查 | critic | 第 1 輪退回：刪除按鈕的 testid 掛在外層 span，點擊會落在圖示外 → 要改成真正的 `<button>`；交件說明也沒附上。 |
| 4 | 3 雙軸審查 | critic | 第 2 輪退回：還缺修正前的失敗訊息與全套測試結果。第 3 輪通過，另留 4 項非阻斷建議（另開單處理）。 |
| 5 | 4 測試把關 | tester | 全套後端測試 `385 passed、3 skipped（2609 assertions）`，前端 build 成功。 |
| 6 | 5 自動合併 | null | 自動合併上線（commit 3f3f415）。作者＋審查 38 分鐘、合併＋把關 7 分鐘，人沒有動手。 |

每步：講話泡泡、螢幕亮、上方站點亮、右側電腦視窗累積 log（上表的重點字句）。底部旁白 DialogBox，「▼」下一步、「重來」。另一個「為什麼厲害」視窗（多代理人分工、雙軸審查、失敗自動退回、人只看結果）。手機：站點為一列可橫捲，辦公桌 2×2，log 收進可展開面板。

- [ ] 單元：`steps.length === 7`；每步 `station` 不遞減；最後一步 station 為 5。
- [ ] 單元：steps 的 station 依序為 `[0,1,2,3,3,4,5]`。
- [ ] E2E：連按 ▼ 6 次 → 「自動合併」站點亮、log 含 `385 passed` 與 `3f3f415`；打字中連點 ▼ 10 次 → 只前進到下一步一次以上、不超過 6、不報錯；「重來」回到第 0 步；手機寬度無橫向溢出。
- [ ] 實作、`npm run verify`、commit。

### Task T6: AI Studio 成果畫面（depends_on: T5）

使用者 2026-12-26 已核可的數字（來源：ai-studio 資料庫，截至 2026-12-21），只放這三項：
- 派工完成工作單：1,121 張（2026/7/13 起）
- 涵蓋專案：19 個
- 第二大腦經驗記憶：743 條



**Files:** Modify `src/scenes/StudioScene.vue`（只填 `#finale`）；Create `src/data/studioStats.ts`；Test `e2e/studio.spec.ts`（新增案例）
**Produces:** `studioStats: { label: string; value: string; source: string }[]`（只放上列三項）、`builtBy: { text: string; url: string }`（「這個網站由 ai-studio 派工製作」與 repo 的 commits 頁 `https://github.com/dtwebsite/resume-site/commits/main`）。

- [ ] E2E：走完 6 步後出現成果視窗，顯示每個 studioStats 的 label 與 value；含「這個網站由 ai-studio 派工製作」連結。
- [ ] 實作、`npm run verify`、commit。

### Task T7: 作品屋共用版型（depends_on: T1）

**Files:** Modify `src/scenes/HouseScene.vue`；Create `src/houses/registry.ts`、`src/houses/HouseLayout.vue`、7 個空殼 `src/houses/<id>/<Id>House.vue`（inv→`InvHouse.vue`、edu→`EduHouse.vue`、eng→`EngHouse.vue`、book→`BookHouse.vue`、erp→`ErpHouse.vue`、hire→`HireHouse.vue`、fix→`FixHouse.vue`）；Test `e2e/house.spec.ts`
**Produces:**
- `registry: Record<HouseId, () => Promise<Component>>`（lazy import）。
- `<HouseLayout :id :narration>`：上方標題列（houseMeta.name、tech 標籤、「回地圖」按鈕 `data-testid="back-to-map"`）、預設 slot＝互動區、底部 DialogBox 顯示 `narration`、「功能清單」按鈕開 PixelWindow 列出 features、右下角「示範資料皆為虛構」。
- HouseScene：依 `:id` 載入 registry 元件並 `visit(id)`。

- [ ] E2E：7 個 `#/house/<id>` 都顯示正確 houseMeta.name 與「示範資料皆為虛構」；功能清單能開關且項數等於 features 長度；回地圖到 `#/world`；`#/house/xyz` 導回 `#/world`。
- [ ] 實作、`npm run verify`、commit。

### 作品屋（T8–T14，皆 depends_on: T7）

共同規則：只改自己的 `src/houses/<id>/` 資料夾與自己的測試檔；邏輯放 `src/houses/<id>/logic.ts` 純函式（先寫單元測試 `tests/unit/house-<id>.test.ts`，再實作）；畫面包在 `<HouseLayout :id :narration>` 內，每個操作都更新 narration（書面語、遊戲口吻）；E2E 放 `e2e/house-<id>.spec.ts`，桌機與手機都要能完成主要操作。

### Task T8: 報價發票對戰（inv）

設計文件 §6.4 第一列。假資料：後台系統建置 18,000、收款與報表模組 6,000、主機與維護 12 × 300。
**logic.ts:** `type Discount = { kind: 'amount'|'percent'; value: number }`；`subtotal(lines): number`（分）；`applyDiscount(subtotalCents, d): number`；`due(totalCents, receiptsCents: number[]): number`（不小於 0）。訂金單不扣餘額，只有收據扣。
- [ ] 單元：subtotal = 2,760,000 分；amount 折 1,000 → 2,660,000；percent 5% → 2,622,000；percent 33.333 四捨五入到分；收訂金 500,000 後 due = 總額 − 500,000；收齊後 due = 0、再收不為負。
- [ ] E2E：轉為發票 → 收訂金 → 收齊餘額，敵方 HP 條歸零並顯示打倒訊息；付款後「切換折扣」為 disabled；打字中連點指令不重複收款（due 只扣一次）。

### Task T9: 留學文件收集（edu）

**logic.ts:** `requiredDocs(school: School, educationCountry: string): string[]` — 學校每份文件設定 `countries: string[]`（空＝所有國家都要）。3 間虛構學校、3 位虛構學生（不同國籍與學歷所在國家），可切換學生的學歷所在國家。
- [ ] 單元：countries 為空的文件對任何國家都要求；指定國家的文件只對該國要求；國籍與學歷所在國家不同時以學歷所在國家為準。
- [ ] E2E：選學生 A 看到學校 1 有某文件；把學歷所在國家切到另一國，該文件消失、清單數量改變；narration 提到「學歷所在國家」。

### Task T10: 工程派工看板（eng）

**logic.ts:** `type Stage = 'pending'|'working'|'done'|'invoiced'`；`assign(job, workerId)`（pending→working）；`complete(job)`（working→done，產生完工報告摘要）；`invoice(job)`（done→invoiced）；不合法轉換丟 `Error`。`overdue(jobs, today)` 回傳已開發票超過 30 天未收款的工程單。
- [ ] 單元：合法流程走完；pending 直接 complete 丟錯；overdue 只算 invoiced 且超過 30 天。
- [ ] E2E：指派工人 → 完工 → 開發票，卡片依序移到對應欄；欠款提醒在有逾期單時亮起。

### Task T11: 預約時段（book）

**logic.ts:** `slotsFor(coach, date): Slot[]`；`book(slots, slotId): Slot[]`（已預約丟 `Error`）；`price(service, packageLeft: number): { pay: number; usePackage: boolean }`（金額以分）。兩個虛構租戶（不同品牌色與服務）。
- [ ] 單元：同一時段不可預約兩次；有套票時扣套票、付款 0；無套票時付單次價。
- [ ] E2E：選教練與服務 → 點可用時段 → 付款 → 該格變「已預約」；切換租戶後配色與服務名稱改變。

### Task T12: 珠寶道具背包（erp）

**logic.ts:** `sell(stock, sku, qty)`、`toCustomOrder(stock, sku)`、`lowStock(stock, threshold = 2): string[]`；每次異動寫入 `movements` 紀錄（時間、sku、數量、類型）；庫存不可為負（丟 `Error`）。
- [ ] 單元：售出後庫存減少並新增一筆 movement；超賣丟錯且庫存不變；低庫存清單正確。
- [ ] E2E：點格子售出 → 數量減 1、紀錄多一筆；賣到低庫存出現警示；轉訂製單後出現訂製單項目。

### Task T13: 求職者圖鑑（hire）

**logic.ts:** `filterCandidates(list, { skills: string[]; languages: string[]; minYears: number })`（skills、languages 皆為「全部符合」）；`quote(candidate, job): number`（分，費率由虛構規則決定並寫在 logic 內）。12 位虛構求職者、3 個虛構職缺。
- [ ] 單元：多條件交集正確；minYears 邊界（等於也算）；無結果回空陣列。
- [ ] E2E：勾選技能後卡片數減少；選一位配到職缺 → 顯示報價金額。

### Task T14: 緊急維修任務（fix）

**logic.ts:** `dispatch(call, technicians)` 回傳同地區技工中手上件數最少者（同數取 id 小者；該區無人丟 `Error`）；`report(calls): Record<category, number>`（已完成件數）。地圖上 4 個虛構地區。
- [ ] 單元：選件數最少者；平手取 id 小；無人丟錯；report 只計已完成。
- [ ] E2E：點報案 → 派工 → 完工，長條圖對應類別 +1。

### Task OQ2: 工作經歷與學歷（role: PM/客戶）

body：請使用者提供每段工作經歷（期間、公司、職稱、一句負責內容）與學歷（期間、學校、科系）。

### Task T15: 填入冒險紀錄（depends_on: T4, OQ2）

**Files:** Modify `src/data/career.ts`；Test `e2e/profile.spec.ts`（新增案例）
- [ ] 依 OQ2 內容填 `career`／`education`；E2E：冒險紀錄區顯示每一筆 org 與 role；列印版也顯示。

### Task T16: 全站收尾（depends_on: T2, T3, T4, T5, T7, T8, T9, T10, T11, T12, T13, T14）

**Files:** Create `README.md`、`e2e/site.spec.ts`；Modify `src/main.ts`（字型）
- README：專案介紹、技術、執行方式（`npm ci`、`npm run dev`、`npm run verify`）、「由 ai-studio 派工製作」說明（工作單流程與本 repo commit 紀錄）、示範資料皆為虛構聲明。不可出現客戶名稱。
- 字型：目前 `@fontsource/dotgothic16` 全子集 CSS 約 85KB gzip，改為只載入實際用到的子集或改用 `font-display: swap` 的最小 CSS，build 後主 CSS < 40KB gzip、首頁 JS < 200KB gzip。
- [ ] E2E `site.spec.ts`：從標題畫面只用鍵盤（方向鍵、Enter、Esc）走到角色卡再回小鎮；9 個路由在兩種寬度皆無橫向溢出；`reducedMotion: 'reduce'` 下 dialog 立即顯示全文；全頁沒有 console error。
- [ ] 單元或腳本檢查：`dist/assets` 主 CSS gzip < 40KB、入口 JS gzip < 200KB（在 `tests/unit/bundle.test.ts` 讀 dist，dist 不存在則 skip）。
- [ ] `npm run verify`、commit。
