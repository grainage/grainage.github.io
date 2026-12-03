"use client"
import { useEffect, useState } from "react"
import Link from "next/link"

const FILTERS = ["all", "publication", "identity", "lettering", "film", "photography"]

/** Quiet "back to film" line at the end of a project. Returns to the home filter the visitor
 *  came from (remembered by HomeGrid), or "all". Uses browser Back when it can, so the scroll position returns too. */
export default function BackTo({ light = false }: { light?: boolean }) {
    const [filter, setFilter] = useState("all")
    const [fromHome, setFromHome] = useState(false)
    useEffect(() => {
        try {
            const f = sessionStorage.getItem("homeFilter"); if (f && FILTERS.includes(f)) setFilter(f)
            setFromHome(sessionStorage.getItem("fromHome") === "1")
        } catch {}
    }, [])
    const href = filter === "all" ? "/" : "/?filter=" + filter
    const onClick = (e: React.MouseEvent) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
        // Came from the home grid inside this tab: step back so the browser restores the scroll position
        if (fromHome && window.history.length > 1) { e.preventDefault(); window.history.back() }
    }
    return (
        <p style={{ margin: 0, padding: "24px 24px 96px", textAlign: "center", fontSize: 13, lineHeight: "16px", letterSpacing: 0.2, color: light ? "rgb(89,89,89)" : "rgb(163,163,163)" }}>
            <Link href={href} onClick={onClick} prefetch={false} style={{ color: "inherit", textDecoration: "none" }}>back to {filter}</Link>
        </p>
    )
}
