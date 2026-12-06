"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRevealed } from "@/lib/useRevealed"

const MAIL = "mailto:karperudra2525@gmail.com"

// The site nav. "Rudra Karpe", "projects", "conduit" and "about" link; contact is a mailto link.
// Section words are grey; the one for the page you are on is white (home and every project page count as "projects").
// With `reveal`, the nav stays hidden until the visitor scrolls (used on Home).
export default function Nav({ reveal = false }: { reveal?: boolean }) {
    const shown = useRevealed()
    const hidden = reveal && !shown
    const path = usePathname() || "/"
    const here = path.startsWith("/conduit") ? "conduit" : path.startsWith("/about") ? "about" : "projects"
    const on = (k: string) => "nav-item" + (here === k ? " nav-on" : "")
    return (
        <nav className={"nav" + (hidden ? " nav-hidden" : "")} aria-hidden={hidden || undefined}>
            <div className="nav-desktop">
                <Link href="/" className="base-head">Rudra Karpe</Link>
                <Link href="/" className={"base-head " + on("projects")} aria-current={here === "projects" ? "page" : undefined}>projects</Link>
                <Link href="/conduit/" prefetch={false} className={"base-head " + on("conduit")} aria-current={here === "conduit" ? "page" : undefined}>conduit</Link>
                <Link href="/about/" prefetch={false} className={"base-head " + on("about")} aria-current={here === "about" ? "page" : undefined}>about</Link>
                <a href={MAIL} className={"base-head nav-contact " + on("contact")}>contact</a>
            </div>
            <div className="nav-phone">
                <Link href="/">Rudra Karpe</Link>
                <div className="nav-links">
                    <Link href="/" className={on("projects")}>projects</Link>
                    <Link href="/conduit/" prefetch={false} className={on("conduit")}>conduit</Link>
                    <Link href="/about/" prefetch={false} className={on("about")}>about</Link>
                    <a href={MAIL} className={on("contact")}>contact</a>
                </div>
            </div>
        </nav>
    )
}
