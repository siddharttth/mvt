---
name: motion-graphics
description: Build, change or render Curavia's animated videos (templates, episodes, original music, covers) in the video/ folder. Use whenever a video, cover or soundtrack needs to be made or edited.
---

# Motion graphics in video/

Everything is HTML drawn frame by frame by Playwright, then muxed with original audio by ffmpeg. A frame is a pure function of time, so renders are exactly repeatable.

## Layout
- `src/episodes/dNN.js`: one file per video. Data only: scenes, share line, cover, caption, sources. `_kit.js` adds the series furniture (audience tag, music settings, call to action, caption footer).
- `src/templates/`: reusable scenes: `numberHook`, `statement`, `list` (check, number, timeline), `chat`, `cards`, `bars`, `route`, `mythFact`, `stats`, `versus`, `cta`, `cover`. Each returns `{ dur, bg, update(t), cues }`. Add a template by copying one and exporting it from `index.js`.
- `src/audio/engine.js`: original music and effects synthesised offline with WebAudio (no samples). Styles `west` and `afro` (log drum, shaker, kalimba), a different key, tempo and chord loop per day. Scenes list sound cues (`tick`, `pop`, `chime`, `impact`, `riser`); every scene change gets a whoosh.
- `scripts/`: `render.mjs` (video + audio + covers), `lint.mjs` (quality gate), `captions.mjs`, `calendar.mjs`, `stills.mjs`, `peek.mjs`, `sheet.mjs`, `grid.mjs` (profile grid preview).

## Commands
```
node scripts/render.mjs d07          # one day
node scripts/render.mjs all --jobs 3 # everything, about 3 minutes
node scripts/stills.mjs d07 9x16 1.0 4.0 8.0 && node scripts/sheet.mjs d07   # look at frames without rendering
node scripts/lint.mjs                # must pass before posting
node scripts/captions.mjs && node scripts/calendar.mjs
```

## Craft rules
- Brand only: navy `#123458`, lime `#E6EEC9`, teal `#35858E`, sky `#4E8D9C`, off-white cards. Fonts: Instrument Serif and Plus Jakarta Sans.
- 1080 x 1920, 30 fps, vertical. West videos and covers lead on navy, Africa videos lead on lime covers so the grid alternates.
- Keep key content between y 350 and y 1480 (Reels overlays the top 14% and the bottom third). Covers keep the title inside the central 3:4 crop (y 240 to 1680).
- Use `*word*` for the accent italic. Keep punctuation attached to words.
- Audio is normalised to -14 LUFS, true peak under -1.5 dB. After a render, check loudness (`ffmpeg -i f.mp4 -af ebur128 -f null -`) and look at the stills. Nobody has listened to the generated music in this repo's history: **listen before posting** and change `music` in the episode (key, bpm, progression, seed) if a track doesn't feel right.
- Never add faces, partner hospital names or logos, or third-party music.
