// @ts-nocheck
// The lifafa outer box (10 envelopes): the real dieline, folded and tucked in 3D (three.js).
// Rigid hinges, one flat sheet per part, textured straight from the print file.
import * as THREE from 'three';
import { initLifafa } from './lifafa3d';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type Hooks = { onFrame?: (s: { T: number; playing: boolean }) => void; onChange?: () => void };
export type Api = ReturnType<typeof initLifafaBox>;

export function initLifafaBox(host: HTMLElement, base = '', hooks: Hooks = {}) {
// ---------- dieline (px of the 8 px/mm crop) ----------
const S = 0.125, CW = 1792, CH = 2480, OX = 899.5, OY = 850.5; // plane (mm) origin = centre of the front panel
const X = (px) => (px - OX) * S, Y = (py) => -(py - OY) * S;
const BODY = [645, 1154], PA = [22, 512], PB = [512, 1189], PC = [1189, 1679], PD = [1679, 2357];
const GLUE = [665, 1135, 2357, 2477];
const LB = [1154, 1668, 1782], LT = [645, 133, 19]; // lid ends (hinge, tuck score, tab end)
const DR = 1320, DL = 480; // dust flap ends

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => x * x * (3 - 2 * x);
const seg = (t, a, b) => ease(clamp((t - a) / (b - a)));
const D90 = Math.PI / 2;

// ---------- scene ----------
const canvas = document.createElement('canvas');
canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y';
host.appendChild(canvas);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.8;
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.5;
const camera = new THREE.PerspectiveCamera(30, 1, 8, 2000); camera.position.set(0, 0, 400);
const sun = new THREE.DirectionalLight(0xfff6ea, 2.2); sun.position.set(-90, 130, 190); scene.add(sun);
scene.add(new THREE.HemisphereLight(0xffffff, 0x666670, 0.5));

// ---------- textures ----------
const loader = new THREE.TextureLoader(); const cache = {};
function tex(name, srgb = true) { if (!cache[name]) { const t = loader.load(base + '/media/lifafa/box/' + name); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; cache[name] = t; } return cache[name]; }
const mask = tex('mask.png', false);
// ---------- 300 gsm ivory board: fibre grain + soft waviness as a bump/roughness map ----------
function paperTex() {
  const N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d');
  let sd = 7; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  x.fillStyle = '#808080'; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 60; i++) { const g = x.createRadialGradient(r() * N, r() * N, 0, r() * N, r() * N, 60 + r() * 160); const v = 128 + (r() - 0.5) * 26; g.addColorStop(0, `rgba(${v},${v},${v},0.5)`); g.addColorStop(1, 'rgba(128,128,128,0)'); x.fillStyle = g; x.fillRect(0, 0, N, N); }
  for (let i = 0; i < 9000; i++) { const v = 128 + (r() - 0.5) * 90, a = r() * Math.PI, l = 2 + r() * 9, px = r() * N, py = r() * N; x.strokeStyle = `rgba(${v},${v},${v},0.35)`; x.lineWidth = 0.6 + r() * 0.8; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  const d = x.getImageData(0, 0, N, N); for (let i = 0; i < d.data.length; i += 4) { const n = (r() - 0.5) * 22; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 5.5); t.anisotropy = 8; return t;
}
const grain = paperTex();
const paper = { bumpMap: grain, bumpScale: 3, roughnessMap: grain };
const matOut = new THREE.MeshStandardMaterial({ ...paper, color: 0xfffaf0, roughness: 0.88, metalness: 0, alphaMap: mask, alphaTest: 0.5, side: THREE.FrontSide });
const matIn = new THREE.MeshStandardMaterial({ ...paper, color: 0xfff8ea, roughness: 0.92, metalness: 0, alphaMap: mask, alphaTest: 0.5, side: THREE.BackSide });
const PT = 0.5;
const matEdge = new THREE.MeshStandardMaterial({ ...paper, color: 0xcfc5ae, roughness: 0.95, alphaMap: mask, alphaTest: 0.5, side: THREE.DoubleSide });
// a fold in 300 gsm board is round and the print cracks a little along it: a thin ivory roll on every crease
const CREASE_ROLLS = false; // Dhawal: no white lines on the folds
const matCrease = new THREE.MeshStandardMaterial({ ...paper, color: 0xf3ecd8, roughness: 0.95 });
function setVariant(v) { matOut.map = tex(v + '_out.jpg'); matIn.map = tex(v + '_in.jpg'); matOut.needsUpdate = matIn.needsUpdate = true; }

// ---------- parts ----------
// A part is a flat rectangle of the dieline (the mask cuts the real outline). Hinges are nested groups.
function partGeo(x0, x1, y0, y1) {
  const g = new THREE.PlaneGeometry((x1 - x0) * S, (y1 - y0) * S);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; g.translate(X(cx), Y(cy), 0);
  const uv = g.attributes.uv; const pos = g.attributes.position;
  for (let i = 0; i < uv.count; i++) { uv.setXY(i, (pos.getX(i) / S + OX) / CW, 1 - (OY - pos.getY(i) / S) / CH); }
  return g;
}
function node(parent, pivot, axis, rect, opts = {}) {
  const hinge = new THREE.Group(); hinge.position.set(pivot[0], pivot[1], 0); parent.add(hinge);
  const inner = new THREE.Group(); inner.position.set(-pivot[0], -pivot[1], 0); hinge.add(inner);
  const geo = partGeo(...rect);
  const a = new THREE.Mesh(geo, matOut), b = new THREE.Mesh(geo, matIn);
  if (opts.lift) { a.position.z = opts.lift; b.position.z = opts.lift; }
  // board thickness (300 gsm board is about 0.4 mm; drawn a little thicker so the edge reads): stacked plain layers behind the print
  b.position.z -= PT;
  inner.add(a, b);
  if (CREASE_ROLLS && !opts.noCrease) {
    const [x0, x1, y0, y1] = rect, alongX = Math.abs(axis[0]) > 0.5, len = alongX ? Math.abs(x1 - x0) * S : Math.abs(y1 - y0) * S;
    const cr = new THREE.Mesh(new THREE.CylinderGeometry(PT * 0.62, PT * 0.62, len, 10, 1, true), matCrease);
    if (alongX) { cr.rotation.z = D90; cr.position.set(X((x0 + x1) / 2) - pivot[0], 0, -PT / 2 + 0.06); } else cr.position.set(0, Y((y0 + y1) / 2) - pivot[1], -PT / 2 + 0.06);
    hinge.add(cr);
  }
  for (let k = 1; k < 5; k++) { const l = new THREE.Mesh(geo, matEdge); l.position.z = (opts.lift || 0) - PT * k / 4.5; inner.add(l); }
  const ax = new THREE.Vector3(axis[0], axis[1], 0);
  return { hinge, inner, ax, set(angle) { hinge.quaternion.setFromAxisAngle(ax, angle); } };
}
const root = new THREE.Group(); root.rotation.order = 'YXZ'; scene.add(root);
const sheet = new THREE.Group(); sheet.rotation.z = -D90; root.add(sheet); // text reads upright, like the pack on a shelf
const front = new THREE.Group(); sheet.add(front);
const mf = new THREE.Mesh(partGeo(BODY[0], BODY[1], PB[0], PB[1]), matOut), mfi = new THREE.Mesh(partGeo(BODY[0], BODY[1], PB[0], PB[1]), matIn); front.add(mf, mfi);

const bx = [BODY[0], BODY[1]];
const pa = node(front, [0, Y(PB[0])], [-1, 0], [bx[0], bx[1], PA[0], PA[1]]);
const pc = node(front, [0, Y(PB[1])], [1, 0], [bx[0], bx[1], PC[0], PC[1]]);
const pd = node(pc.inner, [0, Y(PD[0])], [1, 0], [bx[0], bx[1], PD[0], PD[1]]);
const gl = node(pd.inner, [0, Y(PD[1])], [1, 0], [GLUE[0], GLUE[1], GLUE[2], GLUE[3]], { lift: -0.7 }); // glued to the inside of the side wall
// bottom (hinged to front) and top (hinged to back) lids with tuck tabs
const lb = node(front, [X(LB[0]), 0], [0, 1], [LB[0], LB[1], PB[0], PB[1]], { lift: 0.5 });
const lbt = node(lb.inner, [X(LB[1]), 0], [0, 1], [LB[1], LB[2], PB[0], PB[1]], { lift: 0.5 });
const lt = node(pd.inner, [X(LT[0]), 0], [0, -1], [LT[1], LT[0], PD[0], PD[1]], { lift: 0.5 });
const ltt = node(lt.inner, [X(LT[1]), 0], [0, -1], [LT[2], LT[1], PD[0], PD[1]], { lift: 0.5 });
// dust flaps: 4 at the bottom, 4 at the top
const dbA = node(pa.inner, [X(BODY[1]), 0], [0, 1], [BODY[1], DR, PA[0], PA[1]]);
const dbC = node(pc.inner, [X(BODY[1]), 0], [0, 1], [BODY[1], DR, PC[0], PC[1]]);
const dtA = node(pa.inner, [X(BODY[0]), 0], [0, -1], [DL, BODY[0], PA[0], PA[1]]);
const dtC = node(pc.inner, [X(BODY[0]), 0], [0, -1], [DL, BODY[0], PC[0], PC[1]]);

// ---------- the ten envelopes ----------
const envs = new THREE.Group(); root.add(envs);
const envMat = new THREE.MeshStandardMaterial({ color: 0xff2056, roughness: 0.7 });
const envFront = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 });
const slabs = [], spins = [];
const ET = 4.7, EG = 2.7, PITCH = ET + EG, LEAN = 0.1; // ten lifafas stand on their long edge like files in a drawer, leaning a little, faces across the box width
const PULL_I = 6; const slabX = (i) => -(10 * PITCH - EG) / 2 + ET / 2 + i * PITCH - 30 * Math.sin(LEAN) / 2 - 1.56;
// the real folded lifafa (from the envelope model), ten copies sharing one set of paper materials
const helper = initLifafa(document.createElement('div'));
const proto = helper.snapshot(); const pbox = new THREE.Box3().setFromObject(proto);
const psize = pbox.getSize(new THREE.Vector3()), pcen = pbox.getCenter(new THREE.Vector3());
const LIFAFA_H = psize.y, LIFAFA_T = psize.z;
const FIT = 0.955; // the folded pack (61.8 x 61.6 mm) is a little larger than the box inside; scale it to fit
for (let i = 0; i < 10; i++) {
  const inner = proto.clone(true); inner.traverse((o) => { if (o.isMesh) o.geometry = o.geometry.clone(); });
  inner.position.set(-pcen.x, -pcen.y, -pcen.z);
  // spin each lifafa 90 degrees clockwise in its own plane (as seen from its face), then sit it on the floor
  const spin = new THREE.Group(); spin.add(inner); spins.push(spin); spin.rotation.z = -D90; spin.position.y = psize.x / 2;
  const turn = new THREE.Group(); turn.add(spin); turn.rotation.y = D90; // thin side across the box width; all ten face the same way
  const m = new THREE.Group(); m.add(turn); turn.scale.setScalar(FIT);
  m.rotation.order = 'ZYX'; m.position.x = slabX(i); envs.add(m); slabs.push(m);
}
function setEnv(v) { helper.setVariant(v); }

let VARIANT = 'delay';
function variant(v) { VARIANT = v; setVariant(v); setEnv(v); }

// ---------- timeline ----------
const PD_S = 677 / 678; const W = 84.6, H = 63.6, D = 61.25, LID_S = 0.9534, LID_ST = 0.9572, TAB_IN = 1.1, DUST_S = 0.975;
const qBase = new THREE.Quaternion(), qUser = new THREE.Quaternion(), eBase = new THREE.Euler(), AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
let pull = 0, resetView = false; const QI = new THREE.Quaternion(); const PULL_UP = 68; // bottom of the lifafa ends 5 mm above the rim
function pose(T) {
  const fold = seg(T, 0.02, 0.22), foldD = seg(T, 0.12, 0.30), glue = seg(T, 0.26, 0.34);
  pa.set(D90 * fold); pc.set(D90 * fold); pd.set(D90 * foldD); gl.set(D90 * glue);
  const bd = seg(T, 0.36, 0.44), bl = seg(T, 0.42, 0.52), bt = seg(T, 0.50, 0.56);
  dbA.set(D90 * 1.0 * bd); dbC.set(D90 * 1.0 * bd); lb.set(D90 * bl); lbt.set(D90 * bt);
  const td = seg(T, 0.72, 0.78), tl = seg(T, 0.78, 0.88), tt = seg(T, 0.86, 0.92);
  dtA.set(D90 * 1.0 * td); dtC.set(D90 * 1.0 * td); lt.set(D90 * tl); ltt.set(D90 * tt);
  // centre the folded box on the origin
  sheet.position.z = (D / 2) * foldD; sheet.position.x = 50 * (1 - foldD);
  // envelopes drop in through the open top
  const drop = seg(T, 0.58, 0.70);
  envs.visible = T > 0.57;
  slabs.forEach((m) => { m.rotation.z = -LEAN; });
  // pull-out: 1) slide straight up along its own lean until it clears the box, 2) stand upright and come forward, 3) turn its front to you
  const pk = slabs[PULL_I], up = seg(pull, 0, 0.45) * PULL_UP, st = seg(pull, 0.45, 0.65), tu = seg(pull, 0.65, 1);
  // it then moves to the middle (clear of the side dust flaps) and 14 mm higher (its corners stay above the rim while it turns)
  pk.position.x = (slabX(PULL_I) + up * Math.sin(LEAN)) * (1 - st); pk.position.y = up * Math.cos(LEAN) + st * 14; pk.position.z = st * 12;
  pk.rotation.z = -LEAN * (1 - st); pk.rotation.y = -1.07 * tu; spins[PULL_I].rotation.z = -D90 * (1 - tu);
    envs.position.y = -(H / 2) + 1.5 + (1 - drop) * 110; envs.position.x = 0; envs.position.z = 0;
  // the lids are drawn 64 mm long for a 61 mm box: squash them 6 % so the tuck tabs land just inside the far wall
  // fit corrections for board thickness; they fade in as the sheet folds, so the flat dieline stays true
  const fk = seg(T, 0.02, 0.3), mix = (v) => 1 + (v - 1) * fk;
  const ls = mix(LID_S), lst = mix(LID_ST), ds = mix(DUST_S), ps = mix(PD_S), ti = TAB_IN * fk;
  lb.inner.scale.x = ls; lb.inner.position.x = -X(LB[0]) * ls; lt.inner.scale.x = lst; lt.inner.position.x = -X(LT[0]) * lst;
  // lids reach the far wall's outer face; the tuck tabs sit one board thickness further in, so they slide inside the wall, never through it
  lbt.hinge.position.x = X(LB[1]) - ti / ls; ltt.hinge.position.x = X(LT[1]) + ti / lst;
  // dust flaps are cut a little narrower than the box depth and set 0.6 mm in from the crease, so their edges stay inside the walls
  for (const [d, py, sx, hx] of [[dbA, PA, 1, BODY[1]], [dtA, PA, -1, BODY[0]], [dbC, PC, 1, BODY[1]], [dtC, PC, -1, BODY[0]]]) { const cy = Y((py[0] + py[1]) / 2); d.inner.scale.y = ds; d.inner.position.y = cy * (1 - ds); d.inner.position.x = -X(hx) + sx * 0.6 * fk; }
  // the back panel is drawn 0.15 mm longer than the front; trim it so its edge does not stand out past the side wall
  pd.inner.scale.y = ps; pd.inner.position.y = -Y(PD[0]) * ps;
  // straight on while flat; front-top-right once it is a box; a little higher while it is open
  const lookIn = seg(T, 0.2, 0.45), open = seg(T, 0.5, 0.6) * (1 - seg(T, 0.82, 0.92));
  // a set view for each state, then the reader's drag on top of it, turned about the screen axes through the box centre
  qBase.setFromEuler(eBase.set((0.3 + 0.5 * open) * lookIn, -0.5 * lookIn, 0, 'YXZ'));
  root.quaternion.copy(qUser).multiply(qBase);
}
let T = 1, target = null, playing = false, playStop = 1; const DUR = 9; const SPEED = 1 / 3.4;
const ENDS = [0.12, 0.34, 0.56, 0.70, 0.92, 1.0];

// tap steps: 0 closed, 1 top open, 2 one lifafa pulled out
let step = 0, pullTarget = 0, closeAfter = false;
function tap() {
  if (T < 0.5 && target !== 0) return; if (target === 0) return;
  if (step === 0) { step = 1; target = 0.70; }
  else if (step === 1) { step = 2; pullTarget = 1; }
  else { step = 0; pullTarget = 0; closeAfter = true; }
}
function next() { const i = ENDS.findIndex((e) => e > T + 0.012); target = i < 0 ? 0 : ENDS[i]; playing = false; }
pose(1);

// ---------- pointer: tap = next step, drag = turn the box ----------
let down = null, dragging = false;
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, q: qUser.clone() }; dragging = false; });
canvas.addEventListener('pointermove', (e) => {
  if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y;
  if (!dragging && Math.hypot(dx, dy) > 6) { dragging = true; canvas.setPointerCapture(e.pointerId); canvas.style.touchAction = 'none'; }
  if (dragging) { resetView = false; qa.setFromAxisAngle(AY, dx * 0.009); qb.setFromAxisAngle(AX, dy * 0.009); qUser.copy(qa).multiply(qb).multiply(down.q); pose(T); }
});
const up = () => { const d = down; if (d && !dragging) tap(); down = null;  dragging = false; canvas.style.touchAction = 'pan-y'; };
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', () => { down = null; dragging = false; });

// ---------- sizing ----------
let fitW = 1, fitH = 1;
function resize() {
  const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  const k = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); fitH = 235 / k; fitW = 330 / (k * camera.aspect);
}
const ro = new ResizeObserver(resize); ro.observe(host); resize();
// the camera frames the bounding sphere of everything (box, open lid, a pulled-out lifafa), measured unrotated so turning never zooms
const fitBox = new THREE.Box3(), fitS = new THREE.Sphere(), fitC = new THREE.Vector3(), camT = new THREE.Vector3(); let fitR = 120;
function measure() { const q = root.quaternion.clone(); root.quaternion.identity(); const hid = !envs.visible; if (hid) root.remove(envs); root.updateMatrixWorld(true); fitBox.setFromObject(root); if (hid) root.add(envs); root.quaternion.copy(q); root.updateMatrixWorld(true); fitBox.getBoundingSphere(fitS); fitR = fitS.radius; fitC.copy(fitS.center); }
const camDist = () => { const v = THREE.MathUtils.degToRad(camera.fov / 2), h = Math.atan(Math.tan(v) * camera.aspect); return (fitR * 1.08) / Math.sin(Math.min(v, h)); };

let lastFit = -1, lastPull = -1;
let last = performance.now(), lastPosed = -1, raf = 0, running = false;
function frame(now) {
  if (!running) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (playing) { T += dt / DUR; if (T >= playStop) { T = playStop; playing = false; } }
  else if (target !== null) { const d = target - T; const step = dt * SPEED; if (Math.abs(d) <= step) { T = target; target = null; } else T += Math.sign(d) * step; }
  if (pull !== pullTarget) { const st = dt / 2.4; pull = Math.abs(pullTarget - pull) <= st ? pullTarget : pull + Math.sign(pullTarget - pull) * st; lastPosed = -1; }
  if (closeAfter && pull === 0) { closeAfter = false; target = 1; }
  if (T !== lastPosed) { pose(T); lastPosed = T; }
  if (resetView) { qUser.slerp(QI, Math.min(1, dt * 5)); if (qUser.angleTo(QI) < 0.002) { qUser.identity(); resetView = false; } pose(T); }
  if (T !== lastFit || pull !== lastPull) { measure(); lastFit = T; lastPull = pull; }
  const tgt = fitC.clone().applyQuaternion(root.quaternion), kc = Math.min(1, dt * 6);
  camT.lerp(tgt, kc); camera.position.x = camT.x; camera.position.y = camT.y; camera.position.z += (camT.z + camDist() - camera.position.z) * kc; camera.lookAt(camT);
  renderer.render(scene, camera);
  hooks.onFrame && hooks.onFrame({ T, playing });
  raf = requestAnimationFrame(frame);
}
function start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
function stop() { running = false; cancelAnimationFrame(raf); }
measure(); camT.copy(fitC); camera.position.set(fitC.x, fitC.y, fitC.z + camDist());
variant('delay');

return {
  start, stop,
  flatten(flat) { playing = false; resetView = true; step = 0; pullTarget = 0; pull = 0; closeAfter = false; target = flat ? 0 : 1; hooks.onChange && hooks.onChange(); },
  isFlat() { return target === 0 || (target === null && T < 0.5); },
  play() { if (T >= 1) T = 0; playStop = 1; playing = true; target = null; },
  pause() { playing = false; target = null; },
  next() { next(); },
  seek(t) { playing = false; target = null; T = clamp(t); },
  setVariant(v) { variant(v); },
  setView(y, p) { qa.setFromAxisAngle(AY, y); qb.setFromAxisAngle(AX, p); qUser.copy(qa).multiply(qb); pose(T); },
  isPlaying() { return playing; },
  dbg: { setPull: (v) => { pull = v; pose(T); }, root, front, pa, pc, pd, ltt, lt, lbt, lb, dtA, dtC, dbA, dbC, gl, envs },
  dispose() { helper.dispose(); stop(); ro.disconnect(); renderer.dispose(); canvas.remove(); },
};
}
