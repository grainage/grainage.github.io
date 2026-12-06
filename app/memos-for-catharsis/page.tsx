import { Hero, Info, Label, Pic, ProjectPage, rag } from "@/components/Project"
import CharmCursor from "@/components/CharmCursor"
import CdCase from "@/components/CdCase"
import { m } from "@/lib/media"
import s from "../project.module.css"

const VOICES = ["Beetlejuice and his manager. Instagram", "Instagram video", "Abhik Gupta", "Rex Orange County. Instagram video", "Parth Joshi. His unnamed family friends", "sign crushes motorist", "Loiter Squad. YouTube", "ultimatesonicfan6000. YouTube", "Parth Joshi", "Rex Orange County. Instagram live", "A group of my friends", "Aryan Verulkar", "Frank Ocean. Instagram", "Unnamed", "A group of my friends"]
const MUSIC = ["The Swan That Lures The Deer - jamie’s youtube channel", "The Swan That Lures The Deer - jamie’s youtube channel", "Nanou2 - Aphex Twin", "All I Want For Christmas Is You - Mariah Carey (Cover by Rex Orange County)", "Ww - Other Nothing", "fight club - sign crushes motorist", "#3 - Aphex Twin", "Zelda’s Lullaby - The Legend of Zelda", "Instrumental 3 - florist", "Still Crazy After All These Years - Paul Simon (Cover by Rex Orange County)", "Karen 3 - Småland", "Gymnopédie No.1 - Erik Satie", "Unnamed snippet - Frank Ocean", "Running Around - Buddy Ross", "Jyoti - r mccarthy"]

export const metadata = { title: "memos for catharsis" }

export default function MemosForCatharsis() {
    return (
        <ProjectPage>
            <CharmCursor charm="cassette" />
            <Hero src="memos-hero-cassette.webp" ratio={3 / 2} alt="A blue Denon cassette tape on a blue background with white chalk-like rings" />
            <Info
                title="memos for catharsis"
                desc={<>{rag([
                    ["Voice memos and found audio, from my life", "and from the internet, layered into an abstract", "narrative using existing music. An experiment", "with sound, not music."],
                ])}<br /><br /><a href="https://youtu.be/8-SKT2nrInY?si=PT4rCO7CIRZZhUVu" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>full visualizer</a></>}
                descWidth={400}
                descClass="body-text rag-wide"
                facts={["year\ntype", "2024\naudio memos"]}
                practice="audio and image manipulation"
            />
            <section className={s.col} style={{ gap: 24, padding: "87px 24px 0" }}>
                <div style={{ display: "flex", gap: 16, width: "100%", maxWidth: 1500, alignItems: "flex-start" }}>
                    <img src={m("memos-announce-1.jpg")} alt="Announcement post, slide 1" loading="lazy" decoding="async" style={{ flex: "1 1 0", minWidth: 0, aspectRatio: "1", objectFit: "cover" }} />
                    <img src={m("memos-announce-2.jpg")} alt="Announcement post, slide 2" loading="lazy" decoding="async" style={{ flex: "1 1 0", minWidth: 0, aspectRatio: "1", objectFit: "cover" }} />
                    <img src={m("memos-announce-story.jpg")} alt="Announcement story" loading="lazy" decoding="async" style={{ flex: "0.5625 1 0", minWidth: 0, aspectRatio: "1080 / 1920", objectFit: "cover" }} />
                </div>
                <Label>announcement posts</Label>
            </section>
            <section className={s.col} style={{ gap: 24, padding: "120px 24px 120px" }}>
                <CdCase front="memos-cd-front.webp" back="memos-cd-back.webp" disc="memos-for-catharsis-cover.webp" liner="memos-liner-note-hires.webp" />
            </section>
            <section className={s.col} style={{ gap: 64, padding: "0 24px 140px" }}>
                <div className={s.credits}>
                    <div>
                        <p className="scroll-label muted">voices</p>
                        <ol>{VOICES.map((v, i) => <li key={i}><span className="muted">{i + 1}</span>{v}</li>)}</ol>
                    </div>
                    <div>
                        <p className="scroll-label muted">music</p>
                        <ol>{MUSIC.map((v, i) => <li key={i}><span className="muted">{i + 1}</span>{v}</li>)}</ol>
                    </div>
                </div>
                <div className={s.disclaimer}>
                    <p className="scroll-label muted">disclaimer</p>
                    <p className="body-text">In this project, none of the music appearing is self-produced. Nor do I own the rights to any of them. The people whose voices appear have consented to being featured. All requested and due credits have been presented to my best conscience. I do not intend to make any profits through this project.</p>
                    <p className="body-text">I want to express my deepest gratitude to any and every person who has (at any point in time) taken the time and attention out of their lives to offer to Memos For Catharsis.</p>
                </div>
            </section>
        </ProjectPage>
    )
}
