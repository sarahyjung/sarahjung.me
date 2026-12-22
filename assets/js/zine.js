(function () {

    const reader = document.getElementById("zine-reader");

    if (!reader) return;


    /* =========================================
       CONFIGURATION
       ========================================= */

    const BASE = "assets/images/work/east-liberty/";

    const spreads = [
        {
            pages: [1],
            label: "Front cover"
        },
        {
            pages: [2, 3],
            label: "Pages 2–3"
        },
        {
            pages: [4, 5],
            label: "Pages 4–5"
        },
        {
            pages: [6, 7],
            label: "Pages 6–7"
        },
        {
            pages: [8],
            label: "Back cover"
        }
    ];

    let current = 0;
    let mode = "book";
    let flipped = false;
    let busy = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =========================================
       ELEMENTS
       ========================================= */

    const stage = document.getElementById("zine-stage");

    const previous = document.getElementById("zine-prev");
    const next = document.getElementById("zine-next");

    const pageLabel = document.getElementById(
        "zine-page-label"
    );

    const pageCount = document.getElementById(
        "zine-page-count"
    );

    const progress = document.getElementById(
        "zine-progress"
    );

    const unfoldButton = document.getElementById(
        "zine-unfold"
    );

    const flipButton = document.getElementById(
        "zine-flip"
    );

    const zoomButton = document.getElementById(
        "zine-zoom"
    );

    const lightbox = document.getElementById(
        "zine-lightbox"
    );

    const lightboxImage = document.getElementById(
        "zine-lightbox-image"
    );

    const lightboxClose = document.getElementById(
        "zine-lightbox-close"
    );


    /* =========================================
       HELPERS
       ========================================= */

    function pageURL(number) {

        return `${BASE}pages/${number}.webp`;

    }


    function wait(ms) {

        return new Promise(resolve => {

            setTimeout(
                resolve,
                reducedMotion.matches ? 0 : ms
            );

        });

    }


    function setBusy(value) {

        busy = value;
        updateControls();

    }


    function createPage(number) {

        const image = document.createElement("img");

        image.src = pageURL(number);
        image.alt = `PUSH East Liberty, page ${number}`;
        image.draggable = false;

        return image;

    }


    /* =========================================
       PRELOAD ARTWORK
       ========================================= */

    for (let i = 1; i <= 8; i++) {

        const image = new Image();
        image.src = pageURL(i);

    }

    [
        "poster.webp",
        "unfolded-front.webp"
    ].forEach(file => {

        const image = new Image();
        image.src = BASE + file;

    });


    /* =========================================
       RENDER BOOK
       ========================================= */

    function renderBook() {

        const spread = spreads[current];

        const book = document.createElement("div");

        book.className = "zine-book";
        book.id = "zine-book";

        book.classList.add(
            spread.pages.length === 1
                ? "is-single"
                : "is-spread"
        );

        spread.pages.forEach(number => {

            book.appendChild(createPage(number));

        });

        stage.replaceChildren(book);

        fitArtwork();

        updateControls();

    }


    /* =========================================
       FIT ARTWORK INSIDE STAGE
       ========================================= */

    function fitArtwork() {

        const artwork = stage.querySelector(
            ".zine-book, .zine-sheet"
        );

        if (!artwork) return;

        const styles = getComputedStyle(stage);

        const availableWidth =
            stage.clientWidth
            - parseFloat(styles.paddingLeft)
            - parseFloat(styles.paddingRight);

        const availableHeight =
            stage.clientHeight
            - parseFloat(styles.paddingTop)
            - parseFloat(styles.paddingBottom);

        if (
            availableWidth <= 0 ||
            availableHeight <= 0
        ) return;

        const single = artwork.classList.contains(
            "is-single"
        );

        const ratio = single
            ? 17 / 22
            : 17 / 11;

        const portraitPoster =
    mode === "sheet" && flipped;

        const width = portraitPoster
            ? Math.min(
                availableHeight,
                availableWidth * ratio
            )
            : Math.min(
                availableWidth,
                availableHeight * ratio
            );

        artwork.style.width = `${width}px`;
        artwork.style.height = `${width / ratio}px`;

    }


    /* =========================================
       PAGE TURNING
       ========================================= */

    async function turnTo(target) {

        if (
            busy ||
            mode !== "book" ||
            target === current ||
            target < 0 ||
            target >= spreads.length
        ) return;

        setBusy(true);

        const oldBook = stage.querySelector(
            ".zine-book"
        );

        const forward = target > current;

        const oldSpread = spreads[current];
        const newSpread = spreads[target];

        const adjacent =
            Math.abs(target - current) === 1;

        const bothSpreads =
            oldSpread.pages.length === 2 &&
            newSpread.pages.length === 2;


        if (
            adjacent &&
            bothSpreads &&
            !reducedMotion.matches
        ) {

            const turningPage =
                document.createElement("div");

            turningPage.className =
                "zine-turning-page " +
                (
                    forward
                        ? "turn-forward"
                        : "turn-backward"
                );

            const pageNumber = forward
                ? oldSpread.pages[1]
                : oldSpread.pages[0];

            turningPage.appendChild(
                createPage(pageNumber)
            );

            oldBook.appendChild(turningPage);

            await wait(280);

            const images = Array.from(
                oldBook.children
            ).filter(
                element => element.tagName === "IMG"
            );

            images.forEach((image, index) => {

                image.src = pageURL(
                    newSpread.pages[index]
                );

                image.alt =
                    `PUSH East Liberty, page ${
                        newSpread.pages[index]
                    }`;

            });

            await wait(280);

        } else if (!reducedMotion.matches) {

            oldBook.classList.add(
                "cover-transition"
            );

            await wait(240);

        }

        current = target;

        renderBook();

        if (
            !bothSpreads &&
            !reducedMotion.matches
        ) {

            const newBook = stage.querySelector(
                ".zine-book"
            );

            if (newBook.animate) {

                newBook.animate(
                    [
                        {
                            transform: "rotateY(65deg)",
                            opacity: 0.65
                        },
                        {
                            transform: "rotateY(0deg)",
                            opacity: 1
                        }
                    ],
                    {
                        duration: 300,
                        easing: "ease-out"
                    }
                );

            }

            await wait(300);

        }

        setBusy(false);

    }


    /* =========================================
       RENDER UNFOLDED SHEET
       ========================================= */

    function renderSheet() {

        const sheet = document.createElement("div");

        sheet.className = "zine-sheet unfolding";
        sheet.id = "zine-sheet";

        const front = document.createElement("div");

        front.className =
            "zine-sheet-face zine-sheet-front";

        const frontImage =
            document.createElement("img");

        frontImage.src =
            BASE + "unfolded-front.webp";

        frontImage.alt =
            "Unfolded front sheet showing all eight zine pages";

        front.appendChild(frontImage);


        const back = document.createElement("div");

        back.className =
            "zine-sheet-face zine-sheet-back";

        const backImage =
            document.createElement("img");

        backImage.src = BASE + "poster.webp";

        backImage.alt =
            "Full PUSH East Liberty poster on the reverse";

        back.appendChild(backImage);

        front.setAttribute("aria-hidden", "false");
        back.setAttribute("aria-hidden", "true");

        sheet.append(front, back);

        stage.replaceChildren(sheet);

        fitArtwork();

    }


    /* =========================================
       UNFOLD / REFOLD
       ========================================= */

    async function toggleUnfold() {

        if (busy) return;

        setBusy(true);

        if (mode === "book") {

            const book = stage.querySelector(
                ".zine-book"
            );

            if (
                book.animate &&
                !reducedMotion.matches
            ) {

                book.animate(
                    [
                        {
                            transform: "scale(1)",
                            opacity: 1
                        },
                        {
                            transform: "scale(.8)",
                            opacity: 0
                        }
                    ],
                    {
                        duration: 220,
                        fill: "forwards"
                    }
                );

                await wait(220);

            }

            mode = "sheet";
            flipped = false;

            renderSheet();

            updateControls();

            await wait(900);

            stage.querySelector(
                ".zine-sheet"
            )?.classList.remove("unfolding");

        } else {

            const sheet = stage.querySelector(
                ".zine-sheet"
            );

            if (flipped) {

                flipped = false;

                sheet.classList.remove(
                    "is-flipped"
                );
                fitArtwork();

                await wait(850);

            }

            sheet.classList.add("refolding");

            await wait(650);

            mode = "book";

            renderBook();

        }

        setBusy(false);

    }


    /* =========================================
       FLIP TO REVERSE POSTER
       ========================================= */

    async function flipSheet() {

        if (
            busy ||
            mode !== "sheet"
        ) return;

        setBusy(true);

        const sheet = stage.querySelector(
            ".zine-sheet"
        );

        flipped = !flipped;

        sheet.classList.toggle(
            "is-flipped",
            flipped
        );

        fitArtwork();

        sheet.querySelector(
            ".zine-sheet-front"
        ).setAttribute(
            "aria-hidden",
            String(flipped)
        );

        sheet.querySelector(
            ".zine-sheet-back"
        ).setAttribute(
            "aria-hidden",
            String(!flipped)
        );

        updateControls();

        await wait(850);

        setBusy(false);

    }


    /* =========================================
       UPDATE CONTROLS
       ========================================= */

    function updateControls() {

        const reading = mode === "book";

        previous.disabled =
            busy ||
            !reading ||
            current === 0;

        next.disabled =
            busy ||
            !reading ||
            current === spreads.length - 1;

        unfoldButton.disabled = busy;
        flipButton.disabled = busy;
        zoomButton.disabled = busy;

        flipButton.hidden = reading;
        zoomButton.hidden = reading;
        progress.hidden = !reading;

        unfoldButton.textContent = reading
            ? "Unfold zine ↗"
            : "Refold zine ↙";

        flipButton.textContent = flipped
            ? "Flip to front ↻"
            : "Flip to poster ↻";


        if (reading) {

            pageLabel.textContent =
                spreads[current].label;

            pageCount.textContent =
                `${String(current + 1).padStart(2, "0")} / 05`;

        } else {

            pageLabel.textContent = flipped
                ? "Full-size poster"
                : "Unfolded zine";

            pageCount.textContent = flipped
                ? "REVERSE / 11 × 17 IN"
                : "FRONT / 11 × 17 IN";

        }

        Array.from(
            progress.children
        ).forEach((button, index) => {

            const active = index === current;

            button.classList.toggle(
                "active",
                active
            );

            button.disabled = busy;

            if (active) {

                button.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                button.removeAttribute(
                    "aria-current"
                );

            }

        });

    }


    /* =========================================
       PROGRESS DOTS
       ========================================= */

    spreads.forEach((spread, index) => {

        const button =
            document.createElement("button");

        button.type = "button";

        button.setAttribute(
            "aria-label",
            `Go to ${spread.label}`
        );

        button.addEventListener("click", () => {

            turnTo(index);

        });

        progress.appendChild(button);

    });


    /* =========================================
       BUTTON EVENTS
       ========================================= */

    previous.addEventListener("click", () => {

        turnTo(current - 1);

    });

    next.addEventListener("click", () => {

        turnTo(current + 1);

    });

    unfoldButton.addEventListener(
        "click",
        toggleUnfold
    );

    flipButton.addEventListener(
        "click",
        flipSheet
    );


    /* =========================================
       FULL SIZE VIEWER
       ========================================= */

    zoomButton.addEventListener("click", () => {

        lightboxImage.src = BASE + (
            flipped
                ? "poster.webp"
                : "unfolded-front.webp"
        );

        lightboxImage.alt = flipped
            ? "Full-size reverse poster"
            : "Full-size unfolded zine";

        lightbox.showModal();

    });

    lightboxClose.addEventListener("click", () => {

        lightbox.close();

    });

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });


    /* =========================================
       KEYBOARD NAVIGATION
       ========================================= */

    reader.addEventListener("keydown", event => {

        if (busy) return;

        if (event.key === "ArrowRight") {

            event.preventDefault();

            if (mode === "book") {

                turnTo(current + 1);

            } else {

                flipSheet();

            }

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            if (mode === "book") {

                turnTo(current - 1);

            } else {

                flipSheet();

            }

        }

    });


    /* =========================================
       MOBILE SWIPE GESTURES
       ========================================= */

    let touchStartX = 0;
    let touchStartY = 0;

    stage.addEventListener("touchstart", event => {

        touchStartX =
            event.changedTouches[0].clientX;

        touchStartY =
            event.changedTouches[0].clientY;

    }, { passive: true });


    stage.addEventListener("touchend", event => {

        const deltaX =
            event.changedTouches[0].clientX
            - touchStartX;

        const deltaY =
            event.changedTouches[0].clientY
            - touchStartY;

        if (
            Math.abs(deltaX) < 45 ||
            Math.abs(deltaX) < Math.abs(deltaY)
        ) return;

        if (mode === "book") {

            turnTo(
                deltaX < 0
                    ? current + 1
                    : current - 1
            );

        } else {

            flipSheet();

        }

    }, { passive: true });


    /* =========================================
       RESPONSIVE RESIZING
       ========================================= */

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(
            fitArtwork
        );

        observer.observe(stage);

    } else {

        window.addEventListener(
            "resize",
            fitArtwork
        );

    }


    /* INITIALIZE */

    renderBook();

})();

/* =========================================
   LINEAR TRAJECTORY SCROLL REVEAL
   ========================================= */

(function () {

    const cards = document.querySelectorAll(
        ".trajectory-card"
    );

    if (!cards.length) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) return;

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove(
                        "trajectory-pending"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08
        }
    );

    cards.forEach(card => {

        card.classList.add("trajectory-pending");

        observer.observe(card);

    });

})();