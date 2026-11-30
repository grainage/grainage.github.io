"use client"

import { Analytics } from "@vercel/analytics/next"

// Vercel Web Analytics, skipping the owner's own visits.
// Open any page with ?notrack=1 once per browser to stop counting that browser,
// and ?notrack=0 to start counting it again.
const KEY = "rk-notrack"

function isOptedOut(): boolean {
    try {
        const flag = new URLSearchParams(window.location.search).get("notrack")
        if (flag === "1") localStorage.setItem(KEY, "1")
        if (flag === "0") localStorage.removeItem(KEY)
        return localStorage.getItem(KEY) === "1"
    } catch {
        return false
    }
}

export default function SiteAnalytics() {
    // Vercel Analytics only works on Vercel; the GitHub Pages build skips it.
    if (process.env.NEXT_PUBLIC_HOST !== "vercel") return null
    return <Analytics beforeSend={(event) => (isOptedOut() ? null : event)} />
}
