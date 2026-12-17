/** Small helpers shared by every component. */

export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** Escapes text, then turns **bold** into <strong> and *italic* into <em>. */
export function formatInline(text = "") {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}

/** 1 → "001" */
export function itemNumber(index, digits = 3) {
  return String(index + 1).padStart(digits, "0");
}

/** Link attributes: external links open in a new tab safely. */
export function linkAttrs(href) {
  const external = /^(https?:|mailto:)/.test(href);
  return `href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}`;
}

/** Joins template parts, dropping empty values. */
export const join = (...parts) => parts.flat().filter(Boolean).join("\n");
