"use client"

// lifafa home tile: the real 3D lifafa on #0d0d0d (the page colour), opening, closing and turning into the next type.
// A still of the first frame (poster.webp, 18 KB) shows at once; the 3D draws over it, matched
// frame for frame, as soon as it is ready. three.js loads when the tile is near the screen; it plays only while on screen.
// Reduced motion (or no WebGL): the still hero image.

import { useEffect, useRef, useState } from "react"
import { m } from "@/lib/media"

const abs = { position: "absolute", pointerEvents: "none" } as const

export default function LifafaTile() {
    const host = useRef<HTMLDivElement>(null), poster = useRef<HTMLImageElement>(null)
    const [still, setStill] = useState(false)
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); return }
        let api: { start(): void; stop(): void; dispose(): void } | null = null, dead = false, seen = false, loading = false
        // three.js and the print textures load only when the tile is within a screen of view
        const boot = () => {
            if (loading) return
            loading = true
            import("./lifafatile3d").then((mod) => {
                if (dead || !host.current) return
                try { api = mod.initLifafaTile(host.current, () => { if (poster.current) poster.current.style.visibility = "hidden" }) } catch { setStill(true); return }
                if (seen) api!.start()
            })
        }
        const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { boot(); near.disconnect() } }, { rootMargin: "400px 0px" })
        near.observe(host.current!)
        const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (api) seen ? api.start() : api.stop() })
        io.observe(host.current!)
        return () => { dead = true; near.disconnect(); io.disconnect(); api?.dispose() }
    }, [])
    if (still) return <img src={m("lifafa-hero-tile.webp")} alt="lifafa" className="fill-img" />
    return (
        <div ref={host} aria-label="lifafa" role="img" style={{ position: "absolute", inset: 0, background: "#0d0d0d" }}>
            <img ref={poster} src={m("lifafa/tile/poster.webp")} alt="" className="fill-img" style={{ ...abs, inset: 0 }} />
            <img src={m("lifafa/tile/wordmark.webp")} alt="" style={{ ...abs, zIndex: 1, left: "73.33%", top: "3%", width: "24.4%" }} />
            <img src={m("lifafa/tile/label.webp")} alt="" style={{ ...abs, zIndex: 1, left: "4.53%", bottom: "5.5%", width: "28%" }} />
        </div>
    )
}
