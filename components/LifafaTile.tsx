"use client"

// lifafa home tile: the real 3D lifafa on black, opening, closing and turning into the next type.
// Loads three.js only when the tile is near the screen; plays only while it is on screen.
// Reduced motion (or no WebGL): the still hero image.

import { useEffect, useRef, useState } from "react"
import { m } from "@/lib/media"

export default function LifafaTile() {
    const host = useRef<HTMLDivElement>(null)
    const [still, setStill] = useState(false)
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); return }
        let api: { start(): void; stop(): void; dispose(): void } | null = null, dead = false, seen = false
        const io = new IntersectionObserver(([e]) => {
            seen = e.isIntersecting
            if (seen && !api) {
                import("./lifafatile3d").then((mod) => {
                    if (dead || !host.current) return
                    try { api = mod.initLifafaTile(host.current) } catch { setStill(true); return }
                    if (seen) api!.start()
                })
            } else if (api) seen ? api.start() : api.stop()
        }, { rootMargin: "200px" })
        io.observe(host.current!)
        return () => { dead = true; io.disconnect(); api?.dispose() }
    }, [])
    if (still) return <img src={m("lifafa-hero-tile.webp")} alt="lifafa" className="fill-img" />
    return (
        <div ref={host} aria-label="lifafa" role="img" style={{ position: "absolute", inset: 0, background: "#000" }}>
            <img src={m("lifafa/tile/wordmark.webp")} alt="" style={{ position: "absolute", zIndex: 1, left: "73.33%", top: "3%", width: "24.4%", pointerEvents: "none" }} />
            <img src={m("lifafa/tile/label.webp")} alt="" style={{ position: "absolute", zIndex: 1, left: "4.53%", bottom: "5.5%", width: "28%", pointerEvents: "none" }} />
        </div>
    )
}
