// Refuses to run destructive database commands (seed, reset) against anything but a local database.
// Set ALLOW_REMOTE_DB=1 on purpose if you really mean to.
import nextEnv from "@next/env";
nextEnv.loadEnvConfig(process.cwd());
const url = process.env.DATABASE_URL ?? "";
let host = "";
try { host = new URL(url).hostname; } catch { /* handled below */ }
const local = ["localhost", "127.0.0.1", "::1", "db"].includes(host);
if (!local && process.env.ALLOW_REMOTE_DB !== "1") {
  console.error(`\nRefusing to run: DATABASE_URL points at "${host || "an unreadable URL"}", which is not a local database.\nThis command deletes data. Check apps/web/.env (a second DATABASE_URL line further down wins over the first).\nIf you really mean it, run again with ALLOW_REMOTE_DB=1.\n`);
  process.exit(1);
}
