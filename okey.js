// Okey kuralları. Taş 0–103: çift sayılı kopyalar, renk = (t >> 1) / 13, sayı = (t >> 1) % 13 (0 = 1). 104, 105 sahte okey.
// Dizilişi oyuncu kendi ıstakasında yapar; bitip bitmediğine burası bakar.
import { kar } from './pisti.js';
export const renk = (t) => Math.floor((t >> 1) / 13), sayi = (t) => (t >> 1) % 13;
export const okeyi = (d) => [renk(d.gs), (sayi(d.gs) + 1) % 13];
// taşın bu eldeki değeri: [renk, sayı] ya da gerçek okeyse null
export const deger = (d, t) => { const [r, s] = okeyi(d); if (t >= 104) return [r, s]; return renk(t) === r && sayi(t) === s ? null : [renk(t), sayi(t)]; };

export function yeni(k, p, bas, ras = Math.random) {
  const dst = kar([...Array(106).keys()], ras); let i = dst.length - 1; while (dst[i] >= 104) i--; const [gs] = dst.splice(i, 1);
  const s = bas % 4, e = [0, 1, 2, 3].map((x) => dst.splice(-(x === s ? 15 : 14))); return { o: 'okey', n: 0, k, p, s, bas: s, a: 0, dst, e, at: [[], [], [], []], gs, f: 0, w: -1, bt: -1 };
}
// en çok taşı kapsayan perler. Döner: { sayi, per: [[taş…]…], acik: [taş…] }
export function diz(d, taslar) {
  const kume = {}, okeyler = []; for (const t of taslar) { const v = deger(d, t); if (!v) okeyler.push(t); else (kume[v[0] * 13 + v[1]] ??= []).push(t); }
  const C = new Uint8Array(52); for (const i in kume) C[i] = kume[i].length; const M = new Map();
  const coz = (i, J) => {
    while (i < 52 && !C[i]) i++; if (i >= 52) return [0, null]; const an = i + ':' + J + ':' + C.join(''); const eski = M.get(an); if (eski) return eski;
    let en = [-1, null]; const dene = (hucre) => { let j = 0; const al = []; for (const h of hucre) if (h >= 0 && C[h] > 0) al.push(h); else j++; if (j > J || !al.includes(i)) return; for (const h of al) C[h]--; const r = coz(i, J - j), p = r[0] + hucre.length; if (p > en[0]) en = [p, hucre.map((h) => (h >= 0 && C[h] >= 0 && al.includes(h) ? h : -1)), i, J - j]; for (const h of al) C[h]++; };
    const r = Math.floor(i / 13), n = i % 13;
    const g = [0, 1, 2, 3].map((x) => x * 13 + n), oteki = g.filter((h) => h !== i && C[h] > 0);
    for (let m = 0; m < 1 << oteki.length; m++) { const al = [i, ...oteki.filter((_, b) => m >> b & 1)]; for (let L = Math.max(3, al.length); L <= 4 && L - al.length <= J; L++) dene([...al, ...Array(L - al.length).fill(-1)]); }
    for (let L = 3; L <= 5; L++) for (let b = Math.max(0, n - (J && n > 9 ? Math.min(J, 2) : 0)); b <= n; b++) if (b + L <= 14) dene(Array.from({ length: L }, (_, q) => (b + q < n ? -1 : r * 13 + (b + q) % 13)));
    if (n === 0) for (let L = 3; L <= 5; L++) dene(Array.from({ length: L }, (_, q) => r * 13 + (14 - L + q) % 13)); // … 12 13 1
    C[i]--; const bos = coz(i, J); C[i]++; if (bos[0] > en[0]) en = [bos[0], 0, i, J]; M.set(an, en); return en;
  };
  const per = [], acik = []; let i = 0, J = okeyler.length, sayi = 0; const say = () => { while (i < 52 && !C[i]) i++; return i < 52; };
  while (say()) { const [, h] = coz(i, J); if (h) { per.push(h.map((x) => { sayi++; if (x < 0) { J--; return okeyler.pop(); } C[x]--; return kume[x].pop(); })); } else { C[i]--; acik.push(kume[i].pop()); } }
  for (const t of okeyler) { const p = per.find((q) => q.length === 3); if (p) { p.push(t); sayi++; } else acik.push(t); }
  return { sayi, per, acik };
}
export function ciftler(d, taslar) { const K = {}; let J = 0; const cift = [], tek = []; for (const t of taslar) { const v = deger(d, t); if (!v) { J++; tek.unshift(t); } else (K[v] ??= []).push(t); } for (const a in K) { const l = K[a]; if (l.length > 1) cift.push(l.splice(0, 2)); tek.push(...l); } return { cift, tek, sayi: cift.length + Math.min(J, tek.length - J) + Math.floor(Math.max(0, J - (tek.length - J)) / 2) }; }
export const bitermi = (d, on4) => (on4.length !== 14 ? 0 : ciftler(d, on4).sayi >= 7 ? 2 : diz(d, on4).sayi === 14 ? 1 : 0);

// hamle: ['c'] ortadan çek, ['y'] soldakinin attığını al, ['t', taş] at, ['b', taş] atarak bitir
export function uygula(d, m) {
  if (d.f || !Array.isArray(m)) return null; const k = d.s, e = d.e[k], [t, x] = m, sol = (k + 3) % 4;
  if (t === 'c' || t === 'y') { if (!d.a) return null; const tas = t === 'c' ? d.dst.pop() : d.at[sol].pop(); if (tas === undefined) return null; e.push(tas); d.a = 0; d.n++; return { t: t === 'c' ? 'cek' : 'yan', k, tas }; }
  const i = e.indexOf(x); if ((t !== 't' && t !== 'b') || d.a || i < 0) return null;
  if (t === 'b') { const kalan = e.filter((q) => q !== x), tur = bitermi(d, kalan); if (!tur) return null; d.n++; d.e[k] = kalan; const okeyle = !deger(d, x), c = tur === 2 || okeyle ? 4 : 2; d.p = d.p.map((v, j) => (j === k ? v : v - c)); d.f = 1; d.bt = k; d.tur = tur; d.ok = okeyle ? 1 : 0; d.at[k].push(x); if (d.p.some((v) => v <= 0)) d.w = d.p.indexOf(Math.max(...d.p)); return { t: 'bitti', k, tur, okeyle, tas: x }; }
  e.splice(i, 1); d.at[k].push(x); if (d.at[k].length > 4) d.at[k].shift(); d.n++; d.s = (k + 1) % 4; d.a = 1;
  if (!d.dst.length) { d.f = 1; d.bt = -1; return { t: 'berabere', k, tas: x }; } return { t: 'at', k, tas: x };
}
// tek kalan taş ne kadar işe yarar: komşusu, eşi
const umut = (d, t, hepsi) => { const v = deger(d, t); if (!v) return 99; let p = 0; for (const o of hepsi) { if (o === t) continue; const w = deger(d, o); if (!w) continue; const f = Math.abs(w[1] - v[1]); if (w[0] === v[0]) { if (f === 1 || f === 12) p += 3; else if (f === 2) p += 2; } else if (f === 0) p += 2.5; } return p; };
export function bot(d, k, ras = Math.random) {
  const e = d.e[k];
  if (d.a) { const yan = d.at[(k + 3) % 4].at(-1); if (yan !== undefined && (!deger(d, yan) || diz(d, [...e, yan]).sayi > diz(d, e).sayi)) return ['y']; return ['c']; }
  const { acik, per } = diz(d, e), c = ciftler(d, e); if (c.sayi >= 7) for (const t of [...c.tek].reverse()) if (bitermi(d, e.filter((x) => x !== t))) return ['b', t];
  if (acik.length <= 1) for (const t of acik.length ? acik : per.flat()) if (bitermi(d, e.filter((x) => x !== t))) return ['b', t];
  const aday = (acik.length ? acik : per.flat()).filter((t) => deger(d, t)); return ['t', aday.map((t) => [umut(d, t, e) + ras() * 1.2, t]).sort((a, b) => a[0] - b[0])[0]?.[1] ?? e[0]];
}
