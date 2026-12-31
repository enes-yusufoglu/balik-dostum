// Ege balıkçı iskelesi: rıhtım, hal tezgâhı, buz makinesi, kapalı dükkânlar, kayıklar.
// İskelenin ekseni, bağlı duran teknenin eksenidir: tekne bağlıyken güverte ve rıhtım tek yürüme alanı olur.
import { birlestir, duzBirles } from './birlestir.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { dunyaya, yerele } from './yon.js';
import { kara, zemin, KIC, TERS, kiyiya } from './tekne.js';
import { guverteY } from './deniz.js';
import { balikCiz } from './balikcizim.js';
import { TURLER, MERALAR } from './turler.js';
import { insanYap, TIPLER } from './insan.js';
import { MARKET } from './carsi.js';
import { fiyatSurum } from './halfiyat.js';
import { gunlukOran, kiloFiyati, CESITLER } from './para.js';
import { oyunGunu } from './saat.js';
import { grafik } from './grafik.js';
import { patiKur, HAYVAN } from './pati.js';
import { limanKur, LIMAN_ENGEL, LIMAN_TEKNE } from './liman.js';
import { susKur } from './sus.js';

export const SAHA = 270; // av sahasının yarıçapı, metre
export const UZAK = 320; // meradan iskeleye yol, metre
const YON = { foca: 55, tasburun: 15, kazikli: 110, didim: -20, bodrum: 135, kusadasi: 95, karaburun: -110 }; // önü açık yön (derece, 0 = kuzey)
// bağlı teknenin dünyadaki yeri: baş denize, meraya bakar
export function iskelePozu(mera) { const a = (YON[mera] ?? 0) * Math.PI / 180; return { x: Math.sin(a) * UZAK, z: -Math.cos(a) * UZAK, h: Math.PI - a }; }
for (const id in MERALAR) MERALAR[id].liman = iskelePozu(id);
// bağlanacak yerin dünyadaki hâli. ters: burun rıhtıma dönük, iskelenin doğu yanında; düz: eski yer, burun denize
export function yanasmaPozu(mera, ters) { const p = iskelePozu(mera); if (!ters) return p; const [x, z] = dunyaya(p, ...TERS); return { x, z, h: Math.atan2(Math.sin(p.h + Math.PI), Math.cos(p.h + Math.PI)) }; }
export const iskeleden = (mera, X, Z) => { const [x, z] = yerele(iskelePozu(mera), X, Z); return { x, z }; };
// yolun dışına taşma: mera çevresi ile iskele arasındaki kuşaktan kaç metre çıkıldı (eksi: içeride)
export function yolDisi(mera, x, z, yolAcik) {
  const m = Math.hypot(x, z); if (!yolAcik) return m - SAHA;
  const p = iskelePozu(mera), u = Math.max(0, Math.min(1, (x * p.x + z * p.z) / (UZAK * UZAK)));
  return Math.min(m - SAHA, Math.hypot(x - p.x * u, z - p.z * u) - 55);
}

const DY = 0.8;
// ---------- yürüme ----------
export const kiyiAlani = (x, z) => (x > 3.58 && x < 5.3 && z > -7.75 && z < 16.4) || (x > -12.6 && x < 21.6 && z > 16.25 && z < 30.6); // kıyı ekseninde
kara.alan = (x, z) => (kara.gecit && Math.abs(z - 2.5) < 0.26 && x > 1.2 && x < 4) || kiyiAlani(...kiyiya(x, z)); // güverte ekseninde
const K = (x, z, w, h) => [x, z, w, h];
kara.engel = [
  K(4, 23.6, 3.85, 1.95), K(8.62, 22.95, 0.3, 0.55), K(-0.7, 23.05, 0.32, 0.5), 
  K(14.5, 25.4, 4.6, 2.1), [-9.5, 18.6, 0.9], [-12.4, 21, 0.3], [-11.7, 21.3, 0.3],
  [9.4, 20.6, 0.18], [10.3, 21.2, 0.18], [8.9, 21.5, 0.18], [9.6, 21.15, 0.3], [4.95, -7.1, 0.3], [3.6, -7.3, 0.12], [3.6, -3.2, 0.12], [3.6, 7.4, 0.12], [5.12, -3.4, 0.12],
  ...[-6.6, 4.6, 14.6].map((z) => [5.41, z, 0.05]), ...[-12, -6, 15, 21].map((x) => [x, 17.4, 0.06]), ...[-9, -4, 8.5, 13, 18].map((x) => [x, 16.55, 0.13]),
  ...HAYVAN, ...LIMAN_ENGEL, // kedi ile köpek gezer: yerleri canlı
  [-12.5, 26, 0.2], [9, 28.6, 0.2], [20.6, 29, 0.2], [-2.2, 29.8, 0.2],
];
export const TEZGAH = [4, 21.1], BAS_YER = [3.3, 18.2];
// buradan aşağısı oyuncunun güverte eksenindeki yerini alır
const ek = (f) => (x, z) => f(...kiyiya(x, z));
export const tezgahta = ek((x, z) => Math.abs(x - 4) < 4.2 && z > 19.4 && z < 21.9);
export const patide = ek((x, z) => HAYVAN.some(([a, b]) => Math.hypot(x - a, z - b) < 1.45));
export const dukkanda = ek((x, z) => (z > 20.3 && z < 23.4 ? (Math.abs(x - 14.5) < 4.2 ? 'magaza' : Math.abs(x - MARKET.x) < 2 && z > 20.7 ? 'market' : '') : ''));
// tekneye dönüş yolu: rıhtım → iskele → geçit → güverte
export function donusYolu(kx, kz) {
  if (kara.ters) {
    const [x, z] = kiyiya(kx, kz), y = [], g = TERS[1] - 2.5; if (z > 15.6) { if (Math.abs(x - 4.5) > 1.4) y.push([x, x > 0 ? 19.4 : 20.1], [4.5 + Math.sign(x - 4.5) * 0.6, 19.4]); y.push([4.45, 15.4]); }
    if (Math.abs(z - g) > 0.4 || x < TERS[0] - 3.8) y.push([4.45, g]); return [...y.map((n) => kiyiya(...n)), [0.55, 2.5]];
  }
  const x = kx, z = kz, y = []; if (z > 15.6) { if (Math.abs(x - 4.5) > 1.4) y.push([x, x > 0 ? 19.4 : 20.1], [4.5 + Math.sign(x - 4.5) * 0.6, 19.4]); y.push([4.45, 15.4]); } if (z > 2.9 || z < 2.1 || x > 3.8) y.push([4.45, 2.5]); y.push([0.55, 2.5]); return y; }

// dünyadaki çarpışma halkaları [x, z, yarıçap]: iskele ve rıhtım
const TEPELER = [[-75, 156, 90, 46], [62, 186, 112, 64], [165, 150, 78, 34], [-190, 150, 85, 30], [2, 108, 54, 27]]; // [x, z, yarıçap, yükseklik]
export function iskeleEngeli(mera) {
  const p = iskelePozu(mera), l = [];
  for (let z = -7.2; z < 16; z += 1.5) l.push([4.45, z, 1.1]);
  for (let x = -60; x <= 68; x += 4) l.push([x, 20.4, 4.4]);
  l.push(...LIMAN_TEKNE);
  // limanın arkasındaki toprak ve tepeler: tekne yamacın içine giremez
  for (let x = -64; x <= 72; x += 34) l.push([x, 58, 32]);
  for (const [x, z, r] of TEPELER) l.push([x, z, r * 1.24]);
  return l.map(([x, z, r]) => [...dunyaya(p, x, z), r]);
}

// ---------- görüntü ----------
function tabela(yazi, en, boy, zeminR, yaziR, alt = '') {
  const c = document.createElement('canvas'); c.width = Math.min(1024, Math.round(en * 150)); c.height = Math.round(c.width * boy / en);
  const x = c.getContext('2d'); x.fillStyle = zeminR; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = yaziR; x.lineWidth = c.height * 0.05; x.strokeRect(c.height * 0.09, c.height * 0.09, c.width - c.height * 0.18, c.height * 0.82);
  x.fillStyle = yaziR; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold ${c.height * (alt ? 0.44 : 0.58)}px Georgia, serif`; x.fillText(yazi, c.width / 2, c.height * (alt ? 0.38 : 0.53), c.width * 0.9);
  if (alt) { x.font = `${c.height * 0.24}px system-ui, sans-serif`; x.fillText(alt, c.width / 2, c.height * 0.74, c.width * 0.9); }
  return resim(c, en, boy);
}
function resim(c, en, boy, ek = {}) {
  const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(en, boy), new THREE.MeshStandardMaterial({ map: d, roughness: 0.7, ...ek }));
  m.rotation.y = Math.PI; m.receiveShadow = true; return m;
}
const kum = (boy, ciz) => { const c = document.createElement('canvas'); c.width = c.height = boy; ciz(c.getContext('2d'), boy); const d = new THREE.CanvasTexture(c); d.wrapS = d.wrapT = THREE.RepeatWrapping; d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4; return d; };
const r = (a, b) => a + Math.random() * (b - a);
// kenarları tutan doku: her leke komşu karolara da çizilir, dikiş görünmez
const sarmal = (b, x, y, f) => { for (const i of [-b, 0, b]) for (const j of [-b, 0, b]) f(x + i, y + j); };
const leke = (c, b, x, y, R, renk, a) => sarmal(b, x, y, (u, v) => { if (u < -R || v < -R || u > b + R || v > b + R) return; const g = c.createRadialGradient(u, v, 0, u, v, R); g.addColorStop(0, `rgba(${renk},${a})`); g.addColorStop(1, `rgba(${renk},0)`); c.fillStyle = g; c.fillRect(u - R, v - R, R * 2, R * 2); });
// badana: geniş yumuşak ton farkı, çapraz fırça izi, seyrek kıl çatlak
const badanaCiz = (c, b) => {
  c.fillStyle = '#fbf8f1'; c.fillRect(0, 0, b, b);
  for (let i = 0; i < 40; i++) leke(c, b, r(0, b), r(0, b), r(b * 0.15, b * 0.4), i % 2 ? '222,212,192' : '255,255,255', r(0.05, 0.13));
  c.lineCap = 'round';
  for (let i = 0; i < 340; i++) { const x = r(0, b), y = r(0, b), l = r(18, 60), e = r(-0.5, 0.5), k = Math.random() < 0.5; c.strokeStyle = `rgba(${k ? '176,164,142' : '255,255,255'},${r(0.05, k ? 0.13 : 0.3)})`; c.lineWidth = r(0.8, 2.6); sarmal(b, x, y, (u, v) => { c.beginPath(); c.moveTo(u, v); c.quadraticCurveTo(u + l * 0.5, v + l * e * 0.3, u + l, v + l * e); c.stroke(); }); }
  for (let i = 0; i < 3; i++) { let x = r(0, b), y = r(0, b); c.strokeStyle = 'rgba(120,108,90,.22)'; c.lineWidth = 0.9; const n = []; for (let j = 0; j < 9; j++) n.push([x += r(-9, 9), y += r(3, 12)]); sarmal(b, 0, 0, (u, v) => { c.beginPath(); n.forEach(([p, q], j) => c[j ? 'lineTo' : 'moveTo'](p + u, q + v)); c.stroke(); }); }
};
// rıhtım betonu: ince mıcır, yumuşak nem lekesi
const betonCiz = (c, b) => {
  c.fillStyle = '#f4f1ea'; c.fillRect(0, 0, b, b);
  for (let i = 0; i < 44; i++) leke(c, b, r(0, b), r(0, b), r(b * 0.1, b * 0.34), i % 2 ? '110,105,94' : '255,255,255', r(0.03, 0.08));
  for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(${Math.random() < 0.6 ? '70,66,58' : '255,255,250'},${r(0.08, 0.3)})`; const q = r(0.6, 2.2); c.fillRect(r(0, b), r(0, b), q, q * r(0.6, 1.3)); }
};
// ağaç: gövde kürelerinin yüzüne yaprak kümeleri dizilir (tek çizim)
const yaprakla = (m, adet) => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  for (let i = 0; i < 46; i++) { const a = r(0, 6.3), q = Math.sqrt(Math.random()) * 46; x.save(); x.translate(64 + Math.cos(a) * q, 64 + Math.sin(a) * q); x.rotate(a + r(-0.7, 0.7)); const t = r(0.55, 1); x.fillStyle = `rgb(${190 * t | 0},${215 * t | 0},${140 * t | 0})`; x.beginPath(); x.ellipse(0, 0, 12, 5, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(235,245,190,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(-10, 0); x.lineTo(10, 0); x.stroke(); x.restore(); }
  const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace;
  const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ map: d, alphaTest: 0.45, side: THREE.DoubleSide }), adet);
  const p = m.geometry.attributes.position, n = m.geometry.attributes.normal, o = new THREE.Object3D(), v = new THREE.Vector3(), w = new THREE.Vector3(), renk = new THREE.Color(), ix = m.geometry.index, no = (k) => ix ? ix.getX(k) : k, A = new THREE.Vector3(), D = new THREE.Vector3(), E = new THREE.Vector3(), top = [];
  let tum = 0; for (let k = 0; k < (ix ? ix.count : p.count); k += 3) { A.fromBufferAttribute(p, no(k)); D.fromBufferAttribute(p, no(k + 1)).sub(A); E.fromBufferAttribute(p, no(k + 2)).sub(A); top.push(tum += D.cross(E).length()); }
  for (let i = 0; i < adet; i++) { // büyük üçgene çok yaprak düşsün
    const h = Math.random() * tum; let a = 0, b = top.length - 1; while (a < b) { const o2 = (a + b) >> 1; if (top[o2] < h) a = o2 + 1; else b = o2; }
    let s = Math.random(), t = Math.random(); if (s + t > 1) { s = 1 - s; t = 1 - t; }
    v.set(0, 0, 0); w.set(0, 0, 0); [1 - s - t, s, t].forEach((q, j) => { v.addScaledVector(A.fromBufferAttribute(p, no(a * 3 + j)), q); w.addScaledVector(A.fromBufferAttribute(n, no(a * 3 + j)), q); });
    o.position.copy(v).addScaledVector(w, r(0.04, 0.24)); o.position.x += r(-0.12, 0.12); o.position.y += r(-0.12, 0.12); o.position.z += r(-0.12, 0.12);
    w.x += r(-0.7, 0.7); w.y += r(-0.5, 0.7); w.z += r(-0.7, 0.7); o.lookAt(w.add(o.position)); o.rotateZ(r(0, 6.3)); o.scale.setScalar(r(0.5, 0.9)); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    im.setColorAt(i, renk.setHSL(r(0.2, 0.27), r(0.32, 0.5), r(0.3, 0.5)));
  }
  for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) - n.getX(i) * 0.2, p.getY(i) - n.getY(i) * 0.16, p.getZ(i) - n.getZ(i) * 0.2); // iç kütle yaprakların arkasında kalır
  p.needsUpdate = true; m.material.color.multiplyScalar(0.6); im.computeBoundingSphere(); m.add(im);
};
// mağazanın içi: arka duvarda kamışlar, rafta makineler ve misinalar, önde tezgâh
function vitrinCiz() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 364; const x = c.getContext('2d'), kutu = (r2, a, b, e, y) => { x.fillStyle = r2; x.fillRect(a, b, e, y); };
  const g = x.createLinearGradient(0, 0, 0, 364); g.addColorStop(0, '#5a4a36'); g.addColorStop(0.35, '#a88a60'); g.addColorStop(1, '#4b3b2a'); x.fillStyle = g; x.fillRect(0, 0, 1024, 364);
  for (let i = 0; i < 1024; i += 64) kutu('rgba(50,34,20,.35)', i, 0, 3, 364);
  const renk = ['#1d2630', '#8c2f2a', '#23527a', '#2f5d3b', '#3a3a3a', '#b07a28'];
  for (let i = 0; i < 15; i++) { const a = 40 + i * 25, u = 26 + (i * 37) % 34; x.strokeStyle = renk[i % 6]; x.lineCap = 'round'; x.lineWidth = 5; x.beginPath(); x.moveTo(a, 262); x.lineTo(a + 4, 130); x.stroke(); x.lineWidth = 2.5; x.beginPath(); x.moveTo(a + 4, 130); x.lineTo(a + 7, u); x.stroke(); kutu('#c9a36b', a - 4, 214, 8, 40); }
  kutu('#6b4c2c', 26, 150, 400, 8);
  for (let s = 0; s < 3; s++) { const y = 92 + s * 66; kutu('#6b4c2c', 460, y, 530, 9); kutu('rgba(0,0,0,.28)', 460, y + 9, 530, 7);
    for (let i = 0; i < 13; i++) { const a = 484 + i * 40, k = renk[(i * 5 + s) % 6];
      if (s === 0) { x.fillStyle = k; x.beginPath(); x.arc(a, y - 18, 14, 0, 7); x.fill(); x.fillStyle = '#d9dde0'; x.beginPath(); x.arc(a, y - 18, 7, 0, 7); x.fill(); x.strokeStyle = '#c4c9cc'; x.lineWidth = 3; x.beginPath(); x.moveTo(a, y - 18); x.lineTo(a + 17, y - 30); x.stroke(); }
      else if (s === 1) { kutu('#e8e4d8', a - 13, y - 30, 26, 30); kutu(k, a - 13, y - 22, 26, 13); }
      else { kutu(k, a - 15, y - 24, 30, 24); kutu('rgba(255,255,255,.55)', a - 9, y - 17, 18, 6); } } }
  kutu('#7a5733', 0, 272, 1024, 92); kutu('#c49a63', 0, 264, 1024, 14); for (let i = 0; i < 1024; i += 128) kutu('rgba(40,26,14,.45)', i, 278, 3, 86);
  const u = x.createLinearGradient(0, 0, 0, 90); u.addColorStop(0, 'rgba(0,0,0,.6)'); u.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = u; x.fillRect(0, 0, 1024, 90);
  return c;
}
// Yemci: arkada camlı dolap ve sahte yem panosu, önde canlı yem kovaları ve strafor kutular
function yemciCiz() {
  const c = document.createElement('canvas'); c.width = 768; c.height = 476; const x = c.getContext('2d'), kutu = (r2, a, b, e, y) => { x.fillStyle = r2; x.fillRect(a, b, e, y); };
  const g = x.createLinearGradient(0, 0, 0, 476); g.addColorStop(0, '#2c4a44'); g.addColorStop(0.4, '#6f9a8c'); g.addColorStop(1, '#2b433c'); x.fillStyle = g; x.fillRect(0, 0, 768, 476);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { x.strokeStyle = 'rgba(255,255,255,.07)'; x.strokeRect(i * 64, j * 60, 64, 60); }
  kutu('#5b4126', 24, 58, 330, 172); kutu('#c9b78f', 32, 66, 314, 156); // sahte yem panosu
  for (let i = 0; i < 24; i++) { const a = 58 + (i % 8) * 37, b = 92 + Math.floor(i / 8) * 50, k = ['#d2503a', '#2a6f8f', '#e8c33a', '#dfe8ee', '#4d9b52', '#e07b39'][(i * 5) % 6]; x.fillStyle = k; x.beginPath(); x.ellipse(a, b, 14, 5, 0.5, 0, 7); x.fill(); x.strokeStyle = '#444'; x.lineWidth = 1.5; x.beginPath(); x.arc(a + 8, b + 11, 4, 0, 3.6); x.stroke(); x.fillStyle = '#111'; x.beginPath(); x.arc(a - 8, b - 4, 1.8, 0, 7); x.fill(); }
  kutu('#dfe8ea', 400, 44, 336, 196); kutu('#a8d4de', 412, 56, 312, 172); // soğutuculu dolap
  for (let s = 0; s < 3; s++) { kutu('#e9f4f6', 412, 106 + s * 58, 312, 5); for (let i = 0; i < 6; i++) { const a = 424 + i * 50; kutu(['#f3e6e4', '#f0b39c', '#b9c8d2', '#6d5a50', '#f7dcb0', '#c98a6a'][(i + s * 2) % 6], a, 76 + s * 58, 40, 30); kutu('#ffffffaa', a + 4, 84 + s * 58, 32, 9); } }
  kutu('rgba(255,255,255,.16)', 430, 56, 44, 172); kutu('#8b6238', 0, 330, 768, 146); kutu('#c49a63', 0, 320, 768, 16);
  for (let i = 0; i < 5; i++) { const a = 74 + i * 156; x.fillStyle = ['#2f6fa3', '#e9e4d6', '#c8452f', '#e9e4d6', '#2f6fa3'][i]; x.beginPath(); x.moveTo(a - 52, 262); x.lineTo(a + 52, 262); x.lineTo(a + 40, 326); x.lineTo(a - 40, 326); x.fill(); x.fillStyle = '#1b3a44'; x.beginPath(); x.ellipse(a, 262, 52, 13, 0, 0, 7); x.fill();
    for (let j = 0; j < 14; j++) { x.fillStyle = ['#e8967a', '#6d5a50', '#b9c8d2', '#c9785a', '#dcb48a'][i]; x.beginPath(); x.ellipse(a + r(-40, 40), 261 + r(-7, 5), r(5, 10), 3.5, r(-1, 1), 0, 7); x.fill(); } }
  x.fillStyle = '#fff3cf'; x.font = 'bold 34px Georgia, serif'; x.textAlign = 'center'; x.fillText('Taze yem geldi', 384, 408); x.font = '24px Georgia, serif'; x.fillText('mamun · çimçim · kurt · sülünez', 384, 444);
  return c;
}
// tek dükkânın içi: solda yem dolabı, sağda kamış ve makine rafları
function dukkanCiz() {
  const c = document.createElement('canvas'); c.width = 1376; c.height = 364; const x = c.getContext('2d');
  x.drawImage(vitrinCiz(), 352, 0); x.drawImage(yemciCiz(), 154, 0, 460, 476, 0, 0, 352, 364); x.fillStyle = '#5b4126'; x.fillRect(347, 0, 10, 364);
  return c;
}
const TEZGAH_BALIK = ['cipura', 'levrek', 'barbun', 'sinarit', 'kupes', 'mercan', 'istavrit'];

// Rıhtımın iki yanındaki taş dolgu: suya doğru inen iri kireç taşları, tek çizim. Yerleri sabittir, herkes aynısını görür.
function tasDolgu(x0, x1) {
  let t = Math.round(Math.abs(x0 * 97)) + 5; const z01 = () => { t = (t * 16807) % 2147483647; return t / 2147483647; }, ar = (a, b) => a + z01() * (b - a);
  const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 0.86 + 0.17 * Math.sin(v.x * 4.1 + v.y * 3.3) * Math.cos(v.z * 3.7 - v.y * 2.1) + (Math.abs(v.y) > 0.7 ? -0.12 : 0.04); p.setXYZ(i, v.x * k * 1.15, v.y * k * 0.8, v.z * k); }
  g.computeVertexNormals();
  const yer = [], yon = Math.sign(x1 - x0);
  for (let x = x0; (x1 - x) * yon > 0; x += yon * ar(1, 1.35)) for (let s = 0; s < 4; s++) yer.push([x + ar(-0.5, 0.5), -0.45 + s * 0.52 + ar(-0.12, 0.15), 17.3 + s * 1.05 + ar(-0.35, 0.35), ar(0.62, 1.08)]);
  const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ map: kum(256, (k, b) => {
    k.fillStyle = '#e9e6df'; k.fillRect(0, 0, b, b);
    for (let i = 0; i < 2600; i++) { k.fillStyle = Math.random() < 0.55 ? `rgba(70,62,50,${0.05 + Math.random() * 0.17})` : `rgba(255,253,245,${0.1 + Math.random() * 0.3})`; k.beginPath(); k.arc(Math.random() * b, Math.random() * b, 0.5 + Math.random() ** 3 * 3, 0, 7); k.fill(); }
    for (let i = 0; i < 16; i++) { let x = Math.random() * b, y = Math.random() * b; k.strokeStyle = 'rgba(60,52,42,.3)'; k.lineWidth = 0.8; k.beginPath(); k.moveTo(x, y); for (let j = 0; j < 6; j++) k.lineTo(x += (Math.random() - 0.5) * 34, y += Math.random() * 16); k.stroke(); }
  }) }), yer.length), o = new THREE.Object3D(), c = new THREE.Color();
  yer.forEach(([x, y, z, b], i) => {
    o.position.set(x, y, z); o.rotation.set(ar(-0.5, 0.5), ar(0, 6.3), ar(-0.5, 0.5)); o.scale.set(b * ar(0.85, 1.2), b, b * ar(0.85, 1.15)); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    m.setColorAt(i, c.set(z01() < 0.3 ? 0xb5a68a : z01() < 0.5 ? 0x9f998c : 0xc4bba6).multiplyScalar((y < 0.1 ? 0.45 : y < 0.6 ? 0.8 : 1) * ar(0.85, 1.08)));
  });
  m.name = 'tasDolgu'; m.receiveShadow = true; m.computeBoundingSphere(); return m;
}
// ada: kıyının arkasındaki tepeler için, isikNoktalari: gece lambaları (dunya.js verir)
export function kiyiKur({ sahne, ada, isikNoktalari, sadelestir }) {
  const kok = new THREE.Group(); kok.name = 'kiyi'; sahne.add(kok);
  let yakin = null, uzak = null, satici = null, saticiIstendi = false, mera = null, poz = iskelePozu(null), bagli = false, gece = false, uzaklik = 1e9, tablo = null, tabloGun = -1, lamba = null, duvarlar = null;
  const ayrinti = new THREE.Group(), ipler = new THREE.Group(), tepe = new THREE.Group(), ipDuz = new THREE.Group(), ipTers = new THREE.Group(); kok.add(ayrinti, ipler, tepe); ipler.add(ipDuz, ipTers); ipler.visible = false; ipTers.visible = false;
  const toprak = new THREE.Mesh(new THREE.BoxGeometry(136, 2.6, 66.8), new THREE.MeshLambertMaterial({ color: 0xa89c78 })); toprak.position.set(4, DY - 1.36, 64.6); tepe.add(toprak);
  for (const [x, w] of [[-38.5, 51], [45, 46]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, 26), toprak.material); m.position.set(x, DY - 1.5, 33); tepe.add(m); }
  for (const [x, z, y, h] of TEPELER) tepe.add(ada(x, z, y, h, 0.9));
  // kıyı kayaları: rıhtımın iki yanı düz bitmesin
  for (const [x, z, y, h] of [[-24, 30, 9, 5.5], [-40, 31, 11, 6], [-60, 32, 11.9, 5], [33, 30, 9, 5.5], [49, 31, 11, 6], [68, 32, 11.9, 5], [-22, 50, 11.9, 8], [32, 50, 11.9, 9]]) tepe.add(ada(x, z, y, h, 0.8));
  birlestir(tepe); // tepeler, kayalar, toprak: denizden tek çizim
  const taslar = [tasDolgu(-14.2, -72), tasDolgu(23.2, 76)], tasUzak = new THREE.IcosahedronGeometry(1.02, 0).scale(1.1, 0.78, 1); tasUzak.computeVertexNormals(); let tasSade = false;
  for (const m of taslar) m.userData.tas = m.geometry; tepe.add(...taslar);

  const hazir = new GLTFLoader().loadAsync('./model/iskele.glb').then(({ scene }) => {
    const tahta = kum(512, (c, b) => { c.fillStyle = '#d9c4a4'; c.fillRect(0, 0, b, b); for (let i = 0; i < 420; i++) { const y = r(0, b); c.strokeStyle = `rgba(${Math.random() < 0.6 ? '74,56,38' : '250,240,220'},${r(0.05, 0.2)})`; c.lineWidth = r(0.6, 2); c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(b * 0.3, y + r(-5, 5), b * 0.7, y + r(-5, 5), b, y); c.stroke(); } });
    const beton = kum(512, betonCiz), siva = kum(512, badanaCiz);
    scene.updateMatrixWorld(true);
    const al = (ad) => { const g = scene.getObjectByName(ad); g?.traverse((m) => {
      if (!m.isMesh) return; const k = m.material, a = k.name; m.receiveShadow = true; m.castShadow = ad !== 'uzak' && !['cam', 'buzz', 'asfalt'].includes(a);
      if (a === 'tahta' || a === 'kazik') k.map = tahta; if (a === 'beton' || a === 'tas' || a === 'asfalt') k.map = beton; if (a.startsWith('siva')) { k.map = siva; if (!k.userData.yansi) { k.userData.yansi = 1; k.color.lerp(new THREE.Color(0xfffaf0), 0.55); k.emissive = k.color.clone(); k.emissiveMap = siva; (duvarlar ??= []).push(k); } }
      if (a === 'lamba') { lamba ??= []; k.emissive = new THREE.Color(0xffd08a); k.emissiveIntensity = 0; lamba.push(k); }
      if (a === 'buzz') { k.roughness = 0.35; k.emissive = new THREE.Color(0x9fc4d6); k.emissiveIntensity = 0.12; }
    }); return g; };
    yakin = al('yakin'); uzak = al('uzak'); // 'gecit' basamakları artık yok: teknenin kendi pasarelası var (pasarel.js)
    // tekne 5,2 m'den 6,4 m'ye genişledi: iskele, yanındaki kayıklar ve basamaklar 60 cm dışarı kayar (rıhtım yerinde)
    for (const g of [yakin, uzak]) g?.traverse((m) => { if (!m.isMesh || ['tas', 'beton', 'asfalt'].includes(m.material.name)) return; const p = m.geometry.attributes.position; let n = 0; for (let i = 0; i < p.count; i++) { const x = p.getX(i); if (p.getZ(i) < 16.12 && x > 1.9 && x < 7.6) { p.setX(i, x + 0.6); n++; } } if (n) { p.needsUpdate = true; m.geometry.computeBoundingSphere(); } });
    // rıhtım kısaldı (x -13..22): boş uçları tepeye bıraktı. Uçtaki lamba, ağaç ve babalar içeri alınır, fazlası betonun içine gömülür
    for (const g of [yakin, uzak]) g?.traverse((m) => { if (!m.isMesh) return; const a = m.material.name, p = m.geometry.attributes.position; let n = 0;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (x > -12.6 && x < 21.4) continue; const gom = () => { p.setXYZ(i, -8, -1, 24); n++; }, git = (X, Z = 0) => { p.setX(i, x + X); p.setZ(i, z + Z); n++; };
        if (['beton', 'tas', 'asfalt'].includes(a) || a.startsWith('siva')) { p.setX(i, Math.min(22, Math.max(-13, x))); n++; }
        else if (a === 'demir' || a === 'lamba') { if (z < 17) gom(); else git(x < 0 ? 4 : -3); }
        else if (a === 'govde' || a === 'yaprak') { if (x > 0) git(-6.4, 4.5); else if (x < -14.6) gom(); } }
      if (n) { p.needsUpdate = true; m.geometry.computeBoundingSphere(); m.geometry.computeBoundingBox(); } });
    const agaclar = []; for (const g of [yakin, uzak]) g?.traverse((m) => { if (m.isMesh && m.material.name === 'yaprak') agaclar.push(m); }); agaclar.forEach((m) => yaprakla(m, grafik.d.sadeMalzeme ? 2000 : 3000));
    // mağaza açık: kepengi yukarı sarılı dursun 
    yakin.traverse((m) => { if (m.material?.name !== 'kepenk') return; const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 2.94 - (2.94 - p.getY(i)) * 0.1); p.needsUpdate = true; m.geometry.computeBoundingSphere(); });
    kok.add(uzak); ayrinti.add(yakin); sadelestir(kok); birles(); vakit(gece);
  }).catch((e) => console.warn('iskele yüklenemedi', e));

  const DOKULU = ['tahta', 'kazik', 'tas', 'beton', 'asfalt', 'siva', 'sivab', 'lamba', 'buzz'];
  function birles() { for (const g of [yakin, uzak]) duzBirles(g, grafik.d.sadeMalzeme, DOKULU); }
  const koy = (m, x, y, z, rx = 0) => { m.position.set(x, y, z); if (rx) m.rotation.x = rx; ayrinti.add(m); return m; };
  koy(tabela('BALIK HALİ', 5.2, 0.62, '#12385a', '#fff7e2'), 4, DY + 3.32, 20.42);
  const pati = patiKur(DY); ayrinti.add(pati.kok);
  const liman = limanKur({ ayrinti, isikNoktalari, tabela, sadelestir });
  const sus = susKur({ kok: ayrinti, isikNoktalari, DY, sade: grafik.d.sadeMalzeme });
  koy(tabela('YEM VE AV DÜKKÂNI', 6.4, 0.85, '#2d5b3a', '#fff3cf', 'canlı yem · kamış · makine · misina'), 14.5, DY + 3.55, 23.12);
  const vitrin = koy(resim(dukkanCiz(), 7.9, 2.09), 14.5, 1.895, 23.34); // ışıklı dükkân: güneşten etkilenmez, gece sıcak ışık
  vitrin.material = new THREE.MeshBasicMaterial({ map: vitrin.material.map });
  // buzun üstündeki balıklar: her göz ayrı tür
  TEZGAH_BALIK.forEach((t, i) => {
    if (!TURLER[t]) return;
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    for (let j = 0; j < 5; j++) { x.save(); x.translate(128, 32 + j * 48); x.rotate(r(-0.09, 0.09)); x.shadowColor = 'rgba(30,50,60,.5)'; x.shadowBlur = 6; x.shadowOffsetY = 3; balikCiz(x, TURLER[t], r(-8, 8), 0, 205, { sola: (i + j) % 2 === 0 }); x.restore(); }
    const m = resim(c, 0.82, 0.92, { transparent: true, alphaTest: 0.2, roughness: 0.35 }); m.rotation.set(-Math.PI / 2 - 0.2, 0, Math.PI, 'XYZ'); koy(m, 1 + i, DY + 0.985, 22.25);
  });
  // teknenin yaslandığı doğu kenar: lastikler ve kıç halatının babası
  const kara_ = new THREE.MeshStandardMaterial({ color: 0x1b1d1f, roughness: 0.95 });
  for (const z of [-4.6, -1.6, 2.6, 5.6]) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.085, 8, 18).rotateY(Math.PI / 2), kara_); m.castShadow = true; koy(m, 5.42, 0.42, z); }
  { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.34, 12), kara_); m.castShadow = true; koy(m, 5.12, DY + 0.17, -3.4); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 12), kara_); koy(t, 5.12, DY + 0.34, -3.4); }
  { // bağlama halatları
    const mat = new THREE.MeshStandardMaterial({ color: 0xcfc3a2, roughness: 0.9 });
    const T = ([x, y, z]) => [TERS[0] - x, y, TERS[1] - z];
    for (const [a, b, ters] of [[[3.59, DY + 0.28, -7.3], [2, 1.13, -6.9]], [[3.59, DY + 0.28, 7.4], [2.98, 0.98, KIC - 0.7]], [[3.59, DY + 0.28, -3.2], [2.02, 1.13, -6.8]],
      [[5.12, DY + 0.28, -3.4], T([2.98, 0.98, KIC - 0.7]), 1], [[8.5, DY + 0.28, 16.55], T([2.02, 1.13, -6.8]), 1], [[13, DY + 0.28, 16.55], T([-2.02, 1.13, -6.8]), 1]]) {
      const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), o = p.clone().lerp(q, 0.5); o.y -= Math.max(0.22, p.distanceTo(q) * 0.07);
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p, o, q), 14, 0.016, 6), mat); m.castShadow = true; (ters ? ipTers : ipDuz).add(m);
    }
  }
  const lambalar = [...[-6.6, 4.6, 14.6].map((z) => [4.93, DY + 3.32, z, 0xffc878]), ...[-12, -6, 15, 21].map((x) => [x - 0.48, DY + 3.32, 17.4, 0xffc878]), ...[1.8, 4, 6.2].map((x) => [x, DY + 2.1, 22.1, 0xfff0c8])];
  const hale = isikNoktalari(lambalar, 2.1); kok.add(hale);
  // lambaların yere vuran ışığı: gerçek ışık yerine yerdeki parıltı, zayıf bilgisayarı yormaz
  const havuz = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,205,130,.75)'); g.addColorStop(0.5, 'rgba(255,190,110,.26)'); g.addColorStop(1, 'rgba(255,180,100,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    const d = new THREE.CanvasTexture(c), m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: d, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }), lambalar.length), M = new THREE.Matrix4();
    lambalar.forEach(([x2, , z], i) => m.setMatrixAt(i, M.makeScale(i > 2 ? 9 : 4.5, 1, i > 2 ? 9 : 9).setPosition(i < 3 ? 4.45 : x2, DY + 0.03, i > 6 ? 21 : z))); m.frustumCulled = false; m.visible = false; ayrinti.add(m); return m; })();

  function tabloCiz(gun) { // hal tahtası: günün fiyatı ve dünden farkı
    tabloGun = gun + fiyatSurum() * 1e6;
    const c = document.createElement('canvas'); c.width = 1536; c.height = 768; const x = c.getContext('2d');
    x.fillStyle = '#1c2b26'; x.fillRect(0, 0, 1536, 768); x.strokeStyle = '#a5794a'; x.lineWidth = 26; x.strokeRect(13, 13, 1510, 742);
    x.fillStyle = '#f4efdc'; x.font = 'bold 40px Georgia, serif'; x.textBaseline = 'middle'; x.fillText('BUGÜNKÜ TEZGÂH FİYATI · TL/kg', 52, 60, 1430);
    const satir = Math.ceil(CESITLER.length / 3), ara = 625 / satir, L = [...CESITLER].sort((a, b) => kiloFiyati(b, gun) - kiloFiyati(a, gun));
    L.forEach((v, i) => { const sx = 52 + Math.floor(i / satir) * 488, y = 118 + (i % satir) * ara, f = gunlukOran(v.t, gun) - gunlukOran(v.t, gun - 1);
      x.fillStyle = '#e9e2c9'; x.font = '29px Georgia, serif'; x.textAlign = 'left'; x.fillText(v.ad, sx, y, 280); x.textAlign = 'right'; x.font = 'bold 30px Georgia, serif'; x.fillText(Math.round(kiloFiyati(v, gun)).toLocaleString('tr-TR'), sx + 392, y);
      x.fillStyle = f >= 0 ? '#7fd88f' : '#ff8d7a'; x.font = '24px Georgia, serif'; x.fillText(f >= 0 ? '▲' : '▼', sx + 430, y); x.textAlign = 'left'; });
    if (tablo) { tablo.removeFromParent(); tablo.material.map.dispose(); tablo.geometry.dispose(); }
    tablo = koy(resim(c, 3.9, 1.95), 1.9, DY + 1.84, 25.1);
  }
  function vakit(g) { gece = g; liman.vakit(g); sus.vakit(g); vitrin.material.color.set(g ? 0xffd9a0 : 0xe6e2da); hale.visible = g; havuz.visible = g; for (const k of lamba ?? []) { k.emissiveIntensity = g ? 2.6 : 0; if (k.userData.sade) k.userData.sade.emissiveIntensity = g ? 2.6 : 0; }
    for (const k of duvarlar ?? []) for (const m of [k, k.userData.sade]) if (m) m.emissiveIntensity = isikG; } // gündüz yerden ve denizden yansıyan ışık
  let isikG = 0.2; function isik(g) { isikG = 0.2 - 0.185 * g; for (const k of duvarlar ?? []) for (const m of [k, k.userData.sade]) if (m) m.emissiveIntensity = isikG; }
  function kaydir(t) {
    const ters = Math.cos(t.h - poz.h) < 0; if (ters !== kara.ters) { kara.ters = ters; ipDuz.visible = !ters; ipTers.visible = ters; }
    const [x, z] = yerele(t, poz.x, poz.z); kok.position.set(x, 0, z); kok.rotation.y = poz.h - t.h;
    uzaklik = Math.hypot(x, z); ayrinti.visible = uzaklik < (grafik.d.sadeMalzeme ? 105 : 150);
    const u = grafik.d.uzak, s = u > 3.9 || uzaklik > (u > 2.4 ? 40 : 90) - (tasSade ? 8 : 0); if (s !== tasSade) { tasSade = s; for (const m of taslar) m.geometry = s ? tasUzak : m.userData.tas; } // uzakta taş 80 yerine 20 üçgen
  }
  return {
    hazir: Promise.all([hazir, pati.hazir]), tepe,
    kok, kaydir, vakit, isik, birles,
    get uzaklik() { return uzaklik; }, get poz() { return poz; },
    mera(id) { mera = id; poz = iskelePozu(id); },
    bagla(v) { bagli = v; kara.acik = v; ipler.visible = v; },
    pati,
    guncelle(t) {
      pati.guncelle(t, uzaklik); liman.guncelle(t, uzaklik);
      if (uzaklik > 170) return;
      const g = oyunGunu(); if (g + fiyatSurum() * 1e6 !== tabloGun && uzaklik < 60) tabloCiz(g);
      if (!saticiIstendi && uzaklik < 60) { saticiIstendi = true; insanYap({ ...TIPLER.tayfa, tisort: 0xf2f0e8, sort: 0x26384a, bas: ['sapka', 'sac'], sapka: 0xe9e6da, sisman: 0.45, biyik: true, sakal: false, yuz: 2 }, true).then((i) => { if (!i) return; satici = i; i.g.position.set(4.6, DY, 24.05); ayrinti.add(i.g); sadelestir(i.g); }); }
      satici?.poz(t, 'tezgah', 0, 0, Math.sin(t * 0.23) * 0.5, 0, 0);
    },
  };
}
// karadaki kişi tekneyle sallanmaz: tekne ekseninde çizilen gövdenin yükseklik düzeltmesi
export const karaYuksek = (x, z, kat) => { const [y, s] = zemin(x, z, kat); return y - (1 - s) * guverteY(x, z); };
