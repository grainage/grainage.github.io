import { Book, Hero, Info, Label, Pic, ProjectPage, rag } from "@/components/Project"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "Magazine - Paula Scher" }

// Sticker sheets are portrait PNGs rotated -90° and cropped inside landscape boxes, as in Framer.
function Sticker({ src, w, h, x, y, rotate = true }: { src: string; w: number; h: number; x: number; y: number; rotate?: boolean }) {
    return (
        <img
            src={m(src)} alt="Sticker sheet from the Paula Scher magazine" loading="lazy" decoding="async"
            style={{
                position: "absolute", width: w + "%", height: h + "%", left: x + "%", top: y + "%",
                transform: "translate(-50%, -50%)" + (rotate ? " rotate(-90deg)" : ""), objectFit: "cover", maxWidth: "none",
            }}
        />
    )
}
const box = (flex: number, ratio: number): React.CSSProperties => ({ flex: flex + " 1 0", minWidth: 0, aspectRatio: String(ratio), position: "relative", overflow: "hidden" })

export default function PaulaScher() {
    return (
        <ProjectPage light>
            <Hero src="ciMP8DrjdZQ08307ivMZG1ugsg.jpg" ratio={1.67} alt="Paula Scher magazine" />
            <Info
                title="Magazine - Paula Scher"
                desc={rag([
                    ["The final assignment for the Typography", "course during my 2nd year briefed us", "to select from a list of designers, and", "create a magazine/booklet showcasing", "their work and their style."],
                    ["I was heavily inspired by Paula Scher's", "Public Theater visual identity, and drew", "from it a modular and exciting playground", "of letterforms and copywriting."],
                ])}
                facts={["year\ntype", "2025\npublication"]}
                practice="typography, image manipulation"
            />

            <section className={s.col} style={{ gap: 41, padding: "43px var(--side) 0" }}>
                <div className={s.row + " " + s.rowPhone} style={{ gap: 41, maxWidth: 1559 }}>
                    <div style={box(723, 1.55)}>
                        <Sticker src="XXP1bfGwD2zKPne2fVYu8kH1wt8.png" w={73.17} h={160.23} x={48.2} y={43.28} />
                    </div>
                    <div style={box(795, 1.75)}>
                        <Sticker src="kFkHBJu2YblmMW8tmTSLNCsPQA.png" w={59.85} h={148.57} x={57.58} y={64.16} />
                        <Sticker src="DfFX8FtDf9IBTsypPLiwyDhWBIU.png" w={43.48} h={107.95} x={30.77} y={20.47} />
                    </div>
                </div>
                <div className={s.row + " " + s.rowPhone} style={{ gap: 77, maxWidth: 1479 }}>
                    <div style={box(547, 1.03)}>
                        <Sticker src="2C09v0M04yOGsgyCHFsQPGtt4BM.png" w={100.03} h={145.22} x={50.02} y={48.03} rotate={false} />
                    </div>
                    <div style={box(855, 1.79)}>
                        <Sticker src="sWgCjqYeh9wIvwUEmWYXBY0o.png" w={64.25} h={162.89} x={45.5} y={21.44} />
                        <Sticker src="rANHqhJu32tVXziZAOnfekvwdc.png" w={57.46} h={145.7} x={59.4} y={70.5} />
                    </div>
                </div>
            </section>

            {/* Class critique photo. Source is 740px square, so it stays at most 560px wide to stay sharp. */}
            <section className="center-col" style={{ gap: 16, padding: "79px var(--side) 0" }}>
                <Pic src="paula-scher-class-critique.webp" ratio={1} width={560} alt="A faculty member holds up the Paula Scher typographic posters during a class critique" />
                <Label>prof. mahendra patel</Label>
            </section>

            <section style={{ padding: "79px var(--side) 80px" }}>
                <Book
                    id="paula-scher" width={548} height={775} light shadowBlur={25} shadowSpread={4}
                    cover="96GsszPCIs2YZ6WL2y5VFeh52iU.jpg"
                    pages={["yuXxvvot0ZtVvRvXLfRtcjh4Yk.jpg", "ecTidbWrsq4sNttEiouMRUiMIHw.jpg", "OTzKDVmtqCWuiRRiMAQJeqhmpes.jpg", "m35fDIzhT4sbPYiPEWxsz4L7DA.jpg", "YPe7Y23N1iVk5SbggpjlKN8TBk.jpg", "hVpqSQPkX6niXEkxb8JohXkjuc.jpg"]}
                    back="QvJQQiWx6sAvRTtueNorxvAPc.jpg"
                    label="full magazine"
                />
            </section>
        </ProjectPage>
    )
}
