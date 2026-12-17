import { categories } from "../data/projects.js";
import { itemNumber } from "../components/html.js";
import { catalogHeader, catalogCard, catalogGrid } from "../components/catalog.js";

export function worksPage() {
  const visible = categories.filter((c) => !c.draft);
  const cards = visible.map((c, i) =>
    catalogCard({ number: itemNumber(i), title: c.title, href: `/${c.slug}/`, image: c.cover })
  );
  return {
    path: "/works/",
    page: "catalog",
    title: "Work",
    description: "Item catalog of Sarah Jung's work: graphic design and fine arts.",
    content: `<section class="catalog">
${catalogHeader(`ITEM CATALOG / ALL WORKS ${itemNumber(visible.length - 1, 2)} ITEMS FOUND`)}
${catalogGrid(cards)}
</section>`,
  };
}
