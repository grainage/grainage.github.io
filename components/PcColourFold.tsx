"use client"

// Brand colours row on /print-commons. Each colour logo runs the hero's zine fold: it folds shut
// into the closed zine, the P is printed on the cover, and it unfolds as the secondary P/C
// logomark. Then the same back: fold, the cover goes blank, unfold as the primary logo.
// Drawn on one canvas over pc-brand-colors.webp (which keeps the headings and the caption);
// the fold geometry and timing curve are the hero's own (PcFoldHero).

import * as React from "react"
import { CORR, EASE, GLYPH_SIGN, area, pose, project } from "./PcFoldHero"
import { TEXT } from "./PcWordmark"

const SRC = "/media/pc-brand-colors.webp"
const IMG_W = 2048, IMG_H = 948
const PAGE = "rgb(243, 243, 243)" // page background (C.white)
const WORD_BOX = [14.92, 13.61, 445.81, 189.32] // the wordmark path's own bounds: x, y, w, h

type Tile = {
    sheet: [number, number, number, number] // area this tile repaints, image px: x0, y0, x1, y1
    bg: string                               // its background (the black card for green)
    fill: string                             // panel colour
    line: string                             // gaps / outlines, and the P and C
    ink: string                              // wordmark
    lineW: number                            // in image px
    cx: number; cy: number; k: number        // logo centre and image px per model unit
    word: [number, number, number, number]   // wordmark box: x0, y0, x1, y1
}
const TILES: Tile[] = [
    { sheet: [74, 240, 440, 610], bg: PAGE, fill: "rgb(63, 105, 255)", line: PAGE, ink: "#000", lineW: 4, cx: 256, cy: 393.7, k: 336 / 222.8, word: [86, 533, 239, 596] },
    { sheet: [586, 240, 952, 610], bg: PAGE, fill: "rgb(254, 99, 142)", line: PAGE, ink: "#000", lineW: 4, cx: 768.5, cy: 392.7, k: 337 / 222.8, word: [599, 533, 751, 596] },
    { sheet: [1098, 245, 1464, 612], bg: PAGE, fill: "rgb(255, 247, 100)", line: "#000", ink: "#000", lineW: 2.2, cx: 1280.5, cy: 398, k: 335 / 222.8, word: [1110, 536, 1263, 599] },
    { sheet: [1572, 228, 2014, 626], bg: "#000", fill: "rgb(89, 227, 121)", line: "#000", ink: "#fff", lineW: 3.4, cx: 1792.5, cy: 402.7, k: 335 / 222.8, word: [1622, 540, 1774, 602] },
]

// Timeline per tile (ms): hold, fold shut, hold closed (the cover is printed or wiped), unfold
// as the other logo. Twice per loop. Tiles start a beat apart so they read as a sequence.
const HOLD = 1600, FOLD = 2200, ZINE = 600
const HALF = HOLD + FOLD + ZINE + FOLD
const LOOP = HALF * 2
const STAGGER = 350

const clamp = (t: number) => Math.min(Math.max(t, 0), 1)

/** Where tile time t is: f (0 open, 1 closed zine), closing, glyphs 0..1, wordmark 0..1. */
function at(t: number) {
    t = ((t % LOOP) + LOOP) % LOOP
    const toPc = t < HALF          // first half: primary -> P/C
    t -= toPc ? 0 : HALF
    const g0 = toPc ? 0 : 1, w0 = toPc ? 1 : 0
    if (t < HOLD) return { f: 0, closing: true, glyph: g0, word: w0 }
    t -= HOLD
    if (t < FOLD) {
        const f = EASE(t / FOLD)
        return { f, closing: true, glyph: g0, word: toPc ? 1 - clamp(t / FOLD / 0.2) : 0 }
    }
    t -= FOLD
    if (t < ZINE) {
        const u = clamp((t / ZINE - 0.2) / 0.6)
        const s = u * u * (3 - 2 * u)
        return { f: 1, closing: true, glyph: toPc ? s : 1 - s, word: 0 }
    }
    t -= ZINE
    const f = 1 - EASE(clamp(t / FOLD))
    return { f, closing: false, glyph: 1 - g0, word: toPc ? 0 : clamp((t / FOLD - 0.8) / 0.2) }
}

function tint(im: HTMLImageElement, color: string) {
    const c = document.createElement("canvas")
    c.width = im.naturalWidth; c.height = im.naturalHeight
    const g = c.getContext("2d")!
    g.drawImage(im, 0, 0)
    g.globalCompositeOperation = "source-in"
    g.fillStyle = color
    g.fillRect(0, 0, c.width, c.height)
    return c
}

const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => {
    const im = new Image()
    im.onload = () => res(im)
    im.onerror = rej
    im.src = src
})

export default function PcColourFold({ maxWidth = 1692 }: { maxWidth?: number }) {
    const boxRef = React.useRef<HTMLDivElement>(null)
    const canvasRef = React.useRef<HTMLCanvasElement>(null)

    React.useEffect(() => {
        const box = boxRef.current, canvas = canvasRef.current
        if (!box || !canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return // the still image stays
        let alive = true, raf = 0, visible = false, scale = 1
        let glyphs: HTMLCanvasElement[][] = []
        const word = new Path2D(TEXT)

        Promise.all([load("/media/pc-fold-p.png"), load("/media/pc-fold-c.png")]).then(([p, c]) => {
            if (!alive) return
            glyphs = TILES.map(t => [tint(p, t.line), tint(c, t.line)])
        }).catch(() => {})

        const drawTile = (t: Tile, gl: HTMLCanvasElement[], s: ReturnType<typeof at>) => {
            const [x0, y0, x1, y1] = t.sheet
            ctx.fillStyle = PAGE
            ctx.fillRect(x0, y0, x1 - x0, y1 - y0)
            if (t.bg !== PAGE) { ctx.fillStyle = t.bg; ctx.fillRect(x0, y0, x1 - x0, y1 - y0) }

            if (s.word > 0.001) {
                const [wx0, wy0, wx1, wy1] = t.word
                ctx.save()
                ctx.globalAlpha = s.word
                ctx.translate(wx0, wy0)
                ctx.scale((wx1 - wx0) / WORD_BOX[2], (wy1 - wy0) / WORD_BOX[3])
                ctx.translate(-WORD_BOX[0], -WORD_BOX[1])
                ctx.fillStyle = t.ink
                ctx.fill(word)
                ctx.restore()
            }

            const P = pose(s.f, s.closing)
            const u = t.k
            const polys = P.quads.map((q, k) => {
                let depth = 0
                const pts = q.pts.map(([x, y, z], m) => {
                    const p = project([x + P.tx, y + P.ty, z], P.yaw, P.pitch)
                    depth += p[2]
                    return [t.cx + (p[0] + P.w * CORR[k][m]) * P.zoom * u, t.cy + p[1] * P.zoom * u]
                })
                return { k, pts, depth: depth / 4 }
            }).sort((a, b) => b.depth - a.depth)

            ctx.lineJoin = "round"
            ctx.lineWidth = t.lineW
            ctx.strokeStyle = t.line
            for (const { k, pts } of polys) {
                ctx.beginPath()
                pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
                ctx.closePath()
                ctx.fillStyle = t.fill
                ctx.fill()
                const g = k === 0 ? gl[0] : k === 7 ? gl[1] : null
                const a = area(pts)
                if (g && s.glyph > 0.001 && a * GLYPH_SIGN[k] > 0 && Math.abs(a) > 30) {
                    // the glyph image covers the whole panel cell, as in the hero
                    ctx.save()
                    ctx.clip()
                    ctx.globalAlpha = s.glyph
                    ctx.transform((pts[1][0] - pts[0][0]) / g.width, (pts[1][1] - pts[0][1]) / g.width, (pts[3][0] - pts[0][0]) / g.height, (pts[3][1] - pts[0][1]) / g.height, pts[0][0], pts[0][1])
                    ctx.drawImage(g, 0, 0)
                    ctx.restore()
                }
                ctx.stroke()
            }
        }

        const frame = (now: number) => {
            ctx.setTransform(1, 0, 0, 1, 0, 0)
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            ctx.setTransform(scale, 0, 0, scale, 0, 0)
            TILES.forEach((t, n) => drawTile(t, glyphs[n], at(now - n * STAGGER)))
        }

        let t0 = 0
        const tick = (now: number) => {
            raf = requestAnimationFrame(tick)
            if (!visible || !glyphs.length) return
            // start the loop where it is first seen, so the first fold comes after a short hold
            if (!t0) t0 = now - HOLD + 600
            // window.__pcClock (ms) pins the timeline, for recording previews
            const pin = (window as unknown as { __pcClock?: number }).__pcClock
            frame(pin ?? now - t0)
        }

        const resize = () => {
            const r = box.getBoundingClientRect()
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr)
            scale = (r.width * dpr) / IMG_W
        }
        const ro = new ResizeObserver(resize)
        ro.observe(box)
        resize()
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
        io.observe(box)
        raf = requestAnimationFrame(tick)
        return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
    }, [])

    return (
        <div ref={boxRef} style={{ position: "relative", width: "100%", maxWidth, aspectRatio: `${IMG_W} / ${IMG_H}` }}>
            <img src={SRC} alt="Brand colours: cyan, magenta, yellow, and people green over black. Each logo folds shut like a zine and opens as the P/C secondary logomark." loading="lazy" decoding="async"
                style={{ width: "100%", height: "100%", display: "block" }} />
            <canvas ref={canvasRef} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
        </div>
    )
}
