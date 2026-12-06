// All images live in /public/media, named after their Framer asset id.
// JPGs and PNGs were converted to WebP at the sizes set in Framer (small 512, medium 1024, large 2048).
// Prefix for files in /public when the site lives under a sub-path (GitHub Pages).
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ""

export function m(file: string) {
    const dot = file.lastIndexOf(".")
    const ext = file.slice(dot + 1)
    const base = file.slice(0, dot)
    if (ext === "jpg" || ext === "png") return BASE + "/media/" + base + ".webp"
    return BASE + "/media/" + file
}

export const ms = (files: string[]) => files.map(m)

import variants from "./variants.json"

/** srcset for a media URL (as returned by m()) that has smaller copies (name-600.webp ...), listed in variants.json. */
export function srcSet(url: string): string | undefined {
    const name = url.split("/").pop()!
    const v = (variants as Record<string, { w: number; v: number[] }>)[name]
    if (!v) return undefined
    const stem = url.slice(0, url.length - ".webp".length)
    return [...v.v.map((w) => `${stem}-${w}.webp ${w}w`), `${url} ${v.w}w`].join(", ")
}
