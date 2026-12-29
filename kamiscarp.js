// Kamış teknenin içinden geçmez: duvara, direğe, çatıya, masaya dayanınca durur; el geri çekilir ya da kamış en yakın boş yöne döner.
// Ölçüler tekneye bağlı eksende (blender/tekne.py ile aynı).
import { KAMARA, kamaraYari, UST, ustYari, MASA, MERDIVEN, kupeste, genislik } from './tekne.js';
import { ACIK, tenteKot, tenteVar } from './tente.js';
const D = 0.03; // kamışın kendi kalınlığı
const DIREK = [[-0.95, -1.85, 0.05, 0.2, UST.y], [0.95, -1.85, 0.05, 0.2, UST.y], [0, -5.9, 0.05, UST.y, 5.5], [-1.6, 1.72, 0.05, 0.2, UST.y], [1.6, 1.72, 0.05, 0.2, UST.y], [-1.6, 4.5, 0.05, 0.2, UST.y], [1.6, 4.5, 0.05, 0.2, UST.y], ...[-1.83, 0, 1.83, 3.2, 4.56].flatMap((z) => [-1.66, 1.66].map((x) => [x, z, 0.045, UST.y, UST.cati]))]; // x, z, yarıçap, alt, üst
const ara = (v, a, b) => v > a && v < b;
export function kati(x, y, z) { // boşsa false, doluysa neye değdiği (ses ona göre)
  const ax = Math.abs(x);
  if (y < 0.24 + D && ax < genislik(z) && ara(z, -8.9, 8.95)) return 'tahta'; // güverte
  if (y < 1.02 && ax < MASA.en / 2 + D && Math.abs(z - MASA.z) < MASA.boy / 2 + D) return 'masa';
  if (ara(z, -8.9, 9.02) && y < kupeste(z) && Math.abs(ax - genislik(z) + 0.04) < 0.07) return 'kenar'; // borda
  if (y > 2.1 && ACIK.o > 0.05 && tenteVar(x, z, D) && Math.abs(y - tenteKot(z)) < 0.09) return 'bez'; // açık tente
  if (ax < 0.07 + D && ara(y, 2.12, UST.y) && ara(z, 2.3, 3.94)) return 'panel'; // skorbord
  if (z > UST.son + 0.2 || z < -6.6) return false;
  if (ara(y, UST.cati - 0.14, UST.cati + 0.08) && ax < 1.86 && ara(z, -2.08, 4.75) && (z < 3.28 || ax > 1.6 || (z - 3.34) % 0.2 > 0.1)) return 'tahta'; // sofanın tavanı ve kirişleri
  if (y < UST.y && ara(z, KAMARA.on - D, KAMARA.arka + D) && ax < kamaraYari(z) + D) return 'panel';
  if (ara(z, UST.on - D, UST.son + D)) {
    const u = ustYari(z), oyuk = x < -1.62 && ara(z, MERDIVEN.ust, UST.arka);
    if (!oyuk && ax < u + D && ara(y, UST.y - 0.24, UST.y + D)) return 'tahta'; // üst güverte
    if (y > UST.y && y < UST.y + 0.96 && (Math.abs(ax - u + 0.06) < 0.05 || (z > UST.son - 0.12 && ax < u) || (ax > UST.dar && ara(z, UST.arka - 0.12, UST.arka))) && !(x < -1.7 && Math.abs(z - MERDIVEN.ust) < 0.1)) return 'metal'; // korkuluk
  }
  if (ara(x, MERDIVEN.x0 - D, MERDIVEN.x1 + D) && ara(z, MERDIVEN.ust, MERDIVEN.alt)) { const b = 0.2 + UST.ek * (MERDIVEN.alt - z) / (MERDIVEN.alt - MERDIVEN.ust); if (y > b - 0.2 && y < b + 0.05) return 'tahta'; }
  for (const [a, b, r, y0, y1] of DIREK) if (y > y0 && y < y1 && Math.hypot(x - a, z - b) < r + D) return 'metal';
  return false;
}
// el K'da, kamış yaw A / dikey P yönünde, g kadar geri çekili: çakışıyor mu
export function carpar(K, A, P, boy, g = 0) {
  const c = Math.cos(P), x = -Math.sin(A) * c, y = Math.sin(P), z = -Math.cos(A) * c, son = boy - g;
  for (let s = 0.12; ; s += 0.07) { const u = Math.min(s, son); if (kati(K.x + x * u, K.y + y * u, K.z + z * u)) return true; if (s >= son) return false; }
}
const yonu = (a, p) => [-Math.sin(a) * Math.cos(p), Math.sin(p), -Math.cos(a) * Math.cos(p)], ic = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const don = (a) => Math.atan2(Math.sin(a), Math.cos(a)), sin = (v, a, b) => Math.max(a, Math.min(b, v));
export function carpismaKur() {
  let A = 0, P = 0.5, g = 0, takili = false, ilk = true, bak = 0, hA = 0, hP = 0;
  const cik = { yaw: 0, dik: 0, geri: 0, takili: false, egim: 0, n: [0, 1, 0], s: 1, vurus: 0, zor: 0, daya: null, mal: '' };
  let oA = null, oP = 0, oK = [0, 0, 0], oG = 0, hz = 0, basT = 0, kick = 0, once = false, noktaT = 0;
  const ver = (a, p) => { cik.yaw = a; cik.dik = p; cik.geri = g; cik.takili = takili; return cik; };
  // istenen yöne en yakın boş duruş; şimdiki duruşa yakın olan yeğdir
  function bosYon(K, a, p, boy) {
    let iyi = null, en = 1e9;
    for (let i = 0; i <= 14; i++) for (const y of i ? [1, -1] : [1]) for (let j = -4; j <= 9; j++) {
      const da = i * y * 0.14, q = p + j * 0.12; if (q > 1.5 || q < -1) continue;
      const m = i * 0.14 + Math.abs(j) * 0.1 + 0.35 * (Math.abs(don(a + da - A)) + Math.abs(q - P));
      if (m < en && !carpar(K, a + da, q, boy)) { en = m; iyi = [a + da, q]; }
    }
    return iyi;
  }
  return {
    // yaslanan kamış esner: vuruş hızı, yaslanma yönü ve yay miktarı. K: el, a/p: elin istediği yön
    yasla(K, a, p, boy, dt, serbest) {
      const c = cik, W = yonu(a, p), Q = yonu(c.yaw, c.dik), dt1 = Math.max(dt, 0.004);
      const kx = K.x - oK[0], ky = K.y - oK[1], kz = K.z - oK[2], isin = oA == null || Math.hypot(kx, ky, kz) > 0.5;
      const h1 = isin ? 0 : Math.hypot(don(a - oA) * Math.cos(p), p - oP) * boy * 0.6 / dt1 + Math.max(0, kx * Q[0] + ky * Q[1] + kz * Q[2]) / dt1;
      hz = Math.max(Math.min(h1, 14), hz * Math.exp(-dt * 7)); oA = a; oP = p; oK = [K.x, K.y, K.z];
      const dg = Math.max(0, g - oG); oG = g; c.vurus = 0;
      if (serbest || !c.takili) { basT = 0; once = false; c.zor = 0; c.egim *= Math.exp(-dt * 16); if (c.egim < 0.004) { c.egim = 0; c.daya = null; } if (!c.daya) return c; }
      else {
        if (!once) { once = true; c.vurus = hz; kick = Math.min(0.26, hz * 0.045); noktaT = 0; }
        basT += dt; kick *= Math.exp(-dt * 3.5);
        const k = ic(W, Q), aci = Math.acos(sin(k, -1, 1)), it = Math.min(0.24, g * 0.4), n = [W[0] - Q[0] * k, W[1] - Q[1] * k, W[2] - Q[2] * k], b = Math.hypot(...n) || 1;
        for (let i = 0; i < 3; i++) n[i] = n[i] / b * Math.min(1, aci * 4) + (i === 1 ? 0.35 * Math.min(1, it * 6) : 0);
        const q = ic(n, Q); for (let i = 0; i < 3; i++) n[i] -= Q[i] * q; const u = Math.hypot(...n);
        if (u > 0.02) { const m = [0, 1, 2].map((i) => c.n[i] + (n[i] / u - c.n[i]) * (c.egim < 0.02 ? 1 : Math.min(1, dt * 9))), v = ic(m, Q); for (let i = 0; i < 3; i++) m[i] -= Q[i] * v; const w = Math.hypot(...m); if (w > 0.1) c.n = m.map((x) => x / w); }
        const hedef = Math.min(0.32, (Math.min(0.26, aci * 0.42) + it) * (0.4 + 0.6 * Math.exp(-basT / 1.4)) + kick + dg / dt1 * 0.03); // el bastırdıkça yay olur, durunca bilek gevşer
        c.egim += (hedef - c.egim) * Math.min(1, dt * 15); c.zor = Math.min(1, Math.max(0, hz - 0.6) / 1.8) * Math.min(1, c.egim / 0.22);
        if ((noktaT -= dt) <= 0) { noktaT = 0.12; const y = Q.map((x, i) => x + c.n[i] * 0.1); let s = boy; while (s > 0.5 && !kati(K.x + y[0] * s, K.y + y[1] * s, K.z + y[2] * s)) s -= 0.1; c.s = s > 0.5 ? s : boy; if (c.vurus) c.mal = kati(K.x + y[0] * c.s, K.y + y[1] * c.s, K.z + y[2] * c.s) || kati(K.x + W[0] * c.s, K.y + W[1] * c.s, K.z + W[2] * c.s) || 'tahta'; }
      }
      const r = Math.max(0.5, Math.min(c.s, boy) - g); c.daya = { s: Math.min(1, (r + g) / boy), p: [K.x + Q[0] * r, K.y + Q[1] * r, K.z + Q[2] * r], n: c.n };
      return c;
    },
    adim(K, a, p, boy, dt, serbest) {
      if (serbest || K.z - boy > MASA.z + 2 && !takili || kati(K.x, K.y, K.z)) { A = a; P = p; takili = false; g = Math.max(0, g - dt * 3); ilk = false; return ver(a, p); }
      if (ilk) { ilk = false; A = a; P = p; }
      const fark = don(a - A), bos = !carpar(K, a, p, boy);
      if (!takili) { // yakında bir şey yoksa kamış bugünkü gibi elle birlikte gider
        let yol = bos; const n = Math.ceil(Math.abs(fark) / 0.05);
        for (let i = 1; yol && i < n; i++) yol = !carpar(K, A + fark * i / n, P + (p - P) * i / n, boy);
        if (yol) { A = a; P = p; return ver(a, p); }
        takili = true; bak = 0;
      }
      if (bos) { hA = a; hP = p; bak = 0; } else if ((bak -= dt) <= 0) { bak = 0.1; const y = bosYon(K, a, p, boy); if (y) [hA, hP] = y; else { hA = a; hP = p; } }
      const enCok = 7 * dt, fA = don(hA - A), fP = hP - P, u = Math.hypot(fA, fP), k = u > enCok ? enCok / u : 1, nA = A + fA * k, nP = P + fP * k;
      const son = boy - 0.35, gerek = (a1, p1) => { let v = 0; while (v < son && carpar(K, a1, p1, boy, v)) v += 0.08; return v; }; let ger = gerek(nA, nP); // yol kapalıysa el geri çekilir, kamış önünden geçer
      if (ger <= g + 0.1 || ger >= son) { A = nA; P = nP; } else ger = Math.max(gerek(A, P), Math.min(ger, g + dt * 5));
      g += sin(Math.min(ger, son) - g, -dt * 1.6, dt * 12);
      if (bos && u < 0.03 && g < 0.02) { takili = false; g = 0; A = a; P = p; }
      return ver(A, P);
    },
  };
}
