// Mevsim, gece, ay ve su sıcaklığı: balığın iştahını ve merada hangi türün çoğaldığını (göç) değiştirir.
import { oyunAn, vakitAdi } from './saat.js';
import { TURLER } from './turler.js';
// türün Ege'de en iyi tutulduğu aylar [ilk, son]; genel amatör av bilgisine dayanır
export const MEVSIM = { loligo: [10, 3], sivriburun: [10, 4], tekir: [4, 9], ahtapotb: [10, 5], cipura: [9, 12], levrek: [11, 3], sargoz: [10, 3], karagoz: [10, 4], melanur: [5, 10], mirmir: [5, 10], mercan: [5, 11], sinarit: [5, 11], kefal: [8, 11], barbun: [4, 7], istavrit: [9, 12], kolyoz: [6, 9], lufer: [9, 12], palamut: [8, 11], akya: [5, 10], lahoz: [6, 11], lambuka: [8, 11], avci: [6, 10], tombik: [7, 10], zargana: [8, 11], eskina: [4, 9], minekop: [4, 10], sarpa: [5, 10], migri: [5, 11], kirlangic: [10, 3], izmarit: [10, 4], tranca: [5, 11], iskarmoz: [6, 10] };
export const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const icinde = ([a, b], n) => (a <= b ? n >= a && n <= b : n >= a || n <= b);
let ay = 0, ayBak = 0; // gerçek takvim ayı, 1-12
export const buAy = () => { const n = performance.now(); if (!ay || n > ayBak) { ay = new Date(Date.now() + 3 * 3600e3).getUTCMonth() + 1; ayBak = n + 60000; } return ay; };
export const mevsimde = (t) => !!MEVSIM[t] && icinde(MEVSIM[t], buAy());
export const mevsimYazi = (t) => (MEVSIM[t] ? `${AYLAR[MEVSIM[t][0] - 1]} – ${AYLAR[MEVSIM[t][1] - 1]}` : 'Yıl boyu');
// Ege'de deniz suyunun aylık yüzey sıcaklığı (yaklaşık uzun yıllar ortalaması); ay ortaları arasında yumuşak geçer
const SU_AY = [15.8, 15.2, 15.4, 16.6, 19.2, 22.4, 24.4, 24.9, 23.6, 21.3, 18.9, 16.9];
export function suIsisi(ms = Date.now()) {
  const d = new Date(ms + 3 * 3600e3), a = d.getUTCMonth() + (d.getUTCDate() - 15) / 30.4, i = Math.floor(a), k = a - i;
  return SU_AY[(i + 12) % 12] * (1 - k) + SU_AY[(i + 13) % 12] * k;
}
// göç: açık suyun gezginleri mevsimi dışında meradan çekilir, yerli balık azalır ama kalır
const GOCMEN = ['palamut', 'lambuka', 'akya', 'avci', 'tombik', 'lufer', 'kolyoz', 'zargana', 'iskarmoz', 'migri'];
const uzakAy = ([a, b], n) => Math.min((a - n + 12) % 12, (n - b + 12) % 12);
export const goc = (t) => (!MEVSIM[t] ? 1 : mevsimde(t) ? 1.35 : GOCMEN.includes(t) ? (uzakAy(MEVSIM[t], buAy()) < 2 ? 0.45 : 0.12) : uzakAy(MEVSIM[t], buAy()) < 2 ? 0.85 : 0.6);
export const cekilen = (idler, n = 3) => idler.filter((t) => TURLER[t] && goc(t) < 0.2).slice(0, n).map((t) => TURLER[t].ad.replace(/ \(.*/, '').toLocaleLowerCase('tr'));
// ayın aydınlığı 0-1 (oyun takvimi; denizhava.js ile aynı hesap)
export const ayIsigi = () => (1 - Math.cos((((oyunAn() / 86400e3 - 6.7) / 29.53 % 1 + 1) % 1) * Math.PI * 2)) / 2;
export const GECECI = ['loligo', 'migri', 'eskina', 'lipsoz', 'minekop', 'lahoz', 'karagoz', 'mirmir', 'levrek', 'istavrit', 'lufer', 'sargoz', 'sivriburun', 'ahtapotb'], GUNDUZCU = ['yazili', 'benekli', 'tekir', 'isparoz', 'cipura', 'hani', 'zargana', 'kefal', 'barbun', 'sarpa', 'lambuka', 'izmarit'];
const KARANLIK = ['loligo', 'levrek', 'karagoz', 'mirmir', 'migri', 'lufer'];
// iştah saatten çok keyfe bağlı: her tür kendi zamanında, 15-35 dakikada bir açılır kapanır; teknedeki herkes için aynıdır
const keyifler = new Map(); let keyifDk = -1;
export function keyif(t) {
  const dk = Math.floor(Date.now() / 6e4); if (dk !== keyifDk) { keyifDk = dk; keyifler.clear(); }
  let k = keyifler.get(t); if (k != null) return k;
  const ka = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h = Math.imul(h ^ h >>> 15, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  const o = Math.floor(ka(t) * 1000); k = 0.6 + 1.1 * ka(t + ':' + Math.floor((dk + o) / (15 + o % 21))) ** 1.4; keyifler.set(t, k); return k;
}
export function mevsimEtki(t) {
  let e = keyif(t) * (!MEVSIM[t] ? 1 : mevsimde(t) ? 1.2 : 0.85);
  if (vakitAdi() === 'gece') e *= GECECI.includes(t) ? 1.1 * (KARANLIK.includes(t) ? 1.12 - 0.24 * ayIsigi() : 1) : GUNDUZCU.includes(t) ? 0.85 : 1;
  return e;
}
export const bolOlan = (idler, n = 3) => idler.filter((t) => TURLER[t] && mevsimde(t)).slice(0, n).map((t) => TURLER[t].ad.replace(/ \(.*/, '').toLocaleLowerCase('tr'));
