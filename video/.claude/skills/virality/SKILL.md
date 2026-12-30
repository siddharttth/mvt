---
name: virality
description: Decide what goes in a Curavia short video so it hooks, gets shared and saved, and stays safe. Use before writing or changing any script in video/src/episodes, and when scoring a video.
---

# Virality for Curavia reels

Curavia sells trust in a health decision, so a video earns attention with a real number and keeps it by being useful. Never trade accuracy for reach.

Read `research/virality.md` (Instagram specs, hook evidence) and the fact sheets `research/west.md`, `research/africa.md` before writing. Only use claims from their "safe to put in a video" lists.

## Every script needs
1. **A hook in the first second**: no logo card. A moving number, a "POV", or a question the viewer owns. Nine words or fewer.
2. **One idea.** Aim for 12 to 20 seconds. End the moment it's done.
3. **A concrete number or comparison in the first 5 seconds**, with its source and year on screen.
4. **A pattern change at least every 3 seconds** (new scene, counter, list item).
5. **Sound-off captions** inside the safe zone: key text between y 350 and y 1480, nothing important in the right 230 px.
6. **A share trigger:** "Send this to someone who...". **A save trigger:** a checklist or steps worth keeping.
7. **One call to action** and a teaser for tomorrow's title (an open loop for the next day).
8. **A disclaimer** on screen and in the caption: "Curavia arranges and coordinates your stay; treatment is given by the hospital. General information, not medical advice."

## Audience
- **US / Canada / UK:** waiting lists, cost, insurance gaps, trust, follow-up at home.
- **Africa (Kenya, Ghana, Tanzania, Uganda, South Africa):** access to specialists, logistics (visa, airport, family), safety and scams, someone who looks after you. Lead with trust. No saviour tone, no fear.
- Alternate by day: odd days west, even days Africa.

## Never
- Cure, guarantee, miracle, "cheapest", "save X%", before and after.
- Unverified figures. Check `research/*.md` for "do not use" lists (e.g. no Nigerian "$1 billion", no e-visa validity period, no flight routes without an airline source).
- A real person's face, a partner hospital's name or logo, or unlicensed music.

## Check
`node scripts/lint.mjs` scores each episode against the playbook's 13-point checklist (85 or more ships; a missing source or disclaimer is a hard fail). Fix the notes it prints before rendering.

## Hook types (used in every episode, field `hook`)

Every video opens with a `hero` scene: a moving illustration fills the frame at second 0, with the headline and (for stat hooks) a counting number. Never open on a blank frame or a logo.

| Hook | Use it when | Example |
|---|---|---|
| Visual pattern interrupt | the topic can be drawn | queue of people (NHS wait), visa office, a person holding a name sign |
| Stat on a map or clock | the number is the story | 20+ African countries with no radiotherapy unit; 72 hours |
| Open-loop question | the answer is in the video | "Is surgery abroad safe? 5 checks." |
| Warning / stakes | a mistake costs money or health | "Scam-proof your medical trip in 20 seconds." |
| Contrarian line | there is a common wrong belief | "Cancer diagnosis? Opinion first. Travel second." |
| Vote (A/B) | the last scene, to earn comments | `poll` scene before the CTA |

Rules: say what to draw, not just what to write (queue = line of people, time = clocks, countries = maps, meeting = two people, airlines = their logos with the no-affiliation line). Keep the hook inside y 350-1480 (Reels UI covers the rest). One idea per video.
