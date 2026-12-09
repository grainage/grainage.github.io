"use client"

import { useEffect, useState } from "react"

// Microsoft Clarity (click and scroll heatmaps). Paste the project ID from clarity.microsoft.com
// (Settings > Overview). While it is empty, nothing loads and no banner shows.
const CLARITY_ID = "zp029y0ohr"
const KEY = "rk-clarity-consent" // "yes" | "no"

declare global {
    interface Window {
        clarity?: (...a: unknown[]) => void
    }
}

function load() {
    if (document.getElementById("clarity-js")) return
    const w = window as Window & { clarity?: { q?: unknown[] } & ((...a: unknown[]) => void) }
    w.clarity =
        w.clarity ||
        function (...a: unknown[]) {
            ;((w.clarity as { q?: unknown[] }).q = (w.clarity as { q?: unknown[] }).q || []).push(a)
        }
    const s = document.createElement("script")
    s.id = "clarity-js"
    s.async = true
    s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`
    document.head.appendChild(s)
    // Tell Clarity the visitor said yes to analytics cookies (and no to ad cookies).
    window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" })
}

export default function ConsentClarity() {
    const [ask, setAsk] = useState(false)

    useEffect(() => {
        if (!CLARITY_ID) return
        // ?analytics=reset brings the banner back so a visitor can change their mind.
        if (new URLSearchParams(location.search).get("analytics") === "reset") {
            try { localStorage.removeItem(KEY) } catch {}
        }
        let v: string | null = null
        try { v = localStorage.getItem(KEY) } catch {}
        if (v === "yes") load()
        else if (v !== "no") setAsk(true)
    }, [])

    if (!ask) return null

    const choose = (v: "yes" | "no") => {
        try { localStorage.setItem(KEY, v) } catch {}
        setAsk(false)
        if (v === "yes") load()
    }

    return (
        <div
            role="dialog"
            aria-label="analytics consent"
            style={{
                position: "fixed", left: "50%", transform: "translateX(-50%)", bottom: 12, zIndex: 50, width: "min(360px, calc(100vw - 32px))",
                background: "#0d0d0d", border: "1px solid #fff", padding: "12px 14px", boxShadow: "0 8px 40px rgba(0,0,0,.7)",
                font: "13px/1.4 var(--font-unica), sans-serif", color: "#eee",
            }}
        >
            <p style={{ margin: 0, textWrap: "balance" }}>may i use microsoft clarity to see where visitors click and scroll?</p>
            <p style={{ margin: "6px 0 0", color: "#999", fontSize: 12 }}>
                i only do this to understand how people use this site and to improve it. it sets cookies and records
                anonymous activity. it stays off unless you accept.
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                <button onClick={() => choose("yes")} style={{ all: "unset", cursor: "pointer", color: "#fff", padding: "12px 10px 8px 0", minWidth: 44 }}>accept</button>
                <button onClick={() => choose("no")} style={{ all: "unset", cursor: "pointer", color: "#aaa", padding: "12px 10px 8px" }}>no thanks</button>
            </div>
        </div>
    )
}
