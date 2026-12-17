import { escapeHtml } from "./html.js";

/** The three-line "SARAH JUNG DESIGN / ---- / ITEM CATALOG…" block. */
export function catalogHeader(line, { dashes = 32 } = {}) {
  return `<div class="catalog-header">
  <p>SARAH JUNG DESIGN</p>
  <p aria-hidden="true">${"-".repeat(dashes)}</p>
  <p>${escapeHtml(line)}</p>
</div>`;
}

/** One item in a catalog grid (used on /works/ and /play/). */
export function catalogCard({ number, title, href, image, label }) {
  return `<article class="catalog-card">
  <h2 class="catalog-card__title">#${number} ${escapeHtml(title)}</h2>
  <a class="catalog-card__image" href="${href}" tabindex="-1" aria-hidden="true">
    <img src="${image.src}" alt="${escapeHtml(image.alt || "")}" loading="lazy" decoding="async">
  </a>
  ${label ? `<p class="catalog-card__label">${escapeHtml(label)}</p>` : ""}
  <a class="catalog-card__link${label ? "" : " catalog-card__link--spaced"}" href="${href}">VIEW ITEM →<span class="visually-hidden">: ${escapeHtml(title)}</span></a>
</article>`;
}

export const catalogGrid = (cards) => `<div class="catalog-grid">\n${cards.join("\n")}\n</div>`;
