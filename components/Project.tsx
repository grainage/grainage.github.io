import Nav from "@/components/Nav"
import BackTo from "@/components/BackTo"
import InteractiveBook, { BookPageCount } from "@/components/InteractiveBook"
import { m, ms, srcSet } from "@/lib/media"

const C = { white: "rgb(243, 243, 243)", black: "rgb(13, 13, 13)", lesser: "rgb(163, 163, 163)", mid: "rgb(89, 89, 89)" }
export { C }

/** Page shell: nav + background colour. */
export function ProjectPage({ light = false, flush = false, children }: { light?: boolean; flush?: boolean; children: React.ReactNode }) {
    return (
        <>
            <Nav />
            <main className="page" style={{ paddingTop: flush ? 0 : 50, background: light ? C.white : C.black, color: light ? C.black : C.white, minHeight: "100vh" }}>
                {children}
                <BackTo light={light} />
            </main>
        </>
    )
}

/** Full-width hero image. */
export function Hero({ src, ratio = 1692 / 1030, position = "center", alt = "" }: { src: string; ratio?: number; position?: string; alt?: string }) {
    return (
        <div className="hero" style={{ aspectRatio: String(ratio) }}>
            <img src={m(src)} srcSet={srcSet(m(src))} sizes="100vw" alt={alt} fetchPriority="high" style={{ objectPosition: position }} />
        </div>
    )
}

/** Full-width muted looping hero clip, with a still poster while it loads. */
export function HeroVideo({ src, poster, ratio = 1692 / 1030, alt = "" }: { src: string; poster: string; ratio?: number; alt?: string }) {
    return (
        <div className="hero" style={{ aspectRatio: String(ratio) }}>
            <video src={m(src)} poster={m(poster)} autoPlay muted loop playsInline preload="metadata" aria-label={alt}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
    )
}

/** Label for the skills line on every project. Rename here and it changes everywhere. */
/** Hand-set description lines: paragraphs of lines, joined with line breaks that only
 *  apply where the column is wide enough (see .rag in globals.css). Avoids orphans and keeps the rag even. */
export function rag(paras: string[][]) {
    return <>{paras.map((p, i) => (
        <span key={i}>{i > 0 && "\n\n"}{p.map((l, k) => <span key={k}>{k > 0 && <>{" "}<br className="rag" /></>}{l}</span>)}</span>
    ))}</>
}

export const PRACTICE_LABEL = "practice"

/** Title / description / facts row. `facts` is [labels, values]: one line per label,
 *  except the last label, which takes all remaining value lines (e.g. collaborators).
 *  `practice` adds a line after "type". */
export function Info({ title, titleClass = "bigish-head", desc, descClass = "body-text", descWidth = 344, facts, practice, extra }: {
    title: React.ReactNode
    titleClass?: string
    desc: React.ReactNode
    descClass?: string
    descWidth?: number
    facts: [string, string]
    practice?: string
    extra?: React.ReactNode
}) {
    const labels = facts[0].split("\n")
    const values = facts[1].split("\n")
    const rows: [string, string][] = labels.map((l, i) => [l, i < labels.length - 1 ? values[i] : values.slice(i).join("\n")])
    if (practice) rows.splice(Math.min(2, rows.length), 0, [PRACTICE_LABEL, practice])
    return (
        <section className="info">
            <div className="info-title" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                <h1 className={titleClass + " lines"}>{title}</h1>
                {extra}
            </div>
            <p className={"info-desc lines " + descClass} style={{ "--dw": descWidth + "px" } as React.CSSProperties}>{desc}</p>
            <dl className="info-facts medium-head">
                {rows.map(([l, v]) => (
                    <div key={l} style={{ display: "contents" }}>
                        <dt>{l}</dt>
                        <dd className="lines">{v}</dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}

/** An interactive book with its caption and live page count underneath. */
export function Book({ id, width, height, cover, pages, back, label, labelStyle, light = false, shadowBlur = 10, shadowSpread = 0, gap = 32, peel = true }: {
    id: string
    width: number
    height: number
    cover: string
    pages: string[]
    back: string
    label: string
    labelStyle?: React.CSSProperties
    light?: boolean
    shadowBlur?: number
    shadowSpread?: number
    gap?: number
    /** Peel the cover's corner as the book scrolls past, so visitors see it opens. */
    peel?: boolean
}) {
    const ink = light ? C.black : "#ffffff"
    return (
        <div className="book-block" style={{ gap }}>
            <InteractiveBook
                style={{ width, height: "auto", aspectRatio: width + " / " + height, maxWidth: "100%" }}
                width={width}
                height={height}
                frontCover={m(cover)}
                innerPages={ms(pages)}
                backCover={m(back)}
                borderRadius={0}
                flipDuration={300}
                glowColor={ink}
                progressColor={ink}
                bookId={id}
                title={label}
                scrollPeel={peel}
                shadow={{ color: "#000", opacity: 0.4, blur: shadowBlur, offsetX: 5, offsetY: 5, spread: shadowSpread }}
            />
            <div className="caption-stack">
                <p className="scroll-label" style={labelStyle}>{label}</p>
                <BookPageCount bookId={id} color={light ? C.mid : C.lesser} numberColor={light ? C.black : "#d4d4d4"} />
            </div>
        </div>
    )
}

/** Small centred label used under sections ("front cover", "moodboard"...). */
export function Label({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
    return <p className="scroll-label" style={{ textAlign: "center", ...style }}>{children}</p>
}

/** An image box with a fixed aspect ratio, image covers it. */
export function Pic({ src, ratio, width = "100%", position, style, alt = "", contain = false }: {
    src: string; ratio: number; width?: string | number; position?: string; style?: React.CSSProperties; alt?: string; contain?: boolean
}) {
    return (
        <div style={{ width, aspectRatio: String(ratio), overflow: "hidden", flex: "none", maxWidth: "100%", ...style }}>
            <img src={m(src)} alt={alt} loading="lazy" decoding="async"
                style={{ width: "100%", height: "100%", objectFit: contain ? "contain" : "cover", objectPosition: position }} />
        </div>
    )
}
