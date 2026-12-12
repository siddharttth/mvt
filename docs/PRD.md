# MVT Platform: Product Requirements Document (Prototype v0.1)

**Status:** Draft for partner review · **Scope:** Web prototype (mobile-ready architecture) · **Date:** 2026-12-12

> **Source caveats.** (1) The Instagram reel could not be opened (login-walled), so nothing here is derived from it. Paste its caption or a summary and I'll reconcile. (2) Competitor notes come from your brief plus general knowledge of the public sites. Verify specifics (pricing, feature lists) by clicking through each product before relying on them.

---

## 1. Product in one paragraph

A web platform where a foreign patient submits a medical case, gets comparable hospital opinions and quotes, books, and then has **every step of their physical stay in India coordinated in one place**: airport pickup, cab, hotel, hospital admission, interpreter, recovery, and departure. A coordinator runs the case from an internal console. **Visa support is out of scope for v1.**

**Positioning:** competitors win on *discovery and quotes*. We win on *what happens after the patient lands*: a transparent, trackable, end-to-end ground execution layer. That is also the hardest thing for hospitals and brokers to fake and the best trust-builder.

## 2. Goals and non-goals

**Prototype goals**
1. A live demo that walks one patient through all 11 journey stages (section 5) in about 10 minutes.
2. Show investors, hospitals and friends that coordination can be systematic, not WhatsApp chaos.
3. Collect real structured data (cases, quotes, ground tasks) so the first 10 manual patients run *on* the tool.

**Non-goals for v1:** visa/invitation letters, flight booking, real payments, hospital integrations/APIs, native apps, AI diagnosis, multi-destination (India only), organ-transplant cases (legal risk).

**Suggested niche (from your own findings):** one source country + 1–2 specialties (e.g. Kenya or Uzbekistan × Orthopedics/Oncology). Seed the demo data this way; don't build "any treatment, any country."

## 3. Users and roles

| Role | Who | Uses |
|---|---|---|
| **Patient / Attendant** | Foreign patient or family member | Submit case, compare quotes, book, track trip, chat |
| **Coordinator (Admin)** | Your nurse/hospital-admin staff | Screen cases, route to hospitals, compile quotes, run the trip. *The core user.* |
| **Hospital desk** | Partner hospital international desk/doctor | Receive case, give opinion + quote |
| **Ground partner** | Driver, interpreter, hotel | Lite: see assigned tasks, mark done (v1 can be WhatsApp-driven, see 8) |

## 4. Competitor analysis and what we take

| Competitor | Model | Strength to borrow | Gap we exploit |
|---|---|---|---|
| **Bookimed** | Global marketplace, many countries | Hospital/doctor listings, review volume, price-from ranges, instant "get quote" form | Broad, so shallow ground ops in India; discovery-heavy |
| **Vaidam Health** | India facilitator, profitable | Treatment cost pages (great SEO), free opinion funnel, patient stories, human coordinator | Mostly pre-booking; limited visible trip tracking |
| **MediGence** | Tech platform + telehealth | Second-opinion and teleconsult flow, case-file structure | Not trip-execution focused |
| **CureMeAbroad** | Marketplace + assistance | Verified accredited-hospital badge, named case manager, price transparency | Multi-country; India ground detail thin |
| **The Medical Travel Company** | Cross-border care, funded | Concierge brand feel, polished onboarding | Early; unclear India depth |
| **Hospital international desks** (Fortis, Apollo, Max) | Direct | Brand trust, direct doctor access | Single-hospital only: no side-by-side comparison, no neutral advocate |
| **Heal in India (govt portal)** | Government directory | Legitimacy, certified provider list | Directory, not service: no execution, no support |

**Feature takeaways (the "best of each"):**
- Structured **case form with report upload** (MediGence/Bookimed)
- **Side-by-side quote comparison** with doctor profile + accreditation badge (CureMeAbroad/Bookimed)
- **Named coordinator + chat** on every case (Vaidam/CureMeAbroad)
- **Treatment/cost landing pages** for SEO and trust (Vaidam)
- **Testimonials/reviews** after return (all)
- **NEW, our differentiator:** a live **trip timeline** (arrival → cab → hotel → admission → surgery → discharge → departure) visible to the patient and family

**Anti-leakage design (your #3 risk):** keep all communication and the quote inside the platform, take the deposit through us, and release the hospital's contact details only after booking. The coordinator, not the hospital, is the patient's single point of contact.

## 5. Journey → product mapping (in or out of the prototype)

| # | Stage | Prototype | How |
|---|---|---|---|
| 1 | Discovery | **Lite** | Landing page + 3 treatment pages + hospital listing (static/seeded) |
| 2 | Enquiry | **Build** | Multi-step form: condition, country, budget, urgency, report upload |
| 3 | Case screening | **Build** | Coordinator console: completeness checklist, status, notes |
| 4 | Opinion + quote | **Build** | Send case to 2–3 hospitals; hospital desk posts opinion + estimate; auto side-by-side comparison |
| 5 | Teleconsult | **Lite** | Schedule slot + embedded video link (Daily/Jitsi); no recording |
| 6 | Booking + deposit | **Fake it** | Accept quote → generated service agreement (PDF) → "Pay deposit" button in **test mode** |
| 7 | Visa | **Cut** | Not in v1. Show "Travel dates" input only |
| 8 | Travel logistics | **Build** | Core: pickup, cab, hotel, SIM, interpreter as *tasks* with vendor, time, status |
| 9 | Treatment | **Build** | Admission, procedure, daily updates posted by coordinator |
| 10 | Recovery | **Lite** | Follow-up appointments, fit-to-fly upload |
| 11 | Return + follow-up | **Lite** | Discharge summary download, tele-follow-up scheduling |
| 12 | Feedback | **Lite** | Rating + testimonial form after departure |

## 6. Functional requirements

### 6.1 Patient app
- Sign up with email/phone OTP (no password); language selector
- Case intake wizard; upload PDF/JPG/DICOM-as-zip (≤ 50 MB each), saved as draft
- Case dashboard: status stepper, documents, quotes, chat with coordinator
- Quote comparison view: price range, inclusions, estimated stay, doctor, hospital accreditation (NABH/JCI)
- Accept quote → agreement → deposit (test)
- **Trip timeline:** card per task (e.g. "Airport pickup: Driver Ravi, +91…, 14:30, Terminal 3") with live status; push/email notification on change
- Emergency contact button (coordinator call/WhatsApp)

### 6.2 Coordinator console (most important screen set)
- Case pipeline (kanban by stage), filters by country/specialty/urgency
- Case detail: patient info, reports viewer, internal notes (hidden from patient), activity log
- "Send to hospitals": multi-select, tracks response time (SLA 48–72h timer)
- Quote builder: normalise hospital estimates into the comparison format
- Trip planner: add task → assign vendor → set time → status (planned/confirmed/done/issue)
- Vendor directory: drivers, hotels, interpreters (name, phone, rate)
- Issue log: complications, disputes, delays (reputation risk #6)
- Commission tracker per case (expected %, status, payout date): addresses the receivables risk

### 6.3 Hospital desk (minimal)
- Magic-link login; inbox of cases (read-only reports); form: opinion text, procedure, cost range, stay days, inclusions/exclusions
- No dashboards yet. Tell hospitals "reply to this link"; they won't adopt a complex tool.

### 6.4 Cross-cutting
- Multilingual UI scaffold (English first; Arabic/RTL, Russian/Uzbek, Bengali, Swahili ready via i18n keys)
- Role-based access; every document access logged (medical data)
- Email notifications; WhatsApp deep-links (`wa.me`) for the channel your patients actually use
- Mobile-responsive, installable as PWA

## 7. Non-functional requirements
- **Privacy/security:** private file storage with short-lived signed URLs, encryption at rest, audit log, explicit consent checkbox for sharing records with hospitals; minimal PII. Treat as sensitive health data from day one (India DPDP Act applies; GDPR/others depending on patient origin).
- **Performance:** pages < 2.5s on mid-range phones over 4G (your users are often on weak connections); lazy-load heavy viewers.
- **Reliability (prototype):** daily DB backups; seeded demo account that can be reset in one click.

## 8. Recommended tech stack

**Decision: TypeScript everywhere + Postgres.** One language across web, API and later mobile means your small team (and friends who join) can work in any part of the code, and about 70–80% of logic (types, validation, API client) carries over to the mobile apps.

| Layer | Choice | Why |
|---|---|---|
| Language | **TypeScript** | One language for web, server, shared types, and React Native later |
| Web framework | **Next.js (App Router) + Tailwind + shadcn/ui** | Full-stack in one repo, SSR/SEO for treatment pages, fastest UI build |
| Database | **PostgreSQL** | Data is relational (case → quotes → hospitals → tasks → vendors) with strict integrity; Mongo would fight you here |
| Backend/BaaS | **Supabase** (Postgres + Auth + Storage + Realtime + Row-Level Security) | Gives auth/OTP, private file storage, realtime chat/status and role security without writing a backend. Fastest route to a demo; it's plain Postgres so you can move off later |
| ORM | **Drizzle** (or Prisma) | Typed queries, migrations |
| Forms/validation | **React Hook Form + Zod** | Same Zod schemas reused server-side and in mobile |
| i18n | **next-intl** | Locale routing, RTL support |
| Video consult | **Daily.co** embed (or Jitsi, which is free) | Zero infra, 10-min integration |
| Payments | **Stripe test mode** now; **Razorpay** (international cards) for production | Real payments only after the first manual patients |
| Email | **Resend** | Simple transactional email |
| PDF agreement | **react-pdf** or HTML→PDF | Template with merge fields |
| Hosting | **Vercel** (web) + Supabase cloud | Free tiers, deploys on every push |
| Mobile later | **Expo (React Native)** sharing a `packages/shared` folder, or just ship the PWA first | Same TypeScript, same API |

**Repo shape** (replace the empty `backend/` + `frontend/` split with a monorepo):
```
mvt/
  apps/web/            Next.js (patient + coordinator + hospital portals)
  apps/mobile/         (later) Expo
  packages/shared/     Zod schemas, types, constants
  supabase/            migrations, seed data
  docs/PRD.md
```
You already run a Node backend (medicohub). If you prefer a separate API, use NestJS or Fastify instead of Next.js route handlers. But for a prototype, one Next.js app is faster, and the API can be split out later without rewriting the UI.

## 9. Core data model (first cut)

`users` (role, language, country) · `patients` · `cases` (specialty, condition, budget, urgency, stage, coordinator_id) · `documents` (case_id, type, storage_path) · `hospitals` (accreditations, city, specialties) · `doctors` · `case_requests` (case→hospital, sent_at, responded_at) · `quotes` (request_id, cost_min/max, stay_days, inclusions, opinion) · `bookings` (quote_id, deposit_status, agreement_url) · `trip_tasks` (case_id, type[pickup|cab|hotel|interpreter|sim|admission], vendor_id, scheduled_at, status) · `vendors` (type, phone, rate) · `messages` (case_id, sender, body, attachments) · `issues` · `commissions` (case_id, pct, expected_amount, status) · `reviews` · `audit_log`

## 10. Success metrics (prototype)
- A stranger can complete the enquiry in < 5 minutes
- Coordinator takes a case from enquiry to comparable quotes in < 72h (tracked)
- Full demo journey runs end to end without manual DB edits
- **Real-world validation:** 10 real patients run through the tool (matches your own "manual PoC first" recommendation). That matters more than any feature here.

## 11. Build plan (about 4 weeks, 2–3 people)

| Week | Deliver |
|---|---|
| 1 | Repo + auth + roles + DB schema; landing page + treatment pages; enquiry wizard + uploads |
| 2 | Coordinator console: pipeline, case detail, notes; hospital send + magic-link response form |
| 3 | Quote comparison, booking/agreement/test deposit, chat, notifications |
| 4 | Trip planner + patient timeline, vendor directory, reviews; seed data, demo script, polish |

**Cut order if time runs short:** reviews → teleconsult embed → commission tracker → i18n beyond English → PWA.

## 12. Key risks and how the product answers them

| Risk (from your brief) | Product response |
|---|---|
| Trust deficit | Named coordinator, accreditation badges, real trip-tracking, testimonials |
| High CAC | SEO treatment/cost pages, referral/testimonial loop, WhatsApp sharing; avoid paid search |
| Leakage | In-platform chat, deposit via platform, contact release after booking |
| Slow hospital payouts | Commission tracker + payout date per case; sign terms before volume |
| Liability/disputes | Service agreement clearly separates facilitation from clinical care; issue log with timestamps |
| Compliance | Consent capture, audit log, no organ-transplant cases, legal review before real patients |
| Geopolitical | Country-agnostic data model so you can switch source market quickly |

## 13. Open questions for you and your partner
1. Which **one** source country and **which specialty** for the demo data?
2. Who's the demo audience (investors, hospitals, patients)? That decides how polished the patient side must be versus the coordinator console.
3. Do you already have 1–2 hospital contacts willing to reply to a quote link?
4. What was in the reel? It might add a feature or reference I haven't captured.
5. Who takes which role: product, full-stack, design, and ops/coordinator?
