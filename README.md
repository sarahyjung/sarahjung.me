# sarahjung.me

My personal portfolio. It's plain HTML, CSS and JavaScript with no build step and no framework, hosted on GitHub Pages.

## Structure

```
index.html          Home: typing intro, receipt printer, cursor glow
work.html           Work: "in construction.. coming soon" for now
play.html           Play: grid of art pieces (built from assets/data/works.js)
piece.html          One page template for every Play piece: piece.html?id=<id>
about.html          About: receipt card + taped photo
404.html            Page shown for broken links
CNAME               Tells GitHub Pages to serve the site at sarahjung.me
.nojekyll           Tells GitHub to serve the files as they are

assets/
  css/style.css     All styles, split into commented sections
  js/site.js        Header + footer for every page (nav and footer links live here)
  js/typing.js      Typewriter text (any element with data-typing)
  js/cursor-glow.js Glowing cursor trail (home page)
  js/receipt.js     Print / crumple / fall animation
  js/play.js        Builds the Play grid and the piece pages
  data/works.js     ← THE FILE YOU EDIT TO ADD ART
  images/           paper.jpg, favicon.svg, about/, play/
```

## Common edits

| I want to… | Edit |
|---|---|
| Add a Play piece | Put the image in `assets/images/play/` and copy a block in `assets/data/works.js` |
| Change footer links (LinkedIn, email, degree) | The `SITE` object at the top of `assets/js/site.js` |
| Change nav items | The same `SITE` object |
| Change receipt text or links | The receipt markup in `index.html` |
| Change About text | `about.html` |
| Replace my photo | Overwrite `assets/images/about/sarah.jpg` (a portrait about 4:5 works best) |
| Tweak the cursor glow | The `data-brush-size`, `data-intensity` and `data-fade-speed` attributes on the `<canvas>` in `index.html` |

> The Play images and About photo right now are cropped from screenshots, so they're low resolution. Swap in your original files, keeping the same file names.

## Preview locally

```bash
cd sarahjung.me
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new **public** repo on GitHub (for example `sarahjung.me`). Don't add a README.
2. Push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/sarahjung.me.git
   git push -u origin main
   ```
3. On GitHub, go to the repo's **Settings → Pages**:
   - **Source:** Deploy from a branch
   - **Branch:** `main`, folder `/ (root)`, then click Save
   - **Custom domain:** `sarahjung.me`, then click Save. The `CNAME` file already contains this.
4. Wait for the DNS check to pass (see below), then tick **Enforce HTTPS**. It can take up to about an hour to become available.

## Point Namecheap at GitHub

In Namecheap, go to **Domain List → sarahjung.me → Manage → Advanced DNS**.

1. Delete the default parking records (the `CNAME www → parkingpage.namecheap.com` record and the `URL Redirect` record).
2. Add these records:

| Type | Host | Value | TTL |
|---|---|---|---|
| A Record | `@` | `185.199.108.153` | Automatic |
| A Record | `@` | `185.199.109.153` | Automatic |
| A Record | `@` | `185.199.110.153` | Automatic |
| A Record | `@` | `185.199.111.153` | Automatic |
| CNAME Record | `www` | `<your-username>.github.io.` | Automatic |

DNS changes usually take a few minutes to a few hours. After that, both `sarahjung.me` and `www.sarahjung.me` load the site.

**Recommended:** In GitHub, go to **Settings (your account) → Pages → Add a domain** and verify `sarahjung.me`. GitHub gives you a TXT record to add in Namecheap. This stops anyone else from claiming your domain on GitHub.

## Updating the site later

Edit the files, then run:

```bash
git add .
git commit -m "Add new piece"
git push
```

GitHub Pages redeploys in about a minute.
