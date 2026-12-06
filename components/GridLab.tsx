"use client"
import { useEffect, useState } from "react"
import PcFoldHero from "@/components/PcFoldHero"
import LifafaTile from "@/components/LifafaTile"
import { m } from "@/lib/media"
import type { Card } from "@/components/HomeGrid"
import styles from "@/components/GridLab.module.css"

// Hidden reorder tool. Uses the live card list (lib/cards.ts), so new projects show up on their own.
// Drag a tile (mouse: anywhere on the tile; touch: the grip at its top left) to move it. Order is kept in localStorage.
const KEY = "gridLabOrder"
const id = (c: Card, i: number) => c.href || "placeholder-" + i

export default function GridLab({ cards }: { cards: Card[] }) {
    const live = cards.map(id)
    const byId = new Map(cards.map((c, i) => [id(c, i), c]))
    const [order, setOrder] = useState<string[]>(live)
    const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null)
    const [over, setOver] = useState<string | null>(null)
    const [copied, setCopied] = useState(false)
    

    // Restore the saved order; projects added since are appended, removed ones dropped
    useEffect(() => {
        try {
            const saved: string[] = JSON.parse(localStorage.getItem(KEY) || "[]")
            const kept = saved.filter((k) => live.includes(k))
            setOrder([...kept, ...live.filter((k) => !kept.includes(k))])
        } catch {}
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    const commit = (o: string[]) => { setOrder(o); try { localStorage.setItem(KEY, JSON.stringify(o)) } catch {} }

    const start = (e: React.PointerEvent, key: string, handle: boolean) => {
        if (e.pointerType !== "mouse" && !handle) return
        if (e.pointerType === "mouse" && e.button !== 0) return
        e.preventDefault()
        const target = e.currentTarget as HTMLElement
        target.setPointerCapture(e.pointerId)
        setDrag({ id: key, x: e.clientX, y: e.clientY })
    }
    const move = (e: React.PointerEvent) => {
        if (!drag) return
        setDrag({ ...drag, x: e.clientX, y: e.clientY })
        const el = document.elementsFromPoint(e.clientX, e.clientY).find((n) => (n as HTMLElement).dataset?.key) as HTMLElement | undefined
        const k = el?.dataset.key
        setOver(k && k !== drag.id ? k : null)
    }
    // Drop: the tile lands in the slot of the tile under the pointer, the rest shift over
    const end = () => {
        if (!drag) return
        if (over) {
            const o = order.filter((k) => k !== drag.id)
            o.splice(order.indexOf(over), 0, drag.id)
            commit(o)
        }
        setDrag(null); setOver(null)
    }

    // Edge auto-scroll while dragging
    useEffect(() => {
        if (!drag) return
        const t = setInterval(() => {
            if (drag.y < 70) window.scrollBy(0, -14); else if (drag.y > window.innerHeight - 70) window.scrollBy(0, 14)
        }, 16)
        return () => clearInterval(t)
    }, [drag])

    const list = order.map((k, n) => `${n + 1}. ${byId.get(k)?.title}  (${k.startsWith("placeholder") ? "placeholder" : k})`).join("\n")
    const copy = async () => {
        try { await navigator.clipboard.writeText(list) } catch { (document.getElementById("gl-text") as HTMLTextAreaElement | null)?.select() }
        setCopied(true); setTimeout(() => setCopied(false), 1600)
    }
    const dragged = drag ? byId.get(drag.id) : undefined

    return (
        <main className={styles.main}>
            <div className={styles.bar}>
                <span className="tiny-head">grid lab</span>
                <span className="tiny-head muted">drag a tile onto any tile to drop it there (touch: use the grip). Saved in this browser. Copy the order and send it over.</span>
                <span className={styles.actions}>
                    <button type="button" className={styles.btn + " " + styles.primary} onClick={copy}>{copied ? "copied" : "copy order"}</button>
                    <button type="button" className={styles.btn} onClick={() => commit(live)}>reset to live order</button>
                </span>
            </div>
            <div className={styles.grid}>
                {order.map((k, n) => {
                    const c = byId.get(k)!
                    return (
                        <div key={k} data-key={k} className={styles.card + (drag?.id === k ? " " + styles.ghosted : "") + (over === k ? " " + styles.target : "")}
                            onPointerDown={(e) => start(e, k, false)} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
                            <div className={styles.image + (c.href ? "" : " " + styles.placeholder)}>
                                {c.href === "/print-commons" ? <PcFoldHero controls={false} fill /> : c.href === "/lifafa" ? <LifafaTile /> : c.video ? (
                                    <video src={m(c.video)} poster={c.image ? m(c.image) : undefined} autoPlay muted loop playsInline className="fill-img" style={{ pointerEvents: "none" }} />
                                ) : c.image && <img src={m(c.image)} alt="" draggable={false} className="fill-img" style={c.pos ? { objectPosition: c.pos } : undefined} />}
                                <span className={styles.num}>{n + 1}</span>
                                <span className={styles.grip} aria-label="drag" onPointerDown={(e) => { e.stopPropagation(); start(e, k, true) }} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>⠿</span>
                                {c.href && <a href={c.href} target="_blank" rel="noreferrer" className={styles.open} onPointerDown={(e) => e.stopPropagation()}>open ↗</a>}
                            </div>
                            <div className={styles.caption}>
                                <span className="tiny-head">{c.title}</span>
                                <span className="tiny-head muted">{c.category}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
            <textarea id="gl-text" className={styles.text} readOnly value={list} rows={Math.min(order.length, 20)} onFocus={(e) => e.currentTarget.select()} />
            {drag && dragged && (
                <div className={styles.float} style={{ left: drag.x, top: drag.y }}>
                    {dragged.image && <img src={m(dragged.image)} alt="" draggable={false} />}
                </div>
            )}
        </main>
    )
}
