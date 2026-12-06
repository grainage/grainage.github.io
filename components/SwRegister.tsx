"use client"
import { useEffect } from "react"
import { BASE } from "@/lib/media"

/** Registers the small cache worker (public/sw.js) once the page has finished loading. */
export default function SwRegister() {
    useEffect(() => {
        if (!("serviceWorker" in navigator) || location.hostname === "localhost") return
        const go = () => navigator.serviceWorker.register(`${BASE}/sw.js`).catch(() => {})
        if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true })
    }, [])
    return null
}
