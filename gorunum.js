// Oyuncunun görünüşü: beden, ten, saç, bıyık, sakal ve kıyafet. Kısa bir kod olarak saklanır ve odaya gönderilir.
// Kod: her alan için bir hane (36'lık). Yeni alan ve seçenek yalnız SONA eklenir; tanınmayan hane 0 sayılır, eski sürümler bozulmaz.
import { kayit } from './kayit.js';

const R = (ad, renk) => [ad, renk];
const KUMAS = [R('Lacivert', 0x1d2f4a), R('Beyaz', 0xe9e6dd), R('Gri', 0x6f777c), R('Siyah', 0x1d2023), R('Kırmızı', 0xa8352c), R('Yeşil', 0x3f6b46), R('Mavi', 0x2f73a8), R('Sarı', 0xd9a02e), R('Turuncu', 0xd96a24), R('Haki', 0x67663f), R('Bej', 0xb59b6a), R('Bordo', 0x5f1f28)];
export const ALANLAR = [
  { k: 'yapi', ad: 'Yapı', liste: ['İnce', 'Orta', 'Yapılı', 'İri'] },
  { k: 'boy', ad: 'Boy', liste: ['Kısa', 'Orta', 'Uzun'] },
  { k: 'ten', ad: 'Ten', renk: 1, liste: [R('Açık', 0xe0b293), R('Buğday', 0xcf9b77), R('Esmer', 0xb98262), R('Yanık', 0xa06a48), R('Koyu', 0x7d4f35), R('Çok koyu', 0x55331f)] },
  { k: 'sac', ad: 'Saç', liste: ['Kısa', 'Sıfır', 'Kazınmış', 'Tepesi açık', 'Uzun', 'Atkuyruğu', 'Topuz'] },
  { k: 'sacRenk', ad: 'Saç rengi', renk: 1, liste: [R('Siyah', 0x17120f), R('Koyu kahve', 0x2f1d12), R('Kahve', 0x54341f), R('Kumral', 0x8a6238), R('Sarı', 0xb88f4e), R('Kızıl', 0x7d3417), R('Kır', 0x77736d), R('Ak', 0xd8d5cd)] },
  { k: 'biyik', ad: 'Bıyık', liste: ['Yok', 'İnce', 'Normal', 'Pala'] },
  { k: 'sakal', ad: 'Sakal', liste: ['Yok', 'Kirli', 'Keçi', 'Kısa', 'Gür'] },
  { k: 'bas', ad: 'Başlık', liste: ['Yok', 'Kep', 'Hasır', 'Bere', 'Kova'] },
  { k: 'basRenk', ad: 'Başlık rengi', renk: 1, liste: KUMAS, var_: (g) => ![0, 2].includes(g.bas) },
  { k: 'gozluk', ad: 'Gözlük', liste: ['Yok', 'Güneş'] },
  { k: 'ust', ad: 'Üst', liste: ['Tişört', 'Atlet', 'Uzun kol', 'Denizci', 'Kazak'] },
  { k: 'ustRenk', ad: 'Üst rengi', renk: 1, liste: KUMAS },
  { k: 'dis', ad: 'Üstüne', liste: ['Yok', 'Yelek', 'Tulum', 'Yağmurluk', 'Can yeleği'] },
  { k: 'disRenk', ad: 'Üstünün rengi', renk: 1, liste: KUMAS, var_: (g) => g.dis > 0 },
  { k: 'boyun', ad: 'Boyunluk', liste: ['Yok', 'Var'] },
  { k: 'alt', ad: 'Alt', liste: ['Şort', 'Pantolon'], var_: (g) => g.dis !== 2 },
  { k: 'altRenk', ad: 'Alt rengi', renk: 1, liste: KUMAS, var_: (g) => g.dis !== 2 },
  { k: 'ayak', ad: 'Ayak', liste: ['Spor', 'Çizme', 'Yalınayak'] },
  { k: 'ayakRenk', ad: 'Ayakkabı rengi', renk: 1, liste: KUMAS, var_: (g) => g.ayak !== 2 },
];
export const gecerliKod = (s) => (typeof s === 'string' && /^[0-9a-z]{1,40}$/.test(s) ? s : '');
export const coz = (kod) => Object.fromEntries(ALANLAR.map((a, i) => { const n = parseInt(kod[i] ?? '0', 36); return [a.k, n < a.liste.length ? n : 0]; }));
export const kodla = (g) => ALANLAR.map((a) => (g[a.k] ?? 0).toString(36)).join('');
const T = (g) => kodla({ yapi: 1, boy: 1, ten: 2, ...g });

// hazır takımlar: teknede en çok görülen kılıklar
export const TAKIMLAR = [
  ['Tayfa', T({ sakal: 3, ust: 1, ustRenk: 1, altRenk: 0, ayak: 2 })],
  ['Kaptan', T({ yapi: 3, sacRenk: 7, biyik: 3, bas: 1, basRenk: 1, ust: 2, ustRenk: 0, alt: 1, altRenk: 2, ayakRenk: 3 })],
  ['Amatör', T({ sacRenk: 2, sakal: 1, bas: 1, basRenk: 9, gozluk: 1, ust: 0, ustRenk: 6, dis: 1, disRenk: 9, altRenk: 10, ayakRenk: 1 })],
  ['Fırtına', T({ yapi: 2, sacRenk: 1, sakal: 4, biyik: 2, bas: 3, basRenk: 0, ust: 4, ustRenk: 2, dis: 2, disRenk: 8, ayak: 1, ayakRenk: 3 })],
  ['Yağmur', T({ sacRenk: 2, sakal: 3, ust: 2, ustRenk: 3, dis: 3, disRenk: 7, alt: 1, altRenk: 3, ayak: 1, ayakRenk: 5 })],
  ['Denizci', T({ yapi: 0, ten: 1, sac: 5, sacRenk: 2, ust: 3, ustRenk: 0, alt: 1, altRenk: 0, ayakRenk: 1 })],
  ['Emekli', T({ ten: 1, sac: 3, sacRenk: 6, biyik: 2, bas: 2, ust: 0, ustRenk: 10, dis: 1, disRenk: 10, altRenk: 9, ayakRenk: 11 })],
];

// insan.js'in anladığı kılık
export function gorunumTipi(kod) {
  const g = coz(kod), renk = (k) => { const a = ALANLAR.find((x) => x.k === k); return a.liste[g[k]][1]; };
  const kapali = g.bas > 0, giyim = [];
  if (g.ust >= 2) giyim.push('uzunkol'); if (g.ust === 1) giyim.push('atlet'); if (g.ust === 3) giyim.push('cizgili'); if (g.ust === 4) giyim.push('kazak');
  if (g.dis) giyim.push(['', 'yelek', 'tulum', 'yagmurluk', 'canyelegi'][g.dis]);
  if (g.alt && g.dis !== 2) giyim.push('pantolon'); if (g.ayak === 1) giyim.push('cizme'); if (g.gozluk) giyim.push('gozluk'); if (g.boyun) giyim.push('boyunluk');
  if (g.bas === 3) giyim.push('bere'); if (g.bas === 4) giyim.push('kova');
  const bas = [g.bas === 1 && 'sapka', g.bas === 2 && 'hasir', g.sac === 4 ? 'uzunsac' : g.sac === 1 || g.sac === 2 ? null : 'sac'].filter(Boolean), dis = renk('disRenk');
  return {
    ten: renk('ten'), sac: renk('sacRenk'), tisort: renk('ustRenk'), sort: renk('altRenk'), ayakkabi: g.ayak === 2 ? renk('ten') : renk('ayakRenk'), cizmeRenk: renk('ayakRenk'),
    sapka: renk('basRenk'), bereRenk: renk('basRenk'), kovaRenk: renk('basRenk'), yelek: dis, tulum: dis, yagmurluk: dis, canyelegi: dis,
    bas, basKapali: kapali, sacTur: ['kisa', 'sifir', 'kazinmis', 'tepe', 'uzun', 'kuyruk', 'topuz'][g.sac],
    biyik: g.biyik > 0, biyikTur: g.biyik, sakal: g.sakal > 1, sakalTur: g.sakal, giyim,
    en: [0.9, 1, 1.1, 1.22][g.yapi], boy: [0.95, 1, 1.045][g.boy],
  };
}

// saklama: hesabı olanın görünüşü eski kayıtla birlikte buluta gider; misafirinki cihazda kalır
const YEREL = 'balik-gorunum' + (location.port === '8084' ? '-' + (new URLSearchParams(location.search).get('kim') ?? '') : '');
const dinleyen = new Set();
export const gorunum = {
  get kod() { return gecerliKod(kayit.eski.gor?.k) || (kayit.var ? '' : gecerliKod(localStorage.getItem(YEREL))); },
  yaz(kod) {
    if (kayit.var) kayit.gorunumYaz(kod); else try { localStorage.setItem(YEREL, kod); } catch { /* yer yok */ }
    dinleyen.forEach((f) => f());
  },
  dinle: (f) => { dinleyen.add(f); kayit.dinle(f); },
};
