// How the profile grid will look: node scripts/grid.mjs  -> out/grid.png (covers, newest first, cropped to Instagram's 3:4 grid tile)
import { chromium } from "playwright";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
const ROOT = new URL("../", import.meta.url).pathname;
const dirs = [...readdirSync(path.join(ROOT, "month")).sort().reverse().map((d) => path.join(ROOT, "month", d)), path.join(ROOT, "intro")];
const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 3 * 316 + 8, height: 800 } });
await page.setContent(`<body style="margin:4px;background:#000;display:grid;grid-template-columns:repeat(3,310px);gap:6px">${dirs.map((d) => `<div style="width:310px;height:413px;overflow:hidden;position:relative"><img style="position:absolute;top:-66px;width:310px" src="data:image/png;base64,${readFileSync(path.join(d, "cover-9x16.png")).toString("base64")}"></div>`).join("")}</body>`);
await page.screenshot({ path: path.join(ROOT, "out/grid.png"), fullPage: true }); await browser.close(); console.log("out/grid.png", dirs.length);
