"use client"
import { useState } from "react"
import PhotoRows, { type Photo } from "@/components/PhotoRows"
import { m } from "@/lib/media"
import s from "./HeadshotSheet.module.css"

const COUNT = 28
const photos = (bw: boolean): Photo[] =>
    Array.from({ length: COUNT }, (_, i) => {
        const id = "headshots-" + String(i + 1).padStart(2, "0") + (bw ? "-bw" : "")
        return { thumb: m(id + "-thumb.webp"), full: m(id + ".webp"), w: 2, h: 3, alt: `Headshot ${i + 1} of ${COUNT}, ${bw ? "black and white" : "colour"}` }
    })

/** Contact sheet of every headshot, with a quiet toggle above it to switch the whole sheet (and the enlarged view) between colour and black and white. */
export default function HeadshotSheet() {
    const [bw, setBw] = useState(false)
    return (
        <>
            <div className={s.toggle + " tiny-head"} role="group" aria-label="Colour or black and white">
                <button type="button" aria-pressed={!bw} onClick={() => setBw(false)}>colour</button>
                <span aria-hidden="true">/</span>
                <button type="button" aria-pressed={bw} onClick={() => setBw(true)}>black &amp; white</button>
            </div>
            <PhotoRows photos={photos(bw)} rows={Array(4).fill(7)} phoneRows={Array(7).fill(4)} />
        </>
    )
}
