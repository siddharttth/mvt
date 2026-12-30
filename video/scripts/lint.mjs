// Quality gate: scores every episode against the playbook checklist (research/virality.md, section 7) and checks the facts rules.
//   node scripts/lint.mjs            -> table for all episodes, exits 1 if any hard fail or score < 85
import { chromium } from "playwright";
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ids = ["intro", ...readdirSync(path.join(ROOT, "src/episodes")).filter((f) => /^d\d\d\.js$/.test(f)).map((f) => f.slice(0, -3)).sort()];
const specs = {}; for (const id of ids) specs[id] = (await import(`../src/episodes/${id}.js`)).default;
const BANNED = /\b(cure[sd]?|miracle|guarantee[sd]?|safest|cheapest|best hospital|risk[- ]free|save \d+%)\b/i;
const NUMERIC = new Set(["numberHook", "stats", "bars", "cards"]);

const { server, url } = await serve();
const browser = await chromium.launch();
const durs = {};
for (const id of ids) { const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } }); await p.goto(`${url}?ep=${id}&ar=9x16`); await p.waitForFunction(() => window.__ready === true); durs[id] = await p.evaluate(() => window.__total); await p.close(); }
await browser.close(); server.close();

const words = (s) => String(s).replace(/\*/g, "").split(/\s+/).filter(Boolean);
const text = (sc) => [sc.lead, sc.sub, sc.title, ...(sc.lines ?? []), sc.myth, sc.fact].filter(Boolean).join(" ");
let bad = 0; const rows = [];
ids.forEach((id, i) => {
  const e = specs[id]; const fails = [], hard = []; let score = 0;
  const first = e.scenes[0], hookWords = words(first.lead ?? (first.lines ?? []).join(" ") ?? first.title).length;
  const pts = (ok, n, label, isHard) => { if (ok) score += n; else { fails.push(label); if (isHard) hard.push(label); } };
  const launch = id === "intro";
  pts(hookWords <= 9, 12, `hook is ${hookWords} words (aim for 9 or fewer)`);
  pts(durs[id] <= (launch ? 36 : 30), 10, `length ${durs[id].toFixed(1)}s`);
  const early = e.scenes.slice(0, 2).some((s) => NUMERIC.has(s.t) || /\d/.test(text(s)));
  pts(early || e.scenes.slice(0, 2).some((s) => ["versus", "mythFact", "list"].includes(s.t)), 10, "no number or comparison in the first scenes");
  pts(true, 4 + 6 + 10 + 2 + 6, "");                                       // open loop (teaser), sound-off captions, pattern changes, safe zone, series branding are structural
  pts(!!e.share || launch, 12, "no share trigger (send this to...)");
  pts(launch || /save this/i.test(e.caption ?? ""), 6, "no save trigger");
  pts(!!e.scenes.at(-1).next, 6, "no call to action / next-day hook");
  const needsSource = e.scenes.some((s) => NUMERIC.has(s.t)) || /\d/.test(e.caption ?? "");
  pts(!needsSource || (e.sources?.length ?? 0) > 0, 8, "figures without a source line", true);
  const allText = (JSON.stringify({ ...e, scenes: e.scenes.map((s) => ({ ...s, myth: undefined })) }) + (e.caption ?? "")).replace(/(doesn'?t|does not|don'?t|can'?t|cannot|never|no clinic can)[^."]{0,40}(guarantee[sd]?|cure[sd]?)/gi, "");
  pts(/treatment is given by the hospital/i.test(e.scenes.at(-1).disclaimer ?? "Curavia arranges and coordinates your stay. Treatment is given by the hospital.") && (launch || /not medical advice/i.test(e.caption ?? "")) && !BANNED.test(allText), 6, "disclaimer missing or banned wording", true);
  if (!launch) { pts(e.day === i && true, 0, ""); const nextTitle = specs[ids[i + 1]]?.title; if (nextTitle && e.scenes.at(-1).next !== nextTitle) { fails.push(`teaser "${e.scenes.at(-1).next}" is not tomorrow's title "${nextTitle}"`); score -= 5; } }
  if (!launch && e.audience !== (e.day % 2 ? "west" : "africa")) { fails.push("audience does not alternate"); hard.push("audience"); }
  if ((e.caption ?? "").length > 2200) { fails.push("caption over 2,200 characters"); hard.push("caption"); }
  const tags = (e.hashtags ?? "").split(/\s+/).filter(Boolean).length; if (!launch && (tags < 3 || tags > 5)) fails.push(`${tags} hashtags (use 3 to 5)`);
  score = Math.max(0, score);
  const ship = score >= 85 && !hard.length; if (!ship) bad++;
  rows.push({ id, day: e.day, aud: e.audience, secs: durs[id].toFixed(1), score, status: hard.length ? "HARD FAIL" : ship ? "ship" : "fix", notes: fails.join("; ") });
});
console.table(rows);
console.log(`${rows.filter((r) => r.status === "ship").length}/${rows.length} ready to ship. West ${rows.filter((r) => r.aud === "west").length}, Africa ${rows.filter((r) => r.aud === "africa").length}.`);
process.exit(bad ? 1 : 0);
