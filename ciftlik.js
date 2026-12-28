// Balık çiftliği: yüzer halkalar, korkuluk, ağ, kuş ağı, yem dubası, şamandıra ve bağlama halatları. Yerleri dunya.js KAFES listesinden gelir.
import { grafik } from './grafik.js';
import * as THREE from 'three';
import { usta } from './filo.js';
import { dokula, tekneInsan } from './tekneler.js';
import { dalgaY } from './deniz.js';
import { yerele } from './yon.js';

const R = 7, SARI = '#d9a51f', BORU = '#1b2126', YAN = 0.55;
export const DUBA = { x: 8, z: -166, h: 0.5, en: 4, boy: 6.5, r: 8.6 }; // yem dubası; r: teknelerin uzak duracağı yarıçap
// kuş ağının yüksekliği: korkulukta 1.12, ortadaki direkte 2.35
const AGY = [[0, 2.35], [0.75, 2.35], [R * 0.36, 1.66], [R * 0.62, 1.28], [R - 0.42, 1.12], [R + 0.45, 1.12]];
const agY = (d) => { for (let i = 1; i < AGY.length; i++) if (d <= AGY[i][0]) { const [a, y] = AGY[i - 1], [b, z] = AGY[i]; return y + (z - y) * (d - a) / (b - a); } return 0; };
const KOR = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];

function kafesYap() {
  const u = usta(true);
  for (const [r, y, k] of [[R - 0.42, 0.1, 0.17], [R + 0.2, 0.1, 0.17], [R - 0.42, 1.12, 0.055]]) u.koy(new THREE.TorusGeometry(r, k, 7, 44), BORU, 0, y, 0, Math.PI / 2);
  u.koy(new THREE.RingGeometry(R - 0.36, R + 0.14, 44, 1), '#59636a', 0, 0.29, 0, -Math.PI / 2); // yürüme ızgarası
  for (let i = 0; i < 22; i++) { // ayaklar: iki boruyu tutar, üstte korkuluğu taşır
    const a = i / 22 * 6.2832, [x, z] = KOR(a, R - 0.11), [ix, iz] = KOR(a, R - 0.42);
    u.kutu(0.98, 0.1, 0.17, i % 2 ? BORU : '#262d33', x, 0.24, z, -a); u.boru([ix, 0.2, iz], [ix, 1.12, iz], 6, 0.05, BORU);
    if (i % 2) { const [dx, dz] = KOR(a, R + 0.12); u.boru([dx, 0.25, dz], [ix, 0.8, iz], 5, 0.03, BORU); }
  }
  // kuş ağını taşıyan orta direk: küçük yüzer halka üstünde
  u.koy(new THREE.TorusGeometry(1.15, 0.1, 6, 22), BORU, 0, 0.08, 0, Math.PI / 2); u.koy(new THREE.TorusGeometry(0.75, 0.04, 6, 20), BORU, 0, 2.35, 0, Math.PI / 2);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.2832, [x, z] = KOR(a, 1.15), [X, Z] = KOR(a, 0.75); u.boru([x, 0.1, z], [X, 2.35, Z], 5, 0.035, '#39434a'); }
  u.koy(new THREE.CylinderGeometry(0.34, 0.4, 0.16, 12), '#e4e2da', 0, 0.62, 0); // pelet saçan döner başlık
  u.boru([0, 0.1, 0], [0, 0.62, 0], 6, 0.05, '#39434a');
  for (const [a, r] of [[0.7, '#e6e2d6'], [2.9, '#d8512a'], [4.8, '#e6e2d6']]) { const [x, z] = KOR(a, R + 0.42); u.koy(new THREE.SphereGeometry(0.2, 10, 8), r, x, 0.12, z); } // usturmaça şamandıraları
  return u.bitir();
}
// ağ: ince ip dokusu, uzakta kendiliğinden tüle döner
function agDoku() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d');
  k.strokeStyle = 'rgba(255,255,255,.95)'; k.lineWidth = 5; k.beginPath(); for (const p of [0, 32, 64]) { k.moveTo(p, 0); k.lineTo(p, 64); k.moveTo(0, p); k.lineTo(64, p); } k.stroke();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
function agYap() {
  const p = [], uv = [], ix = [], N = 44;
  // [yarıçap, yükseklik, doku boyu]: su altından korkuluğa, oradan ortadaki direğe
  const S = [[R - 0.75, -5, -5], [R - 0.45, 0, 0], [R - 0.42, 1.12, 1.1], [R * 0.62, 1.28, 3.8], [R * 0.36, 1.66, 5.7], [0.75, 2.35, 7.7]];
  S.forEach(([r, y, v], j) => { for (let i = 0; i <= N; i++) { const [x, z] = KOR(i / N * 6.2832, r); p.push(x, y, z); uv.push(i / N * 88, v * 2); if (j && i) { const a = j * (N + 1) + i, b = a - N - 1; ix.push(b - 1, b, a, b - 1, a, a - 1); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function dubaYap() {
  const u = usta(true), T = (k, f) => { const e = u.dk; u.dk = k; f(); u.dk = e; }, { en, boy } = DUBA, G = 1.1;
  T(2, () => { u.kutu(en * 2, 1.7, boy * 2, '#56636b', 0, 0.2, 0); u.kutu(en * 2 + 0.1, 0.16, boy * 2 + 0.1, SARI, 0, G - 0.08, 0); });
  T(4, () => u.kutu(en * 2 - 0.2, 0.06, boy * 2 - 0.2, '#7d857f', 0, G + 0.02, 0));
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) u.koy(new THREE.TorusGeometry(0.32, 0.12, 7, 16), '#17181a', s * (en + 0.1), 0.72, -5 + i * 2.5, 0, Math.PI / 2);
  // yem siloları
  for (const [x, z] of [[-2.1, -4.3], [0.6, -4.3], [-2.1, -1.4], [0.6, -1.4]]) {
    T(2, () => { u.koy(new THREE.CylinderGeometry(1.15, 1.15, 3.3, 20), '#dfe3e2', x, G + 2.75, z); u.koy(new THREE.CylinderGeometry(1.15, 0.3, 0.9, 20), '#c8cdcc', x, G + 0.7, z); u.koy(new THREE.ConeGeometry(1.18, 0.5, 20), '#c3c9c9', x, G + 4.65, z); });
    for (const a of [0.78, 2.36, 3.93, 5.5]) { const [dx, dz] = KOR(a, 1.08); u.boru([x + dx, G, z + dz], [x + dx, G + 1.5, z + dz], 5, 0.06, '#8d9698'); }
    u.koy(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 12), SARI, x, G + 4.95, z);
  }
  u.kutu(3.6, 0.06, 0.6, '#6d7678', -0.75, G + 4.5, -2.85); for (const x of [-2.5, -0.75, 1]) for (const z of [-3.12, -2.58]) u.boru([x, G + 4.5, z], [x, G + 5.4, z], 5, 0.025, SARI); // silo üstü geçit
  for (const z of [-3.12, -2.58]) for (const y of [4.98, 5.4]) u.boru([-2.5, G + y, z], [1, G + y, z], 5, 0.022, SARI);
  for (const z of [-3.05, -2.65]) u.boru([1.95, G, z], [1.95, G + 5.4, z], 5, 0.03, SARI); for (let i = 1; i < 15; i++) u.boru([1.95, G + i * 0.34, -3.05], [1.95, G + i * 0.34, -2.65], 4, 0.018, SARI);
  // kumanda kabini
  T(2, () => { u.kutu(4.6, 2.5, 3.6, '#e9e7de', -1, G + 1.25, 3.4); u.kutu(5.1, 0.14, 4.1, '#2f6f8f', -1, G + 2.58, 3.4); });
  const cam = (x, z, w, yon) => { const o = yon === 'x'; u.kutu(o ? 0.06 : w + 0.12, 1.02, o ? w + 0.12 : 0.06, '#c9ccc6', x, G + 1.6, z); T(5, () => u.kutu(o ? 0.09 : w, 0.9, o ? w : 0.09, '#16242c', x, G + 1.6, z)); };
  cam(1.32, 2.7, 1.1, 'x'); cam(-3.32, 3.4, 2, 'x'); cam(-2, 5.22, 1.3, 'z'); cam(0.1, 5.22, 1.3, 'z');
  u.kutu(0.07, 2, 0.9, '#36586b', 1.33, G + 1.02, 4.4); u.kutu(0.05, 0.05, 0.16, '#d5d7d4', 1.39, G + 1, 4.1);
  u.boru([-2.8, G + 2.6, 2.2], [-2.8, G + 5.6, 2.2], 6, 0.045, '#d5d7d4'); u.kutu(0.9, 0.1, 0.1, '#eceae2', -2.8, G + 5.1, 2.2); u.koy(new THREE.SphereGeometry(0.1, 8, 6), '#ffd34a', -2.8, G + 5.68, 2.2);
  for (const [w, x, z] of [[1.2, -1.8, 3], [1.2, -0.3, 3]]) u.kutu(w, 0.05, 1.7, '#12202e', x, G + 2.86, z, 0, 0.3); // güneş paneli
  // vinç
  u.boru([3, G, 0.6], [3, G + 2.6, 0.6], 10, 0.2, SARI); u.boru([3, G + 2.5, 0.6], [5, G + 4.1, 1.4], 8, 0.14, SARI); u.boru([5, G + 4.1, 1.4], [6.5, G + 3.4, 2], 7, 0.1, SARI); u.boru([6.5, G + 3.4, 2], [6.5, G + 1.7, 2], 4, 0.015, '#22282c'); u.koy(new THREE.TorusGeometry(0.1, 0.03, 5, 10), '#c5c9c9', 6.5, G + 1.6, 2);
  // korkuluk, yem çuvalları, kasalar
  const K = [[-en + 0.1, -boy + 0.1], [en - 0.1, -boy + 0.1], [en - 0.1, -0.6]], K2 = [[en - 0.1, 3.4], [en - 0.1, boy - 0.1], [-en + 0.1, boy - 0.1], [-en + 0.1, -boy + 0.1]];
  for (const l of [K, K2]) for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.8); for (let j = 0; j <= n; j++) { const x = a[0] + (b[0] - a[0]) * j / n, z = a[1] + (b[1] - a[1]) * j / n; u.boru([x, G, z], [x, G + 1.05, z], 5, 0.025, '#dfe2df'); } for (const y of [0.55, 1.05]) u.boru([a[0], G + y, a[1]], [b[0], G + y, b[1]], 5, 0.024, '#dfe2df'); }
  for (let i = 0; i < 9; i++) u.koy(new THREE.CapsuleGeometry(0.17, 0.42, 4, 8), i % 4 ? '#e2ddcf' : '#cfd9dd', 2.9 + (i % 3 - 1) * 0.36, G + 0.2 + Math.floor(i / 3) * 0.27, -4.6 + (i % 2) * 0.05, Math.PI / 2);
  u.kutu(1.3, 0.12, 1.1, '#9a7a4d', 2.9, G + 0.06, -4.6); for (let i = 0; i < 3; i++) u.kutu(0.62, 0.32, 0.44, '#2f6fa0', 2.9, G + 0.2 + i * 0.33, 5.2, 0.1 * i);
  u.kisi(2.5, G + 0.05, 2.2, 2.2, 4, 'dur'); u.kisi(1.9, G + 0.05, -5.7, 0.4, 2, 'dur');
  return { g: u.bitir(), kisiler: u.kisiler };
}
function samandiraYap(isikli) {
  const u = usta(true);
  if (!isikli) { u.koy(new THREE.SphereGeometry(0.42, 14, 10), '#d8691f', 0, 0.12, 0); u.koy(new THREE.CylinderGeometry(0.1, 0.12, 0.16, 8), '#2a3034', 0, 0.58, 0); return u.bitir(); }
  u.koy(new THREE.CylinderGeometry(0.62, 0.5, 0.75, 16), SARI, 0, 0.16, 0); u.koy(new THREE.TorusGeometry(0.62, 0.07, 6, 18), BORU, 0, 0.2, 0, Math.PI / 2);
  for (let i = 0; i < 4; i++) { const [x, z] = KOR(i * 1.5708 + 0.78, 0.36); u.boru([x, 0.5, z], [x * 0.35, 2, z * 0.35], 5, 0.035, SARI); }
  for (const s of [-1, 1]) u.kutu(0.62, 0.09, 0.06, SARI, 0, 2.42, 0, 0, 0), u.koy(new THREE.BoxGeometry(0.72, 0.09, 0.06), SARI, 0, 2.42, 0, 0, 0, s * 0.785); // özel işaret: sarı çarpı
  u.koy(new THREE.SphereGeometry(0.09, 8, 6), '#ffe27a', 0, 2.06, 0); return u.bitir();
}

export function ciftlikKur(kafesler, isikNoktalari) {
  const kok = new THREE.Group(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), B = new THREE.Vector3(1, 1, 1);
  const mat = dokula(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })), doku = agDoku();
  const agMat = new THREE.MeshLambertMaterial({ map: doku, color: 0x3a4a4c, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.85 });
  const cok = (g, m, n) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; kok.add(o); return o; };
  const N = kafesler.length, halka = cok(kafesYap(), mat, N), ag = cok(agYap(), agMat, N); ag.renderOrder = 3;
  // şamandıralar: her kafesin üç yanında bağlama topu, çiftliğin köşelerinde ışıklı sarı işaret
  const top = [], halat = [], [mx, mz] = [0, 1].map((k) => kafesler.reduce((t, c) => t + c[k], 0) / N);
  for (const [x, z] of kafesler) { const a0 = Math.atan2(z - mz, x - mx); for (const d of [0, 2.2, -2.2]) { const [dx, dz] = KOR(a0 + d, 14.5); if ([...kafesler, [DUBA.x, DUBA.z]].some(([a, b]) => Math.hypot(a - x - dx, b - z - dz) < 9.5)) continue; const [ex, ez] = KOR(a0 + d, R + 0.3); top.push([x + dx, z + dz]); halat.push([x + ex, z + ez, x + dx, z + dz]); } }
  const xs = kafesler.map((k) => k[0]), zs = kafesler.map((k) => k[1]), P = 24, isaret = [[Math.min(...xs) - P, Math.max(...zs) + P], [Math.max(...xs) + P, Math.max(...zs) + P], [Math.max(...xs) + P, Math.min(...zs) - P], [Math.min(...xs) - P, Math.min(...zs) - P]];
  const topM = cok(samandiraYap(false), mat, top.length), isM = cok(samandiraYap(true), mat, isaret.length);
  const { g, kisiler } = dubaYap(), duba = new THREE.Mesh(g, mat), dg = new THREE.Group(); dg.add(duba); dg.position.set(DUBA.x, 0, DUBA.z); dg.rotation.y = DUBA.h; kok.add(dg);
  let gitti = false; const isik = isikNoktalari([...isaret.map(([x, z]) => [x, 2.2, z, 0xffcf45]), [DUBA.x, 6.9, DUBA.z, 0xfff0c8]], 13); kok.add(isik);
  // yüzen yem hortumları ve halatlar suyun üstünde görünen kısmıyla
  { const u = usta(true); for (const [x, z] of kafesler) { const L = Math.hypot(x - DUBA.x, z - DUBA.z), ux = (x - DUBA.x) / L, uz = (z - DUBA.z) / L, s = DUBA.r - 1.5, e = L - R - 0.2, n = 16, yol = []; for (let i = 0; i <= n; i++) { const t = s + (e - s) * i / n, k = Math.sin(i / n * Math.PI) * 1.6 * Math.sin(i / n * 5 + x); yol.push([DUBA.x + ux * t - uz * k, 0.05, DUBA.z + uz * t + ux * k]); } for (let i = 1; i <= n; i++) u.boru(yol[i - 1], yol[i], 6, 0.09, '#20262a'); }
    for (const [a, b, c, d] of halat) u.boru([a, 0.12, b], [c, 0, d], 5, 0.035, '#5c7d74'); kok.add(new THREE.Mesh(u.bitir(), mat)); }
  let bak = 0;
  const dal = (o, i, x, z, yer, t, eg, pay = 1) => { const [bx, bz] = yerele(yer, x, z), y = dalgaY(bx, bz, t) * pay, dx = (dalgaY(...yerele(yer, x + 2, z), t) * pay - y) / 2, dz = (dalgaY(...yerele(yer, x, z + 2), t) * pay - y) / 2; Q.setFromEuler(E.set(dz * eg, 0, -dx * eg)); M.compose(V.set(x, y, z), Q, B); o.setMatrixAt(i, M); };
  const kur = (yer, t) => { kafesler.forEach(([x, z], i) => { dal(halka, i, x, z, yer, t, 0.4, 0.8); ag.setMatrixAt(i, M); }); top.forEach(([x, z], i) => dal(topM, i, x, z, yer, t, 1.4)); isaret.forEach(([x, z], i) => dal(isM, i, x, z, yer, t, 2)); for (const o of [halka, ag, topM, isM]) o.instanceMatrix.needsUpdate = true; };
  kur({ x: 0, z: 0, h: 0 }, 0);
  return {
    kok, engel: [[DUBA.x, DUBA.z, DUBA.r]],
    guncelle(t, yer, gece) {
      const m = Math.hypot(yer.x - mx, yer.z - mz); kok.visible = m < 620; if (!kok.visible) return;
      isik.visible = gece; if (gece) isik.material.opacity = t % 5 < 0.6 ? 1 : 0.18;
      if (m < 150 && !dg.userData.istendi) { dg.userData.istendi = true; tekneInsan(kisiler, () => !gitti).then((a) => { if (a && !gitti) dg.add(a); }).catch(() => {}); }
      if (m > 260 || (m > 90 && (bak = (bak + 1) % 4)) || (m > 35 && grafik.kat <= 6 && (bak = (bak + 1) % 2))) return; kur(yer, t); // uzakta dört karede bir, çok uzakta durur
    },
    // takım çiftlikte bir şeye değdi mi: ağ, kuş ağı, halat, duba ya da boş metin
    deg(X, Z, y) {
      for (const [x, z] of kafesler) { const d = Math.hypot(X - x, Z - z); if (d > R + 0.45) continue; if (y >= 0.3 && y < agY(d) + 0.12) return 'ust'; if (y < 0.3 && y > -5.2) return 'ag'; }
      { const c = Math.cos(DUBA.h), s = Math.sin(DUBA.h), a = X - DUBA.x, b = Z - DUBA.z; if (y > -1 && Math.abs(a * c - b * s) < DUBA.en + 0.1 && Math.abs(a * s + b * c) < DUBA.boy + 0.1) return 'duba'; }
      if (y < 0.2 && y > -1.6) for (const [a, b, c, d] of halat) { const L = Math.hypot(c - a, d - b), u = Math.max(0, Math.min(1, ((X - a) * (c - a) + (Z - b) * (d - b)) / (L * L))); if (Math.hypot(X - a - (c - a) * u, Z - b - (d - b) * u) < 0.35) return 'halat'; }
      return '';
    },
    // kuş ağının o noktadaki yüksekliği ve eğimi; ağın dışındaysa null
    ustu(X, Z) { for (const [x, z] of kafesler) { const d = Math.hypot(X - x, Z - z); if (d < R + 0.45) { const k = (agY(d + 0.2) - agY(Math.max(0, d - 0.2))) / 0.4 / (d || 1); return [agY(d), k * (X - x), k * (Z - z)]; } } return null; },
    birak() { gitti = true; doku.dispose(); mat.dispose(); agMat.dispose(); kok.traverse((o) => o.geometry?.dispose()); },
  };
}
