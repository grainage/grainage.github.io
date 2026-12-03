import { HeroVideo, Info, Label, ProjectPage } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "goa '26" }

export default function Goa() {
    return (
        <ProjectPage>
            <HeroVideo src="goa-hero-1.mp4" poster="goa-hero-1-poster.webp" ratio={1800 / 924}
                alt="Muted loop: a dark storm cloud sweeping over a deep blue sea, then waves breaking against tall rocks under a grey sky" />
            <Info
                title="goa '26"
                desc="Description coming soon. Placeholder text."
                descWidth={373}
                facts={["year\ntype", "2026\nfilm"]}
                practice={"shooting, editing\nand color grading"}
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <FilmPlayer name="goa-film-1" poster={m("goa-film-1-poster.webp")} ratio="1800 / 1080" duration="2:47"
                        alt="Film of a trip to Goa: a rainy drive, friends and dogs on a beach, a dark stormy sea, a night street, a pool and waves breaking on rocks" />
                    <figcaption><Label>goa '26</Label></figcaption>
                </figure>
            </section>
        </ProjectPage>
    )
}
