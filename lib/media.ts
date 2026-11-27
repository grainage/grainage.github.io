// All images live in /public/media, named after their Framer asset id.
// JPGs and PNGs were converted to WebP at the sizes set in Framer (small 512, medium 1024, large 2048).
export function m(file: string) {
    const dot = file.lastIndexOf(".")
    const ext = file.slice(dot + 1)
    const base = file.slice(0, dot)
    if (ext === "jpg" || ext === "png") return "/media/" + base + ".webp"
    return "/media/" + file
}

export const ms = (files: string[]) => files.map(m)
