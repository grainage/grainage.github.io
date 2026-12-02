import Link from "next/link"
import Nav from "@/components/Nav"
import Intro from "@/components/Intro"
import PcFoldHero from "@/components/PcFoldHero"
import { m } from "@/lib/media"
import styles from "./home.module.css"

type Card = { title: string; category: string; href?: string; image?: string; video?: string; pos?: string }

// Even 4-column grid, same order as the Framer grid: four full rows of four (placeholders fill it out).
// pos mirrors each Framer tile's image position (object-position).
const cards: Card[] = [
    { title: "homer catalog", category: "publication", href: "/homer-catalog", image: "dLMpDhCYuqi9V5j0tNlfXDqtI.jpg" },
    { title: "print commons", category: "identity", href: "/print-commons", image: "OGK1IK9gsJygo4vrbjdUZmH1SF4.jpg" },
    { title: "magazine - paula scher", category: "publication", href: "/paula-scher", image: "KbEocWLs7nPSUAbBgRG8FyVVVo.jpg", pos: "center top" },
    { title: "boyhood", category: "publication", href: "/boyhood", image: "QrkslQAG3FWWrZW1Amz09Yavok.jpg" },
    { title: "spectrum mag", category: "publication", href: "/spectrummag", image: "QLPPLRwJPWGMS9c5QAbi1nWnCI.jpg", pos: "center bottom" },
    { title: "JUMP the turnstile", category: "lettering, graffiti", href: "/jumptheturnstile", image: "vKbg2yWzJjgY3vlcwaPvHVDmts4.jpg", pos: "right center" },
    { title: "memos for catharsis", category: "audio memos", href: "/memos-for-catharsis", image: "memos-for-catharsis-cover.webp" },
    { title: "modus 07", category: "film", href: "/modus", image: "modus-hero-poster.webp", video: "modus-tile.mp4" },
    { title: "crea 06", category: "film", href: "/crea", image: "crea-hero-poster.webp", video: "crea-tile.mp4" },
    { title: "o2 BTS", category: "photography", href: "/o2-bts", image: "o2-bts-25-thumb.webp" },
    { title: "ride to LROC", category: "photography", href: "/ride-to-lroc", image: "lroc-13-thumb.webp" },
    { title: "automobiles", category: "photography", href: "/automobiles", image: "auto-pullman-bw-thumb.webp" },
    { title: "project title", category: "category" },
    { title: "project title", category: "category" },
    { title: "project title", category: "category" },
    { title: "project title", category: "category" },
]

export default function Home() {
    return (
        <>
            <Nav reveal />
            <Intro />
            <main className={styles.main}>
                <div className={styles.grid}>
                    {cards.map((c, i) => {
                        // Print Commons plays its logo fold instead of the still image
                        const img = c.href === "/print-commons" ? <PcFoldHero controls={false} fill /> : c.video ? (
                            <video src={m(c.video)} poster={c.image ? m(c.image) : undefined} autoPlay muted loop playsInline aria-label={c.title} className="fill-img" />
                        ) : c.image ? (
                            <img src={m(c.image)} alt={c.title} loading={i < 2 ? "eager" : "lazy"} decoding="async" className="fill-img" style={c.pos ? { objectPosition: c.pos } : undefined} />
                        ) : null
                        return (
                            <div key={i} className={styles.card}>
                                {c.href ? (
                                    <Link href={c.href} className={styles.image}>{img}</Link>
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
        </>
    )
}
