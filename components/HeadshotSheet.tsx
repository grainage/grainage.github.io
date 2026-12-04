"use client"
import { useState } from "react"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "./HeadshotSheet.module.css"

const COUNT = 28
const photos: Photo[] =
    Array.from({ length: COUNT }, (_, i) => {
        const id = "headshots-" + String(i + 1).padStart(2, "0")
        return { thumb: m(id + "-bw-thumb.webp"), full: m(id + "-bw.webp"), over: { thumb: m(id + "-thumb.webp"), full: m(id + ".webp") }, w: 2, h: 3, alt: `Headshot ${i + 1} of ${COUNT}` }
    })

/** Contact sheet of every headshot, with a quiet toggle above it to switch the whole sheet (and the enlarged view) between colour and black and white. */
export default function HeadshotSheet() {
    const [bw, setBw] = useState(true) // opens on black and white; color fades in over it
    return (
        <>
            <div className={s.toggle + " tiny-head"} role="group" aria-label="Black and white or color">
                <button type="button" aria-pressed={bw} onClick={() => setBw(true)}>b&amp;w</button>
                <span aria-hidden="true">/</span>
                <button type="button" aria-pressed={!bw} onClick={() => setBw(false)}>color</button>
            </div>
            <PhotoRows photos={photos} overOn={!bw} rows={[8, 8, 8, 4]} fillTo={8} maxWidth={760} phoneRows={Array(7).fill(4)} />
        </>
    )
}
