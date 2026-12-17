import { cubicBezier, EASE, prefersReducedMotion } from "./easing.js";

/*
 * Homepage receipt printer: print → ready → crumple → fall → reprint.
 * Port of the Framer code component `ReceiptIntro` with identical timing:
 *   print   clip-path reveal, 1.8s linear after 0.25s; READY at 2.3s
 *   crumple 1.2s, ease (0.65, 0, 0.35, 1) per keyframe + SVG wrinkle filter
 *   fall    0.85s ease-in, starts at 1.2s; reprint at 2.05s
 */

const LABELS = {
  printing: { button: "PRINTING YOUR RECEIPT...", display: "PRINTING...", caption: "PLEASE STAND BY" },
  ready: { button: "CRUMPLE RECEIPT ↗", display: "READY", caption: "SECOND THOUGHTS? PRINT ANOTHER." },
  crumpling: { button: "CRUMPLING...", display: "PROCESSING...", caption: "PLEASE STAND BY" },
  falling: { button: "DISPOSING OF EVIDENCE...", display: "PROCESSING...", caption: "PLEASE STAND BY" },
};

// Paper keyframes while crumpling: [clip-path, scale, rotate°, x, y, border-radius]
const CRUMPLE_FRAMES = [
  ["inset(0 0 0% 0)", 1, 0, 0, 0, 0],
  ["inset(2% 3% 2% 3%)", 0.98, -3, -8, -5, 5],
  ["inset(13% 14% 14% 14%)", 0.8, 9, 16, 12, 20],
  ["inset(31% 32% 32% 32%)", 0.5, -22, -16, -30, 55],
  ["inset(44% 42% 44% 42%)", 0.24, 40, 25, -65, 100],
].map(([clipPath, s, r, x, y, radius]) => ({
  clipPath,
  transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${r}deg)`,
  borderRadius: `${radius}px`,
  opacity: 1,
}));

const FALLEN = {
  clipPath: "inset(44% 42% 44% 42%)",
  transform: "translate(150px, 480px) scale(0.16) rotate(230deg)",
  borderRadius: "100px",
  opacity: 0,
};

// Wrinkle-filter strength over the crumple (same values/times as the original).
const DISTORTION = { values: [0, 12, 38, 70, 90], times: [0, 0.18, 0.48, 0.78, 1], duration: 1200 };
const easeInOut = cubicBezier(0.42, 0, 0.58, 1);

const blink = (values) => values.map((opacity) => ({ opacity, easing: EASE.easeInOut }));

export function initReceiptPrinter(root) {
  const $ = (name) => root.querySelector(`[data-${name}]`);
  const printer = $("printer");
  const display = $("printer-display");
  const light = $("printer-light");
  const paper = $("receipt");
  const content = $("receipt-content");
  const folds = $("receipt-folds");
  const button = $("crumple-button");
  const caption = $("crumple-caption");
  const dateEl = $("receipt-date");
  const turbulence = $("crumple-turbulence");
  const displacement = $("crumple-displacement");

  const reduceMotion = prefersReducedMotion();
  let phase = "printing";
  let timers = [];
  let animations = [];
  let distortionFrame = 0;

  const schedule = (fn, ms) => timers.push(window.setTimeout(fn, ms));
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };
  const track = (animation) => (animations.push(animation), animation);
  const cancelAnimations = () => {
    animations.forEach((a) => a.cancel());
    animations = [];
  };

  // Today's date, like 11/28/26
  const updateDate = () => {
    dateEl.textContent = new Date().toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "2-digit" });
  };
  updateDate();
  setInterval(updateDate, 60000);

  function setDistortion(value) {
    displacement.setAttribute("scale", String(value));
    const fx = 0.012 + (value / 90) * 0.06;
    const fy = 0.026 + (value / 90) * 0.085;
    turbulence.setAttribute("baseFrequency", `${fx} ${fy}`);
  }

  function animateDistortion() {
    const start = performance.now();
    const { values, times, duration } = DISTORTION;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      let i = 0;
      while (i < times.length - 2 && t > times[i + 1]) i++;
      const local = (t - times[i]) / (times[i + 1] - times[i]);
      setDistortion(values[i] + (values[i + 1] - values[i]) * easeInOut(local));
      if (t < 1) distortionFrame = requestAnimationFrame(step);
    };
    distortionFrame = requestAnimationFrame(step);
  }

  function setPhase(next) {
    phase = next;
    root.dataset.phase = next;
    button.disabled = next !== "ready";
    button.textContent = LABELS[next].button;
    caption.textContent = LABELS[next].caption;
    display.textContent = LABELS[next].display;
  }

  function print() {
    clearTimers();
    cancelAnimations();
    cancelAnimationFrame(distortionFrame);
    setDistortion(0);
    paper.classList.remove("is-crumpling");
    setPhase("printing");

    if (reduceMotion) {
      root.dataset.static = "true";
      schedule(() => setPhase("ready"), 300);
      return;
    }

    track(paper.animate(
      [
        { clipPath: "inset(0 0 99% 0)", transform: "none", borderRadius: "0px", opacity: 1 },
        { clipPath: "inset(0 0 0% 0)", transform: "none", borderRadius: "0px", opacity: 1 },
      ],
      { duration: 1800, delay: 250, easing: "linear", fill: "both" }
    ));
    track(content.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 300, easing: EASE.easeOut, fill: "both" }));
    track(folds.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "both" }));
    track(display.animate(blink([0.4, 1, 0.4, 1, 0.4]), { duration: 1650, delay: 200, fill: "both" }));
    track(light.animate(blink([0.25, 1, 0.25, 1, 0.25]), { duration: 1650, delay: 200, fill: "both" }));

    schedule(() => {
      setPhase("ready");
      track(display.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 1650, delay: 200, easing: EASE.easeOut, fill: "forwards" }));
    }, 2300);
  }

  function crumple() {
    if (phase !== "ready") return;
    clearTimers();
    setPhase("crumpling");

    if (reduceMotion) {
      track(paper.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
      schedule(() => setPhase("falling"), 400);
      schedule(print, 900);
      return;
    }

    paper.classList.add("is-crumpling"); // applies the SVG wrinkle filter
    track(display.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1, fill: "forwards" }));
    track(paper.animate(CRUMPLE_FRAMES.map((f) => ({ ...f, easing: EASE.crumple })), { duration: 1200, fill: "forwards" }));
    track(folds.animate([{ opacity: 0 }, { opacity: 0.75 }], { duration: 800, easing: EASE.easeOut, fill: "forwards" }));
    track(content.animate([{ opacity: 1 }, { opacity: 0.65 }], { duration: 500, easing: EASE.easeOut, fill: "forwards" }));
    animateDistortion();

    schedule(() => {
      setPhase("falling");
      track(paper.animate([CRUMPLE_FRAMES.at(-1), FALLEN], { duration: 850, easing: EASE.easeIn, fill: "forwards" }));
    }, 1200);
    schedule(print, 2050);
  }

  button.addEventListener("click", crumple);

  // Printer slides in once on page load
  if (!reduceMotion) {
    printer.animate(
      [{ opacity: 0, transform: "translateY(-15px)" }, { opacity: 1, transform: "none" }],
      { duration: 600, easing: EASE.easeOut, fill: "both" }
    );
  }
  root.dataset.ready = "true";
  print();
}
