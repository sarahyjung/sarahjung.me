/* =========================================================
   Shared header + footer.
   Edit SITE below to change nav items or footer links on
   every page at once. Each page just needs:
     <div data-site-header></div> ... <div data-site-footer></div>
   and <body data-page="home|work|play|about">.
   ========================================================= */

const SITE = {
        domain: "Sarah Jung",
    nav: [
        { id: "work", label: "Work", href: "work.html" },
        { id: "play", label: "Play", href: "play.html" },
        { id: "about", label: "About", href: "about.html" },
    ],
    footer: {
    title: "Until next time",
    owner: "Sarah Jung",
    credit: "Made with curiosity",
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
                            ${item.label}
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

        footer.outerHTML = `
        <footer class="site-footer">
            <div class="site-footer__inner">

                <div class="footer-scene">
                    <!-- Decorative connecting paths -->
                    <svg
                        class="footer-trails"
                        viewBox="0 0 1000 260"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            class="footer-trail footer-trail--left"
                            d="M 210 160
                            C 275 220, 335 195, 400 140"
                        />

                        <path
                            class="footer-trail footer-trail--right"
                            d="M 600 130
                            C 665 65, 725 65, 785 110"
                        />
                    </svg>
                    <!-- Miniature receipt -->
                    <div class="footer-paper" aria-hidden="true">
                        <div class="footer-paper__name">
                            SARAH JUNG
                        </div>
                        <div class="footer-paper__small">
                            RECEIPT #0001
                        </div>

                        <div class="footer-paper__line"></div>

                        <div class="footer-paper__row">
                            <span>DESIGN</span>
                            <span>01</span>
                        </div>
                        <div class="footer-paper__row">
                            <span>CODE</span>
                            <span>02</span>
                        </div>
                        <div class="footer-paper__row">
                            <span>CREATE</span>
                            <span>03</span>
                        </div>

                        <div class="footer-paper__line"></div>

                        <div class="footer-paper__small">
                            ALWAYS MAKING
                        </div>

                        <div class="footer-barcode"></div>
                    </div>

                    <!-- Farewell -->
                    <div class="footer-message">
                        <p class="footer-eyebrow">
                            END OF RECEIPT
                        </p>

                        <h2>${f.title}</h2>

                        <div class="footer-barcode"></div>
                    </div>

                    <!-- Interactive stamp -->
                    <div class="footer-station">

                        <button
                            class="footer-stamp"
                            type="button"
                            data-footer-stamp
                            aria-label="Stamp the receipt"
                        >
                            <svg
                                viewBox="0 0 160 100"
                                aria-hidden="true"
                            >
                                <defs>
                                    <linearGradient id="stampWood"
                                        x1="0" y1="0"
                                        x2="0" y2="1">
                                        <stop offset="0%"
                                            stop-color="#dfd0b8"/>
                                        <stop offset="100%"
                                            stop-color="#b6a287"/>
                                    </linearGradient>

                                    <linearGradient id="stampHandle"
                                        x1="0" y1="0"
                                        x2="1" y2="0">
                                        <stop offset="0%"
                                            stop-color="#33332f"/>
                                        <stop offset="50%"
                                            stop-color="#565650"/>
                                        <stop offset="100%"
                                            stop-color="#33332f"/>
                                    </linearGradient>
                                </defs>

                                <rect
                                    x="65" y="5"
                                    width="30" height="44"
                                    rx="15"
                                    fill="url(#stampHandle)"
                                />

                                <path
                                    d="M72 42 H88 L100 65 H60 Z"
                                    fill="url(#stampHandle)"
                                />

                                <rect
                                    x="20" y="60"
                                    width="120" height="26"
                                    rx="4"
                                    fill="url(#stampWood)"
                                    stroke="#b6a287"
                                />

                                <rect
                                    x="25" y="86"
                                    width="110" height="8"
                                    rx="2"
                                    fill="#74766c"
                                />
                            </svg>
                        </button>

                        <div class="stamp-target"
                             data-stamp-target>

                            <span class="stamp-placeholder">
                                STAMP HERE
                            </span>

                            <div class="stamp-impression"
                                 aria-hidden="true">
                                <span>THANKS FOR VISITING</span>
                                <strong>APPROVED</strong>
                                <span>SARAH JUNG DESIGN</span>
                            </div>

                        </div>

                        <p class="stamp-instruction"
                           data-stamp-instruction
                           aria-live="polite">
                            Click to stamp
                        </p>

                    </div>
                </div>

                <!-- Bottom metadata -->
                <div class="footer-bottom">
                    <span data-footer-clock></span>

                    <span>
                        © ${new Date().getFullYear()} ${f.owner}
                    </span>

                    <span>${f.credit}</span>
                </div>

            </div>
        </footer>`

        setupFooter()
    }
})()

function setupFooter() {
    const scene = document.querySelector(".footer-scene")

if (scene) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    scene.classList.add("is-visible")
                    observer.disconnect()
                }
            })
        },
        { threshold: 0.15 }
    )

    observer.observe(scene)
}
    const stamp = document.querySelector("[data-footer-stamp]")
    const target = document.querySelector("[data-stamp-target]")
    const instruction = document.querySelector(
        "[data-stamp-instruction]"
    )

    let stamping = false

    if (stamp && target && instruction) {
        stamp.addEventListener("click", () => {
            if (stamping) return

            stamping = true
            stamp.disabled = true

            target.classList.remove("is-stamped")
            stamp.classList.remove("is-stamping")

            // Restart the animation on every click
            void stamp.offsetWidth

            stamp.classList.add("is-stamping")
            instruction.textContent = "Stamping..."

            setTimeout(() => {
                target.classList.add("is-stamped")

                const angle = -8 + Math.random() * 10

                target.style.setProperty(
                    "--stamp-angle",
                    `${angle}deg`
                )
            }, 300)

            setTimeout(() => {
                stamp.classList.remove("is-stamping")
                stamp.disabled = false
                stamping = false

                instruction.textContent = "Stamp again ↻"
            }, 700)
        })
    }

    // Live local clock
    const clock = document.querySelector("[data-footer-clock]")

    function updateClock() {
        if (!clock) return

        const now = new Date()

        const date = now.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric"
        })

        const time = now.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit"
        })

        clock.textContent = `${date}, ${time}`.toUpperCase()
    }

    updateClock()

    if (clock) {
        setInterval(updateClock, 1000)
    }
}