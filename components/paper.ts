// @ts-nocheck
// 300 gsm ivory board: fibre grain + soft waviness, used as a bump/roughness map (box and envelope share it).
import * as THREE from 'three';
export function paperTex(rx = 4, ry = 5.5) {
  const N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d');
  let sd = 7; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  x.fillStyle = '#808080'; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 60; i++) { const g = x.createRadialGradient(r() * N, r() * N, 0, r() * N, r() * N, 60 + r() * 160); const v = 128 + (r() - 0.5) * 26; g.addColorStop(0, `rgba(${v},${v},${v},0.5)`); g.addColorStop(1, 'rgba(128,128,128,0)'); x.fillStyle = g; x.fillRect(0, 0, N, N); }
  for (let i = 0; i < 9000; i++) { const v = 128 + (r() - 0.5) * 90, a = r() * Math.PI, l = 2 + r() * 9, px = r() * N, py = r() * N; x.strokeStyle = `rgba(${v},${v},${v},0.35)`; x.lineWidth = 0.6 + r() * 0.8; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  const d = x.getImageData(0, 0, N, N); for (let i = 0; i < d.data.length; i += 4) { const n = (r() - 0.5) * 22; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}
