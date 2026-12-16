/** Optional browser QA. Install puppeteer-core outside the repo or without saving.
 * QA_URL=http://localhost:4173 QA_CHROMIUM=/path/to/chromium node scripts/qa-responsive.mjs
 * WIDTHS=320,390 LANGS=fr,en THEME=dark (defaults: six widths, both languages, light).
 * NODE_PATH can point at an external node_modules directory.
 * Reduced-motion pass checks ALL text, including clipping inside reveal masks,
 * not merely document.scrollWidth. No images/media are needed for this pass;
 * the actual dimensions and fonts are retained. Use separate visual/motion QA.
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core");
const base = process.env.QA_URL ?? "http://localhost:4173";
const executablePath = process.env.QA_CHROMIUM;
if (!executablePath)
  throw new Error("Set QA_CHROMIUM to an installed Chromium executable");
const browser = await puppeteer.launch({
  executablePath,
  args: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--disable-webgl",
    "--disable-webgl2",
  ],
  headless: true,
});
const sitemapText = await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [
  ...new Set([
    ...Array.from(
      sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g),
      (match) => new URL(match[1]).pathname,
    ),
    "/blog/",
  ]),
];
if (routes.length < 14)
  throw new Error("Missing or invalid site export/sitemap");
const widths = process.env.WIDTHS?.split(",").map(Number) || [
  320, 390, 768, 1024, 1280, 1440,
];
const results = [];
let checked = 0;
try {
  for (const lang of process.env.LANGS?.split(",") || ["fr", "en"]) {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on("request", (r) =>
      ["image", "media"].includes(r.resourceType()) ? r.abort() : r.continue(),
    );
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);
    await page.evaluateOnNewDocument(
      (l) => {
        localStorage.setItem("krafter:lang", l.locale);
        localStorage.setItem("krafter:theme", l.theme);
      },
      { locale: lang, theme: process.env.THEME ?? "light" },
    );
    for (const width of widths) {
      await page.setViewport({ width, height: 844 });
      for (const route of routes) {
        await page.goto(base + route, { waitUntil: "domcontentloaded" });
        await page.waitForSelector("main h1", { timeout: 15000 });
        await page.evaluate(() => document.fonts.ready);
        await new Promise((r) => setTimeout(r, 120));
        checked++;
        const issues = await page.evaluate(() => {
          const hits = [];
          const vw = innerWidth;
          const menu = document.querySelector(".site-header__menu");
          if (vw <= 900 && (!menu || !menu.getBoundingClientRect().width))
            hits.push({
              text: "Mobile menu unavailable",
              el: ".site-header__menu",
            });
          const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
          );
          let n;
          while ((n = walker.nextNode())) {
            const el = n.parentElement;
            const text = n.textContent.trim();
            if (
              !text ||
              !el ||
              el.closest(
                'script,style,[aria-hidden="true"],.sr-only,.skip-link',
              )
            )
              continue;
            let hidden = false;
            for (let p = el; p; p = p.parentElement) {
              let c = getComputedStyle(p);
              if (
                c.display === "none" ||
                c.visibility === "hidden" ||
                Number(c.opacity) === 0
              ) {
                hidden = true;
                break;
              }
            }
            if (hidden) continue;
            const range = document.createRange();
            range.selectNodeContents(n);
            for (const r of range.getClientRects()) {
              if (r.width < 1 || r.height < 1) continue;
              let why = [];
              if (r.left < -2 || r.right > vw + 2) why.push("viewport");
              for (let p = el; p && p !== document.body; p = p.parentElement) {
                const c = getComputedStyle(p),
                  b = p.getBoundingClientRect();
                if (
                  ["hidden", "clip", "auto", "scroll"].includes(c.overflowX) &&
                  (r.left < b.left - 2 || r.right > b.right + 2)
                )
                  why.push("x:" + p.className);
                if (
                  ["hidden", "clip"].includes(c.overflowY) &&
                  (r.top < b.top - 3 || r.bottom > b.bottom + 3)
                )
                  why.push("y:" + p.className);
              }
              if (why.length)
                hits.push({
                  text: text.slice(0, 110),
                  el: el.tagName + "." + el.className,
                  why: [...new Set(why)],
                  rect: [r.left, r.right, r.top, r.bottom].map(Math.round),
                });
            }
          }
          return { doc: document.documentElement.scrollWidth > vw, hits };
        });
        if (issues.doc || issues.hits.length) {
          results.push({ lang, width, route, ...issues });
          console.log(JSON.stringify(results.at(-1)));
        }
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(
  `${results.length ? "FAIL" : "PASS"}: ${checked} page/width/language combinations (${process.env.THEME ?? "light"}, reduced motion)`,
);
if (results.length) process.exitCode = 1;
