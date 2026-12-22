
(function () {

    const projects = window.WORK_PROJECTS || [];
    const grid = document.querySelector("[data-work-grid]");
    const empty = document.querySelector("[data-work-empty]");

    if (!grid) return;

    if (!projects.length) {
        grid.hidden = true;
        if (empty) empty.hidden = false;
        return;
    }

    grid.hidden = false;
    if (empty) empty.hidden = true;

    grid.innerHTML = projects.map(project => {

        const media = project.video
            ? `
                <video
                    class="work-card__video"
                    src="${project.video}"
                    ${project.image ? `poster="${project.image}"` : ""}
                    autoplay
                    muted
                    loop
                    playsinline
                    preload="auto"
                    aria-hidden="true"
                ></video>
            `
            : `
                <img
                    src="${project.image}"
                    alt="${project.alt || project.title}"
                    loading="lazy"
                >
            `;

        return `
            <a class="work-card" href="${project.href}">

                <div class="work-card__img">
                    ${media}
                </div>

                <div class="work-card__head">
                    <h2 class="work-card__title">
                        ${project.title}
                    </h2>

                    <span class="work-card__arrow"
                          aria-hidden="true">↗</span>
                </div>

                <p class="work-card__description">
                    ${project.description || ""}
                </p>

                <div class="work-card__meta">

                    <ul class="work-card__tags">
                        ${(project.tags || []).map(tag =>
                            `<li>${tag}</li>`
                        ).join("")}
                    </ul>

                    <span class="work-card__year">
                        ${project.year || ""}
                    </span>

                </div>

            </a>
        `;

    }).join("");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    grid.querySelectorAll("video").forEach(video => {
        video.muted = true;

        if (reducedMotion.matches) {
            video.autoplay = false;
            video.pause();
        } else {
            video.play().catch(error => {
                console.warn("Video playback failed:", error);
            });
        }
    });

})();
