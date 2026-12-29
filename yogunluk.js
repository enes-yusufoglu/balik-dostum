// Haritadaki balık yoğunluğu: seçilen türün nerede bol olabileceği. Tek tek sürülerin yerini söylemez, yalnız olasılığı gösterir.
// Yalnız harita açıkken ve bir tür seçilince hesaplanır; sonuç mera ve mevsim değişene kadar saklanır.
export const HUCRE = 46;
// bir yerdeki sürü sıklığı, balik.js'deki dizilişin aynısı: noktalar, aradaki boş su, çiftliğin çevresi
export function siklik(mera, kafesler, X, Z) {
  let d = 0; const m = Math.hypot(X, Z), u = Math.min(1.1, Math.max(0.02, (m - 12) / 240));
  for (const n of mera.noktalar) { const k = Math.hypot(X - n.x, Z - n.z) / n.r; if (k < 1.25) d += (n.ciftlik ? 10 : 6) / (Math.PI * n.r * n.r) * Math.min(1, (1.25 - k) / 0.45); }
  d += 0.222 * Math.cbrt(u) / (6.283 * Math.max(20, m));
  for (const [x, z] of kafesler) { const k = Math.hypot(X - x, Z - z), v = Math.max(0.03, (k - 12) / 95); if (k < 24) d += 0.0088 * Math.min(1, (24 - k) / 8); if (v < 1) d += 22 / kafesler.length * 0.667 / Math.cbrt(v) / 95 / (6.283 * Math.max(12, k)) * Math.min(1, (1 - v) * 4); }
  return d;
}
export function yogunlukHesapla({ mera, kafesler, turler, pay, kara, gen }) {
  const n = HUCRE, alan = Object.fromEntries(turler.map((k) => [k, new Float32Array(n * n)])), toplam = {}, p = new Float32Array(turler.length);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const X = ((i + 0.5) / n * 2 - 1) * gen, Z = ((j + 0.5) / n * 2 - 1) * gen; if (kara.some((e) => Math.hypot(X - e[0], Z - e[1]) < e[2])) continue;
    let t = 0; turler.forEach((k, q) => { p[q] = pay(k, X, Z); t += p[q]; }); if (!t) continue;
    const s = siklik(mera, kafesler, X, Z); turler.forEach((k, q) => { const v = s * p[q] / t; alan[k][j * n + i] = v; toplam[k] = (toplam[k] ?? 0) + v; });
  }
  const sira = turler.filter((k) => toplam[k] > 0).sort((a, b) => toplam[b] - toplam[a]);
  return { n, gen, alan, toplam, sira, en: Object.fromEntries(sira.map((k) => [k, [...alan[k]].sort((a, b) => b - a)[9]])) };
}
// 0-1: türün bu meradaki en bol yerine göre
export const yogunYer = (y, k, X, Z) => { const n = y.n, i = Math.floor((X / y.gen + 1) / 2 * n), j = Math.floor((Z / y.gen + 1) / 2 * n); return i < 0 || j < 0 || i >= n || j >= n || !y.en[k] ? 0 : Math.min(1, (y.alan[k][j * n + i] / y.en[k]) ** 0.5); };
export const yogunAd = (v) => (v > 0.72 ? 'çok bol' : v > 0.48 ? 'bol' : v > 0.28 ? 'arada çıkar' : 'az');
const RENK = [[0.1, 40, 120, 190, 0], [0.28, 40, 170, 180, 90], [0.5, 120, 210, 90, 130], [0.68, 255, 205, 70, 170], [0.84, 255, 130, 40, 200], [1, 240, 50, 35, 225]];
export function yogunResim(y, k) {
  const t = Object.assign(document.createElement('canvas'), { width: y.n, height: y.n }), c = t.getContext('2d'), r = c.createImageData(y.n, y.n), en = y.en[k] || 1;
  y.alan[k]?.forEach((d, i) => { const v = Math.min(1, (d / en) ** 0.5); let q = 1; while (q < RENK.length - 1 && v > RENK[q][0]) q++; const a = RENK[q - 1], b = RENK[q], u = Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0]))); for (let e = 0; e < 4; e++) r.data[i * 4 + e] = a[e + 1] + (b[e + 1] - a[e + 1]) * u; });
  c.putImageData(r, 0, 0); return t;
}
