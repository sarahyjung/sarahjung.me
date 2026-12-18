/* =========================================================
   Renders the Play grid (play.html) and a single piece
   (piece.html?id=...) from assets/data/works.js.
   You shouldn't need to edit this file to add new work.
   ========================================================= */

;(function () {
    const works = window.PLAY_WORKS || []
    const esc = (s = "") =>
        String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])
    const pad = (n) => String(n).padStart(2, "0")

    /* ---------- Grid ---------- */
    const grid = document.querySelector("[data-play-grid]")
    if (grid) {
        grid.innerHTML = works
            .map((w) => {
                const img = w.images[0]
                return `
                <a class="play-card" href="piece.html?id=${encodeURIComponent(w.id)}">
                    <div class="play-card__img">
                        <img src="${esc(img.src)}" alt="${esc(img.alt)}" loading="lazy" decoding="async">
                    </div>
                    <p class="play-card__caption">${esc(w.caption)}</p>
                </a>`
            })
            .join("")
    }

    /* ---------- Detail ---------- */
    const detail = document.querySelector("[data-piece]")
    if (detail) {
        const id = new URLSearchParams(location.search).get("id")
        const index = works.findIndex((w) => w.id === id)

        if (index === -1) {
            detail.innerHTML = `
                <a class="back-btn" href="play.html">← BACK TO PLAY</a>
                <div class="page-intro" style="padding-inline:0">
                    <h1>Piece not found.</h1>
                    <p>IT MAY HAVE BEEN MOVED OR RENAMED.</p>
                </div>`
            return
        }

        const w = works[index]
        const prev = works[index - 1]
        const next = works[index + 1]
        document.title = `${w.title} — Sarah Jung`

        detail.innerHTML = `
            <a class="back-btn" href="play.html">← BACK TO PLAY</a>
            <div class="piece__layout">
                <div class="piece__media">
                    ${w.images
                        .map((img) => `<img src="${esc(img.src)}" alt="${esc(img.alt)}" decoding="async">`)
                        .join("")}
                </div>
                <aside class="piece__info">
                    <div class="piece__num">PLAY / ${pad(index + 1)}</div>
                    <h1 class="piece__title">${esc(w.title)}</h1>
                    ${
                        w.details && w.details.length
                            ? `<dl class="piece__meta">${w.details
                                  .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
                                  .join("")}</dl>`
                            : ""
                    }
                    <div class="piece__desc">
                        ${(w.description || []).map((p) => `<p>${esc(p)}</p>`).join("")}
                    </div>
                </aside>
            </div>
            <nav class="piece__pager" aria-label="More work">
                ${prev ? `<a href="piece.html?id=${encodeURIComponent(prev.id)}"><small>← PREVIOUS</small>${esc(prev.title)}</a>` : ""}
                ${next ? `<a class="next" href="piece.html?id=${encodeURIComponent(next.id)}"><small>NEXT →</small>${esc(next.title)}</a>` : ""}
            </nav>`
    }
})()
