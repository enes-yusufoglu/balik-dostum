// Alt kat: ambar ağzından inen merdiven; başta mescit, ortada oyun salonu ve tuvalet, kıçta iki yataklı kamara.
// Tek ağ, tek çizim; ışığı köşe renklerine işlenir, sahneye lamba eklemez. Ölçüler tekne.js ALT ve INIS ile aynıdır.
import * as THREE from 'three';
import { ALT, INIS, SALON, BAS, KIC, kesitS } from './tekne.js';
import { MESCIT, mescitKur } from './mescit.js';

const F = ALT.y, T = ALT.tavan, ZO = -0.72, ZB = 1.0, ZT = 2.62, ZS = SALON.arka, ZK = 7.0, TX = 0.5; // ön perde, tuvalet önü, tuvalet arkası, salon arkası, kamara arkası, tuvalet yanı
const yan = (z, y) => Math.min(1.86, kesitS((z - BAS) / (KIC - BAS), y) - 0.12); // duvar gövde eğrisini izler
// lamba: yer, güç, hangi odalar görür
const LAMBA = [[0.2, 0.02, 0.1, 1, 'hmk'], [1.2, 0.02, 1.8, 0.9, 't'], [0, 0.02, 2.0, 0.85, 'kh'], [SALON.bilardo[0], T - 0.1, SALON.bilardo[1] - 0.4, 0.62, 'kh'], [SALON.bilardo[0], T - 0.1, SALON.bilardo[1] + 0.4, 0.62, 'kh'], [SALON.dart[0], 0, 4.3, 0.75, 'kh'], [1.45, 0.9, -1.6, 0.9, 'm'], [0, -0.05, 6, 1, 'y'], [0, F + 0.86, 6.76, 0.35, 'y'], [0, -0.05, 6.1, 1.05, 's'], [MESCIT.X(0), -0.05, MESCIT.Z(6.1), 1.05, 'S']];

const PAY = [0.6, 0.6, 1.6]; // ağzın çevresinde bırakılan pay: iskeleye, başa, kıça
export function altKat(tekne) {
  const P = [], N = [], C = [], I = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), v = new THREE.Vector3(), n = new THREE.Vector3(), r0 = new THREE.Color(), bir = new THREE.Vector3(1, 1, 1);
  let oda = 'h';
  const rnd = ((t) => () => ((t = (t * 16807) % 2147483647) / 2147483647))(9173);
  const isik = (x, y, z, nx, ny, nz) => {
    let g = 0.3 + 0.07 * ny;
    for (const [a, b, c, k, od] of LAMBA) { if (!od.includes(oda)) continue; const dx = a - x, dy = b - y, dz = c - z, d = Math.hypot(dx, dy, dz) || 0.01; g += k * Math.max(0, (dx * nx + dy * ny + dz * nz) / d * 0.75 + 0.25) / (1 + d * d * 0.55); }
    return g * (0.72 + 0.28 * Math.min(1, (y - F) / 0.35 + (ny > 0.5 ? 0.75 : 0))); // yere yakın köşeler koyulaşır
  };
  const nokta = (x, y, z, nx, ny, nz, c, parlak) => { const g = parlak ?? isik(x, y, z, nx, ny, nz); P.push(x, y, z); N.push(nx, ny, nz); C.push(c.r * g * (parlak ? 1 : 1.06), c.g * g * (parlak ? 1 : 0.97), c.b * g * (parlak ? 1 : 0.84)); };
  const koy = (geo, renk, x, y, z, rx = 0, ry = 0, rz = 0, parlak) => {
    const p = geo.attributes.position, m = geo.attributes.normal, b = P.length / 3; r0.set(renk); M.compose(v.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), bir);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); n.fromBufferAttribute(m, i).transformDirection(M); nokta(v.x, v.y, v.z, n.x, n.y, n.z, r0, parlak); }
    for (const i of geo.index.array) I.push(b + i); geo.dispose();
  };
  const bol = (u) => Math.max(1, Math.min(8, Math.round(u / 0.35)));
  const kut = (w, h, d, renk, x, y, z, ry = 0, rx = 0, rz = 0) => koy(new THREE.BoxGeometry(w, h, d, bol(w), bol(h), bol(d)), renk, x, y, z, rx, ry, rz);
  const sil = (a, b, h, renk, x, y, z, k = 14, rx = 0, rz = 0, parlak) => koy(new THREE.CylinderGeometry(a, b, h, k, 1), renk, x, y, z, rx, 0, rz, parlak);
  const top = (r, renk, x, y, z, ex = 1, ey = 1, ez = 1, parlak) => koy(new THREE.SphereGeometry(r, 16, 10).scale(ex, ey, ez), renk, x, y, z, 0, 0, 0, parlak);
  const hal = (r, k, renk, x, y, z, rx = 0, ry = 0, m = 20) => koy(new THREE.TorusGeometry(r, k, 6, m), renk, x, y, z, rx, ry);
  // dört köşe, içe bakan yüz; na × nb parça
  const yuz = (f, renk, na, nb, ic) => {
    const b = P.length / 3; r0.set(renk);
    for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) {
      const u = i / na, w = j / nb, e = 0.01, [x, y, z] = f(u, w), p = f(Math.min(1, u + e), w), p2 = f(Math.max(0, u - e), w), t = f(u, Math.min(1, w + e)), t2 = f(u, Math.max(0, w - e));
      n.set(p[0] - p2[0], p[1] - p2[1], p[2] - p2[2]).cross(v.set(t[0] - t2[0], t[1] - t2[1], t[2] - t2[2])).normalize(); if (n.x * (ic[0] - x) + n.y * (ic[1] - y) + n.z * (ic[2] - z) < 0) n.negate();
      nokta(x, y, z, n.x, n.y, n.z, r0);
    }
    for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) { const k = b + i * (nb + 1) + j; I.push(k, k + nb + 1, k + 1, k + 1, k + nb + 1, k + nb + 2); }
  };
  const CAM = ['#b9875a', '#b17f52', '#c08e61', '#aa7a4e', '#bb8a5d'], BEY = ['#ece6d6', '#e6dfcd', '#f0eadb', '#e2dbc8'], DOS = ['#a8764a', '#9e6d43', '#b07e51', '#986840'];
  // borda duvarı: dik lambriler, gövdeyle birlikte kıvrılır; altta tahta, üstte açık renk
  const koyu = (r) => '#' + new THREE.Color(r).multiplyScalar(0.5).getHexString();
  const borda = (k, z0, z1, alt, ust, ic) => { const m = Math.round((z1 - z0) / 0.13); for (let i = 0; i < m; i++) { const a = z0 + (z1 - z0) * i / m, b = z0 + (z1 - z0) * (i + 1) / m - 0.006, y1 = F + 0.86;
    yuz((u, w) => { const z = a + (b - a) * u, y = F + (y1 - F) * w; return [k * yan(z, y), y, z]; }, alt[i % alt.length], 1, 5, ic); yuz((u, w) => { const z = a + (b - a) * u, y = y1 + (T - y1) * w; return [k * yan(z, y), y, z]; }, ust[i % ust.length], 1, 5, ic); }
    yuz((u, w) => { const z = z0 + (z1 - z0) * u, y = y1C + (w - 0.5) * 0.05; return [k * (yan(z, y) - 0.018), y, z]; }, '#7a4a28', 14, 1, ic);
    for (const [ya, yb, r] of [[F, y1C, koyu(alt[0])], [y1C, T, koyu(ust[0])]]) yuz((u, w) => { const z = z0 + (z1 - z0) * u, y = ya + (yb - ya) * w; return [k * (yan(z, y) + 0.006), y, z]; }, r, m, 5, ic); }; // derzlerin arkası
  const y1C = F + 0.87;
  // perde: x ekseninde duvar; delikler [x0, x1, üst kot]
  const perde = (z, x0, x1, alt, ust, yon, delik = []) => { const w = 0.13, m = Math.round((x1 - x0) / w), ic = [0, -0.8, z + yon]; const K = [];
    const D = delik.flatMap(([d0, d1]) => [d0, d1]);
    for (let i = 0; i < m; i++) { let a = x0 + (x1 - x0) * i / m; const b = x0 + (x1 - x0) * (i + 1) / m; for (const d of D) if (d > a && d < b) { K.push([a, d, i, 1]); a = d; } K.push([a, b, i]); }
    for (let [a, b, i, kes] of K) { let y0 = F; for (const [d0, d1, dy] of delik) if (a >= d0 - 0.001 && b <= d1 + 0.001) y0 = dy;
      const tam = b; if (!kes) b -= 0.006; const y1 = Math.max(y0, y1C); const sig = (x, y) => Math.sign(x) * Math.min(Math.abs(x), yan(z, y) + 0.02);
      if (y1 > y0) yuz((u, q) => { const y = y0 + (y1 - y0) * q; return [sig(a + (b - a) * u, y), y, z]; }, alt[i % alt.length], 1, 5, ic);
      yuz((u, q) => { const y = y1 + (T - y1) * q; return [sig(a + (b - a) * u, y), y, z]; }, ust[i % ust.length], 1, 4, ic);
      if (y1 > y0) yuz((u, q) => { const y = y0 + (y1 - y0) * q; return [sig(a + (tam - a) * u, y), y, z - yon * 0.005]; }, koyu(alt[0]), 1, 2, ic); yuz((u, q) => { const y = y1 + (T - y1) * q; return [sig(a + (tam - a) * u, y), y, z - yon * 0.005]; }, koyu(ust[0]), 1, 2, ic); }
  };
  const kasa = (z, x0, x1, y) => { for (const x of [x0, x1]) kut(0.05, y - F, 0.13, '#7a4a28', x, (F + y) / 2, z); kut(x1 - x0 + 0.05, 0.05, 0.13, '#7a4a28', (x0 + x1) / 2, y, z); kut(x1 - x0, 0.025, 0.12, '#5d381d', (x0 + x1) / 2, F + 0.012, z); };
  const zeminTahta = (x0, x1, z0, z1, renk, y = F) => { const m = Math.round((x1 - x0) / 0.12); for (let i = 0; i < m; i++) { const a = x0 + (x1 - x0) * i / m, b = x0 + (x1 - x0) * (i + 1) / m - 0.005; yuz((u, w) => [a + (b - a) * u, y, z0 + (z1 - z0) * w], renk[(i * 3) % renk.length], 1, Math.ceil((z1 - z0) / 0.35), [a, 0, z0]); } yuz((u, w) => [x0 + (x1 - x0) * u, y - 0.004, z0 + (z1 - z0) * w], '#5a3820', 4, 6, [0, 0, z0]); };
  const tavan = (x0, x1, z0, z1) => { const m = Math.round((x1 - x0) / 0.16); for (let i = 0; i < m; i++) { const a = x0 + (x1 - x0) * i / m, b = x0 + (x1 - x0) * (i + 1) / m - 0.005; yuz((u, w) => [a + (b - a) * u, T, z0 + (z1 - z0) * w], BEY[i % 4], 1, Math.ceil((z1 - z0) / 0.35), [a, -1, z0]); } yuz((u, w) => [x0 + (x1 - x0) * u, T + 0.004, z0 + (z1 - z0) * w], '#a89f89', 4, 6, [0, -1, z0]); };
  const lamba = (x, z) => { sil(0.075, 0.09, 0.02, '#b98d3c', x, T - 0.012, z, 18); sil(0.062, 0.07, 0.035, '#ffe9b8', x, T - 0.038, z, 18, 0, 0, 1.15); };
  const kemer = (z) => { kut(yan(z, T - 0.05) * 2, 0.06, 0.07, '#8a5730', 0, T - 0.03, z); };

  // ---- merdiven boşluğu
  oda = 'm'; const ax = INIS.orta, en = INIS.x1 - INIS.x0, by = 0.2 - F, bz = INIS.alt - INIS.ust;
  for (const x of [INIS.x0, INIS.x1]) for (let i = 0; i < 15; i++) { const a = INIS.ust + (INIS.son - INIS.ust) * i / 15, b = a + (INIS.son - INIS.ust) / 15 - 0.005; if (x === INIS.x0 && a > ZO) continue; yuz((u, w) => [x, F + (0.2 - F) * w, a + (b - a) * u], BEY[i % 4], 1, 7, [ax, -0.7, a]); }
  for (const [x, s] of [[INIS.x0, 1], [INIS.x1, -1]]) { const a = INIS.ust, b = s > 0 ? ZO : INIS.son; yuz((u, w) => [x - s * 0.006, F + (0.2 - F) * w, a + (b - a) * u], koyu(BEY[0]), 5, 6, [ax, -0.7, a]); }
  yuz((u, w) => [INIS.x0 + en * u, F + (0.2 - F) * w, INIS.ust], '#e2dbc8', 4, 7, [ax, 0, 0]); yuz((u, w) => [INIS.x0 + en * u, T + (0.2 - T) * w, INIS.son], '#8a5730', 3, 1, [ax, 0.1, -2]);
  const BS = 9; for (let i = 1; i < BS; i++) { const t = i / BS, y = 0.2 - by * t, z = INIS.ust + bz * t; kut(en - 0.02, 0.035, 0.235, DOS[i % 4], ax, y - 0.018, z - 0.02); kut(en - 0.08, 0.004, 0.025, '#2c2016', ax, y + 0.001, z + 0.07); kut(en - 0.04, by / BS, 0.015, '#d9cfb8', ax, y - 0.018 - by / BS / 2, z - 0.12); }
  for (const x of [INIS.x0 + 0.05, INIS.x1 - 0.05]) { const boy = Math.hypot(by, bz); sil(0.018, 0.018, boy * 0.8, '#7a4a28', x, (0.2 + F) / 2 + 0.82, (INIS.ust + INIS.alt) / 2 + 0.05, 10, Math.PI / 2 + Math.atan2(by, bz)); }

  // ---- hol
  oda = 'h'; const icH = [0, -0.8, 0.1];
  borda(1, INIS.son, ZB - 0.03, CAM, BEY, icH);
  yuz((u, w) => [INIS.x1 + 0.09 * u, F + (T - F) * w, INIS.son], '#e2dbc8', 1, 5, [1.4, -0.8, 1]);
  perde(ZO, -1.88, INIS.x0, CAM, BEY, 1, [[MESCIT.X(MESCIT.kapi), MESCIT.X(-MESCIT.kapi), F + MESCIT.ust]]); kasa(ZO - 0.03, MESCIT.X(MESCIT.kapi), MESCIT.X(-MESCIT.kapi), F + MESCIT.ust); perde(ZB - 0.03, TX - 0.05, 1.88, CAM, BEY, -1, [[0.72, 1.34, F + 1.74]]); kut(0.06, T - F, 0.06, '#7a4a28', TX - 0.045, (T + F) / 2, ZB - 0.02);
  zeminTahta(-1.88, 1.88, ZO, ZB, DOS); tavan(-1.88, 1.88, INIS.son, ZB); tavan(-1.88, INIS.x0, ZO, INIS.son);
  kemer(0.62); lamba(0.2, 0.1); kasa(ZB, 0.72, 1.34, F + 1.74);
  // yangın tüpü, askıda can yelekleri ve muşamba
  sil(0.065, 0.065, 0.36, '#c4211b', 0.72, F + 0.62, ZO + 0.1, 18); top(0.065, '#c4211b', 0.72, F + 0.8, ZO + 0.1, 1, 0.6, 1); sil(0.02, 0.025, 0.06, '#26282a', 0.72, F + 0.86, ZO + 0.1, 10); kut(0.12, 0.02, 0.03, '#26282a', 0.74, F + 0.9, ZO + 0.1); kut(0.09, 0.12, 0.002, '#f2efe6', 0.72, F + 0.62, ZO + 0.166); kut(0.15, 0.03, 0.02, '#26282a', 0.72, F + 0.5, ZO + 0.05);
  kut(0.04, 0.07, 1.0, '#7a4a28', -yan(0.1, -0.35) + 0.03, -0.32, 0.12);
  for (let i = 0; i < 4; i++) { const z = -0.26 + i * 0.25, x = -yan(z, -0.4); sil(0.008, 0.008, 0.07, '#c9973f', x + 0.08, -0.32, z, 8, 0, 1.2); if (i < 3) { const r = i === 2 ? '#e8b51f' : '#e2571c'; for (const s of [-1, 1]) kut(0.07, 0.44, 0.085, r, x + 0.1, -0.6, z + s * 0.05); kut(0.06, 0.12, 0.15, r, x + 0.09, -0.43, z); if (i < 2) for (const h of [-0.55, -0.7]) kut(0.074, 0.022, 0.19, '#e9ecec', x + 0.1, h, z); else kut(0.075, 0.42, 0.2, r, x + 0.1, -0.86, z); } }
  // oyun masası: örtü, iki ıstaka, deste, taş yığını; altında iki tabure
  kut(0.54, 0.035, 0.96, '#8a5630', -1.24, F + 0.72, 0.12); kut(0.46, 0.008, 0.88, '#23684f', -1.24, F + 0.741, 0.12); for (const x of [-1.46, -1.02]) for (const z of [-0.3, 0.54]) kut(0.045, 0.7, 0.045, '#74451f', x, F + 0.35, z);
  for (const z of [-0.27, 0.51]) { kut(0.3, 0.02, 0.06, '#6d4020', -1.24, F + 0.755, z); kut(0.3, 0.05, 0.015, '#8d5a30', -1.24, F + 0.775, z + (z < 0 ? 0.03 : -0.03)); for (let i = 0; i < 9; i++) kut(0.026, 0.038, 0.01, i % 4 === 2 ? '#e9dfc3' : '#fbf6e4', -1.36 + i * 0.03, F + 0.784, z + (z < 0 ? 0.015 : -0.015)); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) kut(0.026, 0.024 + (i * 7 + j * 5) % 3 * 0.012, 0.036, '#f0e7cd', -1.36 + i * 0.03, F + 0.757 + (i * 7 + j * 5) % 3 * 0.006, 0.06 + j * 0.04);
  kut(0.06, 0.02, 0.088, '#f6f3ea', -1.13, F + 0.755, 0.1); kut(0.052, 0.002, 0.08, '#2d6bab', -1.13, F + 0.766, 0.1); kut(0.06, 0.002, 0.088, '#fdfcf7', -1.1, F + 0.747, -0.02); kut(0.02, 0.0025, 0.03, '#c5281f', -1.1, F + 0.7475, -0.02);
  for (const z of [-0.14, 0.38]) { sil(0.13, 0.13, 0.035, '#a8683a', -1.02, F + 0.44, z, 20); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) sil(0.013, 0.016, 0.43, '#74451f', -1.02 + a * 0.08, F + 0.215, z + b * 0.08, 8); }
  // paspas
  kut(0.55, 0.012, 0.4, '#7b2f26', 1.42, F + 0.006, -0.3); for (const s of [-1, 1]) kut(0.55, 0.013, 0.03, '#e0c27a', 1.42, F + 0.0065, -0.3 + s * 0.15);

  // ---- tuvalet
  oda = 't'; const icT = [1.1, -0.8, 1.8], FA = ['#dfe9ea', '#d6e2e4', '#e6eeee'], MA = ['#7fb2bd', '#76a9b5', '#88bac4'];
  borda(1, ZB + 0.03, ZT, MA, FA, icT); perde(ZB + 0.03, TX, 1.88, MA, FA, 1, [[0.72, 1.34, F + 1.74]]); perde(ZT, TX, 1.88, MA, FA, -1);
  for (let i = 0; i < 12; i++) { const a = ZB + 0.03 + (ZT - ZB - 0.03) * i / 12, b = a + (ZT - ZB - 0.03) / 12 - 0.005; yuz((u, w) => [TX, F + (y1C - F) * w, a + (b - a) * u], MA[i % 3], 1, 4, icT); yuz((u, w) => [TX, y1C + (T - y1C) * w, a + (b - a) * u], FA[i % 3], 1, 4, icT); }
  for (const [ya, yb, r] of [[F, y1C, MA], [y1C, T, FA]]) yuz((u, w) => [TX - 0.006, ya + (yb - ya) * w, ZB + (ZT - ZB) * u], koyu(r[0]), 5, 3, icT);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 10; j++) { const w = (1.88 - TX) / 9, d = (ZT - ZB) / 10; kut(w - 0.008, 0.01, d - 0.008, (i + j) % 2 ? '#dfe5e2' : '#5f8b97', TX + (i + 0.5) * w, F - 0.004, ZB + (j + 0.5) * d); } kut(1.38, 0.004, 1.62, '#a7a89c', 1.19, F - 0.006, 1.81);
  tavan(TX, 1.88, ZB, ZT); lamba(1.2, 1.8);
  { // klozet: rezervuarı bordada, kapağı aralık
    const x = 1.36, z = 1.78, b = '#f4f3ee'; koy(new THREE.CylinderGeometry(0.13, 0.1, 0.36, 22).scale(1.25, 1, 1), b, x, F + 0.18, z); koy(new THREE.SphereGeometry(0.19, 24, 12).scale(1.22, 0.55, 1), b, x - 0.03, F + 0.36, z); koy(new THREE.CylinderGeometry(0.19, 0.19, 0.05, 28).scale(1.22, 1, 1), b, x - 0.03, F + 0.385, z);
    koy(new THREE.CylinderGeometry(0.13, 0.13, 0.006, 24).scale(1.25, 1, 1), '#8fb9c4', x - 0.05, F + 0.413, z); koy(new THREE.TorusGeometry(0.16, 0.026, 8, 28).rotateX(Math.PI / 2).scale(1.22, 0.7, 1), '#fbfaf6', x - 0.04, F + 0.425, z); koy(new THREE.CylinderGeometry(0.18, 0.18, 0.02, 28).scale(1.2, 1, 1), '#fbfaf6', x + 0.17, F + 0.62, z, 0, 0, -1.4);
    kut(0.15, 0.34, 0.36, b, x + 0.27, F + 0.62, z); kut(0.17, 0.03, 0.38, '#fbfaf6', x + 0.27, F + 0.8, z); sil(0.022, 0.022, 0.012, '#cfd6d9', x + 0.27, F + 0.82, z, 14);
    sil(0.05, 0.05, 0.1, '#fdfdfb', x + 0.1, F + 0.72, z + 0.42, 18, Math.PI / 2); sil(0.018, 0.018, 0.104, '#b79a72', x + 0.1, F + 0.72, z + 0.42, 10, Math.PI / 2); sil(0.006, 0.006, 0.16, '#cfd6d9', x + 0.1, F + 0.72, z + 0.42, 8, Math.PI / 2);
    sil(0.05, 0.06, 0.16, '#e6e2d6', x + 0.12, F + 0.08, z - 0.38, 14); sil(0.009, 0.009, 0.3, '#e6e2d6', x + 0.12, F + 0.28, z - 0.38, 8);
  }
  { // lavabo dolabı, ayna, havlu
    const x = 0.98, z = ZT - 0.19; kut(0.52, 0.66, 0.34, '#b98457', x, F + 0.36, z); for (const s of [-1, 1]) { kut(0.24, 0.56, 0.015, '#a87247', x + s * 0.125, F + 0.36, z - 0.175); top(0.013, '#cfd6d9', x + s * 0.03, F + 0.42, z - 0.19); }
    kut(0.56, 0.035, 0.38, '#f1efe7', x, F + 0.705, z); koy(new THREE.TorusGeometry(0.135, 0.022, 8, 28).rotateX(Math.PI / 2).scale(1.25, 0.8, 0.95), '#fbfaf6', x, F + 0.73, z - 0.02); koy(new THREE.CylinderGeometry(0.13, 0.1, 0.012, 26).scale(1.25, 1, 0.95), '#c9d8da', x, F + 0.727, z - 0.02); sil(0.014, 0.014, 0.01, '#8d9699', x, F + 0.736, z - 0.02, 12);
    sil(0.014, 0.016, 0.14, '#cfd6d9', x, F + 0.8, z + 0.13, 12); sil(0.011, 0.011, 0.13, '#cfd6d9', x, F + 0.865, z + 0.07, 10, Math.PI / 2 - 0.2); for (const s of [-1, 1]) top(0.02, '#cfd6d9', x + s * 0.07, F + 0.75, z + 0.13);
    kut(0.05, 0.03, 0.035, '#9fc48a', x + 0.2, F + 0.738, z - 0.06); sil(0.03, 0.026, 0.09, '#7fb2bd', x - 0.21, F + 0.765, z + 0.08, 14); for (const [a, r] of [[-0.25, '#d8492f'], [0.2, '#2f6fae']]) sil(0.005, 0.005, 0.16, r, x - 0.21 + a * 0.04, F + 0.82, z + 0.08, 6, 0, a);
    kut(0.46, 0.5, 0.02, '#7a4a28', x, F + 1.24, ZT - 0.014); yuz((u, w) => [x - 0.2 + 0.4 * u, F + 1.02 + 0.44 * w, ZT - 0.026], '#b7cfd6', 4, 4, [x, -0.6, 1]); yuz((u, w) => [x - 0.12 + 0.05 * u + w * 0.14, F + 1.05 + 0.38 * w, ZT - 0.027], '#d9e8ec', 1, 3, [x, -0.6, 1]);
    sil(0.008, 0.008, 0.34, '#cfd6d9', TX + 0.05, F + 1.12, 2.02, 8, Math.PI / 2); kut(0.03, 0.42, 0.26, '#d9775f', TX + 0.05, F + 0.92, 2.02); for (const h of [0.78, 0.82]) kut(0.032, 0.014, 0.262, '#f6e9d6', TX + 0.05, F + h, 2.02);
  }
  sil(0.05, 0.05, 0.006, '#8d9699', 0.85, F + 0.004, 1.95, 18);
  // açık duran kapı kanadı
  kut(0.035, 1.56, 0.58, '#b98457', TX + 0.07, F + 0.8, ZB + 0.36); kut(0.04, 0.5, 0.4, '#a87247', TX + 0.072, F + 0.45, ZB + 0.36); kut(0.04, 0.5, 0.4, '#a87247', TX + 0.072, F + 1.15, ZB + 0.36); top(0.022, '#c9973f', TX + 0.11, F + 0.82, ZB + 0.58);

  // ---- oyun salonu: duvarları burada; masa ve tahta salon.js ile gelir
  oda = 'k'; const icK = [0, -0.8, 3];
  borda(-1, ZO, ZS, CAM, BEY, icK); borda(1, ZT + 0.05, ZS, CAM, BEY, icK); perde(ZT + 0.05, TX - 0.05, 1.88, CAM, BEY, 1); perde(ZS, -1.88, 1.88, CAM, BEY, -1, [[SALON.kapi[0], SALON.kapi[1], F + 1.74]]); kasa(ZS + 0.03, SALON.kapi[0], SALON.kapi[1], F + 1.74);
  for (let i = 0; i < 13; i++) { const a = ZB + 0.03 + (ZT + 0.02 - ZB) * i / 13, b = a + (ZT + 0.02 - ZB) / 13 - 0.005; yuz((u, w) => [TX - 0.05, F + (y1C - F) * w, a + (b - a) * u], CAM[i % 5], 1, 4, [-1, -0.8, 2]); yuz((u, w) => [TX - 0.05, y1C + (T - y1C) * w, a + (b - a) * u], BEY[i % 4], 1, 4, [-1, -0.8, 2]); }
  for (const [ya, yb, r] of [[F, y1C, CAM], [y1C, T, BEY]]) yuz((u, w) => [TX - 0.044, ya + (yb - ya) * w, ZB + (ZT + 0.05 - ZB) * u], koyu(r[0]), 5, 3, [-1, -0.8, 2]);
  kut(0.06, T - F, 0.06, '#7a4a28', TX - 0.045, (T + F) / 2, ZT + 0.045);
  zeminTahta(-1.88, 1.88, ZB, ZS + 0.06, DOS); tavan(-1.88, 1.88, ZB, ZS); for (const k of [-1, 1]) for (let i = 0; i < 6; i++) { const a = 3.8 + i * 0.19; yuz((u, w) => { const z = a + 0.19 * u, y = F + 0.05 * w; return [k * (yan(z, F) - 0.2 + 0.2 * w), y, z]; }, CAM[i % 5], 1, 2, icK); } kemer(2.7); kemer(4.9); lamba(0, 2);
  { const [x, z] = SALON.bilardo; kut(0.32, 0.02, 1.27, '#b98d3c', x, T - 0.012, z); kut(0.29, 0.04, 1.24, '#2f3b34', x, T - 0.03, z); koy(new THREE.BoxGeometry(0.22, 0.012, 1.15), '#fff3cf', x, T - 0.054, z, 0, 0, 0, 1.15); }
  { const x = SALON.dart[0]; sil(0.036, 0.05, 0.09, '#26282a', x, T - 0.045, 4.3, 14, -0.5); sil(0.036, 0.036, 0.01, '#fff3cf', x, T - 0.092, 4.324, 14, -0.5, 0, 1.15); }
  // kitaplık (altında langırt durur, salon.js)
  { const x = -1.42; kut(0.2, 0.025, 0.95, '#86552e', x - 0.2, F + 1.2, 1.7); const R = ['#8f2f2a', '#23385c', '#2f6d5e', '#c98b2b', '#6b4a78', '#b8b09a']; let z = 1.28; for (let i = 0; i < 17; i++) { const e = 0.025 + rnd() * 0.02, h = 0.16 + rnd() * 0.07; kut(0.13, h, e, R[(i * 5) % 6], x - 0.18, F + 1.213 + h / 2, z + e / 2, 0, i % 7 === 6 ? 0.12 : 0); z += e + 0.003; } kut(0.02, 0.04, 0.95, '#7a4a28', x - 0.1, F + 1.23, 1.7); }
  // kilim
  { const x0 = 0.8, x1 = 1.5, z0 = 2.9, z1 = 4.5, a = 14, b = 32, R = ['#8f2f2a', '#e0c27a', '#23385c', '#f0e8d2']; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const u = Math.abs(i - (a - 1) / 2), w = Math.abs((j % 12) - 5.5), d = Math.floor((u + w) / 2), kn = i < 1 || i > a - 2 || j < 1 || j > b - 2, r = kn ? R[2] : i < 2 || i > a - 3 || j < 2 || j > b - 3 ? R[1] : R[[1, 2, 3, 0, 0, 1, 0, 2, 0][Math.min(8, d)]]; yuz((p, q) => [x0 + (x1 - x0) * (i + p) / a, F + 0.012, z0 + (z1 - z0) * (j + q) / b], r, 1, 1, [0, 0, z0]); } }

  // ---- yatak kamarası: iki yanda birer yatak
  oda = 'y'; { const icY = [0, -0.8, 6]; borda(-1, ZS + 0.06, ZK, CAM, BEY, icY); borda(1, ZS + 0.06, ZK, CAM, BEY, icY); perde(ZS + 0.06, -1.88, 1.88, CAM, BEY, 1, [[SALON.kapi[0], SALON.kapi[1], F + 1.74]]); perde(ZK, -1.88, 1.88, CAM, BEY, -1); zeminTahta(-1.6, 1.6, ZS + 0.06, ZK, DOS, F + 0.05); tavan(-1.88, 1.88, ZS + 0.06, ZK); lamba(0, 6); }
  const ORT = [['#8f2f2a', '#e0c27a', '#23385c'], ['#23385c', '#e9e2cf', '#8f2f2a'], ['#2f6d5e', '#e9e2cf', '#d98e2f'], ['#7a3a5c', '#e0c27a', '#2f6d5e']];
  [-1, 1].forEach((k, q) => {
    const x0 = 0.64, x1 = 1.52, xo = (x0 + x1) / 2, en2 = x1 - x0, z0 = 5.07, z1 = 6.95, zo = (z0 + z1) / 2, boy = z1 - z0;
    kut(en2, 0.62, 0.035, '#7a4a28', k * xo, F + 0.36, z0 + 0.005); kut(en2 + 0.04, 0.03, 0.06, '#8a5730', k * xo, F + 0.68, z0 + 0.005); // ayak ucu tahtası
    [0.4].forEach((h, j) => {
      const y = F + h, [a, b, c] = ORT[q * 2 + j];
      kut(0.035, j ? 0.2 : 0.4, boy, '#8a5730', k * x0, j ? y : F + 0.2, zo); kut(en2, 0.03, boy, '#6b4022', k * xo, y - 0.05, zo);
      if (!j) for (const s of [-1, 1]) { kut(0.012, 0.24, boy / 2 - 0.12, '#9a663a', k * (x0 - 0.02), F + 0.2, zo + s * boy / 4); top(0.016, '#c9973f', k * (x0 - 0.034), F + 0.25, zo + s * boy / 4); }
      else kut(0.022, 0.08, 1.1, '#7a4a28', k * x0, y + 0.22, zo + 0.35);
      kut(en2 - 0.04, 0.12, boy - 0.05, '#efe9da', k * xo, y + 0.03, zo);
      // battaniye: hafif kabarık, kenarı sarkar, üstünde kilim şeritleri
      const bz0 = z0 + 0.05, bz1 = z1 - 0.62; yuz((u, w) => { const x = x0 - 0.012 + (en2 - 0.03) * w, z = bz0 + (bz1 - bz0) * u; return [k * x, y + 0.105 + 0.022 * Math.sin(w * Math.PI) + 0.006 * Math.sin(u * 17 + w * 5), z]; }, a, 14, 5, [0, 0.2, zo]);
      yuz((u, w) => [k * (x0 - 0.02), y + 0.105 - 0.15 * w, bz0 + (bz1 - bz0) * u], a, 10, 1, [0, y, zo]);
      for (const [s, r, e] of [[0.1, b, 0.05], [0.17, c, 0.03], [0.5, b, 0.03], [0.54, c, 0.06], [0.6, b, 0.03], [0.93, b, 0.05]]) yuz((u, w) => { const x = x0 - 0.013 + (en2 - 0.03) * w, z = bz0 + (bz1 - bz0) * s + e * u; return [k * x, y + 0.109 + 0.022 * Math.sin(w * Math.PI) + 0.006 * Math.sin(s * 17 + w * 5), z]; }, r, 1, 5, [0, 0.2, zo]);
      kut(en2 - 0.05, 0.03, 0.16, '#fbf8ef', k * xo, y + 0.105, bz1 + 0.05); top(0.2, '#fdfbf4', k * xo, y + 0.15, z1 - 0.3, 1.55, 0.36, 0.95); // çarşaf kıvrımı, yastık
      sil(0.03, 0.045, 0.06, '#c9973f', k * (x1 - 0.14), y + (j ? 0.46 : 0.5), z1 - 0.1, 14); top(0.028, '#ffe2a0', k * (x1 - 0.14), y + (j ? 0.42 : 0.46), z1 - 0.1, 1, 1, 1, 1.1);
    });
  });
  // yatakların arasında komodin: gemici feneri, kitap, su bardağı
  const ilk = P.length;
  kut(0.62, 0.52, 0.34, '#a8764a', 0, F + 0.26, ZK - 0.19); kut(0.68, 0.03, 0.4, '#7a4a28', 0, F + 0.53, ZK - 0.2); for (const y of [0.16, 0.38]) { kut(0.54, 0.19, 0.012, '#b98457', 0, F + y, ZK - 0.365); top(0.014, '#c9973f', 0, F + y, ZK - 0.378); }
  sil(0.075, 0.085, 0.04, '#b98d3c', 0, F + 0.565, 6.78, 18); sil(0.055, 0.055, 0.15, '#ffdf9a', 0, F + 0.66, 6.78, 18, 0, 0, 1.12); for (let i = 0; i < 4; i++) sil(0.005, 0.005, 0.17, '#b98d3c', Math.cos(i * 1.57 + 0.78) * 0.062, F + 0.66, 6.78 + Math.sin(i * 1.57 + 0.78) * 0.062, 6); sil(0.03, 0.07, 0.05, '#b98d3c', 0, F + 0.76, 6.78, 18); hal(0.045, 0.005, '#b98d3c', 0, F + 0.81, 6.78);
  kut(0.13, 0.025, 0.18, '#2f6d5e', -0.21, F + 0.558, 6.8, 0.3); kut(0.12, 0.022, 0.17, '#a5402e', -0.2, F + 0.582, 6.8, 0.12); sil(0.026, 0.022, 0.08, '#cfe2e6', 0.22, F + 0.585, 6.76, 14);
  for (let i = ilk; i < P.length; i += 3) P[i] *= 0.82;
  // komodinin üstünde çerçeveli deniz resmi
  const ilk2 = P.length;
  kut(0.66, 0.46, 0.025, '#7a4a28', 0, F + 1.28, ZK - 0.016); yuz((u, w) => [-0.29 + 0.58 * u, F + 1.29 + 0.18 * w, ZK - 0.031], '#a9cfe0', 4, 2, [0, -0.5, 4]); yuz((u, w) => [-0.29 + 0.58 * u, F + 1.09 + 0.2 * w, ZK - 0.031], '#2f7396', 4, 2, [0, -0.5, 4]);
  yuz((u, w) => [-0.29 + 0.3 * u, F + 1.29 + (0.09 * Math.sin(u * Math.PI)) * w, ZK - 0.032], '#7d8f63', 6, 1, [0, -0.5, 4]); kut(0.16, 0.025, 0.004, '#8f2f2a', 0.1, F + 1.24, ZK - 0.034); yuz((u, w) => [0.09 + 0.1 * u * (1 - w), F + 1.26 + 0.14 * w, ZK - 0.034], '#f6f2e6', 1, 1, [0, -0.5, 4]);
  for (let i = ilk2; i < P.length; i += 3) { P[i] *= 0.9; P[i + 1] = F + 1.32 + (P[i + 1] - F - 1.28) * 0.9; }

  // ---- mescit: kapısı holde; yerde halı, duvarda raf ve kandil
  { const ilk = P.length; oda = 's'; const A = MESCIT.on, B = MESCIT.arka, icS = [0, -0.8, (A + B) / 2], YS = ['#d9b98a', '#d2b081', '#dfc094', '#cfac7c'], KR = ['#f3eddd', '#eee7d4', '#f6f1e3', '#ebe3ce'];
    // duvardan duvara halı
    for (let i = 0; i < 12; i++) yuz((u, w) => [-1.45 + 2.95 * (i + u) / 12, F + 0.006, A - 0.06 + (B - A + 0.06) * w], i % 2 ? '#1d5a53' : '#1a534c', 1, 8, icS);
    yuz((u, w) => [-1.45 + 2.95 * u, F + 0.009, A + 0.03 + 0.05 * w], '#c9a557', 8, 1, icS);
    // tavan kandili: üç zincir, cam karpuz
    sil(0.05, 0.05, 0.015, '#b98d3c', 0, T - 0.01, 6.1, 18); for (let i = 0; i < 3; i++) { const a = i * 2.094; sil(0.003, 0.003, 0.03, '#b98d3c', Math.cos(a) * 0.05, T - 0.026, 6.1 + Math.sin(a) * 0.05, 5); } hal(0.062, 0.006, '#b98d3c', 0, T - 0.042, 6.1, Math.PI / 2); top(0.06, '#fff0c4', 0, T - 0.055, 6.1, 1, 0.75, 1, 1.12);
    // sancakta raf: kapalı duran kitaplar, üstte yeşil kapaklısı
    for (const k of [-1, 1]) { kut(0.3, 0.025, 0.62, '#7a4a28', k * 1.3, F + 1.0, 6.25); for (const z of [6.02, 6.48]) kut(0.22, 0.12, 0.02, '#7a4a28', k * 1.34, F + 0.93, z); }
    const x = 1.29; kut(0.2, 0.02, 0.26, '#efe6cf', x, F + 1.024, 6.23); kut(0.14, 0.085, 0.19, '#f3ead0', x, F + 1.077, 6.23); for (const h of [1.037, 1.121]) kut(0.15, 0.01, 0.2, '#14463a', x, F + h, 6.23);
    { let z = 6.4; for (const [r, h, e] of [['#7a2a24', 0.19, 0.035], ['#23385c', 0.17, 0.03], ['#8a6a2c', 0.18, 0.028]]) { kut(0.13, h, e, r, x + 0.02, F + 1.013 + h / 2, z); kut(0.012, 0.012, e + 0.001, '#d9b25a', x - 0.044, F + 1.013 + h * 0.78, z); z += e + 0.004; } }
    // iskelede raf: pusula kutusu, katlı takkeler, misk şişesi
    sil(0.082, 0.088, 0.03, '#b98d3c', -1.275, F + 1.0145, 6.355, 28); for (let i = 0; i < 3; i++) { sil(0.062, 0.066, 0.045, ['#f7f3e6', '#eadfc2', '#f7f3e6'][i], -1.28, F + 1.035 + i * 0.03, 6.14, 20); } sil(0.052, 0.06, 0.012, '#fbf8ef', -1.28, F + 1.122, 6.14, 20); sil(0.012, 0.014, 0.05, '#c98b2b', -1.24, F + 1.037, 6.5, 12); sil(0.007, 0.007, 0.018, '#5d381d', -1.24, F + 1.07, 6.5, 10);
    // askıda tespihler: imameli, püsküllü
    [[-0.62, '#8f2f1c'], [-0.7, '#1d3f36'], [0.66, '#c98b2b']].forEach(([x, r], q) => { sil(0.008, 0.008, 0.05, '#c9973f', x, F + 1.52, B - 0.03, 10, Math.PI / 2); for (let i = 0; i < 33; i++) { const a = i / 33 * Math.PI * 2; top(0.0068, i % 11 ? r : '#e0c27a', x + Math.sin(a) * 0.034, F + 1.41 + Math.cos(a) * 0.108, B - 0.045, 1, 1, 1); } sil(0.0045, 0.0055, 0.035, '#e0c27a', x, F + 1.285, B - 0.045, 8); sil(0.003, 0.012, 0.05, r, x, F + 1.243, B - 0.045, 8); });
    // köşede rulo duran yedek seccade
    sil(0.055, 0.055, 0.6, '#23385c', -1.36, F + 0.34, 6.86, 16, 0.05); hal(0.056, 0.008, '#d9b25a', -1.36, F + 0.2, 6.853, Math.PI / 2); hal(0.056, 0.008, '#d9b25a', -1.36, F + 0.48, 6.867, Math.PI / 2);
    // eşya eski yerinde kurulur, sonra teknenin başına döndürülür; duvarlar gövdeye göre yeni yerinde örülür
    for (let i = ilk; i < P.length; i += 3) { P[i] = MESCIT.X(P[i]); P[i + 2] = MESCIT.Z(P[i + 2]); }
    oda = 'S'; const a = MESCIT.Z(B), b = MESCIT.Z(A), x1 = MESCIT.sag, icM = [-0.4, -0.8, (a + b) / 2]; borda(-1, a, b, YS, KR, icM); perde(b, -1.88, x1, YS, KR, -1, [[MESCIT.X(MESCIT.kapi), MESCIT.X(-MESCIT.kapi), F + MESCIT.ust]]); perde(a, -1.88, x1, YS, KR, 1); tavan(-1.88, x1, a, b + 0.06);
    for (let i = 0; i < 13; i++) { const z0 = a + (b - a) * i / 13, z1 = z0 + (b - a) / 13 - 0.005; yuz((u, w) => [x1, F + (y1C - F) * w, z0 + (z1 - z0) * u], YS[i % 4], 1, 4, icM); yuz((u, w) => [x1, y1C + (T - y1C) * w, z0 + (z1 - z0) * u], KR[i % 4], 1, 4, icM); }
    for (const [ya, yb, r] of [[F, y1C, YS], [y1C, T, KR]]) yuz((u, w) => [x1 + 0.006, ya + (yb - ya) * w, a + (b - a) * u], koyu(r[0]), 5, 3, icM);
    zeminTahta(-1.88, x1, a, b + 0.06, DOS); }

  // hiçbir parça gövdenin dışına taşmaz
  for (let i = 0; i < P.length; i += 3) { const e = kesitS((P[i + 2] - BAS) / (KIC - BAS), P[i + 1]) - 0.05; if (Math.abs(P[i]) > e) P[i] = Math.sign(P[i]) * e; }
  // ambar ağzından uzaktan görülebilen yüzler öne alınır: ağzın dibinde değilken yalnız onlar çizilir
  const on = [], son = []; for (let i = 0; i < I.length; i += 3) { let a = 9, b = -9, c = 9, d = -9; for (let k = 0; k < 3; k++) { const x = P[I[i + k] * 3], z = P[I[i + k] * 3 + 2]; a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, z); d = Math.max(d, z); } (b > INIS.x0 - PAY[0] && a < INIS.x1 + 1 && d > INIS.ust - PAY[1] && c < INIS.alt + PAY[2] ? on : son).push(I[i], I[i + 1], I[i + 2]); }
  const YAKIN = on.length; for (const t of [on, son]) for (let i = 0; i < t.length; i++) I[(t === on ? 0 : YAKIN) + i] = t[i];
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); geo.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1)); geo.computeBoundingSphere();
  const ag = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); ag.name = 'altkat'; ag.matrixAutoUpdate = false; tekne.add(ag); const mescit = mescitKur(ag);
  // yalnız ambar ağzına yakınken ya da alt kattayken çizilir
  return { ag, goster(x, z, kat, h = 0) { mescit.guncelle(kat === -1 && z < 0.6, h); const u = kat === -1 ? 0 : Math.hypot(x - INIS.orta, z + 1.5); ag.visible = u < 9; geo.setDrawRange(0, u < (z < INIS.ust ? 6 : 3) && kat !== 1 ? Infinity : YAKIN); }, yakin: YAKIN };
}