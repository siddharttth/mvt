#!/bin/sh
# What Vercel runs to build Curavia. Fails fast: a failed step stops the deploy and the live site stays as it was.
set -e

# Use the direct (unpooled) connection for migrations and data loading when there is one.
export DATABASE_URL="${DATABASE_URL_UNPOOLED:-$DATABASE_URL}"

prisma migrate deploy

# Demo data wipes the database first: only ever on purpose (SEED_DEMO=1).
if [ "$SEED_DEMO" = "1" ]; then tsx prisma/seed.ts; fi

# The real partner hospitals and doctors (prisma/partners-data.ts). Repeatable, production only.
if [ "$VERCEL_ENV" = "production" ]; then tsx prisma/partners.ts; fi

next build
