import Nav from "@/components/Nav"
import { SECTIONS, Lines, Contact, Bio, Photo } from "@/lib/aboutPreview"
import s from "./c.module.css"
export const metadata = { title: "about (C)" }
// C: portrait holds the left half (sticky); text reads as one sheet on the right with hairline rows.
export default function AboutC() {
    return (<><Nav /><main className={s.wrap}>
        <div className={s.left}><Photo className={s.photo} /></div>
        <div className={s.right}>
            <Bio className={s.bio} />
            <Contact className={"medium-head " + s.contact} />
            <dl className={"medium-head " + s.list}>
                {SECTIONS.map(sec => (
                    <div key={sec.label} className={s.sec}>
                        <dt className="muted">{sec.label}</dt>
                        <dd>{sec.rows.map((r, i) => (
                            <div key={i} className={s.row}><span><Lines text={r.text} /></span><span className={"muted " + s.years}>{r.years || ""}</span></div>
                        ))}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </main></>)
}
