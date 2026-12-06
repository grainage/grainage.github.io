import type { Metadata, Viewport } from "next"
import "./globals.css"
import Analytics from "@/components/Analytics"
import ConsentClarity from "@/components/ConsentClarity"
import SwRegister from "@/components/SwRegister"

const DESC = "Portfolio of Rudra Karpe, a visual and experimental designer working across publications, identity, lettering and writing."

// Link previews (WhatsApp, LinkedIn, email) use the square crop of the /about portrait (public/og.jpg).
// The tab icon is app/icon.png (a tighter crop of the same photo).
export const metadata: Metadata = {
    metadataBase: new URL("https://grainage.github.io"),
    title: { default: "Rudra Karpe", template: "%s · Rudra Karpe" },
    description: DESC,
    openGraph: { type: "website", siteName: "Rudra Karpe", title: "Rudra Karpe", description: DESC, url: "/", images: [{ url: "/og.jpg", width: 1200, height: 1200, alt: "Portrait of Rudra Karpe" }] },
    twitter: { card: "summary", title: "Rudra Karpe", description: DESC, images: ["/og.jpg"] },
}

// Images fade in over 0.2 s as they finish loading, instead of popping in half-drawn.
// Runs before the page paints so nothing that is already loaded ever blinks. Off with reduced motion.
const FADE_IN = `(function(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;function done(i){if(i.dataset.fade!=="0")return;i.dataset.fade="1";setTimeout(function(){i.removeAttribute("data-fade")},300)}function seen(){try{return sessionStorage.getItem("homeSeen")==="1"}catch(e){return false}}function prep(i){if(i.closest(".hero")||(i.closest("[data-grid]")&&seen())||i.dataset.fade||(i.complete&&i.naturalWidth))return;i.dataset.fade="0";i.addEventListener("load",function(){done(i)},{once:true});i.addEventListener("error",function(){done(i)},{once:true})}new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.tagName==="IMG")prep(n);else if(n.querySelectorAll)n.querySelectorAll("img").forEach(prep)})})}).observe(document.documentElement,{childList:true,subtree:true})})()`

export const viewport: Viewport = { themeColor: "#0d0d0d" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                {/* Fonts are bundled from /public/fonts (see globals.css); no external font requests */}
                <script dangerouslySetInnerHTML={{ __html: FADE_IN }} />
            </head>
            <body>
                {children}
                <Analytics />
                <ConsentClarity />
                <SwRegister />
            </body>
        </html>
    )
}
