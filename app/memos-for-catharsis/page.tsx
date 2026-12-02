import { Hero, Info, Label, Pic, ProjectPage, rag } from "@/components/Project"
import s from "../project.module.css"

export const metadata = { title: "memos for catharsis" }

export default function MemosForCatharsis() {
    return (
        <ProjectPage>
            <Hero src="memos-for-catharsis-cover.webp" ratio={3 / 2} alt="memos for catharsis cover: a rally car in the snow, lit blue" />
            <Info
                title="memos for catharsis"
                desc={rag([
                    ["Not an album, a mixtape, or a collection", "of “music”. A list of audio recordings,", "meant to be listened to front to back,", "with no skips or distractions."],
                ])}
                descWidth={373}
                facts={["year\ntype", "2024\naudio memos"]}
                practice="audio and image manipulation"
            />
            <section className={s.col} style={{ gap: 24, padding: "87px 24px 120px" }}>
                <Pic src="memos-for-catharsis-liner-note.webp" ratio={1398 / 982} width={1000}
                    alt="Liner note: Dear listener, this is not an album, a mixtape, a collection of music or any traditional form of musical work. This is memos for catharsis." />
                <Label>liner note</Label>
            </section>
        </ProjectPage>
    )
}
