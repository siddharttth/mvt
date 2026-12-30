# Curavia launch video

A 31-second vertical video (1080 x 1920, 30 fps) for Instagram Reels, TikTok and YouTube Shorts.
It is built from HTML and CSS, drawn frame by frame, so it is exactly repeatable and every word can be edited.

```
video/
  src/            the animation
    index.html, styles.css, main.js     page, brand styles, the timeline and scene wipes
    scenes/s1-hook.js ... s9-cta.js     one file per scene
    lib/                                easing and small drawing helpers
  scripts/
    render.mjs    npm run render           -> out/curavia-launch-9x16.mp4
                  npm run render:preview   -> out/curavia-launch-preview.mp4 (small, fast)
    stills.mjs    npm run stills           -> a PNG every 0.5s in out/stills (or: npm run stills 4.2 9.0)
    contact.mjs, sheet.mjs                 contact sheets of those stills, for a quick review
    serve.mjs                              tiny local server the renderer uses
  assets/         logo mark
  copy/           captions.md: post text, hashtags, alt text
  out/            renders (not committed)
```

## Make it
```
cd video
npm install        # once
npm run render     # about 30 seconds
```
Needs Node, ffmpeg (`brew install ffmpeg`) and the Playwright browsers the web app already uses.

## Storyboard
| Time | Scene | Why |
|---|---|---|
| 0.0 to 3.2 | **POV: you've been waiting 54 weeks** for a knee operation (a counter climbs) | Hook in the first second; a number that moves keeps people watching |
| 3.2 to 5.8 | **Or a bill like $30,000+** | The second pain point, one idea per scene |
| 5.8 to 9.0 | **There's a third option.** Three cities fly to India; the Curavia logo lands | The turn |
| 9.0 to 12.8 | **1. Tell us your case.** Free chat, upload a report | Feature one |
| 12.8 to 16.8 | **2. 2 to 3 hospitals reply in 48 to 72 hours**, quotes side by side | Feature two |
| 16.8 to 20.8 | **3. One coordinator, door to door** (airport, hotel, hospital, flight home) | Feature three |
| 20.8 to 24.6 | **The price gap, honestly** (two comparisons) | Proof, with the range shown |
| 24.6 to 27.6 | **4. Home again, not on your own** (video check-up, records for your doctor) | Feature four |
| 27.6 to 31.2 | **Where care crosses borders** + call to action, handle and disclaimer | Close |

## What "trending" meant here
A search of this month's short-form guides (see the sources in the hand-off note) kept pointing at the same patterns, so the video uses them:
- **Hook inside the first second**, payoff promised by about three seconds.
- **"POV" and "wait for it" openings**, and a counter instead of a talking head.
- **Built for sound off:** big captions, one idea per scene, nothing relies on audio.
- **Fast, purposeful cuts** (a scene every 3 to 4 seconds, with a wipe, not a fade).
- **Numbered features** (1 to 4) so it reads as a series you can follow up on.

No trending song, meme, face or person is used, on purpose: none of them is ours to use commercially.
Vertical safe area: key text sits between y 250 and y 1600 so the app's buttons and caption don't cover it.

## Claims in the video (check before every post)
| On screen | Source |
|---|---|
| 54 weeks (53.6), knee surgery wait in Canada | Fraser Institute, *Waiting Your Turn* 2026: orthopaedic surgery, GP referral to treatment, national median |
| $30,000 to $50,000 US knee replacement; $5,000 to $10,000 India | Public price guides; same indicative ranges as the website (procedure only) |
| UK heart bypass $25,000 to $40,000; India $6,000 to $12,000 | Same, as on the website |
| 2 to 3 hospitals, 48 to 72 hours | Curavia's own promise. **The team must confirm this before posting** |
| Hospital A, B, C and their prices | **Examples for illustration**, labelled on screen; not real quotes |
| One coordinator, airport to flight home; video check-ups; records for your doctor | How Curavia works, as described on the website |

The final card carries the disclaimer: Curavia arranges and coordinates your stay; treatment is given by the hospital; prices are indicative.
No doctor, patient or hospital name or photo appears, because each would need its own written permission.

## Change something
Open the scene file, edit the text or the timing numbers (`seg(t, start, duration)`), then `npm run stills 5.0` to look at a frame and `npm run render` to export.
Colours are the brand four plus the off-white card; fonts are Instrument Serif and Plus Jakarta Sans, installed from npm.
