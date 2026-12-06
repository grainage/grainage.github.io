"use client"
import { useEffect, useRef } from "react"

/** Home tile loop. The poster shows at once; the video file loads when the tile is within about 1.5 screens of view
 *  (so it is ready before you scroll to it), and it plays only while on screen. */
export default function TileVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
    const ref = useRef<HTMLVideoElement>(null)
    useEffect(() => {
        const v = ref.current
        if (!v) return
        let loaded = false
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) {
                if (!loaded) { loaded = true; v.src = src; v.load() }
                v.play().catch(() => {})
            } else if (loaded) v.pause()
        }, { rootMargin: "1500px 0px" })
        io.observe(v)
        return () => io.disconnect()
    }, [src])
    return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={label} className="fill-img" />
}
