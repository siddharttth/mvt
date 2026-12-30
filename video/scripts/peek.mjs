// Look at a rendered video without opening a player: node scripts/peek.mjs <file.mp4> 1.0 5.5 12 ...  -> out/peek.png
import { chromium } from "playwright";
import { spawnSync } from "node:child_process";
import { readFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
const [file, ...times] = process.argv.slice(2);
const dir = path.join(tmpdir(), "curavia-peek"); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
const dims = JSON.parse(spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "json", file]).stdout).streams[0];
const land = dims.width > dims.height, w = land ? 640 : 270, hh = land ? 360 : 480;
times.forEach((t, i) => spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", String(t), "-i", file, "-frames:v", "1", "-vf", `scale=${w}:${hh}`, path.join(dir, `${String(i).padStart(2, "0")}.png`)]));
const cols = land ? 3 : times.length;
const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: cols * (w + 6) + 8, height: Math.ceil(times.length / cols) * (hh + 6) + 8 } });
await page.setContent(`<body style="margin:4px;background:#111;display:flex;flex-wrap:wrap;gap:6px">${times.map((t, i) => `<img style="width:${w}px;height:${hh}px" src="data:image/png;base64,${readFileSync(path.join(dir, String(i).padStart(2, "0") + ".png")).toString("base64")}">`).join("")}</body>`);
mkdirSync("out", { recursive: true }); await page.screenshot({ path: "out/peek.png", fullPage: true }); await browser.close(); console.log("out/peek.png");
