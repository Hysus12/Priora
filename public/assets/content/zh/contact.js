export const contactPage = {
  hero: {
    eyebrow: "預約展示",
    title: "把你要回答的世界狀態問題帶來。",
    description:
      "給我們決策本身、受眾，以及待比較的選項。我們會用 Priora 如何建模這個問題，以及它能輸出什麼答案與置信度，來安排整場 walkthrough。",
    rail: [
      { label: "最適合", value: "仍然開放的商業決策", detail: "在 launch、投放或訊息定稿前還能移動的問題。" },
      { label: "請帶來", value: "受眾、選項、deadline", detail: "足夠讓系統建模，而不是只是抽象討論。" },
      { label: "你會帶走", value: "一個被建模過的觀點", detail: "Priora 會如何模擬你的答案空間。" }
    ]
  },
  form: {
    title: "帶來決策、變數與不確定性",
    note:
      "告訴我們團隊要決定什麼、相關群體是誰，以及哪些替代方案仍然存活。這些就足以讓對話進入真實建模。",
    fields: {
      firstName: "名字",
      lastName: "姓氏",
      email: "工作信箱",
      title: "職稱",
      organization: "公司 / 團隊",
      message: "你想回答的是哪一個世界狀態問題？"
    },
    submit: "預約展示",
    successTitle: "已收到展示請求。",
    successText: "這個 prototype 會保留語系並顯示確認狀態。正式上線前請再接到 CRM。",
    successReset: "再送出一筆"
  },
  aside: {
    cards: [
      { title: "最好的輸入", text: "受眾、決策選項、時點、限制條件，以及你需要的置信度。" },
      { title: "最好的適配", text: "Launch 選擇、訊息選擇、概念篩選、定價、定位與客群反應。" },
      { title: "你會看到什麼", text: "一場以答案空間建模為中心的 walkthrough，而不是制式 demo。" }
    ]
  }
};
