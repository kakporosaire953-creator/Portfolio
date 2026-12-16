/** Optional Chromium integration QA, no application dependency added.
 * NODE_PATH=/path/to/tooling/node_modules QA_CHROMIUM=/path/to/chromium
 * QA_URL=http://localhost:4173 node scripts/qa-editorial.mjs
 * Uses the real static export. Never submits a real email or calls a provider.
 */
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core");
const base = process.env.QA_URL ?? "http://localhost:4173";
const browser = await puppeteer.launch({
  executablePath: process.env.QA_CHROMIUM,
  headless: true,
  args: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--disable-webgl",
    "--disable-webgl2",
  ],
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function go(path, width = 390) {
  await page.setViewport({ width, height: 900 });
  await page.goto(`${base}${path}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await pause(200);
}
try {
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await go("/projets/");
  await page.type("#project-search", "campusly");
  await page.waitForFunction(
    () =>
      document.querySelectorAll(".projects-grid .project-card").length === 1,
  );
  assert.match(
    await page.$eval(".projects-grid", (el) => el.textContent),
    /Campusly/,
  );
  await page.click("#project-search", { clickCount: 3 });
  await page.keyboard.press("Backspace");
  await page.type("#project-search", "zzzz-no-match");
  await page.waitForFunction(
    () =>
      document.querySelectorAll(".projects-grid .project-card").length === 0,
  );
  assert.ok(await page.$(".editorial-empty"));
  await go("/projets/");
  const all = await page.$$eval(
    ".projects-grid .project-card",
    (list) => list.length,
  );
  await page.$$eval(".projects-filter", (list) => list[1].click());
  const filtered = await page.$$eval(
    ".projects-grid .project-card",
    (list) => list.length,
  );
  assert.ok(filtered > 0 && filtered <= all);
  console.log("PASS project search, empty result and category filters");

  for (const width of [320, 390, 768]) {
    await go("/contact/", width);
    await page.click(".site-header__menu");
    await page.waitForSelector('.mobile-nav[data-open="true"]');
    await page.keyboard.press("Escape");
    await pause(150);
    assert.ok(
      await page.evaluate(
        () => !document.documentElement.classList.contains("no-scroll"),
      ),
    );
    await page.click(".assistant-launcher");
    await page.waitForSelector('.assistant-layer[data-open="true"]');
    await page.type(".assistant-form input", "a".repeat(160));
    await page.keyboard.press("Enter");
    await pause(650);
    assert.ok(
      await page.$eval(
        ".assistant-log",
        (el) => el.scrollWidth <= el.clientWidth + 2,
      ),
    );
    await page.keyboard.press("Escape");
    assert.ok(
      await page.evaluate(
        () => !document.documentElement.classList.contains("no-scroll"),
      ),
    );
  }
  console.log(
    "PASS mobile menu, assistant, long unbroken message and Escape at 320/390/768",
  );

  await go("/services/ui-ux-design/");
  await page.click(".editorial-faq summary");
  assert.ok(await page.$eval(".editorial-faq details", (el) => el.open));
  await page.keyboard.press("Enter");
  assert.equal(
    await page.$eval(".editorial-faq details", (el) => el.open),
    false,
  );
  await page.click('a[href="#deliverables"]');
  assert.equal(await page.evaluate(() => location.hash), "#deliverables");
  console.log("PASS service detail anchors and native FAQ with keyboard");

  await go("/galerie/");
  await page.$$eval(".gallery-filter__btn", (list) => list[1].click());
  const images = await page.$$eval(".gallery-card", (list) => list.length);
  assert.ok(images > 0 && images < 26);
  await page.click(".gallery-card__btn");
  await page.waitForSelector("dialog[open]");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  assert.equal(await page.$eval("dialog", (el) => el.open), false);
  console.log("PASS gallery filter, viewer, arrow key and Escape");

  await go("/contact/?service=uiux");
  assert.equal(
    await page.$eval("#contact-type", (el) => el.value),
    "UI/UX Design",
  );
  await page.click('.contact-form button[type="submit"]');
  assert.equal(
    await page.$$eval('[aria-invalid="true"]', (list) => list.length),
    3,
  );
  assert.equal(
    await page.evaluate(() => document.activeElement.id),
    "contact-name",
  );
  await page.type("#contact-name", "Test QA");
  await page.type("#contact-email", "qa@example.invalid");
  await page.type(
    "#contact-message",
    "Contrôle local du formulaire, sans envoi réseau.",
  );
  const requests = [];
  page.on("request", (request) => {
    if (request.method() === "POST") requests.push(request.url());
  });
  // A mailto launch may have no handler in headless mode; it must not count as success.
  await page.click('.contact-form button[type="submit"]');
  await page.waitForSelector('.form-status[role="status"]');
  assert.match(
    await page.$eval(".form-status", (el) => el.textContent),
    /brief est prêt/,
  );
  assert.equal(await page.$(".form-status--success"), null);
  assert.equal(requests.length, 0);
  console.log(
    "PASS form validation, first-error focus, service preselection and honest static mailto (no POST)",
  );

  await go("/blog/", 1440);
  const before = await page.$eval("html", (el) => el.dataset.theme);
  await page.click(".glass-switch");
  await page.waitForFunction(
    (value) => document.documentElement.dataset.theme !== value,
    {},
    before,
  );
  await page.reload({ waitUntil: "load" });
  assert.notEqual(await page.$eval("html", (el) => el.dataset.theme), before);
  const initialLanguage = await page.$eval("html", (el) => el.lang);
  await page.evaluate(() => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { altKey: true, key: "l", bubbles: true }),
    );
  });
  await page.waitForFunction(
    (value) => document.documentElement.lang !== value,
    {},
    initialLanguage,
  );
  console.log("PASS theme toggle + persistence and language keyboard shortcut");

  // Every exported route: enhanced (non-reduced) title readable and no JS failure.
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "no-preference" },
  ]);
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const routes = [
    ...new Set([
      ...Array.from(
        sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
        (match) => new URL(match[1]).pathname,
      ),
      "/blog/",
    ]),
  ];
  for (const route of routes) {
    await go(route, 390);
    await pause(3000); // Includes intro and the title's safety deadline.
    const title = await page.$eval("main h1", (el) => ({
      text: el.textContent.trim(),
      visible: getComputedStyle(el).visibility,
      width: el.getBoundingClientRect().width,
    }));
    assert.ok(
      title.text && title.visible === "visible" && title.width > 0,
      route,
    );
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      route,
    );
    console.log("PASS enhanced route", route);
  }
  assert.deepEqual(errors, []);
  console.log("PASS editorial integrations; no page JavaScript errors");
} finally {
  await browser.close();
}
