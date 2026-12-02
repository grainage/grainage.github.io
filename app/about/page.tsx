import Nav from "@/components/Nav"

export const metadata = { title: "about" }

// About: for now just the paragraph that used to sit on top of the home page. More to come.
export default function About() {
    return (
        <>
            <Nav />
            <main style={{ padding: "84px var(--side) 86px" }}>
                <h1 style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>about</h1>
                <p className="base-head" style={{ maxWidth: 769, lineHeight: 1 }}>
                    Rudra Karpe <span className="muted">is primarily a visual &amp; experimental designer, dipping toes into any medium of work that sparks curiosity. I have an intrinsic passion for exercising the practices of art and design with an untethered approach. Self-expression is at the core of my design philosophy.</span>
                </p>
            </main>
        </>
    )
}
