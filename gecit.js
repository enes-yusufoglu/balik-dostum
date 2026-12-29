// Geçen sürüler: kolyoz, istavrit, palamut, lüfer. Saati, yeri ve yolu ortak saatten çıkar; odadaki herkes aynısını görür, ağdan bir şey gitmez.
// Bir sürü açıktan gelir, bir noktada birkaç dakika oyalanır, sonra yoluna gider.
import { oyunAn } from './saat.js';
const DILIM = 40 * 60e3, SAAT = 3600e3; // oyun saatiyle 40 dakika, gerçekte 10
// günün hangi saatinde ne kadar gezer: sabah, gündüz, akşam, gece
const GEZER = { kolyoz: [1, 0.15, 1, 0.1], istavrit: [0.4, 0.1, 1, 0.9], palamut: [1.6, 1, 1.2, 0], lufer: [1, 0.2, 2, 1.4] };
const BOL = [[0.9, 0.55], [0.32, 0.08], [0.95, 0.65], [0.5, 0.2]];
export const dilimVakti = (s) => (s >= 5 && s < 9 ? 0 : s >= 9 && s < 16.5 ? 1 : s >= 16.5 && s < 21 ? 2 : 3);
const yumusak = (v) => v * v * (3 - 2 * v);
const sakla = { an: '', l: [] };
// `goc`: mevsim katsayısı, `tohum`: aynı girdiden aynı sayıları veren üreteç
export function gecitler(meraId, mera, goc, tohum, an = oyunAn()) {
  const d = Math.floor(an / DILIM), ad = meraId + d; if (sakla.an === ad) return sakla.l;
  const z = tohum(meraId, d, 'gecit'), v = dilimVakti((d * DILIM / SAAT + 0.33) % 24), l = [], turler = Object.keys(GEZER), yerler = [];
  const pay = turler.map((k) => Math.max(mera.balik[k] ?? 0, mera.kafes?.[k] ?? 0) * goc(k) * GEZER[k][v] * (k === 'palamut' ? 2.5 : k === 'istavrit' ? 0.6 : k === 'kolyoz' ? 1.4 : 1)), top = pay.reduce((a, b) => a + b, 0);
  for (let i = 0; i < 2; i++) {
    const r = Array.from({ length: 9 }, z); if (r[0] > BOL[v][i] || top < 0.4) continue;
    let s = r[1] * top, k = 0; while (k < pay.length - 1 && (s -= pay[k]) > 0) k++;
    let q = Math.floor(r[2] * mera.noktalar.length); if (yerler.includes(q)) q = (q + 1) % mera.noktalar.length; yerler.push(q);
    const n = mera.noktalar[q], a = r[3] * 6.283, m = r[4] * n.r * 0.5, bas = 0.02 + r[5] * 0.2, kal = 0.34 + r[6] * 0.24;
    l.push({ no: 3e5 + (d % 9000) * 10 + i, id: turler[k], nokta: n, x: n.x + Math.cos(a) * m, z: n.z + Math.sin(a) * m, yon: r[7] * 6.283, sapma: (r[8] - 0.5) * 1.6, bas: (d + bas) * DILIM, gel: 0.13 * DILIM, kal: kal * DILIM, son: (d + bas + 0.26 + kal) * DILIM, sans: r[8] });
  }
  sakla.an = ad; return (sakla.l = l);
}
const UZAK = 115;
export function gecitYeri(g, an = oyunAn()) {
  const t = an - g.bas; if (t < 0 || an > g.son) return null;
  const gir = t < g.gel, cik = t > g.gel + g.kal, u = gir ? 1 - yumusak(t / g.gel) : cik ? yumusak((t - g.gel - g.kal) / g.gel) : 0, y = gir ? g.yon + Math.PI : g.yon + g.sapma, w = (t / 45000 + g.yon) % 6.283;
  return { x: g.x + Math.cos(y) * u * UZAK + Math.cos(w) * 7 * (1 - u), z: g.z + Math.sin(y) * u * UZAK + Math.sin(w) * 7 * (1 - u), oyalanir: !gir && !cik };
}
// haritaya çizilecek yol
export const gecitYolu = (g) => [[g.x + Math.cos(g.yon + Math.PI) * UZAK, g.z + Math.sin(g.yon + Math.PI) * UZAK], [g.x, g.z], [g.x + Math.cos(g.yon + g.sapma) * UZAK, g.z + Math.sin(g.yon + g.sapma) * UZAK]];
