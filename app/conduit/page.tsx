import Nav from "@/components/Nav"
import ConduitFloor from "@/components/ConduitFloor"

export const metadata = { title: "conduit" }

// Conduit: smaller, one-off pieces (flyers, posters, sketches, stickers, type) laid out loose on the floor.
export default function Conduit() {
    return (
        <>
            <Nav />
            <main style={{ padding: "110px 0 80px" }}>
                <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px 40px", padding: "0 var(--side) 28px" }}>
                    <h1 className="big-head">conduit</h1>
                    <p className="medium-head muted" style={{ maxWidth: 420 }}>smaller projects, one-offs, sketches and type experiments.</p>
                </header>
                <ConduitFloor />
            </main>
        </>
    )
}
