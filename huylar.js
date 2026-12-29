// Her türün yeme geliş, yoklama, asılma ve dövüş huyu. Saf veri: oyun.js okur, oltanın mekaniğine dokunmaz.
// gel: yaklaşma hızı çarpanı · dal: dolanmadan doğrudan atılma payı · don: susup yeniden yoklama payı · pen: asılı kalma süresi çarpanı
// son: son asılışın biçimi [biçim, pay] · ilk: iğneyi yiyince ilk yaptığı · seri: kafa vuruşları [üst üste inme payı, en çok kaç, ara çarpanı] · soz: ilk kıpırtıda ne hissedilir
const r = (a, b) => a + Math.random() * (b - a), kez = (a, b, f) => Array.from({ length: Math.floor(r(a, b + 1)) }, (_, i) => f(i));
const tik = (a, b, x, y) => ['tik', r(a, b), r(x, y)], tak = (a, b, x, y) => ['tak', r(a, b), r(x, y)], em = (a, b, x, y) => ['emme', r(a, b), r(x, y)];
export const HUY = {
  // yoklar, ağzında kabuk kırar gibi ezer, tükürür, yeniden alır; sonra ağır ağır yürür. Bazen yemi kaldırır, misina boşalır
  cipura: { gel: 0.8, dal: 0.04, don: 0.2, pen: 1, son: [['otur', 0.75], ['bosal', 0.25]], ilk: 'salla', seri: [0.45, 3, 1], soz: 'Bir şey yemi eziyor… bekle, ağırlaşınca kaldır.',
    dizi: () => [tik(0.22, 0.28, 0.5, 0.8), ...kez(2, 4, () => [tik(0.22, 0.32, 0.7, 1.6), tik(0.24, 0.36, 0.12, 0.17), tik(0.22, 0.34, 0.17, 0.24)]).flat(), tik(0.36, 0.44, 1, 1.8), tak(0.5, 0.6, 0.4, 0.5)] },
  lidaki: { gel: 1.1, dal: 0.2, don: 0.25, pen: 0.95, son: [['titre', 0.8], ['bosal', 0.2]], seri: [0.4, 3, 0.8], soz: 'Çıt çıt, hızlı hızlı kemiriyor…', dizi: () => [...kez(4, 8, () => tik(0.2, 0.34, 0.1, 0.4)), tak(0.4, 0.5, 0.3, 0.4)] },
  levrek: { gel: 1.15, dal: 0.3, don: 0.08, pen: 1, son: [['yuru', 0.8], ['carp', 0.2]], ilk: 'kos', seri: [0.25, 2, 1], soz: 'Yumuşak bir çekiş… yemi emiyor.', dizi: () => (Math.random() < 0.3 ? [em(0.45, 0.6, 0.5, 0.9)] : [em(0.3, 0.4, 0.6, 1), em(0.42, 0.52, 0.8, 1.6)]) },
  sargoz: { gel: 1.05, dal: 0.25, don: 0.12, pen: 1, son: [['carp', 1]], ilk: 'dal', seri: [0.35, 3, 0.8], soz: 'Tak! Sert vuruyor, aralıklı…', dizi: () => kez(2, 4, () => tak(0.58, 0.74, 0.25, 0.7)) },
  karagoz: { gel: 1.1, dal: 0.25, don: 0.15, pen: 0.95, son: [['otur', 1]], seri: [0.3, 2, 0.9], dizi: () => kez(2, 3, () => tak(0.48, 0.6, 0.18, 0.35)) },
  sarigoz: { gel: 0.95, dal: 0.15, don: 0.15, pen: 1.05, son: [['carp', 0.6], ['otur', 0.4]], ilk: 'salla', seri: [0.4, 3, 0.9], dizi: () => [tik(0.26, 0.34, 0.3, 0.5), ...kez(2, 3, () => tak(0.55, 0.7, 0.35, 0.8))] },
  sivriburun: { gel: 0.85, dal: 0.08, don: 0.3, pen: 1, son: [['yuru', 1]], ilk: 'dal', seri: [0.25, 2, 1], soz: 'Kemiriyor… arada bir susuyor.', dizi: () => [...kez(3, 6, () => tik(0.24, 0.36, 0.25, 0.5)), tak(0.45, 0.55, 0.5, 0.9)] },
  melanur: { gel: 1.5, dal: 0.7, don: 0, pen: 0.95, son: [['carp', 1]], seri: [0.35, 3, 0.7], dizi: () => [tak(0.55, 0.65, 0.12, 0.25)] },
  isparoz: { gel: 1.25, dal: 0.45, don: 0.35, pen: 1, son: [['titre', 1]], seri: [0.5, 4, 0.7], soz: 'Ufak ufak, durmadan çekiştiriyor…', dizi: () => kez(5, 9, () => tik(0.25, 0.4, 0.2, 0.8)) },
  mirmir: { gel: 0.75, dal: 0.05, don: 0.2, pen: 1.05, son: [['yuru', 0.7], ['bosal', 0.3]], seri: [0.2, 2, 1], soz: 'İnce, tel gibi bir titreme…', dizi: () => kez(2, 3, () => [tik(0.2, 0.26, 0.6, 1.1), tik(0.24, 0.32, 0.07, 0.1)]).flat() },
  mercan: { gel: 1.1, dal: 0.35, don: 0.08, pen: 1, son: [['carp', 0.7], ['otur', 0.3]], ilk: 'salla', seri: [0.55, 4, 1], dizi: () => [tak(0.65, 0.8, 0.5, 0.9), tak(0.9, 1, 0.6, 0.9)] },
  sinarit: { gel: 1.3, dal: 0.3, don: 0, pen: 0.9, son: [['carp', 1]], ilk: 'kos', seri: [0.2, 2, 1], dizi: () => (Math.random() < 0.4 ? [] : [tak(0.9, 1, 0.9, 1.4)]) },
  kefal: { gel: 0.7, dal: 0.03, don: 0.35, pen: 1.05, son: [['yuru', 1]], ilk: 'kos', seri: [0.2, 2, 1], soz: 'Var mı yok mu belli değil… biri yemi emiyor.', dizi: () => kez(2, 4, () => em(0.26, 0.4, 0.7, 1.7)) },
  kupes: { gel: 1.4, dal: 0.6, don: 0.4, pen: 0.95, son: [['titre', 1]], seri: [0.6, 4, 0.6], soz: 'Pıt pıt pıt! Yemi soyuyor.', dizi: () => kez(6, 10, () => tik(0.3, 0.45, 0.07, 0.14)) },
  barbun: { gel: 0.8, dal: 0.2, don: 0.2, pen: 1.1, son: [['titre', 1]], seri: [0.3, 2, 0.9], soz: 'Dipte belli belirsiz bir gıdıklama…', dizi: () => kez(2, 3, () => tik(0.18, 0.26, 0.6, 1.4)) },
  tekir: { gel: 0.9, dal: 0.25, don: 0.15, pen: 1.05, son: [['titre', 0.7], ['otur', 0.3]], seri: [0.35, 3, 0.8], soz: 'Dipte ince ince tıkırdıyor…', dizi: () => [...kez(3, 5, () => tik(0.2, 0.28, 0.3, 0.6)), tik(0.32, 0.4, 0.4, 0.7)] },
  istavrit: { gel: 1.6, dal: 0.8, don: 0, pen: 1, son: [['titre', 1]], seri: [0.7, 4, 0.5], dizi: () => [...kez(2, 3, () => tik(0.5, 0.6, 0.08, 0.1)), tak(0.45, 0.55, 0.4, 0.7)] },
  kolyoz: { gel: 1.6, dal: 1, don: 0, pen: 1, son: [['kosar', 1]], ilk: 'kos', seri: [0.7, 4, 0.5], dizi: () => [tak(0.75, 0.85, 0.1, 0.2)] },
  tombik: { gel: 1.7, dal: 1, don: 0, pen: 0.95, son: [['kosar', 1]], ilk: 'kos', seri: [0.7, 4, 0.5], dizi: () => [] },
  palamut: { gel: 1.7, dal: 1, don: 0, pen: 1, son: [['kosar', 1]], ilk: 'kos', seri: [0.7, 4, 0.5], dizi: () => [] },
  lufer: { gel: 1.5, dal: 1, don: 0, pen: 1, son: [['kosar', 0.6], ['carp', 0.4]], ilk: 'kos', seri: [0.5, 4, 0.6], soz: 'Yemi arkadan kesiyor…', dizi: () => (Math.random() < 0.45 ? [tak(0.6, 0.8, 0.2, 0.5)] : []) },
  akya: { gel: 1.4, dal: 1, don: 0, pen: 1, son: [['kosar', 1]], ilk: 'kos', seri: [0.15, 2, 1], dizi: () => (Math.random() < 0.3 ? [tak(0.8, 1, 0.5, 0.9)] : []) },
  avci: { gel: 1.5, dal: 1, don: 0, pen: 1, son: [['kosar', 1]], ilk: 'dal', seri: [0.25, 2, 1], dizi: () => (Math.random() < 0.35 ? [tak(0.8, 1, 0.4, 0.8)] : []) },
  lambuka: { gel: 1.7, dal: 1, don: 0, pen: 0.95, son: [['kosar', 1]], ilk: 'kos', seri: [0.4, 3, 0.7], dizi: () => [] },
  iskarmoz: { gel: 1.5, dal: 1, don: 0, pen: 1.05, son: [['kosar', 0.7], ['bosal', 0.3]], ilk: 'kos', seri: [0.2, 2, 1], soz: 'Yandan bir vurdu, dönüp gelecek…', dizi: () => (Math.random() < 0.55 ? [tak(0.7, 0.9, 0.6, 1.1)] : []) },
  zargana: { gel: 1.3, dal: 0.35, don: 0.35, pen: 1, son: [['bosal', 0.4], ['titre', 0.6]], seri: [0.4, 3, 0.8], soz: 'Gagasıyla dürtüyor, bırakıyor…', dizi: () => kez(2, 4, () => tik(0.24, 0.36, 0.4, 1.2)) },
  migri: { gel: 0.7, dal: 0.2, don: 0.1, pen: 1.2, son: [['agirlas', 1]], ilk: 'dal', seri: [0.5, 3, 1.1], soz: 'Ağır ağır asılıyor, acele etme…', dizi: () => [tak(0.4, 0.5, 0.8, 1.4), em(0.6, 0.75, 0.9, 1.5)] },
  lahoz: { gel: 1.1, dal: 0.3, don: 0, pen: 0.9, son: [['carp', 1]], ilk: 'dal', seri: [0.15, 1, 1], dizi: () => (Math.random() < 0.5 ? [] : [tak(0.9, 1, 0.9, 1.5)]) },
  iskorpit: { gel: 0.8, dal: 0.7, don: 0, pen: 1.4, son: [['agirlas', 1]], seri: [0.1, 1, 1.4], dizi: () => [tak(0.5, 0.65, 0.5, 0.9)] },
  lipsoz: { gel: 0.75, dal: 0.55, don: 0, pen: 1.3, son: [['agirlas', 1]], seri: [0.15, 2, 1.3], dizi: () => [tak(0.6, 0.75, 0.6, 1), tak(0.8, 0.95, 0.9, 1.4)] },
  trakonya: { gel: 0.9, dal: 0.7, don: 0, pen: 1.2, son: [['agirlas', 1]], seri: [0.2, 2, 1], dizi: () => [tak(0.55, 0.7, 0.4, 0.7)] },
  hani: { gel: 1.2, dal: 0.6, don: 0.05, pen: 1.1, son: [['titre', 1]], seri: [0.35, 2, 1], dizi: () => kez(2, 3, () => tik(0.4, 0.55, 0.09, 0.16)) },
  yazili: { gel: 1.35, dal: 0.85, don: 0, pen: 1.05, son: [['carp', 1]], seri: [0.35, 2, 1], dizi: () => [tak(0.5, 0.62, 0.12, 0.25)] },
  benekli: { gel: 1.2, dal: 0.7, don: 0.05, pen: 1, son: [['titre', 1]], seri: [0.3, 2, 1], dizi: () => [tak(0.35, 0.45, 0.25, 0.4)] },
  eskina: { gel: 0.8, dal: 0.12, don: 0.1, pen: 1, son: [['otur', 1]], ilk: 'dal', seri: [0.25, 2, 1.1], dizi: () => [tak(0.5, 0.6, 0.5, 0.8), ...kez(1, 2, () => tak(0.65, 0.8, 0.2, 0.35))] },
  minekop: { gel: 0.8, dal: 0.08, don: 0.15, pen: 1.05, son: [['yuru', 0.7], ['bosal', 0.3]], ilk: 'salla', seri: [0.35, 3, 1.2], soz: 'Dibi burnuyla karıştırıyor…', dizi: () => [...kez(2, 4, () => tik(0.24, 0.36, 0.3, 0.7)), em(0.5, 0.65, 1, 1.6), tak(0.55, 0.65, 0.5, 0.8)] },
  tranca: { gel: 1.05, dal: 0.3, don: 0.05, pen: 1, son: [['carp', 0.5], ['yuru', 0.5]], ilk: 'salla', seri: [0.5, 4, 1.2], dizi: () => [tak(0.85, 0.95, 0.7, 1), tak(0.95, 1, 1, 1.5)] },
  kirma: { gel: 1.3, dal: 0.5, don: 0.12, pen: 0.95, son: [['carp', 0.6], ['titre', 0.4]], seri: [0.5, 3, 0.7], dizi: () => kez(3, 5, () => tak(0.42, 0.56, 0.1, 0.2)) },
  yabani: { gel: 1.2, dal: 0.4, don: 0.1, pen: 0.95, son: [['otur', 0.6], ['carp', 0.4]], seri: [0.45, 3, 0.8], dizi: () => [...kez(1, 2, () => tik(0.3, 0.4, 0.1, 0.2)), tak(0.55, 0.65, 0.15, 0.3)] },
  izmarit: { gel: 1.2, dal: 0.55, don: 0.35, pen: 0.95, son: [['titre', 1]], seri: [0.4, 3, 0.7], soz: 'Pıt… pıt pıt. Yemi soyuyor.', dizi: () => kez(3, 6, () => tik(0.26, 0.38, 0.12, 0.35)) },
  sarpa: { gel: 1, dal: 0.15, don: 0.3, pen: 1.1, son: [['kosar', 0.7], ['yuru', 0.3]], ilk: 'kos', seri: [0.2, 2, 0.9], soz: 'Otlar gibi, yumuşak yumuşak alıyor…', dizi: () => kez(2, 3, () => em(0.3, 0.42, 0.5, 1)) },
  balon: { gel: 0.9, dal: 0.4, don: 0.2, pen: 1, son: [['otur', 1]], seri: [0.15, 1, 1.2], soz: 'Kıt! Yemi makas gibi kesiyor.', dizi: () => kez(1, 3, () => tak(0.6, 0.75, 0.6, 1.2)) },
  kirlangic: { gel: 0.7, dal: 0.3, don: 0.05, pen: 1.2, son: [['agirlas', 0.6], ['yuru', 0.4]], seri: [0.3, 2, 1.1], dizi: () => [tik(0.26, 0.36, 0.4, 0.7), tak(0.6, 0.75, 0.8, 1.2)] },
  loligo: { gel: 1.1, dal: 0.5, don: 0, pen: 1.3, son: [['agirlas', 1]], seri: [0, 0, 1], dizi: () => (Math.random() < 0.5 ? [] : [em(0.4, 0.5, 0.6, 1)]) },
  ahtapotb: { gel: 0.5, dal: 1, don: 0, pen: 1.4, son: [['agirlas', 1]], seri: [0, 0, 1], dizi: () => [] },
};
const OLAGAN = { gel: 1, dal: 0.15, don: 0.1, pen: 1, son: [['otur', 1]], seri: [0.3, 3, 1], dizi: () => [tak(0.5, 0.7, 0.3, 0.6), tak(0.6, 0.8, 0.3, 0.6)] };
export const huyBul = (b) => HUY[b.id === 'cipura' && b.kilo < 0.5 ? 'lidaki' : b.id] ?? OLAGAN;
export const sonSec = (h) => { let z = Math.random(); for (const [ad, p] of h.son) if ((z -= p) < 0) return ad; return h.son[0][0]; };
// uçtaki ağırlık: t vuruştan beri geçen süre, k balığın kilosu (0,05–1,5). Olta ucunun nasıl eğildiğini belirler
export function egri(son, t, k) {
  const boy = 0.08 + 0.42 * Math.min(1, k), hiz = k < 0.4 ? 40 : 15, cirp = k < 0.4 ? 0.05 : 0.09;
  switch (son) {
    case 'carp': return boy * (t < 0.1 ? t * 13 : 0.85 + 0.45 * Math.exp((0.1 - t) * 5)) + Math.sin(t * hiz) * cirp; // bir anda iner
    case 'yuru': return boy * Math.min(1.1, t / 0.9) + Math.sin(t * 5) * cirp * 0.5; // ağır ağır yürür gider
    case 'agirlas': return boy * Math.min(1.1, t / 1.2); // titreme yok, yalnız ağırlık
    case 'kosar': return boy * Math.min(1.25, t / 0.18) + Math.sin(t * 26) * cirp;
    case 'titre': return boy * Math.min(1, t / 0.3) * (0.7 + 0.3 * Math.sin(t * 9)) + Math.sin(t * 40) * 0.06;
    case 'bosal': return t < 0.22 ? boy * 0.7 : Math.abs(Math.sin(t * 7)) * 0.03; // yemi kaldırdı: uç doğrulur
    default: return boy * Math.min(1, t / 0.45) + Math.sin(t * hiz) * cirp;
  }
}
// elde nasıl duyulur: [kalın motor, ince motor, süre, gecikme]
export const VURUS_TIT = {
  otur: [[1, 1, 0.16], [0.9, 0.5, 0.16, 0.24], [1, 1, 0.26, 0.48]],
  carp: [[1, 1, 0.24], [1, 0.5, 0.45, 0.3]],
  yuru: [[0.55, 0.2, 0.3], [0.75, 0.3, 0.35, 0.36], [1, 0.5, 0.5, 0.78]],
  agirlas: [[0.5, 0, 0.5], [0.75, 0.1, 0.5, 0.5], [0.95, 0.2, 0.5, 1]],
  kosar: [[1, 1, 0.14], ...[0, 1, 2, 3, 4, 5].map((i) => [0.9, 0.7, 0.06, 0.2 + i * 0.1])],
  titre: [0, 1, 2, 3, 4, 5, 6].map((i) => [0.6, 1, 0.045, i * 0.09]),
  bosal: [[0.9, 0.8, 0.12], [0, 0.3, 0.05, 0.4], [0, 0.3, 0.05, 0.6]],
};
export const SON_SOZ = { bosal: 'Misina boşaldı! Yemi kaldırdı, kaldır kamışı!', agirlas: 'Takım ağırlaştı…' };
// Alışılmış kat balik.js'te. Şaşırtma: sürü ara sıra bir süre başka katta gezer. Değer: su boyunun en çok ne kadarını çıkar (dip balığı) ya da iner (üst su balığı).
// Barbun, hani, iskorpit gibi dibe bağlı türler burada yoktur, hep diptedir
export const SAPAR = { istavrit: 0.85, kolyoz: 0.85, kupes: 0.8, izmarit: 0.65, levrek: 0.6, sarpa: 0.5, sinarit: 0.55, isparoz: 0.55, sarigoz: 0.4, balon: 0.6, karagoz: 0.5, sargoz: 0.5, cipura: 0.5, yabani: 0.3, mercan: 0.35, kirma: 0.25, sivriburun: 0.35, eskina: 0.3, minekop: 0.25, tranca: 0.3,
  lufer: 0.6, palamut: 0.55, akya: 0.5, tombik: 0.6, avci: 0.3, iskarmoz: 0.6, lambuka: 0.35, loligo: 0.5, melanur: 0.45, kefal: 0.35, zargana: 0.25 };
export const sapPay = (id) => (['istavrit', 'kolyoz', 'kupes', 'izmarit', 'levrek', 'tombik', 'palamut', 'lufer'].includes(id) ? 0.26 : 0.16);
