"use client"
import { useEffect, useRef, useState } from "react"
import { m } from "@/lib/media"

const RATIO = 6721 / 5910 // width / height of the case art
const DEPTH = 0.08 // case thickness as a fraction of its width

/** Clickable, drag-to-rotate 3D CD case (three.js, loaded only when it scrolls into view).
 *  Click: the lid swings open on its hinge and shows the printed disc. */
export default function CdCase({ front, back, disc, liner }: { front: string; back: string; disc: string; liner: string }) {
    const wrap = useRef<HTMLDivElement>(null)
    const api = useRef<{ turn: (to: "front" | "back") => void; toggle: () => boolean } | null>(null)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const host = wrap.current!
        let dispose = () => {}
        let started = false
        const start = async () => {
            if (started) return
            started = true
            const T = await import("three")
            const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js")
            const renderer = new T.WebGLRenderer({ antialias: true, alpha: true })
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, matchMedia("(max-width: 809px)").matches ? 1.5 : 2))
            renderer.toneMapping = T.NoToneMapping
            host.appendChild(renderer.domElement)
            const cv = renderer.domElement
            cv.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:pointer"
            const scene = new T.Scene()
            const pm = new T.PMREMGenerator(renderer)
            scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
            const camera = new T.PerspectiveCamera(22, 1, 0.1, 50)

            const W = 2, H = W / RATIO, D = W * DEPTH, Dl = D * 0.4, Db = D - Dl
            const loader = new T.TextureLoader()
            const tex = (f: string) => { const t = loader.load(m(f), () => draw()); t.colorSpace = T.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t }
            const faceMat = (f: string) => new T.MeshBasicMaterial({ map: tex(f), transparent: true })
            // gloss: black, additive, reflection only. Gives a soft moving highlight without veiling the art
            // one glint, defined in world space: it sweeps across whatever surfaces it crosses, so on the opened case it is a single band across both halves
            const glossMat = new T.ShaderMaterial({
                uniforms: { uC: { value: 0 } },
                transparent: true, depthWrite: false, blending: T.AdditiveBlending,
                vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
                fragmentShader: "varying vec3 vW; uniform float uC; void main(){ float d = dot(vW.xy, normalize(vec2(1.0,0.55))); float a = (1.0 - smoothstep(0.0, 0.2, abs(d - uC))); a = a*a*0.2; gl_FragColor = vec4(vec3(1.0), a); }",
            })
            const gloss = () => { const g = new T.Mesh(new T.PlaneGeometry(W * 0.94, H * 0.94), glossMat); g.renderOrder = 2; return g }

            // clear plastic rims (rounded, hollow) with light-catching edge lines
            const rr = (w: number, h: number, r: number, path: import("three").Path) => {
                const x = -w / 2, y = -h / 2
                path.moveTo(x + r, y); path.lineTo(x + w - r, y); path.quadraticCurveTo(x + w, y, x + w, y + r)
                path.lineTo(x + w, y + h - r); path.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
                path.lineTo(x + r, y + h); path.quadraticCurveTo(x, y + h, x, y + h - r)
                path.lineTo(x, y + r); path.quadraticCurveTo(x, y, x + r, y)
                return path
            }
            const RW = W * 0.995, RH = H * 0.99, wall = 0.01, bv = 0.006
            const plastic = new T.MeshPhysicalMaterial({ color: 0xdfe6ea, metalness: 0, roughness: 0.06, transparent: true, opacity: 0.05, clearcoat: 0.3, clearcoatRoughness: 0.25, envMapIntensity: 0.2, specularIntensity: 0.4, side: T.DoubleSide, depthWrite: false })
            const hlMat = new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, depthWrite: false })
            const rim = (depth: number) => {
                const ring = rr(RW, RH, 0.07, new T.Shape()) as import("three").Shape
                ring.holes.push(rr(RW - wall * 2, RH - wall * 2, 0.055, new T.Path()))
                const g = new T.ExtrudeGeometry(ring, { depth: depth - bv * 2, bevelEnabled: true, bevelThickness: bv, bevelSize: bv * 0.8, bevelSegments: 3, curveSegments: 10 })
                g.translate(0, 0, bv) // spans z 0..depth
                const mesh = new T.Mesh(g, plastic); mesh.renderOrder = 3
                const hl = new T.LineSegments(new T.EdgesGeometry(g, 35), hlMat); hl.renderOrder = 4
                const o = new T.Group(); o.add(mesh, hl); return o
            }

            // base: back art, black tray, disc
            const base = new T.Group()
            const back3 = new T.Mesh(new T.PlaneGeometry(W, H), faceMat(back)); back3.position.z = -D / 2 - 0.001; back3.rotation.y = Math.PI; back3.renderOrder = 1
            const baseRim = rim(Db); baseRim.position.z = -D / 2
            const tray = new T.Mesh(new T.BoxGeometry(W * 0.93, H * 0.93, 0.02), new T.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.55 }))
            tray.position.z = -D / 2 + 0.014
            const R = H * 0.46, hole = R * 0.125
            const discGrp = new T.Group(); discGrp.position.set(0.03, 0, -D / 2 + 0.05)
            const metal = new T.Shape(); metal.absarc(0, 0, R, 0, Math.PI * 2, false)
            const hp = new T.Path(); hp.absarc(0, 0, hole, 0, Math.PI * 2, true); metal.holes.push(hp)
            const body = new T.Mesh(new T.ExtrudeGeometry(metal, { depth: 0.012, bevelEnabled: false, curveSegments: 64 }), new T.MeshStandardMaterial({ color: 0xd8dce0, metalness: 1, roughness: 0.4, envMapIntensity: 0.7 }))
            // printed face
            const cvs = document.createElement("canvas"); cvs.width = cvs.height = 1024
            const discTex = new T.CanvasTexture(cvs); discTex.colorSpace = T.SRGBColorSpace; discTex.anisotropy = renderer.capabilities.getMaxAnisotropy()
            const paint = (img: HTMLImageElement) => {
                const c = cvs.getContext("2d")!, S = 1024, r = S / 2
                c.clearRect(0, 0, S, S)
                c.save(); c.beginPath(); c.arc(r, r, r - 2, 0, Math.PI * 2); c.arc(r, r, r * 0.125, 0, Math.PI * 2, true); c.clip("evenodd")
                const s = Math.min(img.width, img.height)
                c.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, S, S)
                // clear hub ring, like a real disc
                c.beginPath(); c.arc(r, r, r * 0.3, 0, Math.PI * 2); c.arc(r, r, r * 0.125, 0, Math.PI * 2, true); c.fillStyle = "rgba(205,212,218,0.8)"; c.fill("evenodd")
                c.beginPath(); c.arc(r, r, r * 0.34, 0, Math.PI * 2); c.strokeStyle = "rgba(255,255,255,0.5)"; c.lineWidth = 3; c.stroke()
                c.restore()
                // printed ring text, set along the outer edge like a real disc
                const arc = (txt: string, rad: number, mid: number, size: number, flip = false) => {
                    c.save(); c.translate(r, r); c.font = `700 ${size}px Array, Helvetica, Arial, sans-serif`; c.fillStyle = "rgba(255,255,255,0.92)"; c.textAlign = "left"; c.textBaseline = "middle"
                    const chars = [...txt], track = size * 0.06
                    // optical spacing: each glyph advances by its own kerned width (pair measure minus next glyph), plus light tracking
                    const adv = chars.map((ch, i) => i < chars.length - 1 ? c.measureText(ch + chars[i + 1]).width - c.measureText(chars[i + 1]).width + track : c.measureText(ch).width)
                    const total = adv.reduce((x, y) => x + y, 0) - track
                    let pos = -total / 2
                    for (let i = 0; i < chars.length; i++) {
                        const w = c.measureText(chars[i]).width, a = mid + (flip ? -1 : 1) * ((pos + w / 2) / rad)
                        c.save(); c.rotate(a + (flip ? -Math.PI / 2 : Math.PI / 2)); c.translate(0, flip ? rad : -rad); c.textAlign = "center"; c.fillText(chars[i], 0, 0); c.restore()
                        pos += adv[i]
                    }
                    c.restore()
                }
                arc("MEMOS FOR CATHARSIS", r * 0.9, -Math.PI / 2, 40)
                arc("2024", r * 0.9, Math.PI / 2, 34, true)
                c.beginPath(); c.arc(r, r, r - 3, 0, Math.PI * 2); c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 4; c.stroke()
                discTex.needsUpdate = true; draw()
            }
            const img = new Image(); img.onload = () => paint(img); img.src = m(disc)
            const face = new T.Mesh(new T.CircleGeometry(R, 96), new T.MeshBasicMaterial({ map: discTex, transparent: true }))
            face.position.z = 0.0125; face.renderOrder = 2
            const hub = new T.Mesh(new T.CylinderGeometry(hole * 1.5, hole * 1.5, 0.03, 40), new T.MeshStandardMaterial({ color: 0xaab0b5, roughness: 0.4 }))
            hub.rotation.x = Math.PI / 2; hub.position.z = 0.02
            discGrp.add(body, face, hub)
            // printed tray card: the cover art, darkened, behind the disc
            const trayCv = document.createElement("canvas"); trayCv.width = 1024; trayCv.height = Math.round(1024 / (RATIO))
            const trayTex = new T.CanvasTexture(trayCv); trayTex.colorSpace = T.SRGBColorSpace; trayTex.anisotropy = renderer.capabilities.getMaxAnisotropy()
            const trayImg = new Image(); trayImg.onload = () => {
                const c = trayCv.getContext("2d")!, w = trayCv.width, h = trayCv.height
                const k = Math.max(w / trayImg.width, h / trayImg.height)
                c.drawImage(trayImg, (w - trayImg.width * k) / 2, (h - trayImg.height * k) / 2, trayImg.width * k, trayImg.height * k)
                c.fillStyle = "rgba(0,6,30,0.45)"; c.fillRect(0, 0, w, h)
                trayTex.needsUpdate = true; draw()
            }; trayImg.src = m(disc)
            const trayCard = new T.Mesh(new T.PlaneGeometry(W * 0.93, H * 0.93), new T.MeshBasicMaterial({ map: trayTex }))
            trayCard.position.z = -D / 2 + 0.0251
            const backGloss = gloss(); backGloss.position.z = -D / 2 - 0.003; backGloss.rotation.y = Math.PI
            const trayGloss = gloss(); trayGloss.position.z = -D / 2 + 0.09
            base.add(back3, backGloss, trayGloss, baseRim, tray, trayCard, discGrp)

            // lid: hinged on the left edge, front art outside, pale inner leaf inside
            const lid = new T.Group(); lid.position.set(-W / 2, 0, D / 2)
            const front3 = new T.Mesh(new T.PlaneGeometry(W, H), faceMat(front)); front3.position.set(W / 2, 0, 0.001); front3.renderOrder = 1
            const lidRim = rim(Dl); lidRim.position.set(W / 2, 0, -Dl)
            // inner leaf: the liner note, printed like the booklet page
            const leafCv = document.createElement("canvas"); leafCv.width = 1600; leafCv.height = Math.round(1600 / RATIO)
            const leafTex = new T.CanvasTexture(leafCv); leafTex.colorSpace = T.SRGBColorSpace; leafTex.anisotropy = renderer.capabilities.getMaxAnisotropy()
            const leafImg = new Image(); leafImg.onload = () => {
                const c = leafCv.getContext("2d")!, w = leafCv.width, h = leafCv.height
                c.drawImage(leafImg, leafImg.width * 0.5, 2, 1, 1, 0, 0, 1, 1); const px = c.getImageData(0, 0, 1, 1).data
                c.fillStyle = `rgb(${px[0]},${px[1]},${px[2]})`; c.fillRect(0, 0, w, h)
                const k = Math.max(w / leafImg.width, h / leafImg.height)
                c.drawImage(leafImg, (w - leafImg.width * k) / 2, (h - leafImg.height * k) / 2, leafImg.width * k, leafImg.height * k)
                leafTex.needsUpdate = true; draw()
            }; leafImg.src = m(liner)
            const leaf = new T.Mesh(new T.PlaneGeometry(W * 0.93, H * 0.93), new T.MeshBasicMaterial({ map: leafTex }))
            leaf.rotation.y = Math.PI; leaf.position.set(W / 2, 0, -0.016)
            const frontGloss = gloss(); frontGloss.position.set(W / 2, 0, 0.003)
            const leafGloss = gloss(); leafGloss.rotation.y = Math.PI; leafGloss.position.set(W / 2, 0, -0.019)
            lid.add(front3, frontGloss, leafGloss, lidRim, leaf)

            const grp = new T.Group(); grp.add(base, lid)
            const pivot = new T.Group(); pivot.add(grp); scene.add(pivot) // the pivot sits at the middle of the open case, so it turns about its new centre
            { // soft floor shadow (the blue glow is a CSS gradient on the container, so it fades out before the edges)
                const mk = (stops: [number, string][], w: number, h: number, x: number, y: number, z: number, rx = 0) => {
                    const cv2 = document.createElement("canvas"); cv2.width = cv2.height = 256
                    const c = cv2.getContext("2d")!, g = c.createRadialGradient(128, 128, 0, 128, 128, 128)
                    stops.forEach(([o, col]) => g.addColorStop(o, col)); c.fillStyle = g; c.fillRect(0, 0, 256, 256)
                    const t = new T.CanvasTexture(cv2); const mm = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }))
                    mm.position.set(x, y, z); mm.rotation.x = rx; mm.renderOrder = 0; scene.add(mm)
                }
                mk([[0, "rgba(0,0,0,0.28)"], [1, "rgba(0,0,0,0)"]], 3.4, 1.1, 0, -H * 0.72, -0.2, -Math.PI / 2)
            }
            const key = new T.DirectionalLight(0xffffff, 0.2); key.position.set(2, 3, 4); scene.add(key)

            const s = { ry: -0.5, rx: 0.14, vy: 0, vx: 0, drag: false, lx: 0, ly: 0, sx: 0, sy: 0, st: 0, goal: null as number | null, t: 0, tt: 0 }
            let raf = 0, visible = true
            const draw = () => {
                const e = s.t * s.t * (3 - 2 * s.t)
                lid.rotation.y = -e * Math.PI
                grp.position.x = e * W * 0.5 // slides the open case's middle onto the pivot
                pivot.rotation.set(s.rx, s.ry, 0)
                glossMat.uniforms.uC.value = -s.ry * 0.9 + s.rx * 0.3 + e * 0.1
                pivot.updateMatrixWorld(true)
                const half = Math.tan((camera.fov * Math.PI) / 360)
                const fit = (H * (1.3 + 0.55 * e)) / (2 * half)
                const fitW = (W * (1.12 + 1.05 * e)) / (2 * half * camera.aspect)
                camera.position.set(0, 0, Math.max(fit, fitW)); camera.updateProjectionMatrix()
                renderer.render(scene, camera)
            }
            ;(host as HTMLElement & { __set?: (ry: number, rx: number, t: number) => void }).__set = (ry, rx, t) => { s.ry = ry; s.rx = rx; s.t = t; draw() }
            const size = () => {
                const w = host.clientWidth, h = host.clientHeight
                renderer.setSize(w, h, false); camera.aspect = w / h; draw()
            }
            const tick = () => {
                raf = 0
                const opening = Math.abs(s.tt - s.t) > 0.002
                if (opening) s.t += (s.tt - s.t) * 0.09 + Math.sign(s.tt - s.t) * 0.002; else s.t = s.tt
                const moving = s.drag || s.goal !== null || opening || Math.abs(s.vy) > 1e-4 || Math.abs(s.vx) > 1e-4
                if (!s.drag) {
                    if (s.goal !== null) {
                        s.ry += (s.goal - s.ry) * 0.12; s.rx += (0.12 - s.rx) * 0.12
                        if (Math.abs(s.goal - s.ry) < 0.002) { s.ry = s.goal; s.goal = null }
                    } else {
                        s.ry += s.vy; s.rx = Math.max(-0.6, Math.min(0.6, s.rx + s.vx)); s.vy *= 0.95; s.vx *= 0.9
                    }
                }
                draw()
                if (moving && visible) raf = requestAnimationFrame(tick)
            }
            const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
            const near = (to: number) => { const b = Math.round(s.ry / (2 * Math.PI)) * 2 * Math.PI + to; return [b - 2 * Math.PI, b, b + 2 * Math.PI].reduce((a, c) => Math.abs(c - s.ry) < Math.abs(a - s.ry) ? c : a) }
            const toggle = () => {
                s.tt = s.tt ? 0 : 1
                if (s.tt) s.goal = near(-0.15) // turn to face the front so the lid opens toward you
                s.vy = s.vx = 0; kick(); return !!s.tt
            }
            const down = (e: PointerEvent) => { s.drag = true; s.goal = null; s.lx = s.sx = e.clientX; s.ly = s.sy = e.clientY; s.st = performance.now(); s.vy = s.vx = 0; cv.setPointerCapture(e.pointerId); kick() }
            const move = (e: PointerEvent) => {
                if (!s.drag) return
                const dx = e.clientX - s.lx, dy = e.clientY - s.ly
                s.lx = e.clientX; s.ly = e.clientY
                s.ry += dx * 0.008; s.rx = Math.max(-0.6, Math.min(0.6, s.rx + dy * 0.005)); s.vy = dx * 0.008; s.vx = dy * 0.005
                draw()
            }
            const up = (e: PointerEvent) => {
                s.drag = false
                if (Math.hypot(e.clientX - s.sx, e.clientY - s.sy) < 6 && performance.now() - s.st < 600) { s.vy = s.vx = 0; setOpen(toggle()) }
                kick()
            }
            cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move)
            cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", () => { s.drag = false })
            const ro = new ResizeObserver(size); ro.observe(host)
            const vis = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() })
            vis.observe(host)
            api.current = { toggle, turn: (to) => { s.goal = near(to === "front" ? 0 : Math.PI); s.vy = s.vx = 0; kick() } }
            size()
            dispose = () => {
                cancelAnimationFrame(raf); ro.disconnect(); vis.disconnect()
                scene.traverse(o => { const mm = o as import("three").Mesh; if (mm.geometry) mm.geometry.dispose(); const mat = mm.material as import("three").MeshPhysicalMaterial | undefined; if (mat && !Array.isArray(mat)) { mat.map?.dispose(); mat.dispose() } })
                pm.dispose(); renderer.dispose(); cv.remove()
            }
        }
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); io.disconnect() } }, { rootMargin: "600px" })
        io.observe(host)
        return () => { io.disconnect(); dispose() }
    }, [front, back, disc, liner])

    return (
        <div style={{ width: "100%", maxWidth: 900, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <div ref={wrap} data-cd role="img" aria-label="3D CD case: click to open it and see the disc, drag to rotate"
                style={{ width: "100%", aspectRatio: String(RATIO * 1.05), userSelect: "none", background: "radial-gradient(closest-side at 50% 46%, rgba(70,120,255,0.15), rgba(50,90,230,0.06) 55%, rgba(40,80,220,0) 100%)" }} />
            <div style={{ display: "flex", gap: 24 }} className="scroll-label">
                <button onClick={() => setOpen(api.current?.toggle() ?? false)} style={btn}>{open ? "close case" : "open case"}</button>
                <span style={{ opacity: 0.5 }}>click or drag</span>
                <button onClick={() => api.current?.turn("back")} style={btn}>flip</button>
            </div>
        </div>
    )
}
const btn: React.CSSProperties = { all: "unset", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }
