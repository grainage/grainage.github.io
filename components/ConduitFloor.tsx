"use client"

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { BASE } from "@/lib/media"
import { CATS, PIECES, type Cat, type Piece } from "@/lib/conduit"
import s from "./ConduitFloor.module.css"

// Conduit "floor": every piece keeps its real outline and lies at a small fixed angle, as if printed work
// were spread out on the floor. Variations of one work (same group) sit together in their own small pile.
// Picking a folder gathers those pieces into a tighter pile in the middle; the rest fade away.
// Click a piece to open it large (arrow keys / prev-next step through what is on the floor).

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

type Spot = { x: number; y: number; w: number; h: number; a: number }

// Lay the visible pieces out: groups become small piles, piles flow in centred rows.
function layout(list: Piece[], W: number, tight: boolean): { spots: Map<string, Spot>; H: number } {
    const phone = W < 600
    const S = phone ? Math.min(W * 0.42, 190) : Math.max(170, Math.min(W / 6.2, 250))
    const spots = new Map<string, Spot>()

    // groups in order of first appearance
    const groups: Piece[][] = []
    const at = new Map<string, number>()
    for (const p of list) {
        if (!at.has(p.group)) { at.set(p.group, groups.length); groups.push([]) }
        groups[at.get(p.group)!].push(p)
    }

    type Unit = { pieces: { p: Piece; dx: number; dy: number; w: number; h: number; a: number }[]; w: number; h: number }
    const units: Unit[] = groups.map((g) => {
        const r = rand(g[0].group + (tight ? "t" : ""))
        const cols = Math.ceil(Math.sqrt(g.length))
        const step = S * (tight ? 0.46 : 0.52)
        const pieces = g.map((p, i) => {
            const ar = p.w / p.h
            let w = S * Math.sqrt(ar), h = S / Math.sqrt(ar)
            const big = Math.max(w, h) / (S * 1.3)
            if (big > 1) { w /= big; h /= big }
            if (p.cut) { w *= 0.92; h *= 0.92 }
            const c = i % cols, row = Math.floor(i / cols)
            return { p, w, h, dx: c * step + (r() - 0.5) * S * 0.2, dy: row * step * 0.9 + (r() - 0.5) * S * 0.18, a: (r() - 0.5) * (tight ? 16 : 13) }
        })
        // unit bounds, then centre the pieces on the unit's middle
        let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity
        for (const q of pieces) { x0 = Math.min(x0, q.dx - q.w / 2); x1 = Math.max(x1, q.dx + q.w / 2); y0 = Math.min(y0, q.dy - q.h / 2); y1 = Math.max(y1, q.dy + q.h / 2) }
        for (const q of pieces) { q.dx -= (x0 + x1) / 2; q.dy -= (y0 + y1) / 2 }
        return { pieces, w: x1 - x0, h: y1 - y0 }
    })

    // flow units into rows; negative gaps make neighbours overlap a little
    const pad = phone ? 10 : 24
    const gap = -S * (tight ? 0.2 : 0.08)
    const rows: { units: Unit[]; w: number; h: number }[] = []
    let cur: { units: Unit[]; w: number; h: number } = { units: [], w: 0, h: 0 }
    for (const u of units) {
        const add = (cur.units.length ? gap : 0) + u.w
        if (cur.units.length && cur.w + add > W - pad * 2) { rows.push(cur); cur = { units: [], w: 0, h: 0 } }
        cur.w += (cur.units.length ? gap : 0) + u.w
        cur.h = Math.max(cur.h, u.h)
        cur.units.push(u)
    }
    if (cur.units.length) rows.push(cur)

    const r = rand("floor" + (tight ? "t" : "") + W)
    let y = pad
    const vgap = -S * (tight ? 0.22 : 0.1)
    rows.forEach((row, ri) => {
        let x = (W - row.w) / 2
        for (const u of row.units) {
            const cx = x + u.w / 2 + (r() - 0.5) * S * 0.1
            const cy = y + row.h / 2 + (r() - 0.5) * Math.max(0, row.h - u.h + S * 0.15)
            for (const q of u.pieces) spots.set(q.p.id, { x: cx + q.dx, y: cy + q.dy, w: q.w, h: q.h, a: q.a })
            x += u.w + gap
        }
        y += row.h + (ri < rows.length - 1 ? vgap : 0)
    })
    const H = y + pad

    // keep every corner inside the floor
    for (const sp of spots.values()) {
        const t = (Math.abs(sp.a) * Math.PI) / 180
        const hw = (sp.w * Math.cos(t) + sp.h * Math.sin(t)) / 2 + 4
        const hh = (sp.w * Math.sin(t) + sp.h * Math.cos(t)) / 2 + 4
        sp.x = Math.min(Math.max(sp.x, hw), W - hw)
        sp.y = Math.min(Math.max(sp.y, hh), H - hh)
    }
    return { spots, H }
}

export default function ConduitFloor() {
    const [cat, setCat] = useState<Cat | "all">("all")
    const [W, setW] = useState(0)
    const [open, setOpen] = useState<number | null>(null)
    const [top, setTop] = useState<Record<string, number>>({})
    const floor = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const el = floor.current
        if (!el) return
        const ro = new ResizeObserver(() => setW(el.clientWidth))
        ro.observe(el)
        setW(el.clientWidth)
        return () => ro.disconnect()
    }, [])

    const shown = useMemo(() => PIECES.filter((p) => cat === "all" || p.cat === cat), [cat])
    const { spots, H } = useMemo(() => (W ? layout(shown, W, cat !== "all") : { spots: new Map<string, Spot>(), H: 600 }), [shown, W, cat])
    const counts = useMemo(() => Object.fromEntries(CATS.map((c) => [c, PIECES.filter((p) => p.cat === c).length])), [])

    const raise = (id: string) => setTop((t) => ({ ...t, [id]: Math.max(100, ...Object.values(t)) + 1 }))
    const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length])

    useEffect(() => {
        if (open === null) return
        const key = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(null)
            if (e.key === "ArrowRight") step(1)
            if (e.key === "ArrowLeft") step(-1)
        }
        window.addEventListener("keydown", key)
        document.body.style.overflow = "hidden"
        return () => { window.removeEventListener("keydown", key); document.body.style.overflow = "" }
    }, [open, step])

    const cur = open !== null ? shown[open] : null

    return (
        <>
            <div className={s.filters} role="group" aria-label="Filter by folder">
                {(["all", ...CATS] as const).map((c) => (
                    <button key={c} className={s.filter} aria-pressed={cat === c} onClick={() => setCat(c)}>
                        {c}<sup>{c === "all" ? PIECES.length : counts[c]}</sup>
                    </button>
                ))}
            </div>
            <div ref={floor} className={s.floor + (W ? " " + s.ready : "")} style={{ height: H }}>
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
                            className={s.piece + (p.cut ? " " + s.cut : " " + s.paper) + (on ? "" : " " + s.out)}
                            style={{ width: at.w, transform: `translate(${at.x - at.w / 2}px, ${at.y - at.h / 2}px) rotate(${at.a}deg)` + (on ? "" : " scale(.9)"), zIndex: top[p.id] || n + 1 }}
                            onClick={() => { raise(p.id); setOpen(i) }}
                            tabIndex={on ? 0 : -1}
                            aria-hidden={!on || undefined}
                            aria-label={`${p.title}, ${p.cat}`}
                        >
                            <img src={src(p, "s")} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" draggable={false} />
                            <span className={s.tag}>{p.title}</span>
                        </button>
                    )
                })}
            </div>

            {cur && (
                <div className={s.box} role="dialog" aria-modal="true" aria-label={cur.title} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null) }}>
                    <button className={s.close} onClick={() => setOpen(null)}>close</button>
                    <img key={cur.id} src={src(cur, "l")} alt={cur.title} className={s.big} onClick={() => step(1)} />
                    <div className={s.boxbar}>
                        <span>{cur.title}</span>
                        <span className="muted">{cur.cat}</span>
                        <span className={s.nav}>
                            <button onClick={() => step(-1)}>prev</button>
                            <button onClick={() => step(1)}>next</button>
                            <span className="muted">{open! + 1} / {shown.length}</span>
                        </span>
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
