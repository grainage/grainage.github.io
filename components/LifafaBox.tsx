"use client"
import { useEffect, useRef, useState } from "react"
import { BASE } from "@/lib/media"
import s from "./LifafaEnvelope.module.css"

const TYPES = [
    { id: "delay", colour: "#ff2056", name: "red" },
    { id: "invisible", colour: "#4a82f0", name: "blue" },
    { id: "dotted", colour: "#17b374", name: "green" },
    { id: "ribbed", colour: "#ecb3c4", name: "pink" },
]
type Api = { start(): void; stop(): void; flatten(flat: boolean): void; setVariant(v: string): void; dispose(): void }

/** The 10-pack outer box in 3D: closed, drag to turn it, click to open / pull out a lifafa / put it back, or flatten it to the dieline. */
export default function LifafaBox() {
    const wrap = useRef<HTMLDivElement>(null)
    const host = useRef<HTMLDivElement>(null)
    const api = useRef<Api | null>(null)
    const [type, setType] = useState(0)
    const [flat, setFlat] = useState(false)

    useEffect(() => {
        const el = wrap.current!
        let dead = false, loading = false, visible = false
        const boot = async () => {
            if (loading || api.current) return
            loading = true
            try {
                const mod = await import("./lifafabox3d")
                if (dead) return
                api.current = mod.initLifafaBox(host.current!, BASE) as Api
                if (visible) api.current.start()
            } catch { /* no WebGL: the section stays empty */ }
        }
        const io = new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting
            if (visible) { boot(); api.current?.start() } else api.current?.stop()
        }, { rootMargin: "200px 0px", threshold: 0.15 })
        io.observe(el)
        return () => { dead = true; io.disconnect(); api.current?.dispose(); api.current = null }
    }, [])

    const pick = (i: number) => { setType(i); api.current?.setVariant(TYPES[i].id) }
    const toggleFlat = () => { const f = !flat; setFlat(f); api.current?.flatten(f) }

    return (
        <div ref={wrap} className={s.wrap}>
            <div className={s.swatches} role="group" aria-label="Box colour">
                {TYPES.map((t, i) => (
                    <button key={t.id} type="button" aria-label={t.name} aria-pressed={i === type} className={s.swatch + (i === type ? " " + s.swatchOn : "")} style={{ background: t.colour }} onClick={() => pick(i)} />
                ))}
                <span className={"body-text " + s.name}>{TYPES[type].id}, 10-pack box</span>
            </div>
            <div className={s.stage}>
                <div ref={host} style={{ position: "absolute", inset: 0 }} />
                <p className={"body-text " + s.hint}>{flat ? "drag to turn the dieline" : "drag to turn the box, click to open, pull out a lifafa, put it back"}</p>
            </div>
            <div className={s.row + " body-text"}>
                <button type="button" className={s.btn + " " + s.play} style={{ minWidth: 0 }} onClick={toggleFlat}>{flat ? "fold into a box" : "flatten to the dieline"}</button>
            </div>
        </div>
    )
}
