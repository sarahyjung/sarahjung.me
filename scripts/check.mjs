/**
 * Checks the built site for broken internal links, missing assets and
 * leftover Framer references.   npm run check   (runs after build)
 */
import { promises as fs, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const files = [];
async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    entry.isDirectory() ? await walk(full) : files.push(full);
  }
}
await walk(dist);

const broken = [];
const external = new Set();
const framer = [];
const exists = (url) => {
  const clean = decodeURIComponent(url.split(/[?#]/)[0]);
  const target = path.join(dist, clean);
  return existsSync(target) && (clean.endsWith("/") ? existsSync(path.join(target, "index.html")) : true) || existsSync(path.join(target, "index.html"));
};

for (const file of files.filter((f) => /\.(html|css)$/.test(f))) {
  const text = await fs.readFile(file, "utf8");
  const page = "/" + path.relative(dist, file);
  const refs = [...text.matchAll(/(?:href|src|poster)="([^"]+)"|url\("?([^")]+)"?\)/g)].map((m) => m[1] || m[2]);
  for (const ref of refs) {
    if (/^(https?:)?\/\//.test(ref)) { if (!ref.includes("sarahjung.me")) external.add(ref); continue; }
    if (/^(mailto:|tel:|#|data:)/.test(ref) || ref.startsWith("url(")) continue;
    if (ref.startsWith("/") && !exists(ref)) broken.push(`${page} → ${ref}`);
  }
  if (/framer(usercontent)?\.com|istockphoto/i.test(text)) framer.push(page);
}

console.log(`Checked ${files.length} files.`);
console.log(`External links (${external.size}):\n  ${[...external].join("\n  ")}`);
if (framer.length) console.log(`✗ Framer/iStock references found in:\n  ${framer.join("\n  ")}`);
if (broken.length) {
  console.error(`✗ ${broken.length} broken internal link(s):\n  ${broken.join("\n  ")}`);
  process.exit(1);
}
if (framer.length) process.exit(1);
console.log("✓ No broken internal links, no Framer or iStock dependencies.");
