"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRevealed } from "@/lib/useRevealed"
import DecryptedText from "@/components/DecryptedText"

// The site nav. "Rudra Karpe", "projects", "conduit" and "about" link; contact is not built yet.
// Section words are grey; the one for the page you are on is white (home and every project page count as "projects").
// With `reveal`, the nav stays hidden until the visitor scrolls (used on Home).
// "Rudra Karpe" decrypts on hover (React Bits' "flip" preset, blue scramble). It also plays by itself once,
// the first time the home page loads; returning to home inside the site doesn't replay it.
let introPlayed = false
const Name = ({ home }: { home: boolean }) => {
    const [intro] = useState(() => home && !introPlayed)
    useEffect(() => { if (intro) introPlayed = true }, [intro])
    return (
        <DecryptedText text="Rudra Karpe" effect="flip" animateOn={intro ? "inViewHover" : "hover"} sequential revealDirection="center"
            speed={70} maxIterations={10} hoverRadius={0} scrambleColor="#3245ed" />
    )
}

export default function Nav({ reveal = false }: { reveal?: boolean }) {
    const shown = useRevealed()
    const hidden = reveal && !shown
    const path = usePathname() || "/"
    const here = path.startsWith("/conduit") ? "conduit" : path.startsWith("/about") ? "about" : "projects"
    const on = (k: string) => "nav-item" + (here === k ? " nav-on" : "")
    return (
        <nav className={"nav" + (hidden ? " nav-hidden" : "")} aria-hidden={hidden || undefined}>
            <div className="nav-desktop">
                <Link href="/" className="base-head"><Name home={path === "/"} /></Link>
                <Link href="/" className={"base-head " + on("projects")} aria-current={here === "projects" ? "page" : undefined}>projects</Link>
                <Link href="/conduit/" className={"base-head " + on("conduit")} aria-current={here === "conduit" ? "page" : undefined}>conduit</Link>
                <Link href="/about/" className={"base-head " + on("about")} aria-current={here === "about" ? "page" : undefined}>about</Link>
                <span className={"base-head nav-contact " + on("contact")}>contact</span>
            </div>
            <div className="nav-phone">
                <Link href="/"><Name home={path === "/"} /></Link>
                <div className="nav-links">
                    <Link href="/" className={on("projects")}>projects</Link>
                    <Link href="/conduit/" className={on("conduit")}>conduit</Link>
                    <Link href="/about/" className={on("about")}>about</Link>
                    <span className={on("contact")}>contact</span>
                </div>
            </div>
        </nav>
    )
}
