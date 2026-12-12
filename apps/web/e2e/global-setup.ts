import { execSync } from "child_process";
import { testDatabaseUrl } from "./env";

// Fresh schema + demo data before every run.
export default function globalSetup() {
  const env = { ...process.env, DATABASE_URL: testDatabaseUrl(), UPLOAD_DIR: "./uploads-test" };
  execSync("npx prisma migrate deploy && npx tsx prisma/seed.ts", { stdio: "inherit", env });
}
