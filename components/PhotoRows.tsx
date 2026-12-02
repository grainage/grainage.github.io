"use client"
import { useCallback, useEffect, useState } from "react"
import s from "./PhotoRows.module.css"

export type Photo = { thumb: string; full: string; w: number; h: number; alt: string }

/** Justified rows of photos: each photo's width follows its shape, so a row is one height and nothing is cropped.
 *  Thumbnails load lazily; clicking one opens the full-size photo (Esc or click closes, arrow keys step through). */
export default function PhotoRows({ photos, rows }: { photos: Photo[]; rows: number[] }) {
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
    let k = 0
    const grouped = rows.map((n) => photos.slice(k, (k += n)).map((p, j) => ({ p, i: k - n + j })))

    return (
        <>
            <div className={s.rows}>
                {grouped.map((row, r) => (
                    <div key={r} className={s.row}>
                        {row.map(({ p, i }) => (
                            <button key={p.full} type="button" className={s.fig} onClick={() => setOpen(i)}
                                style={{ flexGrow: p.w / p.h, aspectRatio: `${p.w} / ${p.h}` }} aria-label={"Open photo: " + p.alt}>
                                <img className={s.media} src={p.thumb} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
                            </button>
                        ))}
                    </div>
                ))}
            </div>
            {open !== null && (
                <div className={s.view} role="dialog" aria-modal="true" aria-label={photos[open].alt} onClick={close}>
                    <img src={photos[open].full} alt={photos[open].alt} />
                    <p className={s.count + " tiny-head"}>{open + 1} / {photos.length}</p>
                </div>
            )}
        </>
    )
}
