// Tek tek seviye ayarı: Keyif ve Gerçek türün her biri kendi seviyelerini saklar. Ortadaki (2) türün kendi hâlidir, hiçbir şeyi değiştirmez.
import { ayar } from './ayar.js';
import { gercek } from './tur.js';

export const SEVIYE_AD = ['Çok az', 'Az', 'Normal', 'Çok', 'En çok'];
// [anahtar, ad, simge, seviye katları, kısa açıklama]
export const SEVLER = [
  ['vurus', 'Vuruş sıklığı', 'olta', [0.35, 0.65, 1, 1.6, 2.5], 'Balığın yemi ne kadar sık bulduğu.'],
  ['iri', 'İri balık', 'olta', [1.8, 1.35, 1, 0.75, 0.55], 'Boylu balıkların sürüdeki payı. Yeni gelen balıklarda görülür.'],
  ['sure', 'Tasma için süre', 'olta', [0.55, 0.75, 1, 1.4, 2], 'Balık vurunca kamışı kaldırmak için kalan süre.'],
  ['tutma', 'İğnenin tutması', 'igne', [2.2, 1.5, 1, 0.55, 0.2], 'Zamanında tasmalayınca iğnenin ağza oturması.'],
  ['kacma', 'Kaçma ihtimali', 'igne', [0.15, 0.5, 1, 1.7, 2.6], 'Çekerken ve kepçede balığın iğneyi atması.'],
  ['guc', 'Balığın gücü', 'kupa', [0.7, 0.85, 1, 1.18, 1.4], 'Kaçarken ne kadar sert çektiği.'],
  ['diren', 'Balığın dayanması', 'kupa', [0.5, 0.75, 1, 1.4, 2], 'Yorulana kadar geçen süre.'],
  ['kopma', 'Takımın kopması', 'tel', [0.2, 0.55, 1, 1.5, 2.2], 'Zorlanan misinanın ve iğnenin dayanamaması.'],
  ['yem', 'Yemin bitmesi', 'canta', [0.25, 0.6, 1, 1.5, 2.2], 'Tırtıklayan balığın yemi yemesi.'],
  ['coklu', 'Birden çok balık', 'canta', [0, 0.5, 1, 1.6, 2.4], 'Çok iğneli takımda ikinci, üçüncü balığın gelmesi.'],
  // yeni seviye hep sona eklenir: eski odadaki kayıtta karşılığı olmayan hane Normal sayılır
  ['bolluk', 'Balık yoğunluğu', 'balik', [0.35, 0.65, 1, 1.4, 1.9], 'Denizdeki sürü sayısı. Teknenin çevresi birkaç dakikada yeni hâline gelir.'],
  ['saat', 'Saate göre balık', 'gunes', [0, 0.5, 1, 1.7, 2.5], 'Balığın gün ağarırken ve akşamüstü canlanması. En azda her saat aynıdır, artırınca öğle ve gece durgunlaşır.'],
];
export const DENIZ_SEV = ['bolluk', 'saat']; // Ayarlar'da deniz kümesinde durur
const BOS = '2'.repeat(SEVLER.length), alan = (tur) => (tur ? 'sev1' : 'sev0');
// eksik, bozuk ya da başka sürümden gelen kayıtta tanınmayan her hane Normal sayılır
export const sevTemiz = (v) => [...BOS].map((_, i) => (/^[0-4]$/.test(String(v ?? '')[i] ?? '') ? String(v)[i] : '2')).join('');
export const sevOku = (i, tur = ayar.tur) => Number(sevTemiz(ayar[alan(tur)])[i]);
export function sevYaz(i, n, tur = ayar.tur) { const l = [...sevTemiz(ayar[alan(tur)])]; l[i] = String(Math.max(0, Math.min(4, Math.round(n) || 0))); ayar[alan(tur)] = l.join(''); }
export const sevSifirla = (tur = ayar.tur) => { ayar[alan(tur)] = BOS; };
export const sevDegisen = (tur = ayar.tur) => [...sevTemiz(ayar[alan(tur)])].filter((c) => c !== '2').length;
const SIRA = Object.fromEntries(SEVLER.map(([k], i) => [k, i]));
let ham = null, dizi = null; // her karede sorulur: yazı değişmedikçe yeniden çözülmez
export function kat(k) {
  const v = ayar[alan(gercek() ? 1 : 0)];
  if (v !== ham || !dizi) { ham = v; dizi = [...sevTemiz(v)].map((c, i) => SEVLER[i][3][c]); }
  return dizi[SIRA[k]];
}
