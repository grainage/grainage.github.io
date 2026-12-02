import Link from "next/link"
import { C, Hero, Info, Label, ProjectPage, rag } from "@/components/Project"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "automobiles" }

// Cars at a car meet.
const MEET: Photo[] = [
    { n: "jag-e", w: 1200, h: 800, alt: "A red Jaguar E-Type at a car meet, people watching from behind" },
    { n: "blue-merc", w: 1200, h: 800, alt: "Front of a pale blue Mercedes saloon" },
    { n: "fiat-plate", w: 1200, h: 800, alt: "MYK 458 number plate on a blue Fiat 1100" },
    { n: "red-merc", w: 800, h: 1200, alt: "Wheel arch and alloy of a red Mercedes" },
    { n: "pullman-bw", w: 1200, h: 800, alt: "A Mercedes 600 Pullman in black and white" },
    { n: "rr-cover", w: 800, h: 1200, alt: "Rolls-Royce logo on a purple car cover" },
    { n: "bentley", w: 800, h: 1200, alt: "Bentley flying B on a green bonnet" },
    { n: "interior-bw", w: 1200, h: 800, alt: "Dashboard and steering wheel of a classic car, in black and white" },
    { n: "blue-headlamp", w: 800, h: 1200, alt: "Headlamp of a blue supercar, close up" },
    { n: "lamborghini", w: 1200, h: 800, alt: "Side of a yellow Lamborghini Gallardo" },
].map(toPhoto)

// The red Lancer at night: frames from the boyhood shoot (ending on two handycam frames).
const LANCER: Photo[] = [
    { n: "lancer-wheel", w: 800, h: 1200, alt: "Wheel of the red Lancer at night" },
    { n: "lancer-front", w: 1200, h: 800, alt: "The red Lancer rally car from the front at night" },
    { n: "lancer-side", w: 1200, h: 800, alt: "The red Lancer with Lenso livery, lit at night" },
    { n: "lancer-night", w: 800, h: 1200, alt: "The red Lancer under a single light at night" },
    { n: "handycam", w: 1200, h: 800, alt: "A handycam and monitor resting on the red Lancer's bonnet" },
    { n: "handycam-lamp", w: 640, h: 480, alt: "Handycam frame: the Lancer's headlamp and Lenso logo" },
    { n: "handycam-rear", w: 1200, h: 900, alt: "Handycam frame: the back of the Lancer glowing red" },
].map(toPhoto)

function toPhoto({ n, w, h, alt }: { n: string; w: number; h: number; alt: string }): Photo {
    return { thumb: m(`auto-${n}-thumb.webp`), full: m(`auto-${n}.webp`), w, h, alt }
}

export default function Automobiles() {
    return (
        <ProjectPage>
            <Hero src="auto-pullman-bw.webp" ratio={3 / 2} alt="A Mercedes 600 Pullman at a car meet, in black and white" />
            <Info
                title="automobiles"
                desc={rag([
                    ["One of my favorite hobbies is spotting", "cars in the cities I visit. This is a", "small yet growing collection of cars", "and automobiles that I love."],
                ])}
                facts={["year\ntype", "2023 – current\nphotography"]}
                practice="photography, photo editing"
            />
            <section className={s.col} style={{ gap: 24, padding: "100px var(--side) 0" }}>
                <Label style={{ color: C.lesser, fontWeight: 400 }}>click any photo to enlarge</Label>
                <PhotoRows photos={MEET} rows={[3, 4, 3]} />
            </section>
            {/* The Lancer frames belong to boyhood: set apart, with a "for boyhood" label that links there */}
            <section className={s.col} style={{ gap: 24, padding: "130px var(--side) 120px" }}>
                <PhotoRows photos={LANCER} rows={[4, 3]} />
                <Label>for <Link href="/boyhood" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>boyhood</Link></Label>
            </section>
        </ProjectPage>
    )
}
