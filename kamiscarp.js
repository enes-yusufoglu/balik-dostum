// Kamış teknenin içinden geçmez: duvara, direğe, çatıya, masaya dayanınca durur; el geri çekilir ya da kamış en yakın boş yöne döner.
// Ölçüler tekneye bağlı eksende (blender/tekne.py ile aynı).
import { KAMARA, kamaraYari, UST, ustYari, MASA, MERDIVEN, kupeste, genislik } from './tekne.js';
const D = 0.03; // kamışın kendi kalınlığı
const DIREK = [[-0.95, -1.85, 0.05, 0.2, UST.y], [0.95, -1.85, 0.05, 0.2, UST.y], [0, -5.9, 0.05, UST.y, 5.5], [-1.62, -1.83, 0.02, UST.y, 5.1], [2.47, -1.83, 0.02, UST.y, 5.1]]; // x, z, yarıçap, alt, üst
const ara = (v, a, b) => v > a && v < b;
export function kati(x, y, z) {
  const ax = Math.abs(x);
  if (y < 0.24 + D && ax < genislik(z) && ara(z, -8.9, 8.95)) return true; // güverte
  if (y < 1.02 && ax < MASA.en / 2 + D && Math.abs(z - MASA.z) < MASA.boy / 2 + D) return true;
  if (ara(z, -8.9, 9.02) && y < kupeste(z) && Math.abs(ax - genislik(z) + 0.04) < 0.07) return true; // borda
  if (z > -1.6 || z < -6.6) return false;
  if (y < UST.y && ara(z, KAMARA.on - D, KAMARA.arka + D) && ax < kamaraYari(z) + D) return true;
  if (ara(z, UST.on - D, UST.arka + D)) {
    const u = ustYari(z), oyuk = x < -1.62 && ara(z, MERDIVEN.ust, UST.arka);
    if (!oyuk && ax < u + D && ara(y, UST.y - 0.24, UST.y + D)) return true; // üst güverte
    if (y > UST.y && y < UST.y + 0.96 && (Math.abs(ax - u + 0.06) < 0.05 || (z > UST.arka - 0.12 && ax < u)) && !(x < -1.7 && Math.abs(z - MERDIVEN.ust) < 0.1)) return true; // korkuluk
  }
  if (ara(x, MERDIVEN.x0 - D, MERDIVEN.x1 + D) && ara(z, MERDIVEN.ust, MERDIVEN.alt)) { const b = 0.2 + UST.ek * (MERDIVEN.alt - z) / (MERDIVEN.alt - MERDIVEN.ust); if (y > b - 0.2 && y < b + 0.05) return true; }
  for (const [a, b, r, y0, y1] of DIREK) if (y > y0 && y < y1 && Math.hypot(x - a, z - b) < r + D) return true;
  return false;
}
// el K'da, kamış yaw A / dikey P yönünde, g kadar geri çekili: çakışıyor mu
export function carpar(K, A, P, boy, g = 0) {
  const c = Math.cos(P), x = -Math.sin(A) * c, y = Math.sin(P), z = -Math.cos(A) * c, son = boy - g;
  for (let s = 0.12; ; s += 0.07) { const u = Math.min(s, son); if (kati(K.x + x * u, K.y + y * u, K.z + z * u)) return true; if (s >= son) return false; }
}
const don = (a) => Math.atan2(Math.sin(a), Math.cos(a)), sin = (v, a, b) => Math.max(a, Math.min(b, v));
export function carpismaKur() {
  let A = 0, P = 0.5, g = 0, takili = false, ilk = true, bak = 0, hA = 0, hP = 0;
  const cik = { yaw: 0, dik: 0, geri: 0, takili: false };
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
