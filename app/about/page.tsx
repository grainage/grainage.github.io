import Nav from "@/components/Nav"
import s from "./about.module.css"

export const metadata = { title: "about" }

const MAIL = "rudrakarpe.art@gmail.com"
// Hand-set: wide screens break after "d" and "b", phones after "p" and "b". Words unchanged.
const BIO: [string, "d" | "p" | "b" | ""][] = [
    ["Hey, I'm Rudra! I'm a visual and", "p"],
    ["experimental designer,", "d"],
    ["dipping", "p"],
    ["toes into any medium of work", "p"],
    ["that sparks curiosity.", "d"],
    ["I have an", "p"],
    ["intrinsic passion for exercising", "p"],
    ["the practices of", "d"],
    ["art and design", "p"],
    ["with an untethered approach.", "b"],
    ["Self-expression is at the core", "p"],
    ["of my design philosophy.", ""],
]

type Row = { years?: string; text: string[]; role?: string[] }
const SECTIONS: Record<string, Row[]> = {
    "based in": [{ text: ["Ahmedabad, where I study.", "Originally from Pune."] }],
    languages: [{ text: ["English, Hindi, Marathi."] }],
    tools: [{ text: ["DaVinci Resolve, InDesign, Lightroom,", "Photoshop, Illustrator, Figma, FL Studio."] }],
    education: [
        { years: "2024 – now", text: ["B.Des (Hons.) Communication Design,", "Unitedworld Institute of Design"] },
        { years: "2021 – 2023", text: ["Symbiosis College of Arts", "and Commerce, 11th and 12th grade"] },
        { years: "2010 – 2020", text: ["Amanora School, Ryan Education,", "primary and high school"] },
    ],
    experience: [
        { years: "Aug – Nov 2026", role: ["Graphic Design Intern,", "Ideakicks"], text: ["Social Media Posts,", "Branding Guidelines,", "Marketing Strategy"] },
        { years: "2025", role: ["Art Director, Annual", "Communication Design Showcase"], text: ["Narrative decisions, direction,", "cinematography and editing for", "social media and video collaterals."] },
        { years: "2025 – 2026", role: ["Member of College", "Photography Club"], text: ["Shooting college events, editing and", "colour grading images and videos."] },
    ],
}

function Sec({ label }: { label: string }) {
    return (
        <section className={s.sec}>
            <p className="muted">{label}</p>
            {SECTIONS[label].map((r, i) => (
                <p key={i}>
                    {r.years && <span className="muted">{r.years}<br /></span>}
                    {r.role && <span>{r.role.map((t, j) => <span key={j}>{t}{j < r.role!.length - 1 && <>{" "}<br className={s.soft} /></>}</span>)}<br /></span>}
                    <span className={r.role ? s.desc : undefined}>{r.text.map((t, j) => <span key={j}>{t}{j < r.text.length - 1 && <>{" "}<br className={s.soft} /></>}</span>)}</span>
                </p>
            ))}
        </section>
    )
}

// Statement across the top, then columns: portrait and contact; based in, languages and tools; experience; education.
export default function About() {
    return (
        <>
            <Nav />
            <main className={s.wrap}>
                <h1 style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>about</h1>
                <p className={"base-head " + s.bio}>{BIO.map(([w, b], i) => <span key={i}>{w}{i < BIO.length - 1 && " "}{b && b !== "b" && <br className={s["b" + b]} />}{b === "b" && <br />}</span>)}</p>
                <div className={"medium-head " + s.cols}>
                    <div className={s.col}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className={s.photo} src="/about/rudra.webp" alt="Portrait of Rudra Karpe" width={1000} height={1500} />
                        <div className={s.contact}>
                            <a href={"mailto:" + MAIL}>{MAIL}</a>
                            <a href="https://instagram.com/licensegrainage" target="_blank" rel="noopener">instagram @licensegrainage</a>
                            <a href="/about/rudra-karpe-cv.pdf" target="_blank" rel="noopener">cv (pdf)</a>
                        </div>
                        <p className={s.quote}>let the world feel itself<br />through your eyes</p>
                    </div>
                    <div className={s.col}><Sec label="based in" /><Sec label="languages" /><Sec label="tools" /></div>
                    <div className={s.col}><Sec label="experience" /></div>
                    <div className={s.col}><Sec label="education" /></div>
                </div>
            </main>
        </>
    )
}
