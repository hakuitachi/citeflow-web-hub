import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core/index.js");

const BASE = "https://citeflow-web-hub.vercel.app";
const OUT_DIR = "/workspace/browser-extensions/web-hub/qa-screenshots";
fs.mkdirSync(OUT_DIR, { recursive: true });

const ROUTES = [
  { name: "home", path: "/" },
  { name: "bibtex-auditor", path: "/tools/bibtex-retraction-auditor", interactive: "bibtex" },
  { name: "ai-latex-cleaner", path: "/tools/ai-latex-word-cleaner", interactive: "latex" },
  { name: "guide-bibtex", path: "/guides/check-bibtex-retracted-before-ieee-submission", checkJsonLd: true },
  { name: "guide-texclip", path: "/guides/fix-broken-latex-equations-chatgpt-to-word", checkJsonLd: true },
];

const VIEWPORTS = [
  { label: "desktop", width: 1440, height: 900 },
  { label: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

const report = [];

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();

  for (const r of ROUTES) {
    const consoleErrors = [];
    const failedReqs = [];
    page.removeAllListeners("console");
    page.removeAllListeners("pageerror");
    page.removeAllListeners("response");

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400 && res.url().startsWith(BASE)) {
        failedReqs.push(res.status() + " " + res.url());
      }
    });

    const url = BASE + r.path;
    const resp = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    await page.waitForTimeout(600);

    let interactiveNote = "";
    if (vp.label === "desktop" && r.interactive === "bibtex") {
      // Trigger live Crossref + OpenAlex audit on the 5-case demo!
      await page.getByRole("button", { name: /Run Live Retraction/i }).click();
      await page.waitForSelector("text=Entry-by-Entry Verification Report", { timeout: 20000 });
      await page.waitForTimeout(500);
      const reportText = await page.locator("text=Entry-by-Entry Verification Report").isVisible();
      const hasRetracted = await page.locator("text=Retracted").first().isVisible();
      const hasHallucinated = await page.locator("text=Hallucinated").first().isVisible();
      interactiveNote = "liveAudit=" + reportText + ",retracted=" + hasRetracted + ",hallucinated=" + hasHallucinated;
    }

    if (vp.label === "desktop" && r.interactive === "latex") {
      const katexCount = await page.locator(".katex").count();
      await page.getByRole("button", { name: /Clean .tex/i }).click();
      await page.waitForTimeout(200);
      const hasEq = await page.locator("code", { hasText: "\\begin{equation}" }).first().isVisible();
      await page.getByRole("button", { name: /Live Preview/i }).click();
      await page.waitForTimeout(200);
      interactiveNote = "katexRendered=" + katexCount + ",latexTab=" + hasEq;
    }

    let jsonLdTypes = [];
    if (r.checkJsonLd) {
      jsonLdTypes = await page.evaluate(() => {
        const scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
        const types = [];
        for (const s of scripts) {
          try {
            const parsed = JSON.parse(s.textContent || "{}");
            if (Array.isArray(parsed["@graph"])) {
              for (const node of parsed["@graph"]) if (node["@type"]) types.push(node["@type"]);
            } else if (parsed["@type"]) {
              types.push(parsed["@type"]);
            }
          } catch {}
        }
        return types;
      });
    }

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      title: document.title,
    }));

    const shotPath = path.join(OUT_DIR, `${r.name}-${vp.label}.png`);
    await page.screenshot({ path: shotPath, fullPage: true });

    report.push({
      route: r.path,
      viewport: `${vp.width}x${vp.height}`,
      status: resp?.status(),
      overflowPx: metrics.overflowPx,
      consoleErrors,
      failedReqs,
      jsonLdTypes,
      interactiveNote,
      screenshot: shotPath,
    });
  }

  await context.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
