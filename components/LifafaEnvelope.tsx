"use client"
import { useEffect, useRef, useState } from "react"
import { m } from "@/lib/media"
import s from "./LifafaEnvelope.module.css"

const TYPES = [
    { id: "delay", colour: "#ff2056", name: "red", line: "worth the wait" },
    { id: "invisible", colour: "#4a82f0", name: "blue", line: "happy humping" },
    { id: "dotted", colour: "#17b374", name: "green", line: "please come again" },
    { id: "ribbed", colour: "#ecb3c4", name: "pink", line: "where were we?" },
]
const STEPS = ["place condom", "fold top and bottom", "fold left", "fold right and tuck", "flip"]

type Api = { start(): void; stop(): void; play(): void; pause(): void; seek(t: number): void; goStep(i: number): void; setVariant(v: string): void; dispose(): void }

/** The lifafa envelope in 3D: floats in the middle, opens, closes and tucks by itself when it scrolls into view.
 *  Swatches change the print, the bar scrubs, and the condom can be pulled out to read the message under it. */
export default function LifafaEnvelope() {
    const wrap = useRef<HTMLDivElement>(null)
    const host = useRef<HTMLDivElement>(null)
    const api = useRef<Api | null>(null)
    const [type, setType] = useState(0)
    const [ui, setUi] = useState({ T: 0, playing: false, step: 0, canDrag: false })
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        const el = wrap.current!
        let dead = false
        let loading = false
        let visible = false
        const boot = async () => {
            if (loading || api.current) return
            loading = true
            try {
                const mod = await import("./lifafa3d")
                if (dead) return
                const a = mod.initLifafa(host.current!, { onFrame: (st: typeof ui) => setUi((p) => (p.T === st.T && p.playing === st.playing && p.step === st.step && p.canDrag === st.canDrag ? p : st)) }) as Api
                api.current = a
                if (visible) a.start()
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) a.seek(0.9); else a.play()
            } catch { setFailed(true) }
        }
        const io = new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting
            if (visible) { boot(); api.current?.start() } else api.current?.stop()
        }, { rootMargin: "200px 0px", threshold: 0.15 })
        io.observe(el)
        return () => { dead = true; io.disconnect(); api.current?.dispose(); api.current = null }
    }, [])

    const pick = (i: number) => { setType(i); api.current?.setVariant(TYPES[i].id) }
    const toggle = () => { if (!api.current) return; if (ui.playing) api.current.pause(); else api.current.play() }

    return (
        <div ref={wrap} className={s.wrap}>
            <div className={s.swatches} role="group" aria-label="Envelope colour">
                {TYPES.map((t, i) => (
                    <button key={t.id} type="button" aria-label={t.name} aria-pressed={i === type} className={s.swatch + (i === type ? " " + s.swatchOn : "")} style={{ background: t.colour }} onClick={() => pick(i)} />
                ))}
                <span className={"body-text " + s.name}>{TYPES[type].id}, {TYPES[type].line}</span>
            </div>
            <div className={s.stage}>
                <div ref={host} style={{ position: "absolute", inset: 0 }} />
                {failed && <img src={m("lifafa/" + TYPES[type].id + "-c.webp")} alt="lifafa envelope" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }} />}
                <p className={"body-text " + s.hint} style={{ opacity: ui.canDrag && ui.T < 0.12 && !ui.playing ? 1 : 0 }}>drag the condom down to read the message</p>
            </div>
            <div className={s.bar}>
                <div className={s.line} />
                <div className={s.fill} style={{ width: ui.T * 100 + "%" }} />
                <div className={s.thumb} style={{ left: ui.T * 100 + "%" }} />
                <input className={s.range} type="range" min={0} max={1} step={0.0005} value={ui.T} aria-label="Animation progress" onChange={(e) => api.current?.seek(+e.target.value)} />
            </div>
            <div className={s.row + " body-text"}>
                <button type="button" className={s.btn + " " + s.play} onClick={toggle}>{ui.playing ? "pause" : ui.T >= 1 ? "replay" : "play"}</button>
                {STEPS.map((t, i) => (
                    <button key={t} type="button" className={s.btn + (i === ui.step ? " " + s.btnOn : "")} onClick={() => api.current?.goStep(i)}>{t}</button>
                ))}
            </div>
        </div>
    )
}
