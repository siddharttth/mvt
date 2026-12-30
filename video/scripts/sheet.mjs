// Contact sheet of stills: node scripts/sheet.mjs <episode...>   (reads out/stills/<episode>-9x16-*.png) -> out/sheet.png
import { chromium } from "playwright";
import { readFileSync, readdirSync } from "node:fs";
const dir = new URL("../out/stills/", import.meta.url).pathname;
const eps = process.argv.slice(2);
const rows = eps.map((e) => readdirSync(dir).filter((f) => f.startsWith(e + "-9x16-")).sort());
const cols = Math.max(...rows.map((r) => r.length));
const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: cols * 226 + 8, height: eps.length * 406 + 8 } });
await page.setContent(`<body style="margin:4px;background:#111;display:flex;flex-direction:column;gap:6px">${rows.map((r) => `<div style="display:flex;gap:6px">${r.map((f) => `<img style="width:220px;height:400px" src="data:image/png;base64,${readFileSync(dir + f).toString("base64")}">`).join("")}</div>`).join("")}</body>`);
await page.screenshot({ path: new URL("../out/sheet.png", import.meta.url).pathname, fullPage: true }); await browser.close(); console.log("out/sheet.png");
