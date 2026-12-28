// Teknenin hızı: gövde ağırdır. İtki birden gelmez (ivme de yavaş değişir), su direnci hızla artar, gaz kesilince tekne süzülür.
// Saf hesap; sayfa gerektirmez.
export const EN_HIZ = 13, GERI_HIZ = 2.5;
export const gemi = { a: 0 }; // o anki ivme, m/sn²
const sinirla = (v, a, b) => Math.max(a, Math.min(b, v));
const adim = (v, ham, sarsinti, dt) => { gemi.a += sinirla(ham - gemi.a, -sarsinti * dt, sarsinti * dt); return v + gemi.a * dt; };
const direnc = (v) => 0.13 * v + 0.009 * v * Math.abs(v);

// elle sürüş. gaz: -1…1, has: gaz çabukluğu, guc: teknenin hız katı, tut: demir ya da zincir yolu kesiyor, bos: dümende kimse yok (kaptan tornistanla durdurur)
export function surus(v, gaz, dt, { has = 1, guc = 1, tut = false, bos = false } = {}) {
  const istek = tut ? 0 : gaz > 0 ? gaz * EN_HIZ * guc : gaz * GERI_HIZ;
  let ham = direnc(istek) - direnc(v);
  if (gaz * istek > 0 && Math.abs(istek) > Math.abs(v)) ham *= 1.25 * has; // hızlanırken itki fazlası
  if (gaz && v * gaz < 0) ham += 0.9 * gaz; // tornistan pervanesi yolu keser
  if (bos || tut) ham -= sinirla(v * 1.2, -0.9, 0.9);
  if (!gaz || tut) ham -= sinirla(v * 0.5, -0.04, 0.04); // sonunda gerçekten durur
  v = adim(v, sinirla(ham, -3, 1.7 * Math.max(1, has) * Math.sqrt(guc)), 1.8 * Math.max(1, has), dt);
  if ((!gaz || tut) && Math.abs(v) < 0.05) { gemi.a = 0; return 0; }
  return v;
}
// kaptanın sürüşü: istenen hıza yumuşak çıkar ve iner
export const kaptanHiz = (v, istek, dt, guc = 1, hizlan = 0.9) => adim(v, sinirla((istek - v) * 1.1, -1.4, hizlan * Math.sqrt(guc)), 1.3, dt);
// kalan yola göre hız: durma yolu hesaplı
export const varisHizi = (kalan) => 0.35 + Math.min(Math.max(0, kalan) * 0.25, Math.sqrt(Math.max(0, kalan) * 1.05));
// başı ve sonu ivmesiz yol eğrisi (0…1)
export const yumusakYol = (p) => p * p * p * (p * (p * 6 - 15) + 10);
