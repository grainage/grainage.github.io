import Nav from "@/components/Nav"
import s from "./about.module.css"

export const metadata = { title: "about" }

const MAIL = "karperudra2525@gmail.com"

// Education and experience come from the resume (Dec 2026). Phone left off the site on purpose.
export default function About() {
    return (
        <>
            <Nav />
            <main className={s.wrap}>
                <h1 style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>about</h1>
                <div className={s.side}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className={s.photo} src="/about/rudra.jpg" alt="Portrait of Rudra Karpe" width={1000} height={1500} />
                    <div className={"medium-head " + s.contact}>
                        <a href={"mailto:" + MAIL}>{MAIL}</a>
                        <a href="/about/rudra-karpe-cv.pdf" target="_blank" rel="noopener">cv (pdf)</a>
                        <a href="https://instagram.com/licensegrainage" target="_blank" rel="noopener">instagram @licensegrainage</a>
                    </div>
                </div>
                <div>
                    <p className={"base-head " + s.bio}>
                        Rudra Karpe <span className="muted">is primarily a visual &amp; experimental designer, dipping toes into any medium of work that sparks curiosity. I have an intrinsic passion for exercising the practices of art and design with an untethered approach. Self-expression is at the core of my design philosophy.</span>
                    </p>
                    <div className={"medium-head " + s.rows}>
                        <section>
                            <p className={"muted " + s.label}>based in</p>
                            <p style={{ margin: 0 }}>Ahmedabad, where I study.<br />Originally from Pune.</p>
                        </section>
                        <section>
                            <p className={"muted " + s.label}>education</p>
                            <ul className={s.list}>
                                <li className={s.item}><span className="muted">2024 – now</span><span>B.Des (Hons.) Communication Design,<br /><span className={s.nb}>Unitedworld Institute of Design</span></span></li>
                                <li className={s.item}><span className="muted">2021 – 2023</span><span>Symbiosis College of Arts and Commerce,<br />11th and 12th grade</span></li>
                                <li className={s.item}><span className="muted">2010 – 2020</span><span>Amanora School, Ryan Education,<br />primary and high school</span></li>
                            </ul>
                        </section>
                        <section>
                            <p className={"muted " + s.label}>experience</p>
                            <ul className={s.list}>
                                <li className={s.item}><span className="muted">2025</span><span>Art Director, Annual Communication<br />Design Showcase. Narrative decisions,<br />direction, cinematography and editing<br />for social media and video collaterals.</span></li>
                                <li className={s.item}><span className="muted">2025 – 2026</span><span>Member, college photography club.<br />Shooting college events, editing and<br />colour grading images and videos.</span></li>
                            </ul>
                        </section>
                        <section>
                            <p className={"muted " + s.label}>tools</p>
                            <p style={{ margin: 0 }}>DaVinci Resolve, InDesign, Lightroom,<br />Photoshop, Illustrator, Figma, FL Studio.</p>
                        </section>
                        <section>
                            <p className={"muted " + s.label}>languages</p>
                            <p style={{ margin: 0 }}>English, Hindi, Marathi.</p>
                        </section>
                    </div>
                </div>
            </main>
        </>
    )
}
