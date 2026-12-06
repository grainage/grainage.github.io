import { HeroVideo, Info, Label, ProjectPage, rag } from "@/components/Project"
import FilmPlayer from "@/components/FilmPlayer"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "modus 07" }

const FILMS = [
    { n: 1, duration: "0:36", title: "modus is coming - teaser", alt: "Black and white teaser film of a lettering workshop: people drawing on the floor" },
    { n: 2, duration: "2:03", title: "art-mandi logo reveal", alt: "Film of the Art Mandi logo reveal: a flash mob dance in a college courtyard" },
    { n: 3, duration: "1:46", title: "wir sind alle künstler", sub: "we are all artists", alt: "Film following a group of friends through a day, ending on the modus 7 mark" },
]

export default function Modus() {
    return (
        <ProjectPage>
            <HeroVideo src="modus-hero-2.mp4" poster="modus-hero-poster.webp" ratio={1920 / 1167}
                alt="Muted loop: a hand with a spray can under red light, then the line “wir sind alle künstler” and the red modus 7 mark" />
            <Info
                title="modus 07"
                desc={rag([
                    ["MODUS is Karnavati University’s annual,", "student-led communication design fest. For", "MODUS 07, themed “design underground”,", "I was co-art director."],
                    ["I curated references and worked with", "the team leads to keep 50+ students on", "theme. I also shot these films with the", "documentation team and edited them."],
                ])}
                descWidth={373}
                facts={["year\ntype\nrole", "2025\nfilm\nco-art director"]}
                practice={"art direction, shooting,\nediting and color grading"}
            />
            <section className={s.col} style={{ gap: 96, padding: "87px 24px 120px" }}>
                {FILMS.map((f) => (
                    <figure key={f.n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: 1000, maxWidth: "100%", margin: 0 }}>
                        <FilmPlayer name={`modus-film-${f.n}`} poster={m(`modus-film-${f.n}-poster.webp`)} alt={f.alt} duration={f.duration} />
                        <figcaption style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                            <Label>{f.title}</Label>
                            {f.sub && <Label style={{ fontSize: 13, fontWeight: 400, opacity: 0.6 }}>{f.sub}</Label>}
                        </figcaption>
                    </figure>
                ))}
            </section>
        </ProjectPage>
    )
}
