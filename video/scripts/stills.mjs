// Saves a still frame every half second to out/stills so you can review the video without rendering it.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { serve } from "./serve.mjs";

const out = new URL("../out/stills/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const { server, url } = await serve();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on("pageerror", (e) => console.error("page error:", e.message));
page.on("console", (m) => m.type() === "error" && console.error("console:", m.text()));
await page.goto(url);
await page.waitForFunction(() => window.__ready === true);
const total = await page.evaluate(() => window.__total);
const only = process.argv.slice(2).map(Number).filter((n) => !Number.isNaN(n));
const times = only.length ? only : Array.from({ length: Math.floor(total / 0.5) }, (_, i) => i * 0.5);
for (const t of times) {
  await page.evaluate((t) => window.renderAt(t), t);
  await page.screenshot({ path: `${out}t${String(t.toFixed(1)).padStart(5, "0")}.png` });
}
console.log(`total ${total.toFixed(1)}s, ${times.length} stills in out/stills`);
await browser.close(); server.close();
