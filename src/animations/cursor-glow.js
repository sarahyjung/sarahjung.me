/*
 * Colourful glow that trails the mouse and fades out.
 * Direct port of the Framer code component `CursorGlow`
 * (brushSize 280, intensity 0.24, fadeSpeed 0.94).
 */
export function initCursorGlow(canvas, { brushSize = 280, intensity = 0.24, fadeSpeed = 0.94 } = {}) {
  // Only on devices with a real mouse — touch screens have nothing to follow.
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const idleDelay = 120; // ms before fading faster
  const clearAfter = 1100; // ms of stillness before the canvas is wiped
  const colors = [
    [45, 125, 255], // top-left: blue
    [255, 65, 155], // top-right: pink
    [255, 175, 20], // bottom-left: amber
    [40, 195, 120], // bottom-right: green
  ];

  let width = 0;
  let height = 0;
  let lastFrame = 0;
  let lastMoveTime = performance.now();
  let lastMouse = null;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    lastMouse = null;
  }

  function colorAt(x, y) {
    const nx = Math.max(0, Math.min(1, x / width));
    const ny = Math.max(0, Math.min(1, y / height));
    const mix = (a, b, t) => a + (b - a) * t;
    return [0, 1, 2].map((i) =>
      Math.round(mix(mix(colors[0][i], colors[1][i], nx), mix(colors[2][i], colors[3][i], nx), ny))
    );
  }

  function paint(x, y) {
    const [r, g, b] = colorAt(x, y);
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, brushSize);
    gradient.addColorStop(0, `rgba(${r},${g},${b},${intensity})`);
    gradient.addColorStop(0.2, `rgba(${r},${g},${b},${intensity * 0.85})`);
    gradient.addColorStop(0.5, `rgba(${r},${g},${b},${intensity * 0.45})`);
    gradient.addColorStop(0.8, `rgba(${r},${g},${b},${intensity * 0.12})`);
    gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = gradient;
    ctx.fillRect(x - brushSize, y - brushSize, brushSize * 2, brushSize * 2);
  }

  function handleMove(event) {
    const x = event.clientX;
    const y = event.clientY;
    lastMoveTime = performance.now();
    if (!lastMouse) {
      paint(x, y);
      lastMouse = { x, y };
      return;
    }
    const dx = x - lastMouse.x;
    const dy = y - lastMouse.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 1) return;
    const steps = Math.min(20, Math.max(1, Math.ceil(distance / 24)));
    for (let i = 1; i <= steps; i++) paint(lastMouse.x + (dx * i) / steps, lastMouse.y + (dy * i) / steps);
    lastMouse = { x, y };
  }

  function animate(time) {
    const dt = Math.min((time - (lastFrame || time)) / 16.667, 3);
    lastFrame = time;
    const idleTime = time - lastMoveTime;
    const currentFade = idleTime > idleDelay ? Math.min(fadeSpeed, 0.88) : fadeSpeed;

    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = `rgba(0,0,0,${1 - Math.pow(currentFade, dt)})`;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = "source-over";

    if (idleTime > clearAfter) {
      ctx.clearRect(0, 0, width, height);
      lastMouse = null;
    }
    requestAnimationFrame(animate);
  }

  resize();
  requestAnimationFrame(animate);
  window.addEventListener("mousemove", handleMove, { passive: true });
  window.addEventListener("resize", resize);
}
