import { escapeHtml } from "./html.js";

/**
 * Typed text with a blinking cursor. Replaces the Framer components
 * `TypingIntro` (homepage) and `ComingSoon` (Play page).
 * The full text is in the HTML for search engines / screen readers;
 * src/animations/typewriter.js types it out character by character.
 *
 * @param {string} text
 * @param {object} opts  { tag, className, speed (ms per character) }
 */
export function typewriter(text, { tag = "div", className = "", speed = 90 } = {}) {
  return `<${tag} class="typewriter ${className}" data-typewriter data-speed="${speed}" aria-label="${escapeHtml(text)}"><span class="typewriter__text" aria-hidden="true">${escapeHtml(text)}</span><span class="typewriter__cursor" aria-hidden="true"></span></${tag}>`;
}
