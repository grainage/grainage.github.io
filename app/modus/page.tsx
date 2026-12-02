import { HeroVideo, Info, Label, ProjectPage } from "@/components/Project"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "modus" }

const FILMS = [
    { n: 1, label: "workshop", alt: "Black and white film of a lettering workshop: people drawing on the floor" },
    { n: 2, label: "art mandi logo reveal", alt: "Film of the Art Mandi logo reveal: a flash mob dance in a college courtyard" },
    { n: 3, label: "modus 7: wir sind alle künstler", alt: "Film following a group of friends through a day, ending on the modus 7 mark" },
]

export default function Modus() {
    return (
        <ProjectPage>
            <HeroVideo src="modus-hero.mp4" poster="modus-hero-poster.webp" ratio={1920 / 1167}
                alt="Muted loop: the line 'wir sind alle künstler' drifts over a dark street and the red modus 7 mark stamps in" />
            <Info
                title="modus"
                desc={"Films made with modus: documentation, event films and short pieces, shot and cut to carry the energy of the room."}
                facts={["year\ntype", "2025\nfilm"]}
                practice="filmmaking and editing"
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                {FILMS.map((f) => (
                    <figure key={f.n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                        <video src={m(`modus-film-${f.n}.mp4`)} poster={m(`modus-film-${f.n}-poster.webp`)} controls playsInline preload="none"
                            aria-label={f.alt} style={{ width: "100%", aspectRatio: "4 / 3", display: "block", background: "#000" }} />
                        <Label>{f.label}</Label>
                    </figure>
                ))}
            </section>
        </ProjectPage>
    )
}
