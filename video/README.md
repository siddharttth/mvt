# Curavia video studio

The launch video and the **30 days, 30 things** series, all vertical 9:16 (1080 x 1920, 30 fps) with original music and sound effects, plus one cover image per video.

```
video/
  intro/            launch video: reel-9x16.mp4, cover-9x16.png, caption.md
  month/            day-01-... to day-30-...: each has reel-9x16.mp4, cover-9x16.png, caption.md
    README.md       the 30-day calendar and the daily posting routine
  src/              the engine: episodes (one file per day), templates, audio, styles
  scripts/          render, quality gate, captions, calendar, preview tools
  research/         vetted fact sheets and the virality playbook (sources and confidence)
  .claude/skills/   `virality` and `motion-graphics`: how we decide and how we build
```

## Make or change a video
```
cd video && npm install              # once (needs Node, ffmpeg and Playwright's Chromium)
node scripts/render.mjs d07          # one day (video, music, cover)
node scripts/render.mjs all --jobs 3 # all 31 in about 3 minutes
node scripts/lint.mjs                # quality gate: must pass (scores each script out of 100)
node scripts/captions.mjs && node scripts/calendar.mjs
```
To change a video, edit `src/episodes/dNN.js` (text, numbers, scene order). To preview without rendering: `node scripts/stills.mjs d07 9x16 1 4 8 && node scripts/sheet.mjs d07`.

## How it is made
- **Picture:** HTML templates drawn frame by frame, so every render is identical. Brand colours and fonts only.
- **Sound:** music and effects are synthesised in code (no samples, nothing licensed), a different key, tempo and groove each day: a soft pop groove for US, Canada and UK days, an amapiano-style log-drum groove for African days. Effects follow the picture: a whoosh on each cut, ticks on counters, a riser into the call to action. Each file is normalised to -14 LUFS.
- **Facts:** every number comes from `research/west.md` or `research/africa.md` and is listed in each day's `caption.md` with its source. Prices are indicative until they are replaced by real quotes.

## Honest limits
- The generated music was verified by measurement (loudness, peaks, spectrum), not by ear. Listen to a few before posting; each day's `music` block in its episode file changes the key, tempo and chords.
- Re-check anything marked "re-check" in a day's sources (for example the e-visa country count and the Kenya arrivals figure) before posting.
- The 48 to 72 hour promise is Curavia's own: the team must confirm it.


## Illustrations and hooks

Every episode opens with a `hero` scene (illustration + headline, visible at frame 0) and ends with a `poll` scene (A/B question for comments) before the call to action. Illustrations live in `src/art/` (people, queue, meeting, visa office, clocks, calendars, real Natural Earth maps through d3-geo, treatment icons, airline logos). Add one to any scene with `art: { type: "queue" }` (see `src/art/index.js` for types and options). `node scripts/audit.mjs 3` writes frame sheets to `out/audit/` for a visual review of every video.

Airline logos (Ethiopian Airlines, IndiGo) are trademarks of their owners, shown only to name the airlines, with an on-screen no-affiliation line.
