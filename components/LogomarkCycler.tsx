"use client"

// Ported from the Framer code file LogomarkCycler.tsx.

import * as React from "react"
import { LOGO_PATH as D, LOGO_VIEWBOX as VB } from "@/lib/logomark"

const DEFAULT_COLORS = [
    ["cadmium red", "#f9432a"], ["acid yellow", "#e0e722"], ["clover", "#00af66"], ["nimbus blue", "#a7c6ed"],
    ["chet blue", "#307fe2"], ["soba", "#af95d3"], ["coca cola", "#6a2c3e"], ["infrared", "#ff6720"],
    ["yellow gold", "#d4af37"], ["cody green", "#d5eb5f"], ["bubble blue", "#59cbe8"], ["lobster blue", "#005776"],
    ["grape", "#24135f"], ["retba pink", "#f4a6d7"], ["flame", "#f4512c"], ["silver", "#c0c0c0"],
    ["black black", "#000000"],
].map(([name, color]) => ({ name, color }))

type Swatch = { name: string; color: string }

interface Props {
    colors?: Swatch[]
    interval?: number
    markHeight?: number
    dotHeight?: number
    activeDotHeight?: number
    dotGap?: number
    fontFamily?: string
    fontSize?: number
    nameColor?: string
    countColor?: string
    outlineDark?: boolean
    outlineColor?: string
    style?: React.CSSProperties
}

function luminance(c: string) {
    const m = /^#?([0-9a-f]{6})$/i.exec((c || "").trim())
    if (!m) {
        const r = /rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/i.exec(c || "")
        if (!r) return 0.5
        return (0.2126 * +r[1] + 0.7152 * +r[2] + 0.0722 * +r[3]) / 255
    }
    const n = parseInt(m[1], 16)
    return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255
}

export default function LogomarkCycler(props: Props) {
    const {
        colors,
        interval = 1,
        markHeight = 300,
        dotHeight = 22,
        activeDotHeight = 30,
        dotGap = 8,
        fontFamily = "Neue Haas Unica Pro",
        fontSize = 14,
        nameColor = "#f3f3f3",
        countColor = "#a3a3a3",
        outlineDark = true,
        outlineColor = "rgba(255,255,255,0.55)",
        style,
    } = props
    const list: Swatch[] = colors && colors.length ? colors : DEFAULT_COLORS
    const n = list.length
    const [i, setI] = React.useState(0)
    const [paused, setPaused] = React.useState(false)
    const [tick, setTick] = React.useState(0)

    React.useEffect(() => {
        if (paused || n < 2) return
        const t = window.setTimeout(() => setI((k) => (k + 1) % n), Math.max(0.2, interval) * 1000)
        return () => window.clearTimeout(t)
    }, [i, paused, interval, n, tick])

    const cur = list[Math.min(i, n - 1)] || DEFAULT_COLORS[0]

    // share the current colour with the page (the a-ok keyring cursor listens for it)
    React.useEffect(() => {
        ;(window as any).__rkMarkColor = cur.color
        window.dispatchEvent(new CustomEvent("rk-mark-color", { detail: cur.color }))
    }, [cur.color])
    const low = (c: string) => outlineDark && luminance(c) < 0.12
    const font = '"' + fontFamily + '", "Inter", "Helvetica Neue", Arial, sans-serif'
    const ease = "cubic-bezier(.4,0,.2,1)"
    const markW = (markHeight * 226) / 431

    const go = (k: number) => {
        setI(((k % n) + n) % n)
        setTick((t) => t + 1)
    }

    return (
        <div style={{ ...style, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: font, userSelect: "none" }}>
            <div
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onClick={() => go(i + 1)}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}
            >
                <svg
                    viewBox={VB}
                    width={markW}
                    height={markHeight}
                    role="img"
                    aria-label={"a-ok logomark in " + cur.name}
                    style={{ display: "block", overflow: "visible", filter: low(cur.color) ? "drop-shadow(0 0 1px " + outlineColor + ")" : "none", transition: "filter .5s" }}
                >
                    <path fillRule="evenodd" d={D} style={{ fill: cur.color, transition: "fill .55s " + ease }} />
                </svg>
                <div
                    aria-live="polite"
                    style={{ marginTop: 28, height: 20, display: "flex", gap: 10, alignItems: "baseline", justifyContent: "center", fontSize, lineHeight: "20px", whiteSpace: "nowrap" }}
                >
                    <span style={{ fontWeight: 700, color: nameColor }}>{cur.name}</span>
                    <span style={{ fontWeight: 400, color: countColor, fontVariantNumeric: "tabular-nums" }}>
                        {String(i + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0")}
                    </span>
                </div>
            </div>
            <div
                role="group"
                aria-label="colourways"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                style={{ marginTop: 22, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", height: activeDotHeight + 8 }}
            >
                {list.map((s, k) => (
                    <Dot
                        key={k}
                        s={s}
                        active={k === i}
                        h={k === i ? activeDotHeight : dotHeight}
                        pad={dotGap / 2}
                        outline={low(s.color) ? outlineColor : ""}
                        ease={ease}
                        onPick={() => go(k)}
                        onFocus={() => {
                            go(k)
                            setPaused(true)
                        }}
                        onBlur={() => setPaused(false)}
                    />
                ))}
            </div>
        </div>
    )
}

function Dot(p: {
    s: Swatch
    active: boolean
    h: number
    pad: number
    outline: string
    ease: string
    onPick: () => void
    onFocus: () => void
    onBlur: () => void
}) {
    const [hover, setHover] = React.useState(false)
    return (
        <button
            aria-label={p.s.name}
            aria-current={p.active}
            onMouseEnter={() => {
                setHover(true)
                p.onPick()
            }}
            onMouseLeave={() => setHover(false)}
            onClick={p.onPick}
            onFocus={p.onFocus}
            onBlur={p.onBlur}
            style={{ all: "unset", cursor: "pointer", padding: "0 " + p.pad + "px", height: "100%", display: "grid", placeItems: "center" } as React.CSSProperties}
        >
            <svg
                viewBox={VB}
                height={p.h}
                width={(p.h * 226) / 431}
                aria-hidden="true"
                style={{
                    display: "block",
                    overflow: "visible",
                    transform: hover && !p.active ? "translateY(-2px)" : "none",
                    transition: "height .3s " + p.ease + ", width .3s " + p.ease + ", transform .2s",
                    filter: p.outline ? "drop-shadow(0 0 .6px " + p.outline + ")" : "none",
                }}
            >
                <path fillRule="evenodd" d={D} fill={p.s.color} />
            </svg>
        </button>
    )
}
