import { escapeHtml } from "./html.js";

/*
 * Markup for the homepage receipt printer. Ported 1:1 from the Framer
 * code component `ReceiptIntro`. Behaviour (printing, crumpling, falling)
 * lives in src/animations/receipt-printer.js; styles in src/styles/receipt.css.
 */

// Bar widths copied from the original component (even index = black bar).
const BARCODE_PATTERN = [
  2, 1, 2, 3, 1, 1, 4, 2, 1, 3, 2, 1, 1, 4, 1, 2, 3, 1, 2, 2, 1, 3, 4, 1,
  1, 2, 3, 1, 4, 2, 1, 2, 1, 3, 1, 4, 2, 1, 3, 2, 1, 1, 4, 2, 3, 1, 2, 1,
  3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2, 1, 4, 2, 1,
];

function barcode(number) {
  const last = BARCODE_PATTERN.length - 1;
  const bars = BARCODE_PATTERN.map((width, i) => {
    const tall = i < 3 || i > last - 3 || (i >= 30 && i <= 34);
    const classes = ["barcode__bar", i % 2 === 0 && "barcode__bar--ink", tall && "barcode__bar--tall"]
      .filter(Boolean)
      .join(" ");
    return `<span class="${classes}" style="--w:${width}"></span>`;
  }).join("");
  return `<div class="barcode" aria-hidden="true">
            <div class="barcode__bars">${bars}</div>
            <div class="barcode__number">${escapeHtml(number)}</div>
          </div>`;
}

const divider = `<div class="receipt__divider" role="presentation"></div>`;

export function receiptPrinter(receipt) {
  const items = receipt.items
    .map(
      (item) => `<a class="receipt-item" href="${item.href}">
            <span class="receipt-item__number">${escapeHtml(item.number)}</span>
            <span class="receipt-item__info">
              <span class="receipt-item__title">${escapeHtml(item.title)}</span>
              <span class="receipt-item__category">${escapeHtml(item.category)}</span>
            </span>
            <span class="receipt-item__view">VIEW →</span>
          </a>`
    )
    .join("\n          ");

  const totals = receipt.totals
    .map(([label, value]) => `<div class="receipt__row"><span>${escapeHtml(label)}</span><span>${escapeHtml(value)}</span></div>`)
    .join("\n          ");

  return `<div class="receipt-printer" data-receipt-printer>
  <svg class="receipt-printer__filters" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <filter id="paper-crumple" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
        <feTurbulence data-crumple-turbulence type="fractalNoise" baseFrequency="0.012 0.026" numOctaves="3" seed="7" result="wrinkles"/>
        <feDisplacementMap data-crumple-displacement in="SourceGraphic" in2="wrinkles" scale="0" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
  </svg>

  <div class="printer" data-printer>
    <div class="printer__label">${escapeHtml(receipt.printerLabel)}</div>
    <div class="printer__display" data-printer-display>PRINTING...</div>
    <div class="printer__light" data-printer-light></div>
    <div class="printer__slot"><div class="printer__slot-inner"></div></div>
  </div>

  <div class="receipt-printer__tray">
    <article class="receipt" data-receipt aria-label="Site menu receipt">
      <div class="receipt__tint"></div>
      <div class="receipt__folds" data-receipt-folds></div>
      <div class="receipt__content" data-receipt-content>
        <div class="receipt__established">${escapeHtml(receipt.established)}</div>
        <h2 class="receipt__name">SARAH JUNG</h2>
        ${divider}
        <div class="receipt__row"><span>${escapeHtml(receipt.receiptNumber)}</span><span data-receipt-date></span></div>
        ${divider}
        <div class="receipt__section-title">${escapeHtml(receipt.sectionTitle)}</div>
        <nav aria-label="Explore the studio">
          ${items}
        </nav>
        ${divider}
        ${totals}
        ${divider}
        <div class="receipt__footer">
          ${receipt.thanks.map((line) => `<div>${escapeHtml(line)}</div>`).join("\n          ")}
          ${barcode(receipt.barcodeNumber)}
          <div class="receipt__domain">SARAHJUNG.ME</div>
        </div>
      </div>
    </article>
  </div>

  <button class="crumple-button" type="button" data-crumple-button>CRUMPLE RECEIPT ↗</button>
  <div class="crumple-caption" data-crumple-caption aria-live="polite">SECOND THOUGHTS? PRINT ANOTHER.</div>
</div>`;
}
