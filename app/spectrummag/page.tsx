import { Book, Info, ProjectPage, rag } from "@/components/Project"
import MusicPlayer from "@/components/MusicPlayer"
import SpectrumPhotos from "@/components/SpectrumPhotos"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "Spectrum Magazine" }

export default function Spectrum() {
    return (
        <ProjectPage>
            {/* Hero with the vinyl player floating at the bottom */}
            <div className="hero" style={{ aspectRatio: "1.64" }}>
                <img src={m("QLPPLRwJPWGMS9c5QAbi1nWnCI.jpg")} alt="Spectrum Magazine" fetchPriority="high" style={{ objectPosition: "center bottom" }} />
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, display: "flex", justifyContent: "center", zIndex: 1 }}>
                    <MusicPlayer song={m("rx29nUhqqygwjhpHA3ZI9ASBuI4.mp3")} title="1010101010101" artist="cmb / c world" background="rgb(10, 10, 10)" />
                </div>
            </div>
            <Info
                title="Spectrum Magazine"
                desc={rag([
                    ["A collaboration amongst 4 teenagers,", "figuring out their lives, wanting to breathe", "their thoughts out into the aether. We", "came up with subject matter we wanted", "to write about, and wrote our own pieces."],
                    ["An extremely raw, young and unpolished", "body of work, with none of us having any", "particular design sense. Just the", "excruciating need to write, and be heard."],
                ])}
                facts={["year\ntype\ncollaborators", "2023\nwriting, publication\nRudra Karpe\nParth Joshi\nAbhik Gupta\nAryan Verulkar"]}
                practice="writing, image manipulation, photography"
            />
            {/* The zine out in the world: making it, the two issues, the city, people reading it */}
            <section className={s.col} style={{ padding: "100px var(--side) 0" }}>
                <SpectrumPhotos />
            </section>
            <section className={s.col} style={{ gap: 130, padding: "130px var(--side) 48px" }}>
                <Book
                    id="spectrum-1" width={592} height={837} shadowBlur={25} shadowSpread={4} gap={40}
                    cover="vZTpAHOYHL5orgI08ENTLH5kiY.jpg"
                    pages={["8Sur1JghoxkNHSZCmIPr7emOvU.jpg", "CExfzmX3DigBQ0ZqpFH2ruJhK0.jpg", "mUlG1jEfQBg7Z0Y8JY7ysr1Vc.jpg", "mUlG1jEfQBg7Z0Y8JY7ysr1Vc.jpg", "QkcR981upl4jz3c0HWCEZJuEVBQ.jpg", "XMrAo9UsmdU4mdE6FyKnbNXTLaQ.jpg", "NYAlC9dG9dvLXZy8BegR4cVOXo4.jpg", "FJPT49FP3XXoYTH93qvo3F1jXdI.jpg", "yPbCAl9hTSmoE59tb6vnOifkj4.jpg", "dqrEfUu4gJcjYEnjIptfCcm4Mb4.jpg", "jfJ18EXlz7EyxYfiNbObImtEjo.jpg", "XWPPKK1xwoQBQ5NJz39bcCoGE.jpg", "r8QAO2DsLW6pkKZ1EVq2TetNkQ.jpg", "Sg3NDKZ5mQe8ZD0pGHgzgWLl1Q.jpg", "oAw93112XSgXGtVY3VrPu7QgDQ.jpg", "6g5xGzRRxhABcFOWwChLsEkEoyM.jpg", "M8mlgjsGvwyIqmm4OYpVMeNVhkk.jpg", "bLZBOjsLFZzZi2MnV60dAw0wTU.jpg"]}
                    back="PsCTvIaCkrZ2O5IFM0CPwQpBPqo.jpg"
                    label="Spectrum Issue #1" labelStyle={{ fontSize: 20 }}
                />
                <Book
                    id="spectrum-2" width={592} height={813} shadowBlur={25} shadowSpread={4} gap={40}
                    cover="anOrPK0k1KjGS7OoxSD3iVtrcz4.jpg"
                    pages={["7M8nXXjuBmkLbABDXfqLGYUTak.jpg", "v8EmoyyaH6ixm9ZImEMkdcw.jpg", "OUsdkpZdsPosTVKUDlK6Cz3nTLs.jpg", "fosrjBXrMlHemBOf41oLwCFIY.jpg", "U3R5duUyRGsNWUJIJH8VMvVbVmU.jpg", "5y6XFyV1iyPnFLBSbmw9RqNoR8.jpg", "zc5GgyuL0uulpPbWTA87yWHYA.jpg", "HNmgkCC6EAAH13bFEUXD4XIPN3Y.jpg", "YLqBhx9QzbiahKFkkPe5cYdhWQ.jpg", "2D9cSJ1ioh9eQ9txmQrziy8GKU.jpg", "3lJfvQo5LCWgUy62tE0DdTUwihk.jpg", "lcZ7Tq4RkNOO1bohCb3GhIpATLA.jpg", "0MMRCyusa7wB0DBLHADQmWOyw.jpg", "7boKbw6DiovBoSKZ6s8P4Rn39eI.jpg", "WYI573act7pJlZE3mR7GR7sBG8.jpg", "gL3zJIheq9IFawZpkQIRkwQtdI.jpg", "jZjllyN8KsFr4yP794GTz9fc.jpg", "LgeR4PhUzK2ns9LmJgGQCQVK6M.jpg"]}
                    back="elPhXzZNKqJMk6Pdp2lt7vxg1yM.jpg"
                    label="Spectrum Issue #2"
                />
            </section>
        </ProjectPage>
    )
}
