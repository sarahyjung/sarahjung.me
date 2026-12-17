import { projects, sections } from "../data/projects.js";
import { site } from "../data/site.js";
import { escapeHtml, itemNumber } from "../components/html.js";
import { catalogHeader } from "../components/catalog.js";
import { caseStudyBlocks, textRule } from "../components/case-study-blocks.js";
import { typewriter } from "../components/typewriter.js";

/** Case-study page, e.g. /works/cctv-in-my-mind/ */
export function projectPage(project) {
  const section = sections[project.section];
  const siblings = projects.filter((p) => p.section === project.section && !p.draft);
  const number = itemNumber(siblings.findIndex((p) => p.slug === project.slug));
  const heading = `#${number} ${project.title}${project.year ? ` (${project.year})` : ""}`;

  const body = project.blocks?.length
    ? caseStudyBlocks(project.blocks)
    : `<figure class="cs-block cs-image cs-image--wide"><img src="${project.cover.src}" alt="${escapeHtml(project.cover.alt || "")}"><figcaption class="cs-caption"><span>${escapeHtml(project.discipline || "")}</span></figcaption></figure>
<div class="cs-block">${textRule()}</div>
<div class="coming-soon coming-soon--inline">${typewriter(site.play.typedMessage, { className: "typewriter--coming-soon" })}</div>`;

  return {
    path: `${section.path}${project.slug}/`,
    page: "case-study",
    title: project.title.charAt(0) + project.title.slice(1).toLowerCase(),
    description: project.summary || `${project.title} — ${project.discipline || ""} by Sarah Jung.`,
    image: project.cover.src,
    content: `<article class="case-study">
  <div class="case-study__head">
    <a class="back-link" href="${section.path}">&lt;&lt;&lt; BACK TO ${escapeHtml(section.backLabel)}</a>
    ${catalogHeader(`ITEM CATALOG / ${section.catalogLabel} #${number} ${project.title} FOUND`, { dashes: 64 })}
    <h1 class="case-study__title">${escapeHtml(heading)}</h1>
  </div>
${body}
</article>`,
  };
}
