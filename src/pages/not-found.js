import { catalogHeader } from "../components/catalog.js";

/** GitHub Pages serves /404.html for any unknown URL. */
export function notFoundPage() {
  return {
    path: "/404.html",
    page: "catalog",
    title: "Item not found",
    content: `<section class="catalog not-found">
${catalogHeader("ITEM CATALOG / 404 / 00 ITEMS FOUND")}
<p class="not-found__text">THIS ITEM IS NOT IN THE CATALOG. IT MAY HAVE BEEN MOVED, RENAMED OR CRUMPLED.</p>
<p><a class="not-found__link" href="/">&lt;&lt;&lt; BACK TO SARAHJUNG.ME</a></p>
<p><a class="not-found__link" href="/works/">&lt;&lt;&lt; BROWSE ALL WORKS</a></p>
</section>`,
  };
}
