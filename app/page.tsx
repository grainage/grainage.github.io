import Link from "next/link"
import Nav from "@/components/Nav"
import Intro from "@/components/Intro"
import PcFoldHero from "@/components/PcFoldHero"
import { m } from "@/lib/media"
import styles from "./home.module.css"

type Card = { title: string; category: string; span: 3 | 4 | 6; href?: string; image?: string; pos?: string }

// Same order and sizes as the Framer grid: 2 big, 3 medium, 4 small, 2 big.
// pos mirrors each Framer tile's image position (object-position).
const cards: Card[] = [
    { title: "homer catalog", category: "publication", span: 6, href: "/homer-catalog", image: "dLMpDhCYuqi9V5j0tNlfXDqtI.jpg" },
    { title: "print commons", category: "identity", span: 6, href: "/print-commons", image: "OGK1IK9gsJygo4vrbjdUZmH1SF4.jpg" },
    { title: "magazine - paula scher", category: "publication", span: 4, href: "/paula-scher", image: "KbEocWLs7nPSUAbBgRG8FyVVVo.jpg", pos: "center top" },
    { title: "boyhood", category: "publication", span: 4, href: "/boyhood", image: "QrkslQAG3FWWrZW1Amz09Yavok.jpg" },
    { title: "spectrum mag", category: "publication", span: 4, href: "/spectrummag", image: "QLPPLRwJPWGMS9c5QAbi1nWnCI.jpg", pos: "center bottom" },
    { title: "JUMP the turnstile", category: "lettering, graffiti", span: 3, href: "/jumptheturnstile", image: "vKbg2yWzJjgY3vlcwaPvHVDmts4.jpg", pos: "right center" },
    { title: "memos for catharsis", category: "audio memos", span: 3, href: "/memos-for-catharsis", image: "memos-for-catharsis-cover.webp" },
    { title: "project title", category: "category", span: 3 },
    { title: "project title", category: "category", span: 3 },
    { title: "project title", category: "category", span: 6 },
    { title: "project title", category: "category", span: 6 },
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
                        const img = c.href === "/print-commons" ? <PcFoldHero controls={false} fill /> : c.image ? (
                            <img src={m(c.image)} alt={c.title} loading={i < 2 ? "eager" : "lazy"} decoding="async" className="fill-img" style={c.pos ? { objectPosition: c.pos } : undefined} />
                        ) : null
                        return (
                            <div key={i} className={styles.card} style={{ gridColumn: "span " + c.span }}>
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
