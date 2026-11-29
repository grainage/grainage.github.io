// PREVIEW ONLY: /spectrummag/photos/grid, /masonry and /pinned show the Spectrum page with each photo layout.
import SpectrumPage from "@/components/SpectrumPage"
import type { PhotoLayout } from "@/components/SpectrumPhotos"

export const metadata = { title: "Spectrum Magazine", robots: { index: false } }
export const dynamicParams = false
export function generateStaticParams() {
    return [{ layout: "grid" }, { layout: "masonry" }, { layout: "pinned" }]
}

export default async function Preview({ params }: { params: Promise<{ layout: string }> }) {
    const { layout } = await params
    return <SpectrumPage photos={layout as PhotoLayout} />
}
