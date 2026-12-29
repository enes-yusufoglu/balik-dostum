// Üst katın eşyası: sedir ve kilim minderler, çay masası, tabureler, dürbün, saksılar, fener ipi, kürekler.
// Ayrı ağ açmaz: donat.js'in iki ağına katılır. Ölçüler tekne.js UST ve UST_ESYA ile aynıdır.
import * as THREE from 'three';
import { UST } from './tekne.js';

const Z = UST.y;
export function ustKat(Y, yuzey, tema = 0) { // tema: 0 geleneksel, 1 denizci, 2 sade
  // yerdeki kilim
  Y.push(yuzey(['kilim', 'haliD', 'hasir'][tema], 1, 14, (u, v) => [-0.75 + 1.75 * u, Z + 0.012 + Math.max(0, Math.sin(v * 21)) * 0.003, -0.95 + 2.1 * v]));
  // sedirin oturma minderi: dört parça; sırt yastıkları kabarık
  const yastik = (ad, x, y, z, en, boy, kal, yat) => { for (const yuz of [-1, 1]) Y.push(yuzey([ad, 'cizgi', 'keten'][tema], 5, 5, (u, v) => {
    const k = yuz * kal * (1 - (2 * u - 1) ** 6) * (1 - (2 * v - 1) ** 6), a = (0.5 - v) * en, b = (yuz > 0 ? u - 0.5 : 0.5 - u) * boy;
    return [x + a * Math.cos(yat) - k * Math.sin(yat), y + a * Math.sin(yat) + k * Math.cos(yat), z + b];
  })); };
  for (let i = 0; i < 4; i++) {
    const z = -0.91 + i * 0.675;
    yastik(i % 2 ? 'minder2' : 'minder', 1.36, Z + 0.43, z, 0.44, 0.66, 0.045, 0);
    yastik(i % 2 ? 'minder' : 'minder2', 1.54, Z + 0.64, z + 0.02, 0.36, 0.5, 0.06, 1.35);
  }
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { // kıç sofası
    const z = 2.67 + i * 0.63;
    yastik((i + (k > 0)) % 2 ? 'minder2' : 'minder', k * 1.36, Z + 0.43, z, 0.44, 0.61, 0.045, 0);
    yastik((i + (k > 0)) % 2 ? 'minder' : 'minder2', k * 1.54, Z + 0.64, z, 0.36, 0.5, 0.06, k * 1.35);
  }
  // direkten arka direklere uzanan fener ipi
  const ip = (k, t) => [k * 1.62 * t, 5.0 + (4.86 - 5.0) * t - Math.sin(t * Math.PI) * 0.17, -5.9 + 4.08 * t], ampul = [];
  for (const k of [-1, 1]) for (let i = 1; i < 9; i++) { const q = ip(k, i / 9); ampul.push([q[0], q[1] - 0.035, q[2]]); }
  for (const k of [-1, 1]) for (let i = 0; i < 10; i++) ampul.push([k * 1.57, UST.cati - 0.2, -1.6 + i * 0.66]); // sofanın kirişleri boyunca
  return {
    ampul,
    kur(u, { kut, sil, top, hal, saksi }) {
      for (const k of [-1, 1]) for (let i = 0; i < 14; i++) u.boru(ip(k, i / 14), ip(k, (i + 1) / 14), 4, 0.006, '#e8e0c8');
      // denizci: iki ipte ampullerin arasına işaret flamaları
      if (tema === 1) for (const k of [-1, 1]) for (let i = 1; i < 9; i++) { const a = ip(k, (i + 0.25) / 9), b = ip(k, (i + 0.75) / 9), o = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.2, (a[2] + b[2]) / 2]; u.ucgen([...a, ...b, ...o], ['#1d3f66', '#f4f0e4', '#c8382c', '#f2c230'][(i + (k > 0 ? 2 : 0)) % 4]); }
      // çay masası: yuvarlak bakır tepsi, tahta ayak; demlik, bardaklar, lokumluk
      const [mx, mz] = [0.59, 0.1];
      sil(0.03, 0.05, 0.4, '#6b3d1e', mx, Z + 0.21, mz, 12); sil(0.17, 0.2, 0.035, '#6b3d1e', mx, Z + 0.02, mz, 18);
      sil(0.315, 0.3, 0.02, '#b06a34', mx, Z + 0.425, mz, 32); hal(0.308, 0.012, '#c98a4a', mx, Z + 0.438, mz, Math.PI / 2, 0, 20);
      sil(0.075, 0.09, 0.1, '#c0c6c9', mx - 0.05, Z + 0.487, mz + 0.04, 18); sil(0.045, 0.075, 0.02, '#d5dadc', mx - 0.05, Z + 0.546, mz + 0.04, 18); sil(0.05, 0.058, 0.07, '#8f2f1c', mx - 0.05, Z + 0.59, mz + 0.04, 16); top(0.013, '#3a1c0a', mx - 0.05, Z + 0.64, mz + 0.04, 8, 6);
      hal(0.035, 0.007, '#3a1c0a', mx + 0.045, Z + 0.52, mz + 0.04, 0, 0, 12); u.boru([mx - 0.12, Z + 0.49, mz + 0.04], [mx - 0.17, Z + 0.55, mz + 0.04], 7, 0.01, '#c0c6c9');
      for (const [a, r] of [[0.7, 0.2], [2.4, 0.21], [4.4, 0.2]]) { const x = mx + Math.cos(a) * r, z = mz + Math.sin(a) * r; sil(0.042, 0.03, 0.007, '#f3efe4', x, Z + 0.44, z, 16); sil(0.021, 0.017, 0.05, '#a8391a', x, Z + 0.468, z, 12); sil(0.023, 0.021, 0.014, '#e9e3d8', x, Z + 0.499, z, 12); }
      sil(0.06, 0.035, 0.03, '#f3efe4', mx + 0.03, Z + 0.45, mz - 0.13, 16); for (let i = 0; i < 6; i++) kut(0.022, 0.018, 0.022, ['#f2c4cf', '#f4efe0', '#c7d8a4'][i % 3], mx + 0.03 + Math.cos(i * 1.05) * 0.028, Z + 0.474, mz - 0.13 + Math.sin(i * 1.05) * 0.028, i);
      // kıç sofasının alçak masası: üstünde meyve tabağı
      sil(0.035, 0.05, 0.38, '#6b3d1e', 0, Z + 0.2, 3.3, 12); sil(0.17, 0.2, 0.035, '#6b3d1e', 0, Z + 0.02, 3.3, 18); sil(0.33, 0.32, 0.03, '#8f5a30', 0, Z + 0.405, 3.3, 28);
      sil(0.12, 0.07, 0.035, '#f3efe4', 0.05, Z + 0.437, 3.27, 18); for (let i = 0; i < 6; i++) top(0.034, ['#d8492f', '#e8a02c', '#8fb03c'][i % 3], 0.05 + Math.cos(i * 1.05) * 0.06, Z + 0.475, 3.27 + Math.sin(i * 1.05) * 0.06, 9, 7);
      // hasır oturaklı alçak tabureler
      for (const [x, z] of [[-0.01, 0.65], [-0.05, -0.45]]) {
        for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; u.boru([x + Math.cos(a) * 0.17, Z, z + Math.sin(a) * 0.17], [x + Math.cos(a) * 0.145, Z + 0.33, z + Math.sin(a) * 0.145], 7, 0.014, '#7a4a26'); const b = a + Math.PI / 2; for (const h of [0.1, 0.2]) u.boru([x + Math.cos(a) * 0.16, Z + h, z + Math.sin(a) * 0.16], [x + Math.cos(b) * 0.16, Z + h, z + Math.sin(b) * 0.16], 6, 0.008, '#8a5a33'); }
        sil(0.165, 0.165, 0.035, '#d8bd80', x, Z + 0.335, z, 20); for (let i = 2; i < 5; i += 2) hal(0.035 * i, 0.006, i % 2 ? '#c5a661' : '#e4cd98', x, Z + 0.354, z, Math.PI / 2, 0, 18);
      }
      // pirinç dürbün, üç ayaklı
      const [dx, dz] = [-0.95, -5.3]; for (let i = 0; i < 3; i++) { const a = 0.5 + i * Math.PI * 2 / 3; u.boru([dx + Math.cos(a) * 0.2, Z, dz + Math.sin(a) * 0.2], [dx, Z + 1.12, dz], 7, 0.014, '#7a4a26'); }
      sil(0.03, 0.03, 0.08, '#a8782c', dx, Z + 1.14, dz, 12);
      { const p = (t) => [dx - 0.3 * t, Z + 1.2 + 0.03 * t, dz - 0.36 * t]; u.boru(p(-0.6), p(-0.1), 12, 0.026, '#b98a35'); u.boru(p(-0.1), p(0.45), 12, 0.033, '#8a4a22'); u.boru(p(0.45), p(0.95), 14, 0.041, '#b98a35'); u.boru(p(0.92), p(0.97), 14, 0.046, '#8a5f20'); u.boru(p(-0.64), p(-0.58), 12, 0.03, '#8a5f20'); }
      saksi(-1.4, Z, 4.42, [['#d42a3a', '#e8495a'], ['#f3f0ea', '#dfe8f2'], null][tema], ['#c8452f', '#1d3f66', '#b9a888'][tema]); saksi(1.4, Z, 4.42, [['#f3f0ea', '#f0b7c4'], ['#f3f0ea', '#dfe8f2'], null][tema], ['#2f6f9a', '#f0ece0', '#b9a888'][tema]);
      // kürek ve kakıç, sancak küpeştesinin dışında asılı
      u.boru([2.65, Z + 0.52, -4.6], [2.65, Z + 0.52, -2.2], 7, 0.02, '#c89a5e'); kut(0.02, 0.15, 0.55, '#d8492f', 2.65, Z + 0.52, -4.8); u.boru([2.65, Z + 0.38, -4.5], [2.65, Z + 0.38, -2.1], 7, 0.017, '#b98a55'); kut(0.02, 0.05, 0.12, '#8c959b', 2.65, Z + 0.38, -4.55);
    },
  };
}
