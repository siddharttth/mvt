// Renders episodes: video frames + original music/SFX + final mix, in 9:16 and 16:9, plus covers.
//   node scripts/render.mjs intro
//   node scripts/render.mjs d07 --ar 9x16
//   node scripts/render.mjs all --jobs 3          (every episode, three at a time)
//   flags: --ar 9x16 (default) | 16x9 | both  --no-audio  --cover-only  --preview
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, readdirSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (n) => args.includes("--" + n);
const opt = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? args[i + 1] : d; };
const target = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--ar" && args[args.indexOf(a) - 1] !== "--jobs") ?? "intro";
const ars = opt("ar", "9x16") === "both" ? ["9x16", "16x9"] : [opt("ar", "9x16")]; // vertical only by default

const allIds = () => ["intro", ...readdirSync(path.join(ROOT, "src/episodes")).filter((f) => /^d\d\d\.js$/.test(f)).map((f) => f.replace(".js", "")).sort()];

/** intro -> intro/, d07 -> month/day-07-<slug>/ */
async function outDirFor(page, url, id) {
  const slug = await page.evaluate(async (id) => (await import(`/src/episodes/${id}.js`)).default.slug, id);
  const dir = id === "intro" ? path.join(ROOT, "intro") : path.join(ROOT, "month", `day-${id.slice(1)}-${slug}`);
  mkdirSync(dir, { recursive: true });
  return dir;
}

/** Two-pass loudness normalisation to -14 LUFS (what Instagram targets), true peak under -1.5 dB. */
async function loudnessFilter(wavPath) {
  const out = await new Promise((res) => { const p = spawn("ffmpeg", ["-hide_banner", "-nostats", "-i", wavPath, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"]); let e = ""; p.stderr.on("data", (d) => (e += d)); p.on("close", () => res(e)); });
  const j = JSON.parse(out.slice(out.lastIndexOf("{"), out.lastIndexOf("}") + 1));
  return `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`;
}

function wav(pcmB64, sr) {
  const pcm = Buffer.from(pcmB64, "base64"), h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVEfmt ", 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22);
  h.writeUInt32LE(sr, 24); h.writeUInt32LE(sr * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

async function renderEpisode(browser, url, id) {
  const ctxPage = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await ctxPage.goto(url + "?ep=" + id + "&ar=9x16"); await ctxPage.waitForFunction(() => window.__ready === true);
  const dir = await outDirFor(ctxPage, url, id);
  const meta = await ctxPage.evaluate(() => window.__meta);
  await ctxPage.close();

  // covers
  for (const ar of ars) {
    const size = ar === "16x9" ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 };
    const p = await browser.newPage({ viewport: size });
    await p.goto(`${url}?ep=${id}&ar=${ar}&cover=1`); await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(dir, `cover-${ar}.png`) }); await p.close();
  }
  if (flag("cover-only")) return dir;

  // audio, once per episode (both aspect ratios share the same timeline)
  let wavPath = null;
  if (!flag("no-audio")) {
    const ap = await browser.newPage(); ap.on("pageerror", (e) => { throw e; });
    await ap.goto(url + "audio.html"); await ap.waitForFunction(() => window.__ready === true);
    const out = await ap.evaluate((m) => window.renderTrack(m), meta); await ap.close();
    wavPath = path.join(tmpdir(), `curavia-${id}.wav`); writeFileSync(wavPath, wav(out.pcm, out.sampleRate)); var loud = await loudnessFilter(wavPath);
  }

  for (const ar of ars) {
    const size = ar === "16x9" ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 };
    const page = await browser.newPage({ viewport: size });
    page.on("pageerror", (e) => { console.error(id, "page error:", e.message); process.exit(1); });
    await page.goto(`${url}?ep=${id}&ar=${ar}`); await page.waitForFunction(() => window.__ready === true);
    const total = await page.evaluate(() => window.__total), fps = flag("preview") ? 15 : 30, frames = Math.round(total * fps);
    const file = path.join(dir, ar === "9x16" ? "reel-9x16.mp4" : "wide-16x9.mp4");
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
      ...(wavPath ? ["-i", wavPath, "-af", loud] : ["-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo"]), "-shortest",
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", flag("preview") ? "26" : "17", "-preset", flag("preview") ? "veryfast" : "medium", "-r", String(fps),
      "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-movflags", "+faststart", file], { stdio: ["pipe", "inherit", "inherit"] });
    const done = new Promise((res, rej) => ff.on("close", (c) => (c === 0 ? res() : rej(new Error("ffmpeg " + c)))));
    for (let i = 0; i < frames; i++) {
      await page.evaluate((t) => window.renderAt(t), i / fps);
      const jpg = await page.screenshot({ type: "jpeg", quality: 95 });
      if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once("drain", r));
    }
    ff.stdin.end(); await done; await page.close();
    console.log(`${id} ${ar}: ${path.relative(ROOT, file)} (${total.toFixed(1)}s)`);
  }
  if (wavPath) rmSync(wavPath, { force: true });
  return dir;
}

const { server, url } = await serve();
const browser = await chromium.launch();
try {
  const ids = target === "all" ? allIds() : target.split(",");
  const jobs = Number(opt("jobs", 1));
  if (jobs > 1 && ids.length > 1) {
    // worker pool: each worker is its own process with its own browser
    const queue = [...ids]; const run = () => new Promise((resolve) => {
      const next = () => { const id = queue.shift(); if (!id) return resolve(); const c = spawn("node", [process.argv[1], id, ...args.filter((a, i) => a !== target && !(args[i - 1] === "--jobs") && a !== "--jobs")], { stdio: "inherit" }); c.on("close", next); }; next(); });
    await Promise.all(Array.from({ length: jobs }, run));
  } else for (const id of ids) await renderEpisode(browser, url, id);
} finally { await browser.close(); server.close(); }
