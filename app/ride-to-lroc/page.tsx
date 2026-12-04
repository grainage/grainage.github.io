import { C, Hero, Info, Label, ProjectPage, rag } from "@/components/Project"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "ride to LROC" }

// The ride in order: night start at the pump, the Rann by day, the ride home in the dark.
const PHOTOS: Photo[] = [
    { n: 1, w: 1200, h: 800, alt: "Riders filling up at a petrol pump at night before the ride" },
    { n: 3, w: 1200, h: 800, alt: "Headlights in the dark as the group sets off" },
    { n: 5, w: 1200, h: 800, alt: "Riding gloves resting on a Royal Enfield Himalayan" },
    { n: 8, w: 1200, h: 800, alt: "A rider on a cruiser on the cracked salt flat" },
    { n: 9, w: 1200, h: 800, alt: "Pillion view past a yellow helmet down the dirt track" },
    { n: 10, w: 1200, h: 800, alt: "The empty, flat horizon of the Little Rann" },
    { n: 11, w: 1200, h: 800, alt: "Close-up of cracked dry earth" },
    { n: 12, w: 800, h: 1200, alt: "Riders walking out across the hazy flat" },
    { n: 13, w: 1200, h: 502, alt: "A line of motorcycles riding across the Rann" },
    { n: 14, w: 1200, h: 800, alt: "Close-up of a rider's jacket and a chrome headlamp" },
    { n: 15, w: 800, h: 1200, alt: "Two riders in gear standing on the flat" },
    { n: 16, w: 1200, h: 502, alt: "A lone rider in the distance, seen past a mirror" },
    { n: 17, w: 1200, h: 800, alt: "Two riders checking something by their bikes" },
    { n: 18, w: 1200, h: 800, alt: "A rider's silhouette against a white sky" },
    { n: 19, w: 1200, h: 800, alt: "Pillion view of the group riding single file down a sandy track" },
    { n: 20, w: 800, h: 1200, alt: "A rider taking a photo, standing on the flat" },
    { n: 21, w: 800, h: 1200, alt: "A rider in a jacket looking out over the dry grass" },
    { n: 22, w: 1200, h: 800, alt: "A sticker-covered motorcycle and its rider" },
    { n: 23, w: 1200, h: 800, alt: "A support van crossing the flat, seen in a mirror" },
    { n: 24, w: 1200, h: 502, alt: "Two riders crossing the Rann" },
    { n: 25, w: 1200, h: 800, alt: "Parked motorcycles on the cracked ground" },
    { n: 26, w: 1200, h: 800, alt: "A rider on an adventure bike crossing the flat" },
    { n: 27, w: 1200, h: 800, alt: "Riders crowded around a bike, fixing something" },
    { n: 28, w: 1200, h: 800, alt: "Hands working on wiring under a bike seat" },
    { n: 29, w: 1200, h: 800, alt: "Riders stopped in a village, talking with locals" },
    { n: 30, w: 1200, h: 800, alt: "Tail lights and headlights on the ride home at night" },
].map(({ n, w, h, alt }) => ({ thumb: m(`lroc-${n}-thumb.webp`), full: m(`lroc-${n}.webp`), w, h, alt }))

// Photos per row, picked so the rows come out about the same height; the last pair closes on the ride home.
const ROWS = [3, 3, 3, 3, 3, 4, 2, 3, 2]

export default function RideToLroc() {
    return (
        <ProjectPage>
            <Hero src="lroc-25.webp" ratio={3 / 2} alt="A rider lying back on a parked motorcycle on the cracked flat, a second bike in the foreground" />
            <Info
                title="ride to LROC"
                desc={rag([
                    ["The Ahmedabad chapter of the Indian", "Bull Riders Motorcycle Club (IBRMC)", "rode out to the Little Rann of Kutch,", "about 200 km from the city. I joined", "them as a pillion to document the ride."],
                ])}
                facts={["year\ntype\nrole\nclub", "2025\nphotography\npillion, documentation\nIBRMC, Ahmedabad chapter"]}
                practice="photography, photo editing"
            />
            <section className={s.col} style={{ gap: 24, padding: "100px var(--side) 120px" }}>
                <Label style={{ color: C.lesser, fontWeight: 400 }}>click any photo to enlarge</Label>
                <PhotoRows photos={PHOTOS} rows={ROWS} />
            </section>
        </ProjectPage>
    )
}
