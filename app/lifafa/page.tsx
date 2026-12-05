import { Info, Label, Pic, ProjectPage, rag } from "@/components/Project"
import LifafaEnvelope from "@/components/LifafaEnvelope"
import s from "../project.module.css"

export const metadata = { title: "lifafa" }

export default function Lifafa() {
    return (
        <ProjectPage>
            <Info
                title="lifafa"
                desc={rag([["A single-use, discreet packaging solution for", "condoms. It folds and tucks shut with no glue,", "and it is also a disposal solution: the used", "condom and wrapper go back inside for the bin."]])}
                descWidth={460}
                facts={["year\ntype", "2026\npackaging, identity"]}
                practice="structural design, graphics, branding"
            />
            <section className={s.col} style={{ padding: "40px 24px 140px" }}>
                <LifafaEnvelope />
            </section>
            <section className={s.col} style={{ gap: 96, padding: "0 24px 140px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <Pic src="lifafa/research-touchpoints.webp" ratio={1626 / 817} alt="Four touch points of using a condom: purchase, carry, use, dispose, with the pain points at each. Purchase, carry and dispose are the focused areas." />
                    <Label>the four touch points</Label>
                </figure>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <Pic src="lifafa/research-insights.webp" ratio={1525 / 903} alt="Secondary research insights: stigma affects purchase, there is no standard way to carry, and disposal is left for the user to improvise." />
                    <Label>secondary research insights</Label>
                </figure>
            </section>
        </ProjectPage>
    )
}
