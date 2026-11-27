"use client"

// Nav reveal (ported from NavReveal.tsx): on first load the intro text is shown and the nav is hidden.
// As soon as the visitor scrolls, the nav fades in and the intro fades out, until the page is refreshed.

import { useEffect, useState } from "react"

const SCROLL_THRESHOLD = 4
let revealed = false
const listeners = new Set<() => void>()

function reveal() {
    if (revealed) return
    revealed = true
    listeners.forEach((listener) => listener())
}

export function useRevealed() {
    const [value, setValue] = useState(false)
    useEffect(() => {
        const sync = () => setValue(revealed)
        sync()
        listeners.add(sync)
        const onScroll = () => {
            const y = window.scrollY || document.documentElement.scrollTop || 0
            if (y > SCROLL_THRESHOLD) reveal()
        }
        window.addEventListener("scroll", onScroll, { passive: true, capture: true })
        onScroll()
        return () => {
            listeners.delete(sync)
            window.removeEventListener("scroll", onScroll, true)
        }
    }, [])
    return value
}

// Same feel as the Framer fade: 0.35s, ease [0.22, 1, 0.36, 1]
export const FADE = "opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1)"
