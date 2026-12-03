import { HeroVideo, Info, Label, ProjectPage, rag } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "wind" }

export default function Wind() {
    return (
        <ProjectPage>
            <HeroVideo src="wind-hero-2.mp4" poster="wind-hero-2-poster.webp" ratio={1800 / 1080}
                alt="Muted loop: wind moving through tall grass, a person running through green brush with arms up, then grass on a windy slope" />
            <Info
                title="wind"
                desc={rag([["an impromptu drive", "to a spot in tifanwadi"]])}
                descWidth={373}
                facts={["year\ntype", "2025\nfilm"]}
                practice={"shooting, editing\nand color grading"}
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <FilmPlayer name="wind-film-1" poster={m("wind-film-1-poster.webp")} ratio="1800 / 1080" duration="2:07"
                        alt="Film of a trip on 19/10/25: a car ride, a misty cliff above a lake, friends on a grassy hill and wind moving through tall grass" />
                    <figcaption><Label>wind</Label></figcaption>
                </figure>
            </section>
        </ProjectPage>
    )
}
