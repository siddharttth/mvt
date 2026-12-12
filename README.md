# Curavia

Medical value travel platform: patients compare hospital quotes in India, then one coordinator runs the whole stay (arrival, cab, hotel, hospital, recovery, departure). Prototype. See [docs/PRD.md](docs/PRD.md).

## Stack
Next.js 15 (App Router, server actions) · TypeScript · Tailwind v4 · PostgreSQL · Prisma. Auth is a signed cookie (jose + bcrypt). Uploads go to local disk behind an authenticated route.

## Run it
```bash
docker compose up -d                 # Postgres (or point DATABASE_URL at any Postgres)
cd apps/web
cp .env.example .env                 # edit DATABASE_URL / SESSION_SECRET if needed
npm install
npx prisma migrate dev               # create tables
npm run db:seed                      # demo hospitals, users, cases
npm run dev                          # http://localhost:3000
```

Demo logins, password `curavia123` for all:

| Role | Email | Lands on |
|---|---|---|
| Patient (in India, live trip) | patient@curavia.test | /app |
| Patient (quotes pending) | patient2@curavia.test | /app |
| Coordinator | coordinator@curavia.test | /console |
| Hospital desk (Meridian) | hospital@curavia.test | /hospital |
| Hospital desk (Sahyadri, has a pending request) | hospital2@curavia.test | /hospital |

## Demo script (about 10 minutes)
1. Register a new patient, submit a case with a report.
2. Sign in as coordinator, take the case, send it to two hospitals.
3. Sign in as a hospital desk, reply with an opinion and quote.
4. Back as coordinator, publish the quotes.
5. As patient, compare quotes, choose one, accept the agreement, pay the (fake) deposit.
6. As coordinator, build the trip plan and update task statuses; chat with the patient.
7. As patient, watch the trip timeline update. Amina Njoroge's seeded case shows a finished version of this.

## Layout
```
apps/web/
  prisma/            schema, migrations, seed
  src/actions/       server actions (all writes + role checks)
  src/app/           pages: public, /app (patient), /console (coordinator), /hospital
  src/lib/           db, auth, storage, constants
```

## Known prototype shortcuts
Deposit button is fake; chat refreshes by polling; files live on local disk (swap `src/lib/storage.ts` for S3/Supabase Storage); no email or WhatsApp notifications yet; English only; demo hospital data is fictional.
