import { HeroVideo, Info, Label, ProjectPage, rag } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "always be me" }

export default function AlwaysBeMe() {
    return (
        <ProjectPage>
            <HeroVideo src="always-be-me-hero-1.mp4" poster="always-be-me-hero-1-poster.webp" ratio={1800 / 924}
                alt="Muted loop: sunlight through a train window at dusk, a man in white sitting by the window and another man on a bench looking at his phone" />
            <Info
                title="always be me"
                desc={rag([[
                    "turning into our fathers",
                    "as the winds borrow your",
                    "hairline and bone density",
                ]])}
                descWidth={373}
                facts={["year\ntype", "2025\nfilm"]}
                practice={"shooting, editing\nand color grading"}
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <FilmPlayer name="always-be-me-film-1" poster={m("always-be-me-film-1-poster.webp")} ratio="1800 / 1080" duration="1:41"
                        alt="Film with yellow subtitles: a train ride at sunset, a smiling man leaning out of a red train, grass blurring past the window, a parked car and a rainy night road" />
                    <figcaption><Label>always be me</Label></figcaption>
                </figure>
            </section>
        </ProjectPage>
    )
}
