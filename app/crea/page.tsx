import { HeroVideo, Info, Label, ProjectPage, rag } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "crea 06" }

export default function Crea() {
    return (
        <ProjectPage>
            <HeroVideo src="crea-hero.mp4" poster="crea-hero-poster.webp" ratio={1776 / 1080}
                alt="Muted loop: a student glancing at the camera in orange light, laptops in a busy room, a close-up of an eye, and a speaker grinning up at the camera" />
            <Info
                title="crea 06"
                desc={rag([
                    ["CREA 06 was moving at full speed. I’m", "a communication design student, and I", "ended up at one of their meetings through", "friends. Nobody was really documenting", "all that momentum, so I stepped in and", "had a little fun. This is an unofficial", "teaser I made out of boredom."],
                    ["CREA is the annual industrial", "design fest at Karnavati University.", "Its 2025 theme was “hypersense”."],
                ])}
                descWidth={373}
                facts={["year\ntype", "2025\nfilm"]}
                practice={"shooting, editing\nand color grading"}
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <FilmPlayer name="crea-film-1" poster={m("crea-film-1-poster.webp")} ratio="16 / 9" duration="1:19"
                        alt="Film of crea 06: students at talks, laptops and a packed room, in warm colour and black and white" />
                    <figcaption><Label>crea is happening</Label></figcaption>
                </figure>
            </section>
        </ProjectPage>
    )
}
