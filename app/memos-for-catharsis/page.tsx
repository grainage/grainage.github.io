import { Hero, Info, Label, Pic, ProjectPage, rag } from "@/components/Project"
import CdCase from "@/components/CdCase"
import s from "../project.module.css"

export const metadata = { title: "memos for catharsis" }

export default function MemosForCatharsis() {
    return (
        <ProjectPage>
            <Hero src="memos-for-catharsis-cover.webp" ratio={3 / 2} alt="memos for catharsis cover: a rally car in the snow, lit blue" />
            <Info
                title="memos for catharsis"
                desc={rag([
                    ["Voice memos and found audio, from my life", "and from the internet, layered into an abstract", "narrative using existing music. An experiment", "with sound, not music."],
                ])}
                descWidth={400}
                facts={["year\ntype", "2024\naudio memos"]}
                practice="audio and image manipulation"
            />
            <section className={s.col} style={{ gap: 24, padding: "87px 24px 0" }}>
                <Pic src="memos-announce-1.jpg" ratio={1} width={1000} alt="Announcement post, slide 1" />
                <Pic src="memos-announce-2.jpg" ratio={1} width={1000} alt="Announcement post, slide 2" />
                <Pic src="memos-announce-story.jpg" ratio={1080 / 1920} width={562} alt="Announcement story" />
                <Label>announcement posts</Label>
            </section>
            <section className={s.col} style={{ gap: 24, padding: "120px 24px 0" }}>
                <CdCase front="memos-cd-front.webp" back="memos-cd-back.webp" width={900} />
            </section>
            <section className={s.col} style={{ gap: 24, padding: "120px 24px 120px" }}>
                <Pic src="memos-for-catharsis-liner-note.webp" ratio={1398 / 982} width={1000}
                    alt="Liner note: Dear listener, this is not an album, a mixtape, a collection of music or any traditional form of musical work. This is memos for catharsis." />
                <Label>liner note</Label>
            </section>
        </ProjectPage>
    )
}
