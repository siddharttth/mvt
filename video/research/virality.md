# Virality playbook: "30 days, 30 things about Curavia" (Instagram Reels)

Researched 2026-12-30. Labels: **HIGH** = Instagram/Meta own statement or large dataset. **MEDIUM** = reputable tool vendor citing data, or multiple sources agree. **LOW** = single vendor blog or my judgment. **FOLKLORE** = widely repeated, no primary source found.

**Honest limit:** I found no 2026 large-dataset study of hooks. Most "algorithm 2026" pages are vendor blogs that restate Mosseri's Jan 2025 remarks. I did not read Mosseri's original video. Every number below is tagged.

---
## 1. What Reels ranking rewards
| Claim | Label | Source |
|---|---|---|
| Top three signals per Mosseri: watch time, likes, sends (shares via DM). Track avg watch time, likes/reach, sends/reach. Sends matter a bit more for non-followers, likes for followers. Exact weights are unpublished; any percentages are guesses. | MEDIUM (secondhand quotes of Mosseri, Jan 2025; consistent across sources) | https://reachbrief.com/articles/instagram-ranks-sends-per-reach-above-likes-for-new-audiences , https://postd.ai/blog/news/instagram-algorithm-2026 , https://zoyaapp.io/resources/instagram-reels-algorithm |
| Originality: reposts/watermarked re-uploads and aggregators lose recommendations; original creators get credit (Apr 2026). The "10 reposts in 30 days" threshold is unverified. | MEDIUM (trade press) | https://petapixel.com/2026/04/30/new-instagram-policies-target-reposted-content/ , https://tubefilter.com/2026/04/30/instagram-removes-algorithm-recommendations-repost-content-aggregator |
| Trial Reels: shown to non-followers first, not on grid/followers' feeds; shares to followers if you tap, or auto-share if views in first 72h are good; metrics after ~24h. Eligibility figures conflict (200 vs 1,000 followers): check the app. | HIGH (Instagram creators blog) | https://creators.instagram.com/blog/instagram-trial-reels , https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first-see-what-perfo/ |
| Skip rate (leave within 3s) and views-over-time appear in Insights (Apr 2026 claim). | LOW (one vendor) | https://wiro.ae/articles/instagram-ranking-signals-2026 |
| Posting frequency: no official number found. "Consistency beats volume" is advice, not a stated signal. | FOLKLORE | n/a |
| Exact weights, "two-way conversation is a signal", "40-60% more reach for originals": | FOLKLORE | vendor blogs only |

**Implication:** design for (a) watch time/loop, (b) sends, (c) likes. Use Trial Reels to A/B the hook (post the same idea with two hooks as trials, keep the winner).

## 2. Technical specs
| Item | Value | Label / source |
|---|---|---|
| Resolution / ratio | 1080x1920, 9:16 (min 720 wide) | MEDIUM https://www.hopperhq.com/blog/instagram-reel-size/ |
| Length | Up to 3 min in-app, longer uploads allowed on some accounts. **Our target: 15-30 s** (see §3). No official "ideal length". | MEDIUM |
| Format | MP4 (or MOV), H.264 video, AAC audio >=128 kbps, >=30 fps, <=4 GB | MEDIUM same |
| Cover | Upload/design 1080x1920. **Grid shows the central 3:4 = 1080x1440** (crops 240 px top and 240 px bottom). Keep title/face inside y=240..1680; keep text inside x=~35..1045 (about 1013 px wide). An "official" 420x654 cover figure was cited by one guide; conflicts, so ignore and design at 1080x1920. | MEDIUM (several vendors agree, no Meta page found): https://www.kapwing.com/resources/instagrams-new-grid-layout-size-and-dimensions-2025/ , https://www.oktopost.com/blog/instagram-grid-size-guide/ |
| Reel UI safe zone | Keep key text/face out of: top 14% (270 px), bottom 35% (670 px; use 40% if a disclaimer/ad overlay), right column bottom 40% (rightmost ~230 px), 6% each side. Safe box ~950x980 centred. | LOW-MEDIUM (one vendor) hopperhq link above |
| 16:9 cut | For YouTube/LinkedIn/site, not Reels (it letterboxes). Do not upload 16:9 as a Reel. | my judgment |
| Caption | Limit 2,200 characters; only the first ~125 chars show before "more", so put the hook + keyword first. | MEDIUM (long-standing; not re-verified this run) |
| Hashtags | Hard cap 30. Instagram has pushed fewer, relevant tags; a "3-5" rule is commonly quoted but I found no Mosseri/Instagram statement; one report says captions may be limited to 5 tags (unconfirmed). **Use 3-5 specific tags + keywords in caption.** Hashtags do not boost reach (reported Mosseri view). | LOW |
| Loudness | No Instagram spec. Common target: -14 LUFS integrated, -1 dBTP peak, music 12-14 dB under voice. Some use -16. Meta's encoder doesn't enforce a level. | LOW https://engineering.fb.com/2023/04/11/video-engineering/high-quality-audio-xhe-aac-codec-meta/ |
| Audio for business accounts | Business accounts often lack the full licensed library; they get Meta's royalty-free Sound Collection (~14,000 tracks per Instagram help) or **your own licensed/royalty-free audio** uploaded in the file. Licensed pop music is a copyright/mute risk for brands. **Recommendation: original voiceover + cleared royalty-free bed baked into the file** (keeps us eligible for ads/boosting; "Reels can't use licensed music" when boosting). Trending *original* audio can be added only if our account can access it: check per account. | MEDIUM (Instagram Help + vendors, vendors have interests) https://help.instagram.com/iphone-app/329208821595430 |

## 3. Hooks, loops, text
**Evidence:** Instagram surfaces a 3-second skip metric and ranks watch time (HIGH that watch time ranks; MEDIUM that skip rate is shown). **Everything about specific hook words and percentages is vendor opinion (LOW).** The "60% past 3s" and "7-15 s gets 60-80% retention" claims are unsourced (FOLKLORE until verified); the length advice conflicts across vendors (7-15 vs 7-90 s).
Practical rules (judgment + vendor consensus):
- Frame 1 must already be the payoff image or a face/number, never a logo/title card. Motion in the first 0.5 s.
- Hook formulas that are widely used (LOW, untested by us): (1) **Number + stake**: "Heart surgery: $120,000 in the US, $8,000 in Delhi." (2) **Contradiction/myth**: "Everyone thinks medical travel is risky. Check this." (3) **Open question**: "Why do 40,000 Americans fly to India for surgery?" (verify any number before using; see §6). (4) **Direct address + audience tag**: "If you're waiting 6 months for a knee replacement in Canada…" (5) **Result first**, process after.
- Spoken hook <= 8 words, on-screen hook <= 6 words, fully readable in 1.5 s.
- **Open loop:** promise at 0:01, pay off at the end ("number 3 saves the most"). **Loop:** make the last frame/line grammatically continue into the first line so replays count as watch time (loops are a common trick; effect size unverified, LOW).
- **Pattern interrupt:** change shot/zoom/sound every ~1.5-3 s (FOLKLORE on exact cadence; sound-off retention depends on it).
- **Captions:** burn-in subtitles for all speech (most people watch muted; widely cited, MEDIUM). Word-by-word highlight, high contrast, 2 lines max, inside the safe zone.
- **Length:** 15-30 s default; one idea per video; end the moment the idea is done.

## 4. Numbered / 30-day series
Evidence here is thin: no Instagram statement about series. Everything below is practitioner practice (LOW/FOLKLORE) except where noted.
- Series brand: fixed title card position ("Day 7/30"), same colour tag, same cover template, so the grid reads as a set. Put the day number in the cover and the first caption line.
- Post at the same time daily (audience habit; no algorithm proof, FOLKLORE). Pick the slot using Insights "most active times" per audience; our alternating US/Canada vs Africa audiences differ in time zones, so alternate slots or pick an overlap (e.g. 13:00-15:00 UTC): test.
- Comment prompts: ask a binary or fill-in question tied to the next day ("Which country should Day 12 cover?"). Reply to early comments within the first hour with a video or pinned reply (reply features are Instagram-supported; ranking benefit unproven).
- "Part 2" mechanics: end Day N with a one-line teaser of Day N+1 and a Follow CTA; pin the series playlist/highlight; link back from comments on high performers.
- Skipping days: no documented penalty. Consequence is lost habit and broken "Day N" narrative: **if you miss a day, don't backfill silently; post "Day N" late and keep numbering** (judgment). Batch-produce 3-5 ahead and schedule.
- Use Trial Reels for the first 3-5 days to find which hook style wins per audience.

## 5. Shareability and saves
- **Sends** are the ranked signal. Triggers (LOW, practitioner consensus): content that says "someone I know needs this" (specific person: "send this to your dad who's waiting on a bypass"), identity/relatable, surprise price comparison, useful warning.
- **Saves** (utility): checklists ("7 questions to ask before travelling for surgery"), cost breakdown tables, myth vs fact, step timelines ("Day 1 to Day 14 of your trip"), document checklists. Tell the viewer "save this for when you need it".
- Comment-bait that isn't spammy: a genuine choice question ("Would you recover at a hospital or a hotel?"), request for topics. Avoid "comment YES for the link" automation: Meta de-ranks engagement bait (HIGH that engagement bait is demoted per Meta's content distribution guidelines: https://transparency.meta.com/features/approach-to-ranking/content-distribution-guidelines/ ; check that page's current wording).

## 6. Health / cross-border service credibility and Meta rules
**Meta rules (HIGH):**
- Recommendation guidelines: Instagram does not recommend content with exaggerated health claims ("miracle cures"), content selling products/services based on health claims, cosmetic-procedure content; sensational/commercial health posts get lower distribution. https://transparency.meta.com/features/approach-to-ranking/content-distribution-guidelines/sensationalist-health-content-commercial-health-posts , Instagram Help: https://help.instagram.com/313829416281232
- Misinformation policy (health harm): https://transparency.meta.com/policies/community-standards/misinformation
- Ads (if boosted): https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness ; cosmetic procedures: https://transparency.meta.com/policies/ad-standards/content-specific-restrictions/cosmetic-procedures-and-wellness (18+ targeting) ; personal health/appearance: https://transparency.meta.com/policies/ad-standards/objectionable-content/personal-health-and-appearance (no before/after implying negative self-image).
- Partnerships: content labelled "paid partnership" is reviewed against Branded Content policies (Oversight Board ketamine case): https://transparency.meta.com/oversight/oversight-board-cases/ketamine-medical-treatment/ . Since hospitals are partners, **use the Paid partnership label**.
- I found nothing Meta-specific on "medical tourism" or required disclaimers.

**How to stay unrestricted and credible (judgment):**
1. Never promise outcomes, cures, "guaranteed", "best", "cheapest"; avoid "miracle", "100%".
2. Avoid cosmetic-procedure content and graphic before/after surgery imagery. Lead with cardiac, ortho, oncology, transplant logistics, process, costs, visas, travel.
3. Put a source line on screen for every number ("Source: hospital published price list / JCI / MoHFW", with year); state ranges and "typical, varies by case".
4. Disclaimer in the last 2 s and caption: "Educational information, not medical advice. Consult your doctor. Outcomes and costs vary." Keep it inside the safe zone (bottom 40% is covered by UI in ads).
5. Only use real, permitted doctor/hospital names and photos (we have partner agreements; keep written consent on file). No fake testimonials; mark any dramatisation as such.
6. Verify claims on accreditation (JCI/NABH) against the hospital's own page before use.
7. Avoid blanket claims about home-country systems ("Canada's healthcare is broken"); use factual wait-time statistics with source (e.g. national wait-time reports) instead: safer and more credible.

Audience notes (judgment): US/Canada hooks = cost and wait time; African-market hooks = quality/trust, specialist access, visa/travel logistics, aftercare/follow-up; check local advertising rules for health claims.

## 7. Per-script checklist (score each; total 100)
| # | Check (yes = full points) | Pts |
|---|---|---|
| 1 | Hook visible/audible in the first 1 s (no logo/intro card); on-screen hook <= 6 words | 12 |
| 2 | One idea only; script <= 80 words; length <= 30 s | 10 |
| 3 | Concrete number or comparison on screen in the first 5 s | 10 |
| 4 | Open loop set early and paid off by the end (or loop-back last line) | 8 |
| 5 | Works with sound off: burn-in captions, correct, in safe zone | 10 |
| 6 | Pattern change (cut/zoom/graphic) at least every 3 s | 6 |
| 7 | Share trigger: names a "send this to someone who…" person/situation | 12 |
| 8 | Save trigger: checklist/table/steps worth keeping, with "save this" line | 6 |
| 9 | Single clear CTA (follow for Day N+1 / send / comment choice); not spammy | 6 |
| 10 | Source line on screen for every figure (with year) | 8 |
| 11 | Disclaimer present (on screen + caption); no cure/guarantee language; no cosmetic or graphic imagery | 6 |
| 12 | Safe zone respected: key text out of top 14% / bottom 35% / right 230 px; cover title inside central 3:4 | 4 |
| 13 | Day number + series branding consistent on video and cover | 2 |

Scoring: **85-100** ship. **70-84** fix the failed items, then ship. **<70** rewrite hook and idea. Hard fails (do not ship regardless of score): items 10 or 11 failed; unverified claim; unlicensed music; real person's image without permission. Add technical gate: 1080x1920 MP4 H.264/AAC, ~-14 LUFS, paid-partnership label set when a partner is featured.

Sources not cited inline: Opus Pro hooks https://www.opus.pro/blog/instagram-reels-hook-formulas (LOW, vendor), Metricool skip rate https://metricool.com/instagram-reel-analytics/ (LOW-MEDIUM, vendor).
