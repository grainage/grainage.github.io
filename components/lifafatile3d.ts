// @ts-nocheck
// lifafa home tile: one lifafa on black. It opens to show the condom, folds shut, then makes one slow
// full turn; during the turn its print blends to the next type (delay, invisible, dotted, ribbed).
// Uses the real folding envelope from lifafa3d.ts.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { initLifafa } from './lifafa3d';

export function initLifafaTile(host, onReady) {
  const TW = 61.8 / 0.2606, TH = TW * 2 / 3;
  const canvas = document.createElement('canvas'); canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0'; host.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, matchMedia("(max-width: 809px)").matches ? 1.5 : 2)); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.78;
  const scene = new THREE.Scene();
  // same light as the envelope on the project page (lifafa3d.ts), so the colours match
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.35;
  const sun = new THREE.DirectionalLight(0xfff6ea, 2.6); sun.position.set(-90, 130, 190);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35); fill.position.set(90, -40, 120);
  scene.add(sun, fill, new THREE.HemisphereLight(0xffffff, 0xcfcfcf, 0.28));
  const camera = new THREE.PerspectiveCamera(20, 1.5, 10, 4000);
  const fit = () => { const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); camera.position.set(0, 0, (TH / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))); };
  const ro = new ResizeObserver(fit); ro.observe(host); fit();

  const helper = initLifafa(document.createElement('div'));
  const proto = helper.snapshot();
  const pc = new THREE.Box3().setFromObject(proto).getCenter(new THREE.Vector3());
  const { matIn, matOut } = helper.materials();
  const wrap = (body) => { const h = new THREE.Group(); const off = new THREE.Group(); off.position.set(-pc.x, -pc.y, -pc.z); off.add(body); h.add(off); h.rotation.order = 'ZYX'; scene.add(h); return h; };
  const liveBody = () => { const b = helper.live(); b.parent && b.parent.remove(b); return b; };
  // centre of the open dieline relative to the closed pack, so an opening pack stays centred
  const openCentre = (h) => { helper.poseAt(0.08); h.updateMatrixWorld(true); const c = new THREE.Box3().setFromObject(h.children[0]).getCenter(new THREE.Vector3()).sub(h.position); helper.poseAt(0.9); return c; };

  const clamp = (x) => Math.max(0, Math.min(1, x)), ease = (x) => x * x * (3 - 2 * x), seg = (t, a, b) => ease(clamp((t - a) / (b - a)));
  let lastT = -1; const fold = (T) => { if (Math.abs(T - lastT) > 1e-4) { helper.poseAt(T); lastT = T; } };

  let pose, warm, ready = false, clock = 0;
  {
    const ORDER = ['delay', 'invisible', 'dotted', 'ribbed'], maps = {};
    ORDER.forEach((v) => { helper.setVariant(v); maps[v] = { in: matIn.map, out: matOut.map }; });
    helper.setVariant('delay');
    const uni = { in: { map2: { value: maps.delay.in }, mixK: { value: 0 } }, out: { map2: { value: maps.delay.out }, mixK: { value: 0 } } };
    [[matIn, uni.in], [matOut, uni.out]].forEach(([m, u]) => {
      m.onBeforeCompile = (sh) => { sh.uniforms.map2 = u.map2; sh.uniforms.mixK = u.mixK;
        sh.fragmentShader = 'uniform sampler2D map2;\nuniform float mixK;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#ifdef USE_MAP\n  diffuseColor *= mix(texture2D(map, vMapUv), texture2D(map2, vMapUv), mixK);\n#endif'); };
      m.customProgramCacheKey = () => 'lifafa-morph'; m.needsUpdate = true; });
    const pend = Object.values(maps).flatMap((o) => [o.in, o.out]);
    warm = setInterval(() => { for (let i = pend.length - 1; i >= 0; i--) if (pend[i].image && pend[i].image.width) { renderer.initTexture(pend[i]); pend.splice(i, 1); } if (!ready && maps.delay.in.image?.width && maps.delay.out.image?.width) { ready = true; pose(clock); renderer.render(scene, camera); canvas.style.opacity = '1'; onReady && onReady(); } if (!pend.length && ready) clearInterval(warm); }, 50);
    const h = wrap(liveBody()); const oc = openCentre(h); const SEG = 8, W = 1.5, OFF = W + 0.3;
    pose = (time) => {
      time += OFF;
      const t = time % SEG, nb = Math.round(time / SEG), d = time - nb * SEG;
      const from = ORDER[(nb + 3) % 4], to = ORDER[nb % 4], u = seg(d, -W, W);
      matIn.map = maps[from].in; matOut.map = maps[from].out; uni.in.map2.value = maps[to].in; uni.out.map2.value = maps[to].out; const ry = Math.PI * 2 * u; uni.in.mixK.value = uni.out.mixK.value = u;
      // open and close slowly (1.8 s each) so every flap moves at an even, calm pace
      const op = seg(t, 1.7, 3.5) - seg(t, 4.1, 5.9);
      fold(0.9 - 0.82 * op);
      const sc = 1.4 - 0.58 * op;
      h.scale.setScalar(sc); h.position.set(-oc.x * op * sc + 6, 6 - oc.y * op * sc, 0);
      h.rotation.set(0.12 * (1 - op), ry, -0.1 * (1 - op));
    };
  }
  // the clock only runs while the tile is on screen
  // until the first type's print has loaded, the page shows a still of frame 0 (poster.webp) and the clock waits
  let raf = 0, running = false, last = 0;
  const frame = (now) => { if (!running) return; if (ready) clock += Math.min(0.1, (now - last) / 1000); last = now; pose(clock); renderer.render(scene, camera); raf = requestAnimationFrame(frame); };
  return {
    start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { running = false; cancelAnimationFrame(raf); },
    dispose() { this.stop(); clearInterval(warm); ro.disconnect(); helper.dispose(); pmrem.dispose(); renderer.dispose(); canvas.remove(); },
  };
}
