import type { Card } from "@/components/HomeGrid"

// Even 4-column grid: four full rows of four (placeholders fill it out). Row 1 shows one of each discipline;
// order set by Dhawal Dec 6.
// pos mirrors each Framer tile's image position (object-position).
export const cards: Card[] = [
    { title: "homer catalog", category: "publication", href: "/homer-catalog", image: "homer-catalog-thumb.webp" },
    { title: "crea 06", category: "film", href: "/crea", image: "crea-tile-poster.webp", video: "crea-tile.mp4" },
    { title: "print commons", category: "identity", href: "/print-commons", image: "OGK1IK9gsJygo4vrbjdUZmH1SF4.jpg" },
    { title: "people", category: "photography", href: "/people", image: "people-02-thumb.webp" },
    { title: "JUMP the turnstile", category: "lettering, graffiti", href: "/jumptheturnstile", image: "jump-thumb.webp", pos: "right center" },
    { title: "magazine - paula scher", category: "publication", href: "/paula-scher", image: "KbEocWLs7nPSUAbBgRG8FyVVVo.jpg", pos: "center top" },
    { title: "modus 07", category: "film", href: "/modus", image: "modus-tile-poster.webp", video: "modus-tile.mp4" },
    { title: "boyhood", category: "publication", href: "/boyhood", image: "boyhood-thumb.webp" },
    { title: "team headshots", category: "photography", href: "/team-headshots", image: "headshots-hero-thumb.webp" },
    { title: "goa '26", category: "film", href: "/goa", image: "goa-tile-2-poster.webp", video: "goa-tile-2.mp4" },
    { title: "o2 BTS", category: "photography", href: "/o2-bts", image: "o2-bts-25-thumb.webp" },
    { title: "lifafa", category: "packaging, identity", href: "/lifafa", image: "lifafa-hero-tile.webp" },
    { title: "ride to LROC", category: "photography", href: "/ride-to-lroc", image: "lroc-25-thumb.webp" },
    { title: "street", category: "photography", href: "/street", image: "street-15-thumb.webp" },
    { title: "spectrum mag", category: "publication", href: "/spectrummag", image: "spectrum-thumb.webp" },
    { title: "wind", category: "film", href: "/wind", image: "wind-tile-2-poster.webp", video: "wind-tile-2.mp4" },
    { title: "automobiles", category: "photography", href: "/automobiles", image: "auto-pullman-bw-thumb.webp" },
    { title: "always be me", category: "film", href: "/always-be-me", image: "always-be-me-tile-2-poster.webp", video: "always-be-me-tile-2.mp4" },
    { title: "memos for catharsis", category: "audio memos", href: "/memos-for-catharsis", image: "memos-thumb.webp" },
    { title: "DEAL!", category: "film", href: "/deal", image: "deal-tile-2-poster.webp", video: "deal-tile-2.mp4" },
    { title: "sachin-jigar", category: "photography", href: "/sachin-jigar", image: "sachin-jigar-5-thumb.webp" },
    { title: "swaying", category: "photography", href: "/swaying", image: "swaying-06-thumb.webp" },
    { title: "dream", category: "film", href: "/dream", image: "dream-tile-2-poster.webp", video: "dream-tile-2.mp4" },
    { title: "neend", category: "film", href: "/neend", image: "neend-tile-poster.webp", video: "neend-tile.mp4" },
]
