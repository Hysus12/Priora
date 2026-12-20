# Priora

Priora 的中英文產品網站。這個版本包含首頁、產品介紹、評測展示、關於與聯絡頁，以及可選用的 Cloudflare Worker。網站上的評測數字來自靜態文案，這個專案沒有提供市場模擬引擎、訓練資料或客戶資料。

![Priora in Traditional Chinese](docs/preview.png)

## Local preview

Use Node.js 22 or later. No package installation or credentials are required.

```sh
npm run dev
```

Open [English](http://127.0.0.1:3000/en/) or [繁體中文](http://127.0.0.1:3000/zh/). Set the PORT environment variable to use another port. Run `npm test` to check each locale and exercise the contact handler with a mock mail transport.

## How it works

- `public/en/` and `public/zh/` provide separate entry points for the five pages. Each page can be bookmarked, and the language switch keeps the current page.
- `public/assets/content/` contains the copy and static benchmark summaries. The website does not run an inference service or reproduce the benchmarks.
- `public/assets/site.js` renders the pages with shared templates. Edit only trusted content in these modules.
- `public/assets/motion.js` draws animated contours on a canvas, pauses outside the viewport, and honors reduced motion. The public edition replaces the original GIFs and omits staff portraits.
- `worker.mjs` handles optional contact requests. The local preview never sends email. It responds with HTTP 503 for contact submissions.

## Deployment

Serve only the `public/` directory as static files. Google Fonts are loaded remotely. For the optional Worker, see `wrangler.jsonc`. Configure a send-email binding called `CONTACT_EMAIL`, a verified sender `CONTACT_FROM` and recipient `CONTACT_TO` in your own deployment. Keep credentials and personal addresses out of version control. Until all bindings are configured, mail delivery stays disabled. Before enabling a public contact endpoint, configure abuse protection and adapt the privacy notice for your deployment.

## License

The source code is available under the [MIT License](LICENSE). The Priora name, logos, site copy, benchmark content and screenshots are excluded from that license. Replace those assets for your own project. Third-party fonts remain subject to their original licenses.
