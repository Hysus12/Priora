import { initMotion } from "./motion.js";
import { siteContent } from "./content/index.js";

const labels = {
  en: {
    switchLabel: "EN",
    homeBody:
      "A calmer way to pressure-test messages, concepts, and launch choices while the future is still movable.",
    positioning: "Positioning",
    principles: "Principles",
    finalCta: "Book demo",
    founder: "Founder",
    policy: "Policy"
  },
  zh: {
    switchLabel: "中文",
    homeBody: "比較不同訊息、產品概念與上市策略，趁還能調整時做決定。",
    positioning: "定位",
    principles: "原則",
    finalCta: "預約展示",
    founder: "創辦人",
    policy: "政策"
  }
};

const SITE_ROOT = new URL("../", import.meta.url);
const LOGO_MARK_DARK_URL = new URL("../pic/p_logo.svg", import.meta.url).href;
const LOGO_MARK_LIGHT_URL = new URL("../pic/p_logo_white.svg", import.meta.url).href;

function pagePath(locale, page) {
  return new URL(page === "home" ? `${locale}/` : `${locale}/${page}/`, SITE_ROOT).href;
}

function renderHeader(locale, page, content) {
  const altLocale = locale === "en" ? "zh" : "en";
  const nav = [
    ["home", locale === "en" ? "Home" : "首頁"],
    ["product", locale === "en" ? "Products" : "產品"],
    ["about", content.nav.about],
    ["contact", locale === "en" ? "Contact" : "聯絡"]
  ];

  return `
    <a class="brand" href="${pagePath(locale, "home")}" style="--brand-logo-dark:url('${LOGO_MARK_DARK_URL}'); --brand-logo-light:url('${LOGO_MARK_LIGHT_URL}')">
      <span class="brand__mark" aria-hidden="true"></span>
      <span class="brand__word">Priora</span>
    </a>
    <nav class="site-nav" aria-label="Primary">
      ${nav
        .map(([key, text]) => `<a class="${page === key ? "is-active" : ""}" href="${pagePath(locale, key)}">${text}</a>`)
        .join("")}
    </nav>
    <div class="header-actions">
      <a class="button button--nav" href="${pagePath(altLocale, page)}">${siteContent[locale].switchLabel}</a>
      <a class="button button--ghost" href="${pagePath(locale, "contact")}">${content.nav.bookDemo}</a>
    </div>
  `;
}

function renderFooter(locale, content) {
  const companyLabel = locale === "en" ? "Company" : "公司";
  const resourcesLabel = locale === "en" ? "Resources" : "資源";
  const socialLabel = locale === "en" ? "Social" : "社群";
  const footerHeadline =
    locale === "en"
      ? "Make the call while the future is still movable."
      : "在未來還能被改寫時，\n盡可能地推演再決策。";
  const footerBody =
    locale === "en"
      ? "Priora helps teams read the market earlier, move with more discipline, and commit with less noise."
      : "Priora 幫團隊更早讀懂市場，用更有紀律的方式前進，在真正投入前減少雜訊。";
  const footerCta = locale === "en" ? "Book demo" : "預約展示";
  const xLabel = locale === "en" ? "X.com" : "X";

  return `
    <section class="footer-hero">
      <div class="footer-hero__inner">
        <div class="footer-hero__copy">
          <h2 class="footer-hero__title">${renderMultilineText(footerHeadline)}</h2>
          <p class="footer-hero__text">${footerBody}</p>
          <div class="cta-row footer-hero__actions">
            <a class="button button--solid" href="${pagePath(locale, "contact")}">${footerCta}</a>
          </div>
        </div>
        <div class="footer-hero__media" aria-hidden="true">
          <canvas data-motion></canvas>
        </div>
      </div>
    </section>
    <div class="footer__grid">
      <div class="footer__brand">
        <div class="brand">Priora</div>
        <p class="footer__summary">${content.footer.summary}</p>
        <p class="footer__copyright">© 2026 Priora</p>
      </div>
      <div class="footer__stack">
        <p class="footer__label">${companyLabel}</p>
        <a class="footer__link" href="${pagePath(locale, "home")}">${locale === "en" ? "Home" : "首頁"}</a>
        <a class="footer__link" href="${pagePath(locale, "product")}">${content.nav.product}</a>
        <a class="footer__link" href="${pagePath(locale, "about")}">${content.nav.about}</a>
        <a class="footer__link" href="${pagePath(locale, "contact")}">${content.nav.bookDemo}</a>
      </div>
      <div class="footer__stack">
        <p class="footer__label">${resourcesLabel}</p>
        <a class="footer__link" href="${pagePath(locale, "about")}#data-handling">${content.footer.dataHandling}</a>
        <a class="footer__link" href="${pagePath(locale, "about")}#claims-policy">${content.footer.claimsPolicy}</a>
      </div>
      <div class="footer__stack">
        <p class="footer__label">${socialLabel}</p>
        <a class="footer__link footer__social-link" href="https://x.com/priora_one" target="_blank" rel="noreferrer" aria-label="X / @priora_one">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-7.4L5.6 22H2.5l7.24-8.28L1.6 2h6.4l4.42 6.74L18.9 2Zm-1.1 18h1.73L7.26 3.9H5.41L17.8 20Z" fill="currentColor"/>
          </svg>
          <span>${xLabel}</span>
        </a>
      </div>
    </div>
  `;
}

function sectionHeader(eyebrow, title, copy = "") {
  return `
    <div class="section-header reveal">
      <p class="eyebrow">${eyebrow}</p>
      <h2 class="section-title">${renderMultilineText(title)}</h2>
      ${copy ? `<p class="section-copy">${copy}</p>` : ""}
    </div>
  `;
}

function renderMultilineText(text) {
  return String(text)
    .split("\n")
    .map((line) => `<span class="multiline-line">${line}</span>`)
    .join("");
}

function renderSimpleList(items) {
  return `<ul class="simple-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderCards(items) {
  return `<div class="card-grid">${items
    .map((item) => `<article class="card reveal"><h3>${item.title}</h3><p>${item.text}</p></article>`)
    .join("")}</div>`;
}

function renderSteps(items) {
  return `<div class="steps">${items
    .map(
      (item, index) =>
        `<article class="step reveal"><span class="step__num">${String(index + 1).padStart(2, "0")}</span><h3>${item.title}</h3><p>${item.text}</p></article>`
    )
    .join("")}</div>`;
}

function renderMetrics(items) {
  return `<div class="metric-grid">${items
    .map(
      (item) => `
        <article class="metric reveal">
          <p class="metric__label">${item.label || item.title}</p>
          <p class="metric__value">${item.value}</p>
          <p class="metric__detail">${item.detail}</p>
        </article>
      `
    )
    .join("")}</div>`;
}

function renderPageHero(locale, hero, rail, bookLabel) {
  return `
    <section class="page-hero">
      <div class="page-hero__content">
        <div class="page-hero__grid">
          <div class="page-hero__copy reveal">
            <p class="eyebrow">${hero.eyebrow}</p>
            <h1 class="page-hero__headline">${hero.title}</h1>
            <p class="page-hero__body">${hero.description}</p>
            <div class="cta-row">
              <a class="button button--solid" href="${pagePath(locale, "contact")}">${bookLabel}</a>
            </div>
          </div>
          ${
            rail?.length
              ? `<aside class="page-hero__rail reveal">
                  ${rail
                    .map(
                      (item) => `
                        <div class="rail-item">
                          <p class="rail-item__label">${item.label}</p>
                          <p class="rail-item__value">${item.value}</p>
                          <p class="rail-item__detail">${item.detail}</p>
                        </div>
                      `
                    )
                    .join("")}
                </aside>`
              : ""
          }
        </div>
      </div>
    </section>
  `;
}

function renderHome(locale, content) {
  const page = content.pages.home;
  return `
    <section class="hero">
      <div class="hero__media">
        <canvas class="hero__canvas" data-motion aria-hidden="true"></canvas>
      </div>
      <div class="hero__veil"></div>
      <div class="hero__grain"></div>
      <div class="hero__content">
        <div class="hero__layout">
          <div class="hero__rail reveal">
            <h1 class="eyebrow hero__eyebrow">${page.hero.eyebrow}</h1>
          </div>
          <div class="hero__support reveal">
            <p class="hero__body">${labels[locale].homeBody}</p>
          </div>
        </div>
      </div>
    </section>
    <section class="section split">
      <div>${sectionHeader(labels[locale].positioning, page.positioning.title, page.positioning.paragraphs[0])}</div>
      <div class="reveal">${renderSimpleList(page.positioning.highlights)}</div>
    </section>
    <section class="section" id="proof">
      ${sectionHeader(content.nav.proof, page.proofTeaser.title, page.proofTeaser.text)}
      <div class="proof-grid">
        ${page.proofStrip
          .map(
            (item) => `
              <article class="proof-item reveal">
                <p class="proof-item__value">${item.value}</p>
                <p class="proof-item__label">${item.title}</p>
                <p class="proof-note">${item.detail}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
    <section class="section" id="workflow">
      ${sectionHeader(content.nav.product, page.howItWorks.title)}
      ${renderSteps(page.howItWorks.steps)}
    </section>
    <section class="section">
      ${sectionHeader(labels[locale].principles, page.principles.title, page.principles.paragraphs[0])}
      ${renderCards(page.whySwitch.cards)}
    </section>

  `;
}

function renderProduct(locale, content) {
  const page = content.pages.product;
  const proofPage = content.pages.proof;
  return `
    ${renderPageHero(locale, page.hero, page.hero.stats, content.nav.bookDemo)}
    <section class="section">${sectionHeader(content.nav.product, page.decisions.title, page.decisions.text)}${renderCards(page.decisions.cards)}</section>
    <section class="section">${sectionHeader(content.nav.proof, page.outputs.title, page.outputs.text)}${renderCards(page.outputs.cards)}</section>
    <section class="section">${sectionHeader(content.nav.product, page.workflow.title)}${renderSteps(page.workflow.steps)}</section>
    <section class="section">
      ${sectionHeader(content.nav.proof, proofPage.heldOut.title, proofPage.heldOut.text)}
      ${renderMetrics(proofPage.heldOut.summaryCards)}
    </section>
    <section class="section">
      ${sectionHeader(content.nav.proof, proofPage.reconstruction.title, proofPage.reconstruction.text)}
      ${renderMetrics(proofPage.reconstruction.cards)}
    </section>

  `;
}

function renderProof(locale, content) {
  const page = content.pages.proof;
  return `
    ${renderPageHero(locale, page.hero, page.hero.rail, content.nav.bookDemo)}
    <section class="section">${sectionHeader(content.nav.proof, page.heldOut.title, page.heldOut.text)}${renderMetrics(page.heldOut.summaryCards)}</section>
    <section class="section">${sectionHeader(content.nav.proof, page.reconstruction.title, page.reconstruction.text)}${renderMetrics(page.reconstruction.cards)}</section>

  `;
}

function renderAbout(locale, content) {
  const page = content.pages.about;

  return `
    ${renderPageHero(locale, page.hero, null, content.nav.bookDemo)}
    <section class="section">
      ${sectionHeader(content.nav.about, page.thesis.title)}
      <div class="reveal">${page.thesis.paragraphs.map((p) => `<p class="section-copy">${p}</p>`).join("")}</div>
    </section>
    <section class="section">
      <div class="section-header reveal">
        <p class="eyebrow">${page.philosophy.label}</p>
        <h2 class="section-title">${page.philosophy.title}</h2>
      </div>
      <div class="reveal">${page.philosophy.paragraphs.map((p) => `<p class="section-copy">${p}</p>`).join("")}</div>
    </section>
    <section class="section">
      <div class="policy-grid">
        <article class="policy reveal" id="claims-policy"><p class="eyebrow">${labels[locale].policy}</p><h3>${page.policies.claimsTitle}</h3>${renderSimpleList(page.policies.claimsItems)}</article>
        <article class="policy reveal" id="data-handling"><p class="eyebrow">${labels[locale].policy}</p><h3>${page.policies.dataTitle}</h3>${renderSimpleList(page.policies.dataItems)}</article>
      </div>
    </section>

  `;
}

function renderContact(locale, content) {
  const page = content.pages.contact;
  const formLabels = page.form.fields;
  return `
    ${renderPageHero(locale, page.hero, page.hero.rail, content.nav.bookDemo)}
    <section class="section">
      <div class="contact-grid">
        <article class="contact-card reveal">
          <p class="eyebrow">${page.form.title}</p>
          <p class="contact-note">${page.form.note}</p>
          <div class="success-card" id="success-card" hidden>
            <h3 class="success-card__title">${page.form.successTitle}</h3>
            <p class="success-card__text">${page.form.successText}</p>
            <button class="button button--ghost" id="success-reset" type="button">${page.form.successReset}</button>
          </div>
          <form class="contact-form" id="demo-form" novalidate>
            <div class="form-grid">
              <div class="field"><label for="firstName">${formLabels.firstName}</label><input id="firstName" name="firstName" required /></div>
              <div class="field"><label for="lastName">${formLabels.lastName}</label><input id="lastName" name="lastName" required /></div>
              <div class="field"><label for="email">${formLabels.email}</label><input id="email" name="email" type="email" required /></div>
              <div class="field"><label for="jobTitle">${formLabels.title}</label><input id="jobTitle" name="jobTitle" /></div>
              <div class="field field--full"><label for="organization">${formLabels.organization}</label><input id="organization" name="organization" required /></div>
              <div class="field field--full"><label for="message">${formLabels.message}</label><textarea id="message" name="message" required></textarea></div>
            </div>
            <div class="cta-row"><button class="button button--solid" type="submit">${page.form.submit}</button></div>
          </form>
        </article>
        <aside class="contact-card reveal">
          ${page.aside.cards.map((item) => `<div><h3>${item.title}</h3><p>${item.text}</p></div>`).join("")}
        </aside>
      </div>
    </section>
  `;
}

function renderPage(locale, page, content) {
  if (page === "home") return renderHome(locale, content);
  if (page === "product") return renderProduct(locale, content);
  if (page === "proof") return renderProof(locale, content);
  if (page === "about") return renderAbout(locale, content);
  return renderContact(locale, content);
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

function initHeaderTone() {
  const header = document.getElementById("site-header");
  const hero = document.querySelector(".hero, .page-hero");
  if (!header) return;

  if (!hero) {
    header.classList.add("is-light");
    return;
  }

  const sync = () => {
    header.classList.toggle("is-light", hero.getBoundingClientRect().bottom < 120);
  };

  sync();
  window.addEventListener("scroll", sync, { passive: true });
}

function initContactForm(locale) {
  const form = document.getElementById("demo-form");
  const successCard = document.getElementById("success-card");
  const resetButton = document.getElementById("success-reset");
  if (!form || !successCard) return;

  const sync = (submitted) => {
    successCard.hidden = !submitted;
  };

  sync(false);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = Object.fromEntries(new FormData(form).entries());
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton?.textContent || "";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = locale === "zh" ? "送出中..." : "Sending...";
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error(`Contact request failed with status ${response.status}`);
      }

      sync(true);
      form.reset();
      successCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (error) {
      window.alert(locale === "zh" ? "表單送出失敗，請稍後再試。" : "There was an error submitting the form. Please try again.");
      console.error("[Contact] Submit failed", error);
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    }
  });

  resetButton?.addEventListener("click", () => {
    sync(false);
  });
}

function initSite() {
  if (typeof document === "undefined") return;

  const { locale, page } = document.body.dataset;
  const content = siteContent[locale];
  if (!content) return;

  document.getElementById("site-header").innerHTML = renderHeader(locale, page, content);
  document.getElementById("page-root").innerHTML = renderPage(locale, page, content);
  document.getElementById("site-footer").innerHTML = renderFooter(locale, content);

  initReveal();
  initHeaderTone();
  document.querySelectorAll("[data-motion]").forEach(initMotion);
  if (page === "contact") initContactForm(locale);
}

initSite();
