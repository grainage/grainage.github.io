import { HeroVideo, Info, Label, ProjectPage, rag } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "neend" }

export default function Neend() {
    return (
        <ProjectPage>
            <HeroVideo src="neend-hero.mp4" poster="neend-hero-poster.webp" ratio={1920 / 1080}
                alt="Muted loop: a young man asleep in a chair, head tilted back, with the title Neend in blue script across the frame" />
            <Info
                title="neend"
                desc={rag([["ishan luthra in the deepest", "nap of his lifetime"]])}
                descWidth={373}
                facts={["year\ntype", "2025\nfilm"]}
                practice={"shooting, editing\nand color grading"}
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <FilmPlayer name="neend-film-1" poster={m("neend-film-1-poster.webp")} ratio="1920 / 1080" duration="1:05"
                        alt="Film of a friend asleep in a chair: the title in blue script, close shots of his sleeping face, his chest with a red book on it, and his open mouth" />
                    <figcaption><Label>neend</Label></figcaption>
                </figure>
            </section>
        </ProjectPage>
    )
}
