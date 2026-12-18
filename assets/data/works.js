/* =========================================================
   PLAY — your fine arts pieces.
   To add a piece:
     1. Drop the image(s) in assets/images/play/
     2. Copy one block below and edit it.
   - id:       short, unique, URL-safe (becomes piece.html?id=...)
   - caption:  text shown under the image on the Play grid
   - images:   first image is the grid thumbnail; the rest show on the detail page
   - details:  label/value rows shown on the detail page (optional)
   - description: one string per paragraph
   Order here = order on the page.
   ========================================================= */

window.PLAY_WORKS = [
    {
        id: "book-of-me",
        title: "Book of Me",
        year: "2025",
        caption: "Theoretical New York Times Article Illustration: Book of Me 2025",
        images: [
            {
                src: "assets/images/play/usb-keychain.jpg",
                alt: "Two teal USB drives with heart labels on a keyring with a DNA-strand charm, over a purple-to-orange gradient",
            },
        ],
        details: [
            ["TYPE", "EDITORIAL ILLUSTRATION"],
            ["MEDIUM", "DIGITAL"],
            ["YEAR", "2025"],
        ],
        description: [
            "An illustration created for a theoretical New York Times article, Book of Me.",
        ],
    },
    {
        id: "voter-extraordinaire",
        title: "Voter Extraordinaire",
        year: "2024",
        caption:
            "A tote bag design for a Democracy Day 2024 screen printing event at Carnegie Mellon University.",
        images: [
            {
                src: "assets/images/play/voter-extraordinaire.jpg",
                alt: "Black and white typographic design reading 'voter EXTRAORDINAIRE.' with rows of stars",
            },
        ],
        details: [
            ["TYPE", "TOTE BAG / SCREEN PRINT"],
            ["EVENT", "DEMOCRACY DAY 2024"],
            ["WHERE", "CARNEGIE MELLON UNIVERSITY"],
        ],
        description: [
            "A tote bag design for a Democracy Day 2024 screen printing event at Carnegie Mellon University.",
        ],
    },
    {
        id: "outlaw-comic",
        title: "He Came Here to Take an Outlaw",
        year: "",
        caption: "Illustrated comic pages",
        images: [
            {
                src: "assets/images/play/outlaw-comic.jpg",
                alt: "Sepia-toned comic panel of a man and a woman facing each other with speech captions",
            },
        ],
        details: [
            ["TYPE", "COMIC"],
            ["MEDIUM", "DIGITAL ILLUSTRATION"],
        ],
        description: ["Illustrated comic pages."],
    },
]
