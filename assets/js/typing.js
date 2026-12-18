/* =========================================================
   Typewriter text — vanilla port of TypingIntro / ComingSoon.
   Usage: <h1 class="typing" data-typing data-speed="90">Hi, I'm Sarah.</h1>
   The text stays in the HTML (good for search engines / no-JS)
   and is re-typed on load with a blinking cursor.
   ========================================================= */

;(function () {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    document.querySelectorAll("[data-typing]").forEach((el) => {
        const text = el.textContent.trim()
        const speed = Number(el.dataset.speed) || 90

        el.setAttribute("aria-label", text)
        el.textContent = ""

        const out = document.createElement("span")
        out.setAttribute("aria-hidden", "true")
        const cursor = document.createElement("span")
        cursor.className = "typing__cursor"
        cursor.setAttribute("aria-hidden", "true")
        el.append(out, cursor)

        if (reduceMotion) {
            out.textContent = text
            return
        }

        let index = 0
        const timer = setInterval(() => {
            index++
            out.textContent = text.slice(0, index)
            if (index >= text.length) clearInterval(timer)
        }, speed)
    })
})()
