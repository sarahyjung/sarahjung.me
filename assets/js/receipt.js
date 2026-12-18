/* =========================================================
   Receipt printer — vanilla port of the Framer ReceiptIntro.
   Phases: printing -> ready -> crumpling -> falling -> (reprint)
   Receipt text lives in index.html; this file only animates it.
   ========================================================= */

;(function () {
    const root = document.querySelector("[data-receipt]")
    if (!root) return

    const paper = root.querySelector("[data-paper]")
    const status = root.querySelector("[data-status]")
    const button = root.querySelector("[data-crumple]")
    const caption = root.querySelector("[data-caption]")
    const turbulence = root.querySelector("[data-turbulence]")
    const displacement = root.querySelector("[data-displacement]")
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const STATUS = { printing: "PRINTING...", ready: "READY", crumpling: "PROCESSING...", falling: "PROCESSING..." }
    const BUTTON = {
        printing: "PRINTING YOUR RECEIPT...",
        ready: "CRUMPLE RECEIPT ↗",
        crumpling: "CRUMPLING...",
        falling: "DISPOSING OF EVIDENCE...",
    }

    let phase = "printing"
    let timers = []
    let distortionRaf = 0

    /* ---------- static bits: date + barcode ---------- */
    const dateEl = root.querySelector("[data-date]")
    const setDate = () => {
        if (dateEl)
            dateEl.textContent = new Date().toLocaleDateString("en-US", {
                month: "2-digit",
                day: "2-digit",
                year: "2-digit",
            })
    }
    setDate()
    setInterval(setDate, 60000)

    const bars = root.querySelector("[data-barcode]")
    if (bars) {
        const pattern = [
            2, 1, 2, 3, 1, 1, 4, 2, 1, 3, 2, 1, 1, 4, 1, 2, 3, 1, 2, 2, 1, 3, 4, 1, 1, 2, 3, 1, 4, 2, 1, 2, 1, 3,
            1, 4, 2, 1, 3, 2, 1, 1, 4, 2, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2, 1, 4, 2, 1,
        ]
        bars.innerHTML = pattern
            .map((w, i) => {
                const tall = i < 3 || i > pattern.length - 4 || (i >= 30 && i <= 34)
                const color = i % 2 === 0 ? "#171717" : "transparent"
                return `<i class="${tall ? "tall" : ""}" style="width:${w * 1.6}px;background:${color}"></i>`
            })
            .join("")
    }

    /* ---------- helpers ---------- */
    const schedule = (fn, ms) => timers.push(setTimeout(fn, ms))
    const clearTimers = () => {
        timers.forEach(clearTimeout)
        timers = []
    }

    function setPhase(next) {
        phase = next
        root.dataset.phase = next
        status.textContent = STATUS[next]
        button.textContent = BUTTON[next]
        button.disabled = next !== "ready"
        caption.textContent = next === "ready" ? "SECOND THOUGHTS? PRINT ANOTHER." : "PLEASE STAND BY"
    }

    function setDistortion(value) {
        displacement.setAttribute("scale", String(value))
        const fx = 0.012 + (value / 90) * 0.06
        const fy = 0.026 + (value / 90) * 0.085
        turbulence.setAttribute("baseFrequency", `${fx} ${fy}`)
    }

    // Tween the SVG displacement through keyframes (like framer's animate()).
    function animateDistortion(values, times, duration) {
        cancelAnimationFrame(distortionRaf)
        const start = performance.now()
        const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
        const step = (now) => {
            const p = Math.min(1, (now - start) / duration)
            let i = 0
            while (i < times.length - 2 && p > times[i + 1]) i++
            const local = (p - times[i]) / (times[i + 1] - times[i])
            setDistortion(values[i] + (values[i + 1] - values[i]) * easeInOut(Math.max(0, Math.min(1, local))))
            if (p < 1) distortionRaf = requestAnimationFrame(step)
        }
        distortionRaf = requestAnimationFrame(step)
    }

    const tf = (x, y, s, r) => `translate(${x}px, ${y}px) scale(${s}) rotate(${r}deg)`

    /* ---------- phases ---------- */
    function print() {
        clearTimers()
        cancelAnimationFrame(distortionRaf)
        setDistortion(0)
        paper.getAnimations().forEach((a) => a.cancel())
        paper.style.filter = "none"
        paper.style.transform = "none"
        paper.style.opacity = "1"
        paper.style.borderRadius = "0"
        root.classList.remove("is-crumpled", "is-shown")

        // restart CSS blink animations on the printer
        void root.offsetWidth
        setPhase("printing")

        if (reduceMotion) {
            paper.style.clipPath = "inset(0 0 0% 0)"
            root.classList.add("is-shown")
            setPhase("ready")
            return
        }

        paper.style.clipPath = "inset(0 0 99% 0)"
        requestAnimationFrame(() => root.classList.add("is-shown"))
        paper.animate([{ clipPath: "inset(0 0 99% 0)" }, { clipPath: "inset(0 0 0% 0)" }], {
            duration: 1800,
            delay: 250,
            easing: "linear",
            fill: "forwards",
        })
        schedule(() => {
            paper.style.clipPath = "inset(0 0 0% 0)"
            setPhase("ready")
        }, 2300)
    }

    function crumple() {
        if (phase !== "ready") return
        clearTimers()
        setPhase("crumpling")

        if (reduceMotion) {
            paper.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" })
            schedule(print, 400)
            return
        }

        paper.getAnimations().forEach((a) => a.cancel())
        paper.style.filter = `url(#${turbulence.closest("filter").id})`
        root.classList.add("is-crumpled")

        const crumpleFrames = [
            { clipPath: "inset(0 0 0% 0)", transform: tf(0, 0, 1, 0), borderRadius: "0px" },
            { clipPath: "inset(2% 3% 2% 3%)", transform: tf(-8, -5, 0.98, -3), borderRadius: "5px" },
            { clipPath: "inset(13% 14% 14% 14%)", transform: tf(16, 12, 0.8, 9), borderRadius: "20px" },
            { clipPath: "inset(31% 32% 32% 32%)", transform: tf(-16, -30, 0.5, -22), borderRadius: "55px" },
            { clipPath: "inset(44% 42% 44% 42%)", transform: tf(25, -65, 0.24, 40), borderRadius: "100px" },
        ]
        paper.animate(crumpleFrames, {
            duration: 1200,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            fill: "forwards",
        })
        animateDistortion([0, 12, 38, 70, 90], [0, 0.18, 0.48, 0.78, 1], 1200)

        schedule(() => {
            setPhase("falling")
            paper.animate(
                [
                    { ...crumpleFrames[4], opacity: 1 },
                    {
                        clipPath: "inset(44% 42% 44% 42%)",
                        transform: tf(150, 480, 0.16, 230),
                        borderRadius: "100px",
                        opacity: 0,
                    },
                ],
                { duration: 850, easing: "ease-in", fill: "forwards" }
            )
        }, 1200)

        schedule(print, 2050)
    }

    button.addEventListener("click", crumple)
    print()
})()
