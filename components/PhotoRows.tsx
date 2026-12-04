"use client"
import { useCallback, useEffect, useState } from "react"
import s from "./PhotoRows.module.css"

export type Photo = { thumb: string; full: string; w: number; h: number; alt: string; over?: { thumb: string; full: string } }

/** `leadWidth` caps a single-photo first row (a lead frame) narrower than the rows below it.
 *  Justified rows of photos: each photo's width follows its shape, so a row is one height and nothing is cropped.
 *  Thumbnails load lazily; clicking one opens the full-size photo, with previous / next buttons
 *  (arrow keys work too; Esc, close or a click outside the buttons closes it). */
export default function PhotoRows({ photos, rows, maxWidth = 1720, frame, phoneRows, leadWidth, overOn = false, fillTo }: { photos: Photo[]; rows: number[]; maxWidth?: number; frame?: string; phoneRows?: number[]; leadWidth?: number; overOn?: boolean; fillTo?: number }) {
    // Photos with `over` carry a second version laid on top: it loads the first time `overOn` is true, then fades in as each image arrives.
    const [wanted, setWanted] = useState(false)
    useEffect(() => { if (overOn) setWanted(true) }, [overOn])
    const [open, setOpen] = useState<number | null>(null)
    const close = useCallback(() => setOpen(null), [])
    const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length])

    useEffect(() => {
        if (open === null) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close()
            else if (e.key === "ArrowRight") step(1)
            else if (e.key === "ArrowLeft") step(-1)
        }
        document.addEventListener("keydown", onKey)
        document.body.style.overflow = "hidden"
        return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = "" }
    }, [open, close, step])

    // Split the flat list into rows of the given lengths
    const group = (lens: number[]) => {
        let k = 0
        return lens.map((n) => photos.slice(k, (k += n)).map((p, j) => ({ p, i: k - n + j })))
    }
    // With phoneRows, phones get their own row split (e.g. two per row) instead of one photo per line
    const render = (lens: number[], cls: string) => (
        <div className={s.rows + " " + cls} style={{ maxWidth }}>
            {group(lens).map((row, r) => (
                <div key={r} className={s.row} style={leadWidth && r === 0 && row.length === 1 ? { maxWidth: leadWidth, width: "100%", alignSelf: "center" } : undefined}>
                    {row.map(({ p, i }) => (
                        <button key={p.full} type="button" className={s.fig + (overOn ? " " + s.overOn : "")} onClick={() => setOpen(i)}
                            style={{ flexGrow: p.w / p.h, aspectRatio: `${p.w} / ${p.h}`, outline: frame, outlineOffset: frame ? -1 : undefined }} aria-label={"Open photo: " + p.alt}>
                            <img className={s.media} src={p.thumb} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
                            {p.over && wanted && <img className={s.over} ref={(el) => { if (el && el.complete && el.naturalWidth) el.dataset.l = "1" }} onLoad={(e) => { e.currentTarget.dataset.l = "1" }} src={p.over.thumb} alt="" aria-hidden="true" width={p.w} height={p.h} loading="lazy" decoding="async" />}
                        </button>
                    ))}
                    {fillTo && cls !== s.phoneOnly && row.length < fillTo && Array.from({ length: fillTo - row.length }, (_, k) => <div key={"pad" + k} aria-hidden="true" style={{ flexGrow: 2 / 3, flexBasis: 0, minWidth: 0 }} />)}
                </div>
            ))}
        </div>
    )

    return (
        <>
            {render(rows, phoneRows ? s.desktopOnly : "")}
            {phoneRows && render(phoneRows, s.phoneOnly)}
            {open !== null && (
                <div className={s.view} role="dialog" aria-modal="true" aria-label={photos[open].alt} onClick={close}>
                    <img src={overOn && photos[open].over ? photos[open].over!.full : photos[open].full} alt={photos[open].alt} />
                    <div className={s.bar + " tiny-head"} onClick={(e) => e.stopPropagation()}>
                        <button type="button" onClick={() => step(-1)}>previous</button>
                        <span className={s.count}>{open + 1} / {photos.length}</span>
                        <button type="button" onClick={() => step(1)}>next</button>
                    </div>
                    <div className={s.close + " tiny-head"}><button type="button" onClick={close}>close</button></div>
                </div>
            )}
        </>
    )
}
