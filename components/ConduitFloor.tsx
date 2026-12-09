"use client"

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { BASE } from "@/lib/media"
import { CATS, PIECES, type Cat, type Piece } from "@/lib/conduit"
import s from "./ConduitFloor.module.css"

// Conduit "floor": every piece keeps its real outline and lies at a small fixed angle, as if printed work
// were spread out on the floor. Variations of one work (same group) sit together in their own small pile.
// Picking a folder gathers those pieces into a tighter pile in the middle; the rest fade away.
// Click a piece to open it large (arrow keys / prev-next step through what is on the floor).

const NOUN: Record<Cat, string> = { flyer: "flyers", poster: "posters", sketch: "sketches", sticker: "stickers", "type-fun": "type-fun" }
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

// Groups that lead the pile on phones, strongest first; everything else follows in list order.
const FEATURED = ["la haine", "optikal", "cigarettes", "redtype", "demolition", "homer", "february", "chungking express", "i won't heal unless i cry", "loveletgo"]
const lead = (g: string) => { const i = FEATURED.indexOf(g); return i < 0 ? FEATURED.length : i }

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
    const minS = phone ? 80 : 95 // below this the work stops being readable; the page scrolls instead
    const maxS = phone ? Math.min(W * 0.42, 190) : 250

    // groups stay together, in order of first appearance
    const groups: Piece[][] = []
    const at = new Map<string, number>()
    for (const p of list) {
        if (!at.has(p.group)) { at.set(p.group, groups.length); groups.push([]) }
        groups[at.get(p.group)!].push(p)
    }
    // phones show the pile a few pieces at a time from the top, so the strongest work goes first
    if (phone) groups.sort((a, b) => lead(a[0].group) - lead(b[0].group))
    const order = groups.flat()

    const BW = W - pad * 2, BH = Math.max(V - pad * 2, 200)
    let S = Math.min(maxS, Math.max(minS, Math.sqrt((BW * BH * 0.95) / order.length)))
    for (let tries = 0; ; tries++) {
        const res = pile(order, W, BH, S, pad, tight, false)
        if (res.fits) return res
        // too many pieces to stay readable on one screen (phones): let the pile grow downwards instead
        if (S <= minS || tries > 14) return pile(order, W, BH, phone ? W * 0.27 : S, pad, tight, true)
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
    let top0 = 0 // top edge of the first piece
    const OV = 0.1 // how far a new piece tucks under/over the one it touches
    const T = [-1, -0.5, 0, 0.5, 1]
    order.forEach((p, k) => {
        const { w, h, a } = dims[k]
        const [hw, hh] = ext(w, h, a)
        let best: { x: number; y: number; s: number } | null = null
        if (!placed.length) best = { x: W / 2, y: 0, s: 0 }
        if (!placed.length) top0 = -hh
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
                    // a growing pile (phones) fills from the top down, so the first pieces are the first seen
                    if (grow && y - hh < top0) continue
                    let sc = grow ? Math.hypot(((x - W / 2) / ax) * 0.2, (y + hh - top0) / ay) : Math.hypot((x - W / 2) / ax, y / ay)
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

export default function ConduitFloor() {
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
            // measure the floor's untransformed top: while a piece is open the pile is slid/scaled with a
            // transform, and measuring that would feed back into the layout and make the pile jump around
            const ty = new DOMMatrixReadOnly(getComputedStyle(el).transform === "none" ? undefined : getComputedStyle(el).transform).m42
            setV(window.innerHeight - (el.getBoundingClientRect().top - ty + window.scrollY) - room)
        }
        const ro = new ResizeObserver(measure)
        ro.observe(el)
        window.addEventListener("resize", measure)
        measure()
        return () => { ro.disconnect(); window.removeEventListener("resize", measure) }
    }, [])

    const shown = useMemo(() => PIECES.filter((p) => cat === "all" || p.cat === cat), [cat])
    useEffect(() => setMoved({}), [cat, W]) // a new layout (folder or width change) starts tidy again
    useEffect(() => setOpen(null), [cat]) // a new folder starts with nothing open
    // Changing folder while a piece is open: the pile's slide-aside is dropped in the same frame, without
    // animating, so it doesn't fight the pieces moving to their new places.
    useLayoutEffect(() => {
        const el = floor.current
        if (!el) return
        el.style.transition = "none"
        const id = requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = "" }))
        return () => cancelAnimationFrame(id)
    }, [cat])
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
        // wide screens: a tap on empty floor or page (not on a piece, the panel, the bar or the nav) closes the open piece
        const away = (e: MouseEvent) => { if (!(e.target as Element | null)?.closest?.('button,a,[role="dialog"],nav')) setOpen(null) }
        if (wide) document.addEventListener("click", away)
        if (!wide) document.body.style.overflow = "hidden"
        return () => { window.removeEventListener("keydown", key); document.removeEventListener("click", away); document.body.style.overflow = "" }
    }, [open, step, wide])

    const cur = open !== null ? shown[open] : null
    // on wide screens the open piece sits in a panel on the right. The pile keeps its arrangement and slides
    // left (shrinking only if it has to) so nothing sits under the panel.
    const panelW = Math.round(Math.min(vw * 0.36, 620))
    let shift: string | undefined
    if (cur && wide && W) {
        let x0 = Infinity, x1 = -Infinity
        for (const p of shown) {
            const sp = spots.get(p.id); if (!sp) continue
            const m = moved[p.id]?.x ?? 0
            x0 = Math.min(x0, sp.x - sp.w / 2 + m - 8); x1 = Math.max(x1, sp.x + sp.w / 2 + m + 8)
        }
        const side = (vw - W) / 2 // the floor's side margin
        const room = vw - side - panelW - 32 - side // floor-space x where the panel starts
        if (x1 > room) {
            const k = Math.min(1, room / (x1 - Math.max(0, x0)))
            let tx = room - k * x1
            if (tx + k * x0 < 0) tx = -k * x0
            shift = `translate(${Math.round(tx)}px, ${Math.round((H * (1 - k)) / 2)}px) scale(${k.toFixed(3)})` // shrunk piles stay vertically centred
        }
    }

    return (
        <>
            {/* bottom bar: the description in one capsule, then one capsule per folder */}
            <div ref={bar} className={s.bar}>
                <span className={s.desc}>a channel, a means of transmission, a medium of play and energy, <span className={s.lead}>a collection of smaller projects and one-offs</span><span className={s.hint}>, drag them around</span></span>
                <div className={s.chips} role="group" aria-label="Filter by folder">
                    {(["all", ...CATS] as const).map((c) => (
                        <button key={c} className={s.chip} aria-pressed={cat === c} onClick={() => { setOpen(null); setCat(c) }}>
                            {c === "all" ? "all" : NOUN[c]}
                        </button>
                    ))}
                </div>
                {/* puts dragged pieces back; a plain text button so it doesn't read as another filter.
                    Only where dragging exists (mouse/pen), and dimmed until something has moved. */}
                <button className={s.reset} disabled={!Object.keys(moved).length} onClick={() => setMoved({})}>
                    <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M2 1.5v3.5h3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                    reset pile
                </button>
            </div>
            <div ref={floor} className={s.floor + (W ? " " + s.ready : "")} style={{ height: H, marginBottom: barH, transform: shift }}>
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
                            className={s.piece + (p.cut ? " " + s.cut + (p.plain ? " " + s.plain : "") : " " + s.paper) + (on ? "" : " " + s.out) + (dragging === p.id ? " " + s.held : "")}
                            style={{ width: at.w, transform: `translate(${at.x - at.w / 2 + (on && moved[p.id] ? moved[p.id].x : 0)}px, ${at.y - at.h / 2 + (on && moved[p.id] ? moved[p.id].y : 0)}px) rotate(${at.a}deg)` + (on ? "" : " scale(.9)"), zIndex: top[p.id] || at.z || n + 1, ["--fd" as string]: `${Math.min(n, 24) * 18}ms` }}
                            onPointerDown={(e) => down(e, p.id)}
                            onPointerMove={(e) => { move(e); if (p.cut && e.pointerType !== "touch") foilAt(e) }}
                            onPointerUp={up}
                            onPointerLeave={p.cut ? foilOff : undefined}
                            onPointerCancel={up}
                            onClick={() => {
                                if (justDragged.current) { justDragged.current = false; return }
                                raise(p.id); setOpen(i)
                            }}
                            tabIndex={on ? 0 : -1}
                            aria-hidden={!on || undefined}
                            aria-label={`${p.title}, ${p.cat}`}
                        >
                            <span className={s.tilt}><img src={src(p, "s")} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" draggable={false} />
                            {p.cut && <><span className={s.foil} style={{ ["--m" as string]: `url(${src(p, "s")})` }} aria-hidden="true" /><span className={s.glare} style={{ ["--m" as string]: `url(${src(p, "s")})` }} aria-hidden="true" /></>}</span>
                            <span className={s.tag}>{p.title}</span>
                        </button>
                    )
                })}
            </div>

            {cur && (
                <div
                    className={wide ? s.panel : s.box}
                    style={wide ? ({ width: panelW, bottom: barH, "--bar": barH + "px" } as React.CSSProperties) : undefined}
                    role="dialog"
                    aria-modal={!wide}
                    aria-label={cur.title}
                    onClick={(e) => { if (!wide && e.target === e.currentTarget) setOpen(null) }}
                >
                    <button className={s.close} onClick={() => setOpen(null)} aria-label="close">
                        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2" /></svg>
                    </button>
                    {/* caption row is as wide as the image, so the count sits flush with its right edge */}
                    <div className={s.figure}>
                        <span className={s.bigwrap} onPointerMove={cur.cut ? foilAt : undefined} onPointerLeave={cur.cut ? foilOff : undefined}>
                            <img key={cur.id} src={src(cur, "l")} alt={cur.title} className={s.big + (cur.cut && !cur.plain ? " " + s.bigcut : "")} onClick={() => step(1)} />
                            {cur.cut && <><span className={s.foil} style={{ ["--m" as string]: `url(${src(cur, "l")})` }} aria-hidden="true" /><span className={s.glare} style={{ ["--m" as string]: `url(${src(cur, "l")})` }} aria-hidden="true" /></>}
                        </span>
                        <div className={s.boxbar}>
                            <span>{cur.title}</span>
                            <span className="muted">{cur.cat}</span>
                            <span className={s.count + " muted"}>{open! + 1} / {shown.length}</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

// Holo foil follows the pointer: sets 0-100 % position on the piece, the CSS does the rest.
function foilAt(e: React.PointerEvent) {
    const el = e.currentTarget as HTMLElement
    const r = el.getBoundingClientRect()
    el.style.setProperty("--fx", `${Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)).toFixed(0)}%`)
    el.style.setProperty("--fy", `${Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100)).toFixed(0)}%`)
    // the sticker leans toward the pointer (like tilting a real foil sticker in your hand)
    const nx = Math.min(1, Math.max(-1, ((e.clientX - r.left) / r.width - 0.5) * 2))
    const ny = Math.min(1, Math.max(-1, ((e.clientY - r.top) / r.height - 0.5) * 2))
    el.style.setProperty("--ry", `${(nx * 14).toFixed(1)}deg`)
    el.style.setProperty("--rx", `${(-ny * 14).toFixed(1)}deg`)
}
function foilOff(e: React.PointerEvent) {
    const el = e.currentTarget as HTMLElement
    el.style.removeProperty("--rx"); el.style.removeProperty("--ry")
}

// Pieces that are filtered out fade away where they last lay instead of jumping to 0,0.
const lastSpots = new Map<string, Spot>()
function lastSpot(id: string, sp: Spot | undefined) {
    if (sp) lastSpots.set(id, sp)
    return lastSpots.get(id)
}
