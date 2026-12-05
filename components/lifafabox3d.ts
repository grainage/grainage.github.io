// @ts-nocheck
// The lifafa outer box (10 envelopes): the real dieline, folded and tucked in 3D (three.js).
// Rigid hinges, one flat sheet per part, textured straight from the print file.
import * as THREE from 'three';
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
const matOut = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0, alphaMap: mask, alphaTest: 0.5, side: THREE.FrontSide });
const matIn = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, alphaMap: mask, alphaTest: 0.5, side: THREE.BackSide });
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
  inner.add(a, b);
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
const gl = node(pd.inner, [0, Y(PD[1])], [1, 0], [GLUE[0], GLUE[1], GLUE[2], GLUE[3]], { lift: 0 });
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
const slabs = [];
for (let i = 0; i < 10; i++) {
  const g = new THREE.BoxGeometry(60, 60, 1.7);
  const m = new THREE.Mesh(g, i === 0 ? [envMat, envMat, envMat, envMat, envFront, envMat] : envMat);
  m.position.z = -19.6 - i * 2.2; envs.add(m); slabs.push(m);
}
const ENV_COL = { delay: 0xff2056, invisible: 0x4a82f0, dotted: 0x17b374, ribbed: 0xec6a95 };
function setEnv(v) { envMat.color.setHex(ENV_COL[v]); envFront.map = tex('env_' + v + '.webp'); envFront.needsUpdate = true; }

let VARIANT = 'delay';
function variant(v) { VARIANT = v; setVariant(v); setEnv(v); }

// ---------- timeline ----------
const W = 84.6, H = 63.6, D = 61.25;
function pose(T) {
  const fold = seg(T, 0.02, 0.22), foldD = seg(T, 0.12, 0.30), glue = seg(T, 0.26, 0.34);
  pa.set(D90 * fold); pc.set(D90 * fold); pd.set(D90 * foldD); gl.set(D90 * glue);
  const bd = seg(T, 0.36, 0.44), bl = seg(T, 0.42, 0.52), bt = seg(T, 0.50, 0.56);
  dbA.set(D90 * 0.95 * bd); dbC.set(D90 * 0.95 * bd); lb.set(D90 * bl); lbt.set(D90 * bt);
  const td = seg(T, 0.72, 0.78), tl = seg(T, 0.78, 0.88), tt = seg(T, 0.86, 0.92);
  dtA.set(D90 * 0.95 * td); dtC.set(D90 * 0.95 * td); lt.set(D90 * tl); ltt.set(D90 * tt);
  // centre the folded box on the origin
  sheet.position.z = (D / 2) * foldD; sheet.position.x = 50 * (1 - foldD);
  // envelopes drop in through the open top
  const drop = seg(T, 0.58, 0.70);
  envs.visible = T > 0.57;
  envs.position.y = (1 - drop) * 95 - 0; envs.position.z = (D / 2) * foldD;
  envs.position.y += -(H / 2) + 30 + 1.5; // rest on the floor of the box
  envs.position.y = -(H / 2) + 31.5 + (1 - drop) * 110;
  envs.position.x = 0;
  // lids are 64 mm long on a 61 mm box: slide them 3.5 mm toward the hinge as they close
  lb.inner.position.x = -X(LB[0]) - 3.5 * bl; lt.inner.position.x = -X(LT[0]) + 3.5 * tl;
  // the view turns to the front-top-right while the box is built, and a little more as it closes
  const lookIn = seg(T, 0.2, 0.42), lookEnd = seg(T, 0.9, 1.0);
  root.rotation.y = -0.42 * lookIn - 0.3 * lookEnd + userYaw;
  root.rotation.x = 0.34 * lookIn - 0.1 * lookEnd + userPitch;
}
let T = 0, target = null, playing = false, playStop = 1; const DUR = 9;
const ENDS = [0.12, 0.34, 0.56, 0.70, 0.92, 1.0];
let userYaw = 0, userPitch = 0;
function next() { const i = ENDS.findIndex((e) => e > T + 0.012); target = i < 0 ? 0 : ENDS[i]; playing = false; }
pose(0);

// ---------- pointer: tap = next step, drag = turn the box ----------
let down = null, dragging = false;
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, yaw: userYaw, pitch: userPitch }; dragging = false; });
canvas.addEventListener('pointermove', (e) => {
  if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y;
  if (!dragging && Math.hypot(dx, dy) > 6) { dragging = true; canvas.setPointerCapture(e.pointerId); canvas.style.touchAction = 'none'; }
  if (dragging) { userYaw = clamp(down.yaw + dx * 0.008, -2.4, 2.4); userPitch = clamp(down.pitch + dy * 0.006, -0.9, 0.9); pose(T); }
});
const up = () => { const d = down; down = null; if (d && !dragging) { next(); hooks.onChange && hooks.onChange(); } dragging = false; canvas.style.touchAction = 'pan-y'; };
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', () => { down = null; dragging = false; });

// ---------- sizing ----------
let fitW = 1, fitH = 1;
function resize() {
  const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  const k = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); fitH = 235 / k; fitW = 330 / (k * camera.aspect);
}
const ro = new ResizeObserver(resize); ro.observe(host); resize();
const camDist = () => { const flat = Math.max(fitH, fitW), boxed = Math.max(fitH, fitW) * 0.8; return flat + (boxed - flat) * seg(T, 0.08, 0.34) + 0 * T; };

let last = performance.now(), lastPosed = -1, raf = 0, running = false;
function frame(now) {
  if (!running) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (playing) { T += dt / DUR; if (T >= playStop) { T = playStop; playing = false; } }
  else if (target !== null) { const d = target - T; const step = Math.max(0.05, Math.abs(d)) * dt * 2.4; if (Math.abs(d) <= step) { T = target; target = null; } else T += Math.sign(d) * step; }
  if (T !== lastPosed) { pose(T); lastPosed = T; }
  camera.position.z += (camDist() - camera.position.z) * Math.min(1, dt * 6);
  renderer.render(scene, camera);
  hooks.onFrame && hooks.onFrame({ T, playing });
  raf = requestAnimationFrame(frame);
}
function start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
function stop() { running = false; cancelAnimationFrame(raf); }
camera.position.z = camDist();
variant('delay');

return {
  start, stop,
  play() { if (T >= 1) T = 0; playStop = 1; playing = true; target = null; },
  pause() { playing = false; target = null; },
  next() { next(); },
  seek(t) { playing = false; target = null; T = clamp(t); },
  setVariant(v) { variant(v); },
  setView(y, p) { userYaw = y; userPitch = p; pose(T); },
  isPlaying() { return playing; },
  dbg: { ltt, lt, lbt, lb },
  dispose() { stop(); ro.disconnect(); renderer.dispose(); canvas.remove(); },
};
}
