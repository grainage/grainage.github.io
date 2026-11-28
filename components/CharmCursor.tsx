"use client"

// The a-ok keyring cursor, used on the Homer catalog page only.
// The mark hangs from a grey keyring, swings with horizontal movement, and takes the
// current colour of the LogomarkCycler on the page (it listens for "rk-mark-color").
// Only runs on devices with a real mouse; touch devices keep their normal behaviour.

import * as React from "react"
import { LOGO_PATH } from "@/lib/logomark"

const HOVER = 'a,button,[role="button"],[role="link"],[role="slider"],input,textarea,select,label,summary,[data-rk-hover]'

export default function CharmCursor() {
    const elRef = React.useRef<HTMLDivElement>(null)
    const swingRef = React.useRef<HTMLDivElement>(null)
    const markRef = React.useRef<SVGPathElement>(null)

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
