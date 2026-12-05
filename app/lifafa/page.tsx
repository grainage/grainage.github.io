import { Info, ProjectPage, rag } from "@/components/Project"
import LifafaEnvelope from "@/components/LifafaEnvelope"
import s from "../project.module.css"

export const metadata = { title: "lifafa" }

export default function Lifafa() {
    return (
        <ProjectPage>
            <Info
                title="lifafa"
                desc={rag([["A single-use folding envelope for one", "condom. No glue and no plastic seal. It folds", "and tucks shut, and takes the condom and", "wrapper back in for the bin."]])}
                descWidth={400}
                facts={["year\ntype\ncontext", "2026\npackaging, identity\nPackaging Design, Karnavati University"]}
                practice="structural design, graphics, branding"
            />
            <section className={s.col} style={{ padding: "40px 24px 140px" }}>
                <LifafaEnvelope />
            </section>
        </ProjectPage>
    )
}
