import { C, Hero, Info, Label, ProjectPage, rag } from "@/components/Project"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "people" }

function toPhoto([n, w, h, alt]: [number, number, number, string]): Photo {
    const id = "people-" + String(n).padStart(2, "0")
    return { thumb: m(id + "-thumb.webp"), full: m(id + ".webp"), w, h, alt }
}

// Portraits and moments, 2022 on. Each series is its own grid; a gap separates them.
// Each entry: [file number, thumb width, thumb height, alt text]
const GROUPS: { photos: Photo[]; rows: number[]; maxWidth?: number }[] = [
    {
        photos: ([
            [1, 1200, 800, "A woman resting her chin on her hand, looking off to the side, in black and white"],
            [2, 1200, 800, "A woman in a white dress silhouetted in a warm-lit kitchen doorway"],
            [3, 1200, 800, "A person with curly hair covering their eyes with their hands"],
            [4, 800, 1200, "A woman in a white dress and loose trousers among bare trees"],
            [5, 1200, 800, "A close-up of an eye, orange and red"],
            [6, 800, 1200, "A woman in white standing in dry grass under bare trees"],
            [7, 1200, 800, "A figure in white lying on cracked, dry ground"],
            [8, 900, 1200, "A person leaning against a tree on a dirt path, in black and white"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [3, 3, 2],
    },
    {
        photos: ([
            [9, 1200, 800, "A man making a frame with his fingers toward the camera at dusk, street lights behind"],
            [10, 1200, 800, "A man with bleached hair in a dark t-shirt under a deep blue sky"],
            [11, 1200, 800, "A man with curly hair sticking out his tongue, holding a phone, under a blue evening sky"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [3],
    },
    {
        photos: ([
            [12, 800, 1200, "A young man with short hair and thick black glasses looking at the camera, in black and white"],
            [13, 900, 1200, "Portrait of a young man in black-framed glasses and a checked shirt, in black and white"],
            [14, 900, 1200, "A man in glasses sitting on a roadside ledge, hand to his mouth, in black and white"],
            [15, 900, 1200, "A pair of glasses hanging from the collar of a checked shirt, in black and white"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [4],
    },
    {
        photos: ([
            [16, 1200, 800, "A man in a blue shirt with a backpack, seen from behind, looking out at a dusk sky"],
            [17, 1200, 800, "Two friends seen from behind, one in white with a satchel, against a violet dusk sky"],
            [18, 1200, 800, "A man in glasses and a white shirt looking up at the dusk sky"],
            [19, 1200, 800, "A deep blue and violet dusk sky over a dark horizon"],
            [20, 1200, 800, "Dry bushes lit orange against a pink sunset sky"],
            [21, 1200, 800, "Tall dry grass glowing orange and pink against a magenta sky"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [3, 3],
    },
    {
        photos: ([
            [22, 900, 1200, "A smiling girl holding a film camera in front of fairy lights, in black and white"],
            [23, 900, 1200, "A girl in a fur-trimmed jacket resting her cheek on her hand, fairy lights behind, in black and white"],
            [24, 1200, 900, "A close-up of a girl's face with lights glowing behind her, in black and white"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [3],
    },
    {
        photos: ([
            [25, 800, 1200, "Two friends at a party under green light, one in a Loki t-shirt, a balloon behind them"],
            [26, 1200, 800, "A person hiding their face behind a blue balloon in a warmly lit room"],
            [27, 800, 1200, "A girl laughing with her eyes closed, a green light flare across the frame"],
            [28, 1200, 800, "Two people curled up together on a sofa, one in a red blazer"],
            [29, 800, 1200, "A man in a white shirt and glasses leaning back, lit in yellow and green"],
            [30, 800, 1200, "A man in glasses and a green varsity jacket holding up a magazine in a neon-lit bar"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [3, 3],
    },
    {
        photos: ([
            [31, 1200, 635, "A young man in glasses laughing beside a parked motorbike at night, in black and white"],
            [32, 1200, 635, "A man and a woman by a railing at night, city lights behind, in black and white"],
            [33, 1200, 900, "A person standing alone on a wide road under street lamps at night, in black and white"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [3],
    },
    {
        photos: ([
            [34, 1200, 800, "A man with a towel over his shoulder taking a mirror selfie in a washroom, in black and white"],
            [35, 1200, 800, "A man in a printed t-shirt taking a mirror selfie in a washroom, in black and white"],
            [36, 1200, 800, "A man in a dark graphic t-shirt taking a mirror selfie in a washroom, in black and white"],
            [37, 1200, 800, "A man in a dark shirt holding a camera up in a washroom mirror, in black and white"],
            [38, 1200, 800, "A man in a checked shirt with a backpack taking a mirror selfie in a washroom, in black and white"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [3, 2],
    },
    {
        photos: ([
            [39, 1200, 800, "A shirtless person pulling a pastel shirt up over their head, the sea behind"],
            [40, 1200, 800, "A blurred overhead shot of a head and a hand in a patterned top, in black and white"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [2], maxWidth: 1100,
    },
    {
        photos: ([
            [41, 1200, 800, "A golden retriever with its eyes closed, being petted at a birthday gathering, in black and white"],
            [42, 1200, 800, "A smiling man lying on a sofa holding a dog's jaw, in black and white"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [2], maxWidth: 1100,
    },
    {
        photos: ([
            [43, 800, 1200, "A man's face in silhouette against a bright window, in black and white"],
            [44, 800, 1200, "A shirtless man covering his mouth with both hands, wide-eyed, in black and white"],
            [45, 800, 1200, "A woman's face in dark light, hair across her cheek, lit in warm orange"],
            [46, 1200, 900, "A tangle of dark hair on a white tiled floor beside two feet, in black and white"],
            [47, 1200, 800, "Three friends sitting in a studio, one in a checked shirt smiling, in black and white"],
            [48, 1200, 800, "Two people sitting close, an arm and a hand resting on a knee, in black and white"],
        ] as [number, number, number, string][]).map(toPhoto),
        rows: [3, 3],
    },
]

export default function People() {
    return (
        <ProjectPage>
            <Hero src="people-01.webp" ratio={3 / 2} alt="A woman resting her chin on her hand, looking off to the side, in black and white" />
            <Info
                title="people"
                desc={rag([
                    ["Placeholder description: who these", "people are, and how and why you", "photographed them."],
                ])}
                facts={["year\ntype", "2022 – current\nphotography"]}
                practice="photography, photo editing"
            />
            {GROUPS.map((g, i) => (
                <section key={i} className={s.col} style={{ gap: 24, padding: (i === 0 ? "100px" : "130px") + " var(--side) " + (i === GROUPS.length - 1 ? "120px" : "0") }}>
                    {i === 0 && <Label style={{ color: C.lesser, fontWeight: 400 }}>click any photo to enlarge</Label>}
                    <PhotoRows photos={g.photos} rows={g.rows} maxWidth={g.maxWidth} />
                </section>
            ))}
        </ProjectPage>
    )
}
