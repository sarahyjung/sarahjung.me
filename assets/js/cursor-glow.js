/* =========================================================
   Cursor glow — vanilla port of the Framer CursorGlow component.
   Usage: <canvas class="cursor-glow" data-cursor-glow
                  data-brush-size="280" data-intensity="0.24"
                  data-fade-speed="0.94"></canvas>
   ========================================================= */

;(function () {
    const canvas = document.querySelector("[data-cursor-glow]")
    if (!canvas) return
    if (window.matchMedia("(pointer: coarse)").matches) return // skip on touch screens

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const brushSize = Number(canvas.dataset.brushSize) || 280
    const intensity = Number(canvas.dataset.intensity) || 0.24
    const fadeSpeed = Number(canvas.dataset.fadeSpeed) || 0.94

    let width = window.innerWidth
    let height = window.innerHeight
    let lastFrame = 0
    let lastMoveTime = 0
    let lastMouse = null

    const idleDelay = 120 // ms before the fade speeds up
    const clearAfter = 1100 // ms of inactivity before a full clear

    const colors = [
        [45, 125, 255],
        [255, 65, 155],
        [255, 175, 20],
        [40, 195, 120],
    ]

    function resize() {
        width = window.innerWidth
        height = window.innerHeight
        canvas.width = width
        canvas.height = height
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        lastMouse = null
    }

    const mix = (a, b, t) => a + (b - a) * t

    function getColor(x, y) {
        const nx = Math.max(0, Math.min(1, x / width))
        const ny = Math.max(0, Math.min(1, y / height))
        const out = []
        for (let i = 0; i < 3; i++) {
            const top = mix(colors[0][i], colors[1][i], nx)
            const bottom = mix(colors[2][i], colors[3][i], nx)
            out.push(Math.round(mix(top, bottom, ny)))
        }
        return out
    }

    function paint(x, y) {
        const [r, g, b] = getColor(x, y)
        const radius = brushSize
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
        gradient.addColorStop(0, `rgba(${r},${g},${b},${intensity})`)
        gradient.addColorStop(0.2, `rgba(${r},${g},${b},${intensity * 0.85})`)
        gradient.addColorStop(0.5, `rgba(${r},${g},${b},${intensity * 0.45})`)
        gradient.addColorStop(0.8, `rgba(${r},${g},${b},${intensity * 0.12})`)
        gradient.addColorStop(1, `rgba(${r},${g},${b},0)`)
        ctx.globalCompositeOperation = "source-over"
        ctx.fillStyle = gradient
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    }

    function handleMove(event) {
        const x = event.clientX
        const y = event.clientY
        lastMoveTime = performance.now()

        if (!lastMouse) {
            paint(x, y)
            lastMouse = { x, y }
            return
        }

        const dx = x - lastMouse.x
        const dy = y - lastMouse.y
        const distance = Math.hypot(dx, dy)
        if (distance < 1) return

        const steps = Math.min(20, Math.max(1, Math.ceil(distance / 24)))
        for (let i = 1; i <= steps; i++) {
            const t = i / steps
            paint(lastMouse.x + dx * t, lastMouse.y + dy * t)
        }
        lastMouse = { x, y }
    }

    function animate(time) {
        const dt = Math.min((time - (lastFrame || time)) / 16.667, 3)
        lastFrame = time
        const idleTime = time - lastMoveTime

        ctx.globalCompositeOperation = "destination-out"
        const currentFade = idleTime > idleDelay ? Math.min(fadeSpeed, 0.88) : fadeSpeed
        const eraseAmount = 1 - Math.pow(currentFade, dt)
        ctx.fillStyle = `rgba(0,0,0,${eraseAmount})`
        ctx.fillRect(0, 0, width, height)
        ctx.globalCompositeOperation = "source-over"

        if (idleTime > clearAfter) {
            ctx.clearRect(0, 0, width, height)
            lastMouse = null
        }
        requestAnimationFrame(animate)
    }

    resize()
    lastMoveTime = performance.now()
    requestAnimationFrame(animate)
    window.addEventListener("mousemove", handleMove, { passive: true })
    window.addEventListener("resize", resize)
})()
