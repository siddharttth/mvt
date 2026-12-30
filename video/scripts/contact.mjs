// Builds out/contact.png: every still on one sheet, for a quick look at the whole video.
import { chromium } from "playwright";
import { readFileSync, readdirSync } from "node:fs";
const dir = new URL("../out/stills/", import.meta.url).pathname;
const files = readdirSync(dir).filter((f) => f.endsWith(".png")).sort();
const cols = 8, w = 180, h = 320;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: cols * (w + 8) + 8, height: 800 } });
await page.setContent(`<body style="margin:8px;background:#111;display:grid;grid-template-columns:repeat(${cols},${w}px);gap:8px;font:12px sans-serif;color:#fff">${files.map((f) => `<figure style="margin:0"><img style="width:${w}px;height:${h}px" src="data:image/png;base64,${readFileSync(dir + f).toString("base64")}"><figcaption>${f.slice(1, -4)}s</figcaption></figure>`).join("")}</body>`);
await page.screenshot({ path: new URL("../out/contact.png", import.meta.url).pathname, fullPage: true });
await browser.close(); console.log("out/contact.png", files.length);
