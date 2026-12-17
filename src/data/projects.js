/**
 * PORTFOLIO CONTENT
 * ---------------------------------------------------------------
 * The site has two catalogs:
 *   WORK  → /works/   all design projects
 *   PLAY  → /play/    fine arts, creative coding and experiments
 *
 * Every project has `section: "works"` or `section: "play"` and gets its own
 * case-study page at /works/<slug>/ or /play/<slug>/.
 *
 * • ORDER: the order in the `projects` array is the order on the site.
 *   Item numbers (#001, #002…) are generated automatically per section.
 * • MOVE a project between Work and Play: change its `section`.
 * • HIDE something without deleting it: add `draft: true`.
 * • IMAGES: put files in public/assets/images/projects/<project slug>/
 *   and reference them as "/assets/images/projects/<slug>/<file>".
 * • TEXT: **bold** and *italic* work inside paragraphs and captions.
 *
 * Case-study `blocks` are rendered top to bottom. Available blocks:
 *   { type: "image", src, alt, caption: ["LINE 1", "LINE 2"], wide: true }
 *   { type: "images", items: [{ src, alt }, …], caption: [...] }   // side by side
 *   { type: "video", src, poster, caption: [...] }                  // self-hosted mp4
 *   { type: "embed", src, title, ratio: "16 / 9" }                  // YouTube/Vimeo/Figma
 *   { type: "text", paragraphs: ["…", "…"] }
 *   { type: "rule" }                                                // ------- divider
 *   { type: "link", label: "VISIT SITE", href: "https://…" }
 * A project with no blocks shows its cover and a "coming soon" note.
 */

// Settings for the two catalog pages. You rarely need to touch these.
export const sections = {
  works: {
    path: "/works/",
    title: "Work",
    catalogLabel: "ALL WORKS", // "ITEM CATALOG / ALL WORKS 09 ITEMS FOUND"
    backLabel: "ALL WORKS", //    "<<< BACK TO ALL WORKS"
    description: "Design work by Sarah Jung: typography, branding, web, UI/UX, interaction and editorial design.",
  },
  play: {
    path: "/play/",
    title: "Play",
    catalogLabel: "PLAY",
    backLabel: "PLAY",
    description: "Fine arts, creative coding and experiments by Sarah Jung.",
  },
};

export const projects = [
  // ─── WORK (/works/) ──────────────────────────────────────────
  {
    slug: "cctv-in-my-mind",
    section: "works",
    title: "CCTV IN MY MIND/UNFILTERED ME",
    year: "2024",
    discipline: "TYPOGRAPHY DESIGN & CERAMICS",
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Raku clay"],
    summary:
      "A typeface of eleven characters representing hidden facets of identity, extended into merchandise, posters and a raku-clay sculpture.",
    cover: { src: "/assets/images/projects/cctv-in-my-mind/cover.jpg", alt: "Ceramic letters spelling UNFILTERED ME" },
    blocks: [
      {
        type: "image",
        wide: true,
        src: "/assets/images/projects/cctv-in-my-mind/typography-poster.jpg",
        alt: "CCTV in My Mind typography project: character sketches, merchandise and the full illustrated alphabet",
        caption: ["ADOBE PHOTOSHOP & ILLUSTRATOR", "24 x 36 in"],
      },
      { type: "rule" },
      {
        type: "text",
        paragraphs: [
          // The live Framer site also showed this earlier draft above the paragraph below.
          // It repeats the same idea, so it's switched off. Uncomment to bring it back:
          // "The things that make me different aren’t always visible, yet they shape every corner of who I am. Inspired by the idea of a security camera turned inward, I created eleven original characters representing my hidden facet of myself and developed them into a cohesive typography font. Merchandise mockups extend the concept physically, merging illustration, typography, and branding to turn self-expression into a shareable, visual system.",
          "The things that make me different aren’t always visible, yet they shape every corner of who I am. Inspired by the idea of a security camera turned inward, recording not public behavior but private consciousness, I explored what it means to observe, archive, and reframe the hidden aspects that define individuality.",
          "I created eleven original characters, each representing an emotion or hidden facet of myself, and developed them into a cohesive typography font. Each letter embodies personality through shape and proportion, merging expressive illustration with structural design principles. I iteratively tested legibility, spacing, and consistency to ensure the font functions as both a readable typeface and an expressive visual system. To expand the concept beyond digital form, I designed merchandise mockups that reimagine these characters as physical extensions of identity. I examined how typography and branding intersect, making self-expression into something both personal and shareable.",
        ],
      },
      { type: "rule" },
      {
        type: "image",
        src: "/assets/images/projects/cctv-in-my-mind/merch-mockups.jpg",
        alt: "CCTV in My Mind merchandise mockups: coffee cups, washi tape and a notebook",
      },
      {
        type: "image",
        src: "/assets/images/projects/cctv-in-my-mind/poster-series.jpg",
        alt: "Three CCTV in My Mind posters mounted on a street wall",
        caption: ["UNFILTERED ME (2025)", "RAKU CLAY, UNDERGLAZE, CLEAR GLAZE", "11 x 20 x 1 in"],
      },
      { type: "rule" },
      {
        type: "image",
        src: "/assets/images/projects/cctv-in-my-mind/cover.jpg",
        alt: "Raku clay letters spelling UNFILTERED ME",
      },
      { type: "rule" },
      {
        type: "text",
        paragraphs: [
          "Expanding from my digital project, *CCTV IN MY MIND*, I translated my typographic system into a 3D model spelling out *UNFILTERED ME*, a concept representing the raw, unmediated facets of self-identity. Using raku clay and underglaze, I experimented with surface sheen, crackle effects, and textures that only emerge through the firing process. Certain elements of the letters and characters were exaggerated to highlight personality and emotion: music bursts from ears, jagged thorns emerge from stressed areas, and curves stretch to evoke movement. I treated the font as a living organism, where negative space, protrusions, and distortion communicate emotional nuance. Every angle reveals a new relationship between shape, gesture, and concept, and subtle asymmetry and controlled chaos evoke the volatility of unfiltered thought.",
          "This project expanded my practice beyond digital design, turning each character into an expressive sculpture that functions visually and conceptually.",
        ],
      },
      { type: "rule" },
    ],
  },
  {
    slug: "guo-lab-website",
    section: "works",
    title: "GUO LAB WEBSITE",
    discipline: "WEB DESIGN",
    cover: { src: "/assets/images/projects/guo-lab-website/cover.jpg", alt: "Guo Lab website about spatiotemporal biology shown on a laptop" },
    blocks: [], // TODO: case study content was not in the export
  },
  {
    slug: "rebranding-crocs",
    section: "works",
    title: "REBRANDING CROCS",
    discipline: "BRAND DESIGN",
    cover: { src: "/assets/images/projects/rebranding-crocs/cover.jpg", alt: "Colorful gradient CROCS CLUB logotype" },
    blocks: [],
  },
  {
    slug: "whispers-archive",
    section: "works",
    title: "WHISPERS ARCHIVE",
    discipline: "UI / UX DESIGN & CERAMICS",
    cover: { src: "/assets/images/projects/whispers-archive/cover.jpg", alt: "Glazed ceramic head sculptures beside a phone" },
    blocks: [],
  },
  {
    slug: "nagme-bingo-to-do-list",
    section: "works",
    title: "NagME/BINGO TO-DO LIST",
    discipline: "UI / INTERACTION DESIGN",
    cover: { src: "/assets/images/projects/nagme-bingo-to-do-list/cover.jpg", alt: "NagME to-do list interface with a checklist and reminders" },
    blocks: [],
  },
  {
    slug: "push-east-liberty",
    section: "works",
    title: "PUSH EAST LIBERTY",
    discipline: "EIGHT-PAGE ZINE",
    cover: { src: "/assets/images/projects/push-east-liberty/cover.jpg", alt: "Collaged zine pages titled PUSH, about East Liberty, Pittsburgh" },
    blocks: [],
  },
  {
    slug: "movie-night",
    section: "works",
    title: "MOVIE NIGHT",
    discipline: "GRAPHIC DESIGN",
    cover: { src: "/assets/images/projects/movie-night/cover.jpg", alt: "Visitor interacting with a neon binocular graphic at a movie night event" },
    blocks: [],
  },
  {
    slug: "soap-dreams",
    section: "works",
    title: "SOAP DREAMS",
    discipline: "GRAPHIC DESIGN / ILLUSTRATION",
    cover: { src: "/assets/images/projects/soap-dreams/cover.jpg", alt: "Illustrated prints with bubbles and hands in soft blues and yellows" },
    blocks: [],
  },
  {
    slug: "and-more",
    section: "works",
    title: "…AND MORE",
    discipline: "YEARBOOK PRODUCTION",
    cover: { src: "/assets/images/projects/and-more/cover.jpg", alt: "Heritage yearbook cover titled and MORE" },
    blocks: [],
  },

  // ─── PLAY (/play/) ───────────────────────────────────────────
  {
    // TODO: give this painting its real title, year, medium and size.
    slug: "untitled-painting",
    section: "play",
    title: "UNTITLED",
    discipline: "FINE ARTS / PAINTING",
    cover: { src: "/assets/images/projects/untitled-painting/cover.jpg", alt: "Painting of overlapping, collaged self-portrait fragments" },
    blocks: [
      {
        type: "image",
        src: "/assets/images/projects/untitled-painting/cover.jpg",
        alt: "Painting of overlapping, collaged self-portrait fragments",
        caption: ["UNTITLED", "FINE ARTS"],
      },
    ],
  },
  // Add more fine arts pieces like this:
  // {
  //   slug: "fragments",
  //   section: "play",
  //   title: "FRAGMENTS",
  //   year: "2025",
  //   discipline: "OIL ON CANVAS",
  //   cover: { src: "/assets/images/projects/fragments/cover.jpg", alt: "…" },
  //   blocks: [ { type: "image", src: "…", alt: "…", caption: ["OIL ON CANVAS", "24 x 36 in"] } ],
  // },
];
