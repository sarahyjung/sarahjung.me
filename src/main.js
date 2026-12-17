/*
 * Browser entry point. Starts whichever interactions exist on the page.
 * Build output: /assets/js/main.js (animations are copied next to it).
 */
import { initTypewriters } from "./typewriter.js";
import { initCursorGlow } from "./cursor-glow.js";
import { initReceiptPrinter } from "./receipt-printer.js";

initTypewriters();
document.querySelectorAll("[data-cursor-glow]").forEach((canvas) => initCursorGlow(canvas));
document.querySelectorAll("[data-receipt-printer]").forEach((root) => initReceiptPrinter(root));
