"use client"

// Page cursors. Only "zine" still hangs from a keyring and swings; the others track the pointer exactly.
// - "aok": the a-ok mark as a plain pointer, tip is the point (Homer catalog page). It takes the
//   current colour of the LogomarkCycler on the page (it listens for "rk-mark-color").
// - "zine": the little folded Print Commons zine with the P on its cover (unused for now).
// - "reg": a printer's registration mark over a dot of brand ink (Print Commons page). No keyring
//   and no swing: the centre of the target is the point. The ink overprints (multiply) so text
//   shows through it; over anything clickable it spreads into a blot, and each click steps it to
//   the next brand colour while a plate slips off register for a moment.
// Only runs on devices with a real mouse; touch devices keep their normal behaviour.

import * as React from "react"
import { LOGO_PATH } from "@/lib/logomark"

// Print Commons brand inks, in the order a click steps through them. Pink first: blue would vanish on the blue hero.
const INKS = ["#ff638e", "#4069ff", "#57e27c", "#fff764"]

const HOVER = 'a,button,[role="button"],[role="link"],[role="slider"],input,textarea,select,label,summary,[data-rk-hover]'

export default function CharmCursor({ charm = "aok" }: { charm?: "aok" | "zine" | "reg" }) {
    const elRef = React.useRef<HTMLDivElement>(null)
    const swingRef = React.useRef<HTMLDivElement>(null)
    const markRef = React.useRef<SVGPathElement>(null)
    const inkRef = React.useRef<HTMLDivElement>(null)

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
        const still = charm !== "zine"
        const ink = inkRef.current
        let inkIdx = 0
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
            if (reduce || still) { ang = 0; av = 0 }
            el.style.transform = "translate3d(" + mx + "px," + my + "px,0)"
            if (ink) {
                ink.style.transform = el.style.transform
                ink.classList.toggle("rk-h", hover)
                ink.classList.toggle("rk-d", down)
            }
            if (still) {
                el.classList.toggle("rk-h", hover)
                el.classList.toggle("rk-d", down)
            } else {
                swing.style.transform = "rotate(" + ang + "rad) scale(" + (down ? 0.9 : hover ? 1.2 : 1) + ")"
            }
            if (Math.abs(av) > 0.0005 || Math.abs(ang) > 0.0005 || vx !== 0) raf = requestAnimationFrame(tick)
            else running = false
        }
        const wake = () => { if (!running) { running = true; raf = requestAnimationFrame(tick) } }

        const onMove = (e: PointerEvent) => {
            if (e.pointerType && e.pointerType !== "mouse") return
            mx = e.clientX; my = e.clientY
            el.classList.add("rk-on")
            ink?.classList.add("rk-on")
            const t = e.target as Element | null
            hover = !!(t && t.closest && t.closest(HOVER))
            wake()
        }
        const onDown = (e: PointerEvent) => {
            if (e.pointerType && e.pointerType !== "mouse") return
            down = true
            if (!still) kick = (Math.random() < 0.5 ? -1 : 1) * 0.35
            if (ink) {
                inkIdx = (inkIdx + 1) % INKS.length
                ink.style.setProperty("--rk-ink", INKS[inkIdx])
            }
            wake()
        }
        const onUp = () => { down = false; wake() }
        const off = () => { el.classList.remove("rk-on"); ink?.classList.remove("rk-on") }
        const onOut = (e: MouseEvent) => { if (!e.relatedTarget) off() }
        const onBlur = off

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
    }, [charm])

    if (charm === "reg") {
        return (
            <>
            {/* ink sits in its own layer so it can multiply with the page underneath */}
            <div id="rk-ink" ref={inkRef} aria-hidden="true"><div className="rk-dot" /></div>
            <div id="rk-charm" className="rk-reg" ref={elRef} aria-hidden="true">
                <div className="rk-swing" ref={swingRef}>
                    <svg width="28" height="28" viewBox="-14 -14 28 28">
                        <g className="rk-ghost">
                            <circle r="6.5" fill="none" strokeWidth="1.3" />
                            <path d="M-11 0H11M0-11V11" strokeWidth="1.3" />
                        </g>
                        <circle className="rk-ring" r="6.5" />
                        <path className="rk-x" d="M-11 0H11M0-11V11" />
                    </svg>
                </div>
            </div>
            </>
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
                        <image href="/media/pc-zine-charm@2x.png" x="0.25" y="10" width="26.5" height="42" style={{ filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,.25))" }} />
                    </svg>
                </div>
            </div>
        )
    }

    return (
        <div id="rk-charm" className="rk-aok" ref={elRef} aria-hidden="true">
            <div className="rk-swing" ref={swingRef}>
                <svg width="14" height="26.7" viewBox="0 0 226 431">
                    <path ref={markRef} fillRule="evenodd" fill="#f9432a" stroke="rgba(0,0,0,.35)" strokeWidth="12" d={LOGO_PATH} />
                </svg>
            </div>
        </div>
    )
}
