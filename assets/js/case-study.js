(function () {

    const sections = Array.from(
        document.querySelectorAll(".case-section[id]")
    );

    const links = Array.from(
        document.querySelectorAll(".case-sidebar a")
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =========================================
       ACTIVE SIDEBAR NAVIGATION
       ========================================= */

    function setActive(id) {

        links.forEach(link => {

            const active =
                link.getAttribute("href") === "#" + id;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    function updateActiveSection() {

        let current = sections[0]?.id;

        sections.forEach(section => {

            if (
                section.getBoundingClientRect().top
                <= window.innerHeight * 0.32
            ) {

                current = section.id;

            }

        });

        if (current) {

            setActive(current);

        }

    }


    let ticking = false;

    window.addEventListener("scroll", () => {

        if (ticking) return;

        ticking = true;

        requestAnimationFrame(() => {

            updateActiveSection();

            ticking = false;

        });

    }, { passive: true });


    window.addEventListener(
        "resize",
        updateActiveSection
    );


    /* =========================================
       SMOOTH SIDEBAR SCROLLING
       ========================================= */

    links.forEach(link => {

        const href = link.getAttribute("href");

        if (!href || !href.startsWith("#")) return;

        link.addEventListener("click", event => {

            const target = document.getElementById(
                href.slice(1)
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth",

                block: "start"

            });

            history.replaceState(
                null,
                "",
                "#" + target.id
            );

            setActive(target.id);

        });

    });


    updateActiveSection();


    /* =========================================
       AUTOMATIC VIDEO PLAYBACK
       ========================================= */

    const videos = Array.from(
        document.querySelectorAll(
            ".case-study video"
        )
    );

    const states = new Map();


    videos.forEach(video => {

        const state = {

            visible: false,
            userPaused: false,
            ignorePause: false

        };

        states.set(video, state);


        // Required for browser autoplay policies

        video.autoplay = false;
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.playsInline = true;

        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");


        // Respect manual pause

        video.addEventListener("pause", () => {

            if (state.ignorePause) {

                state.ignorePause = false;

            } else if (
                state.visible &&
                !document.hidden
            ) {

                state.userPaused = true;

            }

        });


        video.addEventListener("play", () => {

            state.userPaused = false;

        });

    });


    function pauseAutomatically(video, state) {

        if (!video.paused) {

            state.ignorePause = true;

            video.pause();

        }

    }


    function updateVideo(video) {

        const state = states.get(video);

        if (!state) return;


        if (
            !state.visible ||
            document.hidden ||
            reducedMotion.matches
        ) {

            pauseAutomatically(video, state);

        } else if (
            !state.userPaused &&
            video.paused
        ) {

            video.play().catch(() => {

                // If autoplay is blocked by the browser,
                // native playback controls remain available.

            });

        }

    }


    function updateVideos() {

        videos.forEach(updateVideo);

    }


    /* =========================================
       VIEWPORT VIDEO OBSERVER
       ========================================= */

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    const state = states.get(
                        entry.target
                    );

                    state.visible =
                        entry.isIntersecting &&
                        entry.intersectionRatio >= 0.15;

                    updateVideo(entry.target);

                });

            },

            {
                threshold: [0, 0.15]
            }

        );


        videos.forEach(video => {

            observer.observe(video);

        });

    } else {


        // Fallback for older browsers

        const checkVisibility = () => {

            videos.forEach(video => {

                const rect =
                    video.getBoundingClientRect();

                const visibleHeight = Math.max(

                    0,

                    Math.min(
                        rect.bottom,
                        window.innerHeight
                    ) -

                    Math.max(rect.top, 0)

                );

                states.get(video).visible =

                    rect.height > 0 &&

                    visibleHeight / rect.height >= 0.15;

                updateVideo(video);

            });

        };


        window.addEventListener(
            "scroll",
            checkVisibility,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            checkVisibility
        );

        checkVisibility();

    }


    /* =========================================
       TAB VISIBILITY & ACCESSIBILITY
       ========================================= */

    document.addEventListener(
        "visibilitychange",
        updateVideos
    );


    if (reducedMotion.addEventListener) {

        reducedMotion.addEventListener(
            "change",
            updateVideos
        );

    }

})();