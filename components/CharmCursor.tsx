"use client"

// Keyring charm cursors. Each one hangs from a small keyring and swings with horizontal movement.
// - "aok": the a-ok mark (Homer catalog page). It takes the current colour of the
//   LogomarkCycler on the page (it listens for "rk-mark-color").
// - "zine": the little folded Print Commons zine with the P on its cover (Print Commons page).
// Only runs on devices with a real mouse; touch devices keep their normal behaviour.

import * as React from "react"
import { LOGO_PATH } from "@/lib/logomark"
import { BASE } from "@/lib/media"

const HOVER = 'a,button,[role="button"],[role="link"],[role="slider"],input,textarea,select,label,summary,[data-rk-hover]'

export default function CharmCursor({ charm = "aok" }: { charm?: "aok" | "zine" | "cassette" }) {
    const elRef = React.useRef<HTMLDivElement>(null)
    const swingRef = React.useRef<HTMLDivElement>(null)
    const markRef = React.useRef<SVGPathElement>(null)
    // PREVIEW ONLY: ?c=a|b|c picks a cassette variant. Remove when one is chosen.
    const [v, setV] = React.useState("a")
    React.useEffect(() => { setV(new URLSearchParams(window.location.search).get("c") || "a") }, [])

    React.useEffect(() => {
        const set = (c?: string) => { if (c && markRef.current) markRef.current.setAttribute("fill", c) }
        set((window as any).__rkMarkColor)
        const onColor = (e: Event) => set((e as CustomEvent<string>).detail)
        window.addEventListener("rk-mark-color", onColor)
        return () => window.removeEventListener("rk-mark-color", onColor)
    }, [])

    React.useEffect(() => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
        const el = elRef.current
        const swing = swingRef.current
        if (!el || !swing) return
        document.documentElement.classList.add("rk-cursor-active")
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        let mx = 0, my = 0, px: number | null = null, ang = 0, av = 0, kick = 0
        let hover = false, down = false, running = false, raf = 0

        const tick = () => {
            const vx = px === null ? 0 : mx - px
            px = mx
            const target = Math.max(-1.1, Math.min(1.1, -vx * 0.06))
            av += (target - ang) * 0.06 + kick
            kick = 0
            av *= 0.9
            ang += av
            if (reduce) { ang = 0; av = 0 }
            el.style.transform = "translate3d(" + mx + "px," + my + "px,0)"
            swing.style.transform = "rotate(" + ang + "rad) scale(" + (down ? 0.9 : hover ? 1.2 : 1) + ")"
            if (Math.abs(av) > 0.0005 || Math.abs(ang) > 0.0005 || vx !== 0) raf = requestAnimationFrame(tick)
            else running = false
        }
        const wake = () => { if (!running) { running = true; raf = requestAnimationFrame(tick) } }

        const onMove = (e: PointerEvent) => {
            if (e.pointerType && e.pointerType !== "mouse") return
            mx = e.clientX; my = e.clientY
            el.classList.add("rk-on")
            const t = e.target as Element | null
            hover = !!(t && t.closest && t.closest(HOVER))
            wake()
        }
        const onDown = (e: PointerEvent) => {
            if (e.pointerType && e.pointerType !== "mouse") return
            down = true
            kick = (Math.random() < 0.5 ? -1 : 1) * 0.35
            wake()
        }
        const onUp = () => { down = false; wake() }
        const onOut = (e: MouseEvent) => { if (!e.relatedTarget) el.classList.remove("rk-on") }
        const onBlur = () => el.classList.remove("rk-on")

        window.addEventListener("pointermove", onMove, { passive: true })
        window.addEventListener("pointerdown", onDown, { passive: true })
        window.addEventListener("pointerup", onUp, { passive: true })
        document.addEventListener("mouseout", onOut)
        window.addEventListener("blur", onBlur)
        return () => {
            cancelAnimationFrame(raf)
            document.documentElement.classList.remove("rk-cursor-active")
            window.removeEventListener("pointermove", onMove)
            window.removeEventListener("pointerdown", onDown)
            window.removeEventListener("pointerup", onUp)
            document.removeEventListener("mouseout", onOut)
            window.removeEventListener("blur", onBlur)
        }
    }, [])

    if (charm === "cassette") {
        // cassette cut from the hero photo. a = small, b = large, c = loose (tilted, swings wider)
        const w = v === "b" ? 84 : v === "c" ? 64 : 54
        const h = w * 148 / 240
        const tilt = v === "c" ? -14 : 0
        return (
            <div id="rk-charm" ref={elRef} aria-hidden="true">
                <div className="rk-swing" ref={swingRef}>
                    <svg width={w} height={h + 11} style={{ left: -w / 2 }}>
                        <circle cx={w / 2} cy="3" r="3" fill="none" stroke="#cfcfcf" strokeWidth="1.4" />
                        <line x1={w / 2} y1="6" x2={w / 2} y2="11" stroke="#cfcfcf" strokeWidth="1.4" />
                        <g transform={"rotate(" + tilt + " " + w / 2 + " 11)"}>
                            <image href={BASE + "/media/memos-cassette-charm@2x.png"} x="0" y="11" width={w} height={h} style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,.35))" }} />
                        </g>
                    </svg>
                </div>
            </div>
        )
    }

    if (charm === "zine") {
        // closed zine cut from the Print Commons fold animation, 26.5 x 42 px (2x image)
        return (
            <div id="rk-charm" ref={elRef} aria-hidden="true">
                <div className="rk-swing" ref={swingRef}>
                    <svg width="27" height="52" style={{ left: -13.5 }}>
                        <circle cx="13.5" cy="3" r="3" fill="none" stroke="#8a8a8a" strokeWidth="1.4" />
                        <line x1="13.5" y1="6" x2="13.5" y2="11" stroke="#8a8a8a" strokeWidth="1.4" />
                        <image href={BASE + "/media/pc-zine-charm@2x.png"} x="0.25" y="10" width="26.5" height="42" style={{ filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,.25))" }} />
                    </svg>
                </div>
            </div>
        )
    }

    return (
        <div id="rk-charm" ref={elRef} aria-hidden="true">
            <div className="rk-swing" ref={swingRef}>
                <svg width="27.73" height="46">
                    <circle cx="13.87" cy="3" r="3" fill="none" stroke="#cfcfcf" strokeWidth="1.4" />
                    <line x1="13.87" y1="6" x2="13.87" y2="10" stroke="#cfcfcf" strokeWidth="1.4" />
                    <g transform="translate(6 10) scale(0.06961)">
                        <path ref={markRef} fillRule="evenodd" fill="#f9432a" stroke="rgba(0,0,0,.35)" strokeWidth="10" d={LOGO_PATH} />
                    </g>
                </svg>
            </div>
        </div>
    )
}
