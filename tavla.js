// Tavla kuralları (düz tavla). Durum düz veridir; zar da durumdaki tohumdan gelir, aynı hamleyi uygulayan herkes aynı sonuca varır.
// h: 24 hane, artı 0. oyuncunun, eksi 1. oyuncunun pul sayısı. 0. oyuncu 23'ten 0'a iner, 1. oyuncu 0'dan 23'e çıkar.
export const HEDEF = 5;
const DIZ = [[23, 2], [12, 5], [7, 3], [5, 5]];
const zarla = (d) => { d.z = (Math.imul(d.z, 1103515245) + 12345) >>> 0; let t = d.z; t ^= t >>> 15; t = Math.imul(t, 0x2c1b3c6d) >>> 0; t ^= t >>> 12; return 1 + ((t >>> 0) % 6); };
const at = (d) => { const a = zarla(d), b = zarla(d); d.zr = [a, b]; d.kl = a === b ? [a, a, a, a] : [a, b]; };
export const yon = (s) => (s ? 1 : -1), pul = (d, s, i) => Math.max(0, d.h[i] * (s ? -1 : 1));
const ev = (s, i) => (s ? i >= 18 : i <= 5);

export function yeni(k, p, bas, ras = Math.random) {
  const d = { o: 'tavla', n: 0, k, p, s: bas & 1, bas: bas & 1, h: Array(24).fill(0), kr: [0, 0], tp: [0, 0], z: Math.floor(ras() * 4e9) >>> 0, zr: [], kl: [], dst: [], e: k.map(() => []), f: 0, w: -1 };
  for (const [i, n] of DIZ) { d.h[i] += n; d.h[23 - i] -= n; } at(d); return d;
}
const hepsiEvde = (d, s) => { if (d.kr[s]) return false; for (let i = 0; i < 24; i++) if (pul(d, s, i) && !ev(s, i)) return false; return true; };
// tek zarla tek pul: nereden (-1 kırık) nereye (24 toplama); olmazsa null
export function hedef(d, s, nr, z) {
  if (d.kr[s] && nr !== -1) return null; if (nr === -1 ? !d.kr[s] : !pul(d, s, nr)) return null;
  const v = nr === -1 ? (s ? z - 1 : 24 - z) : nr + yon(s) * z;
  if (v >= 0 && v < 24) return pul(d, 1 - s, v) > 1 ? null : v;
  if (!hepsiEvde(d, s)) return null; const uz = s ? 24 - nr : nr + 1; if (uz === z) return 24;
  for (let i = 0; i < 24; i++) if (pul(d, s, i) && (s ? 24 - i : i + 1) > uz) return null; // büyük zar ancak en geridekini toplar
  return 24;
}
const zarlar = (d) => [...new Set(d.kl)];
export function hamleler(d) { const l = [], s = d.s; for (const z of zarlar(d)) for (const nr of d.kr[s] ? [-1] : [...Array(24).keys()]) { const v = hedef(d, s, nr, z); if (v !== null) l.push([nr, z, v]); } return l; }
const kopya = (d) => ({ s: d.s, h: d.h.slice(), kr: d.kr.slice(), tp: d.tp.slice(), kl: d.kl.slice() });
function yap(d, nr, z) { const s = d.s, i = s ? -1 : 1, v = hedef(d, s, nr, z); let kir = false; if (nr === -1) d.kr[s]--; else d.h[nr] -= i; if (v === 24) d.tp[s]++; else { if (pul(d, 1 - s, v) === 1) { d.h[v] = 0; d.kr[1 - s]++; kir = true; } d.h[v] += i; } d.kl.splice(d.kl.indexOf(z), 1); return { v, kir }; }
// zarın en çoğu oynanır: kalan zarlarla en fazla kaç hamle çıkar
export function enCok(d, sinir = 4) { if (!d.kl.length || !sinir) return 0; let en = 0; const gor = new Set(); for (const [nr, z] of hamleler(d)) { const a = nr * 7 + z; if (gor.has(a)) continue; gor.add(a); const q = kopya(d); yap(q, nr, z); en = Math.max(en, 1 + enCok(q, sinir - 1)); if (en === Math.min(d.kl.length, sinir)) break; } return en; }
export function gecerliler(d) {
  if (d.f) return []; const l = hamleler(d); if (l.length < 2 || d.kl.length < 2 || d.kl[0] === d.kl[1]) return l; const en = enCok(d);
  const iyi = l.filter(([nr, z]) => { const q = kopya(d); yap(q, nr, z); return 1 + enCok(q) >= en; });
  if (en === 1) { const b = Math.max(...iyi.map((x) => x[1])); return iyi.filter((x) => x[1] === b); } return iyi; // yalnız biri oynanıyorsa büyüğü
}
const sirayaGec = (d) => { d.s = 1 - d.s; at(d); };
// m: [nereden, zar] ya da ['g'] (oynayacak hamle yok)
export function uygula(d, m) {
  if (d.f || !Array.isArray(m)) return null; const k = d.s;
  if (m[0] === 'g') { if (gecerliler(d).length) return null; const ol = { t: 'gec', k, zr: d.zr }; d.n++; sirayaGec(d); return ol; }
  const [nr, z] = m; if (!Number.isInteger(nr) || !Number.isInteger(z) || !gecerliler(d).some((x) => x[0] === nr && x[1] === z)) return null;
  const { v, kir } = yap(d, nr, z), ol = { t: v === 24 ? 'topla' : kir ? 'kir' : 'git', k, a: nr, b: v }; d.n++;
  if (d.tp[k] === 15) { const mars = !d.tp[1 - k]; d.f = 1; ol.bitti = true; ol.mars = mars; d.mars = mars ? 1 : 0; d.kz = k; d.p = d.p.map((x, i) => x + (i === k ? (mars ? 2 : 1) : 0)); if (d.p[k] >= HEDEF) d.w = k; return ol; }
  if (!d.kl.length) sirayaGec(d); return ol;
}
export function gecerliDurum(d, tam) {
  if (d.k.length !== 2 || !Array.isArray(d.h) || d.h.length !== 24 || !d.h.every((x) => tam(x, -15, 15)) || ![d.kr, d.tp].every((l) => Array.isArray(l) && l.length === 2 && l.every((x) => tam(x, 0, 15))) || !tam(d.z, 0, 4294967295) || !Array.isArray(d.zr) || d.zr.length !== 2 || !d.zr.every((x) => tam(x, 1, 6)) || !Array.isArray(d.kl) || d.kl.length > 4 || !d.kl.every((x) => tam(x, 1, 6))) return false;
  return [0, 1].every((s) => d.h.reduce((t, x) => t + Math.max(0, s ? -x : x), 0) + d.kr[s] + d.tp[s] === 15);
}
// ---- bilgisayar: bu zarla çıkabilecek dizilişleri puanlar, en iyisine giden ilk hamleyi seçer
function puan(d, s) {
  const r = 1 - s; let p = d.tp[s] * 14 + d.kr[r] * 26 - d.kr[s] * 30, dizi = 0; const yol = (t, i) => (t ? 24 - i : i + 1);
  const temas = (() => { let a = -1, b = -1; for (let i = 0; i < 24; i++) { if (pul(d, s, i)) a = Math.max(a, yol(s, i)); if (pul(d, r, i)) b = Math.max(b, yol(r, i)); } return a + b > 24 || d.kr[0] || d.kr[1]; })();
  for (let i = 0; i < 24; i++) {
    const n = pul(d, s, i), y = yol(s, i); p -= n * y * (temas ? 0.42 : 0.9); if (n >= 2) { dizi++; p += (y <= 6 ? 5.5 : y <= 12 ? 3.5 : 2) + dizi * 1.6; if (n > 4) p -= (n - 4) * 1.4; } else dizi = 0;
    if (n === 1 && temas) { let ihtimal = 0; if (d.kr[r]) ihtimal += 0.3; for (let u = 1; u <= 11; u++) { const j = i + (s ? 1 : -1) * u; if (j >= 0 && j < 24 && pul(d, r, j)) ihtimal += u <= 6 ? 0.36 : 0.09; } p -= Math.min(1, ihtimal) * (4 + (25 - y) * 0.75); }
  }
  return p;
}
export function bot(d, k, ras = Math.random) {
  const l = gecerliler(d); if (!l.length) return ['g']; let en = -1e9, sec = l[0];
  const gor = new Map(); const ara = (q) => { const a = q.h.join() + q.kr + q.kl; if (gor.has(a)) return gor.get(a); let b = -1e9; if (gor.size < 1500) for (const [nr, z] of q.kl.length ? hamleler(q) : []) { const c = kopya(q); yap(c, nr, z); b = Math.max(b, ara(c)); } if (b === -1e9) b = puan(q, k); gor.set(a, b); return b; };
  for (const [nr, z] of l) { const q = kopya(d); yap(q, nr, z); const u = ara(q) + ras() * 1.2; if (u > en) { en = u; sec = [nr, z]; } } return [sec[0], sec[1]];
}
