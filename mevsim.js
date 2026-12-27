// Mevsim, gece ve ay: balığın iştahını değiştirir. Balığın yeri değişmez, herkesin radarı aynı kalır.
import { oyunAn, vakitAdi } from './saat.js';
import { TURLER } from './turler.js';
// türün Ege'de en iyi tutulduğu aylar [ilk, son]; genel amatör av bilgisine dayanır
export const MEVSIM = { cipura: [9, 12], levrek: [11, 3], sargoz: [10, 3], karagoz: [10, 4], melanur: [5, 10], mirmir: [5, 10], mercan: [5, 11], sinarit: [5, 11], kefal: [8, 11], barbun: [4, 7], istavrit: [9, 12], kolyoz: [6, 9], lufer: [9, 12], palamut: [8, 11], akya: [5, 10], lahoz: [6, 11], lambuka: [8, 11], avci: [6, 10], tombik: [7, 10], zargana: [8, 11], eskina: [4, 9], minekop: [4, 10], sarpa: [5, 10], migri: [5, 11], kirlangic: [10, 3], izmarit: [10, 4], tranca: [5, 11], iskarmoz: [6, 10] };
export const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const icinde = ([a, b], n) => (a <= b ? n >= a && n <= b : n >= a || n <= b);
let ay = 0, ayBak = 0; // gerçek takvim ayı, 1-12
export const buAy = () => { const n = performance.now(); if (!ay || n > ayBak) { ay = new Date(Date.now() + 3 * 3600e3).getUTCMonth() + 1; ayBak = n + 60000; } return ay; };
export const mevsimde = (t) => !!MEVSIM[t] && icinde(MEVSIM[t], buAy());
export const mevsimYazi = (t) => (MEVSIM[t] ? `${AYLAR[MEVSIM[t][0] - 1]} – ${AYLAR[MEVSIM[t][1] - 1]}` : 'Yıl boyu');
// ayın aydınlığı 0-1 (oyun takvimi; denizhava.js ile aynı hesap)
export const ayIsigi = () => (1 - Math.cos((((oyunAn() / 86400e3 - 6.7) / 29.53 % 1 + 1) % 1) * Math.PI * 2)) / 2;
export const GECECI = ['migri', 'eskina', 'lipsoz', 'minekop', 'lahoz', 'karagoz', 'mirmir', 'levrek', 'istavrit', 'lufer', 'sargoz'], GUNDUZCU = ['isparoz', 'cipura', 'hani', 'zargana', 'kefal', 'barbun', 'sarpa', 'lambuka', 'izmarit'];
const KARANLIK = ['levrek', 'karagoz', 'mirmir', 'migri', 'lufer'];
export function mevsimEtki(t) {
  let e = !MEVSIM[t] ? 1 : mevsimde(t) ? 1.2 : 0.85;
  if (vakitAdi() === 'gece') e *= GECECI.includes(t) ? 1.25 * (KARANLIK.includes(t) ? 1.12 - 0.24 * ayIsigi() : 1) : GUNDUZCU.includes(t) ? 0.6 : 1;
  return e;
}
export const bolOlan = (idler, n = 3) => idler.filter((t) => TURLER[t] && mevsimde(t)).slice(0, n).map((t) => TURLER[t].ad.replace(/ \(.*/, '').toLocaleLowerCase('tr'));
