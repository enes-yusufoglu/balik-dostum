// Bordanın iç yüzü: vernikli postalar (kaburgalar), boydan kuşak ve güverte dibi tahtası. Tek ağ, tek çizim. Eğri blender/tekne.py kesit() ile aynıdır.
import * as THREE from 'three';
import { genislikS, kupeste, BAS, KIC } from './tekne.js';
const ic = (z, y) => { const s = (z - BAS) / (KIC - BAS), t = kupeste(z), dolu = Math.min(1, s / 0.1), u = t * (1 - dolu) + 0.14 * dolu, k = Math.max(0, Math.min(1, (y + 0.68) / (u + 0.68))); return genislikS(s) * k ** (1 / (1.7 + Math.min(1, s / 0.4) * 2.3)) - 0.112; };
export function bordaKur() {
  const p = [], r = [], ix = [], C = new THREE.Color(); let t = 17; const zar = () => { t = (t * 16807) % 2147483647; return t / 2147483647; };
  // kapalı kesitli çıta: her durakta dört köşe
  const cita = (dur, renk) => {
    const b = p.length / 3, n = dur.length;
    dur.forEach((k) => k.forEach((v) => { p.push(...v); C.set(renk); r.push(C.r, C.g, C.b); }));
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < 4; j++) { const a = b + i * 4 + j, c = b + i * 4 + (j + 1) % 4; ix.push(a, c, a + 4, c, c + 4, a + 4); }
    for (const [q, d] of [[b, 0], [b + (n - 1) * 4, 1]]) d ? ix.push(q, q + 1, q + 2, q, q + 2, q + 3) : ix.push(q, q + 2, q + 1, q, q + 3, q + 2);
  };
  const RENK = [0x8a4d26, 0x7d4421, 0x96562c, 0x844823];
  for (const y of [-1, 1]) {
    for (let z = -2.9; z < KIC - 0.25; z += 0.6) { // postalar
      const ust = kupeste(z) - 0.02, d = [];
      for (let i = 0; i < 6; i++) { const h = 0.2 + (ust - 0.2) * i / 5, x = ic(z, h), e = 0.042; d.push([[y * (x + 0.02), h, z - 0.032], [y * (x - e), h, z - 0.028], [y * (x - e), h, z + 0.028], [y * (x + 0.02), h, z + 0.032]]); }
      cita(d, RENK[Math.floor(zar() * 4)]);
    }
    const boydan = (alt, boy, e, renk, bas, son) => { const d = []; for (let i = 0; i <= 24; i++) { const z = bas + (son - bas) * i / 24, x0 = ic(z, alt), x1 = ic(z, alt + boy); d.push([[y * (x0 + 0.02), alt, z], [y * (x0 - e), alt, z], [y * (x1 - e), alt + boy, z], [y * (x1 + 0.02), alt + boy, z]]); } cita(d, renk); };
    boydan(0.53, 0.075, 0.062, 0x8c5430, -3.1, KIC - 0.2); boydan(0.2, 0.07, 0.058, 0x6d3a1c, -3.1, KIC - 0.2);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(r, 3)); g.setIndex(ix);
  const duz = g.toNonIndexed(); duz.computeVertexNormals();
  const m = new THREE.Mesh(duz, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); m.receiveShadow = true; m.name = 'borda'; return m;
}
