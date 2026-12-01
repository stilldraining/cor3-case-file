// Minimal static server for previewing the case file locally.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".mp4": "video/mp4", ".json": "application/json", ".svg": "image/svg+xml" };
const port = Number(process.env.PORT || 4173);

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([\\/])+/, "");
  if (path.startsWith("..")) { res.writeHead(403).end(); return; }
  try {
    const file = join(root, path || "index.html");
    const body = await readFile(file);
    // A strict policy close to the claude.ai artifact viewer's: own files, inline code, Google Fonts, nothing else.
    // If something renders locally under this, it isn't relying on a remote script or remote images.
    // Deliberately stricter than needed: no inline scripts or inline <style> at all.
    const csp = "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; media-src 'self' blob:";
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "Cache-Control": "no-store", "Content-Security-Policy": csp }).end(body);
  } catch { res.writeHead(404).end("Not found"); }
}).listen(port, () => console.log(`Case file at http://localhost:${port}`));
