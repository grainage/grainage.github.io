"use client"
import { useEffect, useRef } from "react"
import { m } from "@/lib/media"
import s from "./SpectrumPhotos.module.css"

export type PhotoLayout = "rows" | "masonry" | "pinned"

type Item = {
    src: string
    w: number
    h: number
    alt: string
    /** object-position if a layout ever crops it */
    pos?: string
    video?: string
}

// Order tells the story: making it, the two issues, out in the city, people reading it.
const P = (f: string) => m("spectrum-photo-" + f)
export const PHOTOS: Item[] = [
    { src: P("spine.webp"), w: 900, h: 1200, alt: "A hand holding a stack of Spectrum zines bound with a stitched spine, on a cutting mat" },
    { src: P("binding-poster.webp"), video: P("binding.mp4"), w: 640, h: 362, alt: "Video of friends sitting on the floor flipping through freshly bound copies" },
    { src: P("qr-stickers.webp"), w: 675, h: 1200, alt: "Printed SPECTRUM_001 QR code stickers on a green cutting mat", pos: "center 40%" },
    { src: P("faith-covers.webp"), w: 900, h: 1200, alt: "Friends on the floor holding up bound copies of the FAITH? issue", pos: "center 60%" },
    { src: P("identity-art.webp"), w: 900, h: 1200, alt: "A hand holding the Identity Art issue over a cutting mat" },
    { src: P("faith-hold-up.webp"), w: 1024, h: 576, alt: "Two friends hiding their faces behind FAITH? covers", pos: "78% center" },
    { src: P("graffiti.webp"), w: 1200, h: 675, alt: "Orange Spectrum graffiti tag on a concrete wall" },
    { src: P("car.webp"), w: 900, h: 1200, alt: "SPECTRUM written in the dust on the window of an old blue car" },
    { src: P("friends.webp"), w: 900, h: 1200, alt: "Two friends excitedly showing off a copy of the zine", pos: "center 30%" },
    { src: P("reading-couch.webp"), w: 1200, h: 900, alt: "A friend on a couch flipping through issue #1" },
    { src: P("reading-table.webp"), w: 900, h: 1200, alt: "A man looking down at an open copy on a studio table", pos: "center 40%" },
    { src: P("reading-stairs.webp"), w: 900, h: 1200, alt: "A friend reading an open copy of issue #2" },
]

/** Plays a muted loop only while it is on screen, and only fetches it once it gets close. */
function Loop({ item, cover }: { item: Item; cover: boolean }) {
    const ref = useRef<HTMLVideoElement>(null)
    useEffect(() => {
        const v = ref.current
        if (!v) return
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) v.play().catch(() => {})
            else v.pause()
        }, { rootMargin: "200px" })
        io.observe(v)
        return () => io.disconnect()
    }, [])
    return (
        <video ref={ref} className={cover ? s.cover : s.natural} src={item.video} poster={item.src}
            muted loop playsInline preload="none" aria-label={item.alt} />
    )
}

function Media({ item, cover }: { item: Item; cover: boolean }) {
    if (item.video) return <Loop item={item} cover={cover} />
    return <img className={cover ? s.cover : s.natural} src={item.src} alt={item.alt} width={item.w} height={item.h}
        loading="lazy" decoding="async" style={cover ? { objectPosition: item.pos } : undefined} />
}

// Rows for the justified layout, by index into PHOTOS. Each row mixes shapes so the heights stay close.
const ROWS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11]]

// Small, fixed tilts and nudges for the pinned layout, so it looks loose but never changes between visits.
const TILT = [-2.5, 1.5, -1, 2, -1.5, 1, 2.5, -2, 1, -1, 2, -1.5]
const NUDGE = [0, 40, 10, 60, 0, 30, 20, 0, 50, 10, 30, 0]
const SIZE = [24, 34, 18, 24, 22, 32, 34, 20, 22, 30, 22, 22]

export default function SpectrumPhotos({ layout }: { layout: PhotoLayout }) {
    if (layout === "rows") {
        // Justified rows: each photo's width follows its shape, so every row is one height and nothing is cropped.
        return (
            <div className={s.rows}>
                {ROWS.map((row, r) => (
                    <div key={r} className={s.row}>
                        {row.map((i) => {
                            const p = PHOTOS[i]
                            return (
                                <figure key={p.src} className={s.fig} style={{ flexGrow: p.w / p.h, aspectRatio: `${p.w} / ${p.h}` }}>
                                    <Media item={p} cover />
                                </figure>
                            )
                        })}
                    </div>
                ))}
            </div>
        )
    }
    if (layout === "masonry") {
        return (
            <div className={s.masonry}>
                {PHOTOS.map((p) => (
                    <figure key={p.src} className={s.fig}>
                        <Media item={p} cover={false} />
                    </figure>
                ))}
            </div>
        )
    }
    return (
        <div className={s.pinned}>
            {PHOTOS.map((p, i) => (
                <figure key={p.src} className={s.fig + " " + s.pin}
                    style={{ "--w": SIZE[i] + "%", "--tilt": TILT[i] + "deg", "--nudge": NUDGE[i] + "px" } as React.CSSProperties}>
                    <Media item={p} cover={false} />
                </figure>
            ))}
        </div>
    )
}
