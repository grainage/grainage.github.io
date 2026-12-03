"use client"

// Ported from the Framer code file MusicPlayer.tsx.

import * as React from "react"

interface Props {
    song: string
    title?: string
    artist?: string
    background?: string
    style?: React.CSSProperties
}

const FONT = '"Neue Haas Unica Pro", "Inter", "Helvetica Neue", Arial, sans-serif'
const INK = "#F3F3F3"
const DIM = "#A3A3A3"
const LINE = "rgba(243,243,243,0.14)"

const fmt = (s: number) => {
    s = Math.floor(s || 0)
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0")
}

export default function MusicPlayer(props: Props) {
    const { song, title = "1010101010101", artist = "cmb / c world", background = "#1F1F1F", style } = props
    const audio = React.useRef<HTMLAudioElement>(null)
    const [playing, setPlaying] = React.useState(false)
    const [muted, setMuted] = React.useState(false)
    const [hover, setHover] = React.useState(false)
    const [pinned, setPinned] = React.useState(false)
    const [t, setT] = React.useState(0)
    const [d, setD] = React.useState(0)

    React.useEffect(() => {
        const a = audio.current
        if (!a) return
        const onPlay = () => setPlaying(true)
        const onPause = () => setPlaying(false)
        const onTime = () => { setT(a.currentTime); setD(a.duration || 0) }
        a.addEventListener("play", onPlay)
        a.addEventListener("pause", onPause)
        a.addEventListener("timeupdate", onTime)
        a.addEventListener("loadedmetadata", onTime)
        return () => {
            a.removeEventListener("play", onPlay)
            a.removeEventListener("pause", onPause)
            a.removeEventListener("timeupdate", onTime)
            a.removeEventListener("loadedmetadata", onTime)
            a.pause()
        }
    }, [song])

    React.useEffect(() => {
        if (!pinned) return
        const close = () => setPinned(false)
        const id = setTimeout(() => document.addEventListener("click", close), 0)
        return () => { clearTimeout(id); document.removeEventListener("click", close) }
    }, [pinned])

    if (!song) return null

    const toggle = async () => {
        const a = audio.current
        if (!a) return
        try { if (a.paused) await a.play(); else a.pause() } catch (e) {}
    }
    const toggleMute = () => {
        const a = audio.current
        const m = !muted
        if (a) a.muted = m
        setMuted(m)
    }

    const showCard = hover || pinned
    const btn: React.CSSProperties = {
        width: 32, height: 32, display: "grid", placeItems: "center", border: 0, borderRadius: "50%",
        background: "transparent", color: INK, cursor: "pointer", padding: 0, flex: "none",
    }
    const state = playing ? (muted ? "muted" : "now playing") : "paused"

    return (
        <div
            style={{ ...style, position: "relative", display: "inline-flex", fontFamily: FONT }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            <style>{`
                @keyframes mpSpin { to { transform: rotate(360deg) } }
                @keyframes mpBar { to { height: 100% } }
                @media (hover: hover) and (pointer: fine) { .mp-btn:hover { background: rgba(243,243,243,0.1) !important } }
                .mp-btn:focus-visible { outline: 1px solid ${INK}; outline-offset: 2px }
                @media (prefers-reduced-motion: reduce) { .mp-spin, .mp-bar { animation: none !important } }
            `}</style>
            <audio ref={audio} src={song} preload="metadata" loop />

            <div
                role="status"
                aria-live="polite"
                style={{
                    position: "absolute", left: "50%", bottom: "calc(100% + 12px)", width: "max-content", minWidth: "100%", maxWidth: 280,
                    padding: "14px 18px 16px", background, border: `1px solid ${LINE}`, borderRadius: 12, color: INK,
                    opacity: showCard ? 1 : 0, transform: `translate(-50%, ${showCard ? 0 : 4}px)`,
                    transition: "opacity .18s, transform .18s", pointerEvents: "none", boxSizing: "border-box",
                }}
            >
                <div style={{ color: DIM, fontSize: 12, marginBottom: 8, display: "flex", justifyContent: "space-between", gap: 16 }}>
                    <span>{state}</span>
                    <span style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(t)}{d ? " / " + fmt(d) : ""}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.25 }}>{title}</div>
                <div style={{ color: DIM, fontSize: 15, lineHeight: 1.25, marginTop: 2 }}>{artist}</div>
                <div style={{ height: 1, background: LINE, marginTop: 12, position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: d ? (t / d) * 100 + "%" : 0, background: INK }} />
                </div>
            </div>

            <div style={{
                display: "flex", alignItems: "center", gap: 8, padding: "8px 14px 8px 8px", background,
                border: `1px solid ${LINE}`, borderRadius: 999, color: INK, boxSizing: "border-box",
            }}>
                <button
                    className="mp-btn"
                    aria-label="Show track info"
                    onClick={(e) => { e.stopPropagation(); setPinned(!pinned) }}
                    style={{ ...btn, background: "none" }}
                >
                    <svg
                        className="mp-spin"
                        viewBox="0 0 40 40"
                        width={32}
                        height={32}
                        aria-hidden="true"
                        style={{ display: "block", animation: "mpSpin 3.2s linear infinite", animationPlayState: playing ? "running" : "paused" }}
                    >
                        <defs>
                            <linearGradient id="mpLab" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0" stopColor="#e2bc62" />
                                <stop offset=".22" stopColor="#e3695a" />
                                <stop offset=".42" stopColor="#e25368" />
                                <stop offset=".58" stopColor="#e05fbe" />
                                <stop offset=".76" stopColor="#7d5cf7" />
                                <stop offset="1" stopColor="#3c60f4" />
                            </linearGradient>
                        </defs>
                        <circle cx="20" cy="20" r="20" fill="url(#mpLab)" />
                        <g fill="none" stroke="rgba(0,0,0,.22)" strokeWidth=".6">
                            <circle cx="20" cy="20" r="17.5" /><circle cx="20" cy="20" r="15.5" /><circle cx="20" cy="20" r="13.5" /><circle cx="20" cy="20" r="11.5" />
                        </g>
                        <path d="M20 2.5a17.5 17.5 0 0 1 15 8.5" stroke="rgba(255,255,255,.45)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                        <circle cx="20" cy="20" r="8" fill="#0D0D0D" />
                        <rect x="17" y="13.5" width="6" height="1.6" rx=".8" fill="rgba(255,255,255,.75)" />
                        <circle cx="20" cy="20" r="1.4" fill="#e25368" />
                    </svg>
                </button>

                <span aria-hidden="true" style={{
                    display: "flex", gap: 2, alignItems: "flex-end", height: 12, overflow: "hidden",
                    width: playing ? 14 : 0, margin: playing ? "0 7px 0 5px" : 0, transition: "width .3s, margin .3s",
                }}>
                    {[0, -0.4, -0.7].map((delay, i) => (
                        <i key={i} className="mp-bar" style={{
                            width: 2, background: INK, height: "30%",
                            animation: `mpBar .9s ease-in-out ${delay}s infinite alternate`,
                            animationPlayState: muted ? "paused" : "running", opacity: muted ? 0.4 : 1,
                        }} />
                    ))}
                </span>

                <button className="mp-btn" aria-label={playing ? "Pause" : "Play"} onClick={toggle} style={btn}>
                    {playing ? (
                        <svg viewBox="0 0 12 12" width={14} height={14} fill="currentColor"><path d="M2.2 1.2h2.6v9.6H2.2zM7.2 1.2h2.6v9.6H7.2z" /></svg>
                    ) : (
                        <svg viewBox="0 0 12 12" width={14} height={14} fill="currentColor"><path d="M2.5 1.2v9.6L10.5 6z" /></svg>
                    )}
                </button>

                <button className="mp-btn" aria-label={muted ? "Unmute" : "Mute"} onClick={toggleMute} style={btn}>
                    {muted ? (
                        <svg viewBox="0 0 12 12" width={14} height={14} fill="currentColor"><path d="M1 4.2h2.2L6.4 1.5v9L3.2 7.8H1z" /><path d="M8.2 4.2l3 3.6M11.2 4.2l-3 3.6" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
                    ) : (
                        <svg viewBox="0 0 12 12" width={14} height={14} fill="currentColor"><path d="M1 4.2h2.2L6.4 1.5v9L3.2 7.8H1z" /><path d="M8 3.6a3.4 3.4 0 0 1 0 4.8M9.4 2.2a5.4 5.4 0 0 1 0 7.6" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
                    )}
                </button>
            </div>
        </div>
    )
}
