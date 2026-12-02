import { C, Hero, Info, Label, ProjectPage, rag } from "@/components/Project"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "o2 BTS" }

// Behind the scenes on the set of o2, in shoot order, ending on the cast and crew photo.
const PHOTOS: Photo[] = [
    { n: 9, w: 1200, h: 900, alt: "A man in a white shirt checking his phone in a warm-lit room" },
    { n: 12, w: 1200, h: 900, alt: "A blue light beam cutting through a dark room by a window" },
    { n: 17, w: 1200, h: 800, alt: "The crew lining up a shot around a camera on a tripod, in black and white" },
    { n: 19, w: 1200, h: 900, alt: "Looking past a crew member at the set through a doorway" },
    { n: 22, w: 1200, h: 900, alt: "An actor's face half in shadow beside the camera rig" },
    { n: 23, w: 1200, h: 900, alt: "The camera rig on a stand in a dim, orange-lit room" },
    { n: 25, w: 1200, h: 800, alt: "The crew setting up the camera in a small room, an actor looking on" },
    { n: 26, w: 1200, h: 900, alt: "Two crew members looking up at the camera, in black and white" },
    { n: 27, w: 1200, h: 900, alt: "An actor crouched on the floor holding a paper, lit by a window" },
    { n: 28, w: 1200, h: 900, alt: "A crew member watching the monitor in the dark" },
    { n: 33, w: 1200, h: 900, alt: "A silhouette against a red-lit doorway" },
    { n: 56, w: 1200, h: 900, alt: "A phone showing a frame of the shot, in black and white" },
    { n: 59, w: 1200, h: 900, alt: "A crew member tying cables under a bed frame, in black and white" },
    { n: 65, w: 900, h: 1200, alt: "A camera operator bent over the camera, in black and white" },
    { n: 71, w: 1200, h: 900, alt: "An actor in a mask standing in a smoky doorway" },
    { n: 73, w: 1200, h: 900, alt: "Bare feet on a speckled floor, in black and white" },
    { n: 75, w: 1200, h: 900, alt: "The crew huddled around a monitor against a bright window" },
    { n: 77, w: 1200, h: 900, alt: "An actor lying on a bed in red light" },
    { n: 87, w: 1200, h: 900, alt: "The whole cast and crew posing outside the house with the clapperboard" },
].map(({ n, w, h, alt }) => ({ thumb: m(`o2-bts-${n}-thumb.webp`), full: m(`o2-bts-${n}.webp`), w, h, alt }))

// The three release posters, in the same order as the folder: main poster, then the two character posters.
const POSTERS: Photo[] = [
    { n: "main", alt: "Main poster for o2: a masked man in black and white, split by a red line, Pune Film Movement logo" },
    { n: "anush", alt: "Character poster for o2: the masked man in black and white" },
    { n: "shravan", alt: "Character poster for o2: a man in glasses in red light" },
].map(({ n, alt }) => ({ thumb: m(`o2-poster-${n}-thumb.webp`), full: m(`o2-poster-${n}.webp`), w: 1697, h: 2400, alt }))

// Photos per row. The row with the one portrait shot takes four so all rows come out about the same height.
const ROWS = [3, 3, 3, 3, 4, 3]

export default function O2Bts() {
    return (
        <ProjectPage>
            <Hero src="o2-bts-25.webp" ratio={3 / 2} alt="The crew of o2 setting up the camera in a small room while an actor looks on" />
            <Info
                title="o2 BTS"
                desc={rag([
                    ["o2 is a Marathi short film directed by", "Karan Shriniketan, a member of Pune", "Film Movement, a film community in Pune."],
                    ["I was the first AC on the shoot and", "shot behind the scenes throughout,", "alongside Parth Joshi, the second AC.", "I also designed the release posters."],
                ])}
                facts={["year\ntype\nrole\ndirector\nsecond AC", "2025\nphotography\nfirst AC\nKaran Shriniketan\nParth Joshi"]}
                practice="BTS photography, photo editing, poster design"
            />
            <section className={s.col} style={{ gap: 24, padding: "100px var(--side) 0" }}>
                <Label style={{ color: C.lesser, fontWeight: 400 }}>click any photo to enlarge</Label>
                <PhotoRows photos={PHOTOS} rows={ROWS} />
            </section>
            <section className={s.col} style={{ gap: 24, padding: "130px var(--side) 120px" }}>
                <PhotoRows photos={POSTERS} rows={[3]} maxWidth={1100} />
                <Label>film posters</Label>
            </section>
        </ProjectPage>
    )
}
