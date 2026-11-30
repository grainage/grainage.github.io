// Conduit: smaller one-off pieces, from the Drive folder "repository".
// Folder = category, file name = caption (variation numbers dropped). Pieces sharing a group sit together in one pile.
// Images: /public/conduit/<id>-s.webp (640px, used on the floor) and <id>-l.webp (1600px, opened on click).
export type Piece = { id: string; title: string; cat: Cat; group: string; w: number; h: number; cut?: boolean }
export type Cat = "flyer" | "poster" | "sketch" | "sticker" | "type-fun"
export const CATS: Cat[] = ["flyer", "poster", "sketch", "sticker", "type-fun"]

export const PIECES: Piece[] = [
    { id: "optikal-asylum-ticket", title: "optikal asylum ticket", cat: "flyer", group: "optikal", w: 640, h: 350 },
    { id: "optikal-asylum-instagram-story", title: "optikal asylum instagram story", cat: "flyer", group: "optikal", w: 360, h: 640 },
    { id: "optikal-asylum-instagram-post", title: "optikal asylum instagram post", cat: "flyer", group: "optikal", w: 640, h: 640 },
    { id: "alwayshere", title: "alwayshere", cat: "poster", group: "alwayshere", w: 480, h: 640 },
    { id: "haku", title: "haku", cat: "poster", group: "haku", w: 480, h: 640 },
    { id: "loveletgo-type", title: "loveletgo type", cat: "poster", group: "loveletgo", w: 640, h: 320 },
    { id: "worth-it", title: "worth it", cat: "sketch", group: "worth it", w: 480, h: 640 },
    { id: "boytoy", title: "boytoy", cat: "sketch", group: "boytoy", w: 576, h: 640 },
    { id: "smartfella", title: "smartfella", cat: "sketch", group: "fella", w: 576, h: 640 },
    { id: "fartsmella", title: "fartsmella", cat: "sketch", group: "fella", w: 576, h: 640 },
    { id: "smartfartfella", title: "smartfartfella", cat: "sketch", group: "fella", w: 576, h: 640 },
    { id: "beakid", title: "beakid", cat: "sketch", group: "beakid", w: 480, h: 640 },
    { id: "beakid-2", title: "beakid", cat: "sketch", group: "beakid", w: 480, h: 640 },
    { id: "humankid", title: "humankid", cat: "sticker", group: "humankid", w: 634, h: 486, cut: true },
    { id: "cigarettes", title: "cigarettes", cat: "sticker", group: "cigarettes", w: 640, h: 429, cut: true },
    { id: "i-won-t-heal-unless-i-cry", title: "i won't heal unless i cry", cat: "sticker", group: "i won't heal unless i cry", w: 640, h: 345, cut: true },
    { id: "licensegrainage-01", title: "licensegrainage", cat: "sticker", group: "licensegrainage", w: 640, h: 228, cut: true },
    { id: "licensegrainage-02", title: "licensegrainage", cat: "sticker", group: "licensegrainage", w: 640, h: 234, cut: true },
    { id: "licensegrainage-03", title: "licensegrainage", cat: "sticker", group: "licensegrainage", w: 640, h: 360, cut: true },
    { id: "go-slower-stay-longer-01", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "go-slower-stay-longer-02", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "go-slower-stay-longer-03", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "go-slower-stay-longer-04", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "go-slower-stay-longer-05", title: "go slower stay longer", cat: "type-fun", group: "go slower stay longer", w: 640, h: 640 },
    { id: "type-experiment-01", title: "type experiment", cat: "type-fun", group: "type experiment", w: 360, h: 640 },
    { id: "type-experiment-02", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-03", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-04", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-05", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-06", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-07", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-experiment-08", title: "type experiment", cat: "type-fun", group: "type experiment", w: 512, h: 640 },
    { id: "type-sketch-02", title: "type sketch", cat: "type-fun", group: "type sketch", w: 640, h: 640 },
    { id: "say-im-still-there", title: "say i'm still there", cat: "type-fun", group: "say i'm still there", w: 640, h: 640 },
    { id: "newgraintag", title: "newgraintag", cat: "type-fun", group: "newgraintag", w: 552, h: 640, cut: true },
    { id: "elias-hanzer-handstyle", title: "elias hanzer, handstyle", cat: "type-fun", group: "elias hanzer, handstyle", w: 640, h: 640 },
]
