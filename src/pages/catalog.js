import { projects, sections } from "../data/projects.js";
import { site } from "../data/site.js";
import { itemNumber } from "../components/html.js";
import { catalogHeader, catalogCard, catalogGrid } from "../components/catalog.js";
import { typewriter } from "../components/typewriter.js";

/** Catalog page listing every project in a section: /works/ or /play/ */
export function catalogPage(sectionKey) {
  const section = sections[sectionKey];
  const items = projects.filter((p) => p.section === sectionKey && !p.draft);
  const count = String(items.length).padStart(2, "0");
  const cards = items.map((p, i) =>
    catalogCard({
      number: itemNumber(i),
      title: p.title,
      href: `${section.path}${p.slug}/`,
      image: p.cover,
      label: p.discipline,
    })
  );
  // A section with nothing in it yet shows the "coming soon" typer.
  const body = items.length
    ? catalogGrid(cards)
    : `<div class="coming-soon coming-soon--inline">${typewriter(site.play.typedMessage, { className: "typewriter--coming-soon" })}</div>`;
  return {
    path: section.path,
    page: "catalog",
    title: section.title,
    description: section.description,
    image: items[0]?.cover.src,
    content: `<section class="catalog">
${catalogHeader(`ITEM CATALOG / ${section.catalogLabel} ${count} ITEMS FOUND`)}
${body}
</section>`,
  };
}
