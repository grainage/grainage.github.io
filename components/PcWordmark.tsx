"use client"
import { useEffect, useRef } from "react"

// Final Print Commons wordmark. Starts black on the page; when it scrolls into view a blue
// block slides in from the left edge of the screen behind "print" and one from the right
// edge behind "commons", and the letters turn white wherever the blue passes over them.
const W = 478.85, H = 245.6
const BLUE = "#4069ff"
const TEXT = "M51.53 110.12H28.15v16.21c0 1.11-.62 1.73-1.73 1.73h-9.77c-1.11 0-1.73-.62-1.73-1.73V33.9c0-1.11.62-1.73 1.73-1.73h34.39c.87 0 1.61.37 2.1 1.11l12.74 16.95c.5.62.74 1.36.74 2.23v34.65c0 .74-.25 1.49-.62 2.1l-12.37 19.8c-.5.87-1.24 1.11-2.1 1.11m-3.34-14.48 2.72-5.07c1.61-3.09 1.73-6.06 1.73-9.65V55.68c0-3.96-.99-6.68-2.97-10.02-2.23-3.71-5.2-5.32-9.53-5.32h-4.08c-4.95 0-7.92 2.85-7.92 7.92v45.78c0 5.07 2.85 7.92 7.92 7.92h3.84c3.83 0 6.19-2.35 8.29-6.31Zm34.39-63.47h30.44c.87 0 1.61.37 2.1 1.11l12.12 16.95c.49.62.74 1.36.74 2.23v11.01c0 1.11-.62 1.73-1.73 1.73h-10.52c-1.11 0-1.73-.62-1.73-1.73V55.8c0-3.71-.74-6.43-2.47-9.77-1.98-3.84-5.07-5.69-9.4-5.69-5.07 0-8.04 2.85-8.04 7.92v45.78c0 5.07 2.85 7.92 7.92 7.92h7.05c1.11 0 1.73.62 1.73 1.73v4.7c0 1.11-.62 1.73-1.73 1.73H70.83c-1.11 0-1.73-.62-1.73-1.73v-4.7c0-1.11.62-1.73 1.73-1.73h2.1c5.07 0 7.92-2.85 7.92-7.92V33.91c0-1.11.62-1.73 1.73-1.73Zm47.95 76.22v-4.7c0-1.11.62-1.73 1.73-1.73h15.84c2.47 0 3.96-1.49 3.96-3.96V44.3c0-2.47-1.48-3.96-3.96-3.96h-15.84c-1.11 0-1.73-.62-1.73-1.73v-4.7c0-1.11.62-1.73 1.73-1.73h31.3c1.11 0 1.73.62 1.73 1.73V98c0 2.47 1.48 3.96 3.96 3.96h15.22c1.11 0 1.73.62 1.73 1.73v4.7c0 1.11-.62 1.73-1.73 1.73h-52.21c-1.11 0-1.73-.62-1.73-1.73m21.53-85.38v-7.67c0-1.11.62-1.73 1.73-1.73h9.77c1.11 0 1.73.62 1.73 1.73v7.67c0 1.11-.62 1.73-1.73 1.73h-9.77c-1.11 0-1.73-.62-1.73-1.73m44.13 9.16h36.87c.87 0 1.61.37 1.98 1.24l10.02 21.16c.37.74.49 1.24.49 2.1v51.72c0 1.11-.62 1.73-1.73 1.73h-9.77c-1.11 0-1.73-.62-1.73-1.73v-46.4c0-3.46.12-6.19-1.11-9.53l-1.86-5.2c-1.61-4.45-3.96-6.93-8.54-6.93h-5.2c-5.07 0-7.92 2.85-7.92 7.92v60.13c0 1.11-.62 1.73-1.73 1.73h-9.77c-1.11 0-1.73-.62-1.73-1.73V33.9c0-1.11.62-1.73 1.73-1.73m78.59 76.59-8.91-22.02c-.25-.74-.37-1.24-.37-2.1v-39.1c0-3.34-1.86-5.2-5.2-5.2h-9.77c-1.11 0-1.73-.62-1.73-1.73v-4.7c0-1.11.62-1.73 1.73-1.73h9.77c3.34 0 5.2-1.86 5.2-5.2V15.35c0-1.11.62-1.73 1.73-1.73H277c1.11 0 1.73.62 1.73 1.73v11.63c0 3.34 1.86 5.2 5.2 5.2h19.67c1.11 0 1.73.62 1.73 1.73v4.7c0 1.11-.62 1.73-1.73 1.73h-19.67c-3.34 0-5.2 1.86-5.2 5.2v35.14c0 3.71.12 6.31 1.36 9.77l2.23 6.19c1.36 3.84 4.58 5.32 8.29 5.32h12.99c1.11 0 1.73.62 1.73 1.73v4.7c0 1.11-.62 1.73-1.73 1.73h-26.85c-.99 0-1.61-.37-1.98-1.36Zm-230.3 92.92-12.62-24.5c-.37-.74-.49-1.36-.49-2.1v-27.22c0-.74.12-1.48.62-2.1l12.99-19.67c.5-.87 1.24-1.11 2.1-1.11h22.89c.87 0 1.61.37 2.1 1.11l12.12 16.95c.5.62.74 1.36.74 2.23v4.46c0 1.11-.62 1.73-1.73 1.73H72.68c-1.11 0-1.73-.62-1.73-1.73v-1.11c0-3.71-.74-6.43-2.47-9.77-1.98-3.84-5.07-5.69-9.4-5.69h-.37c-4.7 0-6.8 2.6-9.03 6.31l-2.6 4.33c-1.98 3.34-1.73 6.56-1.73 9.77v12.99c0 3.71.25 6.31 1.36 9.65l3.96 11.88c1.48 4.45 4.08 6.68 8.78 6.68h.99c4.7 0 7.42-2.23 8.78-6.68l.37-1.24c.99-3.46 1.36-6.06 1.36-9.65 0-.5.62-.74 1.73-.74H83.2c1.11 0 1.73.62 1.73 1.73v4.33c0 .74-.25 1.48-.62 2.1l-10.89 17.2c-.49.87-1.24 1.11-2.1 1.11H46.45c-.87 0-1.61-.37-1.98-1.24Zm61.26 0-12.62-24.5c-.37-.74-.49-1.36-.49-2.1v-27.22c0-.74.25-1.48.62-2.1l12.37-19.67c.49-.87 1.24-1.11 2.1-1.11h23.51c.87 0 1.61.37 2.1 1.11l12.74 16.95c.5.62.74 1.36.74 2.23v34.65c0 .74-.25 1.49-.62 2.1l-12.37 19.8c-.49.87-1.24 1.11-2.1 1.11h-24c-.87 0-1.61-.37-1.98-1.24Zm22.64-13.24 2.72-5.07c1.61-3.09 1.73-6.06 1.73-9.65v-25.24c0-3.96-.99-6.68-2.97-10.02-2.23-3.71-5.2-5.32-9.53-5.32-4.58 0-7.92 2.35-10.02 6.56l-2.23 4.45c-1.61 3.22-1.48 6.06-1.48 9.65v13.98c0 3.59.12 6.19 1.36 9.65l3.96 10.64c1.61 4.33 3.96 6.68 8.17 6.68 3.83 0 6.19-2.35 8.29-6.31m74.41-62.11 7.79 19.8c.25.74.37 1.24.37 2.1v52.96c0 1.11-.62 1.73-1.73 1.73h-8.91c-1.11 0-1.73-.62-1.73-1.73v-48.88c0-3.46-.12-6.19-1.24-9.53l-1.61-5.07c-.87-2.85-1.48-4.45-3.59-4.45-2.23 0-3.34 1.98-3.34 5.44v62.49c0 1.11-.62 1.73-1.73 1.73h-8.04c-1.11 0-1.73-.62-1.73-1.73v-62.61c0-3.46-1.48-5.44-4.08-5.44h-.74c-2.72 0-4.21 1.98-4.21 5.44v62.61c0 1.11-.62 1.73-1.73 1.73h-8.91c-1.11 0-1.73-.62-1.73-1.73V126.7c0-1.11.62-1.73 1.73-1.73h43.18c.99 0 1.61.5 1.98 1.36m64.39 0 7.79 19.8c.25.74.37 1.24.37 2.1v52.96c0 1.11-.62 1.73-1.73 1.73h-8.91c-1.11 0-1.73-.62-1.73-1.73v-48.88c0-3.46-.12-6.19-1.24-9.53l-1.61-5.07c-.87-2.85-1.48-4.45-3.59-4.45-2.23 0-3.34 1.98-3.34 5.44v62.49c0 1.11-.62 1.73-1.73 1.73h-8.04c-1.11 0-1.73-.62-1.73-1.73v-62.61c0-3.46-1.48-5.44-4.08-5.44h-.74c-2.72 0-4.21 1.98-4.21 5.44v62.61c0 1.11-.62 1.73-1.73 1.73h-8.91c-1.11 0-1.73-.62-1.73-1.73V126.7c0-1.11.62-1.73 1.73-1.73h43.18c.99 0 1.61.5 1.98 1.36m29.26 75.35-12.62-24.5a4.4 4.4 0 0 1-.5-2.1v-27.22c0-.74.25-1.48.62-2.1l12.37-19.67c.49-.87 1.24-1.11 2.1-1.11h23.51c.87 0 1.61.37 2.1 1.11l12.74 16.95c.49.62.74 1.36.74 2.23v34.65c0 .74-.25 1.49-.62 2.1l-12.37 19.8c-.49.87-1.24 1.11-2.1 1.11h-24c-.87 0-1.61-.37-1.98-1.24Zm22.64-13.24 2.72-5.07c1.61-3.09 1.73-6.06 1.73-9.65v-25.24c0-3.96-.99-6.68-2.97-10.02-2.23-3.71-5.2-5.32-9.53-5.32-4.58 0-7.92 2.35-10.02 6.56l-2.23 4.45c-1.61 3.22-1.48 6.06-1.48 9.65v13.98c0 3.59.12 6.19 1.36 9.65l3.96 10.64c1.61 4.33 3.96 6.68 8.17 6.68 3.83 0 6.19-2.35 8.29-6.31m30.14-63.48h36.87c.87 0 1.61.37 1.98 1.24l10.02 21.16c.37.74.49 1.24.49 2.1v51.72c0 1.11-.62 1.73-1.73 1.73h-9.77c-1.11 0-1.73-.62-1.73-1.73v-46.4c0-3.46.12-6.19-1.11-9.53l-1.86-5.2c-1.61-4.45-3.96-6.93-8.54-6.93h-5.2c-5.07 0-7.92 2.85-7.92 7.92v60.13c0 1.11-.62 1.73-1.73 1.73h-9.77c-1.11 0-1.73-.62-1.73-1.73v-74.49c0-1.11.62-1.73 1.73-1.73Zm84.65 69.79h1.24c4.33 0 7.3-1.49 9.4-4.58h.12s.25-.25.62-.99c1.36-2.23 1.86-4.33 1.86-6.93v-2.85c0-6.8-3.71-11.38-11.26-11.38h-19.67l-8.91-13.98v-15.1l12.5-13.98h27.96l12.99 15.34v6.19h-13.98v-.99c0-2.72-.62-4.95-2.47-7.3l-.99-1.36c-1.98-2.6-4.95-3.71-9.03-3.71h-1.36c-4.33 0-7.3 1.49-9.53 4.58-1.86 2.72-2.47 4.95-2.47 7.92v1.86c0 2.97.62 5.07 2.23 7.92 1.73 3.09 4.7 4.45 9.16 4.45h18.31l10.14 12.75v14.72l-12.5 15.59H419.9l-12.99-16.95v-4.58h13.98c.25 2.72.37 3.34 1.24 5.44l.5 1.24c1.73 4.45 5.94 6.68 11.26 6.68Z"

// Block positions in the SVG's own units (from the original blue wordmark). dir: -1 enters
// from the left edge of the screen, 1 from the right.
const blocks = [
    { x: 0, y: 6.21, w: 322.79, h: 129.35, dir: -1 },
    { x: 22.05, y: 117.49, w: 456.8, h: 94.39, dir: 1 },
]

// Timing in ms: each block moves for MOVE (the second starts STAGGER later), then holds.
const MOVE = 1100, STAGGER = 120, HOLD_IN = 1300, HOLD_OUT = 700
// The move is drawn on a stepped clock, like hand-shot animation: FPS frames a second,
// each held until the next, so it reads as made, not tweened.
const FPS = 15
const ease = (p: number) => 1 - Math.pow(1 - p, 3)

export default function PcWordmark({ width = "32%" }: { width?: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const outer = useRef<(HTMLDivElement | null)[]>([])
    const inner = useRef<(HTMLDivElement | null)[]>([])
    useEffect(() => {
        const el = ref.current
        if (!el) return
        // amt 0 = block covering the mark, 1 = fully off screen on its side
        const place = (i: number, amt: number) => {
            const o = outer.current[i], n = inner.current[i]
            if (!o || !n) return
            // Whole pixels, so the blue edge and the white letters inside it never land between
            // pixels and flicker as the steps get small near the end.
            const px = Math.round(blocks[i].dir * amt * window.innerWidth)
            o.style.transform = `translateX(${px}px)`
            n.style.transform = `translateX(${-px}px)`
        }
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { blocks.forEach((_, i) => place(i, 0)); return }
        blocks.forEach((_, i) => place(i, 1))

        let state = false   // false = out, true = in
        let timer: ReturnType<typeof setTimeout> | undefined
        let raf = 0
        const run = (goingIn: boolean, done: () => void) => {
            const t0 = performance.now()
            let last = -1
            const total = MOVE + STAGGER * (blocks.length - 1)
            const tick = (now: number) => {
                const frame = Math.floor((now - t0) / (1000 / FPS))
                if (frame !== last) {
                    last = frame
                    const t = frame * (1000 / FPS)
                    blocks.forEach((_, i) => {
                        const p = Math.min(1, Math.max(0, (t - i * STAGGER) / MOVE))
                        const e = ease(p)
                        place(i, goingIn ? 1 - e : e)
                    })
                    if (t >= total) { done(); return }
                }
                raf = requestAnimationFrame(tick)
            }
            raf = requestAnimationFrame(tick)
        }
        const step = () => {
            state = !state
            run(state, () => { timer = setTimeout(step, state ? HOLD_IN : HOLD_OUT) })
        }
        const stop = () => { clearTimeout(timer); cancelAnimationFrame(raf) }
        const io = new IntersectionObserver(([e]) => {
            stop()
            // Finish where it was heading, then carry on from there next time it is in view.
            blocks.forEach((_, i) => place(i, state ? 0 : 1))
            if (e.isIntersecting) timer = setTimeout(step, state ? HOLD_IN : 150)
        }, { threshold: 0.6 })
        io.observe(el)
        return () => { io.disconnect(); stop() }
    }, [])
    const word = (fill: string) => (
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <path d={TEXT} fill={fill} />
        </svg>
    )
    return (
        <div ref={ref} role="img" aria-label="print commons wordmark"
            style={{ position: "relative", width, maxWidth: "100%", aspectRatio: `${W} / ${H}` }}>
            {word("#000")}
            {/* Each block carries a white copy of the letters that moves the opposite way,
                so the letters stay put and turn white exactly where the blue covers them. */}
            {blocks.map((b, i) => (
                <div key={i} ref={d => { outer.current[i] = d }} style={{
                    position: "absolute", overflow: "hidden", background: BLUE,
                    left: `${b.x / W * 100}%`, top: `${b.y / H * 100}%`, width: `${b.w / W * 100}%`, height: `${b.h / H * 100}%`,
                    transform: `translateX(${b.dir * 100}vw)`,
                }}>
                    <div ref={d => { inner.current[i] = d }} style={{
                        position: "absolute",
                        left: `${-b.x / b.w * 100}%`, top: `${-b.y / b.h * 100}%`, width: `${W / b.w * 100}%`, height: `${H / b.h * 100}%`,
                        transform: `translateX(${-b.dir * 100}vw)`,
                    }}>{word("#fff")}</div>
                </div>
            ))}
        </div>
    )
}
