/**
 * Builds the static site into dist/.
 *   node scripts/build.mjs        (or: npm run build)
 * No dependencies — just Node 18+.
 */
import { promises as fs, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src");
const dist = path.join(root, "dist");
const staging = path.join(root, ".dist-staging"); // built here, then swapped in atomically

// Fresh imports every build (so `npm run dev` picks up edits).
const load = (file) => import(pathToFileURL(path.join(src, file)).href + `?v=${Date.now()}`);

export async function build() {
  const started = Date.now();
  const { site } = await load("data/site.js");
  const { sections, projects } = await load("data/projects.js");
  const { layout } = await load("components/layout.js");
  const pages = {
    home: (await load("pages/home.js")).homePage,
    catalog: (await load("pages/catalog.js")).catalogPage,
    about: (await load("pages/about.js")).aboutPage,
    project: (await load("pages/project.js")).projectPage,
    notFound: (await load("pages/not-found.js")).notFoundPage,
  };
  const { redirectPage } = await load("components/redirect.js");

  validate(sections, projects);

  await fs.rm(staging, { recursive: true, force: true });
  await fs.cp(path.join(root, "public"), staging, { recursive: true, filter: (f) => !f.endsWith(".DS_Store") });

  // CSS: concatenate src/styles/*.css in filename order → one request.
  const styleFiles = (await fs.readdir(path.join(src, "styles"))).filter((f) => f.endsWith(".css")).sort();
  const css = await Promise.all(
    styleFiles.map(async (f) => `/* ── ${f} ── */\n${await fs.readFile(path.join(src, "styles", f), "utf8")}`)
  );
  await write("assets/css/site.css", css.join("\n\n"));

  // JS: browser modules are copied as-is.
  await fs.mkdir(path.join(staging, "assets/js"), { recursive: true });
  for (const f of await fs.readdir(path.join(src, "animations"))) {
    await fs.copyFile(path.join(src, "animations", f), path.join(staging, "assets/js", f));
  }
  await fs.copyFile(path.join(src, "main.js"), path.join(staging, "assets/js/main.js"));

  // HTML pages
  const visible = projects.filter((p) => !p.draft);
  const rendered = [
    pages.home(),
    pages.catalog("works"),
    pages.catalog("play"),
    pages.about(),
    pages.notFound(),
    ...visible.map((project) => pages.project(project)),
  ];
  for (const page of rendered) {
    const file = page.path.endsWith(".html") ? page.path : path.join(page.path, "index.html");
    await write(file, layout(page));
  }

  // Old URLs from the Framer site → new pages
  const redirects = [
    redirectPage("/design/", "/works/"),
    redirectPage("/arts/", "/play/"),
    ...visible.filter((p) => p.section === "works").map((p) => redirectPage(`/design/${p.slug}/`, `/works/${p.slug}/`)),
  ];
  for (const r of redirects) await write(path.join(r.path, "index.html"), r.html);

  // sitemap.xml
  const urls = rendered.filter((p) => !p.path.endsWith(".html")).map((p) => `  <url><loc>${site.url}${p.path}</loc></url>`);
  await write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
  await write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

  // Swap the finished build into dist/ in one step.
  const old = path.join(root, ".dist-old");
  await fs.rm(old, { recursive: true, force: true });
  if (existsSync(dist)) await fs.rename(dist, old);
  await fs.rename(staging, dist);
  await fs.rm(old, { recursive: true, force: true });

  console.log(`✓ Built ${rendered.length} pages into dist/ in ${Date.now() - started}ms`);
}

async function write(relative, contents) {
  const file = path.join(staging, relative);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, contents);
}

/** Catches common data mistakes with a clear message. */
function validate(sections, projects) {
  const problems = [];
  const seen = new Set();
  const checkImage = (src, where) => {
    if (src && src.startsWith("/") && !existsSync(path.join(root, "public", src)))
      problems.push(`${where}: image not found → public${src}`);
  };
  for (const p of projects) {
    const key = `${p.section}/${p.slug}`;
    if (!sections[p.section]) problems.push(`Project "${p.slug}": section must be "works" or "play" (got "${p.section}").`);
    if (!/^[a-z0-9-]+$/.test(p.slug || "")) problems.push(`Project "${p.slug}": slugs may only use a-z, 0-9 and hyphens.`);
    if (seen.has(key)) problems.push(`Project "${p.slug}" is listed twice in "${p.section}".`);
    seen.add(key);
    if (!p.cover?.src) problems.push(`Project "${p.slug}" needs a cover image.`);
    checkImage(p.cover?.src, `Project "${p.slug}" cover`);
    for (const b of p.blocks || []) {
      checkImage(b.src, `Project "${p.slug}" ${b.type} block`);
      checkImage(b.poster, `Project "${p.slug}" video poster`);
      (b.items || []).forEach((i) => checkImage(i.src, `Project "${p.slug}" images block`));
    }
  }
  if (problems.length) {
    console.error("\n✗ Fix these in src/data before building:\n  - " + problems.join("\n  - ") + "\n");
    throw new Error("Invalid site data");
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  build().catch((error) => {
    if (error.message !== "Invalid site data") console.error(error);
    process.exit(1);
  });
}
