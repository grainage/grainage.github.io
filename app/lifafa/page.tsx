import { Info, ProjectPage, rag } from "@/components/Project"
import LifafaEnvelope from "@/components/LifafaEnvelope"
import LifafaResearch from "@/components/LifafaResearch"
import LifafaBox from "@/components/LifafaBox"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "lifafa" }

export default function Lifafa() {
    return (
        <ProjectPage>
            <Info
                title="lifafa"
                desc={<>{rag([["A single-use, discreet packaging solution for", "condoms. It folds and tucks shut with no glue,", "and it is also a disposal solution: the used", "condom and wrapper go back inside for the bin."]])}<br /><br /><a href={m("lifafa/lifafa-packaging-design-rudra-karpe.pdf")} download target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>full project details here</a></>}
                descWidth={460}
                descClass="body-text rag-xwide"
                facts={["year\ntype", "2026\npackaging, identity"]}
                practice="structural design, branding"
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
