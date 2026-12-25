export const stations: string[] = ['進件', '拆單', '寫程式', '雙軸審查', '測試把關', '自動合併']

export const desks: { id: 'planner' | 'author' | 'critic' | 'tester'; role: string; agent: string }[] = [
  { id: 'planner', role: '拆單員', agent: 'Claude' },
  { id: 'author', role: '作者', agent: 'Claude Code' },
  { id: 'critic', role: '批判者', agent: 'Codex' },
  { id: 'tester', role: '測試員', agent: 'Playwright' },
]

export const steps: { station: number; desk: string | null; bubble: string; narration: string; log: string[] }[] = [
  {
    station: 0,
    desk: null,
    bubble: '收到一張新需求。',
    narration: '12/17 下午，Dennis 為一套商業後台寫下需求：使用者打開已有照片的資料，只改備註就按儲存，原有照片竟被刪除。',
    log: ['進件：只改備註儲存，原有照片被刪除'],
  },
  {
    station: 1,
    desk: 'planner',
    bubble: '原因查清了，一張單就夠。',
    narration:
      '拆單員查清原因：畫面把照片路徑原樣送回，後端把「有路徑、沒新檔」誤判成「要刪照片」。一張單就夠，並附上驗收標準：3 種情境的後端測試，加上前端「X」按鈕要清乾淨。',
    log: ['原因：有路徑、沒新檔 → 被誤判為要刪照片', '驗收：3 種情境後端測試＋前端「X」按鈕清乾淨'],
  },
  {
    station: 2,
    desk: 'author',
    bubble: '先寫測試，看它變紅。',
    narration:
      '作者的規則是先寫測試、看它變紅：Tests: 1 failed, 4 passed。接著改後端判斷（網址被清空才算移除）與前端 X 按鈕。',
    log: ['Tests: 1 failed, 4 passed', '後端：網址被清空才算移除', '前端：修改 X 按鈕'],
  },
  {
    station: 3,
    desk: 'critic',
    bubble: '退回，按鈕要改。',
    narration:
      '批判者第 1 輪退回：刪除按鈕的 testid 掛在外層 span，點擊會落在圖示外，要改成真正的 <button>；交件說明也沒附上。',
    log: ['審查第 1 輪：退回', 'testid 掛在外層 span → 改成真正的 <button>', '缺交件說明'],
  },
  {
    station: 3,
    desk: 'critic',
    bubble: '第 3 輪通過。',
    narration: '第 2 輪退回：還缺修正前的失敗訊息與全套測試結果。第 3 輪通過，另留 4 項非阻斷建議，改另開單處理。',
    log: ['審查第 2 輪：退回，缺修正前失敗訊息與全套測試結果', '審查第 3 輪：通過（4 項非阻斷建議另開單）'],
  },
  {
    station: 4,
    desk: 'tester',
    bubble: '全部通過。',
    narration: '測試員跑完全套後端測試：385 passed、3 skipped（2609 assertions），前端 build 成功。',
    log: ['後端：385 passed、3 skipped（2609 assertions）', '前端 build 成功'],
  },
  {
    station: 5,
    desk: null,
    bubble: '自動合併上線。',
    narration: '自動合併上線（commit 3f3f415）。作者＋審查 38 分鐘、合併＋把關 7 分鐘，人沒有動手。',
    log: ['自動合併上線 commit 3f3f415', '作者＋審查 38 分鐘、合併＋把關 7 分鐘，人沒有動手'],
  },
]

export const whyPoints: string[] = [
  '多代理人分工：拆單、寫程式、審查、測試各由不同角色負責',
  '雙軸審查：批判者看程式，測試員看結果',
  '失敗自動退回：審查不過就回到作者手上重做',
  '人只看結果：不需要動手',
]
