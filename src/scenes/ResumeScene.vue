<script setup lang="ts">
// 履歷 A4 預覽頁；scripts/build-pdf.mjs 也是印這一頁成 PDF。
// 字型用網頁字型版思源黑體（依字元範圍切檔）：系統字型版會讓 PDF 裡的「工、人、自」
// 被擷取成康熙部首，人力銀行／ATS 解析履歷時搜不到關鍵字（tests/unit/pdf.test.ts 把關）。
// 只在這頁載入（宣告檔約 300KB），角色卡等其他頁不受影響。
import '@fontsource/noto-sans-tc/400.css'
import '@fontsource/noto-sans-tc/700.css'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import ResumeDocument from '@/ui/ResumeDocument.vue'
import { pdfFileName } from '@/data/resume'

const pdfUrl = import.meta.env.BASE_URL + pdfFileName

// A4 寬 210mm ≈ 794px；手機等窄螢幕整份等比縮小，不出現橫向捲動
const A4_PX = 794
const zoom = ref(1)
function fit() {
  zoom.value = Math.min(1, (window.innerWidth - 16) / A4_PX)
}
fit()
onMounted(() => window.addEventListener('resize', fit))
onBeforeUnmount(() => window.removeEventListener('resize', fit))
</script>

<template>
  <div class="resume-bg min-h-screen bg-[#5a5a7a] py-6">
    <nav class="screen-only no-pdf flex justify-center gap-3 mb-6 font-cjk">
      <RouterLink to="/profile" class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 text-sm">回角色卡</RouterLink>
      <a
        data-testid="resume-download"
        :href="pdfUrl"
        download="Dennis-履歷.pdf"
        class="bg-hilite border-4 border-win-border rounded-[10px] px-3 py-2 text-sm font-bold"
      >下載 PDF</a>
    </nav>
    <ResumeDocument :style="{ zoom }" />
  </div>
</template>

<style scoped>
@media print {
  .resume-bg { background: #fff !important; padding: 0 !important; }
}
</style>
