import { site } from "../data/site.js";
import { escapeHtml, linkAttrs, join } from "./html.js";

/** <head> with SEO + social preview tags. */
function head({ title, description, path, image }) {
  const fullTitle = title ? `${title} — ${site.name}` : site.defaultTitle;
  const desc = description || site.description;
  const canonical = site.url + path;
  const ogImage = site.url + (image || site.socialImage);
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(desc)}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#000000">
  <meta name="color-scheme" content="dark">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(site.name)}">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(desc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(desc)}">
  <meta name="twitter:image" content="${ogImage}">

  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon.png" type="image/png" sizes="64x64">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">

  <link rel="preload" href="/assets/fonts/intel-one-mono-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/site.css">
  <script>document.documentElement.classList.add("js")</script>
  <script type="module" src="/assets/js/main.js"></script>
</head>`;
}

function header(path) {
  const links = site.nav
    .map((item) => {
      const current = path.startsWith(item.href) ? ' aria-current="page"' : "";
      return `<a class="site-nav__link" href="${item.href}"${current}>${escapeHtml(item.label)}</a>`;
    })
    .join("\n      ");
  return `<header class="site-header">
  <a class="site-header__logo" href="/"${path === "/" ? ' aria-current="page"' : ""}>${escapeHtml(site.domain.toUpperCase())}</a>
  <nav class="site-nav" aria-label="Main">
      ${links}
  </nav>
</header>`;
}

function footer() {
  const { footer: f, contact } = site;
  const more = [
    { label: "LINKEDIN", href: contact.linkedin },
    { label: "EMAIL", href: `mailto:${contact.email}` },
    { label: "MY DEGREE", href: contact.degree },
    contact.resume && { label: "RESUME", href: contact.resume },
  ].filter(Boolean);
  const list = (items) =>
    items.map((i) => `<li><a class="site-footer__link" ${linkAttrs(i.href)}>${escapeHtml(i.label)}</a></li>`).join("");
  return `<footer class="site-footer">
  <div class="site-footer__intro">
    <p class="site-footer__heading">${escapeHtml(f.heading)}</p>
    <p class="site-footer__subheading">${escapeHtml(f.subheading)}</p>
    <p class="site-footer__copyright">${escapeHtml(f.copyright)}</p>
  </div>
  <div class="site-footer__columns">
    <div class="site-footer__column">
      <p class="site-footer__label">PAGES</p>
      <ul>${list(f.pages)}</ul>
    </div>
    <div class="site-footer__column">
      <p class="site-footer__label">MORE ABOUT ME</p>
      <ul>${list(more)}</ul>
    </div>
  </div>
</footer>`;
}

/**
 * Wraps page content in the full HTML document.
 * @param {object} opts
 * @param {string} opts.path        URL path, e.g. "/works/"
 * @param {string} opts.page        name used for page-specific styling, e.g. "home"
 * @param {string} opts.content     main HTML
 * @param {string} [opts.title]
 * @param {string} [opts.description]
 * @param {string} [opts.image]     social preview image path
 * @param {boolean}[opts.chrome]    show header/footer (default true)
 */
export function layout({ path, page, content, title, description, image, chrome = true }) {
  return `<!doctype html>
<html lang="en">
${head({ title, description, path, image })}
<body class="page page--${page}">
<a class="skip-link" href="#main">Skip to content</a>
${join(chrome && header(path), `<main id="main" class="page__main">\n${content}\n</main>`, chrome && footer())}
</body>
</html>
`;
}
