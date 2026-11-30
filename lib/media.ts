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
