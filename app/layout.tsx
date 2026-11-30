import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
    title: { default: "Rudra Karpe", template: "%s · Rudra Karpe" },
    description: "Portfolio of Rudra Karpe, a visual and experimental designer working across publications, identity, lettering and writing.",
}

export const viewport: Viewport = { themeColor: "#0d0d0d" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                {/* Fonts are bundled from /public/fonts (see globals.css); no external font requests */}
            </head>
            <body>
                {children}
            </body>
        </html>
    )
}
