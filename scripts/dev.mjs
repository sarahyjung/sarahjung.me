/**
 * Local preview with auto-rebuild:  npm run dev  → http://localhost:5173
 * Serves dist/ exactly like GitHub Pages does (folder/index.html + 404.html).
 */
import http from "node:http";
import { promises as fs, watch } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

// Each rebuild runs in a fresh Node process so edits to src/data are always picked up.
const build = () => spawnSync(process.execPath, [path.join(path.dirname(fileURLToPath(import.meta.url)), "build.mjs")], { stdio: "inherit" });

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const port = Number(process.env.PORT) || 5173;
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".gif": "image/gif", ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm",
  ".xml": "application/xml", ".txt": "text/plain", ".pdf": "application/pdf",
};

async function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const file = path.join(dist, clean);
  if (!file.startsWith(dist)) return null;
  for (const candidate of [file, path.join(file, "index.html")]) {
    try { if ((await fs.stat(candidate)).isFile()) return candidate; } catch {}
  }
  return null;
}

build();
http.createServer(async (req, res) => {
  try {
  // Like GitHub Pages: /works → /works/
  if (!path.extname(req.url.split("?")[0]) && !req.url.split("?")[0].endsWith("/")) {
    const target = await resolve(req.url + "/");
    if (target) { res.writeHead(301, { Location: req.url.split("?")[0] + "/" }); return res.end(); }
  }
  const file = await resolve(req.url);
  const status = file ? 200 : 404;
  const body = await fs.readFile(file || path.join(dist, "404.html"));
  res.writeHead(status, { "Content-Type": types[file ? path.extname(file) : ".html"] || "application/octet-stream", "Cache-Control": "no-store" });
  res.end(body);
  } catch {
    // Mid-rebuild: tell the browser to retry in a moment instead of crashing.
    res.writeHead(503, { "Retry-After": "1", "Content-Type": "text/plain" });
    res.end("Rebuilding… refresh in a second.");
  }
}).listen(port, () => console.log(`\n  Local site: http://localhost:${port}\n  Watching src/ and public/ — save a file to rebuild.\n`));

let timer;
for (const dir of ["src", "public"]) {
  watch(path.join(root, dir), { recursive: true }, (_event, file) => {
    if (file && file.includes(".DS_Store")) return;
    clearTimeout(timer);
    timer = setTimeout(build, 150);
  });
}
