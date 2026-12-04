"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import PcFoldHero from "@/components/PcFoldHero"
import { m } from "@/lib/media"
import styles from "@/app/home.module.css"

export type Card = { title: string; category: string; href?: string; image?: string; video?: string; pos?: string }

// Filters on the home grid. A project shows under a filter when its category mentions the word
// ("lettering, graffiti" counts as lettering). Placeholders only show with "all".
const FILTERS = ["all", "publication", "identity", "lettering", "film", "photography"] as const
type Filter = (typeof FILTERS)[number]

export default function HomeGrid({ cards }: { cards: Card[] }) {
    const [filter, setFilter] = useState<Filter>("all")
    // Bumped on each filter click: remounts the grid so the tiles fade in (not on first load)
    const [changes, setChanges] = useState(0)
    // The filter lives in the URL (?filter=film) so Back from a project returns to the same filter
    useEffect(() => {
        const f = new URLSearchParams(window.location.search).get("filter") as Filter | null
        if (f && f !== "all" && FILTERS.includes(f)) setFilter(f)
        try { sessionStorage.setItem("homeFilter", f && FILTERS.includes(f) ? f : "all"); sessionStorage.setItem("fromHome", "0") } catch {}
    }, [])
    const pick = (f: Filter) => {
        if (f === filter) return
        setFilter(f); setChanges((n) => n + 1)
        try { sessionStorage.setItem("homeFilter", f) } catch {}
        const url = new URL(window.location.href)
        if (f === "all") url.searchParams.delete("filter"); else url.searchParams.set("filter", f)
        window.history.replaceState(window.history.state, "", url)
    }
    // PREVIEW ONLY: ?cue=1..7 or ?cue=combo switches on one of the "there is more below" cues
    const [cue, setCue] = useState("")
    useEffect(() => { setCue(new URLSearchParams(window.location.search).get("cue") || "") }, [])
    const on = {
        peek: cue === "1" || cue === "combo", count: cue === "2" || cue === "combo" || cue === "mix" || cue === "mix4", fade: cue === "3" || cue === "mix" || cue === "mix4", hint: cue === "4" || cue === "mix4",
        counter: cue === "5", sticky: cue === "6" || cue === "mix" || cue === "mix4", rise: cue === "7" || cue === "combo",
    }
    const [scrolled, setScrolled] = useState(false)
    const [atEnd, setAtEnd] = useState(false)
    const [range, setRange] = useState<[number, number]>([1, 1])
    const gridRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const update = () => {
            const y = window.scrollY
            setScrolled(y > 8)
            setAtEnd(window.innerHeight + y >= document.documentElement.scrollHeight - 40)
            const els = gridRef.current ? Array.from(gridRef.current.children) as HTMLElement[] : []
            let lo = 0, hi = 0
            els.forEach((el, k) => {
                const img = el.firstElementChild as HTMLElement; const r = img.getBoundingClientRect()
                const vis = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 56)
                if (vis >= r.height * 0.5) { if (!lo) lo = k + 1; hi = k + 1 }
            })
            setRange([lo || 1, hi || 1])
        }
        update()
        window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update)
        return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update) }
    }, [cue, filter, changes])
    // Cue 7: tiles below the first screen start hidden and rise in as they enter the screen
    useEffect(() => {
        if (!on.rise || !gridRef.current) return
        const els = Array.from(gridRef.current.children) as HTMLElement[]
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(styles.risen); io.unobserve(e.target) } }), { rootMargin: "0px 0px -6% 0px" })
        els.forEach((el) => { if (el.getBoundingClientRect().top > window.innerHeight * 0.9) { el.classList.add(styles.riseWait); io.observe(el) } })
        return () => io.disconnect()
    }, [on.rise, filter, changes])
    const pad = (n: number) => String(n).padStart(2, "0")
    const shown = cards.map((c, i) => ({ c, i })).filter(({ c }) => filter === "all" || (!!c.href && c.category.split(/,\s*/).includes(filter)))
    return (
        <>
            <main className={styles.main + (on.peek ? " " + styles.peek : "") + (on.sticky ? " " + styles.sticky : "") + (cue === "mix" || cue === "mix4" ? " " + styles.capfit : "")}>
                <div className={styles.filterRow}>
                {on.count && <span className={styles.count}>{shown.length} projects</span>}
                <ul className={styles.filters} aria-label="Filter projects">
                    {FILTERS.map((f) => (
                        <li key={f}>
                            <button type="button" className={styles.filter + (f === filter ? " " + styles.filterOn : "")}
                                aria-pressed={f === filter} onClick={() => pick(f)}>{f}</button>
                        </li>
                    ))}
                </ul>
                </div>
                <div key={changes} ref={gridRef} className={styles.grid}>
                    {/* prefetch off: prefetching a project also preloads its full-size hero image (~1.7 MB across all tiles) */}
                    {shown.map(({ c, i }, k) => {
                        // Print Commons plays its logo fold instead of the still image
                        const img = c.href === "/print-commons" ? <PcFoldHero controls={false} fill /> : c.video ? (
                            <video src={m(c.video)} poster={c.image ? m(c.image) : undefined} autoPlay muted loop playsInline aria-label={c.title} className="fill-img" />
                        ) : c.image ? (
                            <img src={m(c.image)} alt={c.title} loading={i < 2 ? "eager" : "lazy"} decoding="async" className="fill-img" style={c.pos ? { objectPosition: c.pos } : undefined} />
                        ) : null
                        return (
                            <div key={i} className={styles.card + (changes ? " " + styles.cardIn : "")}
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
            </main>
            {on.fade && <div className={styles.fadeEdge + (scrolled || atEnd ? " " + styles.cueGone : "")} aria-hidden />}
            {on.hint && <div className={styles.hint + (scrolled ? " " + styles.cueGone : "")} aria-hidden>scroll ↓</div>}
            {on.counter && <div className={styles.counter} aria-hidden>{pad(range[0])}–{pad(range[1])} / {pad(shown.length)}</div>}
        </>
    )
}
