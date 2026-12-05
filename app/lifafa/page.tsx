import { Info, ProjectPage, rag } from "@/components/Project"
import LifafaEnvelope from "@/components/LifafaEnvelope"
import LifafaResearch from "@/components/LifafaResearch"
import LifafaBox from "@/components/LifafaBox"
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
            <section className={s.col} style={{ padding: "0 24px 140px" }}>
                <LifafaResearch />
            </section>
            <section className={s.col} style={{ padding: "0 24px 140px" }}>
                <LifafaBox />
            </section>
        </ProjectPage>
    )
}
