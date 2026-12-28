// Deniz ve hava değerleri: sıcaklık, basınç, rüzgâr, akıntı, dalga, ay. Hepsi oyun saatinden ve o anki rüzgâr/akıntıdan
// hesaplanır; teknedeki herkes aynı değeri görür, ağdan bir şey gitmez.
import { oyunAn, oyunSaati, saatIstahi } from './saat.js';
import { havaBak } from './hava.js';
import { deniz } from './deniz.js';
import { suIsisi } from './mevsim.js';
const SAAT = 3600e3, dal = (t, gun, faz) => Math.sin(t / (gun * 24 * SAAT) * Math.PI * 2 + faz);
// basınç önce düşer, bulut ve yağmur 3-6 saat sonra gelir
export function basincAl(ms) {
  let b = 0, y = 0; for (let i = 0; i < 6; i++) { const h = havaBak(ms + (0.5 + i * 1.1) * SAAT); b += h.bulut / 6; y += h.yagmur / 6; }
  return 1017.5 + 2.2 * dal(ms, 4.7, 1) + 1.1 * dal(ms, 0.5, 0.4) - b * 6 - y * 7;
}
const yuvar = (a, n = 1) => Math.round(a * n) / n;
export const kesir = (a, n = 1) => a.toFixed(n).replace('.', ',');
const YON8 = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
export const yonKisa = (d) => YON8[((Math.round(d / 45) % 8) + 8) % 8];
const AY = ['Yeni ay', 'Hilal', 'İlk dördün', 'Şişkin ay', 'Dolunay', 'Şişkin ay', 'Son dördün', 'Hilal'];
let son = null, sonAn = 0;
export function denizHava({ ruzgar, akinti, hava, mera }) { // ruzgar 0-1, akinti 0-0.8; ikisi de dünyada doğuya (+x) iter
  const an = performance.now(); if (son && an - sonAn < 900 && son.mera === mera) return son; sonAn = an;
  const ms = oyunAn(), s = oyunSaati(), p = basincAl(ms), p3 = basincAl(ms - 3 * SAAT), egim = p - p3;
  const gunes = Math.cos((s - 14.5) / 24 * Math.PI * 2), kn = 1 + ruzgar * 21;
  const havaC = 20.5 + 1.8 * dal(ms, 6.3, 2) + gunes * 3.8 - hava.bulut * 1.6 - hava.yagmur * 2.2 - ruzgar * 0.8;
  const ay = ((ms / (24 * SAAT) - 6.7) / 29.53 % 1 + 1) % 1;
  son = { mera, saat: s, hava: Math.round(havaC), su: yuvar(suIsisi() + 0.6 * dal(ms, 9, 0) + gunes * 0.3, 10), basinc: Math.round(p), egim,
    donuyor: egim < -2.2 ? 'bozuyor' : egim > 2.2 ? 'açıyor' : 'sakin',
    ruzgar: Math.round(kn), ruzgarAd: s > 10 && s < 19.5 ? 'İmbat' : 'Günbatısı', ruzgarYon: 90, akinti: yuvar(akinti * 1.25, 10), akintiYon: 90,
    dalga: yuvar(0.05 + deniz.g * 0.85, 10), bulut: hava.bulut, yagmur: hava.yagmur, gece: s < 5.7 || s > 20.8, istah: saatIstahi(s),
    ay: AY[Math.round(ay * 8) % 8], ayOran: Math.round((1 - Math.cos(ay * Math.PI * 2)) * 50), gecmis: null };
  son.gecmis = () => Array.from({ length: 25 }, (_, i) => basincAl(ms - (24 - i) * 0.5 * SAAT));
  return son;
}
export const havaSimge = (d) => d.yagmur > 0.05 ? 'yagmur' : d.bulut > 0.55 ? 'bulut' : d.gece ? 'ay' : 'gunes';
const HS = {
  gunes: '<circle cx="10" cy="10" r="3.800" fill="#ffd166"/><path d="M10 1.500v2.500M10 16v2.500M1.500 10H4M16 10h2.500M4 4l1.700 1.700M14.300 14.300L16 16M16 4l-1.700 1.700M5.700 14.300L4 16" stroke="#ffd166" stroke-width="1.800" stroke-linecap="round"/>',
  ay: '<path d="M13.500 2.500a8 8 0 1 0 4 11.500A7 7 0 0 1 13.500 2.500z" fill="#f2eccb"/>',
  bulut: '<path d="M5.500 16a4 4 0 0 1-.3-8A5 5 0 0 1 14.700 8 4 4 0 0 1 14.500 16z" fill="#cfdbe1"/>',
  yagmur: '<path d="M5.500 12a3.700 3.700 0 0 1-.3-7.300A5 5 0 0 1 14.700 5 3.600 3.600 0 0 1 14.500 12z" fill="#cfdbe1"/><path d="M6.500 14l-1 3.500M10.500 14l-1 3.500M14.500 14l-1 3.500" stroke="#6cc6ff" stroke-width="1.700" stroke-linecap="round"/>',
};
export const havaResim = (ad, b = 18) => `<svg viewBox="0 0 20 20" width="${b}" height="${b}">${HS[ad]}</svg>`;
// yukarı bakan ok; a: ekrana göre açı
export const okResim = (a, renk = '#fff', b = 15) => `<svg viewBox="0 0 20 20" width="${b}" height="${b}" style="transform:rotate(${Math.round(a)}deg)"><path d="M10 1l5.500 9H12v9H8v-9H4.500z" fill="${renk}"/></svg>`;
