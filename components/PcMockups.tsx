// Stand-in mockups for the Print Commons "in use" section, drawn in CSS from the brand parts
// (P glyph, wordmark, CMYK + green). They show where real mockups go and roughly what each proves.
// Swap each one for a photographed print or a proper mockup image when those exist.

import { m } from "@/lib/media"

export const PC = { blue: "rgb(65, 104, 255)", pink: "rgb(255, 104, 140)", yellow: "rgb(255, 245, 95)", green: "rgb(94, 224, 122)", black: "rgb(13, 13, 13)", paper: "#fbfaf6" }

const mono: React.CSSProperties = { fontFamily: "var(--font-mono)", fontWeight: 700, lineHeight: 1 }
const hl = (bg: string, color = "#000"): React.CSSProperties => ({ background: bg, color, padding: "0 0.12em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" })

/** One A5 zine cover. */
export function ZineCover({ bg, issue, title, dark = false }: { bg: string; issue: string; title: string; dark?: boolean }) {
    const ink = dark ? "#fff" : "#000"
    return (
        <div style={{ aspectRatio: "1 / 1.414", background: bg, color: ink, position: "relative", padding: "7%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "4px 6px 0 rgba(0,0,0,0.12)", containerType: "inline-size" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ ...mono, fontSize: "9cqw" }}>print<br />commons</span>
                <span style={{ ...mono, fontSize: "9cqw" }}>no.{issue}</span>
            </div>
            <img src={"/media/pc-fold-p.png"} alt="" style={{ width: "42%", alignSelf: "flex-start", filter: dark ? "invert(1)" : undefined }} />
            <span style={{ fontWeight: 700, fontSize: "11cqw", lineHeight: 1.35, textTransform: "uppercase" }}>
                <span style={hl(dark ? "#fff" : "#000", dark ? "#000" : bg)}>{title}</span>
            </span>
        </div>
    )
}

/** A2 open-call poster in the highlighted-type style from the brief. */
export function Poster() {
    return (
        <div style={{ aspectRatio: "1 / 1.414", background: PC.paper, padding: "7%", display: "flex", flexDirection: "column", justifyContent: "space-between", containerType: "inline-size", boxShadow: "4px 6px 0 rgba(0,0,0,0.12)" }}>
            <span style={{ fontWeight: 700, fontSize: "11.5cqw", lineHeight: 1.4, textTransform: "uppercase" }}>
                <span style={hl(PC.pink)}>Open call</span> <span style={hl(PC.blue, "#fff")}>for zines,</span> <span style={hl(PC.yellow)}>comics</span> and <span style={hl(PC.green)}>printed</span> experiments
            </span>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <span style={{ ...mono, fontSize: "4.5cqw", lineHeight: 1.3 }}>submit by 15.01<br />printcommons.press</span>
                <img src={m("VqnNe7MKtYpr606vfEvICP5Nhs.svg")} alt="" style={{ width: "38%" }} />
            </div>
        </div>
    )
}

/** Tote bag with the blue wordmark. */
export function Tote() {
    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: "46%", aspectRatio: "2 / 1", border: "10px solid #d9d2c0", borderBottom: "none", borderRadius: "999px 999px 0 0", marginBottom: -4 }} />
            <div style={{ width: "100%", aspectRatio: "1 / 1.08", background: "#e8e1cf", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "4px 6px 0 rgba(0,0,0,0.12)" }}>
                <img src={m("MxZX0D8vuBf4PlNnIusGE6MMU.svg")} alt="" style={{ width: "62%" }} />
            </div>
        </div>
    )
}

/** Sticker sheet with the P and C marks. */
export function Stickers() {
    const dot = (bg: string, glyph: "p" | "c", invert = false) => (
        <div style={{ aspectRatio: "1", borderRadius: "50%", background: bg, border: "3px solid #fff", outline: "1px solid rgba(0,0,0,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={glyph === "p" ? "/media/pc-fold-p.png" : "/media/pc-glyph-c.png"} alt="" style={{ height: "55%", filter: invert ? "invert(1)" : undefined }} />
        </div>
    )
    return (
        <div style={{ aspectRatio: "1 / 1.1", background: "#fff", padding: "9%", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8%", alignContent: "center", boxShadow: "4px 6px 0 rgba(0,0,0,0.12)" }}>
            {dot(PC.blue, "p", true)}{dot(PC.yellow, "c")}{dot(PC.pink, "p")}
            {dot(PC.black, "c", true)}{dot(PC.green, "p")}{dot(PC.blue, "c", true)}
        </div>
    )
}

/** 3 x 3 Instagram grid. */
export function Social() {
    const tiles: [string, string, boolean][] = [
        [PC.blue, "issue 04 out now", true], [PC.yellow, "open call", false], [PC.black, "riso night", true],
        [PC.pink, "zine fair sat 12", false], [PC.green, "how we fold", false], [PC.blue, "new stockist", true],
        [PC.black, "a human made this", true], [PC.pink, "workshop", false], [PC.yellow, "issue 05 soon", false],
    ]
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4, background: "#fff", padding: 4, boxShadow: "4px 6px 0 rgba(0,0,0,0.12)" }}>
            {tiles.map(([bg, t, dark], i) => (
                <div key={i} style={{ aspectRatio: "1", background: bg, color: dark ? "#fff" : "#000", padding: "8%", display: "flex", alignItems: "flex-end", containerType: "inline-size" }}>
                    <span style={{ ...mono, fontSize: "13cqw", lineHeight: 1.1 }}>{t}</span>
                </div>
            ))}
        </div>
    )
}
