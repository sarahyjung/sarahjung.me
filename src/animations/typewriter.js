import { prefersReducedMotion } from "./easing.js";

/*
 * Types out every [data-typewriter] element, one character at a time.
 * Port of the Framer components TypingIntro + ComingSoon (same 90ms default).
 */
export function initTypewriters(root = document) {
  root.querySelectorAll("[data-typewriter]").forEach((el) => {
    const output = el.querySelector(".typewriter__text");
    const text = el.getAttribute("aria-label") || "";
    const speed = Number(el.dataset.speed) || 90;

    if (prefersReducedMotion()) {
      output.textContent = text;
      el.dataset.typing = "done";
      return;
    }

    output.textContent = "";
    el.dataset.typing = "active";
    let index = 0;
    const interval = window.setInterval(() => {
      index++;
      output.textContent = text.slice(0, index);
      if (index >= text.length) {
        window.clearInterval(interval);
        el.dataset.typing = "done";
      }
    }, speed);
  });
}
