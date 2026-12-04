import { HeroVideo, Info, Label, ProjectPage, rag } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "dream" }

export default function Dream() {
    return (
        <ProjectPage>
            <HeroVideo src="dream-hero-1.mp4" poster="dream-hero-1-poster.webp" ratio={1176 / 654}
                alt="Muted loop: the silhouette of a young man in glasses in profile against a deep blue dusk sky" />
            <Info
                title="dream"
                desc={rag([[
                    "walking through this dream",
                    "i stepped over a rock or two.",
                    "i took another walk with you",
                    "i felt these blades of grass anew.",
                    "i seem to have touched a part of you",
                    "i must have left a little harsher than you",
                    "i guess some things are better",
                    "left to revisit anew.",
                    "maybe another city would find me in you",
                    "but for now could we just laugh about",
                    "malls and tiramisu?",
                ]])}
                descWidth={373}
                facts={["year\ntype", "2024\nfilm"]}
                practice={"shooting, editing\nand color grading"}
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <FilmPlayer name="dream-film-1" poster={m("dream-film-1-poster.webp")} ratio="1350 / 1080" duration="1:26"
                        alt="Film shot at dusk in deep blue tones: two friends walking and standing on a hilltop at twilight, then a close silhouette in profile against the sky" />
                    <figcaption><Label>dream</Label></figcaption>
                </figure>
            </section>
        </ProjectPage>
    )
}
