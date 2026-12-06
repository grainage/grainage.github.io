"use client"

// Ported from the Framer code file InteractiveBook.tsx. Logic is unchanged;
// only the Framer property controls were removed.

import * as React from "react"

interface BookProps {
    width?: number
    height?: number
    frontCover?: string
    backCover?: string
    innerPages?: string[]
    shadow?: { color?: string; opacity?: number; offsetX?: number; offsetY?: number; blur?: number; spread?: number }
    borderRadius?: number
    flipDuration?: number
    hoverGlow?: boolean
    glowColor?: string
    bookId?: string
    showProgress?: boolean
    progressColor?: string
    progressGap?: number
    /** Lift the cover's bottom right corner as the book scrolls through the viewport, until the book is first opened. */
    scrollPeel?: boolean
    /** Book name for screen readers: images read as "<title>, page 3". */
    title?: string
    /** Largest peel, as a share of the page width. */
    peelSize?: number
    style?: React.CSSProperties
}

// ---- Shared page state, so a BookPageCount can follow a book by its Book ID ----
type PageState = { count: number; leaves: number; pages: number }
const pageStores = new Map<string, { state: PageState; listeners: Set<() => void> }>()
const getStore = (id: string) => {
    let st = pageStores.get(id)
    if (!st) { st = { state: { count: 0, leaves: 0, pages: 0 }, listeners: new Set() }; pageStores.set(id, st) }
    return st
}
const publishPage = (id: string, state: PageState) => {
    const st = getStore(id)
    const p = st.state
    if (p.count === state.count && p.leaves === state.leaves && p.pages === state.pages) return
    st.state = state
    st.listeners.forEach((fn) => fn())
}
const pageLabel = ({ count, leaves, pages }: PageState) => {
    if (!pages) return ""
    if (count <= 0) return "1"
    if (count >= leaves) return String(pages)
    const right = Math.min(2 * count + 1, pages)
    return right > 2 * count ? 2 * count + " - " + right : String(2 * count)
}

const EASE = "cubic-bezier(0.33, 0, 0.2, 1)"
const VIEW_MARGIN = 12
const toSize = (value: unknown, fallback: number) => (typeof value === "number" && value > 0 ? value : fallback)

export default function InteractiveBook(props: BookProps) {
    const {
        width = 400,
        height = 600,
        frontCover,
        backCover,
        innerPages = [],
        shadow: shadowInput,
        style,
        borderRadius = 10,
        flipDuration = 200,
        hoverGlow = true,
        glowColor = "#ffffff",
        bookId = "",
        showProgress = true,
        progressColor = "#ffffff",
        progressGap = 14,
        scrollPeel = false,
        peelSize = 0.2,
        title = "Book",
    } = props

    const shadow = {
        color: "#000", opacity: 0.4, offsetX: 5, offsetY: 5, blur: 10, spread: 0,
        ...(shadowInput || {}),
    }
    const imageSource = (image: any): string | undefined =>
        typeof image === "string" ? image : image?.src || image?.value
    const rawImages = [frontCover, ...(Array.isArray(innerPages) ? innerPages : []), backCover].map(imageSource).filter(Boolean) as string[]
    const allImages: (string | undefined)[] = rawImages.length % 2 === 0 ? rawImages : [...rawImages, undefined]

    const leafPairs: (string | undefined)[][] = []
    for (let i = 0; i < allImages.length; i += 2) {
        leafPairs.push([allImages[i], allImages[i + 1]])
    }
    const totalLeaves = leafPairs.length

    // ---- Responsive page size: follows the box (fixed, fill or auto) ----
    const rootRef = React.useRef<HTMLDivElement>(null)
    const [size, setSize] = React.useState({ w: toSize(style?.width, width), h: toSize(style?.height, height) })
    React.useEffect(() => {
        const el = rootRef.current
        if (!el) return
        const measure = () => {
            const w = el.offsetWidth
            const h = el.offsetHeight
            if (w > 0 && h > 0) setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }))
        }
        measure()
        if (typeof ResizeObserver === "undefined") return
        const observer = new ResizeObserver(measure)
        observer.observe(el)
        return () => observer.disconnect()
    }, [])
    const pw = size.w
    const ph = size.h

    // ---- Motion settings ----
    const [reduceMotion, setReduceMotion] = React.useState(false)
    React.useEffect(() => {
        const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null
        if (!mq) return
        const update = () => setReduceMotion(mq.matches)
        update()
        mq.addEventListener?.("change", update)
        return () => mq.removeEventListener?.("change", update)
    }, [])
    const dur = reduceMotion ? 0 : Math.max(0, flipDuration)
    const transition = "transform " + dur + "ms " + EASE

    // ---- Book state ----
    const bendName = "bookFlex" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const [flippedCount, setFlippedCount] = React.useState(0)
    // Pages load only a few leaves ahead of the furthest one opened, not the whole book at once
    const [reach, setReach] = React.useState(2)
    React.useEffect(() => { setReach((r) => Math.max(r, flippedCount + 2)) }, [flippedCount])
    const altFor = (n: number) => n === 0 ? title + ", front cover" : n === rawImages.length - 1 ? title + ", back cover" : title + ", page " + n
    const [turning, setTurning] = React.useState<Record<number, 1 | -1>>({})
    const countRef = React.useRef(0)
    const lockUntil = React.useRef(0)
    const timers = React.useRef<ReturnType<typeof setTimeout>[]>([])
    const swipeStart = React.useRef<{ x: number; y: number } | null>(null)
    const suppressClick = React.useRef(false)

    const later = (fn: () => void, ms: number) => {
        timers.current.push(setTimeout(fn, ms))
    }
    const clearTimers = () => {
        timers.current.forEach(clearTimeout)
        timers.current = []
    }
    const [opened, setOpened] = React.useState(false)
    const setCount = (n: number) => {
        countRef.current = n
        setFlippedCount(n)
        if (n > 0) setOpened(true)
    }
    const markTurning = (index: number, dir: 1 | -1) => {
        setTurning((t) => ({ ...t, [index]: dir }))
        later(() => setTurning((t) => { const n = { ...t }; delete n[index]; return n }), dur + 40)
    }
    const locked = () => performance.now() < lockUntil.current
    const lockFor = (ms: number) => { lockUntil.current = performance.now() + ms }

    React.useEffect(() => {
        clearTimers()
        setCount(0)
        setTurning({})
        lockUntil.current = 0
        return clearTimers
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [totalLeaves])

    const [closing, setClosing] = React.useState(false)
    const rewind = () => {
        // Flip the whole book over at once, back to the front cover. Until halfway, the back cover
        // stays on top of the stack; after that the front cover takes over as the stack lands.
        clearTimers()
        setTurning({})
        lockFor(dur + 40)
        setClosing(true)
        setCount(0)
        later(() => setClosing(false), dur / 2)
    }
    const goNext = () => {
        if (!totalLeaves || locked()) return
        const c = countRef.current
        if (c >= totalLeaves) { rewind(); return }
        lockFor(dur * 0.5)
        markTurning(c, 1)
        setCount(c + 1)
    }
    const goTo = (target: number) => {
        if (!totalLeaves) return
        const n = Math.max(0, Math.min(totalLeaves, target))
        const c = countRef.current
        if (n === c) return
        if (n === 0 && c >= totalLeaves) { rewind(); return }
        const dir: 1 | -1 = n > c ? 1 : -1
        for (let i = Math.min(c, n); i < Math.max(c, n); i++) markTurning(i, dir)
        lockFor(dur * 0.5)
        setCount(n)
    }
    const goPrev = () => {
        const c = countRef.current
        if (!c || locked()) return
        lockFor(dur * 0.5)
        markTurning(c - 1, -1)
        setCount(c - 1)
    }

    const onBackClick = () => {
        if (suppressClick.current) return
        if (totalLeaves > 0 && countRef.current >= totalLeaves) {
            if (!locked()) rewind()
        } else goPrev()
    }
    const pageCount = rawImages.length
    React.useEffect(() => {
        if (bookId) publishPage(bookId, { count: flippedCount, leaves: totalLeaves, pages: pageCount })
    }, [bookId, flippedCount, totalLeaves, pageCount])
    const progress = totalLeaves ? flippedCount / totalLeaves : 0
    const onTrackClick = (event: React.MouseEvent<HTMLDivElement>) => {
        const r = event.currentTarget.getBoundingClientRect()
        if (r.width > 0) goTo(Math.round(((event.clientX - r.left) / r.width) * totalLeaves))
    }
    const glowClass = bendName + "glow"
    const peelClass = bendName + "peel"
    // ---- Scroll peel: the cover's corner folds back to show the real next page, until the book is opened ----
    const peeling = scrollPeel && !opened && totalLeaves > 1
    React.useEffect(() => {
        const el = rootRef.current
        if (!peeling || !el) return
        let raf = 0
        const update = () => {
            raf = 0
            let t = 1
            if (!reduceMotion) {
                const r = el.getBoundingClientRect()
                const vh = window.innerHeight || document.documentElement.clientHeight
                const d = Math.abs(r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)
                t = Math.max(0, Math.min(1, (1 - d) / 0.75))
                t = t * t * (3 - 2 * t)
            }
            el.style.setProperty("--peel", (pw * peelSize * t).toFixed(1) + "px")
        }
        const queue = () => { if (!raf) raf = requestAnimationFrame(update) }
        update()
        window.addEventListener("scroll", queue, { passive: true })
        window.addEventListener("resize", queue)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", queue)
            window.removeEventListener("resize", queue)
            el.style.removeProperty("--peel")
        }
    }, [peeling, reduceMotion, pw, peelSize])
    const rootClass = bendName + "root"
    const isClosed = flippedCount === 0
    const atEnd = totalLeaves > 0 && flippedCount >= totalLeaves
    const spreadOpen = !isClosed && !atEnd
    // Closed cover and final back cover sit centered; open spreads are centered between both pages.
    const centerShift = isClosed ? 0 : atEnd ? pw : pw / 2

    // ---- Fit to the viewport (scale down + nudge so the book never runs off-screen) ----
    const needW = spreadOpen ? pw * 2 : pw
    const [fit, setFit] = React.useState({ scale: 1, dx: 0 })
    React.useEffect(() => {
        const update = () => {
            const el = rootRef.current
            if (!el) return
            const vw = document.documentElement.clientWidth || window.innerWidth
            const scale = Math.min(1, Math.max(120, vw - VIEW_MARGIN * 2) / needW)
            const r = el.getBoundingClientRect()
            const cx = r.left + r.width / 2
            const half = (needW * scale) / 2
            let dx = 0
            if (cx - half < VIEW_MARGIN) dx = VIEW_MARGIN - (cx - half)
            else if (cx + half > vw - VIEW_MARGIN) dx = vw - VIEW_MARGIN - (cx + half)
            setFit((f) => (Math.abs(f.scale - scale) < 0.001 && Math.abs(f.dx - dx) < 0.5 ? f : { scale, dx }))
        }
        update()
        window.addEventListener("resize", update)
        return () => window.removeEventListener("resize", update)
    }, [needW, pw])

    const shadowCol = shadow.color || "#000"
    const closedBookShadow = shadow.offsetX + "px " + shadow.offsetY + "px " + shadow.blur + "px " + shadow.spread + "px " + shadowCol
    const hitZ = totalLeaves * 4 + 20
    const hitBase: React.CSSProperties = {
        position: "absolute", top: 0, width: pw, height: ph, zIndex: hitZ, border: 0, padding: 0,
        background: "transparent", cursor: "pointer", pointerEvents: "auto",
        touchAction: "pan-y", WebkitTapHighlightColor: "transparent",
    }

    const onPointerDown = (event: React.PointerEvent) => {
        swipeStart.current = { x: event.clientX, y: event.clientY }
    }
    const onPointerUp = (event: React.PointerEvent) => {
        const start = swipeStart.current
        swipeStart.current = null
        if (!start) return
        const dx = event.clientX - start.x
        const dy = event.clientY - start.y
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            suppressClick.current = true
            setTimeout(() => { suppressClick.current = false }, 80)
            if (dx < 0) goNext()
            else goPrev()
        }
    }
    const onKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === "ArrowRight") goNext()
        else if (event.key === "ArrowLeft") goPrev()
    }

    return (
        <div
            ref={rootRef}
            className={rootClass}
            style={{
                width,
                height,
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                ...style,
                overflow: "visible",
                pointerEvents: "auto",
            }}
        >
            <style>{(hoverGlow ? "." + glowClass + " { opacity: 0; transition: opacity " + (reduceMotion ? 0 : 240) + "ms ease; } @media (hover: hover) { ." + rootClass + ":hover ." + glowClass + " { opacity: 0.3; } } " : "") +
                (peeling ? "." + peelClass + " { clip-path: polygon(0 0, 100% 0, 100% calc(100% - var(--peel, 0px)), calc(100% - var(--peel, 0px)) 100%, 0 100%); }" : "")}</style>
            <div
                style={{
                    width: pw,
                    height: ph,
                    position: "relative",
                    flexShrink: 0,
                    transformOrigin: "50% 50%",
                    transform: "translateX(" + fit.dx + "px) scale(" + fit.scale + ")",
                    transition,
                }}
            >
                <div
                    onPointerDown={onPointerDown}
                    onPointerUp={onPointerUp}
                    onPointerCancel={() => { swipeStart.current = null }}
                    onKeyDown={onKeyDown}
                    style={{
                        width: pw,
                        height: ph,
                        position: "relative",
                        userSelect: "none",
                        transform: "translateX(" + centerShift + "px)",
                        transition: transition + ", box-shadow " + dur + "ms " + EASE,
                        boxShadow: isClosed ? closedBookShadow : "0px 0px 0px 0px transparent",
                    }}
                >
                    {hoverGlow && totalLeaves > 0 && (
                        <div
                            aria-hidden="true"
                            className={glowClass}
                            style={{
                                position: "absolute", top: 0, left: isClosed ? 0 : -pw, width: spreadOpen ? pw * 2 : pw, height: ph,
                                borderRadius, boxShadow: "0 0 18px 0px " + glowColor,
                                pointerEvents: "none", zIndex: 0,
                                transition: "opacity " + (reduceMotion ? 0 : 240) + "ms ease, left " + dur + "ms " + EASE + ", width " + dur + "ms " + EASE,
                            }}
                        />
                    )}
                    {flippedCount > 0 && (
                        <button
                            type="button"
                            aria-label={atEnd ? "Return to front cover" : "Previous page"}
                            onClick={onBackClick}
                            style={{ ...hitBase, left: -pw }}
                        />
                    )}
                    {totalLeaves > 0 && (
                        <button
                            type="button"
                            aria-label={atEnd ? "Return to front cover" : "Next page"}
                            onClick={() => { if (!suppressClick.current) goNext() }}
                            style={{ ...hitBase, left: 0 }}
                        />
                    )}
                    {peeling && (
                        <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: hitZ - 1, pointerEvents: "none" }}>
                            {/* shadow the lifted corner casts on the next page */}
                            <div style={{
                                position: "absolute", right: 0, bottom: 0, width: "var(--peel, 0px)", height: "var(--peel, 0px)",
                                background: "linear-gradient(to bottom right, transparent 50%, rgba(0,0,0,0.38) 50%, rgba(0,0,0,0) 78%)",
                                clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
                            }} />
                            <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(-1px -1px 2px rgba(0,0,0,0.25))" }}>
                                <div style={{
                                    position: "absolute", inset: 0, overflow: "hidden",
                                    clipPath: "polygon(calc(100% - var(--peel, 0px)) 100%, 100% calc(100% - var(--peel, 0px)), calc(100% - var(--peel, 0px)) calc(100% - var(--peel, 0px)))",
                                }}>
                                    {/* Folding the corner over a 45 degree line shows the back of the cover turned 90 degrees. */}
                                    <div style={{
                                        position: "absolute", left: 0, top: 0, width: pw, height: ph, background: "#fff",
                                        transformOrigin: "0 0",
                                        transform: "translate(calc(" + (pw + ph) + "px - var(--peel, 0px)), calc(" + ph + "px - var(--peel, 0px))) rotate(90deg)",
                                    }}>
                                        {leafPairs[0][1] && <img src={leafPairs[0][1]} alt="" draggable={false} decoding="async" style={imgStyle} />}
                                    </div>
                                    <div style={{
                                        position: "absolute", right: 0, bottom: 0, width: "var(--peel, 0px)", height: "var(--peel, 0px)",
                                        background: "linear-gradient(to top left, transparent 50%, rgba(0,0,0,0.2) 50%, rgba(255,255,255,0.18) 72%, rgba(0,0,0,0.06) 100%)",
                                    }} />
                                </div>
                            </div>
                        </div>
                    )}
                    {leafPairs.map(([frontSrc, backSrc], index) => {
                        const isFlipped = index < flippedCount
                        const dir = turning[index]
                        const base = totalLeaves * 2 + 1
                        const zIndex = closing
                            ? index + 1
                            : dir
                                ? dir === 1 ? base + index : base + (totalLeaves - index)
                                : isFlipped ? index + 1 : totalLeaves - index
                        return (
                            <div key={index} style={{ position: "absolute", inset: 0, zIndex, perspective: 2500, pointerEvents: "none" }}>
                                <div style={{
                                    position: "absolute", inset: 0,
                                    transformOrigin: "0% 50%",
                                    transformStyle: "preserve-3d",
                                    transform: "rotateY(" + (isFlipped ? -180 : 0) + "deg)",
                                    transition,
                                    willChange: dir || closing ? "transform" : undefined,
                                }}>
                                    <div className={peeling && index === 0 ? peelClass : undefined} style={{ ...faceStyle, transform: "translateZ(0.5px)", borderRadius: "0px " + borderRadius + "px " + borderRadius + "px 0px" }}>
                                        {frontSrc && index <= reach && (
                                            <img src={frontSrc} alt={altFor(index * 2)} draggable={false} loading={index === 0 ? "eager" : "lazy"} decoding="async" style={imgStyle} />
                                        )}
                                        <div style={spineGradient} />
                                    </div>
                                    <div style={{ ...faceStyle, transform: "rotateY(180deg) translateZ(0.5px)", borderRadius: borderRadius + "px 0px 0px " + borderRadius + "px" }}>
                                        {backSrc && index <= reach && (
                                            <img src={backSrc} alt={altFor(index * 2 + 1)} draggable={false} loading="lazy" decoding="async" style={imgStyle} />
                                        )}
                                        <div style={{ ...spineGradient, left: "auto", right: 0, transform: "scaleX(-1)" }} />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
                {showProgress && totalLeaves > 0 && (
                    <div
                        role="slider"
                        aria-label="Page"
                        aria-valuemin={0}
                        aria-valuemax={totalLeaves}
                        aria-valuenow={flippedCount}
                        aria-valuetext={"page " + pageLabel({ count: flippedCount, leaves: totalLeaves, pages: pageCount }) + " of " + pageCount}
                        onClick={onTrackClick}
                        style={{
                            position: "absolute", left: 0, width: pw, top: ph + progressGap - 6, height: 13,
                            cursor: "pointer", pointerEvents: "auto", WebkitTapHighlightColor: "transparent",
                        }}
                    >
                        <div style={{ position: "absolute", left: 0, right: 0, top: 6, height: 1, background: progressColor, opacity: 0.15 }} />
                        <div style={{
                            position: "absolute", left: 0, top: 6, height: 1, width: progress * 100 + "%",
                            background: progressColor, opacity: 0.75, transition: "width " + dur + "ms " + EASE,
                        }} />
                    </div>
                )}
            </div>
        </div>
    )
}

interface CountProps {
    bookId?: string
    fontFamily?: string
    fontSize?: number
    fontWeight?: number
    color?: string
    numberColor?: string
    style?: React.CSSProperties
}

/** Shows the page a book is on, like "4 - 5 / 20". Give it the same Book ID as the book. */
export function BookPageCount(props: CountProps) {
    const { bookId = "", fontFamily = "Neue Haas Unica Pro", fontSize = 13, fontWeight = 400, color = "#a3a3a3", numberColor = "#d4d4d4", style } = props
    const [, force] = React.useReducer((x: number) => x + 1, 0)
    React.useEffect(() => {
        if (!bookId) return
        const st = getStore(bookId)
        st.listeners.add(force)
        force()
        return () => { st.listeners.delete(force) }
    }, [bookId])
    const state = bookId ? getStore(bookId).state : { count: 0, leaves: 0, pages: 0 }
    const label = pageLabel(state)
    return (
        <div style={{
            ...style, whiteSpace: "nowrap", fontFamily: '"' + fontFamily + '", sans-serif', fontSize, fontWeight,
            lineHeight: 1.2, color, fontVariantNumeric: "tabular-nums", userSelect: "none",
        }}>
            {state.pages ? (<><span style={{ color: numberColor }}>{label}</span>{" / " + state.pages}</>) : ""}
        </div>
    )
}

const faceStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    backgroundColor: "#fff",
    overflow: "hidden",
}

const imgStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
}

const spineGradient: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: "12%",
    background: "linear-gradient(to right, rgba(0,0,0,0.1), transparent)",
    pointerEvents: "none",
}
