"use client"
import { useEffect, useRef } from "react"
import { m } from "@/lib/media"

const RATIO = 6721 / 5910 // width / height of the case art
const DEPTH = 0.05 // case thickness as a fraction of its width

/** Drag-to-rotate 3D CD case, built from flat front/back art with CSS 3D (no libraries). */
export default function CdCase({ front, back, width = 640 }: { front: string; back: string; width?: number }) {
    const box = useRef<HTMLDivElement>(null)
    const cube = useRef<HTMLDivElement>(null)
    const st = useRef({ ry: -28, rx: 8, vy: 0, vx: 0, drag: false, lx: 0, ly: 0, goal: null as number | null })

    useEffect(() => {
        let raf = 0
        const s = st.current
        const paint = () => { if (cube.current) cube.current.style.transform = `rotateX(${s.rx}deg) rotateY(${s.ry}deg)` }
        const tick = () => {
            if (!s.drag) {
                if (s.goal !== null) {
                    s.ry += (s.goal - s.ry) * 0.12; s.rx += (6 - s.rx) * 0.12
                    if (Math.abs(s.goal - s.ry) < 0.1) { s.ry = s.goal; s.goal = null }
                } else {
                    s.ry += s.vy; s.rx += s.vx; s.vy *= 0.95; s.vx *= 0.9
                    s.rx = Math.max(-35, Math.min(35, s.rx))
                }
            }
            paint(); raf = requestAnimationFrame(tick)
        }
        tick()
        return () => cancelAnimationFrame(raf)
    }, [])

    const down = (e: React.PointerEvent) => { const s = st.current; s.drag = true; s.goal = null; s.lx = e.clientX; s.ly = e.clientY; s.vy = s.vx = 0; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId) }
    const move = (e: React.PointerEvent) => {
        const s = st.current; if (!s.drag) return
        const dx = e.clientX - s.lx, dy = e.clientY - s.ly
        s.lx = e.clientX; s.ly = e.clientY
        s.ry += dx * 0.45; s.rx = Math.max(-35, Math.min(35, s.rx - dy * 0.3)); s.vy = dx * 0.45; s.vx = -dy * 0.3
    }
    const up = () => { st.current.drag = false }
    const turn = (to: "front" | "back") => {
        const s = st.current; const cur = Math.round(s.ry / 360)
        const base = cur * 360 + (to === "front" ? 0 : 180)
        // nearest equivalent angle
        const cands = [base - 360, base, base + 360]
        s.goal = cands.reduce((a, b) => Math.abs(b - s.ry) < Math.abs(a - s.ry) ? b : a)
        s.vy = s.vx = 0
    }

    const face: React.CSSProperties = { position: "absolute", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }
    return (
        <div ref={box} style={{ width: "100%", maxWidth: width, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
                style={{ width: "100%", aspectRatio: String(RATIO), perspective: "1800px", touchAction: "pan-y", cursor: "grab", userSelect: "none" }}
                role="img" aria-label="Rotatable 3D CD case: drag to turn it over">
                <div style={{ position: "relative", width: "100%", height: "100%", container: "cd / size" }}>
                    <div ref={cube} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", willChange: "transform" }}>
                        <img src={m(front)} alt="" draggable={false} style={{ ...face, width: "100%", height: "100%", transform: `translateZ(${DEPTH * 50}cqw)` }} />
                        <img src={m(back)} alt="" draggable={false} style={{ ...face, width: "100%", height: "100%", transform: `rotateY(180deg) translateZ(${DEPTH * 50}cqw)` }} />
                        {/* sides: left/right edges (depth wide, full height) and top/bottom (full width, depth tall) */}
                        {[-1, 1].map(k => (
                            <div key={"s" + k} style={{ position: "absolute", top: "1.5%", bottom: "1.5%", left: "50%", width: `${DEPTH * 100}cqw`, marginLeft: `${-DEPTH * 50}cqw`, background: "linear-gradient(90deg,#0e0e0e,#2a2a2a 50%,#0e0e0e)", transform: `rotateY(${90 * k}deg) translateZ(50cqw)`, opacity: 0.95 }} />
                        ))}
                        {[-1, 1].map(k => (
                            <div key={"t" + k} style={{ position: "absolute", left: "5%", right: "5%", top: "50%", height: `${DEPTH * 100}cqw`, marginTop: `${-DEPTH * 50}cqw`, background: "linear-gradient(180deg,#0e0e0e,#2a2a2a 50%,#0e0e0e)", transform: `rotateX(${90 * k}deg) translateZ(${50 / RATIO}cqw)`, opacity: 0.95 }} />
                        ))}
                    </div>
                </div>
            </div>
            <div style={{ display: "flex", gap: 24 }} className="scroll-label">
                <button onClick={() => turn("front")} style={btn}>front</button>
                <span style={{ opacity: 0.5 }}>drag to rotate</span>
                <button onClick={() => turn("back")} style={btn}>back</button>
            </div>
        </div>
    )
}
const btn: React.CSSProperties = { all: "unset", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }
