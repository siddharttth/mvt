// Saves stills of an episode: node scripts/stills.mjs <episode> <9x16|16x9> [times...]  -> out/stills/<episode>-<ar>-<t>.png
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { serve } from "./serve.mjs";
const [ep = "intro", ar = "9x16", ...ts] = process.argv.slice(2);
const out = new URL("../out/stills/", import.meta.url).pathname; mkdirSync(out, { recursive: true });
const { server, url } = await serve();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: ar === "16x9" ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 } });
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`${url}?ep=${ep}&ar=${ar}`); await page.waitForFunction(() => window.__ready === true);
const total = await page.evaluate(() => window.__total);
const times = ts.length ? ts.map(Number) : Array.from({ length: Math.floor(total / 2) }, (_, i) => i * 2 + 1);
for (const t of times) { await page.evaluate((t) => window.renderAt(t), t); await page.screenshot({ path: `${out}${ep}-${ar}-${String(t).padStart(5, "0")}.png` }); }
console.log(`${ep} ${ar}: ${times.length} stills, total ${total.toFixed(1)}s`);
await browser.close(); server.close();
