// Shared content for the /about layout previews (planning only, not linked anywhere).
export const MAIL = "karperudra2525@gmail.com"
export const BIO = "is primarily a visual & experimental designer, dipping toes into any medium of work that sparks curiosity. I have an intrinsic passion for exercising the practices of art and design with an untethered approach. Self-expression is at the core of my design philosophy."
export type Row = { years?: string; text: string[] }
export const SECTIONS: { label: string; rows: Row[] }[] = [
    { label: "based in", rows: [{ text: ["Ahmedabad, where I study.", "Originally from Pune."] }] },
    { label: "education", rows: [
        { years: "2024 – now", text: ["B.Des (Hons.) Communication Design,", "Unitedworld Institute of Design"] },
        { years: "2021 – 2023", text: ["Symbiosis College of Arts", "and Commerce, 11th and 12th grade"] },
        { years: "2010 – 2020", text: ["Amanora School, Ryan Education,", "primary and high school"] },
    ] },
    { label: "experience", rows: [
        { years: "2025", text: ["Art Director, Annual Communication", "Design Showcase. Narrative decisions,", "direction, cinematography and editing", "for social media and video collaterals."] },
        { years: "2025 – 2026", text: ["Member, college photography club.", "Shooting college events, editing and", "colour grading images and videos."] },
    ] },
    { label: "tools", rows: [{ text: ["DaVinci Resolve, InDesign, Lightroom,", "Photoshop, Illustrator, Figma, FL Studio."] }] },
    { label: "languages", rows: [{ text: ["English, Hindi, Marathi."] }] },
]
export function Lines({ text }: { text: string[] }) {
    return <>{text.map((t, i) => <span key={i}>{t}{i < text.length - 1 && <br />}</span>)}</>
}
export function Contact({ className }: { className?: string }) {
    return (
        <div className={className}>
            <a href={"mailto:" + MAIL}>{MAIL}</a>
            <a href="/about/rudra-karpe-cv.pdf" target="_blank" rel="noopener">cv (pdf)</a>
            <a href="https://instagram.com/licensegrainage" target="_blank" rel="noopener">instagram @licensegrainage</a>
        </div>
    )
}
export function Bio({ className }: { className?: string }) {
    return <p className={"base-head " + (className || "")}>Rudra Karpe <span className="muted">{BIO}</span></p>
}
export function Photo({ className }: { className?: string }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={className} src="/about/rudra.jpg" alt="Portrait of Rudra Karpe" width={1000} height={1500} />
}
