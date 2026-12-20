export const homePage = {
  hero: {
    eyebrow: "模擬世界的真實反應",
    title: "在方向還可以調整的時候，搶先測試訊息、概念與策略。",
    description: "用數據取代猜測，讓決策更篤定。",
    primaryCta: "預約展示",
    secondaryCta: "查看數據",
    supportPills: [
      {
        title: "不是問卷包裝",
        detail: "Priora 不是把 survey 做得比較漂亮，而是直接替群體反應建立模型。"
      },
      {
        title: "答案與置信度同時交付",
        detail: "你不只看到可能結果，還會清楚知道模型對每個結果的把握程度。"
      },
      {
        title: "適合仍可改寫的決策",
        detail: "訊息、概念、launch 策略與商業選擇，在真正鎖定之前都值得先跑一次。"
      }
    ]
  },
  proofStrip: [
    { value: "93.4%", title: "Response-share 準確率", detail: "在 held-out group benchmark 中，Response-share 準確率達 93.4%。" },
    { value: "56%", title: "Share error 降低", detail: "與 Priora-Gno 1.5 相比，在同一 benchmark，Share error 降低了 56%。" },
    { value: "85.4%", title: "已發表調查比對準確率", detail: "與隨機對照的已發表調查結果相比，比對準確率達 85.4%。" }
  ],
  problem: {
    title: "多數團隊仍在高噪音中做決定。",
    paragraphs: [
      "市場速度比傳統研究流程快得多，但真正的問題不只是速度。",
      "團隊常被迫在沒有正式世界模型的情況下，猜測人群會怎麼反應。",
      "Priora 要做的，就是把這層世界建模能力變成一個可操作的系統。"
    ]
  },
  positioning: {
    title: "我們在做的，\n是為世界的反應建立模型",
    paragraphs: [
      "這套方法結合統計、系統工程與狀態空間思維，直接運用在人群行為的分析上。",
      "目標不是再做一份簡報，而是在真實決策還能被改寫時，模擬它周圍的答案分佈與信心。"
    ],
    highlights: [
      "我們模擬的是「人群實際上會怎麼反應」，而不是他們事後會怎麼說。",
      "把那些高雜訊、高風險的問題，轉換成清晰可讀的答案分佈。",
      "你不只看見模擬結果，還能清楚掌握 Priora 對每個結果的信心高低，毫無隱藏。"
    ]
  },
  proofTeaser: {
    title: "數據並非神話。",
    text: "每一代模型都像軟體版本一樣被完整追蹤。Priora 會公開版本之間的比較，並對照已發表的結果，讓用戶清楚看見模型隨著時間持續進步的軌跡。",
    stats: [
      {
        label: "Response-share 準確率",
        rows: [
          { label: "Priora-Gno 2.0 / group benchmark", value: 93.4, variant: "accent" },
          { label: "Priora-Gno 1.5 / group benchmark", value: 84.9, variant: "baseline" }
        ]
      },
      {
        label: "勝出選項準確率",
        rows: [
          { label: "Priora-Gno 2.0 / group benchmark", value: 77.4, variant: "accent" },
          { label: "Priora-Gno 1.5 / group benchmark", value: 43.9, variant: "baseline" }
        ]
      }
    ],
    cta: "查看產品與數據"
  },
  howItWorks: {
    title: "你丟問題，\n我們給你模擬出的答案分佈。",
    steps: [
      { title: "定義系統", text: "設定目標受眾、選項，以及還有調整空間的實際決策。" },
      { title: "執行模型", text: "在關鍵的狀態空間上，預測人群可能會有的反應。" },
      { title: "讀取答案", text: "看懂可能的結果、分歧狀況、失效模式，以及模型對答案的信心水準。" },
      { title: "推進決策", text: "在現實條件定型之前，用模擬結果決定下一步。" }
    ]
  },
  whySwitch: {
    title: "為什麼團隊會選擇 Priora",
    cards: [
      { title: "更早替世界建模", text: "搶在預算與組織資源把錯誤答案定型之前，先用模擬找出正確方向。" },
      { title: "誠實處理不確定性", text: "Priora不只給你答案，也會清楚呈現模型對每個判斷的把握程度。" },
      { title: "把統計變成基礎設施", text: "數據自己會說話。把統計變成決策的系統化依據，不再靠會議室裡的人情與直覺。" }
    ]
  },
  useCases: {
    title: "Priora 可以放在哪裡",
    items: [
      "訊息選擇",
      "概念篩選",
      "定位比較",
      "定價與包裝",
      "客群反應分析",
      "Launch 前決策壓縮"
    ]
  },
  principles: {
    title: "在成本攀升之前，先把未來模型化。",
    paragraphs: [
      "Priora 的信念很簡單：重要決策，需要先驗證。",
      "我們在意的是如何從雜訊中抽出訊號、量化不確定性，並給團隊比意見更強的東西。"
    ]
  },
  finalCta: {
    title: "帶上你還在糾結的問題。",
    text: "我們會直接示範 Priora 怎麼跑出答案分佈、預測最可能的結果，還會告訴你它對這些結果有多大的把握。",
    button: "預約展示"
  }
};
