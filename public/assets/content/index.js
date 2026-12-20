import { aboutPage as aboutEn } from "./en/about.js";
import { contactPage as contactEn } from "./en/contact.js";
import { homePage as homeEn } from "./en/home.js";
import { productPage as productEn } from "./en/product.js";
import { proofPage as proofEn } from "./en/proof.js";
import { aboutPage as aboutZh } from "./zh/about.js";
import { contactPage as contactZh } from "./zh/contact.js";
import { homePage as homeZh } from "./zh/home.js";
import { productPage as productZh } from "./zh/product.js";
import { proofPage as proofZh } from "./zh/proof.js";

export const siteContent = {
  en: {
    switchLabel: "中文",
    brandTag: "Market response simulation",
    nav: {
      product: "Products",
      proof: "Data",
      about: "About",
      bookDemo: "Book a Demo"
    },
    footer: {
      summary: "Priora helps teams replace slow survey cycles with faster, data-disciplined decisions.",
      navigation: "Navigation",
      legal: "Legal",
      dataHandling: "Data handling",
      claimsPolicy: "Claims policy"
    },
    pages: {
      home: homeEn,
      product: productEn,
      proof: proofEn,
      about: aboutEn,
      contact: contactEn
    }
  },
  zh: {
    switchLabel: "EN",
    brandTag: "預先模擬市場反應",
    nav: {
      product: "產品",
      proof: "數據",
      about: "關於",
      bookDemo: "預約展示"
    },
    footer: {
      summary: "Priora 幫助團隊用更快、也更有紀律的方式，以數據支撐重要決策。",
      navigation: "導覽",
      legal: "條款",
      dataHandling: "資料處理",
      claimsPolicy: "主張原則"
    },
    pages: {
      home: homeZh,
      product: productZh,
      proof: proofZh,
      about: aboutZh,
      contact: contactZh
    }
  }
};
