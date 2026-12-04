import type { Metadata } from "next"
import Nav from "@/components/Nav"
import GridLab from "@/components/GridLab"
import { cards } from "@/lib/cards"

// Hidden tool: not linked anywhere and kept out of search results.
export const metadata: Metadata = { title: "grid lab", robots: { index: false, follow: false } }

export default function Page() {
    return (
        <>
            <Nav />
            <GridLab cards={cards} />
        </>
    )
}
