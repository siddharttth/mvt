// Puts a handful of stills side by side at a readable size: node scripts/sheet.mjs 1.0 4.6 ...
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const dir = new URL("../out/stills/", import.meta.url).pathname;
const names = process.argv.slice(2).map((t) => `t${Number(t).toFixed(1).padStart(5, "0")}.png`);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: names.length * 380 + 8, height: 700 } });
await page.setContent(`<body style="margin:4px;background:#111;display:flex;gap:6px">${names.map((f) => `<img style="width:374px;height:665px" src="data:image/png;base64,${readFileSync(dir + f).toString("base64")}">`).join("")}</body>`);
await page.screenshot({ path: new URL("../out/sheet.png", import.meta.url).pathname });
await browser.close();
