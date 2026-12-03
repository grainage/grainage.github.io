import Nav from "@/components/Nav"
import HomeGrid, { type Card } from "@/components/HomeGrid"

// Even 4-column grid: four full rows of four (placeholders fill it out). Row 1 shows one of each discipline;
// memos for catharsis stays the last project.
// pos mirrors each Framer tile's image position (object-position).
const cards: Card[] = [
    { title: "homer catalog", category: "publication", href: "/homer-catalog", image: "dLMpDhCYuqi9V5j0tNlfXDqtI.jpg" },
    { title: "crea 06", category: "film", href: "/crea", image: "crea-hero-poster.webp", video: "crea-tile.mp4" },
    { title: "print commons", category: "identity", href: "/print-commons", image: "OGK1IK9gsJygo4vrbjdUZmH1SF4.jpg" },
    { title: "people", category: "photography", href: "/people", image: "people-02-thumb.webp" },
    { title: "JUMP the turnstile", category: "lettering, graffiti", href: "/jumptheturnstile", image: "vKbg2yWzJjgY3vlcwaPvHVDmts4.jpg", pos: "right center" },
    { title: "magazine - paula scher", category: "publication", href: "/paula-scher", image: "KbEocWLs7nPSUAbBgRG8FyVVVo.jpg", pos: "center top" },
    { title: "modus 07", category: "film", href: "/modus", image: "modus-hero-poster.webp", video: "modus-tile.mp4" },
    { title: "boyhood", category: "publication", href: "/boyhood", image: "QrkslQAG3FWWrZW1Amz09Yavok.jpg" },
    { title: "spectrum mag", category: "publication", href: "/spectrummag", image: "QLPPLRwJPWGMS9c5QAbi1nWnCI.jpg", pos: "center bottom" },
    { title: "automobiles", category: "photography", href: "/automobiles", image: "auto-pullman-bw-thumb.webp" },
    { title: "o2 BTS", category: "photography", href: "/o2-bts", image: "o2-bts-25-thumb.webp" },
    { title: "ride to LROC", category: "photography", href: "/ride-to-lroc", image: "lroc-13-thumb.webp" },
    { title: "wind", category: "film", href: "/wind", image: "wind-hero-2-poster.webp", video: "wind-tile-2.mp4" },
    { title: "goa '26", category: "film", href: "/goa", image: "goa-hero-1-poster.webp", video: "goa-tile-1.mp4" },
    { title: "memos for catharsis", category: "audio memos", href: "/memos-for-catharsis", image: "memos-for-catharsis-cover.webp" },
    { title: "project title", category: "category" },
]

export default function Home() {
    return (
        <>
            <Nav />
            <HomeGrid cards={cards} />
        </>
    )
}
