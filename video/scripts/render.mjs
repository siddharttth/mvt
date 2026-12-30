// Renders the video: every frame is drawn at an exact time, then piped into ffmpeg.
//   npm run render            -> out/curavia-launch-9x16.mp4   (1080x1920, 30fps, H.264)
//   npm run render:preview    -> out/curavia-launch-preview.mp4 (540x960, 15fps, fast)
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { serve } from "./serve.mjs";

const preview = process.argv.includes("--preview");
const outDir = new URL("../out/", import.meta.url).pathname;
mkdirSync(outDir, { recursive: true });
const file = outDir + (preview ? "curavia-launch-preview.mp4" : "curavia-launch-9x16.mp4");

const { server, url } = await serve();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on("pageerror", (e) => { console.error("page error:", e.message); process.exit(1); });
await page.goto(url);
await page.waitForFunction(() => window.__ready === true);
const total = await page.evaluate(() => window.__total);
const fps = preview ? 15 : 30;
const frames = Math.round(total * fps);

const args = ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
  "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-shortest",
  ...(preview ? ["-vf", "scale=540:960"] : []),
  "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", preview ? "26" : "16", "-preset", preview ? "veryfast" : "slow",
  "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart", file];
const ff = spawn("ffmpeg", args, { stdio: ["pipe", "inherit", "inherit"] });
const done = new Promise((resolve, reject) => { ff.on("close", (c) => (c === 0 ? resolve() : reject(new Error("ffmpeg exited " + c)))); });

for (let i = 0; i < frames; i++) {
  await page.evaluate((t) => window.renderAt(t), i / fps);
  const jpg = await page.screenshot({ type: "jpeg", quality: 96 });
  if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once("drain", r));
  if (i % 60 === 0) process.stdout.write(`\rframe ${i}/${frames}`);
}
ff.stdin.end();
await done;
await browser.close(); server.close();
console.log(`\ndone: ${file} (${total.toFixed(1)}s, ${frames} frames)`);
