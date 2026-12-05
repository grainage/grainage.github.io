"use client"

import { useEffect, useRef } from "react"
import { Label } from "./Project"
import s from "./LifafaResearch.module.css"

// Research for lifafa, drawn live in the site style. Positions come from the original sketches.

type Chip = { x: number; y: number; t: string }
type Word = { x: number; y: number; t: string; size: number; ring?: boolean }

const TP = { w: 1626, h: 817 }
const TP_WORDS: Word[] = [
    { x: 338, y: 205, t: "purchase", size: 4.3, ring: true },
    { x: 750, y: 330, t: "carry", size: 4.3, ring: true },
    { x: 957, y: 542, t: "use", size: 4.3 },
    { x: 1327, y: 437, t: "dispose", size: 4.3, ring: true },
]
type Group = { x: number; y: number; chips: string[]; indent?: number[] }
const TP_GROUPS: Group[] = [
    { x: 262, y: 262, chips: ["embarrassing 2 buy", "what if I need only 1?"], indent: [0, 18] },
    { x: 600, y: 392, chips: ["box gets crushed", "embarrassing 2 carry"], indent: [0, 14] },
    { x: 800, y: 616, chips: ["slow 2 open", "why am I fiddling with a box?", "which side is up?"], indent: [60, 0, 90] },
    { x: 1236, y: 498, chips: ["this is gross\n2 even hold", "I just want\n2 cuddle :(", "what if someone\nsees my trash?"], indent: [0, 40, 12] },
]

const IN = { w: 1525, h: 720, oy: 150 }
const IN_HEADS: Word[] = [
    { x: 105, y: 425, t: "1. stigma around sex\n    affects purchase directly", size: 2.35 },
    { x: 752, y: 212, t: "2. no standard way of carry", size: 2.35 },
    { x: 915, y: 592, t: "3. disposal? left for\n    the user to improvise", size: 2.35 },
]
const IN_GROUPS: Group[] = [
    { x: 150, y: 520, chips: ["78% sold at local pharmacies", "public setting, discretion counts!"], indent: [100, 0] },
    { x: 792, y: 258, chips: ["cool, dry, below 40°C, no heat or friction", "but “just in case” situation?\nput it in a wallet."], indent: [34, 0] },
    { x: 930, y: 692, chips: ["wrap it in tissue and bin it?", "proper disposal is important,\nwhy isn’t it aided?"], indent: [130, 0] },
]

const pct = (v: number, of: number) => (v / of) * 100 + "%"

function Draw({ d, w, h, oy = 0, dots }: { d: string; w: number; h: number; oy?: number; dots: [number, number, number, number] }) {
    return (
        <svg className={s.svg} viewBox={`0 ${oy} ${w} ${h}`} aria-hidden="true">
            <path className={s.blue} d={d} pathLength={1} />
            <circle className={s.dot} cx={dots[0]} cy={dots[1]} r={11} />
            <circle className={s.dot + " " + s.dotEnd} cx={dots[2]} cy={dots[3]} r={11} />
        </svg>
    )
}

export default function LifafaResearch() {
    const root = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const el = root.current
        if (!el) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.querySelectorAll("[data-draw]").forEach((n) => n.classList.add(s.in)); return }
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(s.in); io.unobserve(e.target) } }), { threshold: 0.25 })
        el.querySelectorAll("[data-draw]").forEach((n) => io.observe(n))
        return () => io.disconnect()
    }, [])

    return (
        <div ref={root} className={s.root}>
            {/* four touch points */}
            <figure className={s.fig}>
                <Label>the four touch points</Label>
            <div className={s.map + " " + s.desktop + " " + s.tp} data-draw style={{ aspectRatio: `${TP.w} / ${TP.h}` }}>
                <Draw w={TP.w} h={TP.h} dots={[175, 233, 1500, 427]}
                    d="M175,233 C128,282 120,345 178,392 C228,428 285,420 296,378 C306,338 268,332 236,346 C200,366 186,420 192,456 C200,492 300,500 360,490 C440,470 520,380 600,320 C680,265 780,255 850,265 C900,282 910,330 895,380 C880,450 850,520 880,580 C900,620 960,640 1010,620 C1060,580 1080,500 1075,420 C1085,340 1120,300 1160,290 C1195,332 1175,380 1140,370 C1118,350 1122,300 1172,282 C1260,270 1360,280 1430,305 C1490,340 1500,390 1500,427" />
                <svg className={s.svg} viewBox={`0 0 ${TP.w} ${TP.h}`} aria-hidden="true">
                    <path className={s.green} d="M505,186 L745,140 M720,120 L748,140 L722,166" />
                    <path className={s.green} d="M835,296 L868,166 M840,186 L868,166 L884,192" />
                    <path className={s.green} d="M1216,402 L992,166 M990,196 L992,166 L1022,172" />
                </svg>
                <p className={s.focus} style={{ left: pct(770, TP.w), top: pct(104, TP.h), fontSize: "2.6cqw" }}>focused areas</p>
                {TP_WORDS.map((w) => <p key={w.t} className={s.word + (w.ring ? " " + s.ringBig : "")} style={{ left: pct(w.x, TP.w), top: pct(w.y, TP.h), fontSize: w.size + "cqw" }}>{w.t}</p>)}
                {TP_GROUPS.map((g) => <div key={g.chips[0]} className={s.group} style={{ left: pct(g.x, TP.w), top: pct(g.y, TP.h), fontSize: "1.45cqw" }}>{g.chips.map((c, i) => <p key={c} className={s.chip} style={{ marginLeft: (g.indent?.[i] ?? 0) / TP.w * 100 + "cqw" }}>{c}</p>)}</div>)}
            </div>

            <div className={s.stack}>
                <p className={s.focusSm}>focused areas</p>
                {[
                    ["purchase", ["embarrassing 2 buy", "what if I need only 1?"], true],
                    ["carry", ["box gets crushed", "embarrassing 2 carry"], true],
                    ["use", ["slow 2 open", "why am I fiddling with a box?", "which side is up?"], false],
                    ["dispose", ["this is gross 2 even hold", "I just want 2 cuddle :(", "what if someone sees my trash?"], true],
                ].map(([t, cs, focus]) => (
                    <div key={t as string} className={s.block}>
                        <p className={s.wordSm + (focus ? " " + s.ring : "")}>{t as string}</p>
                        {(cs as string[]).map((c) => <p key={c} className={s.chipSm}>{c}</p>)}
                    </div>
                ))}
            </div>

            </figure>

            {/* what the research found */}
            <figure className={s.fig}>
                <Label>secondary research insights</Label>
            <div className={s.map + " " + s.desktop + " " + s.ins} data-draw style={{ aspectRatio: `${IN.w} / ${IN.h}` }}>
                <Draw w={IN.w} h={IN.h} oy={IN.oy} dots={[125, 392, 1372, 850]}
                    d="M125,392 C88,440 82,525 150,535 C230,546 300,500 352,500 C430,500 500,545 545,572 C610,602 665,585 695,520 C720,450 692,400 700,320 C705,230 780,150 900,130 C1100,100 1300,135 1400,190 C1440,240 1428,330 1385,385 C1320,450 1140,470 1020,505 C920,535 872,590 880,665 C890,780 1000,800 1100,812 C1200,825 1290,838 1372,850" />
                {IN_HEADS.map((w) => <p key={w.t} className={s.head} style={{ left: pct(w.x, IN.w), top: pct(w.y - IN.oy, IN.h), fontSize: w.size + "cqw" }}>{w.t}</p>)}
                {IN_GROUPS.map((g) => <div key={g.chips[0]} className={s.group} style={{ left: pct(g.x, IN.w), top: pct(g.y - IN.oy, IN.h), fontSize: "1.4cqw" }}>{g.chips.map((c, i) => <p key={c} className={s.chip} style={{ marginLeft: (g.indent?.[i] ?? 0) / IN.w * 100 + "cqw" }}>{c}</p>)}</div>)}
            </div>

            <div className={s.stack}>
                {[
                    ["1. stigma around sex affects purchase directly", ["78% sold at local pharmacies", "public setting, discretion counts!"]],
                    ["2. no standard way of carry", ["cool, dry, below 40°C, no heat or friction", "but “just in case” situation? put it in a wallet."]],
                    ["3. disposal? left for the user to improvise", ["wrap it in tissue and bin it?", "proper disposal is important, why isn’t it aided?"]],
                ].map(([t, cs]) => (
                    <div key={t as string} className={s.block}>
                        <p className={s.headSm}>{t as string}</p>
                        {(cs as string[]).map((c) => <p key={c} className={s.chipSm}>{c}</p>)}
                    </div>
                ))}
            </div>
            </figure>
        </div>
    )
}
