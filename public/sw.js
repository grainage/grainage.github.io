// Keeps images, fonts and site code on the visitor's device after the first visit, so a return visit loads at once.
// Films and videos are not stored. Images refresh in the background, so a changed image shows on the next visit.
const CACHE = "grainage-v1"
self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (e) => {
    e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener("fetch", (e) => {
    const r = e.request
    if (r.method !== "GET" || r.headers.has("range")) return
    const u = new URL(r.url)
    if (u.origin !== location.origin) return
    const hashed = u.pathname.includes("/_next/static/")
    const image = /\.(webp|jpg|jpeg|png|svg|woff2)$/i.test(u.pathname)
    if (!hashed && !image) return
    e.respondWith(caches.open(CACHE).then(async (c) => {
        const hit = await c.match(r)
        if (hit && hashed) return hit
        const net = fetch(r).then((res) => { if (res.ok) c.put(r, res.clone()); return res }).catch(() => hit)
        return hit || net
    }))
})
