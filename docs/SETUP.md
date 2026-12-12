# Curavia: local setup guide

Goal: after cloning, get the full app running on your machine **with all the demo data**, so you can see every view (patient, coordinator, hospital desk).

> **For AI agents (Claude Code, Cursor, etc.):** this file is written so you can execute it top to bottom. Run the commands in order, check each "Expected" line, and use the Troubleshooting section if one fails. Never commit `.env` or the `uploads/` folder.

## What you need
- **Node.js 20+** (`node -v`)
- **PostgreSQL 15+** running locally. Either:
  - **Option A, Docker** (easiest): Docker Desktop installed and running
  - **Option B, native Postgres**: e.g. `brew install postgresql@17 && brew services start postgresql@17`
- Git

## 1. Clone
```bash
git clone https://github.com/siddharttth/mvt.git
cd mvt
```

## 2. Start the database

**Option A: Docker**
```bash
docker compose up -d
```
This creates a database `curavia` on `localhost:5432` (user `postgres`, password `postgres`).

**Option B: native Postgres**
```bash
createdb curavia
```
(If `createdb` isn't found on macOS Homebrew, use `/opt/homebrew/opt/postgresql@17/bin/createdb curavia`.)

## 3. Configure environment
```bash
cd apps/web
cp .env.example .env
```
`.env.example` already matches Option A. **If you used Option B**, edit `DATABASE_URL` in `.env` to your own user, usually:
```
DATABASE_URL="postgresql://YOUR_MAC_USERNAME@localhost:5432/curavia"
```
(Run `whoami` to get the username. Native Homebrew Postgres normally has no password.)

Set `SESSION_SECRET` to any long random string (`openssl rand -hex 32`).

## 4. Install, migrate and load demo data: one command each
```bash
npm install          # also runs `prisma generate`
npm run setup        # applies migrations AND seeds all demo data
```
Expected last lines:
```
All migrations have been successfully applied.
Seeded. Log in with *@curavia.test / curavia123
```
`npm run setup` is safe to re-run: the seed wipes and recreates the demo data. It runs `prisma migrate deploy` (the committed migration in `apps/web/prisma/migrations/`) and then `prisma/seed.ts`.

## 5. Run the app
```bash
npm run dev
```
Open **http://localhost:3000**.

## 6. Log in and see every view
All demo accounts use the password **`curavia123`**.

| View | Email | Where it lands | What to look at |
|---|---|---|---|
| Patient, **in India** | `patient@curavia.test` | `/app` | Amina's case: quote comparison, booking, live trip timeline, chat. **Start here.** |
| Patient, quotes pending | `patient2@curavia.test` | `/app` | Jasur's cases; a brand-new submitted case |
| Coordinator | `coordinator@curavia.test` | `/console` | Pipeline board, case detail, trip planner, vendors (`/console/vendors`), issues, notes, commission |
| Hospital desk (Sahyadri) | `hospital2@curavia.test` | `/hospital` | Has a pending request waiting for a reply |
| Hospital desk (Meridian) | `hospital@curavia.test` | `/hospital` | Already replied cases |
| Public | none | `/`, `/hospitals` | Landing page and hospital directory |

### Walk the whole flow (about 10 min)
1. Register a new patient at `/register` → submit a case with a PDF/JPG report.
2. Sign out, sign in as **coordinator** → open the case → *Take this case* → tick two hospitals → *Send*.
3. Sign in as **hospital2@** → open the request → send an opinion + quote. Repeat as **hospital@** (the same case must have been sent to that hospital too).
4. As **coordinator** → *Publish quotes to patient*.
5. As the **new patient** → Quotes tab → *Choose this hospital* → Booking tab → *I agree* → *Pay deposit (demo)* (fake, no money).
6. As **coordinator** → add trip tasks (pickup, hotel, interpreter) and set statuses → chat with the patient.
7. As the **patient** → Trip tab shows the timeline updating live.

## Everyday commands (run in `apps/web`)
| Command | What it does |
|---|---|
| `npm run dev` | Start dev server on :3000 |
| `npm run setup` | Apply migrations + reseed demo data |
| `npm run db:seed` | Reseed demo data only (wipes demo tables) |
| `npm run db:reset` | **Drop everything**, re-run all migrations (then run `db:seed`) |
| `npx prisma migrate dev --name <change>` | After editing `prisma/schema.prisma`: creates and applies a new migration. **Commit the new folder under `prisma/migrations/`** so your teammates get it |
| `npx prisma migrate deploy` | Apply migrations others have committed (run after `git pull`) |
| `npx prisma studio` | Browse the database in a browser |
| `npm run build && npm start` | Production build check |
| `npm run test:e2e` | Playwright end-to-end tests |

**After every `git pull`:** run `npm install && npx prisma migrate deploy` so your schema matches the code.

## End-to-end tests (Playwright)
The suite walks the whole demo flow in a real browser (register → case → coordinator → two hospital quotes → publish → book → trip plan → chat) plus the seeded views and access-control checks.

```bash
cd apps/web
npx playwright install chromium   # once
npm run test:e2e                  # headless run, about 40s
npm run test:e2e:ui               # interactive runner
```
Tests use their own database `curavia_test` (created and reseeded automatically on every run) and their own server on port 3100, so they never touch your dev data and can run while `npm run dev` is up. Override the DB with `E2E_DATABASE_URL`. After a failure, open `npx playwright show-report`.

## Troubleshooting
| Symptom | Fix |
|---|---|
| `P1010: User was denied access` or `P1001: Can't reach database` | Postgres isn't running, or `DATABASE_URL` user is wrong. Docker: `docker compose ps`. Native: `pg_isready`, and put your username in the URL |
| `database "curavia" does not exist` | Run Step 2 (`createdb curavia`, or `docker compose up -d`) |
| `Cannot connect to the Docker daemon` | Open Docker Desktop and wait until it says it's running |
| Port 5432 already in use | Another Postgres is running. Use it (Option B) or stop it, or change the left side of `"5432:5432"` in `docker-compose.yml` and the port in `DATABASE_URL` |
| Port 3000 busy | `npm run dev -- -p 3001` |
| `@prisma/client did not initialize` / type errors on `@prisma/client` | `npx prisma generate` |
| Login says "Wrong email or password" | You haven't seeded: run `npm run db:seed` |
| Uploaded demo reports don't open | Seeding writes the files to `apps/web/uploads/`. If you deleted that folder, re-run `npm run db:seed` |
| Migration drift / "schema is not in sync" after switching branches | In dev only: `npm run db:reset && npm run db:seed` |

## Conventions for contributing
- Don't commit `.env`, `uploads/` or `node_modules/` (already git-ignored).
- All database writes live in `apps/web/src/actions/*.ts` (server actions) and check the user's role first. Keep it that way.
- Schema change → new migration committed together with the code that uses it.
- Demo data is fictional. Don't put real patient data in the seed or in screenshots.
