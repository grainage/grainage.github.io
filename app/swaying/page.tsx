import { Fragment } from "react"
import { C, Hero, Info, Label, ProjectPage, rag } from "@/components/Project"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "swaying" }

// 17 photographs of people dancing, in three chapters. Each chapter opens on one large lead frame (listed first), the rest follow in rows.
// Each entry: [file number, thumb width, thumb height, alt text]
type E = [number, number, number, string]
const toPhoto = ([n, w, h, alt]: E): Photo => {
    const id = "swaying-" + String(n).padStart(2, "0")
    return { thumb: m(id + "-thumb.webp"), full: m(id + ".webp"), w, h, alt }
}

const CHAPTERS: { name: string; photos: E[] }[] = [
    {
        name: "garba",
        photos: [
            [2, 1200, 800, "Two dancers in colourful traditional dress and a woman in a red skirt, strings of lights glowing behind"],
            [1, 1200, 800, "A man in an embroidered jacket and a bright turban dancing, one arm raised, among other dancers at night"],
            [3, 1200, 800, "A man in a mirror-work jacket and turban, arms up, wrapped in streaks of light"],
            [4, 1200, 800, "A woman in a red skirt dancing with one arm raised, the crowd smeared into colour around her"],
            [5, 1200, 800, "A spinning dancer stretched into a blur of colour under strings of flags"],
            [6, 1200, 800, "A woman dancing in black and white, an arm thrown up, a blur of dancers behind"],
            [7, 1200, 800, "A woman dancing in black and white on an open ground, arm raised, other dancers behind her"],
            [8, 1200, 800, "A man in a decorated turban, one arm stretched high, in black and white"],
        ],
    },
    {
        name: "the floor",
        photos: [
            [9, 1200, 800, "A crowd packed close, a woman in the middle watching, a man beside her shouting, hands reaching in"],
            [10, 1200, 800, "A man in an AC/DC t-shirt with his arms over his head, a lamp glowing above, a woman beside him"],
            [11, 1200, 800, "A man with wet hair dancing eyes closed in a crowd of raised hands"],
            [12, 1200, 800, "A crowd of faces and hands pressed together, a man in a blue cap mid-shout"],
            [13, 1200, 800, "Two men in glasses and dark shirts side by side, one with a hand to his mouth, in red light"],
            [14, 1200, 800, "The same two men, in a cooler light, a hand at one man's mouth"],
        ],
    },
    {
        name: "goa",
        photos: [
            [15, 1200, 800, "A man in a patterned shirt dancing, an arm in the air, eyes closed, another man's face in the foreground"],
            [16, 1200, 800, "Two friends with their hands on their heads, one in a white t-shirt, one in a patterned shirt, looking into the camera"],
            [17, 1200, 900, "A dark, crowded dance floor in black and white, two men pressed close in the foreground"],
        ],
    },
]

// Balanced rows of at most `per` (never a lone photo on the last row, except when only one is left over)
const split = (n: number, per: number) => {
    const k = Math.ceil(n / per)
    return Array.from({ length: k }, (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0))
}

export default function Swaying() {
    return (
        <ProjectPage>
            <Hero src="swaying-06.webp" ratio={3 / 2} alt="A woman dancing in black and white, an arm thrown up, a blur of dancers behind" />
            <Info
                title="swaying"
                desc={rag([
                    ["eyes closed, lost in the music,", "letting go of everything we carry.", "a worship or a celebration,", "the same freedom either way,", "held for less than a second."],
                ])}
                facts={["year\ntype", "2024 – 2025\nphotography"]}
                practice="photography, photo editing"
            />
            {CHAPTERS.map((c, i) => {
                const photos = c.photos.map(toPhoto)
                const lead = photos[0]
                const rest = photos.length - 1
                return (
                    <Fragment key={c.name}>
                    <section className={s.col} style={{ gap: 24, padding: (i === 0 ? "100px" : "140px") + " var(--side) " + (i === CHAPTERS.length - 1 ? "140px" : "0") }}>
                        {i === 0 && <Label style={{ color: C.lesser, fontWeight: 400 }}>click any photo to enlarge</Label>}
                        <Label style={{ fontWeight: 400, color: C.lesser }}>{c.name}</Label>
                        <PhotoRows photos={photos} rows={[1, ...split(rest, 4)]} phoneRows={[1, ...split(rest, 2)]} leadWidth={lead.h > lead.w ? 720 : 1300} />
                    </section>
                    {i === 0 && (
                        <div className={s.col} style={{ padding: "60px var(--side) 0" }}>
                            <Label style={{ fontWeight: 400 }}>
                                <a href="https://www.instagram.com/p/DJv7W-WIVii/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>Featured in the Photoworks Lab Open Call</a>
                            </Label>
                        </div>
                    )}
                    </Fragment>
                )
            })}
        </ProjectPage>
    )
}
