// Frame audit: 8 evenly spaced frames per video, N videos per sheet.  node scripts/audit.mjs [per-sheet=3]  -> out/audit/sheet-XX.png
import { chromium } from "playwright";
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
const ROOT = new URL("../", import.meta.url).pathname, per = Number(process.argv[2] ?? 3), N = 8;
const vids = [["intro", path.join(ROOT, "intro/reel-9x16.mp4")], ...readdirSync(path.join(ROOT, "month")).filter((d) => d.startsWith("day-")).sort().map((d) => [d.slice(0, 6), path.join(ROOT, "month", d, "reel-9x16.mp4")])];
const tmp = path.join(tmpdir(), "curavia-audit"); rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true }); mkdirSync(path.join(ROOT, "out/audit"), { recursive: true });
const browser = await chromium.launch();
for (let s = 0; s * per < vids.length; s++) {
  const group = vids.slice(s * per, s * per + per);
  const rows = group.map(([name, file]) => {
    const dur = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).stdout.toString());
    return { name, frames: Array.from({ length: N }, (_, i) => { const t = (dur * (i + 0.4)) / N, f = path.join(tmp, `${name}-${i}.png`); spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", t.toFixed(2), "-i", file, "-frames:v", "1", "-vf", "scale=270:480", f]); return { f, t }; }) };
  });
  const page = await browser.newPage({ viewport: { width: N * 276 + 8, height: group.length * 506 + 8 } });
  await page.setContent(`<body style="margin:4px;background:#000;color:#fff;font:13px sans-serif">${rows.map((r) => `<div style="display:flex;gap:6px;margin-bottom:6px">${r.frames.map((x, i) => `<div><img style="width:270px;height:480px;display:block" src="data:image/png;base64,${readFileSync(x.f).toString("base64")}"><span>${r.name} · ${x.t.toFixed(1)}s</span></div>`).join("")}</div>`).join("")}</body>`);
  await page.screenshot({ path: path.join(ROOT, `out/audit/sheet-${String(s + 1).padStart(2, "0")}.png`), fullPage: true }); await page.close();
}
await browser.close(); console.log("sheets:", Math.ceil(vids.length / per));
