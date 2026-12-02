import { Hero, Info, Pic, ProjectPage, rag } from "@/components/Project"
import s from "../project.module.css"

export const metadata = { title: "Boyhood" }

const spreads = [
    "uxXVvaPcPM1mbLifrEnlGU4Bwp0.jpg", "t45auwsniVuexAU8V9SOVdXFw.jpg", "KR3Jw0Xn95P4YEZKFLH4EOG67bc.jpg", "1E5ERUZjIEdRCHEh8Rjq0guNHo.jpg",
    "FdBFRt9SY49M5a6E0ffBEKhiM.jpg", "mYG1WT3lqgTL5FzlX34PNww0bCY.jpg", "Vv9mVBTnlbk4WP289CGzXYULPeQ.jpg", "5Ih2SVzaIwDMro092Uv6Bt7BbA.jpg",
    "Oe1GwyALjrDeVgW76ygsOwQ.jpg", "7oMr9uqdwvc6STgHPhjIgNQG6Q.jpg", "rjIXK12XzfSfovgqY5oPxPfCk.jpg", "QgJjyGtXSjLDDfWtSIPQthHxAI.jpg",
]

// Plain link instead of the Framer "Download" add-on: same label, white text, Rudra Blue on hover.
function Download() {
    return (
        <a
            href="https://drive.google.com/uc?export=download&id=1imHBgMlxoNTwZaM78NabTOAptWpmbcqM"
            className="medium-head download-link"
            target="_blank" rel="noreferrer"
        >
            download full book ↓
        </a>
    )
}

export default function Boyhood() {
    return (
        <ProjectPage>
            <Hero src="QrkslQAG3FWWrZW1Amz09Yavok.jpg" alt="Boyhood" />
            <Info
                title="boyhood"
                desc={rag([
                    ["This project started in Nov of '23, when I needed", "a place to express my experiences and feelings.", "I wanted to write about my childhood, about", "people I loved and people I lost, about the", "things that tickled and intrigued me, the", "things that developed my taste."],
                    ["Inspired by Frank Ocean's “Boys Don’t Cry”", "Magazine. This is my largest body of work", "to date, and the closest to my heart."],
                ])}
                descClass="medium-head rag-wide"
                descWidth={428}
                facts={["year\ntype\ncover by", "2023 - 2025\nwriting, publication\nParth Joshi"]}
                practice={"photography, writing,\npoetry, layout, typography"}
            />
            <div className={s.row} style={{ padding: "0 var(--side) 40px" }}>
                <Download />
            </div>
            <section className={s.col} style={{ gap: 23, padding: "22px var(--side) 120px" }}>
                {spreads.map((f, i) => (
                    <Pic key={f} src={f} ratio={1.41} width={1221} alt={"Boyhood spread " + (i + 1)} style={{ border: "1px solid rgb(89, 89, 89)" }} />
                ))}
            </section>
        </ProjectPage>
    )
}
