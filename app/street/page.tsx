import { C, Hero, Info, Label, ProjectPage, rag } from "@/components/Project"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "street" }

// 48 street photographs in five chapters. Each chapter opens on one large lead frame (listed first), the rest follow in rows.
// Each entry: [file number, thumb width, thumb height, alt text]
type E = [number, number, number, string]
const toPhoto = ([n, w, h, alt]: E): Photo => {
    const id = "street-" + String(n).padStart(2, "0")
    return { thumb: m(id + "-thumb.webp"), full: m(id + ".webp"), w, h, alt }
}

const CHAPTERS: { name: string; photos: E[] }[] = [
    {
        name: "sunday market",
        photos: [
            [11, 1200, 900, "An old man in thick black glasses and a checked shirt looking up, a market stall behind him"],
            [1, 1200, 900, "A vendor in profile beside a bunch of balloons"],
            [2, 1200, 900, "A man tipping a bottle back beside a parked motorbike"],
            [3, 1200, 900, "A man in a checked shirt in front of strings of white balloons"],
            [4, 1200, 900, "A hand holding a tangle of metal chain"],
            [5, 1200, 900, "Two smiling boys resting their chins on their hands on a stall"],
            [6, 900, 1200, "A man with a moustache and glasses on a phone call, sitting cross-legged among his wares"],
            [7, 1200, 900, "A boy sitting among steel pots and plates at a market stall"],
            [8, 1200, 900, "A boy in a dark t-shirt held up above a crowd under umbrellas"],
            [9, 1200, 900, "A man and a boy standing close in a busy market"],
            [10, 900, 1200, "A man holding a flower stem to his mouth, framed from below"],
            [12, 1200, 900, "A woman talking from the back of an auto rickshaw"],
            [13, 1200, 800, "An older man in a dark jacket looking down, a crowd behind him"],
            [14, 1200, 800, "A man looking up at the sky, market stalls behind him"],
            [15, 1200, 900, "A man holding a goat in his arms in the middle of a crowd"],
            [16, 1200, 800, "A man seen from behind, a tiger printed on his t-shirt"],
            [17, 1200, 900, "Two boys with an arm around each other, looking into the camera"],
            [18, 1200, 800, "A boy in profile, looking off to the side, a blur of the market behind"],
            [19, 1200, 800, "A man in glasses and a checked shirt walking under an umbrella"],
            [20, 1200, 800, "Two men standing close, one in glasses turned toward the other, a truck behind them"],
            [21, 1200, 900, "Two children sharing an ice cream on a plastic chair"],
            [22, 1200, 900, "A man lying back on a sheet on the ground, one foot in the frame"],
            [23, 1200, 800, "A pavement stall of old photographs and posters by a stairway"],
            [24, 1200, 900, "A vendor sitting among baskets under a tree"],
            [25, 1200, 900, "A pani puri stall, the vendor leaning over the counter"],
        ],
    },
    {
        name: "on the way",
        photos: [
            [27, 1200, 800, "A taxi driver in a white shirt at the wheel, seen through the car window"],
            [26, 1200, 800, "A man in a bus doorway with a hand raised to his head"],
            [28, 1200, 635, "A pair of polished shoes and a bag that reads don't fade away"],
            [29, 1200, 635, "A man's face half in shadow, pressed close in a crowd, an elbow in front of him"],
            [30, 1200, 635, "A man's eyes watching from the shadows of the same crowd"],
        ],
    },
    {
        name: "cozy",
        photos: [
            [33, 1200, 800, "A street dog standing over another that lies scratching itself in the grass"],
            [31, 1200, 800, "A dog lying on the grass beside a road, a second dog far behind"],
            [32, 1200, 800, "A dog lying on the grass, another approaching in the distance"],
            [34, 1200, 800, "A dog's legs in the foreground, another dog resting behind"],
        ],
    },
    {
        name: "in colour",
        photos: [
            [36, 1200, 800, "A man in a red shirt beside a shop window of hanging roast chicken"],
            [35, 1200, 800, "A man bending over a parked motorbike, a white bucket beside it"],
            [37, 1200, 800, "A person holding a film camera in front of their face, a worn wall behind"],
            [38, 1200, 800, "A bare tree and a painted wall in a patch of green"],
            [39, 1200, 800, "A man asleep on the seat of an auto rickshaw"],
            [40, 1200, 900, "A motorcyclist in a bright helmet, blurred by the night traffic"],
        ],
    },
    {
        name: "and the rest",
        photos: [
            [43, 1200, 800, "A row of concrete pillars of a long bridge at dusk"],
            [41, 1200, 800, "A road at sunset, long shadows and a bus in the distance"],
            [42, 1200, 900, "A motorcyclist lit by glaring headlights at night"],
            [44, 900, 1200, "A policeman in uniform walking away between parked scooters"],
            [45, 1200, 900, "Men standing on the back of a covered truck"],
            [46, 800, 1200, "A man sitting at a roadside stall, looking out"],
            [47, 800, 1200, "A figure in a doorway, bending over, in hard light"],
            [48, 1200, 800, "A line of metal plates laid out on the ground, a person crouching beyond them"],
        ],
    },
]

// Balanced rows of at most `per` (never a lone photo on the last row, except when only one is left over)
const split = (n: number, per: number) => {
    const k = Math.ceil(n / per)
    return Array.from({ length: k }, (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0))
}

export default function Street() {
    return (
        <ProjectPage>
            <Hero src="street-15.webp" ratio={3 / 2} position="center 35%" alt="A man holding a goat in his arms in the middle of a crowd" />
            <Info
                title="street"
                desc={rag([["images from the street,", "reflections of the self."]])}
                facts={["year\ntype", "2022 – current\nphotography"]}
                practice="photography, photo editing"
            />
            {CHAPTERS.map((c, i) => {
                const photos = c.photos.map(toPhoto)
                const lead = photos[0]
                const rest = photos.length - 1
                return (
                    <section key={c.name} className={s.col} style={{ gap: 24, padding: (i === 0 ? "100px" : "140px") + " var(--side) " + (i === CHAPTERS.length - 1 ? "140px" : "0") }}>
                        {i === 0 && <Label style={{ color: C.lesser, fontWeight: 400 }}>click any photo to enlarge</Label>}
                        <Label style={{ fontWeight: 400, color: C.lesser }}>{c.name}</Label>
                        <PhotoRows photos={photos} rows={[1, ...split(rest, 4)]} phoneRows={[1, ...split(rest, 2)]} leadWidth={lead.h > lead.w ? 720 : 1300} />
                    </section>
                )
            })}
        </ProjectPage>
    )
}
