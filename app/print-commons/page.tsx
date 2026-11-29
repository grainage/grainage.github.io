import { C, Info, Label, Pic, ProjectPage } from "@/components/Project"
import CharmCursor from "@/components/CharmCursor"
import PcFoldHero from "@/components/PcFoldHero"
import s from "../project.module.css"

export const metadata = { title: "Print Commons" }

const ink = { color: C.black }

export default function PrintCommons() {
    return (
        <ProjectPage light flush>
            <CharmCursor charm="zine" />
            <PcFoldHero />
            <Info
                title={"Print Commons -\nPublishing House"}
                desc="A small publishing house for independent zines and experimental print, made by and for artists, designers and writers. I designed its identity: a folding-zine logomark, wordmark and print-inspired palette."
                descClass="medium-head"
                facts={["year\ntype", "2026\nvisual identity"]}
            />

            {/* Wordmarks */}
            <section className={s.row + " " + s.rowPhone} style={{ padding: "58px var(--side)", justifyContent: "center", gap: "14.6%" }}>
                <Pic src="VqnNe7MKtYpr606vfEvICP5Nhs.svg" ratio={2.22} width="31.32%" contain />
                <Pic src="MxZX0D8vuBf4PlNnIusGE6MMU.svg" ratio={2.27} width="32.03%" contain />
            </section>

            {/* Project brief */}
            <section className={s.col} style={{ gap: 15, padding: "13px var(--side) 30px" }}>
                <Label style={ink}>project brief</Label>
                <div className={s.row + " " + s.rowPhone} style={{ gap: "5.1%", alignItems: "flex-start" }}>
                    <Pic src="RlXLWLqSeVJV0eIOFLZFfDEGKY.svg" ratio={1.86} width="27.96%" contain />
                    <Pic src="D2K2kq6lE0CXgtemLOJYbyABhdY.svg" ratio={4.04} width="60.88%" contain />
                </div>
            </section>

            {/* Brand pillars */}
            <section className={s.col} style={{ paddingTop: 17 }}>
                <Label style={ink}>brand pillars</Label>
                <Pic src="IUKRTdZ9qfXw0qXBlQRPeeU4Scw.png" ratio={2.42} style={{ maxWidth: 1692 }} />
            </section>

            {/* Moodboard */}
            <section className={s.col} style={{ gap: 20, padding: "27px var(--side) 50px" }}>
                <Label style={ink}>moodboard</Label>
                <Pic src="K1Ayk53WFOJPzGk9TOOjRWz07s.png" ratio={7.73} width="52.6%" position="50% 16.9%" />
                <Pic src="tdS1iXToh8TKMjBp8C1RLaWUE98.png" ratio={1.42} width="93.5%" />
            </section>

            {/* Exploring logomark */}
            <section className={s.col} style={{ gap: 36, padding: "33px var(--side) 120px" }}>
                <Label style={ink}>exploring logomark</Label>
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
            </section>

            {/* Final wordmark */}
            <section className={s.col} style={{ gap: 13, padding: "10px var(--side) 56px" }}>
                <div className={s.row + " " + s.rowPhone} style={{ gap: "5%" }}>
                    <Pic src="VqnNe7MKtYpr606vfEvICP5Nhs.svg" ratio={2.13} width="24%" contain />
                    <Pic src="MxZX0D8vuBf4PlNnIusGE6MMU.svg" ratio={2.13} width="24%" contain />
                </div>
                <Label style={ink}>final wordmark</Label>
            </section>

            {/* Final logomark, lockup and secondary logomark. The first two share one size,
                a touch bigger than the secondary; every label sits the same 24px under its mark. */}
            <section className={s.col} style={{ gap: 96, padding: "56px var(--side) 72px" }}>
                <div style={{ width: "100%", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-start", gap: "64px 12%" }}>
                    <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 24, width: 360, maxWidth: "100%" }}>
                        <Pic src="pc-final-logomark.webp" ratio={1} alt="Print Commons final logomark" contain />
                        <Label style={ink}>final logomark</Label>
                    </figure>
                    <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 24, width: 489, maxWidth: "100%" }}>
                        <Pic src="pc-lockup-proportions.webp" ratio={725 / 534} alt="Print Commons lockup proportions, 1:1" contain />
                        <Label style={{ ...ink, width: "73.6%" }}>lockup proportions</Label>
                    </figure>
                </div>
                <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 24, width: 333, maxWidth: "100%" }}>
                    <Pic src="pc-secondary-logomark.webp" ratio={654 / 542} alt="Print Commons secondary logomark" contain />
                    <Label style={ink}>secondary logomark</Label>
                </figure>
            </section>

            {/* B&W variations */}
            {/* Same sizes as the logomarks above: 360px primary, 333px secondary */}
            <section className={s.col} style={{ background: "#0d0d0d", gap: 56, padding: "38px var(--side) 96px" }}>
                <Label style={{ color: C.white }}>b&amp;w variations</Label>
                <div style={{ width: "100%", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "64px 12%" }}>
                    <Pic src="pc-bw-logomark.webp" ratio={1} width={362} alt="Print Commons logomark, white on black" contain />
                    <Pic src="pc-bw-secondary.webp" ratio={576 / 479} width={338} alt="Print Commons secondary logomark, white on black" contain />
                </div>
            </section>

            {/* Brand colours */}
            <section className={s.col}>
                <div style={{ height: 50, display: "flex", alignItems: "center" }}><Label style={ink}>brand colors</Label></div>
                {/* Cyan, magenta, yellow and the extended "people" green in one row */}
                <Pic src="pc-brand-colors.webp" ratio={2048 / 948} alt="Brand colours: cyan, magenta, yellow, and people green over black" contain style={{ maxWidth: 1692 }} />
            </section>
        </ProjectPage>
    )
}
