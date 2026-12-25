// Loads the partner hospitals and doctors from partners-data.ts into whatever database DATABASE_URL points at,
// including production: `npm run db:partners`. It adds and updates; it never deletes cases, users or quotes.
import { PrismaClient } from "@prisma/client";
import { loadPartners } from "./partners-load";
import { PARTNER_DOCTORS, PARTNER_HOSPITALS } from "./partners-data";

const db = new PrismaClient();
const host = (() => { try { return new URL(process.env.DATABASE_URL ?? "").hostname; } catch { return "unknown"; } })();

loadPartners(db)
  .then(() => console.log(`partners: ${PARTNER_HOSPITALS.length} hospitals and ${PARTNER_DOCTORS.length} doctors loaded into ${host}`))
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
