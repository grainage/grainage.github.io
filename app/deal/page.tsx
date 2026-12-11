import { HeroVideo, Info, Label, ProjectPage, rag } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "DEAL!" }

export default function Deal() {
    return (
        <ProjectPage>
            <HeroVideo src="deal-hero-2.mp4" poster="deal-hero-2-poster.webp" ratio={1920 / 1080}
                alt="Muted black and white loop: a player in lamplight holding cards, then a low view of a bell on the table with hands dropping cards" />
            <Info
                title="DEAL!"
                desc={rag([["an extremely serious", "game of Monopoly DEAL!"]])}
                descWidth={373}
                facts={["year\ntype", "2025\nfilm"]}
                practice={"shooting, editing\nand color grading"}
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                <figure style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                    <FilmPlayer name="deal-film-1" poster={m("deal-film-1-poster.webp")} ratio="1920 / 1080" duration="1:35"
                        alt="Black and white film of a late-night card game: close-ups of players with glasses and grins, a bell on the table, hands dealing cards and an overhead view of the cards laid out" />
                    <figcaption><Label>DEAL!</Label></figcaption>
                </figure>
            </section>
        </ProjectPage>
    )
}
