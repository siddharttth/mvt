import { chromium } from "playwright";
import { readdirSync, readFileSync } from "node:fs";
const dir = new URL("../out/", import.meta.url).pathname;
const fs = readdirSync(dir + "stills").filter((f) => /^d\d+-/.test(f)).sort();
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1500, height: 500 * Math.ceil(fs.length / 5) } });
await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(5,300px);background:#000">${fs.map((f) => `<img src="data:image/png;base64,${readFileSync(dir + "stills/" + f).toString("base64")}" style="width:300px;height:500px">`).join("")}</body>`);
await p.waitForTimeout(600); await p.screenshot({ path: `${dir}fix.png` });
await b.close();
