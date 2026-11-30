import Nav from "@/components/Nav"
import ConduitFloor from "@/components/ConduitFloor"

export const metadata = { title: "conduit" }

// Conduit: smaller, one-off pieces (flyers, posters, sketches, stickers, type) laid out loose on the floor.
export default function Conduit() {
    return (
        <>
            <Nav />
            <main style={{ padding: "84px 0 0" }}>
                {/* no visible title (the navbar already says conduit); kept for screen readers */}
                <h1 style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>conduit</h1>
                <ConduitFloor />
            </main>
        </>
    )
}
