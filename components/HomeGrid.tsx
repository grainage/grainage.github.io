"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import PcFoldHero from "@/components/PcFoldHero"
import LifafaTile from "@/components/LifafaTile"
import { m, srcSet } from "@/lib/media"
import TileVideo from "@/components/TileVideo"
import styles from "@/app/home.module.css"

export type Card = { title: string; category: string; href?: string; image?: string; video?: string; pos?: string }

// Filters on the home grid. A project shows under a filter when its category mentions the word
// ("lettering, graffiti" counts as lettering). Placeholders only show with "all".
const FILTERS = ["all", "publication", "identity", "lettering", "film", "photography"] as const
type Filter = (typeof FILTERS)[number]

export default function HomeGrid({ cards }: { cards: Card[] }) {
    const [filter, setFilter] = useState<Filter>("all")
    // Bumped on each filter click: its parity picks one of two identical fade-in animations, so the tiles fade in again
    // (not on first load) WITHOUT remounting the grid. A remount rebuilt the lifafa 3D tile and every video on each tap.
    const [changes, setChanges] = useState(0)
    // The filter lives in the URL (?filter=film) so Back from a project returns to the same filter
    useEffect(() => {
        const f = new URLSearchParams(window.location.search).get("filter") as Filter | null
        if (f && f !== "all" && FILTERS.includes(f)) setFilter(f)
        try { sessionStorage.setItem("homeFilter", f && FILTERS.includes(f) ? f : "all"); sessionStorage.setItem("fromHome", "0"); sessionStorage.setItem("homeSeen", "1") } catch {}
    }, [])
    const pick = (f: Filter) => {
        if (f === filter) return
        setFilter(f); setChanges((n) => n + 1)
        try { sessionStorage.setItem("homeFilter", f) } catch {}
        const url = new URL(window.location.href)
        if (f === "all") url.searchParams.delete("filter"); else url.searchParams.set("filter", f)
        window.history.replaceState(window.history.state, "", url)
    }
    const shown = cards.map((c, i) => ({ c, i })).filter(({ c }) => filter === "all" || (!!c.href && c.category.split(/,\s*/).includes(filter)))
    return (
        <>
            <main className={styles.main}>
                <h1 className="sr-only">Rudra Karpe, projects</h1>
                <div className={styles.filterRow}>
                <ul className={styles.filters} aria-label="Filter projects">
                    {FILTERS.map((f) => (
                        <li key={f}>
                            <button type="button" className={styles.filter + (f === filter ? " " + styles.filterOn : "")}
                                aria-pressed={f === filter} onClick={() => pick(f)}>{f}</button>
                        </li>
                    ))}
                </ul>
                <span className={styles.count}>{shown.length} projects</span>
                </div>
                <div data-grid className={styles.grid}>
                    {/* prefetch off: prefetching a project also preloads its full-size hero image (~1.7 MB across all tiles) */}
                    {shown.map(({ c, i }, k) => {
                        // Print Commons plays its logo fold, and lifafa its 3D envelope, instead of the still image
                        const img = c.href === "/print-commons" ? <PcFoldHero controls={false} fill /> : c.href === "/lifafa" ? <LifafaTile /> : c.video ? (
                            <TileVideo src={m(c.video)} poster={c.image ? m(c.image) : undefined} label={c.title} />
                        ) : c.image ? (
                            <img src={m(c.image)} srcSet={srcSet(m(c.image))} sizes="(max-width: 809px) 100vw, 25vw" alt={c.title} loading={i < 2 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : undefined} decoding="async" className="fill-img" style={c.pos ? { objectPosition: c.pos } : undefined} />
                        ) : null
                        return (
                            <div key={i} className={styles.card + (changes ? " " + (changes % 2 ? styles.cardIn : styles.cardIn2) : "")}
                                style={changes ? { animationDelay: Math.min(k, 8) * 30 + "ms" } : undefined}>
                                {c.href ? (
                                    <Link href={c.href} prefetch={false} className={styles.image} onClick={() => { try { sessionStorage.setItem("fromHome", "1") } catch {} }}>{img}</Link>
                                ) : (
                                    <div className={styles.image + " " + styles.placeholder} />
                                )}
                                <div className={styles.caption}>
                                    <span className="tiny-head">{c.title}</span>
                                    <span className="tiny-head muted">{c.category}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
                <p className={styles.quote}>let the world feel itself<br className={styles.qb} /> through your eyes</p>
            </main>
        </>
    )
}
