// Liman: Çınaraltı kahvesi (tavla, çay, televizyon), rıhtıma bağlı tekneler, dükkân sahipleri, ağ ören balıkçı.
// Yerler iskelenin kendi ekseninde. Zayıf cihazda insanlar sade çizilir.
import * as THREE from 'three';
import { usta, YAP } from './filo.js';
import { dokula, tekneInsan } from './tekneler.js';
import { insanYap, TIPLER } from './insan.js';
import { grafik } from './grafik.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { dondur } from './heykel.js';
import { dolgula } from './kisi.js';
import { carsiKur, MARKET } from './carsi.js';
import { bakkalKur } from './bakkal.js';
import { kiyiya } from './tekne.js';

const DY = 0.8, KX = -16, KZ = 28; // kahvenin ortası
const MASA = [[-15, 24.1], [-19.3, 22.4], [-12.9, 23.1]];
// kişi: [tip, x, z, bakış, duruş]; bakış 0 = denize
const OTUR = 0.42;
const KISI = [
  // dükkân sahipleri başta: orta seviyede ilk dördü canlı çizilir
  { t: { ...TIPLER.tayfa, tisort: 0xf4f1e8, sort: 0x23303c, onluk: 0x8a2f2a, bas: ['sac'], biyik: true, sakal: false, sisman: 0.3, yuz: 1 }, x: -13.9, z: 25.5, y: 0.35, d: 'ayakta', r: '#f4f1e8' }, // kahveci
  { t: { ...TIPLER.tayfa, tisort: 0xe9e2cc, sort: 0x4b4438, onluk: 0x2f7d6b, bas: ['sac'], biyik: true, sakal: false, sisman: 0.55, yuz: 4 }, x: MARKET.x + 0.45, z: MARKET.on + 1.35, y: 0.1, d: 'ayakta', r: '#e9e2cc', bakkal: 1 }, // bakkal
  { t: { ...TIPLER.tayfa, tisort: 0x2e6a52, sort: 0x343b45, bas: ['sapka', 'sac'], sapka: 0x2b3c33, sakal: true, yuz: 3 }, x: 10.9, z: 22.75, y: 0.1, d: 'ayakta', r: '#2e6a52' }, // yemci
  { t: { ...TIPLER.abla, tisort: 0x2c5b8f, sort: 0x39424e, basortuRenk: 0xd9dfe6, yuz: 1 }, x: 17.4, z: 22.75, y: 0.15, d: 'ayakta', r: '#2c5b8f' }, // mağaza
  { t: { ...TIPLER.abla, giyim: ['tunik', 'etek', 'basortu'], tisort: 0xa8453a, sort: 0x39424e, basortuRenk: 0xeadfcb, yuz: 3 }, x: 27.5, z: 23.3, y: 0.1, d: 'ayakta', r: '#a8453a' }, // giyimci
  { t: { ...TIPLER.dede, tisort: 0x6b7f5a, sort: 0x4b4438, yuz: 5 }, x: -15.95, z: 24.1, y: -Math.PI / 2, d: 'otur', r: '#6b7f5a' },
  { t: { ...TIPLER.dede, tisort: 0x54687c, sort: 0x3d3a35, bas: ['sapka', 'sac'], sapka: 0x3a4148, yuz: 2, sisman: 0.5 }, x: -14.05, z: 24.1, y: Math.PI / 2, d: 'otur', r: '#54687c' },
  { t: { ...TIPLER.dede, tisort: 0xa8533a, sort: 0x43505a, bas: ['sapka', 'sac'], sapka: 0x23303c, yuz: 0 }, x: -8.05, z: 19.35, y: 2.2, d: 'otur', r: '#a8533a' }, // ağ ören
  { t: { ...TIPLER.dede, tisort: 0xd9d2c0, sort: 0x55606a, yuz: 3, boy: 0.93 }, x: -20.2, z: 22.4, y: -Math.PI / 2, d: 'otur', r: '#d9d2c0' },
];
// bağlı tekneler: [tip, renk, x, z, dönüş]
const TEKNE = [['girgir', '#2d6a8c', -24.5, 12.6, Math.PI / 2], ['taka', '#1f7a6c', 16.5, 14.1, -Math.PI / 2], ['kayik', '#c9572f', 24.4, 14.9, Math.PI / 2 + 0.06], ['taka', '#8a3b2a', 40, 13.9, -Math.PI / 2], ['yelken', '#2a4f86', 60, 13.6, Math.PI / 2]];
export const LIMAN_ENGEL = [
  [KX, KZ, 2.75, 1.85], ...MASA.map(([x, z]) => [x, z, 0.42]), ...KISI.map((k) => [k.x, k.z, k.d === 'otur' ? 0.42 : 0.3]), [-18.35, 22.4, 0.24], [-12.9, 22.15, 0.24], [-12, 23.4, 0.24], [-18.6, 24.4, 0.06], [-13.35, 24.4, 0.06],
];
export const LIMAN_TEKNE = [[-32, 12.6, 3.6], [-28, 12.6, 3.6], [-24, 12.6, 3.6], [-20, 12.6, 3.6], [-17, 12.6, 3.2], [13.6, 14.1, 2.2], [16.5, 14.1, 2.2], [19.4, 14.1, 2.2], [24.4, 14.9, 2.6], ...[37, 40, 43].map((x) => [x, 13.9, 2.2]), [60, 13.6, 5]];
export const kahvede = (gx, gz) => { const [x, z] = kiyiya(gx, gz); return x > -20.4 && x < -11.6 && z > 21.4 && z < 26.2; };

const dam = '#b9603c', mavi = '#2b6ea3', badana = '#f3efe4', agac = '#8a5a33';
function sandalye(u, x, z, y) { // tahta kahve sandalyesi
  const c = Math.cos(y), s = Math.sin(y), P = (a, b) => [x + a * c + b * s, z - a * s + b * c];
  u.kutu(0.42, 0.05, 0.42, '#c79a5b', x, OTUR, z, y);
  for (const [a, b] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) { const [X, Z] = P(a, b); u.kutu(0.04, b > 0 ? 0.92 : OTUR, 0.04, mavi, X, (b > 0 ? 0.92 : OTUR) / 2, Z, y); }
  for (const h of [0.62, 0.84]) { const [X, Z] = P(0, 0.18); u.kutu(0.38, 0.07, 0.03, mavi, X, h, Z, y); }
}
function kahveAgi() {
  const u = usta(), on = KZ - 1.8;
  u.kutu(5.4, 3, 3.6, badana, KX, 1.5, KZ); u.kutu(5.46, 0.5, 3.66, '#d9d2c2', KX, 0.25, KZ);
  for (const k of [-1, 1]) u.kutu(5.9, 0.1, 2.15, dam, KX, 3.42, KZ + k * 0.98, 0, k * 0.42); // kiremit çatı
  for (let i = 0; i < 15; i++) for (const k of [-1, 1]) u.kutu(0.09, 0.07, 2.12, '#a04f30', KX - 2.8 + i * 0.4, 3.5, KZ + k * 0.99, 0, k * 0.42);
  for (const k of [-1, 1]) u.koy(new THREE.CylinderGeometry(0.02, 1.95, 0.86, 3, 1).scale(1, 1, 0.03), badana, KX + k * 2.66, 3.36, KZ, 0, Math.PI / 2, 0);
  // kapı, pencereler, kepenkler
  u.kutu(1, 2.1, 0.06, '#2a2118', KX + 0.6, 1.05, on - 0.01); u.kutu(1.16, 0.1, 0.14, mavi, KX + 0.6, 2.14, on - 0.02); for (const k of [-1, 1]) { u.kutu(0.09, 2.1, 0.12, mavi, KX + 0.6 + k * 0.54, 1.05, on - 0.02); } u.kutu(0.5, 1.9, 0.05, mavi, KX + 1.38, 0.98, on - 0.14, -0.25);
  for (const x of [-1.9, 2.15]) { u.kutu(0.8, 1, 0.05, '#31505c', KX + x, 1.6, on - 0.02); u.kutu(0.9, 0.07, 0.16, mavi, KX + x, 1.06, on - 0.04); u.kutu(0.9, 0.07, 0.1, mavi, KX + x, 2.13, on - 0.04); u.kutu(0.04, 1, 0.08, mavi, KX + x, 1.6, on - 0.04); for (const k of [-1, 1]) u.kutu(0.3, 1.02, 0.05, mavi, KX + x + k * (x > 0 ? 0.42 : 0.58), 1.6, on - 0.05); }
  // sardunyalar: teneke saksıda
  for (const [x, z, r] of [[-1.9, on - 0.16, 1.18], [2.15, on - 0.16, 1.18]]) for (let i = -1; i < 2; i++) { u.koy(new THREE.CylinderGeometry(0.075, 0.065, 0.13, 8), i ? '#d8a126' : '#c9462f', KX + x + i * 0.24, r, z); u.koy(new THREE.IcosahedronGeometry(0.1, 0), '#4b7a35', KX + x + i * 0.24, r + 0.13, z); for (let j = 0; j < 4; j++) u.koy(new THREE.IcosahedronGeometry(0.038, 0), ['#d83a3a', '#e66a86', '#d83a3a'][i + 1], KX + x + i * 0.24 + Math.cos(j * 1.7) * 0.07, r + 0.19 + (j % 2) * 0.03, z + Math.sin(j * 1.7) * 0.07); }
  // çardak: direkler, kirişler, asma yaprakları
  for (const x of [KX - 2.6, KX + 2.65]) u.kutu(0.1, 2.5, 0.1, agac, x, 1.25, 24.4); u.kutu(5.6, 0.1, 0.1, agac, KX, 2.5, 24.4);
  for (let i = 0; i < 9; i++) u.kutu(0.07, 0.07, 2.2, agac, KX - 2.6 + i * 0.656, 2.56, 25.25);
  for (let i = 0; i < 130; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12543.123, f = a - Math.floor(a), g = b - Math.floor(b); u.koy(new THREE.PlaneGeometry(0.34, 0.3), ['#4d7d33', '#5f9240', '#3f6b2c'][i % 3], KX - 2.7 + f * 5.4, 2.6 + g * 0.12 - (i % 9 === 0 ? 0.25 : 0), 24.35 + g * 1.85, -1.4 + f * 0.5, g * 6); }
  for (let i = 0; i < 7; i++) { const x = KX - 2.2 + i * 0.75, z = 24.7 + (i % 3) * 0.5; for (let j = 0; j < 9; j++) u.koy(new THREE.IcosahedronGeometry(0.03, 0), '#5b2f5e', x + Math.cos(j * 2.4) * 0.05 * (1 - j / 12), 2.45 - j * 0.026, z + Math.sin(j * 2.4) * 0.05 * (1 - j / 12)); }
  // masalar, sandalyeler
  MASA.forEach(([x, z], i) => { u.kutu(0.74, 0.04, 0.74, i === 1 ? '#c94a3d' : '#3b78a8', x, 0.74, z); u.kutu(0.76, 0.02, 0.76, '#f4f1e6', x, 0.725, z); u.kutu(0.07, 0.72, 0.07, '#5b4330', x, 0.36, z); u.kutu(0.5, 0.05, 0.07, '#5b4330', x, 0.03, z, 0.78); u.kutu(0.5, 0.05, 0.07, '#5b4330', x, 0.03, z, -0.78); });
  sandalye(u, -15.95, 24.1, -Math.PI / 2); sandalye(u, -14.05, 24.1, Math.PI / 2); sandalye(u, -20.2, 22.4, -Math.PI / 2); sandalye(u, -18.35, 22.4, Math.PI / 2); sandalye(u, -12.9, 22.15, Math.PI); sandalye(u, -12, 23.4, Math.PI / 2 - 0.3);
  // tavla: açık kutu, pullar
  { const [x, z] = MASA[0], y = 0.77; for (const k of [-1, 1]) { u.kutu(0.25, 0.03, 0.42, '#6b3f22', x + k * 0.128, y, z); u.kutu(0.22, 0.004, 0.38, '#d9b27a', x + k * 0.128, y + 0.017, z); for (let i = 0; i < 6; i++) u.kutu(0.018, 0.002, 0.15, i % 2 ? '#5a2c1a' : '#a9713e', x + k * 0.128 - 0.09 + i * 0.036, y + 0.02, z + (i % 2 ? 0.1 : -0.1)); }
    for (let i = 0; i < 14; i++) u.koy(new THREE.CylinderGeometry(0.015, 0.015, 0.008, 8), i % 2 ? '#f3ecd8' : '#2b2320', x - 0.21 + (i * 5 % 12) * 0.036, y + 0.025, z + (i % 2 ? 1 : -1) * (0.17 - (i % 3) * 0.034)); for (const k of [0, 1]) u.kutu(0.014, 0.014, 0.014, '#fff', x + 0.06 + k * 0.04, y + 0.027, z + k * 0.03, k); }
  // çay bardakları
  for (const [x, z] of [[-15.3, 24.36], [-14.7, 23.84], [-19.45, 22.6], [-12.75, 23.25]]) { u.koy(new THREE.CylinderGeometry(0.055, 0.045, 0.012, 10), '#f6f3ea', x, 0.768, z); u.koy(new THREE.CylinderGeometry(0.026, 0.022, 0.07, 8), '#a8380f', x, 0.81, z); }
  // televizyon rafı, odun, süpürge, menü tahtası
  u.kutu(1.02, 0.64, 0.12, '#17191c', KX - 0.68, 2.05, on - 0.1);
  // ağ öreni saran ağ ve mantarlar
  for (let i = 0; i < 9; i++) u.koy(new THREE.SphereGeometry(0.045, 6, 5), '#e0a03a', -8.8 + Math.cos(i) * 0.5, 0.1 + (i % 3) * 0.05, 18.9 + Math.sin(i * 2) * 0.25);
  sandalye(u, KISI[5].x, KISI[5].z, KISI[5].y);
  giyimTezgahi(u); carsiKur(u);
  // rıhtımda kasalar, halat kangalı, can simidi
  for (const [x, z, n, r] of [[24.7, 23.6, 3, '#d9772b'], [25.3, 23, 2, '#3a7fb4']]) for (let i = 0; i < n; i++) { u.kutu(0.6, 0.2, 0.4, r, x, 0.11 + i * 0.22, z, i * 0.12); u.kutu(0.54, 0.02, 0.34, '#23303a', x, 0.215 + i * 0.22, z, i * 0.12); }
  for (const [x, z] of [[-3.2, 17.1], [21, 17.2]]) for (let i = 0; i < 4; i++) u.koy(new THREE.TorusGeometry(0.26 - i * 0.02, 0.03, 5, 16), '#cdbb8c', x, 0.03 + i * 0.05, z, Math.PI / 2);
  return u.bitir();
}
// giyim tezgâhı: tente, askılık, şapkalar, çizmeler, cansız manken, boy aynası
function giyimTezgahi(u) {
  const X = 27.1, on = 22, ar = 23.95, R = ['#b8433a', '#f2efe6'], tahta = '#9a6a3e', D = Math.PI;
  for (const x of [X - 1.75, X + 1.75]) { u.kutu(0.07, 2.35, 0.07, tahta, x, 1.17, on); u.kutu(0.07, 2.75, 0.07, tahta, x, 1.37, ar); }
  for (let i = 0; i < 12; i++) { const x = X - 1.9 + 0.317 * (i + 0.5); u.kutu(0.317, 0.03, 2.5, R[i % 2], x, 2.6, 22.85, 0, -0.17); u.kutu(0.317, i % 2 ? 0.2 : 0.26, 0.02, R[i % 2], x, 2.27, 21.62); }
  // tezgâh: örtülü masa, katlı kazaklar, şapkalar
  u.kutu(2.5, 0.05, 0.8, tahta, X - 0.2, 0.78, 22.55); u.kutu(2.44, 0.74, 0.03, '#2b5a7a', X - 0.2, 0.4, 22.17); for (let i = 0; i < 8; i++) u.kutu(0.05, 0.74, 0.035, '#346b90', X - 1.3 + i * 0.315, 0.4, 22.165);
  const kat = ['#c9b48a', '#a8453a', '#4c6f8e', '#7b858c', '#3f7f6a', '#e0b02c']; for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) u.kutu(0.3, 0.055, 0.34, kat[(k * 2 + i) % 6], X - 1.25 + k * 0.36, 0.84 + i * 0.058, 22.6, (i % 3 - 1) * 0.05);
  const sapka = (x, y, z, r, serit, hasir) => { u.koy(new THREE.CylinderGeometry(hasir ? 0.2 : 0.15, hasir ? 0.215 : 0.16, 0.012, 16), r, x, y, z); u.koy(new THREE.SphereGeometry(0.1, 12, 7, 0, 7, 0, 1.6).scale(1, 1.05, 1.1), r, x, y, z); u.koy(new THREE.CylinderGeometry(0.103, 0.105, 0.028, 14, 1, true), serit, x, y + 0.02, z); };
  sapka(X + 0.05, 0.815, 22.45, '#dcbf7c', '#7e2f25', 1); sapka(X + 0.5, 0.815, 22.45, '#e3ca8e', '#27425c', 1); sapka(X + 0.05, 0.815, 22.76, '#67663f', '#4a4930'); sapka(X + 0.42, 0.815, 22.78, '#27425c', '#1b2f42'); sapka(X + 0.8, 0.815, 22.62, '#b53a30', '#8d2a22');
  // askılık: tişört, gömlek, tulum, yağmurluk
  u.kutu(3.3, 0.045, 0.045, '#6d7478', X, 1.92, 23.72);
  const ask = (x, y, z, r, boy, kol, ry = 0.35) => { const c = Math.cos(ry), s = Math.sin(ry); u.koy(new THREE.TorusGeometry(0.035, 0.006, 4, 8, 4), '#555', x, y + 0.05, z, 0, ry); u.kutu(0.4, boy, 0.07, r, x, y - boy / 2, z, ry); u.kutu(0.44, 0.05, 0.075, r, x, y - 0.02, z, ry);
    for (const k of [-1, 1]) u.koy(new THREE.BoxGeometry(0.11, kol, 0.06), r, x + k * c * 0.235, y - 0.03 - kol * 0.48, z - k * s * 0.235, 0, ry, k * 0.16); };
  [['#f2efe6', 0.6, 0.22], ['#27425c', 0.62, 0.55], ['#e0b02c', 0.85, 0.6], ['#a8453a', 0.62, 0.55], ['#7a7447', 0.58, 0.1], ['#4c6f8e', 0.6, 0.22], ['#d9692a', 1.1, 0.1], ['#c9b48a', 0.6, 0.56], ['#e0641f', 0.52, 0.08]].forEach(([r, b, k], i) => ask(X - 1.42 + i * 0.355, 1.88, 23.72, r, b, k, 0.35 + (i % 3) * 0.14));
  // denizci tişörtünün çizgileri, ön direklerde asılı iki parça
  ask(X - 1.75, 1.95, 21.95, '#f2efe6', 0.6, 0.22, 0); for (let i = 0; i < 5; i++) u.kutu(0.405, 0.035, 0.075, '#27425c', X - 1.75, 1.8 - i * 0.1, 21.95);
  ask(X + 1.75, 1.95, 21.95, '#e0b02c', 0.9, 0.6, 0);
  // yerde çizmeler, botlar
  const cizme = (x, z, r, ry) => { u.koy(new THREE.CylinderGeometry(0.065, 0.055, 0.32, 9), r, x, 0.19, z); u.kutu(0.1, 0.09, 0.26, r, x - Math.sin(ry) * 0.07, 0.055, z - Math.cos(ry) * 0.07, ry); u.koy(new THREE.CylinderGeometry(0.069, 0.069, 0.025, 9), '#e6c04a', x, 0.33, z); };
  [['#2f5b47', 0], ['#2b3036', 0.45], ['#d9a21f', 0.9]].forEach(([r, d]) => { cizme(X - 1.1 + d, 21.95, r, 0.1); cizme(X - 0.95 + d, 21.95, r, -0.1); });
  // cansız manken: yelekli
  { const x = 25.2, z = 22.15; u.koy(new THREE.CylinderGeometry(0.17, 0.2, 0.03, 14), '#4a3a2a', x, 0.02, z); u.koy(new THREE.CylinderGeometry(0.018, 0.018, 0.9, 7), '#777', x, 0.46, z); u.koy(new THREE.CapsuleGeometry(0.155, 0.3, 4, 12).scale(1.15, 1, 0.8), '#f2efe6', x, 1.17, z); for (let i = 0; i < 4; i++) u.koy(new THREE.CylinderGeometry(0.181, 0.181, 0.03, 14, 1, true).scale(1, 1, 0.72), '#27425c', x, 1.02 + i * 0.09, z);
    for (const k of [-1, 1]) u.kutu(0.13, 0.44, 0.27, '#7a7447', x + k * 0.135, 1.18, z); u.koy(new THREE.SphereGeometry(0.095, 12, 9), '#d8c3a5', x, 1.6, z); sapka(x, 1.64, z, '#dcbf7c', '#7e2f25', 1); }
  // boy aynası
  u.kutu(0.56, 1.6, 0.05, '#7b4a27', 29.15, 0.86, 22.6, -0.55, -0.08); u.kutu(0.46, 1.48, 0.056, '#a9cbd8', 29.147, 0.86, 22.597, -0.55, -0.08);
}
LIMAN_ENGEL.push([26.9, 22.5, 1.28, 0.42], [27.1, 23.8, 1.75, 0.22], [25.35, 22, 0.1], [28.85, 22, 0.1], [25.2, 22.15, 0.24], [29.15, 22.6, 0.3]);
const EK_ENGEL = [[MARKET.x, 25.5, 2, 1.7], [MARKET.x - 1.75, 23.6, 0.75, 0.45], [MARKET.x + 1.75, 23.6, 0.75, 0.45], [24.7, 23.6, 0.4], [25.3, 23, 0.4]]; LIMAN_ENGEL.push(...EK_ENGEL);

export function limanKur({ ayrinti, isikNoktalari, tabela, sadelestir }) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), tekMat = dokula(mat.clone()), kok = new THREE.Group(), insanlar = [];
  ayrinti.add(kok); let kurulu = false, isteklim = -1, sade = null, gece = false, tekneler = [], maTv = 0, tv = null;
  const isik = isikNoktalari([[-17.6, DY + 2.35, 24.6, 0xffc070], [-15.9, DY + 2.35, 24.6, 0xff8f60], [-14.3, DY + 2.35, 24.6, 0xffc070], [-15.4, DY + 1.6, 26.1, 0xffd9a0], [-24.5, 9, 9, 0xfff2d0], [16.5, 4.5, 14.1, 0xfff2d0], [26.2, DY + 2.2, 22.6, 0xffd9a0], [28, DY + 2.2, 22.6, 0xffd9a0]], 1.7); isik.visible = false; kok.add(isik);
  // gece: çardakta ampul dizisi, yere ve duvara vuran sıcak ışık, pencere
  const geceK = new THREE.Group(); geceK.visible = false; kok.add(geceK);
  function geceKur() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,190,110,.75)'); gr.addColorStop(0.5, 'rgba(255,160,80,.28)'); gr.addColorStop(1, 'rgba(255,140,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    const im = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide });
    const p = (en, boy, X, y, z, rx, op = 1) => { const m = im.clone(); m.opacity = op; const n = new THREE.Mesh(new THREE.PlaneGeometry(en, boy), m); n.position.set(X, y, z); n.rotation.x = rx; n.renderOrder = 3; geceK.add(n); };
    p(9.5, 6.5, KX, DY + 0.03, 24.4, -Math.PI / 2, 0.75); p(7, 4.2, KX, DY + 1.7, KZ - 1.88, 0, 0.55); p(3, 3, 10.9, DY + 0.03, 22.2, -Math.PI / 2, 0.6); p(3, 3, 17.4, DY + 0.03, 22.2, -Math.PI / 2, 0.6); p(5, 4, 27.1, DY + 0.035, 22.2, -Math.PI / 2, 0.75); p(3.6, 2.4, 27.1, DY + 1.45, 23.55, 0, 0.45);
    const am = new THREE.InstancedMesh(new THREE.SphereGeometry(0.038, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffdf9a, toneMapped: false }), 22), o = new THREE.Object3D();
    for (let i = 0; i < 22; i++) { const u = (i % 11) / 10; o.position.set(KX - 2.6 + u * 5.2, DY + 2.42 - Math.sin(u * Math.PI * 2.5) ** 2 * 0.13, i < 11 ? 24.36 : 25.4); o.updateMatrix(); am.setMatrixAt(i, o.matrix); } geceK.add(am);
    const pn = new THREE.MeshBasicMaterial({ color: 0xffb765, toneMapped: false }); for (const x2 of [-1.9, 2.15]) for (const k of [-1, 1]) { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.94), pn); n.rotation.y = Math.PI; n.position.set(KX + x2 + k * 0.2, DY + 1.6, KZ - 1.856); geceK.add(n); }
  }
  function kur() {
    kurulu = true; geceKur();
    const g = new THREE.Mesh(kahveAgi(), mat); g.position.y = DY; g.castShadow = g.receiveShadow = true; kok.add(g);
    const t = tabela('ÇINARALTI KAHVESİ', 3.6, 0.5, '#7a2f22', '#fff3cf'); t.position.set(KX, DY + 2.92, 24.28); kok.add(t);
    const m = tabela('ÇAY 5 TL', 0.8, 0.42, '#22302a', '#f4efdc', 'oralet · tost'); m.position.set(-12.75, DY + 1.5, KZ - 1.84); kok.add(m);
    const b2 = tabela('ÇARŞI MARKET', 2.7, 0.46, '#2f5d50', '#fff3cf', 'bakkal · manav · soğuk içecek'); b2.position.set(MARKET.x, DY + 2.86, MARKET.on - 0.42); kok.add(b2);
    for (const [tip, renk, x, z, h] of TEKNE) { const [geo, , , kisiler] = YAP[tip](renk), b = new THREE.Mesh(geo, tekMat); if (tip === 'girgir') tekneInsan(kisiler, () => !!b.parent).then((a) => { if (a) b.add(a); }).catch(() => {}); b.position.set(x, 0, z); b.rotation.y = h; b.castShadow = tip !== 'gulet'; kok.add(b); tekneler.push(b); }
    const c = document.createElement('canvas'); c.width = 192; c.height = 108; const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace;
    tv = { x: c.getContext('2d'), d, an: -9 }; const e = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.53), new THREE.MeshBasicMaterial({ map: d, toneMapped: false })); e.rotation.y = Math.PI; e.position.set(KX - 0.68, DY + 2.05, KZ - 1.97); kok.add(e);
    sadelestir(kok);
  }
  // kahvedeki televizyonda maç: 20 oyuncu, top, skor
  function tvCiz(t) {
    const x = tv.x, f = t * 0.6, tx = 96 + Math.sin(f * 0.9) * 62 + Math.sin(f * 2.3) * 14, ty = 60 + Math.cos(f * 1.3) * 28;
    for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#2f8f3c' : '#37a046'; x.fillRect(i * 24, 0, 24, 108); }
    x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 1; x.strokeRect(6, 18, 180, 84); x.beginPath(); x.moveTo(96, 18); x.lineTo(96, 102); x.stroke(); x.beginPath(); x.arc(96, 60, 14, 0, 7); x.stroke();
    for (let i = 0; i < 20; i++) { const a = i * 2.4, k = 0.35 + (i % 5) * 0.06; const px = 24 + (i * 37 % 150), py = 26 + (i * 23 % 70); x.fillStyle = i % 2 ? '#fff4d8' : '#c8322c'; x.fillRect(px + (tx - px) * k * 0.5 + Math.sin(f + a) * 4, py + (ty - py) * k * 0.5 + Math.cos(f * 1.2 + a) * 3, 3, 5); }
    x.fillStyle = '#fff'; x.beginPath(); x.arc(tx, ty, 1.8, 0, 7); x.fill(); x.fillStyle = 'rgba(12,20,30,.8)'; x.fillRect(4, 3, 84, 12); x.fillStyle = '#fff'; x.font = 'bold 9px system-ui'; x.fillText(`KÖRFEZ 1-0 EGE  ${20 + Math.floor(t / 60) % 70}'`, 7, 12); tv.d.needsUpdate = true;
  }
  let bakkal = null, donukMat = null;
  function insanKur(n) {
    isteklim = n; for (const i of insanlar) i?.birak?.(); insanlar.length = 0; sade?.geometry.dispose(); sade?.removeFromParent(); sade = null;
    if (n < KISI.length) { const u = usta(); KISI.slice(n).forEach((k) => u.kisi(k.x, 0, k.z, k.y, k.r, k.d === 'otur')); sade = new THREE.Mesh(u.bitir(), mat); sade.position.y = DY; kok.add(sade); }
    const yerles = (i, k) => { const o = k.d === 'otur' ? 0.04 : 0; i.g.position.set(k.x + Math.sin(k.y) * o, DY, k.z + Math.cos(k.y) * o); i.g.rotation.y = k.y; };
    // canlı çizilmeyenler: sade biçim hemen görünür, arkasından gerçek kişinin donmuş hali gelir (kare başına bir kişi, takılma olmasın)
    (async () => {
      const l = []; for (const k of KISI.slice(n)) { const i = await insanYap(k.t, false); if (!i) return; if (isteklim !== n) { i.birak(); return; } yerles(i, k); for (let t = 0; t < 40; t++) i.poz(t * 0.05, k.d, 0, 0, Math.sin(k.x * 7) * 0.3, 0, 0); l.push(dondur(i)); i.birak(); await new Promise((r) => setTimeout(r, 30)); if (isteklim !== n) return; }
      if (!l.length || !sade) return; sade.geometry.dispose(); sade.geometry = mergeGeometries(l); sade.material = donukMat ??= (() => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, side: THREE.DoubleSide }); dolgula(m); return m; })(); sade.position.y = 0;
    })().catch(() => {}); // olmazsa sade biçim kalır
    KISI.slice(0, n).forEach((k) => insanYap(k.t, false).then((i) => { if (!i) return; if (isteklim !== n) return i.birak(); yerles(i, k); kok.add(i.g); insanlar.push({ ...i, k }); sadelestir(i.g); }));
  }
  return {
    vakit(g) { gece = g; isik.visible = geceK.visible = g; mat.color.setScalar(g ? 0.62 : 1); },
    guncelle(t, uzak) {
      if (uzak > 165) return; if (!kurulu) kur();
      tekneler.forEach((b, i) => { b.position.y = Math.sin(t * 0.7 + i * 1.7) * 0.05; b.rotation.z = Math.sin(t * 0.55 + i) * 0.012; });
      if (uzak > 70) return;
      const y = grafik.d.yansima, n = y >= 256 ? KISI.length : y >= 192 ? 4 : y >= 128 ? 2 : 0; if (n !== isteklim) insanKur(n);
      if (t - tv.an > 0.2 || t < tv.an) { tv.an = t; tvCiz(t); }
      bakkal ??= bakkalKur(kok, DY); bakkal(t, insanlar.find((i) => i.k.bakkal));
      insanlar.forEach((i, j) => i.k.bakkal || i.poz(t, i.k.d, 0, 0, Math.sin(t * 0.21 + j * 1.9) * 0.45, 0, 0));
    },
  };
}
