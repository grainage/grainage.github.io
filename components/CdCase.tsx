"use client"
import { useEffect, useRef } from "react"
import { m } from "@/lib/media"

const RATIO = 6721 / 5910 // width / height of the case art
const DEPTH = 0.08 // case thickness as a fraction of its width

/** Drag-to-rotate 3D CD case (three.js, loaded only when it scrolls into view).
 *  Flat front/back art on glossy faces, with a clear-plastic edge and a room reflection. */
export default function CdCase({ front, back }: { front: string; back: string }) {
    const wrap = useRef<HTMLDivElement>(null)
    const api = useRef<{ turn: (to: "front" | "back") => void } | null>(null)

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
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
            renderer.toneMapping = T.ACESFilmicToneMapping
            renderer.toneMappingExposure = 1
            host.appendChild(renderer.domElement)
            const cv = renderer.domElement
            cv.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab"
            const scene = new T.Scene()
            const pm = new T.PMREMGenerator(renderer)
            scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
            const camera = new T.PerspectiveCamera(22, 1, 0.1, 50)
            camera.position.set(0, 0, 6.2)

            const W = 2, H = W / RATIO, D = W * DEPTH
            const loader = new T.TextureLoader()
            const tex = (f: string) => { const t = loader.load(m(f), () => draw()); t.colorSpace = T.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t }
            const faceMat = (f: string) => new T.MeshPhysicalMaterial({ map: tex(f), transparent: true, roughness: 0.4, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 0.55 })
            const grp = new T.Group()
            const front3 = new T.Mesh(new T.PlaneGeometry(W, H), faceMat(front)); front3.position.z = D / 2 + 0.001; front3.renderOrder = 1
            const back3 = new T.Mesh(new T.PlaneGeometry(W, H), faceMat(back)); back3.position.z = -D / 2 - 0.001; back3.rotation.y = Math.PI; back3.renderOrder = 1
            // clear plastic rim: a rounded ring (hollow, so the inside shows through) with soft bevels that catch light
            const rr = (w: number, h: number, r: number, path: import("three").Path) => {
                const x = -w / 2, y = -h / 2
                path.moveTo(x + r, y); path.lineTo(x + w - r, y); path.quadraticCurveTo(x + w, y, x + w, y + r)
                path.lineTo(x + w, y + h - r); path.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
                path.lineTo(x + r, y + h); path.quadraticCurveTo(x, y + h, x, y + h - r)
                path.lineTo(x, y + r); path.quadraticCurveTo(x, y, x + r, y)
                return path
            }
            const RW = W * 0.995, RH = H * 0.99, wall = 0.01, bv = 0.006
            const ring = rr(RW, RH, 0.07, new T.Shape()) as import("three").Shape
            ring.holes.push(rr(RW - wall * 2, RH - wall * 2, 0.055, new T.Path()))
            const ringGeo = new T.ExtrudeGeometry(ring, { depth: D - bv * 2, bevelEnabled: true, bevelThickness: bv, bevelSize: bv * 0.8, bevelSegments: 3, curveSegments: 10 })
            ringGeo.translate(0, 0, -(D - bv * 2) / 2)
            const plastic = new T.MeshPhysicalMaterial({ color: 0xdfe6ea, metalness: 0, roughness: 0.06, transparent: true, opacity: 0.05, clearcoat: 0.5, clearcoatRoughness: 0.02, envMapIntensity: 0.25, specularIntensity: 0.6, side: T.DoubleSide, depthWrite: false })
            const rim = new T.Mesh(ringGeo, plastic); rim.renderOrder = 3
            // inside: black tray and a silver disc, only visible through the clear edge
            const disc = new T.Mesh(new T.CylinderGeometry(H * 0.4, H * 0.4, D * 0.05, 64), new T.MeshStandardMaterial({ color: 0xd9dde0, metalness: 1, roughness: 0.22, envMapIntensity: 1.2 }))
            disc.rotation.x = Math.PI / 2; disc.position.z = -D / 2 + D * 0.4
            const book = new T.Mesh(new T.BoxGeometry(W * 0.93, H * 0.93, D * 0.04), new T.MeshStandardMaterial({ color: 0xcfd6dc, roughness: 0.7 }))
            book.position.z = D / 2 - D * 0.08
            const hl = new T.LineSegments(new T.EdgesGeometry(ringGeo, 35), new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.38, depthWrite: false })); hl.renderOrder = 4
            grp.add(hl, book, disc, front3, back3, rim)
            scene.add(grp)
            const key = new T.DirectionalLight(0xffffff, 1.1); key.position.set(2, 3, 4); scene.add(key)

            const s = { ry: -0.5, rx: 0.14, vy: 0, vx: 0, drag: false, lx: 0, ly: 0, goal: null as number | null }
            let raf = 0, visible = true
            const draw = () => { grp.rotation.set(s.rx, s.ry, 0); renderer.render(scene, camera) }
            ;(host as HTMLElement & { __set?: (ry: number, rx: number) => void }).__set = (ry, rx) => { s.ry = ry; s.rx = rx; draw() }
            const size = () => {
                const w = host.clientWidth, h = host.clientHeight
                renderer.setSize(w, h, false); camera.aspect = w / h
                // fit the case with a little margin, even when turned sideways
                const fit = (H * 1.3) / (2 * Math.tan((camera.fov * Math.PI) / 360))
                const fitW = (W * 1.12) / (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect)
                camera.position.z = Math.max(fit, fitW)
                camera.updateProjectionMatrix(); draw()
            }
            const tick = () => {
                raf = 0
                const moving = s.drag || s.goal !== null || Math.abs(s.vy) > 1e-4 || Math.abs(s.vx) > 1e-4
                if (!s.drag) {
                    if (s.goal !== null) {
                        s.ry += (s.goal - s.ry) * 0.12; s.rx += (0.1 - s.rx) * 0.12
                        if (Math.abs(s.goal - s.ry) < 0.002) { s.ry = s.goal; s.goal = null }
                    } else {
                        s.ry += s.vy; s.rx = Math.max(-0.6, Math.min(0.6, s.rx + s.vx)); s.vy *= 0.95; s.vx *= 0.9
                    }
                }
                draw()
                if (moving && visible) raf = requestAnimationFrame(tick)
            }
            const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
            const down = (e: PointerEvent) => { s.drag = true; s.goal = null; s.lx = e.clientX; s.ly = e.clientY; s.vy = s.vx = 0; cv.setPointerCapture(e.pointerId); cv.style.cursor = "grabbing"; kick() }
            const move = (e: PointerEvent) => {
                if (!s.drag) return
                const dx = e.clientX - s.lx, dy = e.clientY - s.ly
                s.lx = e.clientX; s.ly = e.clientY
                s.ry += dx * 0.008; s.rx = Math.max(-0.6, Math.min(0.6, s.rx + dy * 0.005)); s.vy = dx * 0.008; s.vx = dy * 0.005
                draw()
            }
            const up = () => { s.drag = false; cv.style.cursor = "grab"; kick() }
            cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move)
            cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up)
            const ro = new ResizeObserver(size); ro.observe(host)
            const vis = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() })
            vis.observe(host)
            api.current = { turn: (to) => {
                const base = Math.round(s.ry / (2 * Math.PI)) * 2 * Math.PI + (to === "front" ? 0 : Math.PI)
                s.goal = [base - 2 * Math.PI, base, base + 2 * Math.PI].reduce((a, b) => Math.abs(b - s.ry) < Math.abs(a - s.ry) ? b : a)
                s.vy = s.vx = 0; kick()
            } }
            size()
            dispose = () => {
                cancelAnimationFrame(raf); ro.disconnect(); vis.disconnect()
                scene.traverse(o => { const mm = o as import("three").Mesh; if (mm.geometry) mm.geometry.dispose(); const mat = mm.material as import("three").MeshPhysicalMaterial | undefined; if (mat) { mat.map?.dispose(); mat.dispose() } })
                pm.dispose(); renderer.dispose(); cv.remove()
            }
        }
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); io.disconnect() } }, { rootMargin: "600px" })
        io.observe(host)
        return () => { io.disconnect(); dispose() }
    }, [front, back])

    return (
        <div style={{ width: "100%", maxWidth: 900, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <div ref={wrap} data-cd role="img" aria-label="Rotatable 3D CD case: drag to turn it over"
                style={{ width: "100%", aspectRatio: String(RATIO * 1.05), userSelect: "none" }} />
            <div style={{ display: "flex", gap: 24 }} className="scroll-label">
                <button onClick={() => api.current?.turn("front")} style={btn}>front</button>
                <span style={{ opacity: 0.5 }}>drag to rotate</span>
                <button onClick={() => api.current?.turn("back")} style={btn}>back</button>
            </div>
        </div>
    )
}
const btn: React.CSSProperties = { all: "unset", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }
