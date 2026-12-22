
(() => {
    "use strict";

    const BASE = "assets/images/work/cctv/";

    /* =====================================
       CCTV CHANNELS
       ===================================== */

    const channels = [
        {
            name: "Character Archive",
            image: "character-in-tv-screen.webp"
        },
        {
            name: "Typographic System",
            image: "alphabet-sheet.webp"
        },
        {
            name: "Visual Applications",
            image: "applications/coffeecup.png"
        },
        {
            name: "Material Exploration",
            image: "ceramics/front+perspective.webp"
        }
    ];

    let currentChannel = 0;
    let channelTimer;

    const screen = document.querySelector(".cctv-screen");
    const channelImage = document.getElementById("cctv-channel-image");
    const channelName = document.getElementById("channel-name");
    const channelNumber = document.getElementById("channel-number");
    const cameraNumber = document.getElementById("camera-number");

    const pad = number => String(number).padStart(2, "0");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function showChannel(index) {

        if (!screen || !channelImage) return;

        currentChannel =
            (index + channels.length) % channels.length;

        const channel = channels[currentChannel];

        clearTimeout(channelTimer);

        screen.classList.remove("is-switching");

        void screen.offsetWidth;

        screen.classList.add("is-switching");

        channelTimer = setTimeout(() => {

            channelImage.src = BASE + channel.image;
            channelImage.alt = channel.name;

            channelName.textContent = channel.name;

            channelNumber.textContent =
                `CHANNEL ${pad(currentChannel + 1)} / ${pad(channels.length)}`;

            cameraNumber.textContent = pad(currentChannel + 1);

        }, reducedMotion ? 0 : 120);

    }

    document.getElementById("previous-channel")
        ?.addEventListener("click", () => {
            showChannel(currentChannel - 1);
        });

    document.getElementById("next-channel")
        ?.addEventListener("click", () => {
            showChannel(currentChannel + 1);
        });

    // Preload the channel images.

    channels.forEach(channel => {
        const image = new Image();
        image.src = BASE + channel.image;
    });


    /* =====================================
       CHARACTER ARCHIVE
       ===================================== */

   
    const characters = [
        {
            image: "bedroom-artist.webp",
            name: "Bedroom Artist",
            description:
                "My tendency to disappear into my own world, listening to music and expressing myself creatively."
        },
        {
            image: "meeting-hater.webp",
            name: "Meeting Hater",
            description:
                "The mental exhaustion of sitting through meetings when I'd rather be doing something else."
        },
        {
            image: "bed-spike.webp",
            name: "Morning Menace",
            description:
                "The irritated, disoriented version of myself that emerges when I have to leave my bed."
        },
        {
            image: "rainy-day-sadness.webp",
            name: "Rainy Day Blues",
            description:
                "The quiet melancholy that comes with gloomy weather and too much time to think."
        },
        {
            image: "matcha-addict.webp",
            name: "Matcha Addict",
            description:
                "My slightly excessive love for matcha, turning a small daily ritual into part of my personality."
        },
        {
            image: "pro-muncher.webp",
            name: "Pro Muncher",
            description:
                "My constant desire to snack, regardless of whether I'm actually hungry."
        },
        {
            image: "lazt-runner.webp",
            name: "Lazy Runner",
            description:
                "The ongoing contradiction between wanting to be active and wanting to do absolutely nothing."
        },
        {
            image: "couch-potato.webp",
            name: "Couch Potato",
            description:
                "The side of me that finds comfort in doing nothing and spending hours on the couch."
        },
        {
            image: "ms.stay-at-home.webp",
            name: "Ms. Stay-at-Home",
            description:
                "My attachment to familiar spaces and the comfort of spending time in my own little world."
        },
        {
            image: "plushie-collector.webp",
            name: "Plushie Collector",
            description:
                "My soft spot for collecting plushies and surrounding myself with little sources of happiness."
        },
        {
            image: "olive-ick.webp",
            name: "Olive Ick",
            description:
                "My irrationally strong dislike of olives, exaggerated into its own little personality."
        }
    ];


    let currentCharacter = 0;

    const characterGrid =
        document.getElementById("character-grid");

    const characterPreview =
        document.getElementById("character-preview-image");

    const characterIndex =
        document.getElementById("character-index");

    const characterName =
        document.getElementById("character-name");

    const characterDescription =
        document.getElementById("character-description");

    function selectCharacter(index) {

        currentCharacter =
            (index + characters.length) % characters.length;

        const character = characters[currentCharacter];

        if (!characterPreview) return;

        characterPreview.src =
            BASE + "characters/" + character.image;

        characterPreview.alt = character.name;

        characterIndex.textContent =
            `RECORD ${pad(currentCharacter + 1)} / 11`;

        characterName.textContent = character.name;

        characterDescription.textContent =
            character.description;

        document.querySelectorAll(".character-button")
            .forEach((button, buttonIndex) => {

                const active = buttonIndex === currentCharacter;

                button.classList.toggle("is-active", active);

                button.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

    }

    if (characterGrid) {

        characters.forEach((character, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "character-button";

            button.setAttribute(
                "aria-label",
                `View ${character.name}`
            );

            button.innerHTML = `
                <img
                    src="${BASE}characters/${character.image}"
                    alt=""
                    loading="lazy"
                >
                <span class="character-record">
                    ${pad(index + 1)}
                </span>

                <span class="character-thumbnail-name">
                    ${character.name}
                </span>
            `;

            button.addEventListener("click", () => {
                selectCharacter(index);
            });

            characterGrid.appendChild(button);

        });

        selectCharacter(0);

    }

    document.getElementById("previous-character")
        ?.addEventListener("click", () => {
            selectCharacter(currentCharacter - 1);
        });

    document.getElementById("next-character")
        ?.addEventListener("click", () => {
            selectCharacter(currentCharacter + 1);
        });


    /* =====================================
       ALPHABET GRID
       ===================================== */

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const alphabetGrid =
        document.getElementById("alphabet-grid");

    function getLetterImage(letter) {

        const index = alphabet.indexOf(letter.toUpperCase());

        if (index === -1) return null;

        return BASE + `alphabet/${index + 1}.webp`;

    }

    if (alphabetGrid) {

        [...alphabet].forEach(letter => {

            const cell = document.createElement("div");

            cell.className = "alphabet-cell";

            cell.innerHTML = `
                <img
                    src="${getLetterImage(letter)}"
                    alt="Illustrated letter ${letter}"
                    loading="lazy"
                >
                <span>${letter}</span>
            `;

            alphabetGrid.appendChild(cell);

        });

    }


    /* =====================================
       INTERACTIVE TYPE PLAYGROUND
       ===================================== */

    const typeInput =
        document.getElementById("type-input");

    const typePreview =
        document.getElementById("type-preview");

    const typeSize =
        document.getElementById("type-size");

    const typeSpacing =
        document.getElementById("type-spacing");

    const typeCount =
        document.getElementById("type-count");

    function renderTypography() {

        if (!typeInput || !typePreview) return;

        const value = typeInput.value
            .toUpperCase()
            .replace(/[^A-Z\s]/g, "");

        typePreview.replaceChildren();

        typePreview.setAttribute(
            "aria-label",
            value || "Empty type specimen"
        );

        if (!value.trim()) {

            const empty = document.createElement("span");

            empty.className = "type-empty";
            empty.textContent = "TYPE SOMETHING BELOW";

            typePreview.appendChild(empty);

        } else {

            const words = value.trim().split(/\s+/);

            words.forEach(word => {

                const wordElement =
                    document.createElement("div");

                wordElement.className = "type-word";

                [...word].forEach(letter => {

                    const image =
                        document.createElement("img");

                    image.className = "type-glyph";

                    image.src = getLetterImage(letter);

                    image.alt = letter;

                    wordElement.appendChild(image);

                });

                typePreview.appendChild(wordElement);

            });

        }

        if (typeCount) {

            const count = value.replace(/\s/g, "").length;

            typeCount.textContent =
                `${count} ${count === 1 ? "LETTER" : "LETTERS"}`;

        }

    }

    typeInput?.addEventListener("input", () => {

        typeInput.value = typeInput.value
            .toUpperCase()
            .replace(/[^A-Z\s]/g, "");

        renderTypography();

    });

    document.querySelectorAll("[data-type-preset]")
        .forEach(button => {

            button.addEventListener("click", () => {

                if (!typeInput) return;

                typeInput.value = button.dataset.typePreset;

                renderTypography();

            });

        });

    typeSize?.addEventListener("input", () => {

        typePreview?.style.setProperty(
            "--glyph-size",
            `${typeSize.value}px`
        );

    });

    typeSpacing?.addEventListener("input", () => {

        typePreview?.style.setProperty(
            "--glyph-spacing",
            `${typeSpacing.value}px`
        );

    });

    renderTypography();

})();
