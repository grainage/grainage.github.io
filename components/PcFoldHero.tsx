"use client"

// Print Commons hero: the PC logo (an 8-panel zine caught mid-fold) folding into the
// closed zine with the P on its cover, then unfolding back to the logo, on the brand blue.
// Drawn live on a canvas. The slider on the right scrubs the fold; letting go resumes the loop.
// Geometry: the real one-sheet zine fold (hotdog fold, push the ends in so the slit opens into
// fins, wrap the outer pages and turn to face), seen through a slightly tilted orthographic camera.

import * as React from "react"
import { BASE } from "@/lib/media"

const BLUE = "rgb(65, 104, 255)"
// Brand colours the hero background can switch to (swatches on the left of the hero)
const SWATCHES = [["blue", BLUE], ["pink", "#ff638e"], ["yellow", "#fff764"], ["green", "#57e27c"]] as const
const INK = "#000"

const rad = (d: number) => (d * Math.PI) / 180
const PHI0 = rad(35)
const L = 55.7
const H = 79.5 / Math.cos(PHI0)
const TH0 = Math.asin(12.5 / Math.sin(PHI0) / L)
const LOGO_X = [-111.4, -55.7, 0, 55.7, 111.4]
const GAP = 1.7
const LOGO_W = 0.1233 / L // one model unit as a fraction of the hero width (logo spans ~49% of it)
const LINE = 0.0037 // stroke width as a fraction of the hero width

// Timeline (ms): hold logo, fold, hold zine, unfold.
// Short holds so the loop never sits still for long.
const T_HOLD = 300, T_FOLD = 3300, T_ZINE = 500
const T_ALL = T_HOLD + T_FOLD + T_ZINE + T_FOLD

type V3 = [number, number, number]
type Quad = { pts: V3[]; xi: number[] }

const clamp = (t: number) => Math.min(Math.max(t, 0), 1)
const ease = (t: number) => { t = clamp(t); return t * t * t * (t * (6 * t - 15) + 10) }
const seg = (f: number, a: number, b: number) => clamp((f - a) / (b - a))

function panels(alpha: number, theta: number, bl: number, br: number, gamma: number): Quad[] {
    const out: Quad[] = []
    const c = Math.cos(theta), sn = Math.sin(theta)
    const cg = Math.cos(gamma), sg = Math.sin(gamma)
    const ca = Math.cos(alpha), sa = Math.sin(alpha), oz = GAP * 0.5 * Math.sin(alpha / 2)
    for (const r of [0, 1]) {
        const s = r === 0 ? 1 : -1
        const [y0, y1] = r === 0 ? [-H, 0] : [0, H]
        const A = [-L * c, 0], B = [L * c, 0], C = [0, s * L * sn]
        const gl = GAP * Math.sin(bl) * (1 - r * 0.5), gr = GAP * Math.sin(br) * (1 - r * 0.5)
        const Ah = [A[0] - gl, 0], Bh = [B[0] + gr, 0]
        const AL = [Ah[0] - L * Math.cos(bl), s * L * Math.sin(bl)]
        const BR = [Bh[0] + L * Math.cos(br), s * L * Math.sin(br)]
        const strips: [number[], number[], number, number][] = [[AL, Ah, 0, 1], [A, C, 1, 2], [C, B, 2, 3], [Bh, BR, 3, 4]]
        for (const [P, Q, i, j] of strips) {
            let pts: V3[] = [[P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]]]
            if (r === 1) pts = pts.map(([x, y, z]) => [x, y * ca - z * sa, y * sa + z * ca + 2 * oz])
            pts = pts.map(([x, y, z]) => [x * cg + z * sg, y, -x * sg + z * cg])
            out.push({ pts, xi: [i, j, j, i] })
        }
    }
    return out
}

function project([x, y, z]: V3, yaw: number, pitch: number): V3 {
    const x1 = x * Math.cos(yaw) - z * Math.sin(yaw)
    const z1 = x * Math.sin(yaw) + z * Math.cos(yaw)
    return [x1, y * Math.cos(pitch) - z1 * Math.sin(pitch), z1 * Math.cos(pitch) + y * Math.sin(pitch)]
}

// Per-corner x correction so the rest pose lands exactly on the drawn logo.
const HERO = panels(0, TH0, 0, 0, 0)
const CORR = HERO.map(q => q.pts.map((p, m) => LOGO_X[q.xi[m]] - project(p, 0, PHI0)[0]))
const area = (s: number[][]) => (s[1][0] - s[0][0]) * (s[3][1] - s[0][1]) - (s[1][1] - s[0][1]) * (s[3][0] - s[0][0])
const heroScreen = (k: number) => HERO[k].pts.map((p, m) => { const q = project(p, 0, PHI0); return [q[0] + CORR[k][m], q[1]] })
const GLYPH_SIGN: Record<number, number> = { 0: Math.sign(area(heroScreen(0))), 7: Math.sign(area(heroScreen(7))) }

/** f: 0 = logo, 1 = closed zine. `closing` staggers the two outer pages the other way when unfolding. */
function pose(f: number, closing: boolean) {
    const a = ease(seg(f, 0, 0.4))
    const b = ease(seg(f, 0.25, 0.68))
    const [lead, lag] = closing ? [0.55, 0.65] : [0.62, 0.55]
    const bl = ease(seg(f, lead, lead + 0.38)) * Math.PI / 2
    const br = ease(seg(f, lag, lag + 0.35)) * Math.PI / 2
    const g = ease(seg(f, 0.58, 1))
    const v = Math.sin(Math.PI * ease(f))
    const late = ease(seg(f, 0.7, 1))
    return {
        quads: panels(Math.PI * a, TH0 + (Math.PI / 2 - TH0) * b, bl, br, -(Math.PI / 2) * g),
        w: 1 - a,
        yaw: rad(28) * v + rad(12) * late,
        pitch: PHI0 - rad(8) * late,
        zoom: 1 + 0.45 * ease(seg(f, 0.55, 1)),
        tx: (L / 2) * g,
        ty: (H / 2) * a,
    }
}

/** CSS-style cubic-bezier(x1, y1, x2, y2) timing function. */
function bezier(x1: number, y1: number, x2: number, y2: number) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by
    const sx = (t: number) => ((ax * t + bx) * t + cx) * t
    const sy = (t: number) => ((ay * t + by) * t + cy) * t
    return (x: number) => {
        if (x <= 0) return 0
        if (x >= 1) return 1
        let lo = 0, hi = 1, t = x
        for (let i = 0; i < 24; i++) { if (sx(t) < x) lo = t; else hi = t; t = (lo + hi) / 2 }
        return sy(t)
    }
}
// Standard ease-in-out over the whole fold (and unfold).
const EASE = bezier(0.42, 0, 0.58, 1)
/** Inverse of EASE: the time fraction at which the fold reaches f (EASE is monotonic). */
function easeInv(f: number) {
    let lo = 0, hi = 1
    for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (EASE(m) < f) lo = m; else hi = m }
    return (lo + hi) / 2
}

/** Where the autoplay timeline is at time t (ms). */
function atTime(t: number): { f: number; closing: boolean } {
    t = ((t % T_ALL) + T_ALL) % T_ALL
    if (t < T_HOLD) return { f: 0, closing: true }
    t -= T_HOLD
    if (t < T_FOLD) return { f: EASE(t / T_FOLD), closing: true }
    t -= T_FOLD
    if (t < T_ZINE) return { f: 1, closing: true }
    t -= T_ZINE
    return { f: 1 - EASE(t / T_FOLD), closing: false }
}

/** `controls`: show the scrub slider (hero). `fill`: fill the parent box instead of being the page hero (home card). */
export default function PcFoldHero({ controls = true, fill = false }: { controls?: boolean; fill?: boolean }) {
    const boxRef = React.useRef<HTMLDivElement>(null)
    const canvasRef = React.useRef<HTMLCanvasElement>(null)
    const [value, setValue] = React.useState(0)
    const ctl = React.useRef({ f: 0, closing: true, user: false, resumeAt: 0, t0: 0, bg: BLUE as string, draw: (_f: number, _c: boolean) => {} })
    const [bg, setBg] = React.useState<string>(BLUE)

    React.useEffect(() => {
        const box = boxRef.current, canvas = canvasRef.current
        if (!box || !canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        const glyphs: Record<number, HTMLImageElement> = {}
        const load = (k: number, src: string) => {
            const im = new Image()
            im.onload = () => c.draw(c.f, c.closing)
            im.src = src
            glyphs[k] = im
        }
        const c = ctl.current
        let W = 0, Hc = 0, dpr = 1

        c.draw = (f: number, closing: boolean) => {
            if (!W) return
            const P = pose(f, closing)
            const u = W * LOGO_W * dpr
            const cx = (W * dpr) / 2, cy = (Hc * dpr) / 2
            const polys = P.quads.map((q, k) => {
                let depth = 0
                const s = q.pts.map(([x, y, z], m) => {
                    const p = project([x + P.tx, y + P.ty, z], P.yaw, P.pitch)
                    depth += p[2]
                    return [cx + (p[0] + P.w * CORR[k][m]) * P.zoom * u, cy + p[1] * P.zoom * u]
                })
                return { k, s, depth: depth / 4 }
            }).sort((a, b) => b.depth - a.depth)

            ctx.setTransform(1, 0, 0, 1, 0, 0)
            ctx.fillStyle = c.bg
            ctx.fillRect(0, 0, canvas.width, canvas.height)
            ctx.lineJoin = "round"
            ctx.lineWidth = Math.max(1, LINE * W * dpr)
            ctx.strokeStyle = INK
            for (const { k, s } of polys) {
                ctx.beginPath()
                s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
                ctx.closePath()
                ctx.fillStyle = "#fff"
                ctx.fill()
                const g = glyphs[k]
                const a = area(s)
                if (g && g.complete && g.naturalWidth && a * GLYPH_SIGN[k] > 0 && Math.abs(a) > 40 * dpr * dpr) {
                    // map the glyph image onto the panel (it covers the whole panel cell)
                    const gw = g.naturalWidth, gh = g.naturalHeight
                    ctx.save()
                    ctx.clip()
                    ctx.setTransform((s[1][0] - s[0][0]) / gw, (s[1][1] - s[0][1]) / gw, (s[3][0] - s[0][0]) / gh, (s[3][1] - s[0][1]) / gh, s[0][0], s[0][1])
                    ctx.drawImage(g, 0, 0)
                    ctx.restore()
                }
                ctx.stroke()
            }
        }

        load(0, BASE + "/media/pc-fold-p.png")
        load(7, BASE + "/media/pc-fold-c.png")

        const resize = () => {
            const r = box.getBoundingClientRect()
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            W = r.width; Hc = r.height
            canvas.width = Math.round(W * dpr); canvas.height = Math.round(Hc * dpr)
            c.draw(c.f, c.closing)
        }
        const ro = new ResizeObserver(resize)
        ro.observe(box)
        resize()

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        let raf = 0, visible = true, last = -1
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
        io.observe(box)
        c.t0 = 0
        const tick = (now: number) => {
            raf = requestAnimationFrame(tick)
            if (reduce || !visible) return
            // first frame on screen: skip almost all of the opening logo hold so it moves right away
            if (!c.t0) c.t0 = now - Math.max(0, T_HOLD - 150)
            if (c.user) {
                if (!c.resumeAt || now < c.resumeAt) return
                // pick the loop back up from where the slider was left, folding onward
                c.user = false
                c.t0 = now - (T_HOLD + easeInv(c.f) * T_FOLD)
            }
            const s = atTime(now - c.t0)
            c.f = s.f; c.closing = s.closing
            c.draw(s.f, s.closing)
            const sv = Math.round(s.f * 1000)
            if (controls && sv !== last) { last = sv; setValue(sv) } // the slider is the only reader; skip a React render per frame on the home tile
        }
        raf = requestAnimationFrame(tick)
        return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
    }, [controls])

    const onInput = (e: React.FormEvent<HTMLInputElement>) => {
        const c = ctl.current
        const f = Number((e.target as HTMLInputElement).value) / 1000
        c.closing = f >= c.f
        c.f = f
        c.user = true
        c.resumeAt = 0
        setValue(Math.round(f * 1000))
        c.draw(f, c.closing)
    }
    const onRelease = () => { ctl.current.resumeAt = performance.now() + 2500 }

    return (
        <div ref={boxRef} className={fill ? undefined : "hero pc-fold"} style={fill ? { position: "absolute", inset: 0, background: bg } : { aspectRatio: "1.57", background: bg }}>
            <canvas ref={canvasRef} role="img" aria-label="The Print Commons logo, an unfolded zine, folding into a closed zine with the P on its cover and back" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
            {controls && <div className="pc-swatches" role="radiogroup" aria-label="Background colour">
                {SWATCHES.map(([name, col]) => (
                    <button key={name} type="button" role="radio" aria-checked={bg === col} aria-label={name}
                        className={"pc-swatch" + (bg === col ? " on" : "")} style={{ background: col }}
                        onClick={() => { ctl.current.bg = col; setBg(col); ctl.current.draw(ctl.current.f, ctl.current.closing) }} />
                ))}
            </div>}
            {controls && <div className="pc-fold-ctl">
                <img src={BASE + "/media/pc-glyph-p.png"} alt="" aria-hidden="true" className="pc-fold-glyph" />
                <input
                    type="range" min={0} max={1000} step={1} value={value}
                    aria-label="Fold the zine: P end is the closed zine, C end is the open sheet"
                    onInput={onInput} onChange={() => {}}
                    onPointerUp={onRelease} onKeyUp={onRelease} onTouchEnd={onRelease}
                />
                <img src={BASE + "/media/pc-glyph-c.png"} alt="" aria-hidden="true" className="pc-fold-glyph" />
            </div>}
        </div>
    )
}
