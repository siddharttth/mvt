// Writes month/README.md: the 30-day calendar, generated from the episode scripts so it never drifts.
//   node scripts/calendar.mjs [YYYY-MM-DD for Day 1]
import { writeFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const start = new Date((process.argv[2] ?? "2026-12-31") + "T12:00:00Z");
const ids = readdirSync(path.join(ROOT, "src/episodes")).filter((f) => /^d\d\d\.js$/.test(f)).map((f) => f.slice(0, -3)).sort();
const rows = [];
for (const id of ids) {
  const e = (await import(`../src/episodes/${id}.js`)).default;
  const date = new Date(start.getTime() + (e.day - 1) * 864e5).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const first = e.scenes[0]; const hook = String(first.lead ?? (first.lines ?? []).join(" ")).replace(/\*/g, "").replace(/\s+/g, " ");
  rows.push(`| ${e.day} | ${date} | ${e.audience === "west" ? "US · Canada · UK" : "Africa"} | [${e.title}](day-${id.slice(1)}-${e.slug}/caption.md) | ${hook} |`);
}
writeFileSync(path.join(ROOT, "month/README.md"), `# 30 days, 30 things about Curavia

One reel a day, after the launch video in \`../intro/\`. Odd days speak to patients in the **US, Canada and UK**; even days to patients in **Africa** (Kenya, Ghana, Tanzania, Uganda, South Africa). The profile grid alternates navy and lime covers, so the two audiences read as a chessboard.

Each folder holds \`reel-9x16.mp4\` (1080 x 1920, about -14 LUFS, music and effects included), \`cover-9x16.png\` and \`caption.md\` (paste-ready caption, hashtags, alt text, sources, first comment).

| Day | Date* | For | Topic (caption + sources) | Opening line |
|---|---|---|---|---|
${rows.join("\n")}

*Dates assume Day 1 is ${start.toUTCString().slice(0, 16)}. Re-run \`node scripts/calendar.mjs YYYY-MM-DD\` if you start another day.

## Posting routine (each day)
1. Upload \`reel-9x16.mp4\`; choose \`cover-9x16.png\` as the cover (it is designed for the profile grid's 3:4 crop).
2. Paste \`caption.md\`'s caption and hashtags. Add the alt text.
3. Post, then pin the first comment from \`caption.md\` right away.
4. Answer every comment in the first hour. Ask the audience which topic to cover next, and use the answers.
5. Check the figures in the **Sources and checks** section of that day's \`caption.md\` before you post, especially the ones marked "re-check".
6. Once a week, open Insights: keep the formats and topics that hold viewers past the first seconds, and drop the rest.

## Rules that keep the series safe
- Every number on screen has a source and a year on screen or in the caption. Do not post a video whose claim you cannot source.
- No cure, guarantee, "cheapest" or "save X%" language. No before and after. No real patient, doctor or hospital shown or named without written permission.
- Prices are indicative and come from public price guides, not from Curavia quotes. Replace them with real quote ranges once you have them.
- Music is original and made for this series. If you add a trending sound, choose it inside Instagram's business library, not from a download.
`);
console.log("month/README.md written for", ids.length, "days");
