import { C, Hero, Info, Label, ProjectPage, rag } from "@/components/Project"
import HeadshotSheet from "@/components/HeadshotSheet"
import s from "../project.module.css"

export const metadata = { title: "team headshots" }

export default function TeamHeadshots() {
    return (
        <ProjectPage>
            <Hero src="headshots-14.webp" ratio={3 / 2} position="center 30%" alt="A smiling team member in glasses against a white wall" />
            <Info
                title="team headshots"
                desc={rag([["headshots of the entire team", "during my internship at ideakicks."]])}
                facts={["year\ntype", "2026\nphotography"]}
                practice="photography, photo editing"
            />
            <section className={s.col} style={{ gap: 16, padding: "100px var(--side) 140px" }}>
                <Label style={{ color: C.lesser, fontWeight: 400 }}>click any photo to enlarge</Label>
                <HeadshotSheet />
            </section>
        </ProjectPage>
    )
}
