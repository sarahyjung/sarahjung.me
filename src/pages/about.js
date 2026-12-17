import { site } from "../data/site.js";
import { escapeHtml, formatInline } from "../components/html.js";

const rule = `<p class="about-receipt__rule" aria-hidden="true">${"━ ".repeat(32).trim()}</p>`;

export function aboutPage() {
  const a = site.about;
  const sections = a.sections
    .map(
      (s) => `<section class="about-receipt__section">
      ${s.paragraphs.map((p, i) => `<p>${i === 0 ? `<strong>${escapeHtml(s.label)}</strong> ` : ""}${formatInline(p)}</p>`).join("\n")}
    </section>`
    )
    .join("\n");
  return {
    path: "/about/",
    page: "about",
    title: "About",
    description: `${a.role.toLowerCase()} — ${site.description}`,
    content: `<section class="about">
  <article class="about-receipt">
    <p><strong>${escapeHtml(a.greeting)}</strong></p>
    ${rule}
    <h1 class="about-receipt__name">${escapeHtml(a.name)}</h1>
    <p>${escapeHtml(a.role)}</p>
    <p>${escapeHtml(a.school)}</p>
    ${rule}
    ${sections}
    ${rule}
    <p><strong>${escapeHtml(a.signOff)}</strong></p>
    ${a.details.map((d) => `<p>${escapeHtml(d)}</p>`).join("\n    ")}
  </article>
</section>`,
  };
}
