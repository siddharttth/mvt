import { mkdir, writeFile, readFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

// On Vercel only /tmp is writable (and it is wiped between runs), so demo uploads there are temporary.
const root = () => path.resolve(process.cwd(), process.env.UPLOAD_DIR ?? (process.env.VERCEL ? "/tmp/curavia-uploads" : "./uploads"));
export const MAX_FILE = 25 * 1024 * 1024;
const ALLOWED = ["application/pdf", "image/jpeg", "image/png", "application/zip", "application/x-zip-compressed"];

export async function saveFile(caseId: string, file: File) {
  if (file.size > MAX_FILE) throw new Error(`${file.name} is larger than 25 MB`);
  if (!ALLOWED.includes(file.type)) throw new Error(`${file.name}: only PDF, JPG, PNG or ZIP files are allowed`);
  const dir = path.join(root(), caseId);
  await mkdir(dir, { recursive: true });
  const stored = `${randomUUID()}${path.extname(file.name).slice(0, 8).replace(/[^.\w]/g, "")}`;
  await writeFile(path.join(dir, stored), Buffer.from(await file.arrayBuffer()));
  return path.join(caseId, stored);
}

export async function readStored(rel: string) {
  const full = path.resolve(root(), rel);
  if (!full.startsWith(root() + path.sep)) throw new Error("bad path");
  return readFile(full);
}
