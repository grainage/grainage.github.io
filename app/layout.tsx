import type { Metadata, Viewport } from "next"
import "./globals.css"
import SiteAnalytics from "@/components/SiteAnalytics"

export const metadata: Metadata = {
    title: { default: "Rudra Karpe", template: "%s · Rudra Karpe" },
    description: "Portfolio of Rudra Karpe, a visual and experimental designer working across publications, identity, lettering and writing.",
}

export const viewport: Viewport = { themeColor: "#0d0d0d" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                {/* Array (Fontshare, free) and Intel One Mono (Google Fonts, free) */}
                <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
                <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=array@600&display=swap" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Intel+One+Mono:wght@700&family=Inter:wght@400;700&display=swap" />
            </head>
            <body>
                {children}
                <SiteAnalytics />
            </body>
        </html>
    )
}
