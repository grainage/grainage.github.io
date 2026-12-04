import Nav from "@/components/Nav"
import HomeGrid from "@/components/HomeGrid"
import { cards } from "@/lib/cards"

export default function Home() {
    return (
        <>
            <Nav />
            <HomeGrid cards={cards} />
        </>
    )
}
