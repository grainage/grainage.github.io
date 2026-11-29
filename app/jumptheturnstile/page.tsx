import { Book, Hero, Info, Pic, ProjectPage } from "@/components/Project"
import { m } from "@/lib/media"
import s from "../project.module.css"

export const metadata = { title: "JUMP the turnstile" }

const pages = [
    "Ki8e3Vx3ICFB4dl1f9sBIBaX9A.jpg", "lYfDvLQaGttzwHcxoSbrFpns7j0.jpg", "5slRCYul6evJHMZbXKAckTt0KQ.jpg", "iHT7XkCORIAD1ZtnLCKC7mYifLE.jpg", "jE05nBz5yGSSmbhLAYYpYsd6A.jpg",
    "tEPTVHTSAOudNt2AyfEWcktywu8.jpg", "NrLU17WKlCW5BC8OWAdaK6pkBRM.jpg", "t1wuUo4lVXbEoF3lb9igTxOSQek.jpg", "59MJEFkbxYARhldSIunBhpck8.jpg", "uexl6Nlu1zoBKqFfN9Z5mnkSeI.jpg",
    "YzyB3maRWUo0GFeER5RvUaQJE.jpg", "bEapDgbUbAaceTNAtFwnNNAKY.jpg", "OqBVZmpui54uUs4FZ6OSrxpug.jpg", "UIqChqsyYRKmx8BRl1ZUXGc0QM.jpg", "OCoLqLZNmOMjI6MHHpdswayFqA.jpg",
    "pT57Br4Z8LxVNGfQ7bZ1xuYwEjo.jpg", "eNtTYefoQ8NsuMHD0op1bwLPjsQ.jpg", "zXua1kVTDQnLcCtMM44ah5Y690c.jpg", "rRHA6lfvuThv9TW9TiQbbDgcE.jpg", "fDL6rAf8UEivnaJgEbcpZe1zk.jpg",
    "9nz6ZolRCjdOeiyaCs442WcOE8.jpg", "HZE0PCHCZyz99R89poYoLavI1E.jpg", "1wvvBgoH07iJgEZFpPtPbGm4n4.jpg", "P1tndjWdnkRWjYxCCyx1WYcecs.jpg", "Azf0bBRrEfC8pceHfudVV3rDCwQ.jpg",
    "96wOJ6GmZUijEHC1Q1NQWLaqKg.jpg", "2C1HXT6E4YVClOPmFMlkZuwpc.jpg", "4WtF85WhszkwWZY8r73wnz3S4.jpg", "Bnr0lYmnSi1rvgXNqbmcgUtbXk.jpg", "B5hTd2ZnbhbkMuFUQRoCS4KZwYM.jpg",
    "VyHMVTixPIIPsoy5fepZbyrpDc.jpg", "MwXCpp5dkx6HCMZnCamIFlVYKbw.jpg", "xrTBRIl6sf0GPFUNFX0Mrrx68.jpg", "HhhpBYY86xvYzLm2EM7H5jjsus.jpg", "yWyhgv6ToaC2oKBCxXiXwoo66jI.jpg",
    "RQ8jDNfd4hQnPNvFGlRfBk2ACQ.jpg", "VRPBBnaQDxYCCeL9967gq0PVJk0.jpg", "MI6KAiwFIkFyyX2EQiqPEN0.jpg", "XfhiJLkmOWE1AcU8BwDMTL4nVco.jpg", "uo2g0BSqJkNEhfOXK7lfx6qyIM.jpg",
    "L0TZlN4Fi6FFTzHFAUhmw2Qes3M.jpg", "MN09pITp47eI75pCGcUPy8vCU.jpg", "aCkqhkPSrv9hgfrCTPhlo7cysYA.jpg", "8MatpEM3YwNXg9TXwWedvPDbEt4.jpg", "LDl9bN9418P4eEI68DxdAFXQODA.jpg",
    "ESfEyEU6eB7FGtOwdoKJA2ZkPg.jpg", "6TvAi1BnBD6Alu3UYtAPuNYk.jpg", "VGGXZdVcHka76GqRGQX805JzdI.jpg", "1plVYSLK1s1fOYoOQaJaCS2wZRw.jpg", "OYzDe9nBPTWvx8PVTpOTFyNJX7c.jpg",
    "7PWHexREQttgOO6t0luVOF49mnY.jpg", "oBqQwY3ZSFbXwQDwl7SpFeAYvU.jpg", "VfFKPwDl5sMMLTdKCqQ58hVAoU.jpg", "O6CeZQGqZAVvIoGWIApTt5F1muY.jpg", "nBMy3gzEyB33ijNDktniY7JWue0.jpg",
    "YOQiiCpkMVMIB1XcM3zvLpaFo.jpg", "glMMI7nqgpVmKCbS7WUP6IQmwQA.jpg", "c0tyXSzoQY0ldKNMjy46H1kQaI.jpg", "KglHhbmr7xNUDoPdWh9Q9wvokQ.jpg", "UXF6eJB3Mj2lJbQoSD6MC9i0YTE.jpg",
    "MFA80u1Hm1d7mcZ6Ko98uT0Gvgk.jpg", "TKsQvNtqTN36qT5ciTYot6ZX9E.jpg",
]

export default function Jump() {
    return (
        <ProjectPage>
            <Hero src="vKbg2yWzJjgY3vlcwaPvHVDmts4.jpg" alt="JUMP the turnstile" />
            <Info
                title="JUMP the turnstile"
                extra={<Pic src="sq60zJtJLiOs5YmXWt62a5M2E4.png" ratio={2.05} width={197} contain alt="JUMP tag" />}
                desc={"I spent the summer of '26 with a graffiti artist in Pune, with the intention to witness and learn graffiti culture. JUMP took me around the city, I absorbed his process and his way of life.\n\nThe intersection of graffiti and design is something that has always intrigued me. This was an attempt to close that gap, and to open my eyes wider to both mediums of expression."}
                descWidth={373}
                facts={["year\ntype\ncollaborators", "2026\nlettering, graffiti\nJUMP"]}
            />

            <section className={s.row + " " + s.rowPhone} style={{ gap: "6.75%", padding: "135px 24px 69px" }}>
                <Pic src="hRNEOZ8H28gk2VgxQiO6cCVUQWc.png" ratio={2.67} width={386} contain alt="JUMP the turnstile logo" />
                {/* Collab mark between the two logos */}
                <svg viewBox="0 0 24 24" width={24} height={24} aria-label="x" role="img" style={{ flex: "none", width: 24 }}>
                    <path d="M3 3 21 21M21 3 3 21" stroke="#FFDD54" strokeWidth={4.5} />
                </svg>
                <Pic src="diniexOK7ruPboVoxKbuqMfpBBs.png" ratio={4.79} width={522} contain alt="JUMP the turnstile grain logo" />
            </section>

            <img src={m("mKiOtW1anZjw25d1RhDAhhvu30M.jpg")} alt="" loading="lazy" style={{ width: "100%", height: "auto" }} />

            <section className={s.col} style={{ gap: 54, padding: "87px 24px 0" }}>
                {/* Banknote: portrait artwork turned on its side */}
                <div style={{ width: 640, maxWidth: "100%", aspectRatio: "640 / 333.8", position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", left: "50%", top: "50%", width: "52.16%", aspectRatio: "333.8 / 640", overflow: "hidden", transform: "translate(-50%, -50%) rotate(90deg)" }}>
                        <img src={m("W2cH3J9bhmHPK5qteIdn1oYQ9g.jpg")} alt="JUMP banknote" loading="lazy" className="fill-img" />
                    </div>
                </div>
                <Pic src="wkBrydlm79Gy3RRNrfXCtRAyAWI.png" ratio={2.28} width={812} contain />
                <Pic src="2dgammdIOVdhiMVXvg5UEfCM6Q.png" ratio={2.42} width={763} contain />
            </section>

            <section style={{ padding: "150px 24px 90px" }}>
                <Book
                    id="jump" width={592} height={813} shadowBlur={25} shadowSpread={4} gap={36}
                    cover="1zhbYOo8Ol4mDOobtUpbFqsFs.jpg" pages={pages} back="k39DxOjqWkW2gtb4taZPmHnzWaQ.jpg"
                    label="Apprenticeship Report"
                />
            </section>

            <Pic src="9WXpDS0h14zO5MLcsmngncRQTJs.jpg" ratio={1692 / 485} position="center 57%" />
        </ProjectPage>
    )
}
