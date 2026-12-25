# Curavia: getting found by patients

For the Curavia team. Written December 2026.

## Be realistic
No one can make a site appear for every search. Medical searches are judged strictly (Google treats health as "your money or your life"), and our site is new, on a shared `vercel.app` address, with demo hospitals. The pages make us eligible to appear. Trust and other sites linking to us decide whether we do. Plan on months, not weeks, and on winning specific questions before broad ones such as "medical tourism India".

## Fix first (nothing below works well without these)
1. Buy a domain, set `NEXT_PUBLIC_SITE_URL`, redeploy.
2. Load real partner hospitals, then set `HOSPITALS_ARE_REAL = true` in `apps/web/src/lib/site.ts`. Until then, do not claim partnerships or accreditation anywhere.
3. Name a doctor who reviews every medical page. Show their name, qualifications and review date.
4. Add who we are: company name, address, phone or WhatsApp, team, privacy policy, terms. Remove "Prototype build".
5. Confirm every price range with partner hospitals. Current ranges come from public, commercial guides.
6. Verify the site in Google Search Console and Bing Webmaster Tools (env vars `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`), submit `/sitemap.xml`.

## Searches we are targeting
| Intent | Example searches | Page |
|---|---|---|
| Price | knee replacement cost in India for foreigners | `/treatments/...`, `/guides/cost-of-treatment-in-india` |
| Problem at home | NHS knee wait go abroad; Canada orthopaedic wait | `/treatment-in-india/uk`, `/canada` |
| Safety | is surgery in India safe | `/guides/is-surgery-in-india-safe` |
| Logistics | India medical visa from UK | `/guides/india-medical-visa` |
| Rules | IVF India foreigners; kidney transplant India foreigner donor | `/treatments/ivf`, `/organ-transplant` |

This map is a judgement from research, not measured search volume. After 4 to 6 weeks, use Search Console queries to decide what to write next.

## AI answers (Google AI Overviews, ChatGPT, Copilot, Perplexity)
- Google says there is no special markup for AI results: a page must be indexed, crawlable and genuinely useful. Check the generative AI inclusion setting in Search Console.
- Keep answers direct, dated and sourced, which the new pages do.
- Bing indexing feeds several assistants: run `node scripts/indexnow.mjs` after each deploy.
- Monthly, ask each assistant 20 patient questions and record whether we are named and who is instead.

## Off the site (where most of the ranking is won)
- **Credentials:** NABH runs an empanelment programme for medical value travel facilitators. Look into applying, and into the next Advantage Healthcare India event.
- **Partner links:** ask each partner hospital to list Curavia.
- **Patient stories:** real ones only, with written consent. Never write or buy reviews.
- **Video:** short answers from surgeons on YouTube, one question per video, each linking to its page.
- **Communities:** answer questions honestly on Reddit and Quora as a named Curavia person. No spam.
- **Press:** pitch UK and Canadian health writers with something useful, such as a clear "questions to ask before surgery abroad" checklist.
- **Paid test:** a small Google Ads test on price and visa searches shows within weeks which ones bring cases. Check Google's healthcare ads policy first.

## Using AI agents safely
| Agent job | Output | Human gate |
|---|---|---|
| Weekly Search Console review | Pages losing or nearly ranking, suggested edits | Marketing approves |
| Fact watcher | Flags changes to visa rules, wait statistics, prices | Someone checks the source |
| Draft writer | First draft from our doctors' notes and real quotes | Doctor reviews before publishing |
| AI visibility tracker | The monthly 20-question report | Marketing reads it |
| Enquiry triage | Summarises a new case for the coordinator | Coordinator replies; no medical advice from the agent |

Never publish bulk AI pages (for example every treatment times every city). Google treats that as scaled content abuse and it can sink the whole site.

## Rhythm
- Weekly: 1 to 2 good pages or videos, answering questions real patients asked.
- Monthly: Search Console and AI answer review.
- Quarterly: re-check prices, visa rules and waiting times, then update `UPDATED` in `src/lib/content/types.ts`.

## Measure
Cases shared from organic search, not visits. Ask "how did you find us?" in the first call.
