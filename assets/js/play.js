
(() => {
    const artworks = window.PLAY_ARTWORKS || [];
    const base = "assets/images/play/";

    const gallery = document.getElementById("play-gallery");
    const count = document.getElementById("play-count");

    const lightbox = document.getElementById("play-lightbox");
    const media = document.getElementById("lightbox-media");
    const title = document.getElementById("lightbox-title");
    const medium = document.getElementById("lightbox-medium");
    const counter = document.getElementById("lightbox-counter");

    const closeButton = document.getElementById("lightbox-close");
    const prevButton = document.getElementById("lightbox-prev");
    const nextButton = document.getElementById("lightbox-next");

    if (!gallery || !lightbox || !artworks.length) return;

    let currentIndex = 0;
    let lastFocused = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let wheelLocked = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const pad = number =>
        String(number).padStart(2, "0");

    const getSource = artwork =>
        base + encodeURIComponent(artwork.src);

    const isVideo = artwork =>
        artwork.type === "video" ||
        artwork.src.toLowerCase().endsWith(".mp4");


    /* GENERATE ARTWORK CARDS */

    count.textContent = `${pad(artworks.length)} ITEMS`;

    artworks.forEach((artwork, index) => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "play-card";
        card.setAttribute(
            "aria-label",
            `View ${artwork.title}`
        );

        const artworkMedia = document.createElement("div");
        artworkMedia.className = "play-card-media";

        if (isVideo(artwork)) {
            const video = document.createElement("video");

            video.src = getSource(artwork);
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            video.preload = "metadata";

            artworkMedia.appendChild(video);

            const label = document.createElement("span");
            label.className = "play-video-label";
            label.textContent = "▶ VIDEO";

            artworkMedia.appendChild(label);
        } else {
            const image = document.createElement("img");

            image.src = getSource(artwork);
            image.alt = artwork.title;
            image.loading = "lazy";
            image.decoding = "async";

            artworkMedia.appendChild(image);
        }

        const caption = document.createElement("div");
        caption.className = "play-card-caption";

        const info = document.createElement("div");
        info.className = "play-card-info";

        const name = document.createElement("span");
        name.className = "play-card-title";
        name.textContent = artwork.title;

        const tag = document.createElement("span");
        tag.className = "play-card-tag";
        tag.textContent = artwork.medium;

        const arrow = document.createElement("span");
        arrow.className = "play-card-arrow";
        arrow.textContent = "↗";
        arrow.setAttribute("aria-hidden", "true");

        info.append(name, tag);
        caption.append(info, arrow);
        card.append(artworkMedia, caption);

        card.addEventListener("click", () => {
            openGallery(index);
        });

        gallery.appendChild(card);
    });


    /* AUTOPLAY VISIBLE VIDEO THUMBNAILS */

    const thumbnails = gallery.querySelectorAll("video");

    let videoObserver = null;

    if (!reducedMotion && "IntersectionObserver" in window) {
        videoObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !lightbox.open) {
                    entry.target.play().catch(() => {});
                } else {
                    entry.target.pause();
                }
            });
        }, {
            threshold: 0.3
        });

        thumbnails.forEach(video => {
            videoObserver.observe(video);
        });
    }


    /* DISPLAY CURRENT ARTWORK */

    function showArtwork(index) {
        currentIndex =
            (index + artworks.length) % artworks.length;

        const artwork = artworks[currentIndex];

        media.replaceChildren();

        if (isVideo(artwork)) {
            const video = document.createElement("video");

            video.src = getSource(artwork);
            video.controls = true;
            video.muted = true;
            video.autoplay = !reducedMotion;
            video.loop = true;
            video.playsInline = true;

            media.appendChild(video);

            if (!reducedMotion) {
                video.play().catch(() => {});
            }
        } else {
            const image = document.createElement("img");

            image.src = getSource(artwork);
            image.alt = artwork.title;

            media.appendChild(image);
        }

        title.textContent = artwork.title;
        medium.textContent = artwork.medium;

        counter.textContent =
            `${pad(currentIndex + 1)} / ${pad(artworks.length)}`;

        /* Preload adjacent images */

        [-1, 1].forEach(offset => {
            const adjacent = artworks[
                (currentIndex + offset + artworks.length)
                % artworks.length
            ];

            if (!isVideo(adjacent)) {
                const image = new Image();
                image.src = getSource(adjacent);
            }
        });
    }


    /* OPEN AND CLOSE GALLERY */

    function openGallery(index) {
        lastFocused = document.activeElement;

        thumbnails.forEach(video => video.pause());

        document.body.classList.add("play-gallery-open");

        lightbox.showModal();
        showArtwork(index);
        closeButton.focus();
    }

    function closeGallery() {
        lightbox.close();
    }

    lightbox.addEventListener("close", () => {
        media.replaceChildren();

        document.body.classList.remove("play-gallery-open");

        if (lastFocused) {
            lastFocused.focus({ preventScroll: true });
        }

        if (videoObserver) {
            thumbnails.forEach(video => {
                videoObserver.unobserve(video);
                videoObserver.observe(video);
            });
        }
    });


    /* ARROW BUTTONS */

    closeButton.addEventListener("click", closeGallery);

    prevButton.addEventListener("click", () => {
        showArtwork(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        showArtwork(currentIndex + 1);
    });


    /* KEYBOARD NAVIGATION */

    document.addEventListener("keydown", event => {
        if (!lightbox.open) return;

        if (event.target.tagName === "VIDEO") return;

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showArtwork(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            showArtwork(currentIndex + 1);
        }
    });


    /* TRACKPAD / MOUSE SCROLL NAVIGATION */

    lightbox.addEventListener("wheel", event => {
        if (!lightbox.open) return;
        if (event.target.closest("video")) return;

        const delta = Math.abs(event.deltaX) >
            Math.abs(event.deltaY)
            ? event.deltaX
            : event.deltaY;

        if (Math.abs(delta) < 15) return;

        event.preventDefault();

        if (wheelLocked) return;

        wheelLocked = true;

        showArtwork(
            currentIndex + (delta > 0 ? 1 : -1)
        );

        setTimeout(() => {
            wheelLocked = false;
        }, 650);

    }, { passive: false });


    /* MOBILE SWIPE NAVIGATION */

    media.addEventListener("touchstart", event => {
        if (event.target.closest("video")) return;

        touchStartX = event.changedTouches[0].screenX;
        touchStartY = event.changedTouches[0].screenY;
    }, { passive: true });

    media.addEventListener("touchend", event => {
        if (event.target.closest("video")) return;

        const deltaX =
            event.changedTouches[0].screenX - touchStartX;

        const deltaY =
            event.changedTouches[0].screenY - touchStartY;

        if (
            Math.abs(deltaX) > 60 &&
            Math.abs(deltaX) > Math.abs(deltaY)
        ) {
            showArtwork(
                currentIndex + (deltaX < 0 ? 1 : -1)
            );
        }
    }, { passive: true });

})();
