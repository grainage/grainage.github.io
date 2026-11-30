"use client"

import Link from "next/link"
import { useRevealed } from "@/lib/useRevealed"

// The site nav. "Rudra Karpe", "projects" and "conduit" link; about and contact are not built yet.
// With `reveal`, the nav stays hidden until the visitor scrolls (used on Home).
export default function Nav({ reveal = false }: { reveal?: boolean }) {
    const shown = useRevealed()
    const hidden = reveal && !shown
    return (
        <nav className={"nav" + (hidden ? " nav-hidden" : "")} aria-hidden={hidden || undefined}>
            <div className="nav-desktop">
                <Link href="/" className="base-head">Rudra Karpe</Link>
                <Link href="/" className="base-head">projects</Link>
                <Link href="/conduit/" className="base-head">conduit</Link>
                <span className="base-head">about</span>
                <span className="base-head nav-contact">contact</span>
            </div>
            <div className="nav-phone">
                <Link href="/">Rudra Karpe</Link>
                <div className="nav-links">
                    <Link href="/">projects</Link>
                    <Link href="/conduit/">conduit</Link>
                    <span>about</span>
                    <span>contact</span>
                </div>
            </div>
        </nav>
    )
}
