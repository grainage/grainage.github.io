import { C, Info, Pic, ProjectPage } from "@/components/Project"
import { m } from "@/lib/media"
import CharmCursor from "@/components/CharmCursor"
import PcFoldHero from "@/components/PcFoldHero"
import { PC, Poster, Social, Stickers, Tote, ZineCover } from "@/components/PcMockups"
import s from "../project.module.css"

export const metadata = { title: "Print Commons" }

const wrap: React.CSSProperties = { width: "100%", maxWidth: 1692, padding: "0 var(--side)", margin: "0 auto" }

/** Numbered chapter heading, left-aligned, with one or two lines of reasoning. */
function Chapter({ n, title, note }: { n: string; title: string; note?: string }) {
    return (
        <div style={{ ...wrap, display: "flex", gap: 24, alignItems: "baseline", flexWrap: "wrap", paddingTop: 96, paddingBottom: 32, borderTop: "1px solid rgba(13,13,13,0.15)" }}>
            <span className="mono-head" style={{ fontSize: 16, color: C.mid, width: 40 }}>{n}</span>
            <h2 className="big-head" style={{ fontWeight: 700, width: 280 }}>{title}</h2>
            {note && <p className="medium-head" style={{ maxWidth: 560, color: C.mid }}>{note}</p>}
        </div>
    )
}

/** Small sub-heading inside a chapter. */
function Sub({ children }: { children: React.ReactNode }) {
    return <div style={{ ...wrap, paddingTop: 56, paddingBottom: 20 }}><p className="scroll-label">{children}</p></div>
}

/** Caption under a picture. */
function Cap({ children }: { children: React.ReactNode }) {
    return <p style={{ fontSize: 14, lineHeight: 1.3, color: C.mid, marginTop: 10 }}>{children}</p>
}

export default function PrintCommons() {
    return (
        <ProjectPage light flush>
            <CharmCursor charm="zine" />
            <PcFoldHero />
            <Info
                title={"Print Commons -\nPublishing House"}
                desc="A small-scale publishing house focused on independent zines and experimental printed work. The vision is to promote independent voices and creative expression, with a mission to publish and distribute unique, self-expressive content for artists, designers, writers, and people from the creative community."
                descClass="medium-head"
                facts={["year\ntype\nrole", "2026\nvisual identity\nidentity, motion"]}
                extra={<p className="medium-head" style={{ maxWidth: 300, color: C.mid }}>An identity built from the fold of a one-sheet zine.</p>}
            />

            {/* 01 The idea */}
            <Chapter n="01" title="The idea" note="Every zine Print Commons makes can start as one sheet of paper, folded into eight panels. The logo is that sheet, caught mid-fold, so the mark is the product." />
            <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
                {["one sheet, eight panels", "the ends push in", "the pages wrap", "a zine, P on the cover"].map((t, i) => (
                    <div key={t}>
                        <img src={m(`pc-fold-step-${i + 1}.webp`)} alt={t} loading="lazy" style={{ width: "100%", aspectRatio: "1", background: "#fff" }} />
                        <Cap>{String(i + 1).padStart(2, "0")} {t}</Cap>
                    </div>
                ))}
            </div>

            {/* 02 Brief */}
            <Chapter n="02" title="Brief and pillars" note="A press for independent voices needs to feel hand-made and open, not corporate. Four pillars set the tone for every decision after this." />
            <div style={wrap}>
                <div className={s.row + " " + s.rowPhone} style={{ gap: "5.1%", alignItems: "flex-start", justifyContent: "flex-start" }}>
                    <Pic src="RlXLWLqSeVJV0eIOFLZFfDEGKY.svg" ratio={1.86} width="27.96%" contain />
                    <Pic src="D2K2kq6lE0CXgtemLOJYbyABhdY.svg" ratio={4.04} width="60.88%" contain />
                </div>
                <div style={{ display: "flex", justifyContent: "center", marginTop: 48 }}>
                    <Pic src="IUKRTdZ9qfXw0qXBlQRPeeU4Scw.png" ratio={2.42} width="72%" />
                </div>
            </div>

            {/* 03 Research */}
            <Chapter n="03" title="Moodboard" note="Rubber stamps, riso grain and hand-set type: marks that show a person made them. That idea, a human made this, became the brief for the logo and wordmark." />
            <div style={{ ...wrap, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <Pic src="K1Ayk53WFOJPzGk9TOOjRWz07s.png" ratio={7.73} width="52.6%" position="50% 16.9%" />
                <Pic src="tdS1iXToh8TKMjBp8C1RLaWUE98.png" ratio={1.42} width="93.5%" />
            </div>

            {/* 04 Exploration */}
            <Chapter n="04" title="Exploring the logomark" note="Routes tried: stacked type, a diamond-cut badge, P and C blocks, and the folded sheet. The fold won because it explains what the press does without words." />
            <div style={wrap}>
                <div className={s.row + " " + s.rowPhone} style={{ alignItems: "flex-start", gap: "3.4%" }}>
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
            </div>

            {/* 05 System */}
            <Chapter n="05" title="The system" note="One mark, one wordmark, CMYK colour. Everything is built to print cheaply on a riso or a photocopier." />
            <Sub>logomark and lockup</Sub>
            <div style={{ width: "100%", maxWidth: 1692, margin: "0 auto" }}>
                <div style={{ width: "100%", aspectRatio: "2.6", overflow: "hidden" }}>
                    <img src={m("713627lbdaHfxUuoQfE0T5xNqZ0.png")} alt="Final logomark and lockup proportions" loading="lazy" className="fill-img" style={{ objectPosition: "50% 30%" }} />
                </div>
            </div>
            <Sub>secondary mark</Sub>
            <div style={{ ...wrap, display: "flex", alignItems: "center", gap: 48, flexWrap: "wrap" }}>
                <Pic src="bXUSbmYicY89Eie9qhf6VpuwMU.png" ratio={525 / 383} width={420} contain />
                <p className="medium-head" style={{ maxWidth: 360, color: C.mid }}>P and C sit on opposite corners, so the mark reads as Print Commons and still works as a small stamp or sticker.</p>
            </div>
            <Sub>wordmark</Sub>
            <div style={{ ...wrap }}>
                <div className={s.row + " " + s.rowPhone} style={{ gap: "6%", justifyContent: "flex-start" }}>
                    <Pic src="VqnNe7MKtYpr606vfEvICP5Nhs.svg" ratio={2.13} width="40%" contain />
                    <Pic src="MxZX0D8vuBf4PlNnIusGE6MMU.svg" ratio={2.13} width="40%" contain />
                </div>
            </div>
            <Sub>typography</Sub>
            <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
                <div style={{ border: "1px dashed " + C.lesser, padding: 24 }}>
                    <p style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 56, lineHeight: 1 }}>Aa Pp Cc</p>
                    <Cap>Display / wordmark typeface. Name and a line on why go here.</Cap>
                </div>
                <div style={{ border: "1px dashed " + C.lesser, padding: 24 }}>
                    <p style={{ fontWeight: 700, fontSize: 56, lineHeight: 1, textTransform: "uppercase" }}>Aa 123</p>
                    <Cap>Headline / highlight typeface used in the brief and pillars. Name goes here.</Cap>
                </div>
            </div>
            <Sub>colour</Sub>
            <div style={{ width: "100%", maxWidth: 1692, margin: "0 auto" }}>
                <Pic src="kMV73QJppYgMxz6O2Pz83Eia3Y.png" ratio={1.89} />
                <div style={{ ...wrap, paddingTop: 40, paddingBottom: 12 }}><p className="scroll-label">extended palette</p></div>
                <Pic src="5bwtntyDhR24xEJqgEDAvV98.png" ratio={1.7} />
            </div>
            <Sub>black and white</Sub>
            <div style={{ width: "100%", aspectRatio: "2.82", overflow: "hidden", maxWidth: 1692, margin: "0 auto" }}>
                <img src={m("n4CF3ChyZwZBuSM1vewz9hn2BA.png")} alt="Black and white variations" loading="lazy" className="fill-img" />
            </div>

            {/* 06 In use */}
            <Chapter n="06" title="In use" note="The system across the things a small press actually makes. Preview: these are drawn stand-ins, to be replaced with real prints or mockup photos." />
            <Sub>zine series</Sub>
            <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24, padding: "0 var(--side)" }}>
                <ZineCover bg={PC.blue} issue="01" title="how we are" dark />
                <ZineCover bg={PC.pink} issue="02" title="what we are" />
                <ZineCover bg={PC.yellow} issue="03" title="what we make" />
                <ZineCover bg={PC.black} issue="04" title="a human made this" dark />
            </div>
            <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 40, marginTop: 64 }}>
                <div><Poster /><Cap>A2 open-call poster</Cap></div>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40 }}>
                    <div><Tote /><Cap>Tote bag</Cap></div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
                    <div><Stickers /><Cap>Sticker sheet, P and C marks</Cap></div>
                </div>
            </div>
            <Sub>social</Sub>
            <div style={{ ...wrap, display: "flex", justifyContent: "flex-start" }}>
                <div style={{ width: 520, maxWidth: "100%" }}><Social /><Cap>Instagram grid</Cap></div>
            </div>
            <div style={{ height: 120 }} />
        </ProjectPage>
    )
}
