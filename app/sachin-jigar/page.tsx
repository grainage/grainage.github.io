import { C, Hero, Info, Label, ProjectPage, rag } from "@/components/Project"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "sachin-jigar" }

// Sachin-Jigar at VIAJE 2025: three wide frames first, then the portraits.
const PHOTOS: Photo[] = [
    { n: 1, w: 1200, h: 800, alt: "A packed crowd in front of a lit stage, red smoke drifting up" },
    { n: 4, w: 1200, h: 800, alt: "A singer with a hand on his chest, blue stage lights behind him" },
    { n: 5, w: 1200, h: 800, alt: "A singer in glasses leaning into the microphone under red lights" },
    { n: 2, w: 800, h: 1200, alt: "A singer with a microphone in red light and smoke" },
    { n: 3, w: 800, h: 1200, alt: "A singer with long hair and a raised hand, lit orange by the smoke" },
    { n: 6, w: 800, h: 1200, alt: "A singer in glasses holding the microphone close, pink smoke behind him" },
    { n: 14, w: 800, h: 1200, alt: "A singer standing small on stage in red light and smoke" },
    { n: 12, w: 800, h: 1200, alt: "A singer with an arm stretched out under beams of white light" },
    { n: 7, w: 800, h: 1200, alt: "A singer smiling, holding a microphone in pink smoke" },
    { n: 8, w: 800, h: 1200, alt: "A singer in a patterned jacket, eyes closed, behind a keyboard" },
].map(({ n, w, h, alt }) => ({ thumb: m(`sachin-jigar-${n}-thumb.webp`), full: m(`sachin-jigar-${n}.webp`), w, h, alt }))

const ROWS = [3, 4, 3]

export default function SachinJigar() {
    return (
        <ProjectPage>
            <Hero src="sachin-jigar-5.webp" ratio={3 / 2} alt="A singer in glasses leaning into the microphone under red stage lights" />
            <Info
                title="sachin-jigar"
                desc={rag([["as a member of the Nazariya", "Photography Club in college, I shot", "VIAJE 2025, our annual cultural", "festival, for the duo Sachin-Jigar."]])}
                facts={["year\ntype", "2025\nphotography"]}
                practice="event photography, photo editing"
            />
            <section className={s.col} style={{ gap: 16, padding: "100px var(--side) 140px" }}>
                <Label style={{ color: C.lesser, fontWeight: 400 }}>click any photo to enlarge</Label>
                <PhotoRows photos={PHOTOS} rows={ROWS} />
            </section>
        </ProjectPage>
    )
}
