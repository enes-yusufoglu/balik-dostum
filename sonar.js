// Çevre sonarı: 360 derece tarayan demet, her yönden dönen yankı bir sonraki tura kadar ekranda kalır.
// Görüntü resim değil ölçümdür: su gürültüsü, teknenin altındaki karmaşa, dip halkası ve balık yankıları.
export const DUR = [[0, 3, 14, 32], [0.1, 5, 32, 74], [0.24, 14, 98, 170], [0.38, 28, 168, 176], [0.5, 60, 190, 84], [0.62, 236, 222, 62], [0.76, 244, 140, 36], [0.9, 214, 38, 30], [1.15, 122, 14, 22]];
export const PALET = Array.from({ length: 101 }, (_, n) => { // 0-100: yankı gücü -> renk
  const v = n / 100 * 1.1, k = Math.max(1, DUR.findIndex((r) => r[0] >= v)), a = DUR[k - 1], b = DUR[k], f = (v - a[0]) / (b[0] - a[0]);
  return [1, 2, 3].map((q) => Math.round(a[q] + (b[q] - a[q]) * f));
});
export const MENZIL = 30; // metre
const NA = 200, NR = 84, N = 184, TAM = Math.PI * 2;
const resim = document.createElement('canvas'); resim.width = resim.height = N;
const rc = resim.getContext('2d'), veri = rc.createImageData(N, N), dilim = Array.from({ length: NA }, () => []), hat = new Float32Array(NR);
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
  const a = x - N / 2 + 0.5, b = y - N / 2 + 0.5, m = Math.hypot(a, b) / (N / 2); if (m >= 1) continue;
  dilim[Math.floor(((Math.atan2(a, -b) + TAM) % TAM) / TAM * NA) % NA].push((y * N + x) * 4, Math.floor(m * NR));
}
let yon = 0, artik = 0, dolu = false;
const can = Math.random;
// bir yönün yankısı. derinlik(s, i): sağa s, ileri i metredeki dip; hedefler: [açı, uzaklık, güç, genişlik]
function dinle(k, dip, sert, hedefler) {
  const a = (k + 0.5) / NA * TAM;
  for (let r = 0; r < NR; r++) { const m = (r + 0.5) / NR * MENZIL; hat[r] = 0.03 + (can() < 0.24 ? can() * 0.17 : can() * 0.03) + Math.exp(-m / 1.3) * 0.95 * (0.7 + can() * 0.3); }
  const d = dip(Math.sin(a) * MENZIL * 0.75, Math.cos(a) * MENZIL * 0.75) / 0.74; // demet 40 derece aşağı bakar: dip bu uzaklıkta halka çizer
  for (let r = Math.max(0, Math.floor((d - 7) / MENZIL * NR)); r < NR; r++) { const m = (r + 0.5) / NR * MENZIL, u = (m - d) / (m < d ? 2.2 : 5); hat[r] = Math.max(hat[r], sert * Math.exp(-u * u) * (0.35 + can() * 0.65)); }
  for (const h of hedefler) {
    let f = Math.abs(a - h[0]) % TAM; if (f > Math.PI) f = TAM - f; const ga = Math.min(0.5, h[3] / Math.max(1.5, h[1]) + 0.045); if (f > ga * 2.2) continue;
    const g = h[2] * Math.exp(-((f / ga) ** 2)), gm = 0.75 + h[3] * 0.35, r0 = Math.max(0, Math.floor((h[1] - gm * 2) / MENZIL * NR)), r1 = Math.min(NR - 1, Math.ceil((h[1] + gm * 2) / MENZIL * NR));
    for (let r = r0; r <= r1; r++) { const u = ((r + 0.5) / NR * MENZIL - h[1]) / gm; hat[r] = Math.max(hat[r], g * Math.exp(-u * u) * (0.78 + can() * 0.4)); }
  }
  const p = dilim[k]; for (let i = 0; i < p.length; i += 2) { const c = PALET[Math.min(100, Math.round(hat[p[i + 1]] * 100))], j = p[i]; veri.data[j] = c[0]; veri.data[j + 1] = c[1]; veri.data[j + 2] = c[2]; veri.data[j + 3] = 255; }
}
export function sonarTara(sn, dip, sert, hedefler) { // sn: geçen süre; tam tur 3,2 saniye
  artik += dolu ? Math.min(0.4, sn) / 3.2 * NA : NA; dolu = true;
  for (; artik >= 1; artik--) { dinle(yon, dip, sert, hedefler); yon = (yon + 1) % NA; }
  rc.putImageData(veri, 0, 0); return yon / NA * TAM;
}
export const sonarResim = resim;
