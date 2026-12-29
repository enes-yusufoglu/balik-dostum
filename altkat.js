// Alt kat: çıkış merdiveninin yanından inilir; başta ranzalı kamara, ortada merdiven, koridor ve tuvalet, sonra boydan boya oyun salonu, kıçta mescit.
// Tek ağ, tek çizim; ışığı köşe renklerine işlenir, sahneye lamba eklemez. Ölçüler tekne.js ALT ve INIS ile aynıdır.
import * as THREE from 'three';
import { ALT, MESCIT_EK, INIS, SALON, BAS, KIC, kesitS } from './tekne.js';
import { MESCIT, mescitKur } from './mescit.js';

const F = ALT.y, T = ALT.tavan, ZO = -0.57, ZB = 1.0, ZT = 2.62, ZS = SALON.arka, TX = 0.62, KZ = 4.45, BZ = -3.45; // kıç köşe dolaplarının başı; kamarada basamak. Salon önü; tuvaletin eşya ölçüsü (önü, arkası); salon arkası; tuvalet yanı
const TZ = (z) => 0.34 - z, KA = -4.55, KB = -2.56, KX = 1.42; // tuvalet eşyasının teknedeki yeri; ranza kamarasının başı, kıçı, yarı eni
let en0 = 2.25; // odanın yarı eni en çok bu kadar
const yan = (z, y) => Math.max(0.02, Math.min(en0, kesitS((z - BAS) / (KIC - BAS), y) - 0.12)); // duvar gövde eğrisini izler
// lamba: yer, güç, hangi odalar görür
const LAMBA = [[0.06, 0.02, -1.5, 0.85, 'h'], [0, 0.02, 0.3, 1, 'km'], [0, 0.02, 2.4, 0.85, 'k'], [SALON.bilardo[0], T - 0.1, SALON.bilardo[1] - 0.4, 0.62, 'k'], [SALON.bilardo[0], T - 0.1, SALON.bilardo[1] + 0.4, 0.62, 'k'], [SALON.dart[0], 0, ZS - 0.65, 0.75, 'k'], [1.25, 0.02, 1.8, 0.9, 'T'], [1.25, 0.02, TZ(1.8), 0.9, 't'], [SALON.kule[0], -0.12, SALON.kule[1] - 0.22, 0.6, 'k'], [2.05, F + 1.5, 0.9, 0.25, 'k'], [2.05, F + 1.5, 3.4, 0.25, 'k'], [-2.05, F + 1.5, 3.4, 0.25, 'k'], [INIS.orta, 0.9, -1.6, 0.9, 'm'], [0, -0.05, -3.4, 1, 'y'], [0, F + 0.95, -4.3, 0.35, 'y'], [0, -0.05, 6.1, 1.05, 's']];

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
  const koyu = (r) => '#' + new THREE.Color(r).multiplyScalar(0.5).getHexString();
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
  // z boyunca duvar; ic: baktığı yan
  const yanDuvar = (x, a, b, alt, ust, yon) => { const m = Math.round((b - a) / 0.13), ic = [x + yon, -0.8, (a + b) / 2]; for (let i = 0; i < m; i++) { const z0 = a + (b - a) * i / m, z1 = z0 + (b - a) / m - 0.005; yuz((u, w) => [x, F + (y1C - F) * w, z0 + (z1 - z0) * u], alt[i % alt.length], 1, 4, ic); yuz((u, w) => [x, y1C + (T - y1C) * w, z0 + (z1 - z0) * u], ust[i % ust.length], 1, 4, ic); }
    for (const [ya, yb, r] of [[F, y1C, alt], [y1C, T, ust]]) yuz((u, w) => [x - yon * 0.006, ya + (yb - ya) * w, a + (b - a) * u], koyu(r[0]), 5, 3, ic); };
  // dik dolap/duvar yüzü: x sabit, odanın içine bakar; üst yüzü pervazlı raf
  const cephe = (k, x, a, b, y0, y1, renk) => { const m = Math.max(1, Math.round((b - a) / 0.14)), n = Math.max(1, Math.round((y1 - y0) / 0.24)), ic = [0, (y0 + y1) / 2, (a + b) / 2]; for (let i = 0; i < m; i++) { const z0 = a + (b - a) * i / m, z1 = z0 + (b - a) / m - 0.005; yuz((u, w) => [k * x, y0 + (y1 - y0) * w, z0 + (z1 - z0) * u], renk[i % renk.length], 1, n, ic); } yuz((u, w) => [k * (x + 0.006), y0 + (y1 - y0) * w, a + (b - a) * u], koyu(renk[0]), Math.min(8, m), n, ic); };
  const dolapUst = (k, x, a, b, y) => { kut(2.25 - x, 0.035, b - a, '#7a4a28', k * (x + 2.25) / 2, y, (a + b) / 2); kut(0.016, 0.04, b - a, '#b98d3c', k * (x + 0.012), y + 0.036, (a + b) / 2); };
  const kemer = (z) => { kut(yan(z, T - 0.05) * 2, 0.06, 0.07, '#8a5730', 0, T - 0.03, z); };

  // ---- merdiven boşluğu
  oda = 'm'; const ax = INIS.orta, en = INIS.x1 - INIS.x0, by = 0.2 - F, bz = INIS.alt - INIS.ust;
  for (const x of [INIS.x0, INIS.x1]) for (let i = 0; i < 15; i++) { const a = INIS.ust + (INIS.son - INIS.ust) * i / 15, b = a + (INIS.son - INIS.ust) / 15 - 0.005; yuz((u, w) => [x, F + (0.2 - F) * w, a + (b - a) * u], BEY[i % 4], 1, 7, [ax, -0.7, a]); }
  for (const [x, s] of [[INIS.x0, 1], [INIS.x1, -1]]) { const a = INIS.ust, b = INIS.son; yuz((u, w) => [x - s * 0.006, F + (0.2 - F) * w, a + (b - a) * u], koyu(BEY[0]), 5, 6, [ax, -0.7, a]); }
  yuz((u, w) => [INIS.x0 + en * u, F + (0.2 - F) * w, INIS.ust], '#e2dbc8', 4, 7, [ax, 0, 0]); yuz((u, w) => [INIS.x0 + en * u, T + (0.2 - T) * w, INIS.son], '#8a5730', 3, 1, [ax, 0.1, -2]);
  const BS = 9; for (let i = 1; i < BS; i++) { const t = i / BS, y = 0.2 - by * t, z = INIS.ust + bz * t; kut(en - 0.02, 0.035, 0.235, DOS[i % 4], ax, y - 0.018, z - 0.02); kut(en - 0.08, 0.004, 0.025, '#2c2016', ax, y + 0.001, z + 0.07); kut(en - 0.04, by / BS, 0.015, '#d9cfb8', ax, y - 0.018 - by / BS / 2, z - 0.12); }
  for (const x of [INIS.x0 + 0.05, INIS.x1 - 0.05]) { const boy = Math.hypot(by, bz); sil(0.018, 0.018, boy * 0.8, '#7a4a28', x, (0.2 + F) / 2 + 0.82, (INIS.ust + INIS.alt) / 2 + 0.05, 10, Math.PI / 2 + Math.atan2(by, bz)); }

  // ---- koridor: merdivenle tuvaletin arasından ranza kamarasına
  oda = 'h'; const KS = INIS.x1 + 0.05, KE = TX - 0.05;
  yanDuvar(KS, KB + 0.06, ZO, CAM, BEY, 1); yanDuvar(KE, KB + 0.06, ZO, CAM, BEY, -1); perde(KB + 0.06, KS, KE, CAM, BEY, 1, [[-0.37, 0.49, F + 1.74]]); kasa(KB + 0.03, -0.37, 0.49, F + 1.74);
  zeminTahta(KS, KE, KB, ZO, DOS); tavan(KS, KE, KB, ZO); lamba(0.06, -1.5); kasa(ZO, KS, KE, T - 0.03);
  kut(0.62, 0.012, 1.3, '#7b2f26', 0.06, F + 0.006, -1.5); for (const k of [-1, 1]) kut(0.03, 0.013, 1.3, '#e0c27a', 0.06 + k * 0.27, F + 0.0065, -1.5);

  // ---- tuvalet
  const FA = ['#dfe9ea', '#d6e2e4', '#e6eeee'], MA = ['#7fb2bd', '#76a9b5', '#88bac4'], icT = [1.1, -0.8, 1.8], ilkT = P.length; en0 = 1.86; oda = 'T';
  for (let i = 0; i < 9; i++) for (let j = 0; j < 10; j++) { const w = (1.88 - TX) / 9, d = (ZT - ZB) / 10; kut(w - 0.008, 0.01, d - 0.008, (i + j) % 2 ? '#dfe5e2' : '#5f8b97', TX + (i + 0.5) * w, F - 0.004, ZB + (j + 0.5) * d); } kut(1.26, 0.004, 1.62, '#a7a89c', 1.25, F - 0.006, 1.81);
  const ilkE = P.length;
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
    sil(0.008, 0.008, 0.34, '#cfd6d9', TX - 0.03, F + 1.12, 2.02, 8, Math.PI / 2); kut(0.03, 0.42, 0.26, '#d9775f', TX - 0.03, F + 0.92, 2.02); for (const h of [0.78, 0.82]) kut(0.032, 0.014, 0.262, '#f6e9d6', TX - 0.03, F + h, 2.02);
  }
  sil(0.05, 0.05, 0.006, '#8d9699', 0.85, F + 0.004, 1.95, 18);
  // açık duran kapı kanadı
  kut(0.035, 1.56, 0.66, '#b98457', TX - 0.01, F + 0.8, ZB + 0.4); kut(0.04, 0.5, 0.48, '#a87247', TX - 0.008, F + 0.45, ZB + 0.4); kut(0.04, 0.5, 0.48, '#a87247', TX - 0.008, F + 1.15, ZB + 0.4); top(0.022, '#c9973f', TX + 0.03, F + 0.82, ZB + 0.67);
  for (let i = ilkE; i < P.length; i += 3) P[i] += 0.08;

  // eşya kendi ölçüsünde kurulur, sonra yerine çevrilir: kapısı salona, aynası başa bakar
  for (let i = ilkT; i < P.length; i += 3) P[i + 2] = TZ(P[i + 2]);
  { oda = 't'; const a = TZ(ZT), b = TZ(ZB) - 0.03; cephe(1, 1.62, a, b, F, F + 0.3, MA); kut(0.25, 0.03, b - a, '#e9efee', 1.735, F + 0.3, (a + b) / 2); cephe(1, 1.86, a, b, F + 0.3, y1C, MA); cephe(1, 1.86, a, b, y1C, T, FA); perde(b, TX, 1.88, MA, FA, -1, [[0.78, 1.46, F + 1.74]]); perde(a, TX, 1.88, MA, FA, 1); yanDuvar(TX, a, b, MA, FA, 1); tavan(TX, 1.88, a, b); lamba(1.25, TZ(1.8)); kasa((b + ZO) / 2, 0.78, 1.46, F + 1.74); }

  // ---- oyun salonu: teknenin tam eni; masaların çevresinde dolaşılır. Langırt, bilardo ve tahta salon.js ile gelir
  en0 = 2.25; oda = 'k';
  perde(ZO, -2.27, INIS.x0, CAM, BEY, 1); perde(ZO, KE, 2.27, CAM, BEY, 1, [[0.78, 1.46, F + 1.74]]); perde(ZS, -2.27, 2.27, CAM, BEY, -1, [[SALON.kapi[0], SALON.kapi[1], F + 1.74]]); kasa(ZS + 0.03, SALON.kapi[0], SALON.kapi[1], F + 1.74);
  for (const x of [INIS.x0 + 0.02, INIS.x1 + 0.02]) kut(0.07, T - F, 0.07, '#7a4a28', x, (T + F) / 2, ZO);
  zeminTahta(-1.62, 1.62, ZO, ZS + 0.06, DOS); tavan(-2.27, 2.27, ZO, ZS); kemer(-0.5); kemer(2.45); kemer(ZS - 0.05); lamba(0, 0.3); lamba(0, 2.4);
  // gövde aşağı doğru daraldığı için duvar dümdüz inmez: iki borda boyunca dolaplı sedir, üstünde raf, rafın ardında dik duvar. Kıç köşelerde dolap
  const KY = F + 0.42, RY = F + 0.92, KUM = ['#27466b', '#2b4d75'], SIRT = ['#b4552f', '#e6dcc4', '#2f6d5e', '#e6dcc4', '#b4552f'];
  for (const [k, a] of [[-1, ZO + 0.01], [1, 0.42]]) { const b = KZ;
    cephe(k, 1.5, a, b, F, F + 0.07, ['#3a2416']); kut(0.05, 0.008, b - a, '#3a2416', k * 1.525, F + 0.07, (a + b) / 2); cephe(k, 1.54, a, b, F + 0.07, KY - 0.02, CAM); kut(0.54, 0.03, b - a, '#7a4a28', k * 1.8, KY - 0.015, (a + b) / 2); cephe(k, 2.06, a, b, KY, RY, DOS);
    const n = Math.round((b - a) / 0.76), d = (b - a) / n; for (let i = 0; i < n; i++) { const z = a + d * (i + 0.5); kut(d * 0.44, 0.2, 0.012, '#c8946a', k * 1.533, F + 0.25, z, Math.PI / 2); kut(0.012, 0.014, 0.1, '#c9973f', k * 1.522, F + 0.31, z);
      kut(0.5, 0.09, d - 0.02, KUM[i % 2], k * 1.8, KY + 0.045, z); kut(0.5, 0.004, 0.018, '#e6dcc4', k * 1.8, KY + 0.092, z - d * 0.42); kut(0.09, 0.3, d * 0.5, SIRT[(i + (k > 0 ? 2 : 0)) % 5], k * 1.98, KY + 0.25, z, 0, 0, -k * 0.2); }
    dolapUst(k, 2.02, a, b, RY); cephe(k, 2.25, a, b, RY, T, BEY); }
  // kıç köşe dolapları
  for (const k of [-1, 1]) { cephe(k, 1.262, KZ, ZS + 0.02, F, F + 0.07, ['#3a2416']); cephe(k, 1.255, KZ, ZS, F + 0.07, RY, CAM); yuz((u, w) => [k * (1.255 + 0.825 * u), F + 0.07 + (RY - F - 0.07) * w, KZ], '#a8764a', 2, 3, [0, -0.8, 0]); kut(1.03, 0.035, ZS - KZ + 0.03, '#7a4a28', k * 1.75, RY + 0.005, (KZ + ZS) / 2 - 0.01); cephe(k, 2.25, KZ, ZS, RY, T, BEY);
    for (const z of [KZ + 0.2, ZS - 0.19]) { kut(0.012, 0.66, 0.3, '#c8946a', k * 1.248, F + 0.49, z); top(0.014, '#c9973f', k * 1.235, F + 0.55, z + (z < 4.8 ? 0.1 : -0.1)); }
    sil(0.075, 0.055, 0.13, k > 0 ? '#b4552f' : '#e6dcc4', k * 1.62, RY + 0.085, 4.98, 16); sil(0.066, 0.066, 0.006, '#3a2a1c', k * 1.62, RY + 0.148, 4.98, 14); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 0.03 + (i % 4) * 0.022; koy(new THREE.SphereGeometry(0.05, 7, 5).scale(0.5, 1.5, 0.28), ['#3f7a45', '#4f8f4f', '#356b3e'][i % 3], k * 1.62 + Math.cos(a) * r, RY + 0.21 + (i % 3) * 0.035, 4.98 + Math.sin(a) * r, Math.sin(a) * 0.6, -a, -Math.cos(a) * 0.6); } }
  // oyun rafı: tuvalet kapısının yanında, içinde kutular
  { const a = ZO + 0.02, b = 0.42, zo = (a + b) / 2, en = b - a, x0 = 1.54, x1 = 2.24, xo = (x0 + x1) / 2; cephe(1, 1.6, a, b, F, F + 0.07, ['#3a2416']); cephe(1, x0, a, b, F + 0.07, F + 0.5, CAM); cephe(1, 1.92, a, b, F + 0.5, T, DOS);
    for (const z of [a + 0.015, b]) kut(x1 - x0, T - F - 0.52, 0.03, '#8a5730', xo, (T + F + 0.5) / 2, z); for (const h of [0.5, 0.88, 1.26, 1.62]) { kut(0.4, 0.028, en, '#8a5730', x0 + 0.2, F + h, zo); kut(0.018, 0.035, en - 0.03, '#c9973f', x0 + 0.012, F + h + 0.03, zo); }
    for (const z of [zo - en / 4, zo + en / 4]) { kut(0.012, 0.34, en / 2 - 0.05, '#c8946a', x0 - 0.006, F + 0.28, z); top(0.014, '#c9973f', x0 - 0.02, F + 0.34, z + (z < zo ? 0.12 : -0.12)); }
    const x = x0 + 0.19, kutu = (h, z, w, y, d, r, e) => { kut(w, y, d, r, x, F + h + 0.014 + y / 2, z); kut(w + 0.002, y * 0.4, d * 0.62, e, x - 0.001, F + h + 0.014 + y / 2, z); };
    kutu(0.5, a + 0.27, 0.26, 0.09, 0.42, '#6b3d1e', '#c9973f'); kutu(0.59, a + 0.25, 0.24, 0.06, 0.36, '#23384f', '#e6dcc4'); kutu(0.5, b - 0.2, 0.12, 0.27, 0.12, '#c8946a', '#8f2f2a');
    kutu(0.88, a + 0.24, 0.27, 0.05, 0.4, '#8f2f2a', '#f0e8d2'); kutu(0.93, a + 0.24, 0.27, 0.05, 0.38, '#2f6d5e', '#f0e8d2'); kutu(0.98, a + 0.26, 0.25, 0.05, 0.34, '#d08b2c', '#3a2416'); for (let i = 0; i < 3; i++) kutu(0.88, b - 0.13 - i * 0.075, 0.09, 0.06, 0.06, ['#c4392c', '#2563b8', '#2f6d5e'][i], '#f6f3ea');
    kut(0.02, 0.27, 0.27, '#5d381d', x0 + 0.3, F + 1.42, a + 0.24, 0, 0, -0.18); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) kut(0.004, 0.038, 0.038, (i + j) % 2 ? '#efe2c2' : '#3a2416', x0 + 0.288 + (i - 2.5) * 0.0072, F + 1.42 + (i - 2.5) * 0.04, a + 0.24 + (j - 2.5) * 0.04, 0, 0, -0.18);
    for (let i = 0; i < 5; i++) { const h = 0.17 + (i % 3) * 0.02; kut(0.13, h, 0.032, ['#23385c', '#8f2f2a', '#c98b2b', '#2f6d5e', '#6b4a78'][i], x, F + 1.275 + h / 2, b - 0.09 - i * 0.036); } }
  // rafta: sancakta yelkenli maketi, fener, deniz kabuğu; duvarda lambalar
  { const x = 2.13, y = RY + 0.03; koy(new THREE.SphereGeometry(0.05, 12, 8).scale(0.6, 0.55, 2.4), '#6b3d1e', x, y + 0.045, 1.05); sil(0.004, 0.004, 0.27, '#8a5730', x, y + 0.2, 1.05, 6); yuz((u, w) => [x, y + 0.08 + 0.2 * w * (1 - u), 1.055 + 0.1 * u], '#f6f2e6', 2, 2, [0, 0, 1]); yuz((u, w) => [x, y + 0.08 + 0.16 * w * (1 - u), 1.045 - 0.08 * u], '#e3d9c2', 2, 2, [0, 0, 1]);
    sil(0.045, 0.05, 0.02, '#b98d3c', x, y + 0.012, 2.6, 14); sil(0.034, 0.034, 0.1, '#ffdf9a', x, y + 0.07, 2.6, 14, 0, 0, 1.12); sil(0.02, 0.045, 0.035, '#b98d3c', x, y + 0.137, 2.6, 14); hal(0.03, 0.004, '#b98d3c', x, y + 0.17, 2.6); top(0.045, '#e9c9a8', x, y + 0.03, 3.4, 1, 0.7, 1.2); top(0.03, '#f2dcc6', x, y + 0.02, 3.52, 1, 0.7, 1.2);
    for (const k of [-1, 1]) for (const z of [0.9, 3.4]) { if (k < 0 && z < 1) continue; kut(0.02, 0.1, 0.06, '#b98d3c', k * 2.235, F + 1.46, z); sil(0.03, 0.045, 0.075, '#ffe9b8', k * 2.18, F + 1.49, z, 14, 0, 0, 1.12); } }
  // kıç duvarda: ıstaka askısı ve çerçeveli deniz haritası
  { const z = ZS - 0.03; for (const h of [0.62, 1.28]) kut(0.34, 0.035, 0.035, '#5d381d', -0.92, F + h, z); for (let i = 0; i < 4; i++) { const x = -1.04 + i * 0.08; sil(0.006, 0.013, 1.02, '#dcb67c', x, F + 1.08, z - 0.03, 8); sil(0.0135, 0.0145, 0.36, '#3a2015', x, F + 0.72, z - 0.03, 8); } kut(0.2, 0.17, 0.012, '#5d381d', -0.92, F + 0.4, z + 0.01);
    kut(0.74, 0.5, 0.024, '#5d381d', -1.72, F + 1.36, z + 0.012); yuz((u, w) => [-2.05 + 0.66 * u, F + 1.15 + 0.42 * w, z - 0.004], '#cfe3e2', 3, 3, [0, 0, 0]); const kara = (f, r) => yuz((u, w) => { const [a, b] = f(u, w); return [-2.05 + 0.66 * a, F + 1.15 + 0.42 * b, z - 0.006]; }, r, 10, 1, [0, 0, 0]);
    kara((u, w) => [u, 1 - w * (0.2 + 0.1 * Math.sin(u * 9) + 0.05 * Math.sin(u * 23))], '#e6d3a0'); kara((u, w) => [w * (0.13 + 0.05 * Math.sin(u * 11)), u * 0.7], '#e6d3a0'); for (const [a, b, r] of [[0.42, 0.45, 0.07], [0.62, 0.3, 0.05], [0.74, 0.56, 0.045], [0.5, 0.18, 0.035]]) kara((u, w) => [a + Math.cos(u * 6.29) * r * w, b + Math.sin(u * 6.29) * r * w * (1.3 + 0.3 * Math.sin(u * 19))], '#dcc48c');
    for (const [a, b] of [[0.86, 0.24]]) for (let i = 0; i < 4; i++) kara((u, w) => { const t = i * Math.PI / 2 + (u - 0.5) * (1 - w) * 0.9, q = 0.02 + w * 0.09; return [a + Math.cos(t) * q * 0.64, b + Math.sin(t) * q]; }, i % 2 ? '#23385c' : '#b4552f'); }
  // yangın tüpü, askıda can yelekleri ve muşamba
  sil(0.065, 0.065, 0.36, '#c4211b', 0.675, F + 0.62, ZO + 0.1, 18); top(0.065, '#c4211b', 0.675, F + 0.8, ZO + 0.1, 1, 0.6, 1); sil(0.02, 0.025, 0.06, '#26282a', 0.675, F + 0.86, ZO + 0.1, 10); kut(0.12, 0.02, 0.03, '#26282a', 0.695, F + 0.9, ZO + 0.1); kut(0.09, 0.12, 0.002, '#f2efe6', 0.675, F + 0.62, ZO + 0.166); kut(0.15, 0.03, 0.02, '#26282a', 0.675, F + 0.5, ZO + 0.05);
  kut(0.04, 0.07, 1.0, '#7a4a28', -2.22, -0.32, 0.12);
  for (let i = 0; i < 4; i++) { const z = -0.26 + i * 0.25, x = -2.25; sil(0.008, 0.008, 0.07, '#c9973f', x + 0.08, -0.32, z, 8, 0, 1.2); if (i < 3) { const r = i === 2 ? '#e8b51f' : '#e2571c'; for (const s of [-1, 1]) kut(0.07, 0.44, 0.085, r, x + 0.1, -0.6, z + s * 0.05); kut(0.06, 0.12, 0.15, r, x + 0.09, -0.43, z); if (i < 2) for (const h of [-0.55, -0.7]) kut(0.074, 0.022, 0.19, '#e9ecec', x + 0.1, h, z); else kut(0.075, 0.42, 0.2, r, x + 0.1, -0.86, z); } }
  // oyun masası: örtü, iki ıstaka, deste, taş yığını; altında iki tabure
  { const ilk = P.length, dx = SALON.kule[0] + 1.24, dz = SALON.kule[1] - 0.34;
  kut(0.54, 0.035, 0.96, '#8a5630', -1.24, F + 0.72, 0.12); kut(0.46, 0.008, 0.88, '#23684f', -1.24, F + 0.741, 0.12); for (const x of [-1.46, -1.02]) for (const z of [-0.3, 0.54]) kut(0.045, 0.7, 0.045, '#74451f', x, F + 0.35, z);
  for (const z of [-0.27, 0.51]) { kut(0.3, 0.02, 0.06, '#6d4020', -1.24, F + 0.755, z); kut(0.3, 0.05, 0.015, '#8d5a30', -1.24, F + 0.775, z + (z < 0 ? 0.03 : -0.03)); for (let i = 0; i < 9; i++) kut(0.026, 0.038, 0.01, i % 4 === 2 ? '#e9dfc3' : '#fbf6e4', -1.36 + i * 0.03, F + 0.784, z + (z < 0 ? 0.015 : -0.015)); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) kut(0.026, 0.024 + (i * 7 + j * 5) % 3 * 0.012, 0.036, '#f0e7cd', -1.36 + i * 0.03, F + 0.757 + (i * 7 + j * 5) % 3 * 0.006, 0.06 + j * 0.04);
  kut(0.06, 0.02, 0.088, '#f6f3ea', -1.13, F + 0.755, 0.1); kut(0.052, 0.002, 0.08, '#2d6bab', -1.13, F + 0.766, 0.1); kut(0.06, 0.002, 0.088, '#fdfcf7', -1.1, F + 0.747, -0.02); kut(0.02, 0.0025, 0.03, '#c5281f', -1.1, F + 0.7475, -0.02);
  for (const z of [-0.14, 0.38]) { sil(0.13, 0.13, 0.035, '#a8683a', -1.5, F + 0.44, z, 20); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) sil(0.013, 0.016, 0.43, '#74451f', -1.5 + a * 0.08, F + 0.215, z + b * 0.08, 8); }
  for (let i = ilk; i < P.length; i += 3) { P[i] += dx; P[i + 2] += dz; } }
  // merdiven dibinde paspas
  kut(0.55, 0.012, 0.36, '#7b2f26', INIS.orta, F + 0.006, INIS.son + 0.3); for (const s of [-1, 1]) kut(0.55, 0.013, 0.03, '#e0c27a', INIS.orta, F + 0.0065, INIS.son + 0.3 + s * 0.13);
  { const [x, z] = SALON.bilardo; kut(0.32, 0.02, 1.27, '#b98d3c', x, T - 0.012, z); kut(0.29, 0.04, 1.24, '#2f3b34', x, T - 0.03, z); koy(new THREE.BoxGeometry(0.22, 0.012, 1.15), '#fff3cf', x, T - 0.054, z, 0, 0, 0, 1.15); }
  { const x = SALON.dart[0]; sil(0.036, 0.05, 0.09, '#26282a', x, T - 0.045, ZS - 0.65, 14, -0.5); sil(0.036, 0.036, 0.01, '#fff3cf', x, T - 0.092, ZS - 0.626, 14, -0.5, 0, 1.15); }
  // iskele rafında kitaplar
  { const R = ['#8f2f2a', '#23385c', '#2f6d5e', '#c98b2b', '#6b4a78', '#b8b09a']; let z = 1.28; for (let i = 0; i < 17; i++) { const e = 0.025 + rnd() * 0.02, h = 0.16 + rnd() * 0.07; kut(0.13, h, e, R[(i * 5) % 6], -2.15, RY + 0.022 + h / 2, z + e / 2, 0, i % 7 === 6 ? 0.12 : 0); z += e + 0.003; } }
  // atış yerinde kilim
  { const x0 = SALON.dart[0] - 0.35, x1 = SALON.dart[0] + 0.35, z0 = 3.1, z1 = 4.7, a = 14, b = 32, R = ['#8f2f2a', '#e0c27a', '#23385c', '#f0e8d2']; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const u = Math.abs(i - (a - 1) / 2), w = Math.abs((j % 12) - 5.5), d = Math.floor((u + w) / 2), kn = i < 1 || i > a - 2 || j < 1 || j > b - 2, r = kn ? R[2] : i < 2 || i > a - 3 || j < 2 || j > b - 3 ? R[1] : R[[1, 2, 3, 0, 0, 1, 0, 2, 0][Math.min(8, d)]]; yuz((p, q) => [x0 + (x1 - x0) * (i + p) / a, F + 0.012, z0 + (z1 - z0) * (j + q) / b], r, 1, 1, [0, 0, z0]); } }

  // ---- ranza kamarası: sancakta iki katlı tek ranza
  en0 = KX; oda = 'y'; { cephe(-1, KX, KA, KB, F + 0.4, y1C, CAM); cephe(-1, KX, KA, KB, y1C, T, BEY); cephe(1, KX, KA, KB, F + 0.4, y1C, CAM); cephe(1, KX, KA, KB, y1C, T, BEY); perde(KB, -KX, KX, CAM, BEY, -1, [[-0.37, 0.49, F + 1.74]]); perde(KA, -KX, KX, CAM, BEY, 1); zeminTahta(-0.8, 0.8, BZ, KB, DOS); tavan(-KX, KX, KA, KB); lamba(0, -3.3); }
  const ORT = [['#8f2f2a', '#e0c27a', '#23385c'], ['#23385c', '#e9e2cf', '#8f2f2a'], ['#2f6d5e', '#e9e2cf', '#d98e2f'], ['#7a3a5c', '#e0c27a', '#2f6d5e']];
  [1].forEach((k, q) => {
    const x0 = 0.58, x1 = 1.38, xo = (x0 + x1) / 2, en2 = x1 - x0, z0 = KA + 0.06, z1 = KB - 0.05, zo = (z0 + z1) / 2, boy = z1 - z0;
    for (const z of [z1 - 0.02, -3.62]) kut(0.05, T - F, 0.05, '#7a4a28', k * (x0 + 0.005), (T + F) / 2, z); kut(en2, 0.5, 0.03, '#7a4a28', k * xo, F + 0.36, z1); kut(en2, 0.24, 0.03, '#7a4a28', k * xo, F + 1.2, z1); // dikmeler, baş ucu tahtaları
    for (const z of [-3.2, -2.88]) kut(0.03, 1.32, 0.035, '#8a5730', k * (x0 - 0.035), F + 0.68, z); for (let i = 1; i < 5; i++) sil(0.014, 0.014, 0.32, '#b07e51', k * (x0 - 0.035), F + 0.27 * i, -3.04, 8, Math.PI / 2); // üst yatağın merdiveni
    [0.4, 1.16].forEach((h, j) => {
      const y = F + h, [a, b, c] = ORT[q * 2 + j];
      kut(0.035, j ? 0.2 : 0.4, boy, '#8a5730', k * x0, j ? y : F + 0.2, zo); kut(en2, 0.03, boy, '#6b4022', k * xo, y - 0.05, zo);
      if (!j) for (const s of [-1, 1]) { kut(0.012, 0.24, boy / 2 - 0.12, '#9a663a', k * (x0 - 0.02), F + 0.2, zo + s * boy / 4); top(0.016, '#c9973f', k * (x0 - 0.034), F + 0.25, zo + s * boy / 4); }
      else kut(0.022, 0.08, 1.0, '#7a4a28', k * x0, y + 0.22, zo - 0.4);
      kut(en2 - 0.04, 0.12, boy - 0.05, '#efe9da', k * xo, y + 0.03, zo);
      // battaniye: hafif kabarık, kenarı sarkar, üstünde kilim şeritleri
      const bz0 = z0 + 0.05, bz1 = z1 - 0.62; yuz((u, w) => { const x = x0 - 0.012 + (en2 - 0.03) * w, z = bz0 + (bz1 - bz0) * u; return [k * x, y + 0.105 + 0.022 * Math.sin(w * Math.PI) + 0.006 * Math.sin(u * 17 + w * 5), z]; }, a, 14, 5, [0, 0.2, zo]);
      yuz((u, w) => [k * (x0 - 0.02), y + 0.105 - 0.15 * w, bz0 + (bz1 - bz0) * u], a, 10, 1, [0, y, zo]);
      for (const [s, r, e] of [[0.1, b, 0.05], [0.17, c, 0.03], [0.5, b, 0.03], [0.54, c, 0.06], [0.6, b, 0.03], [0.93, b, 0.05]]) yuz((u, w) => { const x = x0 - 0.013 + (en2 - 0.03) * w, z = bz0 + (bz1 - bz0) * s + e * u; return [k * x, y + 0.109 + 0.022 * Math.sin(w * Math.PI) + 0.006 * Math.sin(s * 17 + w * 5), z]; }, r, 1, 5, [0, 0.2, zo]);
      kut(en2 - 0.05, 0.03, 0.16, '#fbf8ef', k * xo, y + 0.105, bz1 + 0.05); top(0.2, '#fdfbf4', k * xo, y + 0.15, z1 - 0.3, 1.55, 0.36, 0.95); // çarşaf kıvrımı, yastık
      sil(0.03, 0.045, 0.06, '#c9973f', k * (x1 - 0.14), y + (j ? 0.46 : 0.5), z1 - 0.1, 14); top(0.028, '#ffe2a0', k * (x1 - 0.14), y + (j ? 0.42 : 0.46), z1 - 0.1, 1, 1, 1, 1.1);
    });
  });
  // iskelede: baş tarafta gardırop, yanında minderli oturak; ikisinin de önü dümdüz iner. Baş duvarda çerçeveli deniz resmi, üstünde lamba
  { const a = KB - 0.05, m = -3.5, y = F + 0.44; cephe(-1, 0.66, KA, m, F, T, CAM); yuz((u, w) => [-0.66 - 0.76 * u, F + (T - F) * w, m], '#a8764a', 3, 6, [0, -0.8, 0]); for (const [z, s] of [[-4.28, 1], [-3.77, -1]]) { kut(0.014, 1.36, 0.45, '#c8946a', -0.654, F + 1.0, z); kut(0.014, 0.1, 0.012, '#c9973f', -0.64, F + 1.0, z + s * 0.17); }
    cephe(-1, 0.78, m, a, F, F + 0.07, ['#3a2416']); cephe(-1, 0.72, m, a, F + 0.07, y - 0.02, CAM); kut(0.72, 0.03, a - m, '#7a4a28', -1.07, y - 0.015, (a + m) / 2); kut(0.012, 0.22, 0.6, '#c8946a', -0.714, F + 0.25, (a + m) / 2); kut(0.012, 0.014, 0.12, '#c9973f', -0.702, F + 0.32, (a + m) / 2);
    kut(0.66, 0.09, a - m - 0.04, '#27466b', -1.07, y + 0.045, (a + m) / 2); kut(0.09, 0.32, 0.4, '#e6dcc4', -1.32, y + 0.26, -2.86, 0, 0, 0.2); kut(0.09, 0.32, 0.4, '#b4552f', -1.32, y + 0.26, -3.27, 0, 0, 0.2);
    kut(0.03, 0.07, 0.7, '#7a4a28', -1.4, F + 1.5, -3.05); for (let i = 0; i < 3; i++) sil(0.008, 0.008, 0.06, '#c9973f', -1.37, F + 1.5, -3.3 + i * 0.25, 8, 0, 1.2); kut(0.06, 0.46, 0.2, '#e8b51f', -1.35, F + 1.24, -3.05); kut(0.05, 0.13, 0.19, '#23385c', -1.35, F + 1.42, -3.3);
    yuz((u, w) => [-0.66 + 1.24 * u, F + 0.24 * w, BZ], '#9a663a', 6, 2, [0, 0, 0]); zeminTahta(-0.66, 0.6, KA, BZ, DOS, F + 0.24); kut(1.24, 0.03, 0.05, '#7a4a28', -0.04, F + 0.235, BZ + 0.005);
    kut(1.3, 0.24, 0.34, '#a8764a', -0.03, F + 0.35, KA + 0.17); kut(1.32, 0.028, 0.37, '#7a4a28', -0.03, F + 0.48, KA + 0.18); for (const x of [-0.34, 0.28]) { kut(0.5, 0.16, 0.012, '#c8946a', x, F + 0.355, KA + 0.343); kut(0.1, 0.014, 0.012, '#c9973f', x, F + 0.38, KA + 0.352); } }
  const ilk2 = P.length;
  kut(0.66, 0.46, 0.025, '#7a4a28', 0, F + 1.28, 7 - 0.016); yuz((u, w) => [-0.29 + 0.58 * u, F + 1.29 + 0.18 * w, 7 - 0.031], '#a9cfe0', 4, 2, [0, -0.5, 4]); yuz((u, w) => [-0.29 + 0.58 * u, F + 1.09 + 0.2 * w, 7 - 0.031], '#2f7396', 4, 2, [0, -0.5, 4]);
  yuz((u, w) => [-0.29 + 0.3 * u, F + 1.29 + (0.09 * Math.sin(u * Math.PI)) * w, 7 - 0.032], '#7d8f63', 6, 1, [0, -0.5, 4]); kut(0.16, 0.025, 0.004, '#8f2f2a', 0.1, F + 1.24, 7 - 0.034); yuz((u, w) => [0.09 + 0.1 * u * (1 - w), F + 1.26 + 0.14 * w, 7 - 0.034], '#f6f2e6', 1, 1, [0, -0.5, 4]);
  for (let i = ilk2; i < P.length; i += 3) { P[i] = P[i] * 1.15 - 0.03; P[i + 1] = F + 1.22 + (P[i + 1] - F - 1.28) * 1.15; P[i + 2] = KA + 7 - P[i + 2]; }
  sil(0.012, 0.012, 0.16, '#b98d3c', -0.03, F + 1.56, KA + 0.08, 8, Math.PI / 2); sil(0.03, 0.05, 0.06, '#ffe9b8', -0.03, F + 1.53, KA + 0.15, 14, 0, 0, 1.12);

  // ---- mescit: kapısı salonun kıçında; yerde halı, duvarda raf ve kandil
  { en0 = 1.5; oda = 's'; const ME = F + MESCIT_EK, A = MESCIT.on, B = MESCIT.arka, icS = [0, -0.8, (A + B) / 2], YS = ['#d9b98a', '#d2b081', '#dfc094', '#cfac7c'], KR = ['#f3eddd', '#eee7d4', '#f6f1e3', '#ebe3ce'];
    // duvardan duvara halı
    for (let i = 0; i < 12; i++) yuz((u, w) => [-1.12 + 2.24 * (i + u) / 12, ME + 0.006, A - 0.06 + (6.75 - A + 0.06) * w], i % 2 ? '#1d5a53' : '#1a534c', 1, 8, icS);
    yuz((u, w) => [-1.12 + 2.24 * u, ME + 0.009, A + 0.03 + 0.05 * w], '#c9a557', 8, 1, icS);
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
    sil(0.055, 0.055, 0.6, '#23385c', -1.32, F + 0.61, 6.86, 16, 0.05); hal(0.056, 0.008, '#d9b25a', -1.32, F + 0.47, 6.853, Math.PI / 2); hal(0.056, 0.008, '#d9b25a', -1.32, F + 0.75, 6.867, Math.PI / 2);
    const a = ZS + 0.06; for (const k of [-1, 1]) { cephe(k, 1.12, a, 6.75, F, F + 0.28, YS); cephe(k, 1.5, a, B, F + 0.28, y1C, YS); cephe(k, 1.5, a, B, y1C, T, KR); kut(0.4, 0.03, B - a, '#7a4a28', k * 1.31, F + 0.285, (a + B) / 2); } yuz((u, w) => [-1.12 + 2.24 * u, F + 0.28 * w, 6.75], '#d2b081', 8, 2, [0, 0, 6]); kut(2.24, 0.03, B - 6.74, '#7a4a28', 0, F + 0.285, (B + 6.74) / 2); perde(a, -1.52, 1.52, YS, KR, 1, [[SALON.kapi[0], SALON.kapi[1], F + MESCIT.ust]]); perde(B, -1.52, 1.52, YS, KR, -1); tavan(-1.52, 1.52, a, B); zeminTahta(-1.14, 1.14, a, 6.76, DOS, ME); kut(0.92, MESCIT_EK, 0.03, '#7a4a28', 0, F + MESCIT_EK / 2, a - 0.012); }
  en0 = 2.25;

  // hiçbir parça gövdenin dışına taşmaz
  for (let i = 0; i < P.length; i += 3) { let e = kesitS((P[i + 2] - BAS) / (KIC - BAS), P[i + 1]) - 0.05; if (e < 0.03) e = 0.03; if (Math.abs(P[i]) > e) P[i] = Math.sign(P[i]) * e; }
  // ambar ağzından uzaktan görülebilen yüzler öne alınır: ağzın dibinde değilken yalnız onlar çizilir
  const on = [], son = []; for (let i = 0; i < I.length; i += 3) { let a = 9, b = -9, c = 9, d = -9; for (let k = 0; k < 3; k++) { const x = P[I[i + k] * 3], z = P[I[i + k] * 3 + 2]; a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, z); d = Math.max(d, z); } (b > INIS.x0 - PAY[0] && a < INIS.x1 + 1 && d > INIS.ust - PAY[1] && c < INIS.alt + PAY[2] ? on : son).push(I[i], I[i + 1], I[i + 2]); }
  const YAKIN = on.length; for (const t of [on, son]) for (let i = 0; i < t.length; i++) I[(t === on ? 0 : YAKIN) + i] = t[i];
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); geo.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1)); geo.computeBoundingSphere();
  const ag = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); ag.name = 'altkat'; ag.matrixAutoUpdate = false; tekne.add(ag); const mescit = mescitKur(ag);
  // yalnız ambar ağzına yakınken ya da alt kattayken çizilir
  return { ag, goster(x, z, kat, h = 0) { mescit.guncelle(kat === -1 && z > 1.2, h); const u = kat === -1 ? 0 : Math.hypot(x - INIS.orta, z + 1.5); ag.visible = u < 9; geo.setDrawRange(0, u < (z < INIS.ust ? 6 : 3) && kat !== 1 ? Infinity : YAKIN); }, yakin: YAKIN };
}