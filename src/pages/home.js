import { site } from "../data/site.js";
import { escapeHtml } from "../components/html.js";
import { typewriter } from "../components/typewriter.js";
import { receiptPrinter } from "../components/receipt-printer.js";

export function homePage() {
  const h = site.home;
  return {
    path: "/",
    page: "home",
    content: `<section class="home-hero">
  <canvas class="cursor-glow" data-cursor-glow aria-hidden="true"></canvas>
  <div class="home-hero__intro">
    ${typewriter(h.typedGreeting, { tag: "h1", className: "typewriter--greeting" })}
    <p class="home-hero__text">${escapeHtml(h.intro)}</p>
    <p class="home-hero__school">${escapeHtml(h.school)}</p>
    <a class="home-hero__cta" href="${h.cta.href}">${escapeHtml(h.cta.label)}</a>
  </div>
  <div class="home-hero__receipt">
${receiptPrinter(h.receipt)}
  </div>
</section>`,
  };
}
