#!/usr/bin/env bash
# ai-studio 派工合併前的把關腳本（.aistudio/project.json 的 verifyCmd 指向這裡）。
# 依序：型別檢查 + build → 單元測試 → E2E（桌機 1440×900、手機 390×844）。
# 非零離開碼＝合併不健康，dispatch 會自動回退。
set -euo pipefail
cd "$(dirname "$0")/.."

# 派工在 worktree 內跑，可能沒有 node_modules
if [ ! -d node_modules ]; then
  echo "== verify: 安裝依賴 =="
  npm ci --no-audit --no-fund --prefer-offline
fi

echo "== verify: 型別檢查與 build =="
npm run --silent build

echo "== verify: 產生 PDF 履歷 =="
npm run --silent build:pdf

echo "== verify: 單元測試 =="
npx vitest run

echo "== verify: E2E =="
npx playwright test

echo "== verify: 全部通過 =="
