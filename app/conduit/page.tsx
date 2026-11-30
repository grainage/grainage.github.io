import Nav from "@/components/Nav"
import ConduitFloor from "@/components/ConduitFloor"

export const metadata = { title: "conduit" }

// Conduit: smaller, one-off pieces (flyers, posters, sketches, stickers, type) laid out loose on the floor.
export default function Conduit() {
    return (
        <>
            <Nav />
            <main style={{ padding: "96px 0 0" }}>
                <h1 className="big-head" style={{ padding: "0 var(--side) 20px" }}>conduit</h1>
                <ConduitFloor />
            </main>
        </>
    )
}
