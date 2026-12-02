import { HeroVideo, Info, Label, ProjectPage } from "@/components/Project"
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
                desc={<>{"CREA 06 was moving at full speed. I’m"} <br className="rag" />{"a communication design student, and I"} <br className="rag" />{"ended up at one of their meetings through"} <br className="rag" />{"friends. Nobody was really documenting"} <br className="rag" />{"all that momentum, so I stepped in and"} <br className="rag" />{"had a little fun. This is an unofficial"} <br className="rag" />{"teaser I made out of boredom."}{"\n\n"}{"CREA is the annual industrial"} <br className="rag" />{"design fest at Karnavati University."} <br className="rag" />{"Its 2025 theme was “hypersense”."}</>}
                descWidth={373}
                facts={["year\ntype", "2025\nfilm"]}
                practice="shooting, editing and color grading"
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <FilmPlayer name="crea-film-1" poster={m("crea-film-1-poster.webp")} ratio="16 / 9"
                        alt="Film of crea 06: students at talks, laptops and a packed room, in warm colour and black and white" />
                    <figcaption><Label>crea is happening</Label></figcaption>
                </figure>
            </section>
        </ProjectPage>
    )
}
