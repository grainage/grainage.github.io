"use client"
import { useEffect, useRef } from "react"
import { BASE } from "@/lib/media"

/**
 * Streams a film as adaptive HLS (480p / 720p / 1080p in 2-second chunks), like Vimeo-style players:
 * it starts on a small chunk at the quality the connection can take, then steps up.
 * About a second after the page loads, each film fetches its first seconds at low quality so play starts at once. Safari plays HLS natively; other browsers use hls.js.
 */
export default function FilmPlayer({ name, poster, alt, ratio = "4 / 3" }: { name: string; poster: string; alt: string; ratio?: string }) {
    const ref = useRef<HTMLVideoElement>(null)
    useEffect(() => {
        import("hls.js") // fetch the player script early, while the visitor reads the top of the page
        const v = ref.current
        if (!v) return
        const src = `${BASE}/media/hls/${name}/master.m3u8`
        let hls: { destroy(): void } | null = null
        let started = false
        const start = async () => {
            if (started) return
            started = true
            v.preload = "auto" // with preload="none" the browser won't open the stream until play
            if (v.canPlayType("application/vnd.apple.mpegurl")) {
                v.src = src
                return
            }
            const { default: Hls } = await import("hls.js")
            if (!Hls.isSupported()) return
            // Until someone presses play, hold just the first few seconds at the lowest quality,
            // so all three films are ready to start instantly without eating the visitor's bandwidth.
            const h = new Hls({ capLevelToPlayerSize: true, startLevel: 0, maxBufferLength: 4, maxMaxBufferLength: 4 })
            h.loadSource(src)
            h.attachMedia(v)
            v.addEventListener("play", () => { h.config.maxBufferLength = 30; h.config.maxMaxBufferLength = 60 }, { once: true })
            hls = h
        }
        // Warm up shortly after the page has loaded (the hero goes first).
        const t = window.setTimeout(start, 1200)
        return () => { window.clearTimeout(t); hls?.destroy() }
    }, [name])
    return (
        <video ref={ref} poster={poster} controls playsInline preload="none" aria-label={alt}
            style={{ width: "100%", aspectRatio: ratio, display: "block", background: "#000" }} />
    )
}
