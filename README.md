# sarahjung.me

Sarah Jung's portfolio, migrated from Framer to a self-hosted static site for **GitHub Pages**. The site is plain HTML, CSS and vanilla JavaScript, with no framework and no runtime dependencies. A tiny Node script turns the content files into HTML pages.

```
npm run dev     # local preview with auto-rebuild → http://localhost:5173
npm run build   # build the site into dist/
npm run check   # find broken links, missing images, leftover Framer URLs
```

You only need [Node.js](https://nodejs.org) 18 or newer. There's nothing to `npm install`.

---

## Folder structure

```
src/
  data/               ← THE FILES YOU EDIT
    site.js             name, email, LinkedIn, resume, nav, footer, homepage + About text
    projects.js         every project, in Work or Play (catalogs + case studies)
  components/         reusable HTML building blocks
    layout.js           <head>, SEO/social tags, header, footer
    receipt-printer.js  the homepage receipt + barcode
    typewriter.js       typed text with blinking cursor
    catalog.js          "ITEM CATALOG" header + project cards
    redirect.js         forwards old /design/ and /arts/ links
    case-study-blocks.js image / text / rule / video / embed blocks
    html.js             helpers (escaping, **bold**/*italic*)
  pages/              one file per page type
    home.js  catalog.js  project.js  about.js  not-found.js
  animations/         browser JavaScript (copied to /assets/js/)
    receipt-printer.js  print → crumple → fall → reprint
    cursor-glow.js      colourful glow that follows the mouse
    typewriter.js       typing effect
    easing.js           Framer Motion's easing curves
  main.js             starts the animations on each page
  styles/             CSS, merged in filename order into /assets/css/site.css
public/               copied to the site as-is
  CNAME               sarahjung.me
  favicon.svg / favicon.png / apple-touch-icon.png
  assets/images/      projects/<slug>/, textures/, site/
  assets/fonts/       Intel One Mono, Courier Prime, Inter (+ licences)
  assets/videos/      put self-hosted videos here
scripts/
  build.mjs  dev.mjs  check.mjs
  make_paper_texture.py   regenerates the receipt paper texture (Python + Pillow + NumPy)
original-export/      untouched backup of the Framer export
.github/workflows/deploy.yml   builds + deploys on every push to main
```

### How pages map to URLs

| URL | Made from |
|---|---|
| `/` | `pages/home.js` |
| `/works/` | `pages/catalog.js` — every project with `section: "works"` |
| `/play/` | `pages/catalog.js` — every project with `section: "play"` (fine arts etc.) |
| `/works/cctv-in-my-mind/`, `/play/…/` | `pages/project.js` (one per project) |
| `/about/` | `pages/about.js` |
| `/design/…`, `/arts/` | redirect to the matching `/works/` or `/play/` page (old Framer URLs) |
| anything else | `404.html` |

Every page is a real `folder/index.html`, so direct links and refreshes work on GitHub Pages with no routing tricks.

---

## Editing content

### Add a project

1. Make a folder `public/assets/images/projects/my-new-project/` and put the images in it.
2. In `src/data/projects.js`, add an entry to `projects`. Its position in the list is its position on the site.

```js
{
  slug: "my-new-project",            // becomes /works/my-new-project/
  section: "works",                  // "works" → Work page, "play" → Play page
  title: "MY NEW PROJECT",
  year: "2026",
  discipline: "BRAND DESIGN",        // label under the card
  tools: ["Figma", "Illustrator"],
  summary: "One sentence for Google and link previews.",
  cover: { src: "/assets/images/projects/my-new-project/cover.jpg", alt: "Describe the image" },
  blocks: [
    { type: "image", wide: true, src: "/assets/images/projects/my-new-project/hero.jpg", alt: "…", caption: ["FIGMA", "2026"] },
    { type: "rule" },
    { type: "text", paragraphs: ["First paragraph with *italic* and **bold**.", "Second paragraph."] },
    { type: "rule" },
  ],
},
```

3. Run `npm run dev` to preview it, then commit and push.

Numbers like #001 and #002 are assigned automatically from the order (separately for Work and Play), so you never renumber anything by hand.

- **To reorder**, move entries up or down in the array.
- **To hide** something without deleting it, add `draft: true`.

**All block types:** `image`, `images` (side by side), `video` (self-hosted mp4 in `public/assets/videos/`), `embed` (YouTube/Vimeo/Figma URL), `text`, `rule`, `link`. Examples are at the top of `projects.js`. A project with no blocks shows its cover and the "in construction.. coming soon" typer.

### Move a project between Work and Play

Change its `section` to `"works"` or `"play"`. Its URL moves with it, and both catalogs renumber themselves.

### Replace images

Drop a new file in with the **same filename**, or change the `src` in the data. Use JPG or WebP about 1800px wide for case-study images and about 1200px for covers.

### Update contact info, resume, nav or footer

Edit `src/data/site.js`. For a resume, put the PDF at `public/assets/files/sarah-jung-resume.pdf` and set `contact.resume: "/assets/files/sarah-jung-resume.pdf"`. A RESUME link then appears in the footer.

### Data mistakes are caught for you

The build stops with a plain-English message if a slug is duplicated, a project's section isn't "works" or "play", or an image path points to a file that isn't there.

---

## Deploying to GitHub Pages

1. Create a new **public** repository on GitHub (for example `sarahjung-portfolio`). GitHub Pages is free on public repos.
2. Push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Migrate portfolio from Framer"
   git branch -M main
   git remote add origin https://github.com/<your-username>/sarahjung-portfolio.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source**, and choose **GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish, which takes about a minute. The site is now live at the URL it shows.
5. From then on, **every push to `main` rebuilds and redeploys automatically**. If the check step finds a broken link, the deploy stops and your live site stays as it was.

## Connecting sarahjung.me (Namecheap)

Do this only once the GitHub Pages URL works and you're ready to switch over from Framer.

1. **Optional but recommended:** verify the domain first, which protects it from takeover. On GitHub, go to your *profile* Settings → Pages → Add a domain → `sarahjung.me`. GitHub gives you a TXT record; add it in Namecheap as shown below, then click Verify.
2. In Namecheap, go to **Domain List → Manage (sarahjung.me) → Advanced DNS**.
3. **Delete** the existing records that point at Framer, plus Namecheap's default parking records. These are any `A`, `AAAA` or `CNAME` records on `@` or `www`, and "URL Redirect" records.
4. Add these records:

   | Type | Host | Value | TTL |
   |---|---|---|---|
   | A Record | `@` | `185.199.108.153` | Automatic |
   | A Record | `@` | `185.199.109.153` | Automatic |
   | A Record | `@` | `185.199.110.153` | Automatic |
   | A Record | `@` | `185.199.111.153` | Automatic |
   | AAAA Record | `@` | `2606:50c0:8000::153` | Automatic |
   | AAAA Record | `@` | `2606:50c0:8001::153` | Automatic |
   | AAAA Record | `@` | `2606:50c0:8002::153` | Automatic |
   | AAAA Record | `@` | `2606:50c0:8003::153` | Automatic |
   | CNAME Record | `www` | `<your-username>.github.io.` | Automatic |

   The AAAA rows (IPv6) are optional. The A rows and the `www` CNAME are required.
5. On GitHub, go to the repo's **Settings → Pages → Custom domain**, enter `sarahjung.me` and Save. The `public/CNAME` file already contains it, so it stays set after every deploy.
6. DNS changes can take anywhere from a few minutes to 24 hours. When the DNS check passes, tick **Enforce HTTPS**. GitHub issues the certificate for free, which can take up to an hour after DNS resolves.
7. Once the site loads at https://sarahjung.me, you can cancel the Framer subscription.

Check DNS from your terminal with `dig sarahjung.me +short`. It should list the four `185.199.x.153` addresses.

---

## What was migrated

**Interactions.** These are ported from the Framer code components with the same values:

- **Receipt printer (`ReceiptIntro`).** The printer slides in over 0.6s. The paper reveals over 1.8s (linear, after a 0.25s delay) and READY appears at 2.3s. The crumple runs for 1.2s and uses:
  - the clip-path, scale, rotate and offset keyframes;
  - cubic-bezier(0.65, 0, 0.35, 1);
  - the SVG turbulence/displacement wrinkle filter, ramping 0→12→38→70→90 at 0/18/48/78/100%.

  The fall takes 0.85s with ease-in, and the receipt reprints at 2.05s. The display and status light blink, the button and caption labels change with each phase, the date updates live, receipt rows nudge 10px on hover, and the button scales 1.04 and rotates −1° on hover.
- **Cursor glow (`CursorGlow`).** This is the same canvas algorithm: 280px brush, 0.24 intensity, 0.94 fade, the four-corner colour blend, and the idle fade-out. It's turned off on touch screens.
- **Typing (`TypingIntro` and `ComingSoon`).** Characters appear every 90ms with a cursor blinking at 0.8s. The greeting is Courier Prime Bold at 52px; Play uses Intel One Mono at 60px.
- **Reduced motion.** If the visitor's system asks for reduced motion, the receipt appears instantly and crumpling becomes a short fade.

**Dependencies removed:** the Framer runtime, React, Framer Motion, the Framer CDN, the f2c service worker, Framer's editor bar and search index, Google Fonts requests, and the hotlinked iStock texture.

---

## Known differences from the Framer site

1. **Stand-in images.** The export didn't include its `assets/` folder, so the project images were cropped from your screen recordings and screenshot. They are lower resolution, and two of them (`cctv-in-my-mind/typography-poster.jpg` and `soap-dreams/cover.jpg`) have a mouse cursor in them. Replace them with your originals using the same filenames.
2. **The CCTV ceramic photo** was never fully on screen in the recording, so the case study reuses the catalog cover crop for it.
3. **Eight case studies are empty.** Guo Lab, Crocs, Whispers Archive, NagME, Push East Liberty, Movie Night, Soap Dreams and …And More weren't in the export. Each page shows its cover plus "coming soon" until you add `blocks`.
4. **Site structure changed on purpose.** The separate Graphic Design and Fine Arts pages are gone. All design projects are listed directly on `/works/`, and fine arts lives on `/play/`. Old `/design/…` and `/arts/` links forward to the new pages. The only fine arts image in the export is the collaged self-portrait painting, so Play has one item for now, titled `UNTITLED` as a placeholder. Give it its real title in `projects.js`.
5. **The About page is a reconstruction.** The export only contained the hidden "HI THERE!" text, so it's laid out as a receipt card in the site's style. Restyle it in `src/styles/09-about.css` if the real page looked different.
6. **The paper texture is new.** The original was a watermarked iStock preview that couldn't legally be self-hosted. `scripts/make_paper_texture.py` generated a lookalike that belongs to you. If you buy a licence for a texture, swap the file at `public/assets/images/textures/crumpled-paper.jpg`.
7. **The layout is responsive.** Framer had one fixed 1370px desktop layout that it shrank on small screens. The desktop measurements are kept, and tablet and phone get proper stacked layouts.
8. **Small fixes.**
   - The footer heading is no longer clipped off the left edge.
   - The "SECOND THOUGHTS? PRINT ANOTHER." caption under the crumple button is now visible. In the original it was black on black.
   - The duplicated paragraph on the CCTV page is commented out in `projects.js` and can be restored by removing the `//`.
9. **No page-transition animation.** The Framer site navigated instantly, and so does this one.
