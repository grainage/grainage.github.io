"use client"

import { FADE, useRevealed } from "@/lib/useRevealed"

// Home intro: fixed at the top, visible until the first scroll, then it fades out and the nav fades in.
export default function Intro() {
    const gone = useRevealed()
    return (
        <p
            className="base-head intro"
            style={{
                position: "fixed", top: 16, zIndex: 5,
                opacity: gone ? 0 : 1, transition: FADE, pointerEvents: gone ? "none" : undefined,
            }}
        >
            Rudra Karpe <span className="muted">is primarily a visual &amp; experimental designer, dipping toes into any medium of work that sparks curiosity. I have an intrinsic passion for exercising the practices of art and design with an untethered approach. Self-expression is at the core of my design philosophy.</span>
        </p>
    )
}
