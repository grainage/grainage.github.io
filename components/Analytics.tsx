"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

// GoatCounter: cookie-free, no banner. Put the site code (the part before .goatcounter.com) here.
// While it is empty, nothing loads. count.js already skips localhost.
const CODE = "grainage"

declare global {
    interface Window {
        goatcounter?: { count?: (o: { path: string }) => void; no_onload?: boolean }
    }
}

export default function Analytics() {
    const path = usePathname()

    useEffect(() => {
        if (!CODE) return
        window.goatcounter = { ...window.goatcounter, no_onload: true }
        if (document.getElementById("gc")) return
        const s = document.createElement("script")
        s.id = "gc"
        s.async = true
        s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`
        s.src = "https://gc.zgo.at/count.js"
        document.body.appendChild(s)
    }, [])

    // Count the first load and every client-side route change.
    useEffect(() => {
        if (!CODE) return
        let tries = 0
        const t = setInterval(() => {
            if (window.goatcounter?.count) {
                clearInterval(t)
                window.goatcounter.count({ path })
            } else if (++tries > 50) clearInterval(t)
        }, 100)
        return () => clearInterval(t)
    }, [path])

    return null
}
