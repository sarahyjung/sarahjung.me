import { escapeHtml, formatInline, linkAttrs } from "./html.js";

/*
 * Renders the `blocks` array of a project (see src/data/projects.js).
 * To add a new block type, add a function here and use it in the data.
 */

export const textRule = () => `<div class="text-rule" aria-hidden="true">${"-".repeat(400)}</div>`;

const caption = (lines) =>
  lines?.length
    ? `<figcaption class="cs-caption">${lines.map((l) => `<span>${formatInline(l)}</span>`).join("")}</figcaption>`
    : "";

const img = ({ src, alt = "" }) => `<img src="${src}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`;

const renderers = {
  image: (b) => `<figure class="cs-block cs-image${b.wide ? " cs-image--wide" : ""}">${img(b)}${caption(b.caption)}</figure>`,
  images: (b) =>
    `<figure class="cs-block cs-images"><div class="cs-images__row">${b.items.map(img).join("")}</div>${caption(b.caption)}</figure>`,
  video: (b) =>
    `<figure class="cs-block cs-image"><video src="${b.src}"${b.poster ? ` poster="${b.poster}"` : ""} controls playsinline preload="metadata"${b.autoplay ? " autoplay muted loop" : ""}></video>${caption(b.caption)}</figure>`,
  embed: (b) =>
    `<figure class="cs-block cs-embed" style="--ratio:${b.ratio || "16 / 9"}"><iframe src="${b.src}" title="${escapeHtml(b.title || "Embedded media")}" loading="lazy" allowfullscreen></iframe>${caption(b.caption)}</figure>`,
  text: (b) => `<div class="cs-block cs-text">${b.paragraphs.map((p) => `<p>${formatInline(p)}</p>`).join("\n")}</div>`,
  rule: () => `<div class="cs-block">${textRule()}</div>`,
  link: (b) => `<p class="cs-block cs-link"><a ${linkAttrs(b.href)}>${escapeHtml(b.label)} →</a></p>`,
};

export function caseStudyBlocks(blocks = []) {
  return blocks
    .map((block) => {
      const render = renderers[block.type];
      if (!render) throw new Error(`Unknown case-study block type "${block.type}"`);
      return render(block);
    })
    .join("\n");
}
