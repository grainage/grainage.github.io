// Print Commons typography section, in the brief/pillars style: words on tight brand-colour
// blocks, black number tabs with mono digits. Fonts come from the Adobe Fonts kit
// linked on the page (Slight Chance Mono, Acumin Variable).
import type { CSSProperties, ReactNode } from "react"

export const MONO = "\"slight-chance-mono\", \"slight-chance\", ui-monospace, monospace"
export const SANS = "\"acumin-variable\", \"acumin-pro\", sans-serif"
const K = { blue: "#4069ff", pink: "#ff638e", yellow: "#fff764", green: "#57e27c", black: "#0d0d0d", white: "#fff" }

// A word on a tight colour block, like the brief.
function Hl({ bg, fg = K.black, children, style }: { bg: string; fg?: string; children: ReactNode; style?: CSSProperties }) {
    return <span style={{ background: bg, color: fg, padding: "0 .12em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", ...style }}>{children}</span>
}
// Black tab with a white mono number, like the pillars.
function Num({ n, size = 28 }: { n: number; size?: number }) {
    return <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", background: K.black, color: K.white, fontFamily: MONO, fontSize: size, lineHeight: 1, padding: ".12em .18em", marginRight: ".18em" }}>{n}.</span>
}

const faces = [
    { name: "slight chance mono", role: "primary", family: MONO, weight: 400, bg: K.yellow, fg: K.black,
      notes: [["monospace", K.pink, K.black, " for function"], ["derived from ", K.green, K.black, "old tv broadcast fonts", true], ["blobby interiors, ", K.blue, K.white, "angular exteriors", true]] },
    { name: "acumin variable", role: "secondary", family: SANS, weight: 700, bg: K.blue, fg: K.white,
      notes: [["neo-grotesk ", K.yellow, K.black, "super family", true], ["holds up at ", K.pink, K.black, "every size", true], ["widths and weights ", K.green, K.black, "shift the tone", true]] },
] as const

function Notes({ notes }: { notes: readonly (readonly (string | boolean)[])[] }) {
    return (
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 20, lineHeight: 1.45, marginTop: 24 }}>
            {notes.map((n, i) => {
                const [a, bg, fg, b, after] = n as [string, string, string, string, boolean?]
                return <div key={i}>{after ? <>{a}<Hl bg={bg} fg={fg}>{b}</Hl></> : <><Hl bg={bg} fg={fg}>{a}</Hl>{b}</>}</div>
            })}
        </div>
    )
}

const chars = <>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 !?&amp;*#@</>

/** A: the specimen pair, dressed in the brief's language: numbered tabs, highlighted names and notes. */
export function TypeA({ pairClass }: { pairClass: string }) {
    return (
        <div className={pairClass} style={{ columnGap: "clamp(64px, 9vw, 160px)" }}>
            {faces.map((f, i) => (
                <div key={f.name} style={{ minWidth: 0, color: K.black }}>
                    <div style={{ fontFamily: f.family, fontWeight: f.weight, fontSize: "clamp(120px, 14vw, 200px)", lineHeight: .9 }}>Aa</div>
                    <div style={{ marginTop: 28, fontSize: "clamp(26px, 2.6vw, 38px)", lineHeight: 1.15, display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                        <Num n={i + 1} size={26} />
                        <Hl bg={f.bg} fg={f.fg} style={{ fontFamily: f.family, fontWeight: f.weight, textTransform: "uppercase" }}>{f.name}</Hl>
                    </div>
                    <div style={{ fontFamily: f.family, fontWeight: 400, fontSize: 18, lineHeight: 1.6, marginTop: 20, overflowWrap: "anywhere" }}>{chars}</div>
                    <Notes notes={f.notes} />
                </div>
            ))}
        </div>
    )
}
