// Çarşı: bakkal dükkânı (kemerli kapı, kiremit çatı, manav kasaları) ile yemci ve mağazanın çatısı, kemeri, çiçeği.
// Hepsi limanın tek parça ağına eklenir: ayrı çizim çağrısı açmaz.
import * as THREE from 'three';

export const MARKET = { x: -9.2, on: 24.1, ar: 27.1, en: 3.7 };
const PI = Math.PI;
const rast = (i) => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
// alaturka kiremit: iki yana inen çatı, yarım boru sıraları, mahya
function kiremit(u, x, y, z, en, der, yuk) {
  const e = en / 2, d = der / 2, a = Math.atan2(yuk, d), L = Math.hypot(yuk, d) + 0.08, n = Math.round(en / 0.3);
  const g = new THREE.Shape([[-d, 0], [d, 0], [0, yuk]].map(([p, q]) => new THREE.Vector2(p, q)));
  u.koy(new THREE.ExtrudeGeometry(g, { depth: en - 0.24, bevelEnabled: false }).translate(0, 0, -(en - 0.24) / 2), '#efe8d8', x, y, z, 0, PI / 2, 0);
  for (const k of [-1, 1]) {
    u.kutu(en, 0.05, L, '#a4502f', x, y + yuk / 2 + 0.02, z + k * d / 2, 0, k * a);
    for (let i = 0; i < n; i++) u.koy(new THREE.CylinderGeometry(0.085, 0.095, L + 0.05, 5, 1, true, 0, PI).rotateY(PI / 2).rotateX(PI / 2), ['#bd6640', '#b35a37', '#c57148'][Math.floor(rast(i + k * 9 + en) * 3)], x - e + (i + 0.5) * (en / n), y + yuk / 2 + 0.05, z + k * d / 2, k * a, 0, 0);
  }
  u.koy(new THREE.CylinderGeometry(0.12, 0.12, en + 0.06, 7, 1, false).rotateZ(PI / 2), '#b35a37', x, y + yuk + 0.04, z);
}
// kemerli duvar: ortası açık, üstü yarım daire
function kemer(u, x, y, z, en, yuk, ac, acY, kal, renk) {
  const s = new THREE.Shape(); s.moveTo(-en / 2, 0); s.lineTo(-en / 2, yuk); s.lineTo(en / 2, yuk); s.lineTo(en / 2, 0); s.lineTo(ac / 2, 0); s.lineTo(ac / 2, acY); s.absellipse(0, acY, ac / 2, Math.min(ac / 2, yuk - acY - 0.16), 0, PI, false); s.lineTo(-ac / 2, 0); s.closePath();
  u.koy(new THREE.ExtrudeGeometry(s, { depth: kal, bevelEnabled: false, curveSegments: 9 }), renk, x, y, z);
}
// kavisli tente: çizgili, ucu dalgalı
function tente(u, x, y, z, en, r, R) {
  const n = Math.round(en / 0.3), w = en / n;
  for (let i = 0; i < n; i++) {
    const X = x - en / 2 + (i + 0.5) * w, c = R[i % 2];
    u.koy(new THREE.CylinderGeometry(r, r, w, 6, 1, true, PI, PI / 2).rotateZ(PI / 2).scale(1, 0.62, 1), c, X, y - r * 0.62, z);
    u.koy(new THREE.CircleGeometry(w / 2, 7, PI, PI), c, X, y - r * 0.62, z - r);
  }
}
function saksi(u, x, z, r, b = 1) {
  u.koy(new THREE.CylinderGeometry(0.17 * b, 0.12 * b, 0.3 * b, 10), '#b5623c', x, 0.15 * b, z); u.koy(new THREE.TorusGeometry(0.17 * b, 0.022 * b, 5, 12), '#c87048', x, 0.29 * b, z, PI / 2);
  for (let i = 0; i < 5; i++) u.koy(new THREE.IcosahedronGeometry(0.12 * b, 0), i % 2 ? '#4b7a35' : '#5f9240', x + Math.cos(i * 1.3) * 0.1 * b, (0.4 + rast(i) * 0.16) * b, z + Math.sin(i * 1.3) * 0.1 * b, i);
  for (let i = 0; i < 9; i++) u.koy(new THREE.IcosahedronGeometry(0.036 * b, 0), r, x + Math.cos(i * 2.4) * 0.17 * b, (0.45 + rast(i + 5) * 0.2) * b, z + Math.sin(i * 2.4) * 0.17 * b);
}
function fener(u, x, y, z) { u.kutu(0.03, 0.03, 0.26, '#2b2a28', x, y + 0.2, z + 0.1); u.koy(new THREE.ConeGeometry(0.1, 0.09, 6), '#2b2a28', x, y + 0.13, z); u.koy(new THREE.CylinderGeometry(0.07, 0.05, 0.17, 6), '#ffdc94', x, y, z); u.koy(new THREE.CylinderGeometry(0.055, 0.03, 0.04, 6), '#2b2a28', x, y - 0.1, z); }
function kasa(u, x, y, z, w, d, renk, ne, yon = 0.42) { // öne yatık manav kasası, içi meyve dolu
  const c = Math.cos(yon), s = Math.sin(yon), P = (a, h, b) => [x + a, y + h * c + b * s, z + b * c - h * s];
  const t = (W, H, D, a, h, b) => u.kutu(W, H, D, renk, ...P(a, h, b), 0, -yon);
  t(w, 0.03, d, 0, 0, 0); for (const k of [-1, 1]) { t(w, 0.13, 0.025, 0, 0.06, k * d / 2); t(0.025, 0.13, d, k * w / 2, 0.06, 0); }
  const [r, R, uz] = ne, nx = Math.max(2, Math.floor((w - 0.04) / (r * 2))), nz = Math.max(2, Math.floor((d - 0.04) / (r * 1.9)));
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const g = new THREE.IcosahedronGeometry(r * 1.04, r > 0.055 ? 1 : 0); if (uz) g.scale(uz, 0.8, 0.8); u.koy(g, R[(i * 3 + j) % R.length], ...P(-w / 2 + (i + 0.5) * (w / nx), 0.1 + rast(i * 7 + j) * 0.02, -d / 2 + (j + 0.5) * (d / nz)), 0, rast(i + j * 5) * 3, 0); }
}
export function carsiKur(u) {
  const { x: X, on, ar, en } = MARKET, badana = '#f3efe4', orta = (on + ar) / 2, der = ar - on;
  // ---- bakkal: açık kemerli ön yüz, içeride raflar
  kemer(u, X, 0, on, en, 2.75, 2.5, 1.75, 0.22, badana);
  for (const k of [-1, 1]) u.kutu(0.18, 2.75, der - 0.2, badana, X + k * (en / 2 - 0.09), 1.375, orta + 0.1);
  u.kutu(en, 2.75, 0.18, '#e4d9c0', X, 1.375, ar); u.kutu(en - 0.3, 0.04, der, '#b98f63', X, 0.02, orta); u.kutu(en, 0.1, der, '#d9cdb2', X, 2.72, orta);
  for (const k of [-1, 1]) u.kutu(0.6, 0.55, 0.04, '#2f7d6b', X + k * 1.54, 0.28, on - 0.015); // boyalı etek
  { const s = new THREE.Shape(); s.absellipse(0, 0, 1.37, 0.96, 0, PI, false); s.absellipse(0, 0, 1.25, 0.84, PI, 0, true); u.koy(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false, curveSegments: 9 }), '#c9a36a', X, 1.75, on - 0.05); } // taş kemer çizgisi
  kiremit(u, X, 2.75, orta, en + 0.5, der + 0.6, 0.85);
  // arka raflar: şişe, kavanoz, konserve, kutu
  const RENK = ['#d2503a', '#e8c33a', '#3f8f5a', '#2f7fc0', '#e8e0cc', '#8a4a9a', '#e0823a'];
  for (let k = 0; k < 4; k++) {
    u.kutu(en - 0.4, 0.035, 0.32, '#8a5a33', X, 0.62 + k * 0.5, ar - 0.27);
    for (let i = 0; i < 17; i++) { const px = X - 1.5 + i * 0.188, r = RENK[Math.floor(rast(i + k * 31) * 7)], y = 0.638 + k * 0.5, pz = ar - 0.3, t = (Math.floor(i / 3) + k) % 4;
      if (t === 0) { u.koy(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 7), r, px, y + 0.1, pz); u.koy(new THREE.CylinderGeometry(0.016, 0.034, 0.1, 6), r, px, y + 0.25, pz); }
      else if (t === 1) u.koy(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 8), r, px, y + 0.075, pz);
      else if (t === 2) u.kutu(0.13, 0.24, 0.09, r, px, y + 0.12, pz, rast(i) * 0.3 - 0.15);
      else { u.koy(new THREE.CylinderGeometry(0.058, 0.058, 0.14, 8), r, px, y + 0.07, pz); u.koy(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 8), '#f4f1e8', px, y + 0.155, pz); } }
  }
  // içecek dolabı: ışıklı, rengârenk
  u.kutu(0.75, 1.9, 0.6, '#c8322c', X + 1.32, 0.95, ar - 0.85, -0.35); u.kutu(0.62, 1.5, 0.02, '#dff1f6', X + 1.21, 0.95, ar - 1.14, -0.35);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 5; i++) u.koy(new THREE.CylinderGeometry(0.035, 0.035, 0.19, 6), RENK[(i + k * 2) % 7], X + 0.98 + i * 0.112, 0.42 + k * 0.36, ar - 1.09 - i * 0.041);
  // tezgâh: yuvarlak uçlu ahşap, üstünde terazi ile kavanozlar
  { const T = new THREE.CapsuleGeometry(0.24, 1.15, 3, 10).rotateZ(PI / 2).scale(1, 0.16, 1); u.koy(T, '#7b4a27', X - 0.55, 0.96, on + 0.95); u.kutu(1.25, 0.92, 0.36, '#a8703f', X - 0.55, 0.46, on + 0.95); for (let i = 0; i < 6; i++) u.kutu(0.03, 0.86, 0.38, '#8a5a33', X - 1.1 + i * 0.22, 0.46, on + 0.95); }
  for (let i = 0; i < 3; i++) { u.koy(new THREE.CylinderGeometry(0.085, 0.085, 0.2, 10), ['#e0823a', '#e66a86', '#5fae8b'][i], X - 0.98 + i * 0.21, 1.1, on + 0.92); u.koy(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 10), '#c8322c', X - 0.98 + i * 0.21, 1.22, on + 0.92); }
  // önde manav: öne yatık kasalar iki yanda, orta açık
  const portakal = [0.055, ['#ee8a24', '#f09a35', '#e67f1c']], limon = [0.048, ['#f0d23c', '#e8c92f'], 1.25], domates = [0.05, ['#d23a2a', '#c93325', '#dd4a36']], elma = [0.05, ['#7fb53f', '#c8432f', '#93c04c']], uzum = [0.03, ['#6b3a72', '#5b2f5e', '#7c4a84']], biber = [0.045, ['#3f8f3a', '#58a345'], 1.7];
  [[-1.42, 0.68, 0.42, portakal], [-1.42, 0.36, 0.05, domates], [1.42, 0.68, 0.42, elma], [1.42, 0.36, 0.05, limon], [-2.12, 0.36, 0.05, biber], [2.12, 0.36, 0.05, uzum]].forEach(([a, h, b, ne]) => { kasa(u, X + a, h, on - 0.62 + b, 0.62, 0.42, '#c79a5b', ne); if (h < 0.5) u.kutu(0.6, 0.26, 0.36, '#8a5a33', X + a, 0.13, on - 0.57 + b); else u.kutu(0.6, 0.6, 0.1, '#8a5a33', X + a, 0.3, on - 0.1); });
  for (const [a, b, r] of [[-2.3, -0.25, 0.2], [-2.08, 0.1, 0.17], [-2.45, 0.12, 0.18]]) { u.koy(new THREE.SphereGeometry(r, 12, 8).scale(1.2, 1, 1), '#3c7a34', X + a, r, on + b); for (let i = 0; i < 5; i++) u.koy(new THREE.TorusGeometry(r * 1.005, 0.008, 3, 14).scale(1.2, 1, 1), '#255a26', X + a, r, on + b, i * PI / 5); }
  // asılı soğan ile biber dizisi, süpürgeler
  for (const [a, r] of [[-1.12, '#c0893f'], [1.12, '#c8322c']]) for (let i = 0; i < 9; i++) u.koy(new THREE.IcosahedronGeometry(0.04, 0).scale(1, r === '#c8322c' ? 1.6 : 1, 1), r, X + a + (i % 2 ? 0.035 : -0.035), 1.98 - i * 0.06, on - 0.09);
  tente(u, X, 2.74, on + 0.02, en - 0.2, 0.8, ['#2f7d6b', '#f4f1e6']);
  for (const k of [-1, 1]) u.boru([X + k * (en / 2 - 0.16), 2.27, on - 0.76], [X + k * (en / 2 - 0.16), 2.6, on], 5, 0.014, '#6d7478');
  fener(u, X - en / 2 - 0.02, 2.35, on - 0.12); fener(u, X + en / 2 + 0.02, 2.35, on - 0.12);
  // ---- yemci ile mağaza: düz dam yerine kiremit, kemerli çerçeve, çiçek
  for (const [x, w, r] of [[13, 5, '#2d5b3a'], [20.5, 7, '#1d3f66']]) {
    kiremit(u, x, 3.11, 25.45, w + 0.6, 4.7, 1.05);
    for (const k of [-1, 1]) {
      u.koy(new THREE.CylinderGeometry(0.13, 0.15, 2.75, 10), '#e9dfc8', x + k * (w / 2 - 0.12), 1.38, 23.3); u.koy(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 10), '#d3c4a2', x + k * (w / 2 - 0.12), 0.06, 23.3); u.koy(new THREE.CylinderGeometry(0.21, 0.14, 0.16, 10), '#d3c4a2', x + k * (w / 2 - 0.12), 2.72, 23.3); // sütun
      fener(u, x + k * (w / 2 - 0.12), 2.35, 23.02); saksi(u, x + k * (w / 2 + 0.28), 23.15, k > 0 ? '#d83a3a' : '#e66a86', 1.15);
    }
  }
}
