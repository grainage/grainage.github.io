"use client"
import { useEffect, useRef } from "react"
import { m } from "@/lib/media"
import s from "./SpectrumPhotos.module.css"

type Item = {
    src: string
    w: number
    h: number
    alt: string
    video?: string
}

// Order tells the story: making it, the two issues, out in the city, people reading it.
const P = (f: string) => m("spectrum-photo-" + f)
export const PHOTOS: Item[] = [
    { src: P("spine.webp"), w: 900, h: 1200, alt: "A hand holding a stack of Spectrum zines bound with a stitched spine, on a cutting mat" },
    { src: P("binding-poster.webp"), video: P("binding.mp4"), w: 640, h: 362, alt: "Video of friends sitting on the floor flipping through freshly bound copies" },
    { src: P("qr-stickers.webp"), w: 675, h: 1200, alt: "Printed SPECTRUM_001 QR code stickers on a green cutting mat" },
    { src: P("faith-covers.webp"), w: 900, h: 1200, alt: "Friends on the floor holding up bound copies of the FAITH? issue" },
    { src: P("identity-art.webp"), w: 900, h: 1200, alt: "A hand holding the Identity Art issue over a cutting mat" },
    { src: P("faith-hold-up.webp"), w: 1024, h: 576, alt: "Two friends hiding their faces behind FAITH? covers" },
    { src: P("graffiti.webp"), w: 1200, h: 675, alt: "Orange Spectrum graffiti tag on a concrete wall" },
    { src: P("car.webp"), w: 900, h: 1200, alt: "SPECTRUM written in the dust on the window of an old blue car" },
    { src: P("friends.webp"), w: 900, h: 1200, alt: "Two friends excitedly showing off a copy of the zine" },
    { src: P("reading-couch.webp"), w: 1200, h: 900, alt: "A friend on a couch flipping through issue #1" },
    { src: P("reading-table.webp"), w: 900, h: 1200, alt: "A man looking down at an open copy on a studio table" },
    { src: P("reading-stairs.webp"), w: 900, h: 1200, alt: "A friend reading an open copy of issue #2" },
]

/** Plays a muted loop only while it is on screen, and only fetches it once it gets close. */
function Loop({ item }: { item: Item }) {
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
        <video ref={ref} className={s.media} src={item.video} poster={item.src}
            muted loop playsInline preload="none" aria-label={item.alt} />
    )
}

function Media({ item }: { item: Item }) {
    if (item.video) return <Loop item={item} />
    return <img className={s.media} src={item.src} alt={item.alt} width={item.w} height={item.h} loading="lazy" decoding="async" />
}

// Two rows of six. Each row mixes shapes so both come out about the same height.
const ROWS = [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11]]

/** Justified rows: each photo's width follows its shape, so a row is one height and nothing is cropped. */
export default function SpectrumPhotos() {
    return (
        <div className={s.rows}>
            {ROWS.map((row, r) => (
                <div key={r} className={s.row}>
                    {row.map((i) => {
                        const p = PHOTOS[i]
                        return (
                            <figure key={p.src} className={s.fig} style={{ flexGrow: p.w / p.h, aspectRatio: `${p.w} / ${p.h}` }}>
                                <Media item={p} />
                            </figure>
                        )
                    })}
                </div>
            ))}
        </div>
    )
}
