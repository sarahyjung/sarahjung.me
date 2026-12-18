/* =========================================================
   Shared header + footer.
   Edit SITE below to change nav items or footer links on
   every page at once. Each page just needs:
     <div data-site-header></div> ... <div data-site-footer></div>
   and <body data-page="home|work|play|about">.
   ========================================================= */

const SITE = {
    domain: "SARAHJUNG.ME",
    nav: [
        { id: "work", num: "01", label: "WORK", href: "work.html" },
        { id: "play", num: "02", label: "PLAY", href: "play.html" },
        { id: "about", num: "03", label: "ABOUT", href: "about.html" },
    ],
    footer: {
        title: "Thanks for stopping by! Here is more of me if you are interested",
        subtitle: "Have an idea, question, or just want to say hi?",
        owner: "Sarah Jung",
        // TODO: replace these with your real links
        more: [
            { label: "LINKEDIN", href: "https://www.linkedin.com/in/YOUR-HANDLE", external: true },
            { label: "EMAIL", href: "mailto:hello@sarahjung.me" },
            { label: "MY DEGREE", href: "https://www.cmu.edu/", external: true },
        ],
    },
}

;(function renderChrome() {
    const page = document.body.dataset.page || ""

    const header = document.querySelector("[data-site-header]")
    if (header) {
        header.outerHTML = `
        <header class="site-header">
            <div class="site-header__inner">
                <a class="site-logo" href="index.html">${SITE.domain}</a>
                <nav class="site-nav" aria-label="Main">
                    ${SITE.nav
                        .map(
                            (item) => `
                        <a href="${item.href}"${item.id === page ? ' aria-current="page"' : ""}>
                            <span class="num">${item.num}</span><span class="label">${item.label}</span>
                        </a>`
                        )
                        .join("")}
                </nav>
            </div>
        </header>`
    }

    const footer = document.querySelector("[data-site-footer]")
    if (footer) {
        const f = SITE.footer
        const link = (l) =>
            `<li><a href="${l.href}"${l.external ? ' target="_blank" rel="noopener"' : ""}>${l.label}</a></li>`
        footer.outerHTML = `
        <footer class="site-footer">
            <div class="site-footer__inner">
                <div class="footer-intro">
                    <h2>${f.title}</h2>
                    <p class="footer-sub">${f.subtitle}</p>
                    <p class="copyright">Copyright © ${new Date().getFullYear()} ${f.owner}</p>
                </div>
                <div class="footer-col">
                    <h3>PAGES</h3>
                    <ul>${SITE.nav.map((n) => link({ label: n.label, href: n.href })).join("")}</ul>
                </div>
                <div class="footer-col">
                    <h3>MORE ABOUT ME</h3>
                    <ul>${f.more.map(link).join("")}</ul>
                </div>
            </div>
        </footer>`
    }
})()
