// Pişti kuralları. Durum düz veridir: herkes aynı hamleyi uygulayınca aynı sonuca varır.
// Kart 0–51: sayı = k % 13 (0 As, 9 onlu, 10 Vale), renk = k / 13 (0 maça, 1 kupa, 2 karo, 3 sinek)
export const HEDEF = 51, VALE = 10;
export const kar = (l, ras) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(ras() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
export const kartPuan = (c) => (c % 13 === 0 || c % 13 === VALE ? 1 : c === 39 + 1 ? 2 : c === 26 + 9 ? 3 : 0); // as, vale; sinek ikili 2; karo onlu 3
const dagit = (d) => { d.e = d.e.map(() => d.dst.splice(-4)); };

export function yeni(k, p, bas, ras = Math.random) {
  const d = { o: 'pisti', n: 0, k, p, s: bas % k.length, bas: bas % k.length, dst: kar([...Array(52).keys()], ras), y: [], ac: 0, e: k.map(() => []), al: k.map(() => 0), pu: k.map(() => 0), ps: k.map(() => 0), son: -1, f: 0, w: -1 };
  d.y = d.dst.splice(-4); while (d.y[3] % 13 === VALE) { d.dst.unshift(d.y.pop()); d.y.push(d.dst.pop()); } d.ac = 3; // alttaki 3 kart kapalı
  dagit(d); return d;
}
export const gecerli = (d, c) => !d.f && d.e[d.s].includes(c);
export function uygula(d, c) {
  if (!gecerli(d, c)) return null; const k = d.s, ust = d.y.at(-1), ol = { t: 'at', k, c, u: ust ?? -1 }; d.n++; d.e[k].splice(d.e[k].indexOf(c), 1); d.y.push(c);
  if (ust !== undefined && (ust % 13 === c % 13 || c % 13 === VALE)) {
    if (d.y.length === 2 && ust % 13 === c % 13) { ol.pisti = c % 13 === VALE ? 20 : 10; d.pu[k] += ol.pisti; d.ps[k]++; }
    ol.t = 'al'; ol.sayi = d.y.length; d.al[k] += d.y.length; d.pu[k] += d.y.reduce((t, x) => t + kartPuan(x), 0); d.y = []; d.ac = 0; d.son = k;
  }
  d.s = (k + 1) % d.k.length;
  if (d.e.every((e) => !e.length)) {
    if (d.dst.length >= 4 * d.k.length) { dagit(d); ol.dagit = true; }
    else { if (d.y.length && d.son >= 0) { d.al[d.son] += d.y.length; d.pu[d.son] += d.y.reduce((t, x) => t + kartPuan(x), 0); d.y = []; }
      const en = Math.max(...d.al), kim = d.al.filter((x) => x === en).length === 1 ? d.al.indexOf(en) : -1; if (kim >= 0) d.pu[kim] += 3; d.cok = kim;
      d.p = d.p.map((x, i) => x + d.pu[i]); d.f = 1; const b = Math.max(...d.p); if (b >= HEDEF && d.p.filter((x) => x === b).length === 1) d.w = d.p.indexOf(b); ol.bitti = true; }
  }
  return ol;
}
export function bot(d, k, ras = Math.random) {
  const e = d.e[k], ust = d.y.at(-1); if (!e.length) return null;
  if (ust !== undefined) { const ayni = e.find((c) => c % 13 === ust % 13); if (ayni !== undefined) return ayni; const v = e.find((c) => c % 13 === VALE), deger = d.y.reduce((t, x) => t + kartPuan(x), 0); if (v !== undefined && (d.y.length >= 4 || deger >= 2)) return v; }
  // atacağı kart: yerdeki yığın boşsa çok çıkmış sayıyı at (pişti yemesin), valeyi ve değerliyi sakla
  const cikan = (c) => d.y.filter((x) => x % 13 === c % 13).length + e.filter((x) => x % 13 === c % 13).length;
  return [...e].sort((a, b) => ((a % 13 === VALE) - (b % 13 === VALE)) * 9 + (kartPuan(a) - kartPuan(b)) * 2 + cikan(b) - cikan(a) + (ras() - 0.5))[0];
}
