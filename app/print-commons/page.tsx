import { C, Hero, Info, Label, Pic, ProjectPage } from "@/components/Project"
import { m } from "@/lib/media"
import CharmCursor from "@/components/CharmCursor"
import s from "../project.module.css"

export const metadata = { title: "Print Commons" }

const ink = { color: C.black }

export default function PrintCommons() {
    return (
        <ProjectPage light flush>
            <CharmCursor charm="zine" />
            <Hero src="OGK1IK9gsJygo4vrbjdUZmH1SF4.jpg" ratio={1.57} alt="Print Commons" />
            <Info
                title={"Print Commons -\nPublishing House"}
                desc="A small-scale publishing house focused on independent zines and experimental printed work. The vision is to promote independent voices and creative expression, with a mission to publish and distribute unique, self-expressive content for artists, designers, writers, and people from the creative community."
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
            <section className={s.col} style={{ gap: 36, padding: "33px var(--side) 8px" }}>
                <Label style={ink}>exploring logomark</Label>
                <div className={s.row + " " + s.rowPhone} style={{ alignItems: "flex-start", gap: "3.4%", maxWidth: 1692 }}>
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
            <section className={s.col} style={{ gap: 13, padding: "10px var(--side) 32px" }}>
                <div className={s.row + " " + s.rowPhone} style={{ gap: 26 }}>
                    <Pic src="VqnNe7MKtYpr606vfEvICP5Nhs.svg" ratio={2.13} width="42.97%" contain />
                    <Pic src="MxZX0D8vuBf4PlNnIusGE6MMU.svg" ratio={2.13} width="42.97%" contain />
                </div>
                <Label style={ink}>final wordmark</Label>
            </section>

            {/* Final logomark + lockup, with labels sitting on the image */}
            <section className={s.col} style={{ paddingBottom: 20 }}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "2.6" }}>
                    <img src={m("713627lbdaHfxUuoQfE0T5xNqZ0.png")} alt="Final logomark and lockup proportions" loading="lazy" className="fill-img" />
                    <div style={{ position: "absolute", left: 0, right: 0, top: "88.3%", display: "flex" }}>
                        <div style={{ width: "53.9%", display: "flex", justifyContent: "center" }}><Label style={ink}>final logomark</Label></div>
                        <div style={{ width: "29.6%", display: "flex", justifyContent: "center" }}><Label style={ink}>lockup proportions</Label></div>
                    </div>
                </div>
                <div style={{ width: 524, maxWidth: "100%", height: 413, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Pic src="bXUSbmYicY89Eie9qhf6VpuwMU.png" ratio={525 / 383} width={525} contain />
                </div>
                <Label style={ink}>secondary logomark</Label>
            </section>

            {/* B&W variations */}
            <section style={{ position: "relative", width: "100%", aspectRatio: "2.82", overflow: "hidden" }}>
                <img src={m("n4CF3ChyZwZBuSM1vewz9hn2BA.png")} alt="Black and white variations" loading="lazy" className="fill-img" />
                <Label style={{ position: "absolute", top: 38, left: 0, right: 0, color: C.white }}>b&amp;w variations</Label>
            </section>

            {/* Brand colours */}
            <section className={s.col}>
                <div style={{ height: 50, display: "flex", alignItems: "center" }}><Label style={ink}>brand colors</Label></div>
                <Pic src="kMV73QJppYgMxz6O2Pz83Eia3Y.png" ratio={1.89} style={{ maxWidth: 1692 }} />
            </section>

            {/* Extended palette */}
            <section className={s.col}>
                <div style={{ height: 50, display: "flex", alignItems: "center" }}><Label style={ink}>extended palette</Label></div>
                <Pic src="5bwtntyDhR24xEJqgEDAvV98.png" ratio={1.7} style={{ maxWidth: 1692 }} />
            </section>
        </ProjectPage>
    )
}
