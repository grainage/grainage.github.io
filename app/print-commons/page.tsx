import { C, Info, Label, Pic, ProjectPage } from "@/components/Project"
import CharmCursor from "@/components/CharmCursor"
import PcFoldHero from "@/components/PcFoldHero"
import PcWordmark from "@/components/PcWordmark"
import s from "../project.module.css"

export const metadata = { title: "Print Commons" }

const ink = { color: C.black }
const CAP = 16    // content to its caption
const GROUP = 64  // between marks inside one group
const SEC = 136   // between sections
const type = [
    { name: "Slight Chance Mono", family: "\"slight-chance-mono\", \"slight-chance\", ui-monospace, monospace", weight: 400,
      notes: ["primary · monospace for function", "derived from old tv broadcast fonts", "blobby interiors, angular exteriors"] },
    { name: "Acumin Variable", family: "\"acumin-variable\", \"acumin-pro\", sans-serif", weight: 700,
      notes: ["secondary · neo-grotesk super family", "holds up at display and small sizes", "widths and weights shift the tone"] },
]
const fig = { margin: 0, display: "flex", flexDirection: "column", gap: CAP, maxWidth: "100%" } as const

export default function PrintCommons() {
    return (
        <ProjectPage light flush>
            <CharmCursor charm="zine" />
            {/* Adobe Fonts web project: Slight Chance + Acumin Variable (typography section) */}
            <link rel="stylesheet" href="https://use.typekit.net/mmm4snp.css" precedence="default" />
            <PcFoldHero />
            <Info
                title={"Print Commons -\nPublishing House"}
                desc="A small publishing house for independent zines and experimental print, made by and for artists, designers and writers. I designed its identity: a folding-zine logomark, wordmark and print-inspired palette."
                descClass="medium-head"
                facts={["year\ntype", "2026\nvisual identity"]}
            />

            {/* Every caption sits CAP under its content; sections are SEC apart, so each label
                clearly belongs to what is above it (law of proximity). Marks inside one group are
                GROUP apart: further than a caption, closer than the next section. */}

            {/* Project brief */}
            <section className={s.col} style={{ gap: CAP, padding: `72px var(--side) ${SEC}px` }}>
                <div className={s.row + " " + s.rowPhone} style={{ gap: "5.1%", alignItems: "flex-start" }}>
                    <Pic src="RlXLWLqSeVJV0eIOFLZFfDEGKY.svg" ratio={1.86} width="27.96%" contain />
                    <Pic src="D2K2kq6lE0CXgtemLOJYbyABhdY.svg" ratio={4.04} width="60.88%" contain />
                </div>
                <Label style={ink}>project brief</Label>
            </section>

            {/* Brand pillars */}
            <section className={s.col} style={{ gap: CAP, paddingBottom: SEC }}>
                <Pic src="pc-brand-pillars.webp" ratio={2048 / 720} alt="Brand pillars: artistic voice, autonomy, community, experimentation" contain style={{ maxWidth: 1692 }} />
                <Label style={ink}>brand pillars</Label>
            </section>

            {/* Moodboard */}
            <section className={s.col} style={{ gap: CAP, padding: `0 var(--side) ${SEC}px` }}>
                {/* Sized so the quote, the board and the caption fit in one screen:
                    images are 0.726 x this width tall, plus ~150px for nav, gaps and caption. */}
                <div className={s.col} style={{ gap: 20, width: "min(100%, calc((100svh - 150px) / 0.726))" }}>
                    <Pic src="K1Ayk53WFOJPzGk9TOOjRWz07s.png" ratio={7.73} width="52.6%" position="50% 16.9%" />
                    <Pic src="tdS1iXToh8TKMjBp8C1RLaWUE98.png" ratio={1.42} width="93.5%" />
                </div>
                <Label style={ink}>moodboard</Label>
            </section>

            {/* Exploring logomark */}
            <section className={s.col} style={{ gap: CAP, padding: `0 var(--side) ${SEC}px` }}>
                <div className={s.row + " " + s.rowPhone} style={{ alignItems: "flex-start", gap: "3.4%", width: "72%", maxWidth: 1220 }}>
                    <div style={{ width: "32.15%", display: "flex", flexDirection: "column", gap: 3 }}>
                        <Pic src="QzCWXgWdGtdPQh9XOWRcwUR2PY.svg" ratio={1.14} width="84%" contain />
                        <Pic src="42WyHC8ZhTjTg1NJyurOBQIiM0.svg" ratio={2.38} contain />
                        <div style={{ height: 43 }} />
                        <Pic src="NoHHsnTpiSDpXZAdZmN1jiTHc8.svg" ratio={1.98} contain />
                    </div>
                    <div style={{ width: "57.92%", paddingTop: 19, display: "flex", flexDirection: "column" }}>
                        <Pic src="Q6phzpEoSEKP4OFjmncjQqjRlGg.svg" ratio={3.76} width="99%" contain />
                        <Pic src="iM3lF3rpEwNGOcR30bMi6EMLss.svg" ratio={1.32} contain />
                    </div>
                </div>
                <Label style={ink}>exploring logomark</Label>
            </section>

            {/* Final wordmark: one mark; blue blocks slide in from both screen edges */}
            <section className={s.col} style={{ gap: CAP, paddingBottom: SEC, overflow: "hidden" }}>
                <PcWordmark width="32%" />
                <Label style={ink}>final wordmark</Label>
            </section>

            {/* Final logomark, lockup and secondary logomark: one group. The first two share one
                size, a touch bigger than the secondary. */}
            <section className={s.col} style={{ gap: GROUP, padding: `0 var(--side) ${SEC}px`, overflowX: "clip" }}>
                <div style={{ width: "100%", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-start", gap: `${GROUP}px 12%` }}>
                    <figure style={{ ...fig, width: 360 }}>
                        <Pic src="pc-final-logomark.webp" ratio={1} alt="Print Commons final logomark" contain />
                        <Label style={ink}>final logomark</Label>
                    </figure>
                    {/* Construction: grey guides on the four equal panels (x) and the two rows,
                        drawn over the mark and running a little past it. */}
                    <figure style={{ ...fig, width: 360, maxWidth: "80%" }}>
                        <div style={{ position: "relative", width: "100%", aspectRatio: "1" }}>
                            <svg viewBox="0 0 720 720" aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
                                <g stroke={C.lesser}>
                                    {[6, 182.5, 359.5, 536.5, 713].map(x => <line key={x} x1={x} y1={-64} x2={x} y2={736} vectorEffect="non-scaling-stroke" strokeWidth={1} />)}
                                    {[3, 46, 299, 551, 716].map(y => <line key={y} x1={-64} y1={y} x2={784} y2={y} vectorEffect="non-scaling-stroke" strokeWidth={1} />)}
                                </g>
                                <g fill={C.mid} fontFamily="var(--font-mono), ui-monospace, monospace" fontSize={22}>
                                    {[94, 271, 448, 625].map(x => <text key={x} x={x} y={-28} textAnchor="middle">x</text>)}
                                    <text x={740} y={180}>1.43x</text>
                                    <text x={740} y={433}>1.43x</text>
                                </g>
                            </svg>
                            {/* Mark sits on top, so the guides show only in the gaps around it */}
                            <img src="/media/pc-final-logomark.webp" alt="Print Commons logomark construction grid" loading="lazy" style={{ width: "100%", height: "100%", display: "block", position: "relative" }} />
                        </div>
                        <Label style={ink}>construction</Label>
                    </figure>
                </div>
                <figure style={{ ...fig, width: 333 }}>
                    <Pic src="pc-secondary-logomark.webp" ratio={654 / 542} alt="Print Commons secondary logomark" contain />
                    <Label style={ink}>secondary logomark</Label>
                </figure>
            </section>

            {/* B&W variations: same sizes as the logomarks above */}
            <section className={s.col} style={{ background: "#0d0d0d", gap: CAP, padding: "96px var(--side)" }}>
                {/* Optical alignment: the P/C mark centres on the folded grid of the main mark,
                    not on its whole box (the wordmark under the grid would pull it down). */}
                <div style={{ width: "100%", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-start", gap: `${GROUP}px 12%` }}>
                    <Pic src="pc-bw-logomark.webp" ratio={1} width={362} alt="Print Commons logomark, white on black" contain />
                    <Pic src="pc-bw-secondary.webp" ratio={576 / 479} width={338} alt="Print Commons secondary logomark, white on black" contain style={{ marginTop: 10 }} />
                </div>
                <Label style={{ color: C.white }}>b&amp;w variations</Label>
            </section>

            {/* Brand colours: cyan, magenta, yellow and the extended "people" green in one row */}
            <section className={s.col} style={{ gap: CAP, padding: `96px 0 ${SEC}px` }}>
                <Pic src="pc-brand-colors.webp" ratio={2048 / 948} alt="Brand colours: cyan, magenta, yellow, and people green over black" contain style={{ maxWidth: 1692 }} />
                <Label style={ink}>brand colors</Label>
            </section>

            {/* Typography: specimen pair, set in the real faces from the Adobe Fonts kit above. */}
            <section className={s.col} style={{ gap: CAP, padding: `0 var(--side) ${SEC}px` }}>
                {/* Two equal columns, each as wide as the wider specimen, so the gap between them
                    lands on the page centre and the caption reads as centred under the pair. */}
                <div className={s.pair} style={{ columnGap: "clamp(64px, 9vw, 160px)" }}>
                    {type.map(f => (
                        <div key={f.name} style={{ minWidth: 0, color: C.black, fontFamily: f.family, fontWeight: f.weight }}>
                            <div style={{ fontSize: "clamp(120px, 14vw, 200px)", lineHeight: 0.9 }}>Aa</div>
                            <div style={{ fontSize: "clamp(28px, 2.8vw, 40px)", lineHeight: 1.1, marginTop: 24 }}>{f.name}</div>
                            <div style={{ fontSize: 18, lineHeight: 1.6, fontWeight: 400, marginTop: 20, overflowWrap: "anywhere" }}>
                                ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 !?&amp;*#@
                            </div>
                            <p style={{ font: "400 15px/1.5 var(--font-unica)", color: C.mid, marginTop: 24 }}>
                                {f.notes.map(n => <span key={n} style={{ display: "block" }}>{n}</span>)}
                            </p>
                        </div>
                    ))}
                </div>
                <Label style={ink}>typography</Label>
            </section>
        </ProjectPage>
    )
}
