import Nav from "@/components/Nav"
import { SECTIONS, Lines, Contact, Bio, Photo } from "@/lib/aboutPreview"
import s from "./b.module.css"
export const metadata = { title: "about (B)" }
const get = (l: string) => SECTIONS.find(x => x.label === l)!
function Sec({ label }: { label: string }) {
    const sec = get(label)
    return (<section className={s.sec}>
        <p className="muted">{sec.label}</p>
        {sec.rows.map((r, i) => <p key={i}>{r.years && <span className="muted">{r.years}<br /></span>}<Lines text={r.text} /></p>)}
    </section>)
}
// B: one statement across the top, then a colophon of four equal columns.
export default function AboutB() {
    return (<><Nav /><main className={s.wrap}>
        <Bio className={s.bio} />
        <div className={"medium-head " + s.cols}>
            <div className={s.col}><Photo className={s.photo} /><Contact className={s.contact} /></div>
            <div className={s.col}><Sec label="based in" /><Sec label="languages" /><Sec label="tools" /></div>
            <div className={s.col}><Sec label="education" /></div>
            <div className={s.col}><Sec label="experience" /></div>
        </div>
    </main></>)
}
