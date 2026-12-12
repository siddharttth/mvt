# Deploying Curavia to Vercel (preview of the `sid` branch)

Vercel hosts the web app. It needs a **hosted Postgres** (your laptop's database is not reachable from the internet).

## One-time setup
1. **Log the CLI in** (opens your browser; use the Vercel account you want to own this):
   ```bash
   vercel login
   ```
2. **Create a hosted Postgres.** Easiest: Neon (free tier), created from the Vercel dashboard → Storage → Create → Neon, or at neon.tech. Copy its **pooled connection string** (starts with `postgresql://`, ends with `?sslmode=require`).
3. **Link the project** from the repo root, and set the Root Directory to `apps/web` when asked (or in Project Settings → General):
   ```bash
   vercel link
   ```
4. **Set environment variables** for the Preview environment (replace the values):
   ```bash
   vercel env add DATABASE_URL preview      # paste the Neon connection string
   vercel env add SESSION_SECRET preview    # paste: openssl rand -hex 32
   ```
5. **Create the tables and demo data** in the hosted database (run from `apps/web`):
   ```bash
   DATABASE_URL="<neon connection string>" npm run setup
   ```
   (The build also runs `prisma migrate deploy`, so later schema changes apply on every deploy.)

## Deploy a preview of `sid`
```bash
git checkout sid
vercel deploy            # prints a preview URL
```
Or connect the GitHub repo in the Vercel dashboard and every push to `sid` gets its own preview URL automatically.

## Known limits of the preview
- **Report uploads are temporary.** Vercel's disk is wiped between requests, so uploaded files vanish. Demo reports that came from the seed are not present either. For permanent files, move `src/lib/storage.ts` to Vercel Blob, S3 or Supabase Storage.
- **Chat and timeline refresh by polling**, which works on Vercel.
- Demo accounts are the same as local (`*@curavia.test` / `curavia123`). Anyone with the link can log in with them, so do not put real data in this database.
