import fs from "fs";
import path from "path";

// Tests use their own database so they never wipe your dev data.
export function testDatabaseUrl() {
  if (process.env.E2E_DATABASE_URL) return process.env.E2E_DATABASE_URL;
  let url = process.env.DATABASE_URL;
  if (!url) {
    const envFile = path.resolve(__dirname, "../.env");
    const m = fs.existsSync(envFile) && fs.readFileSync(envFile, "utf8").match(/^DATABASE_URL=["']?([^"'\n]+)/m);
    url = m ? m[1] : "postgresql://postgres:postgres@localhost:5432/curavia";
  }
  return url.replace(/\/[^/?]+(\?|$)/, "/curavia_test$1");
}
export const PORT = 3100;
export const BASE_URL = `http://localhost:${PORT}`;
