import { Hero, Info, Label, Pic, ProjectPage, rag } from "@/components/Project"
import CdCase from "@/components/CdCase"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "memos for catharsis" }

export default function MemosForCatharsis() {
    return (
        <ProjectPage>
            <Hero src="memos-for-catharsis-cover.webp" ratio={3 / 2} alt="memos for catharsis cover: a rally car in the snow, lit blue" />
            <Info
                title="memos for catharsis"
                desc={<>{rag([
                    ["Voice memos and found audio, from my life", "and from the internet, layered into an abstract", "narrative using existing music. An experiment", "with sound, not music."],
                ])}<br /><br /><a href="https://youtu.be/8-SKT2nrInY?si=PT4rCO7CIRZZhUVu" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>full visualizer</a></>}
                descWidth={400}
                facts={["year\ntype", "2024\naudio memos"]}
                practice="audio and image manipulation"
            />
            <section className={s.col} style={{ gap: 24, padding: "87px 24px 0" }}>
                <div style={{ display: "flex", gap: 16, width: "100%", maxWidth: 1500, alignItems: "flex-start" }}>
                    <img src={m("memos-announce-1.jpg")} alt="Announcement post, slide 1" loading="lazy" decoding="async" style={{ flex: "1 1 0", minWidth: 0, aspectRatio: "1", objectFit: "cover" }} />
                    <img src={m("memos-announce-2.jpg")} alt="Announcement post, slide 2" loading="lazy" decoding="async" style={{ flex: "1 1 0", minWidth: 0, aspectRatio: "1", objectFit: "cover" }} />
                    <img src={m("memos-announce-story.jpg")} alt="Announcement story" loading="lazy" decoding="async" style={{ flex: "0.5625 1 0", minWidth: 0, aspectRatio: "1080 / 1920", objectFit: "cover" }} />
                </div>
                <Label>announcement posts</Label>
            </section>
            <section className={s.col} style={{ gap: 24, padding: "120px 24px 0" }}>
                <CdCase front="memos-cd-front.webp" back="memos-cd-back.webp" disc="memos-for-catharsis-cover.webp" liner="memos-for-catharsis-liner-note.webp" />
            </section>
            <section className={s.col} style={{ gap: 24, padding: "120px 24px 120px" }}>
                <Pic src="memos-for-catharsis-liner-note.webp" ratio={1398 / 982} width={1000}
                    alt="Liner note: Dear listener, this is not an album, a mixtape, a collection of music or any traditional form of musical work. This is memos for catharsis." />
                <Label>liner note</Label>
            </section>
        </ProjectPage>
    )
}
