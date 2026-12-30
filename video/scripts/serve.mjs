import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };

/** Serves the video folder on a free local port. The page needs http (not file://) for ES modules and fonts. */
export function serve() {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    const rel = url.pathname === "/" ? "/src/index.html" : decodeURIComponent(url.pathname);
    const file = path.join(ROOT, rel.startsWith("/src/") || rel.startsWith("/assets/") || rel.startsWith("/node_modules/") ? rel : "/src" + rel);
    if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    try { const body = await readFile(file); res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(body); }
    catch { res.writeHead(404).end("not found"); }
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve({ server, url: `http://127.0.0.1:${server.address().port}/` })));
}
