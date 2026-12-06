"use client"
import { useEffect, useRef, useState } from "react"
import { BASE } from "@/lib/media"

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`
const small: React.CSSProperties = { fontSize: 13, lineHeight: "16px", letterSpacing: 0.2, color: "#fff", textShadow: "0 0 8px rgba(0,0,0,.5)" }

/**
 * A film on a project page, without the browser's player chrome: the still with a small
 * "play film 1:19" cue. Click plays with sound; while playing only a 1px progress line shows,
 * and hovering (or pausing) brings up a thin text row: pause, time, sound, full screen.
 *
 * One 1080p MP4 per film (faststart, so it plays while it downloads). Once the hero clip is playing and
 * the film is near the screen, only the file header loads. The film itself loads when you press play.
 */
export default function FilmPlayer({ name, poster, alt, duration, ratio = "4 / 3" }: { name: string; poster: string; alt: string; duration: string; ratio?: string }) {
    const ref = useRef<HTMLVideoElement>(null)
    const [started, setStarted] = useState(false)
    const [playing, setPlaying] = useState(false)
    const [hover, setHover] = useState(false)
    const [, tick] = useState(0)
    const startRef = useRef<() => void>(() => {})

    useEffect(() => {
        const v = ref.current
        if (!v) return
        // One MP4 per film. Nothing downloads until the film is near the screen (then only its header),
        // and the picture itself starts loading when you press play.
        let heroDone = false, near = false, opened = false
        const open = () => { if (opened) return; opened = true; v.preload = "metadata" }
        startRef.current = () => { open(); v.preload = "auto" }
        const go = () => { if (heroDone && near) open() }
        const hero = document.querySelector<HTMLVideoElement>(".hero video")
        const heroReady = () => { heroDone = true; go() }
        if (!hero || (!hero.paused && hero.readyState >= 2) || hero.readyState >= 4) heroDone = true
        else { hero.addEventListener("playing", heroReady, { once: true }); hero.addEventListener("canplaythrough", heroReady, { once: true }) }
        const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; go() }, { rootMargin: "100% 0px" })
        io.observe(v)
        const t = window.setTimeout(open, 10000)
        const on = () => setPlaying(true), off = () => setPlaying(false), up = () => tick((n) => n + 1)
        v.addEventListener("play", on); v.addEventListener("pause", off)
        v.addEventListener("timeupdate", up); v.addEventListener("volumechange", up)
        return () => {
            window.clearTimeout(t); io.disconnect(); hero?.removeEventListener("playing", heroReady); hero?.removeEventListener("canplaythrough", heroReady)
            v.removeEventListener("play", on); v.removeEventListener("pause", off)
            v.removeEventListener("timeupdate", up); v.removeEventListener("volumechange", up)
        }
    }, [name])

    const toggle = () => {
        const v = ref.current
        if (!v) return
        if (!started) setStarted(true)
        startRef.current()
        if (v.paused) v.play().catch(() => {}); else v.pause()
    }
    const v = ref.current
    const p = v && v.duration ? v.currentTime / v.duration : 0
    const seek = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation()
        if (!v || !v.duration) return
        const r = e.currentTarget.getBoundingClientRect()
        v.currentTime = ((e.clientX - r.left) / r.width) * v.duration
    }
    const stop = (e: React.SyntheticEvent) => e.stopPropagation()

    return (
        <div role="button" tabIndex={0} aria-label={`${playing ? "Pause" : "Play"} film: ${alt}`}
            onClick={toggle} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle() } }}
            onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
            style={{ position: "relative", width: "100%", aspectRatio: ratio, background: "#000", cursor: "pointer", outlineOffset: 4 }}>
            <video ref={ref} src={`${BASE}/media/film/${name}.mp4`} poster={poster} playsInline preload="none" aria-hidden
                style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }} />
            {!started ? (
                <span style={{ position: "absolute", left: 16, bottom: 14, ...small, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
                    <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden><path d="M0 0L9 5L0 10Z" fill="#fff" /></svg>
                    play film {duration}
                </span>
            ) : v && (
                <>
                    <div style={{ position: "absolute", left: 16, right: 16, bottom: 14, display: "flex", justifyContent: "space-between", ...small, opacity: hover || !playing ? 1 : 0, transition: "opacity .3s" }}>
                        <span>{playing ? "pause" : "play"} · {fmt(v.currentTime)} / {v.duration ? fmt(v.duration) : duration}</span>
                        <span style={{ display: "flex", gap: 16 }}>
                            <button onClick={(e) => { stop(e); v.muted = !v.muted }} style={{ all: "unset", cursor: "pointer" }}>{v.muted ? "sound off" : "sound on"}</button>
                            <button onClick={(e) => { stop(e); v.requestFullscreen?.() ?? (v as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.() }} style={{ all: "unset", cursor: "pointer" }}>full screen</button>
                        </span>
                    </div>
                    <div onClick={seek} style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 9, cursor: "pointer", display: "flex", alignItems: "flex-end" }}>
                        <div style={{ height: 1, width: "100%", background: "rgba(255,255,255,.25)" }}>
                            <div style={{ height: 1, width: `${p * 100}%`, background: "#fff" }} />
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
