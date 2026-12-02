import { HeroVideo, Info, ProjectPage } from "@/components/Project"

export const metadata = { title: "modus" }

export default function Modus() {
    return (
        <ProjectPage>
            <HeroVideo src="modus-hero.mp4" poster="modus-hero-poster.webp" ratio={1280 / 778}
                alt="Muted loop: students dancing in a college courtyard during the Art Mandi logo reveal" />
            <Info
                title="modus"
                desc={"Films made with modus: documentation, event films and short pieces, shot and cut to carry the energy of the room."}
                facts={["year\ntype", "2025\nfilm"]}
                practice="filmmaking and editing"
            />
        </ProjectPage>
    )
}
