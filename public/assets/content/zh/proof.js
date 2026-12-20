export const proofPage = {
  hero: {
    eyebrow: "數據",
    title: "能力與數據，現在放在同一個地方。",
    description:
      "benchmark 視圖已整合進 Product，讓你能在同一頁裡同時看見 Priora 做什麼，以及它如何被衡量。"
  },
  redirect: {
    title: "到產品頁查看數據區塊。",
    text: "那一頁現在包含版本比較，以及對照已發表調查結果的比較。",
    button: "查看產品頁"
  },
  heldOut: {
    title: "版本 benchmark",
    text: "與前代版本比較。",
    charts: [
      {
        title: "平均 response-share 準確率",
        note: "越高越好",
        rows: [
          { label: "Priora-Gno 2.0 / group benchmark", value: 93.4, variant: "accent" },
          { label: "Priora-Gno 1.5 / group benchmark", value: 84.9, variant: "baseline" },
          { label: "Priora-Gno 2.0 / temporal benchmark", value: 92.7, variant: "accent" },
          { label: "Priora-Gno 1.5 / temporal benchmark", value: 84.8, variant: "baseline" }
        ]
      },
      {
        title: "勝出選項準確率",
        note: "越高越好",
        rows: [
          { label: "Priora-Gno 2.0 / group benchmark", value: 77.4, variant: "accent" },
          { label: "Priora-Gno 1.5 / group benchmark", value: 43.9, variant: "baseline" },
          { label: "Priora-Gno 2.0 / temporal benchmark", value: 70.1, variant: "accent" },
          { label: "Priora-Gno 1.5 / temporal benchmark", value: 53.5, variant: "baseline" }
        ]
      }
    ],
    summaryCards: [
      { label: "share error 降低", value: "56%", detail: "在 group benchmark 上，相較 Priora-Gno 1.5。" },
      { label: "勝出判斷提升", value: "+33.5 pts", detail: "在同一組測試上，相較 Priora-Gno 1.5。" }
    ]
  },
  reconstruction: {
    title: "公開 reference replay",
    text: "隨機測驗對照已發表調查結果的比較。",
    cards: [
      { value: "85.4%", title: "平均 share 準確率", detail: "在隨機對照組上的整體結果。" },
      { value: "14.6 pts", title: "平均 share 誤差", detail: "與已發表調查結果之間的可讀距離。" }
    ]
  }
};
