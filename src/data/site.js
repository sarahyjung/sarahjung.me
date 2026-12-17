/**
 * SITE SETTINGS
 * ---------------------------------------------------------------
 * Everything that appears on every page (name, links, nav, footer)
 * and the homepage copy lives here. Edit, then run `npm run build`
 * (or just push — GitHub Actions builds for you).
 */

export const site = {
  name: "Sarah Jung",
  domain: "sarahjung.me",
  url: "https://sarahjung.me",

  // Used for <title>, search results and social link previews.
  defaultTitle: "Sarah Jung — Designer + Technologist",
  description:
    "Sarah Jung designs and builds playful, thoughtful experiences across digital interfaces, creative code, and physical interactions. CS + Design @ Carnegie Mellon University.",
  socialImage: "/assets/images/site/social-preview.jpg",

  contact: {
    email: "ssjung@andrew.cmu.edu",
    linkedin: "https://www.linkedin.com/in/sarah-jung-7b2b022ba",
    degree: "https://www.cmu.edu/interdisciplinary/programs/bcsa.html",
    // Add a PDF to public/assets/files/ and set e.g. "/assets/files/sarah-jung-resume.pdf"
    // to show a RESUME link in the footer. Leave null to hide it.
    resume: null,
  },

  // Top navigation (order = display order)
  nav: [
    { label: "01 WORK", href: "/works/" },
    { label: "02 PLAY", href: "/play/" },
    { label: "03 ABOUT", href: "/about/" },
  ],

  footer: {
    heading: "Thanks for stopping by! Here is more of me if you are interested",
    subheading: "Have an idea, question, or just want to say hi?",
    copyright: "Copyright © 2026 Sarah Jung",
    pages: [
      { label: "WORK", href: "/works/" },
      { label: "PLAY", href: "/play/" },
      { label: "ABOUT", href: "/about/" },
    ],
  },

  home: {
    typedGreeting: "Hi, I'm Sarah.",
    intro:
      "I design and build playful, thoughtful experiences across digital interfaces, creative code, and physical interactions.",
    school: "CS + DESIGN @ CARNEGIE MELLON UNIVERSITY",
    cta: { label: "VIEW SELECTED WORK ->", href: "/works/" },

    // The printed receipt on the homepage
    receipt: {
      printerLabel: "SARAH JUNG DESIGN",
      established: "EST. 2008 / PITTSBURGH, PA",
      receiptNumber: "RECEIPT #0001",
      sectionTitle: "EXPLORE THE STUDIO",
      items: [
        { number: "01", title: "WORK", category: "DESIGN / INTERFACES / VISUAL COMMUNICATION", href: "/works/" },
        { number: "02", title: "PLAY", category: "CREATIVE CODING / ART / EXPERIMENTS", href: "/play/" },
        { number: "03", title: "ABOUT ME", category: "THE PERSON BEHIND THE PIXELS", href: "/about/" },
      ],
      totals: [
        ["STATUS", "ALWAYS MAKING"],
        ["SECTIONS", "03"],
      ],
      thanks: ["THANK YOU FOR VISITING!", "LET'S MAKE SOMETHING GOOD."],
      barcodeNumber: "0 2008 2026 0001",
    },
  },

  play: {
    typedMessage: "in construction.. coming soon",
  },

  // About page. **bold** and *italic* are supported in paragraphs.
  about: {
    greeting: "HI THERE!",
    name: "SARAH JUNG",
    role: "DESIGNER + TECHNOLOGIST",
    school: "COMPUTER SCIENCE + DESIGN @ CARNEGIE MELLON UNIVERSITY",
    sections: [
      {
        label: "ABOUT / 001",
        paragraphs: [
          "I’m Sarah Jung, a designer and technologist studying Computer Science and Design at Carnegie Mellon University. I’m interested in creating thoughtful and engaging experiences at the intersection of **design, technology, and people.** My work moves between interaction design, creative coding, visual communication, and physical making, with a focus on making technology feel more playful, intuitive, and human.",
        ],
      },
      {
        label: "PROCESS / 002",
        paragraphs: [
          "I like working across both concept and execution—from researching how people interact with something to prototyping, coding, testing, and refining the final experience. I enjoy experimenting across mediums and letting the process shape where an idea ultimately goes.",
        ],
      },
      {
        label: "OFF THE CLOCK / 003",
        paragraphs: [
          "When I’m not designing or coding, I’m probably taking photos, exploring somewhere new, collecting little pieces of visual inspiration, or finding my next creative project.",
        ],
      },
    ],
    signOff: "THANKS FOR STOPPING BY :)",
    details: ["ITEMS: IDEAS / EXPERIMENTS / EXPERIENCES", "STATUS: ALWAYS IN PROGRESS"],
  },
};
