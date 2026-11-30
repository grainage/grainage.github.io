import * as React from "react"
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Conduit floor, ported from grainage.github.io (components/ConduitFloor.tsx).
// Images are served from grainage.github.io/conduit so they cost no Framer bandwidth.
const BASE = "https://grainage.github.io"
type Piece = { id: string; title: string; cat: Cat; group: string; w: number; h: number; cut?: boolean }
type Cat = "flyer" | "poster" | "sketch" | "sticker" | "type-fun"
const CATS: Cat[] = ["flyer", "poster", "sketch", "sticker", "type-fun"]

const PIECES: Piece[] = [
    { id: "optikal-asylum-ticket", title: "optikal asylum ticket", cat: "flyer", group: "optikal", w: 640, h: 350 },
    { id: "optikal-asylum-instagram-story", title: "optikal asylum instagram story", cat: "flyer", group: "optikal", w: 360, h: 640 },
    { id: "optikal-asylum-instagram-post", title: "optikal asylum instagram post", cat: "flyer", group: "optikal", w: 640, h: 640 },
    { id: "alwayshere", title: "alwayshere", cat: "poster", group: "alwayshere", w: 480, h: 640 },
    { id: "haku", title: "haku", cat: "poster", group: "haku", w: 480, h: 640 },
    { id: "loveletgo-type", title: "loveletgo type", cat: "poster", group: "loveletgo", w: 640, h: 320 },
    { id: "to-love-is-to-let-go-1", title: "to love is to let go", cat: "poster", group: "loveletgo", w: 452, h: 640 },
    { id: "to-love-is-to-let-go-2", title: "to love is to let go", cat: "poster", group: "loveletgo", w: 452, h: 640 },
    { id: "to-love-is-to-let-go-3", title: "to love is to let go", cat: "poster", group: "loveletgo", w: 452, h: 640 },
    { id: "to-love-is-to-let-go-4", title: "to love is to let go", cat: "poster", group: "loveletgo", w: 452, h: 640 },
    { id: "dirtgrimescumfuck", title: "dirtgrimescumfuck", cat: "poster", group: "redtype", w: 452, h: 640 },
    { id: "burning-desire", title: "burning desire", cat: "poster", group: "redtype", w: 452, h: 640 },
    { id: "chungking-express", title: "chungking express", cat: "poster", group: "chungking express", w: 452, h: 640 },
    { id: "february", title: "february", cat: "poster", group: "february", w: 452, h: 640 },
    { id: "jambo-smells-bullshit", title: "jambo smells bullshit", cat: "poster", group: "jambo smells bullshit", w: 452, h: 640 },
    { id: "patchwork", title: "patchwork", cat: "poster", group: "patchwork", w: 512, h: 640 },
    { id: "worth-it", title: "worth it", cat: "sketch", group: "worth it", w: 480, h: 640 },
    { id: "boytoy", title: "boytoy", cat: "sketch", group: "boytoy", w: 576, h: 640 },
    { id: "smartfella", title: "smartfella", cat: "sketch", group: "fella", w: 576, h: 640 },
    { id: "fartsmella", title: "fartsmella", cat: "sketch", group: "fella", w: 576, h: 640 },
    { id: "smartfartfella", title: "smartfartfella", cat: "sketch", group: "fella", w: 576, h: 640 },
    { id: "beakid", title: "beakid", cat: "sketch", group: "beakid", w: 480, h: 640 },
    { id: "beakid-2", title: "beakid", cat: "sketch", group: "beakid", w: 480, h: 640 },
    { id: "humankid", title: "humankid", cat: "sticker", group: "humankid", w: 634, h: 486, cut: true },
    { id: "cigarettes", title: "cigarettes", cat: "sticker", group: "cigarettes", w: 640, h: 429, cut: true },
    { id: "i-won-t-heal-unless-i-cry", title: "i won't heal unless i cry", cat: "sticker", group: "i won't heal unless i cry", w: 640, h: 345, cut: true },
    { id: "licensegrainage-01", title: "licensegrainage", cat: "sticker", group: "licensegrainage", w: 640, h: 228, cut: true },
    { id: "licensegrainage-02", title: "licensegrainage", cat: "sticker", group: "licensegrainage", w: 640, h: 234, cut: true },
    { id: "licensegrainage-03", title: "licensegrainage", cat: "sticker", group: "licensegrainage", w: 640, h: 360, cut: true },
    { id: "slap-sticker", title: "slap sticker", cat: "sticker", group: "slap sticker", w: 640, h: 154, cut: true },
    { id: "slap-sticker-2", title: "slap sticker", cat: "sticker", group: "slap sticker", w: 640, h: 164, cut: true },
    { id: "slap-sticker-3", title: "slap sticker", cat: "sticker", group: "slap sticker", w: 640, h: 164, cut: true },
    { id: "go-slower-stay-longer-01", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "go-slower-stay-longer-02", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "go-slower-stay-longer-03", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "go-slower-stay-longer-04", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "go-slower-stay-longer-05", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "type-experiment-01", title: "type experiment", cat: "type-fun", group: "type experiment", w: 360, h: 640 },
    { id: "type-experiment-02", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-03", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-04", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-05", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-06", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-07", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-08", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-sketch-01", title: "type sketch", cat: "type-fun", group: "type sketch", w: 640, h: 640 },
    { id: "type-sketch-02", title: "type sketch", cat: "type-fun", group: "type sketch", w: 640, h: 640 },
    { id: "say-im-still-there", title: "say i'm still there", cat: "type-fun", group: "say i'm still there", w: 640, h: 640 },
    { id: "newgraintag", title: "newgraintag", cat: "type-fun", group: "newgraintag", w: 552, h: 640, cut: true },
    { id: "elias-hanzer-handstyle", title: "elias hanzer, handstyle", cat: "type-fun", group: "elias hanzer, handstyle", w: 640, h: 640 },
]



// Conduit "floor": every piece keeps its real outline and lies at a small fixed angle, as if printed work
// were spread out on the floor. Variations of one work (same group) sit together in their own small pile.
// Picking a folder gathers those pieces into a tighter pile in the middle; the rest fade away.
// Click a piece to open it large (arrow keys / prev-next step through what is on the floor).

const NOUN: Record<Cat, string> = { flyer: "flyers", poster: "posters", sketch: "sketches", sticker: "stickers", "type-fun": "type experiments" }
const src = (p: Piece, size: "s" | "l") => `${BASE}/conduit/${p.id}-${size}.webp`

// Seeded randomness so the floor looks the same on every visit.
function rand(seed: string) {
    let h = 2166136261
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
    return () => {
        h = Math.imul(h ^ (h >>> 15), 2246822507)
        h = Math.imul(h ^ (h >>> 13), 3266489909)
        return ((h ^= h >>> 16) >>> 0) / 4294967296
    }
}

type Spot = { x: number; y: number; w: number; h: number; a: number; z: number }

// How much of any piece may be hidden under the pieces laid on top of it.
const MAX_COVER = 0.22
const GRID = 6 // sample points per side used to measure coverage

// Lay the visible pieces out as one continuous pile that fits in the box W x V (V = what is left of
// the screen above the filter bar). Pieces are dropped one by one, each touching (and slightly
// overlapping) one already on the floor, as close to the middle as it can go without hiding more
// than MAX_COVER of anything underneath. Variations of one work are dropped in a row and pulled next
// to each other, so they sit side by side inside the pile. If the pile does not fit, every piece is
// shrunk a little and the pile is laid again.
function layout(list: Piece[], W: number, V: number, tight: boolean): { spots: Map<string, Spot>; H: number } {
    const phone = W < 600
    const pad = phone ? 8 : 16
    const minS = phone ? 105 : 95 // below this the work stops being readable; the page scrolls instead
    const maxS = phone ? Math.min(W * 0.42, 190) : 250

    // groups stay together, in order of first appearance
    const groups: Piece[][] = []
    const at = new Map<string, number>()
    for (const p of list) {
        if (!at.has(p.group)) { at.set(p.group, groups.length); groups.push([]) }
        groups[at.get(p.group)!].push(p)
    }
    const order = groups.flat()

    const BW = W - pad * 2, BH = Math.max(V - pad * 2, 200)
    let S = Math.min(maxS, Math.max(minS, Math.sqrt((BW * BH * 0.95) / order.length)))
    for (let tries = 0; ; tries++) {
        const res = pile(order, W, BH, S, pad, tight, false)
        if (res.fits) return res
        // too many pieces to stay readable on one screen (phones): let the pile grow downwards instead
        if (S <= minS || tries > 14) return pile(order, W, BH, phone ? W * 0.36 : S, pad, tight, true)
        S = Math.max(minS, S * 0.95)
    }
}

function pile(order: Piece[], W: number, BH: number, S: number, pad: number, tight: boolean, grow: boolean) {
    const r = rand("pile" + (tight ? "t" : "") + order.length)
    const dims = order.map((p) => {
        const ar = p.w / p.h
        let w = S * Math.sqrt(ar), h = S / Math.sqrt(ar)
        const big = Math.max(w, h) / (S * 1.3)
        if (big > 1) { w /= big; h /= big }
        if (p.cut) { w *= 0.92; h *= 0.92 }
        return { w, h, a: (r() - 0.5) * (tight ? 12 : 10) }
    })

    // distances are measured in an ellipse the shape of the box, so the pile grows into that shape
    const ax = (W - pad * 2) / 2
    const ay = grow ? Math.max(BH, (order.length * S * S * 0.5) / (W - pad * 2)) / 2 : BH / 2
    const ext = (w: number, h: number, a: number) => {
        const t = (Math.abs(a) * Math.PI) / 180
        return [(w * Math.cos(t) + h * Math.sin(t)) / 2, (w * Math.sin(t) + h * Math.cos(t)) / 2]
    }

    type Placed = { p: Piece; x: number; y: number; w: number; h: number; a: number; hit: Uint8Array }
    const placed: Placed[] = []

    // would a piece at (x, y) push anything underneath past the coverage limit?
    const coverOk = (x: number, y: number, w: number, h: number, lim: number) => {
        const L = x - w / 2, R = x + w / 2, T = y - h / 2, B = y + h / 2
        for (const q of placed) {
            if (q.x + q.w / 2 <= L || q.x - q.w / 2 >= R || q.y + q.h / 2 <= T || q.y - q.h / 2 >= B) continue
            let n = 0
            for (let i = 0; i < GRID; i++) for (let j = 0; j < GRID; j++) {
                const px = q.x - q.w / 2 + ((i + 0.5) / GRID) * q.w
                const py = q.y - q.h / 2 + ((j + 0.5) / GRID) * q.h
                if (q.hit[i * GRID + j] || (px > L && px < R && py > T && py < B)) n++
            }
            if (n / (GRID * GRID) > lim) return false
        }
        return true
    }
    const stamp = (x: number, y: number, w: number, h: number) => {
        const L = x - w / 2, R = x + w / 2, T = y - h / 2, B = y + h / 2
        for (const q of placed) for (let i = 0; i < GRID; i++) for (let j = 0; j < GRID; j++) {
            const px = q.x - q.w / 2 + ((i + 0.5) / GRID) * q.w
            const py = q.y - q.h / 2 + ((j + 0.5) / GRID) * q.h
            if (px > L && px < R && py > T && py < B) q.hit[i * GRID + j] = 1
        }
    }

    let fits = true
    const OV = 0.1 // how far a new piece tucks under/over the one it touches
    const T = [-1, -0.5, 0, 0.5, 1]
    order.forEach((p, k) => {
        const { w, h, a } = dims[k]
        const [hw, hh] = ext(w, h, a)
        let best: { x: number; y: number; s: number } | null = null
        if (!placed.length) best = { x: W / 2, y: 0, s: 0 }
        const mate = [...placed].reverse().find((q) => q.p.group === p.group)
        for (const lim of [MAX_COVER, MAX_COVER + 0.06]) {
            if (best) break
            for (const q of placed) {
                const ox = (q.w + w) / 2 - OV * Math.min(q.w, w)
                const oy = (q.h + h) / 2 - OV * Math.min(q.h, h)
                const cands: [number, number][] = []
                for (const t of T) {
                    const sy = ((t * (q.h + h)) / 2) * 0.6, sx = ((t * (q.w + w)) / 2) * 0.6
                    cands.push([q.x - ox, q.y + sy], [q.x + ox, q.y + sy], [q.x + sx, q.y - oy], [q.x + sx, q.y + oy])
                }
                for (const [x, y] of cands) {
                    if (x - hw < pad || x + hw > W - pad || (!grow && Math.abs(y) + hh > ay)) continue
                    let sc = Math.hypot(((x - W / 2) / ax) * (grow ? 0.2 : 1), y / ay)
                    if (mate) sc += (Math.hypot(x - mate.x, y - mate.y) / S) * 0.5
                    if (best && sc >= best.s) continue
                    if (!coverOk(x, y, w, h, lim)) continue
                    best = { x, y, s: sc }
                }
            }
        }
        if (!best) { // nowhere fits: start a fresh edge just below the pile
            fits = false
            const bottom = Math.max(...placed.map((q) => q.y + q.h / 2))
            best = { x: W / 2, y: bottom + h / 2 - OV * h, s: 0 }
        }
        stamp(best.x, best.y, w, h)
        placed.push({ p, x: best.x, y: best.y, w, h, a, hit: new Uint8Array(GRID * GRID) })
    })

    // shift so the pile starts at the top padding
    let y0 = Infinity, y1 = -Infinity
    for (const q of placed) {
        const [, hh] = ext(q.w, q.h, q.a)
        y0 = Math.min(y0, q.y - hh); y1 = Math.max(y1, q.y + hh)
    }
    const spots = new Map<string, Spot>()
    placed.forEach((q, i) => spots.set(q.p.id, { x: q.x, y: q.y - y0 + pad, w: q.w, h: q.h, a: q.a, z: i + 1 }))
    return { spots, H: y1 - y0 + pad * 2, fits }
}

function Floor({ canvas }: { canvas: boolean }) {
    const [cat, setCat] = useState<Cat | "all">("all")
    const [W, setW] = useState(0)
    const [V, setV] = useState(0) // screen height left for the pile, above the filter bar
    const [vw, setVw] = useState(0) // window width; wide screens open pieces in a side panel
    const [open, setOpen] = useState<number | null>(null)
    const [top, setTop] = useState<Record<string, number>>({})
    // pieces the visitor has dragged: offset from where the layout put them. Cleared when the folder changes.
    const [moved, setMoved] = useState<Record<string, { x: number; y: number }>>({})
    const [dragging, setDragging] = useState<string | null>(null)
    const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number; live: boolean } | null>(null)
    const justDragged = useRef(false)
    const floor = useRef<HTMLDivElement>(null)
    const bar = useRef<HTMLDivElement>(null)
    const [barH, setBarH] = useState(84) // room kept clear for the bottom bar

    useLayoutEffect(() => {
        const el = floor.current
        if (!el) return
        const measure = () => {
            setW(el.clientWidth)
            setVw(window.innerWidth)
            const room = (bar.current?.offsetHeight || 44) + 40
            setBarH(room)
            setV(window.innerHeight - (el.getBoundingClientRect().top + window.scrollY) - room)
        }
        const ro = new ResizeObserver(measure)
        ro.observe(el)
        window.addEventListener("resize", measure)
        measure()
        return () => { ro.disconnect(); window.removeEventListener("resize", measure) }
    }, [])

    const shown = useMemo(() => PIECES.filter((p) => cat === "all" || p.cat === cat), [cat])
    useEffect(() => setMoved({}), [cat, W]) // a new layout (folder or width change) starts tidy again
    const { spots, H } = useMemo(() => (W ? layout(shown, W, V, cat !== "all") : { spots: new Map<string, Spot>(), H: 600 }), [shown, W, V, cat])

    const wide = vw >= 900
    const raise = (id: string) => setTop((t) => ({ ...t, [id]: Math.max(100, ...Object.values(t)) + 1 }))

    // Drag to move (mouse and pen only, so phones keep normal scrolling). A press that moves less than
    // 5px is still a click and opens the piece.
    const down = (e: React.PointerEvent, id: string) => {
        if (e.pointerType === "touch" || e.button !== 0) return
        const m = moved[id] || { x: 0, y: 0 }
        drag.current = { id, sx: e.clientX, sy: e.clientY, ox: m.x, oy: m.y, live: false }
        e.currentTarget.setPointerCapture(e.pointerId)
    }
    const move = (e: React.PointerEvent) => {
        const d = drag.current
        if (!d) return
        const dx = e.clientX - d.sx, dy = e.clientY - d.sy
        if (!d.live) {
            if (Math.hypot(dx, dy) < 5) return
            d.live = true
            setDragging(d.id)
            raise(d.id)
        }
        const sp = spots.get(d.id)
        if (!sp) return
        // keep the piece's centre on the floor
        const x = Math.min(Math.max(sp.x + d.ox + dx, 0), W) - sp.x
        const y = Math.min(Math.max(sp.y + d.oy + dy, 0), H) - sp.y
        setMoved((m) => ({ ...m, [d.id]: { x, y } }))
    }
    const up = () => {
        if (drag.current?.live) justDragged.current = true
        drag.current = null
        setDragging(null)
    }
    const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length])

    useEffect(() => {
        if (open === null) return
        const key = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(null)
            if (e.key === "ArrowRight") step(1)
            if (e.key === "ArrowLeft") step(-1)
        }
        window.addEventListener("keydown", key)
        if (!wide) document.body.style.overflow = "hidden"
        return () => { window.removeEventListener("keydown", key); document.body.style.overflow = "" }
    }, [open, step, wide])

    const cur = open !== null ? shown[open] : null
    // on wide screens the open piece sits in a panel on the right and the pile re-lays itself in the space left
    const panelW = Math.round(Math.min(vw * 0.36, 620))

    return (
        <>
            {/* bottom bar: the description in one capsule, then one capsule per folder */}
            <div ref={bar} className={"cdf-bar"}>
                <span className={"cdf-desc"}>a channel, a means of transmission, a medium of play and energy, a collection of smaller projects and one-offs<span className={"cdf-hint"}>, drag them around</span></span>
                <div className={"cdf-chips"} role="group" aria-label="Filter by folder">
                    {(["all", ...CATS] as const).map((c) => (
                        <button key={c} className={"cdf-chip"} aria-pressed={cat === c} onClick={() => setCat(c)}>
                            {c === "all" ? "all" : NOUN[c]}
                        </button>
                    ))}
                </div>
            </div>
            <div ref={floor} className={"cdf-floor" + (W ? " " + "cdf-ready" : "")} style={{ height: H, marginBottom: barH, marginRight: cur && wide ? `calc(var(--side) + ${panelW + 24}px)` : undefined }}>
                {PIECES.map((p, n) => {
                    const sp = spots.get(p.id)
                    const on = !!sp
                    const last = lastSpot(p.id, sp)
                    const at = sp || last
                    if (!at) return null
                    const i = on ? shown.indexOf(p) : -1
                    return (
                        <button
                            key={p.id}
                            className={"cdf-piece" + (p.cut ? " " + "cdf-cut" : " " + "cdf-paper") + (on ? "" : " " + "cdf-out") + (dragging === p.id ? " " + "cdf-held" : "")}
                            style={{ width: at.w, transform: `translate(${at.x - at.w / 2 + (on && moved[p.id] ? moved[p.id].x : 0)}px, ${at.y - at.h / 2 + (on && moved[p.id] ? moved[p.id].y : 0)}px) rotate(${at.a}deg)` + (on ? "" : " scale(.9)"), zIndex: top[p.id] || at.z || n + 1 }}
                            onPointerDown={(e) => down(e, p.id)}
                            onPointerMove={move}
                            onPointerUp={up}
                            onPointerCancel={up}
                            onClick={() => {
                                if (justDragged.current) { justDragged.current = false; return }
                                raise(p.id); setOpen(i)
                            }}
                            tabIndex={on ? 0 : -1}
                            aria-hidden={!on || undefined}
                            aria-label={`${p.title}, ${p.cat}`}
                        >
                            <img src={src(p, "s")} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" draggable={false} />
                            <span className={"cdf-tag"}>{p.title}</span>
                        </button>
                    )
                })}
            </div>

            {cur && (
                <div
                    className={wide ? "cdf-panel" : "cdf-box"}
                    style={wide ? ({ width: panelW, bottom: barH, "--bar": barH + "px" } as React.CSSProperties) : undefined}
                    role="dialog"
                    aria-modal={!wide}
                    aria-label={cur.title}
                    onClick={(e) => { if (!wide && e.target === e.currentTarget) setOpen(null) }}
                >
                    <button className={"cdf-close"} onClick={() => setOpen(null)} aria-label="close">
                        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2" /></svg>
                    </button>
                    {/* caption row is as wide as the image, so the count sits flush with its right edge */}
                    <div className={"cdf-figure"}>
                        <img key={cur.id} src={src(cur, "l")} alt={cur.title} className={"cdf-big"} onClick={() => step(1)} />
                        <div className={"cdf-boxbar"}>
                            <span>{cur.title}</span>
                            <span className="cdf-muted">{cur.cat}</span>
                            <span className={"cdf-count" + " cdf-muted"}>{open! + 1} / {shown.length}</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

// Pieces that are filtered out fade away where they last lay instead of jumping to 0,0.
const lastSpots = new Map<string, Spot>()
function lastSpot(id: string, sp: Spot | undefined) {
    if (sp) lastSpots.set(id, sp)
    return lastSpots.get(id)
}

const CSS = '.cdf-root{--side:50px;--almost-black:rgb(13,13,13);--almost-white:rgb(243,243,243);--lesser-white:rgb(163,163,163);--rudra-blue:rgb(50,69,237);position:relative;width:100%;color:var(--almost-white)}\n@media (max-width:809.98px){.cdf-root{--side:16px}}\n.cdf-root button{font-family:inherit}\n.cdf-muted{color:var(--lesser-white)}\n.cdf-canvas .cdf-bar{position:absolute}\n\n\n.cdf-floor { position: relative; margin: 0 var(--side) 80px; isolation: isolate; opacity: 0; transition: height .75s cubic-bezier(.2,.8,.2,1), opacity .3s; }\n.cdf-ready { opacity: 1; }\n.cdf-piece {\n  position: absolute; left: 0; top: 0; padding: 0; border: 0; background: none; color: inherit; cursor: zoom-in;\n  transform-origin: 50% 50%;\n  transition: transform .75s cubic-bezier(.2,.8,.2,1), opacity .45s ease;\n}\n.cdf-piece img { display: block; width: 100%; height: auto; transition: transform .2s ease; }\n.cdf-paper img { box-shadow: 0 2px 3px rgba(0,0,0,.45), 0 10px 22px rgba(0,0,0,.4); background: rgb(28,28,28); }\n.cdf-cut img { filter: drop-shadow(0 4px 6px rgba(0,0,0,.6)); }\n.cdf-piece:hover, .cdf-piece:focus-visible { z-index: 9999 !important; outline: none; }\n.cdf-piece:hover img, .cdf-piece:focus-visible img { transform: scale(1.04); }\n.cdf-out { opacity: 0; pointer-events: none; }\n@media (hover: hover) and (pointer: fine) { .cdf-piece { cursor: grab; touch-action: none; } }\n.cdf-held { cursor: grabbing; transition: opacity .45s ease; }\n.cdf-held img { transform: scale(1.06) !important; filter: drop-shadow(0 18px 24px rgba(0,0,0,.55)); }\n.cdf-held .cdf-tag { opacity: 0 !important; }\n@media (hover: none) { .cdf-hint { display: none; } }\n\n\n.cdf-tag {\n  position: absolute; left: 0; top: calc(100% + 8px); white-space: nowrap;\n  font-size: 12px; font-weight: 700; line-height: 1; color: var(--almost-white);\n  background: var(--almost-black); padding: 4px 6px; opacity: 0; transition: opacity .15s; pointer-events: none;\n}\n.cdf-piece:hover .cdf-tag, .cdf-piece:focus-visible .cdf-tag { opacity: 1; }\n@media (hover: none) { .cdf-tag { display: none; } }\n\n\n.cdf-box {\n  position: fixed; inset: 0; z-index: 50; background: rgba(13,13,13,.97);\n  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;\n  padding: 60px var(--side) 24px;\n}\n.cdf-figure { display: flex; flex-direction: column; gap: 12px; width: fit-content; max-width: 100%; min-height: 0; }\n.cdf-big { max-width: 100%; max-height: calc(100vh - 140px); max-height: calc(100svh - 140px); width: auto; height: auto; object-fit: contain; cursor: e-resize; }\n\n\n.cdf-panel {\n  position: fixed; top: 84px; right: var(--side); bottom: 84px; z-index: 30;\n  display: flex; flex-direction: column; justify-content: center; gap: 14px; padding-top: 30px;\n  animation: cdf-slidein .35s cubic-bezier(.2,.8,.2,1);\n}\n.cdf-panel .cdf-big { max-height: calc(100vh - 84px - var(--bar, 84px) - 80px); }\n.cdf-panel .cdf-close { top: 0; right: 0; }\n@keyframes cdf-slidein { from { opacity: 0; transform: translateX(24px); } }\n.cdf-boxbar { display: flex; flex-wrap: wrap; gap: 8px 24px; align-items: baseline; font-size: 14px; font-weight: 700; }\n.cdf-count { margin-left: auto; font-variant-numeric: tabular-nums; }\n.cdf-close { background: none; border: 0; padding: 0; color: var(--almost-white); font: inherit; cursor: pointer; }\n.cdf-close:hover { color: var(--rudra-blue); }\n.cdf-close { position: absolute; top: 14px; right: var(--side); display: flex; padding: 4px; margin: -4px; }\n\n@media (prefers-reduced-motion: reduce) {\n  .cdf-piece, .cdf-piece img, .cdf-floor { transition: none; }\n}\n\n\n.cdf-bar {\n  position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 40;\n  display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px;\n  width: max-content; max-width: calc(100vw - 2 * var(--side));\n}\n.cdf-chip {\n  font-size: 15px; line-height: 1; padding: 11px 16px; border-radius: 999px;\n  background: rgba(30,30,30,.85); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n}\n.cdf-desc { font-size: 12px; line-height: 1.4; color: var(--lesser-white); text-align: left; max-width: 300px; padding: 0 12px 0 0; text-shadow: 0 0 6px var(--almost-black), 0 0 12px var(--almost-black); }\n.cdf-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }\n.cdf-chip { border: 1px solid #4a4a4a; color: var(--almost-white); font-family: inherit; cursor: pointer; transition: background .15s, color .15s, border-color .15s; }\n.cdf-chip:hover { border-color: var(--almost-white); }\n.cdf-chip[aria-pressed="true"] { background: var(--almost-white); color: var(--almost-black); border-color: var(--almost-white); }\n@media (max-width: 600px) {\n  .cdf-bar { bottom: 0; gap: 6px; width: 100vw; max-width: none; padding: 28px var(--side) 12px; background: linear-gradient(to bottom, transparent, var(--almost-black) 32px); }\n  .cdf-chips { flex-wrap: nowrap; overflow-x: auto; justify-content: flex-start; max-width: 100%; scrollbar-width: none; }\n  .cdf-chips::-webkit-scrollbar { display: none; }\n  .cdf-chip { flex: none; }\n  .cdf-chip { font-size: 13px; padding: 9px 12px; }\n  .cdf-desc { font-size: 11px; max-width: none; text-align: center; padding: 0 8px; }\n}\n'

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ConduitFloor(props: { font?: React.CSSProperties }) {
    const canvas = RenderTarget.current() === RenderTarget.canvas
    return (
        <div className={"cdf-root" + (canvas ? " cdf-canvas" : "")} style={{ ...props.font }}>
            <style>{CSS}</style>
            <Floor canvas={canvas} />
        </div>
    )
}

addPropertyControls(ConduitFloor, {
    font: { type: ControlType.Font, controls: "basic", defaultFontType: "sans-serif" },
})
