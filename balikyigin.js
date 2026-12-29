// Kovada, kutuda, güvertede duran balıklar: her tür kendi biçimi ve deseniyle, bir yığın tek çizimde.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TURLER } from './turler.js';
import { deri, egri, burun, yuzgecler } from './balikcizim.js';

const SUTUN = 5, EN = 256, BOY = 154, adlar = Object.keys(TURLER), SATIR = Math.ceil((adlar.length + 1) / SUTUN); // son göz düz beyaz: yüzgeç rengi oradan
let tuval, doku; const bekleyen = [], istenen = new Set();
const goz = (no) => [(no % SUTUN) * EN, Math.floor(no / SUTUN) * BOY];
export function atlas() {
  if (doku) return doku;
  tuval = document.createElement('canvas'); tuval.width = SUTUN * EN; tuval.height = SATIR * BOY;
  const c = tuval.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, tuval.width, tuval.height);
  adlar.forEach((t, i) => { const [x, y] = goz(i); c.fillStyle = TURLER[t].yan ?? '#9fb0b8'; c.fillRect(x, y, EN, BOY); });
  doku = new THREE.CanvasTexture(tuval); doku.colorSpace = THREE.SRGBColorSpace; doku.anisotropy = 4; return doku;
}
// desen çizimi ağırdır: türler birer birer, aralıkla çizilir; o ana kadar düz renk durur
export function iste(t) {
  if (istenen.has(t)) return; istenen.add(t); bekleyen.push(t); if (bekleyen.length === 1) setTimeout(() => ciz(), 200);
}
export function desenBitir() { if (bekleyen.length) ciz(true); return bekleyen.length; } // perde arkasında beklemeden
function ciz(hemen) {
  if (!bekleyen.length) return; const t = bekleyen[0], [x, y] = goz(adlar.indexOf(t)), c = tuval.getContext('2d');
  try { c.drawImage(deri(TURLER[t]), x, y, EN, BOY); doku.needsUpdate = true; } catch {}
  bekleyen.shift(); if (hemen !== true && bekleyen.length) setTimeout(ciz, 200);
}

const kalip = {};
export function sekil(t) { // 1 birim boy, burun +x; balik.js'teki modelin hafifi
  if (kalip[t]) return kalip[t];
  const T = TURLER[t], N = 14, M = 10, bas = burun(T), p = [], uv = [], renk = [], idx = [], [gx, gy] = goz(adlar.indexOf(t)), [bx, by] = goz(adlar.length);
  const G = SUTUN * EN, H = SATIR * BOY;
  for (let i = 0; i <= N; i++) {
    const s = bas * i / N, ust = egri(T.profil.ust, s), alt = egri(T.profil.alt, s), orta = (ust + alt) / 2, h = Math.max(0.002, (ust - alt) / 2);
    const w = h * T.en * (T.kafadan ? 1 : s > bas - 0.14 ? 0.55 + 0.45 * Math.sqrt(Math.max(0, (bas - s) / 0.14)) : s < 0.2 ? 0.45 + s * 2.75 : 1);
    for (let j = 0; j <= M; j++) {
      const a = (j / M) * Math.PI * 2, y = orta + h * Math.cos(a) * 0.985;
      p.push(s - 0.42, y, w * Math.sin(a)); renk.push(1, 1, 1);
      uv.push((gx + 2 + s * (EN - 4)) / G, 1 - (gy + (0.3 - y) / 0.6 * BOY) / H);
      if (i < N && j < M) { const k = i * (M + 1) + j; idx.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); }
    }
  }
  const y = new THREE.Color(T.yuzgec);
  for (const n of yuzgecler(T)) {
    const g = new THREE.ShapeGeometry(new THREE.Shape(n.map(([s, h]) => new THREE.Vector2(s - 0.42, h)))).rotateX(n.don ?? 0), a = g.attributes.position, ilk = p.length / 3;
    for (let i = 0; i < a.count; i++) { p.push(a.getX(i), a.getY(i), a.getZ(i)); uv.push((bx + EN / 2) / G, 1 - (by + BOY / 2) / H); renk.push(y.r, y.g, y.b); }
    for (const i of g.index.array) idx.push(ilk + i); g.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(renk, 3));
  g.setIndex(idx); g.computeVertexNormals(); return (kalip[t] = g);
}

let malzeme;
export function yiginKur(kok) {
  malzeme ??= new THREE.MeshStandardMaterial({ map: atlas(), vertexColors: true, side: THREE.DoubleSide, roughness: 0.42, metalness: 0.15 });
  const m = new THREE.Mesh(new THREE.BufferGeometry(), malzeme); m.visible = false; m.frustumCulled = false; kok.add(m);
  // liste: [[tür, matris]…]
  m.userData.doldur = (liste) => {
    m.geometry.dispose(); m.visible = liste.length > 0; if (!liste.length) { m.geometry = new THREE.BufferGeometry(); return; }
    const l = liste.map(([t, matris]) => { iste(t); return sekil(t).clone().applyMatrix4(matris); });
    m.geometry = l.length > 1 ? mergeGeometries(l) : l[0];
  };
  return m;
}
