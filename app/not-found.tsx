import Link from "next/link"
import Nav from "@/components/Nav"

export const metadata = { title: "page not found" }

// Shown for any address that does not exist (GitHub Pages serves out/404.html). Dark like the rest, with the nav.
export default function NotFound() {
    return (
        <>
            <Nav />
            <main className="page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: "0 24px", textAlign: "center" }}>
                <p className="medium-head" style={{ margin: 0 }}>this page does not exist</p>
                <Link href="/" className="muted" style={{ fontSize: 13, lineHeight: "16px", letterSpacing: 0.2 }}>back to projects</Link>
            </main>
        </>
    )
}
