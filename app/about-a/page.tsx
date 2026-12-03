import Nav from "@/components/Nav"
import { SECTIONS, Lines, Contact, Bio, Photo } from "@/lib/aboutPreview"
import s from "./a.module.css"
export const metadata = { title: "about (A)" }
// A: everything on the home page's 4-column grid. Label | years | text | portrait + contact.
export default function AboutA() {
    return (<><Nav /><main className={s.wrap}>
        <Bio className={s.bio} />
        <aside className={s.side}><Photo className={s.photo} /><Contact className={"medium-head " + s.contact} /></aside>
        <div className={"medium-head " + s.rows}>
            {SECTIONS.map(sec => (
                <section key={sec.label} className={s.sec}>
                    <p className={"muted " + s.label} style={{ gridRowEnd: "span " + sec.rows.length }}>{sec.label}</p>
                    {sec.rows.map((r, i) => (
                        <div key={i} className={s.row}>
                            <span className={"muted " + s.years}>{r.years || ""}</span>
                            <span className={s.text}><Lines text={r.text} /></span>
                        </div>
                    ))}
                </section>
            ))}
        </div>
    </main></>)
}
