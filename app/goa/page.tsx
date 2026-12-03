import { HeroVideo, Info, Label, ProjectPage, rag } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "goa '26" }

export default function Goa() {
    return (
        <ProjectPage>
            <HeroVideo src="goa-hero-2.mp4" poster="goa-hero-2-poster.webp" ratio={1800 / 924}
                alt="Muted loop: waves breaking at tall rocks under a stormy sky, a grey sea under heavy clouds, then a curving shoreline" />
            <Info
                title="goa '26"
                desc={rag([["the video archive for goa", "of summer '26"]])}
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
                <p className="body-text" style={{ width: 1000, maxWidth: "100%", margin: "0 auto 72px", textAlign: "center", fontSize: 16, color: "#8c8c8c", whiteSpace: "nowrap" }}>
                    {["to forget", "like sweeping dust", "and gushing waves", "is our duty together", "of all we have remained"].map((l, i) => <span key={i}>{i > 0 && <br />}{l}</span>)}
                </p>
            </section>
        </ProjectPage>
    )
}
