import { Book, Hero, Info, Label, Pic, ProjectPage, rag } from "@/components/Project"
import LogomarkCycler from "@/components/LogomarkCycler"
import CharmCursor from "@/components/CharmCursor"
import s from "../project.module.css"

export const metadata = { title: "Homer Catalog" }

const CAP = 16   // content to its caption
const SEC = 136  // between sections

export default function HomerCatalog() {
    return (
        <ProjectPage flush>
            <CharmCursor />
            <Hero src="WZOQ8WgVlH55GyDu8ayJAW4vok.jpg" ratio={1.57} alt="Homer product catalog" />
            <div style={{ paddingTop: 24 }}>
                <Info
                    title={"Homer - Product Catalog\n\nthe sodium collection\nbeef broccoli life"}
                    desc={rag([
                    ["homer is Frank Ocean's independent", "luxury jewelry brand. This project", "is a conceptual product catalog for", "two of its collections."],
                    ["I meticulously went through their", "existing catalogs to understand their", "visual style and copywriting approach,", "and re-created it with my own twist(s)."],
                ])}
                    descClass="medium-head"
                    facts={["year\ntype", "2026\npublication"]}
                    practice={"copywriting,\nreconstruction, layout"}
                />
            </div>

            {/* Covers: smaller pair with room around it. Each caption sits CAP under its cover,
                and the pair has a large gap before the next section (law of proximity). */}
            <section className={s.row + " " + s.pairPhone} style={{ gap: "4%", padding: `${SEC}px var(--side) ${SEC}px`, alignItems: "flex-start" }}>
                <figure className={s.col} style={{ width: "24%", gap: CAP, margin: 0 }}>
                    <Pic src="u3eoIr7X2hWEYIZlgyP4Gwx1CQ.jpg" ratio={0.71} alt="Front cover" />
                    <Label>front cover</Label>
                </figure>
                <figure className={s.col} style={{ width: "24%", gap: CAP, margin: 0 }}>
                    <Pic src="htfYKoX2nRgSql87mAWKUKYPv0.jpg" ratio={0.71} alt="Back cover" />
                    <Label>back cover</Label>
                </figure>
            </section>

            {/* Existing catalog */}
            <section className={s.col} style={{ gap: CAP, padding: "0 var(--side) 44px" }}>
                <div className={s.row} style={{ gap: "3.5%", alignItems: "flex-start", width: "100%" }}>
                    <Pic src="BcAUZ71yHTPBMeXLGIiR61H4My4.jpg" ratio={1.41} width="46.16%" alt="Spreads from homer’s existing catalog" />
                    <Pic src="cMlVQCm90UppduRJqnb1sh0F9q8.jpg" ratio={1.42} width="46.28%" alt="More spreads from homer’s existing catalog" />
                </div>
                <Label>homer’s existing catalog</Label>
            </section>

            {/* Colour palette */}
            <section className={s.col} style={{ padding: "64px var(--side) 72px" }}>
                <LogomarkCycler />
            </section>

            {/* Mark reconstruction */}
            <section className={s.col} style={{ gap: 19, padding: "0 0 40px" }}>
                <div className={s.row + " " + s.wrapPhone} style={{ width: "96.1%", maxWidth: 1626, gap: 29, alignItems: "flex-start" }}>
                    {["6xMgTaDwr6quds5ogZpbIO5WIyk.png", "2PAJi3hAZ8qdmLPEHdFQF03vM.png", "t5BYw4Off1d9CIw1msp2r9etvU.png", "OvuK8I0kaVc8jGx8n8hEZcd62c.png"].map((f, i) => (
                        <Pic key={f} src={f} ratio={1} width="auto" style={{ flex: "1 1 0", minWidth: 0 }} contain alt={"a-ok mark re-construction, step " + (i + 1)} />
                    ))}
                    <div style={{ flex: "1 1 0", minWidth: 0, aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{ height: "24.3%", flex: "none" }} />
                        <Pic src="zlwqoQOuvJso4QAdbzEZBMFzo.png" ratio={1} width="64.57%" contain alt="The a-ok mark as a keyring pendant" />
                    </div>
                </div>
                <Label>a-ok mark re-construction</Label>
            </section>

            {/* Books */}
            <section className={s.row + " " + s.stackPhone} style={{ padding: "0 0 70px", alignItems: "flex-start", gap: 0 }}>
                <div style={{ width: "58.52%", paddingTop: 44, display: "flex", justifyContent: "center" }} className={s.fullPhone}>
                    <Book
                        id="homer-a4" width={410} height={580}
                        cover="u3eoIr7X2hWEYIZlgyP4Gwx1CQ.jpg"
                        pages={["xlyKXlX3rwPTz7Da0zAtVclA.jpg", "vcD01WG2yITJ8WZy0gZmwM5MQ.jpg", "Vp7ETVamGap7njLn1Z8yR1NxgdM.jpg", "mfHfaJC60HP3CQgErlADz0kvv6k.jpg", "se5ugssqMIo5J7VT9IuW79VuNU.jpg", "NAbJ4u370px0dPj7FmySpo2wrs.jpg", "doRnhwMFX87cGcJsgZOlhbQVrcw.jpg", "MXIjk52ddYbQe7a8SYROKeCjqjg.jpg", "se94iuO3lX4y5oUo9MJC1biegdI.jpg", "xqoMwFYeRrfAd6XLRPPzgDvaI.jpg", "JPPrJGvwNZ4KhPFODstWfgBEI.jpg", "XTJ1iEJK32hCDKiA42vHNPxjQ.jpg", "SuRPk5JuvAA8VjRnpe5YSDnXsA.jpg", "LeZS3OJw4B595Ffj4LFtxwWkT0Q.jpg", "AZeGtSCfAJ9jVRKZEY9JRVuapBQ.jpg", "O2DGLuAvc0OPqtUCq5T4hajWkx0.jpg", "mylFQ25lMkhX00a4VVAj0AoZbY.jpg", "mDVfvZlsIjNzurR1byiG2ljgjsA.jpg"]}
                        back="3dfJV3zgE6CutyUrEweEODTlvQ.jpg"
                        label="main catalog - a4"
                    />
                </div>
                <div style={{ width: "32.14%", paddingTop: 126, display: "flex", justifyContent: "center" }} className={s.fullPhone}>
                    <Book
                        id="homer-a6" width={279} height={395}
                        cover="6dUC1Ud2MByFHfzP5Ko98GDQcAA.jpg"
                        pages={["cVXFqLMYlarzbs2pLstAqvLmfUI.jpg", "wr9l4m2THnZrxu0dsc1CL342Yg.jpg", "cbDqakDiSedeBoctl8Ycgefuk.jpg", "6sXYPiv6pUwIT3kR7IDMy2GWs.jpg", "YQPRClIU5fo61GApD7PROhrlM.jpg", "rjQhwTlg8e2PbeOd17KMx0ao0.jpg", "cFkYudojjNQWhs7FFx878YUD68E.jpg", "Ztp2sIYPogI8u5ISuL3sZBxjAE.jpg", "QeHETluhZoqNotLnm1gr01GMU4.jpg", "nfY0tU7ntPyUrPkyqKV6VWMCB2I.jpg"]}
                        back="PJxIuyVhbusHOXBNjaKcRtbIEDo.jpg"
                        label="mini catalog - a6"
                    />
                </div>
            </section>
        </ProjectPage>
    )
}
