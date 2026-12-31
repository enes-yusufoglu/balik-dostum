// Balıklar: türe özgü modeller, derinlikte gezinme, yemleme, sıçrama ve kaynama.
import * as THREE from 'three';
import { kayit } from './kayit.js';
import { ruzgar, suY } from './deniz.js';
import { grafik } from './grafik.js';
import { TURLER, MERALAR, KOVA, noktaBul, derinlikAl } from './turler.js';
import { don, dunyaya, yerele, tasiyici } from './yon.js';
import { ortakKur } from './ortak.js';
import { oyunAn, vakitAdi } from './saat.js';
import { mevsimde, ayIsigi, goc } from './mevsim.js';
import { SAPAR, sapPay } from './huylar.js';
import { gercek, gercekOran, KATLAR } from './tur.js';
import { kat as sevKat } from './seviye.js';
import { yogunlukHesapla } from './yogunluk.js';
import { gecitler, gecitYeri, gecitYolu } from './gecit.js';

const ceker = (id, tur) => KOVA[tur]?.ceker[id] ?? 0;
import { deri, pulCiz, egri, burun, yuzgecler, gozYeri } from './balikcizim.js';

import { boyAdi } from './bilgi.js';
import { BICIM, CIFTLIK_SURU } from './suru.js';
import { suruKur } from './baliksuru.js';
for (const [kimlik, t] of Object.entries(TURLER)) t.kimlik = kimlik;

// tohumlu zar: aynı mera, aynı saat dilimi ve aynı sürü numarası her bilgisayarda aynı balığı verir
const karma = (...n) => { let h = 2166136261; for (const x of n) for (const c of String(x)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const tohumlu = (...n) => { let a = karma(...n); return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
let zar = Math.random;
const zarla = (z, is) => { const e = zar; zar = z; try { return is(); } finally { zar = e; } };
const y4 = (x) => Math.round(x * 1e4) / 1e4;
const rastgele = (a, b) => a + zar() * (b - a);
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
// 100 balığın 50'si küçük, 35'i orta, 13'ü iri, 2'si rekorluk; kalabalık sürüde iri daha az
const boyOrani = (kalabalik) => { const r = zar(), k = kalabalik ? 0.6 : 1; return r < 0.02 * k ? rastgele(0.72, 1) : r < 0.15 * k ? rastgele(0.42, 0.72) : r < 0.5 * (kalabalik ? 0.85 : 1) ? rastgele(0.18, 0.42) : rastgele(0.02, 0.18); };
// yüzeydeki balık dalgayla kalkıp iner, derindeki etkilenmez; güvertedeki tekneyle oynar (ekY oyundan gelir)
const yuzeyPayi = (b) => b.ekY ?? (b.y < 0.1 ? suY(b.x, b.z) * Math.exp(Math.min(0, b.y) * 0.8) : 0);
export function agirlikliSec(liste, agirlik) {
  let r = zar() * liste.reduce((t, x) => t + agirlik(x), 0);
  return liste.find((x) => (r -= agirlik(x)) <= 0) ?? liste[0];
}

const dokular = {};
function doku(t) {
  if (dokular[t.kimlik]) return dokular[t.kimlik];
  let r = deri(t); if (grafik.zayif) { const k = document.createElement('canvas'); k.width = r.width / 2; k.height = r.height / 2; k.getContext('2d').drawImage(r, 0, 0, k.width, k.height); r = k; }
  const d = new THREE.CanvasTexture(r);
  d.colorSpace = THREE.SRGBColorSpace;
  d.anisotropy = 4;
  return (dokular[t.kimlik] = d);
}

// pul kabartması: her pul arkadakinin üstüne biner; sürü balıklarında çok ince, müren ve palamutta deri pürüzsüz
const PUL = { ahtapotb: 0, balon: 0, trakonya: 0.007, tekir: 0.025, yazili: 0.013, benekli: 0.018, loligo: 0, migri: 0, palamut: 0, kolyoz: 0.007, istavrit: 0.009, sardalya: 0.014, lufer: 0.012, zargana: 0.008, akya: 0.008, levrek: 0.015, kefal: 0.024, barbun: 0.026, lahoz: 0.01, iskorpit: 0.008, lipsoz: 0.009, hani: 0.013, eskina: 0.022, minekop: 0.02, lambuka: 0.005, avci: 0.007, iskarmoz: 0.007, tombik: 0, izmarit: 0.017, sarpa: 0.018, kirlangic: 0.007 };
const pullar = {};
const pulDoku = (b) => (pullar[b] ??= new THREE.CanvasTexture(pulCiz(b, grafik.zayif ? 512 : 1024)));
// yüzgeç zarı: ışınlar koyu, aradaki zar yarı saydam
let yuzgecZari;
const zarDoku = () => {
  if (yuzgecZari) return yuzgecZari;
  const k = document.createElement('canvas'); k.width = 64; k.height = 8;
  const c = k.getContext('2d'), g = c.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, '#b4b4b4'); g.addColorStop(0.16, '#ffffff'); g.addColorStop(0.3, '#c2c2c2'); g.addColorStop(0.65, '#aaaaaa'); g.addColorStop(1, '#b4b4b4');
  c.fillStyle = g; c.fillRect(0, 0, 64, 8);
  yuzgecZari = new THREE.CanvasTexture(k); yuzgecZari.wrapS = yuzgecZari.wrapT = THREE.RepeatWrapping; yuzgecZari.repeat.set(42, 1); return yuzgecZari;
};

// oltaya gelebilecek balığın dokusu, balık daha gelmeden hazırlanır: ayrı işçi boyar, oyun yalnız karta yükler (her çağrıda bir iş). İşçisi olmayan tarayıcıda boş anda burada boyanır. İş kalmayınca false
const hazirDoku = new Set(), gelen = []; let isci;
function isciAc() {
  if (isci !== undefined) return isci;
  try {
    if (typeof OffscreenCanvas === 'undefined') throw 0;
    isci = new Worker(new URL('./balikisci.js', import.meta.url), { type: 'module' });
    isci.onmessage = ({ data: g }) => { bekleyen = null; if (g.hata) { isci.terminate(); isci = null; } else gelen.push(g); };
    isci.onerror = () => { isci?.terminate(); isci = null; bekleyen = null; };
  } catch { isci = null; }
  return isci;
}
let bekleyen = null;
export function dokuHazirla(idler, cizici) {
  const g = gelen.shift();
  if (g) {
    const depo = g.b == null ? dokular : pullar, yer = g.b == null ? g.id : g.b; if (depo[yer]) return true;
    const t = new THREE.DataTexture(new Uint8Array(g.v.buffer), g.en, g.boy); t.flipY = true; t.generateMipmaps = true; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
    if (g.b == null) { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; } t.needsUpdate = true; depo[yer] = t; cizici.initTexture(t); return true;
  }
  if (bekleyen) return true;
  for (const id of idler) { const t = TURLER[id]; if (!t) continue; const p = PUL[id] ?? 0.021;
    for (const [ad, var_, f, b] of [['d' + id, dokular[id], () => doku(t)], ['p' + p, pullar[p], () => pulDoku(p), p]]) {
      if (hazirDoku.has(ad)) continue; hazirDoku.add(ad); if (var_) continue;
      if (isciAc()) { bekleyen = ad; isci.postMessage({ ad, id, b, bol: grafik.zayif ? 2 : 1 }); } else cizici.initTexture(f());
      return true;
    } }
  return false;
}
// önceden derlenecek örnekler: sudaki balık saydam, eldeki opak çizilir; ikisinin gölgelendiricisi ayrıdır
export const balikOrnek = (t) => [false, true].map((saydam) => { const g = balikModeli(t); if (saydam) g.traverse((n) => { if (n.material) n.material.transparent = true; }); return g; });
export function balikModeli(t) {
  const g = new THREE.Group();
  const N = 44, M = 24, bas = burun(t), p = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const s = bas * i / N, ust = egri(t.profil.ust, s), alt = egri(t.profil.alt, s);
    const orta = (ust + alt) / 2, h = Math.max(0.002, (ust - alt) / 2);
    const w = h * t.en * (t.kafadan ? 1 : s > bas - 0.14 ? 0.55 + 0.45 * Math.sqrt(Math.max(0, (bas - s) / 0.14)) : s < 0.2 ? 0.45 + s * 2.75 : 1);
    for (let j = 0; j <= M; j++) {
      const a = (j / M) * Math.PI * 2, y = orta + h * Math.cos(a), z = w * Math.sin(a);
      p.push(s - 0.42, y, z);
      uv.push(s, (y + 0.3) / 0.6);
      if (i < N && j < M) { const k = i * (M + 1) + j; idx.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  const govde = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ map: doku(t), bumpMap: pulDoku(PUL[t.kimlik] ?? 0.021), bumpScale: 1.6, roughness: t.kafadan ? 0.24 : 0.36, metalness: t.kafadan ? 0.04 : 0.42, clearcoat: 0.8, clearcoatRoughness: 0.16, iridescence: 0.4, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 420], emissive: 0x141819 }));
  g.add(govde);
  const mat = new THREE.MeshPhysicalMaterial({ color: t.yuzgec, side: THREE.DoubleSide, roughness: 0.3, clearcoat: 0.6, transparent: true, opacity: 0.95, alphaMap: t.kafadan ? null : zarDoku(), emissive: t.yuzgec, emissiveIntensity: 0.12 });
  const yapraklar = yuzgecler(t).map((n) => {
    const geoY = new THREE.ShapeGeometry(new THREE.Shape(n.map(([s, y]) => new THREE.Vector2(s - 0.42, y)))); if (n.don) geoY.rotateX(n.don);
    const m = new THREE.Mesh(geoY, mat);
    g.add(m);
    return { geo: geoY, temel: Float32Array.from(geoY.attributes.position.array) };
  });
  if (!t.kafadan) for (const z of [-1, 1]) { // göğüs yüzgeci
    const f = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[0, 0.012], [-0.14, 0.02], [-0.16, -0.02], [-0.02, -0.014]].map(([x, y]) => new THREE.Vector2(x, y)))), mat);
    f.position.set(bas - 0.7, -0.03, z * egri(t.profil.ust, bas - 0.28) * t.en * 1.02);
    f.rotation.set(0, z * 0.35, -0.25); if (t.kuyruk === 'yilan') f.scale.set(0.5, 0.85, 1);
    g.add(f);
  }
  // yüzgeç ışınları gövdeyle birlikte kıvrılır
  const isinGeo = new THREE.BufferGeometry().setFromPoints(yuzgecler(t).isin.flatMap((c) => c.map(([s, y]) => new THREE.Vector3(s - 0.42, y, 0))));
  if (t.kafadan) isinGeo.rotateX(Math.PI / 2);
  g.add(new THREE.LineSegments(isinGeo, new THREE.LineBasicMaterial({ color: 0x1a2228, transparent: true, opacity: 0.5 })));
  yapraklar.push({ geo: isinGeo, temel: Float32Array.from(isinGeo.attributes.position.array) });
  const temel = Float32Array.from(geo.attributes.position.array);
  // kabarık ıslak gözler
  const goz = gozYeri(t), ust = egri(t.profil.ust, goz.s), alt = egri(t.profil.alt, goz.s);
  const yari = (ust - alt) / 2 * t.en * (t.kafadan ? 1 : goz.s > bas - 0.14 ? 0.55 + 0.45 * Math.sqrt(Math.max(0, (bas - goz.s) / 0.14)) : 1);
  const gz = yari * Math.sqrt(Math.max(0.1, 1 - goz.k * goz.k)), gr = goz.r / 1024;
  for (const yon of [-1, 1]) {
    for (const [r, renk, cikinti] of [[gr, goz.iris, 0], [gr * 0.62, 0x040506, 0.45], [gr * 0.16, 0xffffff, 0.9]]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), r < gr * 0.3 ? new THREE.MeshBasicMaterial({ color: renk }) : new THREE.MeshPhysicalMaterial({ color: renk, roughness: 0.15, metalness: 0.2, clearcoat: 1 }));
      m.scale.z = 0.45;
      m.position.set(goz.s - 0.42 + (cikinti > 0.8 ? gr * 0.3 : 0), goz.y + (cikinti > 0.8 ? gr * 0.3 : 0), yon * (gz + gr * cikinti * 0.45));
      g.add(m);
    }
  }
  g.userData.agiz = t.kafadan ? { x: 0.5, y: 0 } : { x: bas - 0.42, y: (egri(t.profil.ust, bas - 0.02) + egri(t.profil.alt, bas - 0.02)) / 2 };
  // gövde dalgası: baş sabit, kuyruğa doğru artan kıvrılma
  g.userData.yuz = (faz, guc) => {
    if (t.kafadan) guc *= 0.2; // sırtı kıvrılmaz, su püskürterek gider
    const bukum = t.kuyruk === 'yilan' ? (x) => Math.sin(faz + x * 9) * guc * Math.max(0, 0.48 - x) * 0.11 : (x) => Math.sin(faz + x * 6) * guc * Math.max(0, 0.45 - x) ** 2 * 0.15;
    const uygula = (geometri, ilk) => {
      const a = geometri.attributes.position;
      for (let i = 0; i < a.count; i++) a.setZ(i, ilk[i * 3 + 2] + bukum(ilk[i * 3]));
      a.needsUpdate = true;
    };
    uygula(geo, temel);
    for (const y of yapraklar) uygula(y.geo, y.temel);
  };
  return g;
}

function bulutDokusu() {
  const t = document.createElement('canvas');
  t.width = t.height = 128;
  const c = t.getContext('2d');
  for (let i = 0; i < 90; i++) {
    const a = rastgele(0, 7), m = rastgele(0, 40), r = rastgele(4, 20), x = 64 + Math.cos(a) * m, y = 64 + Math.sin(a) * m;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(196,160,104,.22)'); g.addColorStop(1, 'rgba(196,160,104,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(t);
}

// sudan balık görmek: sığdakiler yüzeyde soluk siluet, yan dönünce gümüş parlar (aynalama)
const AYNA = new THREE.Color(0xcfe0ea), KOYU = new THREE.Color(0x141819);
function suGorunumu(b, gorus, dt) {
  const m = b.model, derin = -b.y, suAlti = derin > 0.12 && b.mesgul !== 'elde';
  const saydam = suAlti ? Math.exp(-derin / (gorus * 0.42)) * sinirla((1 - derin / gorus) * 5, 0, 1) : 1; // ışık derinle söner, balık suyun rengine karışır
  b.ayna = Math.max(0, (b.ayna ?? 0) - dt);
  if (suAlti && !b.ayna && !b.mesgul && Math.random() < dt * 0.06) b.ayna = 0.9;
  const p = suAlti && b.ayna ? Math.sin((b.ayna / 0.9) * Math.PI) : 0;
  b.suAlti = suAlti;
  m.traverse((n) => {
    if (!n.material) return;
    const a = n.material;
    a.userData.saydam ??= a.opacity;
    if (!a.transparent) { a.transparent = true; a.needsUpdate = true; }
    a.opacity = a.userData.saydam * Math.min(1, saydam + p * 0.12) * (suAlti ? b.egik ?? 1 : 1);
    n.layers.mask = suAlti ? 2 : 1; // su altındaki balık suyun aynasında görünmez
    a.depthWrite = !suAlti;
  });
  m.children[0].material.emissive.copy(KOYU).lerp(AYNA, p * 0.45);
  m.scale.setScalar(b.olcek);
  if (b.mesgul || b.zipla) return;
  durus(b, dt); m.rotation.order = 'YZX'; m.rotation.z = b.yunus; m.rotation.x = b.yatis + p * 0.3;
}
function durus(b, dt) {
  // burun gidişe, gövde dönüşe hafifçe yatar; yem didikleyen balık arada bir az yanlar, parlar
  const k = Math.min(1, dt * 3), egim = sinirla(Math.atan2(b.vy ?? 0, Math.max(0.15, b.hiz)), -0.45, 0.45), don = Math.atan2(Math.sin(b.aci - (b.aciE ?? b.aci)), Math.cos(b.aci - (b.aciE ?? b.aci))) / Math.max(dt, 1e-3);
  b.aciE = b.aci; b.yunus = (b.yunus ?? 0) + (egim - (b.yunus ?? 0)) * k; b.yatis = (b.yatis ?? 0) + (sinirla(don * 0.12, -0.22, 0.22) - (b.yatis ?? 0)) * k;
}

// türün geldiği aşama: 1 ufaklar, 2 sürü balığı, 3 seçici dip balığı, 4 iri ve tek gezen
const ASAMA = { sarigoz: 3, sivriburun: 3, yabani: 2, tekir: 2, yazili: 1, benekli: 1, trakonya: 3, balon: 3, ahtapotb: 4, loligo: 2, isparoz: 1, kupes: 2, melanur: 2, istavrit: 2, kefal: 2, zargana: 2, kolyoz: 2, barbun: 2, mirmir: 3, karagoz: 3, sargoz: 3, cipura: 3, levrek: 3, mercan: 3, lufer: 3, palamut: 3, sinarit: 4, akya: 4, migri: 4, lahoz: 4, iskorpit: 2, lipsoz: 4, hani: 1, eskina: 3, minekop: 3, tranca: 4, kirma: 3, lambuka: 4, avci: 4, iskarmoz: 3, tombik: 2, izmarit: 1, sarpa: 2, kirlangic: 3 };
const YIRTICI = { lufer: 1, palamut: 1, akya: 1, kolyoz: 1, lambuka: 1, avci: 1, iskarmoz: 1, tombik: 1 }, KOVALAR = { sinarit: 1, akya: 1, lufer: 1, palamut: 1, avci: 1, lambuka: 1, iskarmoz: 1 };
// yemin batışı (m/sn) ve inerken suda çözünen payı; balığın yediği ayrıca eksilir (yemYurut)
const BATIS = { hamur: [0.45, 0.12], yengec: [0.25, 0.1], karides: [0.12, 0.18], sardalya: [0.1, 0.2], ekmek: [0.06, 0.35] };
// dibe varan yem kabuğuna ve sıkılığına göre dakikalarca serili kalır (sn)
const DIP_OMUR = { hamur: 300, yengec: 420, karides: 300, sardalya: 240, ekmek: 200 };
export const batis = (tur, d) => ({ hiz: BATIS[tur][0], sure: tur === 'ekmek' ? EKMEK_YUZER + d / BATIS.ekmek[0] : d / BATIS[tur][0] });
// havada: hava direnci (1/sn) ve rüzgârın savurma payı. Hafif ekmek çabuk yavaşlar, sıkılmış hamur topu dosdoğru gider
const UCUS = { hamur: [0.25, 0.35], yengec: [0.5, 0.7], karides: [0.8, 1], sardalya: [0.7, 0.9], ekmek: [1.5, 2.2] };
export const yemDagil = (tur, m) => (0.25 + m * 0.07) * (tur === 'hamur' ? 0.7 : tur === 'ekmek' ? 1.3 : 1); // serpilen alanın yarıçapı (m)
const EKMEK_YUZER = 60; // sn: ekmek ıslanana kadar yüzeyde
// yemleme gerçek ölçüyle yürür: bir avuç 125 gram. Doyuruculuk gram başına: kabuklu yem az, yağlı balık çok doyurur
const AVUC = 125, DOYUM = { hamur: 1.1, yengec: 0.6, karides: 1, sardalya: 1.3, ekmek: 0.9 }, SINDIRIM = 1100;
const mide = (b) => 190 * Math.max(0.02, b.kilo) ** 0.8; // gram: 150 gramlık ufaklık 42, bir kiloluk balık 190 gramda doyar; kalabalık sürüyü doyurmak kovalarca yem ister
// balık kendi katından ne kadar ayrılır (m): dip balığı dipte, orta su balığı kendi derinliğinde beslenir
// her türün alıştığı bir kat vardır, onun çevresinde hafifçe oynar (GUNLUK payı kadar); büyük sapma seyrektir (huylar.js SAPAR). Değer: su boyunun payı
const KALKIS = { istavrit: 0.85, kolyoz: 0.85, kupes: 0.75, izmarit: 0.55, levrek: 0.6, sarpa: 0.45, sinarit: 0.4, isparoz: 0.22, sarigoz: 0.2, balon: 0.3, karagoz: 0.14, sargoz: 0.14, yabani: 0.12, mercan: 0.12, cipura: 0.12, kirma: 0.08, lufer: 0.45, palamut: 0.4, akya: 0.45, tombik: 0.45, avci: 0.3, iskarmoz: 0.3, loligo: 0.3 };
const GECECI = { istavrit: 1, kolyoz: 1, kupes: 1, izmarit: 1 }; // gece yükselir
const seviye = (b, dip) => (b.dipPay != null ? dip - b.dipPay - (b.obek?.kalk ?? 0) * dip : b.derinlik + (b.obek?.kalk ?? 0) * dip);
const bant = (b, dip) => (b.atilgan ? b.atilgan * 0.6 : b.dipPay != null ? 1.2 + dip * 0.03 : b.derin <= 0.15 ? 2.5 + dip * 0.06 : 2 + dip * 0.13);
const hs = (i, j) => { const v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); };
const PARCA = 420, SUDA = new THREE.Color(0x1f4c58);
const YEMRENK = { hamur: 0xd8b070, yengec: 0x9a4f2c, karides: 0xe39a78, sardalya: 0xb9c4cc, ekmek: 0xe6d3a4 };
const YER_CAP = 22, KOKU_OMRU = 150;

export function balikDunyasi(sahne, dunya) {
  const suru = suruKur(sahne); let ilkModel = null, ilkT = 0; // ilk balık bir süre ayrıntılı kalır: malzemesi oltaya balık gelmeden hazırlanır
  // yüzen balığın hafif hâli: suGorunumu ile aynı ışık, aynı duruş
  function sadeGorunum(b, gorus, dt) {
    const derin = -b.y, suAlti = derin > 0.12, s0 = suAlti ? Math.exp(-derin / (gorus * 0.42)) * sinirla((1 - derin / gorus) * 5, 0, 1) : 1;
    b.ayna = Math.max(0, (b.ayna ?? 0) - dt); if (suAlti && !b.ayna && Math.random() < dt * 0.06) b.ayna = 0.9;
    const p = suAlti && b.ayna ? Math.sin((b.ayna / 0.9) * Math.PI) : 0; b.suAlti = suAlti; durus(b, dt);
    b.sadeS = Math.min(1, s0 + p * 0.12); b.sadeP = p;
  }
  const surYer = { x: 0, z: 0, gez: true };
  let mera = MERALAR.kazikli, liste = [], yemler = [], yerler = [], obekler = [], kaynama = null, surOb = null, surBak = 3, zipSayac = 6, kaynamaSayac = 90, saniye = 0, gocSayac = 300, urkSayac = 0;
  let obekBirik = 0, akis = 0, kolay = 1, ilkObek = 0, temelObek = 0, bolluk = 1, bolFark = false, sonGelen = '', vakit = (Date.now() / 1000) % 1e6, sonNo = 0, yerNo = 0, meraId = 'kazikli', cakisma = null;
  const tekne = { x: 0, z: 0, h: 0 };
  let geceAnah = '', geceEski = [0, 0], geceHiz = 9; // gece sürüleri: bkz. geceYurut
  const taneGeo = [new THREE.DodecahedronGeometry(0.018, 0), new THREE.DodecahedronGeometry(0.03, 0), new THREE.BoxGeometry(0.03, 0.012, 0.045)];
  const taneMat = Object.fromEntries(Object.entries(YEMRENK).map(([k, color]) => [k, new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: k === 'sardalya' ? 0.4 : 0 })]));
  const bulutGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), bulutHarita = bulutDokusu();
  let taneler = [], kirli = null;
  // sudaki yem parçaları: yüzeyden dört metreye kadar tek tek görünür, battıkça suyun rengine karışır
  const parca = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.021, 0), new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.85, depthWrite: false }), PARCA), pM = new THREE.Matrix4(), pQ = new THREE.Quaternion(), pE = new THREE.Euler(), pV = new THREE.Vector3(), pS = new THREE.Vector3(), pC = new THREE.Color();
  parca.setColorAt(0, pC); parca.frustumCulled = false; parca.count = 0; parca.visible = false; parca.renderOrder = 1; sahne.add(parca);
  const parcaRenk = Object.fromEntries(Object.entries(YEMRENK).map(([k, v]) => [k, new THREE.Color(v)]));
  const parcaInis = (y, i, dip) => Math.min(dip, y.inis * (0.62 + 0.76 * hs(i, 3))); // iri parça önden iner, ufağı arkada kalır
  function parcalariCiz() {
    let n = 0;
    for (const y of yemler) {
      if (y.torba || y.derin > 7) continue;
      const tane = Math.min(70, Math.round(8 + y.miktar * 26)), kalan = Math.ceil(tane * Math.min(1, y.kalan / Math.max(0.01, y.miktar))), dip = dipte(y.x, y.z);
      for (let i = 0; i < kalan && n < PARCA; i++) {
        const d = parcaInis(y, i, dip); if (d > 4) continue;
        const a = hs(i, 1) * 6.283, r = Math.sqrt(hs(i, 2)) * y.yay, sal = Math.min(1, d) * 0.05, x = y.x + Math.cos(a) * r + Math.sin(y.t * 1.4 + i) * sal, z = y.z + Math.sin(a) * r + Math.cos(y.t * 1.1 + i * 2) * sal, s = (0.55 + 0.9 * hs(i, 4)) * (1 - d / 5), yuz = d < 0.15;
        pE.set(i + (yuz ? 0 : y.t * 0.9), i * 2.1 + y.t * 0.2, 0); pQ.setFromEuler(pE); pV.set(x, suY(x, z) + 0.035, z); pS.set(s, s * (yuz ? 0.8 : 0.35), s); parca.setMatrixAt(n, pM.compose(pV, pQ, pS));
        parca.setColorAt(n++, pC.copy(parcaRenk[y.tur]).lerp(SUDA, Math.min(0.92, d / 4)));
      }
    }
    parca.count = n; parca.visible = n > 0; if (n) { parca.instanceMatrix.needsUpdate = true; parca.instanceColor.needsUpdate = true; }
  }

  const dipte = (x, z) => derinlikAl(mera, ...dunyaya(tekne, x, z));
  // balık her yerde değil: belli yerlerde sürü, küçük grup ya da tek başına durur
  // sürü balığı onlarcadır, taş balığı üç beş, orfoz soyu ve müren tek gezer. En çok 30: tutulanlar tek sayının bitlerinde tutulur
  // sürü kendi katında topludur: sapma (-1..0,5) katın neresinde durduğunu söyler. Sığda kat da daralır
  const katYeri = ([a, b], dip, sapma) => { const k = Math.min(1, dip * 0.5 / b), al = a * k, us = b * k; return Math.max(gercek() ? 0.05 : 0.15, al + (us - al) * sinirla((sapma + 1) / 1.5, 0, 1) + rastgele(-0.12, 0.12) * (us - al)); };
  function olustur(x, z, id, oran = boyOrani(), sapma = 0) {
    const tur = TURLER[id], dip = dipte(x, z);
    if (sevKat('iri') !== 1) oran = sinirla(oran, 0, 1) ** sevKat('iri'); // İri balık seviyesi
    const uzunluk = Math.round(tur.cm[0] + oran * (tur.cm[1] - tur.cm[0]));
    const [l0, l1] = tur.cm;
    const kilo = tur.kg[0] + (tur.kg[1] - tur.kg[0]) * ((uzunluk ** 3 - l0 ** 3) / (l1 ** 3 - l0 ** 3));
    const lidaki = id === 'cipura' && kilo < 0.5;
    const pay = Math.max(1.2, dip * 0.05);
    // dip balıkları dibin hemen üstünde gezer (lidaki biraz yukarıda)
    const dipPay = gercek() && KATLAR[id] ? katYeri(KATLAR[id], dip, sapma) : lidaki ? rastgele(1, 3) : tur.kat ? katYeri(tur.kat, dip, sapma) : tur.derin < 0.72 ? null : tur.derin >= 0.9 ? rastgele(0.1, 0.8) : rastgele(0.4, 2.2);
    const derin = sinirla(dipPay != null ? dip - dipPay : tur.derin * dip + sapma * pay + rastgele(-0.5, 0.4), 0.4, dip - (gercek() ? 0.05 : 0.15));
    return {
      dipPay,
      ...tur, ad: boyAdi(id, { kilo, uzunluk }, tur.ad), id, kilo, uzunluk, olcek: uzunluk / 100,
      x, z, y: -derin, derinlik: derin, aci: rastgele(0, 7), hiz: 0.05, faz: rastgele(0, 7), mesgul: false, model: null, kac: 0, sakin: 0,
      kx: 0, kz: 0, ky: rastgele(-0.5, 0.5), bekle: rastgele(0, 3), dur: 0,
    };
  }
  // ada karasına düşen yer kıyının önüne itilir; yalnız her ekranda aynı olan büyük adalar sayılır
  let kara = [], kafesler = [], kafesT = 0, yoreT = 0, yoreYer = null, yoreHak = 0, istekli = null, kareNo = 0;
  const karaVer = (l, ciftlik) => { kara = l.filter((e) => e[2] >= 40); kafesler = ciftlik ? l.filter((e) => e[2] === 8.5) : []; };
  function kiyiya(X, Z) {
    for (let t = 0; t < 4; t++) { let itti = false; for (const [x, z, r] of kara) { const a = X - x, b = Z - z, d = Math.hypot(a, b), R = r + 9; if (d < R - 0.01) { X = x + (d ? a / d : 1) * R; Z = z + (d ? b / d : 0) * R; itti = true; } } if (!itti) break; }
    if (mera.liman && Math.hypot(X - mera.liman.x, Z - mera.liman.z) < 90) { const [x, z] = yerele(mera.liman, X, Z); if (z > 11) return dunyaya(mera.liman, x, 11); } // rıhtımın önünde kalır
    return [X, Z];
  }
  // yeri ortak saatten ve sürünün numarasından çıkar: teknedeki herkes sürüyü aynı katta görür
  function kalkis(o) {
    if (o.baba) return 0; const s = sapma(o), en = (KALKIS[o.id] ?? 0) * (GECECI[o.id] && vakitAdi() === 'gece' ? 0.8 : 0.35); if (!en) return s; const taban = en > 0.2 ? 0.2 : 0.35;
    const P = 70 + karma(o.no, 'kp') % 80, t = (vakit + karma(o.no, 'kf') % 1000) / P, i = Math.floor(t), h = (n) => { const v = karma(o.no, n, 'kat') % 1000 / 1000; return v < taban ? 0 : (v - taban) / (1 - taban); };
    const u = sinirla((t - i - 0.55) / 0.45, 0, 1), a = h(i); return Math.max(s, (a + (h(i + 1) - a) * u * u * (3 - 2 * u)) * en * (o.koku ? 0.3 : 1)); // yem kokusu sürüyü yeme yaklaştırır
  }
  // seyrek şaşırtma: birkaç dakika başka katta gezer, sonra alıştığı yere döner
  function sapma(o) {
    const en = SAPAR[o.id]; if (!en) return 0; const P = 200 + karma(o.no, 'sp') % 160, t = (vakit + karma(o.no, 'sf') % 1000) / P, i = Math.floor(t), z = karma(o.no, i, 'sap') % 1000 / 1000, pay = sapPay(o.id);
    if (z >= pay) return 0; const s = (t - i) * P, u = sinirla(Math.min(s, P - s) / 30, 0, 1); return en * (0.45 + 0.55 * z / pay) * u * u * (3 - 2 * u) * (o.koku ? 0.3 : 1);
  }
  const kafesM = (X, Z) => { let m = Infinity; for (const [x, z] of kafesler) m = Math.min(m, Math.hypot(X - x, Z - z) - 8.5); return m; };
  // türün burada sürü olma ağırlığı: vuruş payı, sürüsü kalabalık olana, yemi çabuk kapana göre düzeltilir ki tutulan balık paya uysun
  // GOR, on binlerce vuruş benzetimiyle ayarlandı: iştahı ve kalabalığı farklı türler paylarına yakın tutulsun. Büyük sayı = suda daha az sürü yeter
  const GOR = { sarigoz: 1.3, sivriburun: 1.35, yabani: 1.3, tekir: 1.6, yazili: 2.2, benekli: 2.2, trakonya: 1.2, balon: 1, ahtapotb: 1, isparoz: 1.8, karagoz: 1.35, hani: 2.2, cipura: 1.1, sargoz: 1.3, mirmir: 1.1, kupes: 1.6, izmarit: 1.7, kirma: 1.4, barbun: 1.6, sarpa: 0.7, istavrit: 1.5, iskorpit: 2.6, kolyoz: 1.2, minekop: 0.4, eskina: 1.4, kirlangic: 0.9, mercan: 1, levrek: 1.6, melanur: 0.7, kefal: 0.7, zargana: 0.6, tombik: 0.6, lufer: 0.5, palamut: 0.5, iskarmoz: 0.5, migri: 0.3, lipsoz: 0.35, lahoz: 0.3, tranca: 0.3, sinarit: 0.35, akya: 0.35, lambuka: 0.4, avci: 0.3 };
  const gorunum = (k) => GOR[k] ?? 1;
  function payi(k, X, Z, n = noktaBul(mera, X, Z)) {
    let p = mera.balik[k] ?? 0, g = goc(k);
    if (mera.kafes) { const t = Math.max(n?.ciftlik ? 0.45 : 0, Math.exp(-Math.max(0, kafesM(X, Z) - 8) / 60)); p += ((mera.kafes[k] ?? 0) - p) * t; g += Math.max(0, 0.6 - g) * t; } // çiftliğe yaklaştıkça. Yem hiç kesilmediği için oradaki göçmenin bir kısmı kışın da kalır
    return p * g * Math.sqrt(n?.carpan[k] ?? 1) / gorunum(k);
  }
  const turler = () => [...new Set([...Object.keys(mera.balik), ...Object.keys(mera.kafes ?? {})])];
  // dünya koordinatında bir öbek; `aralik` verilirse yalnız o aşamadaki türlerden seçer
  function obekKur(X, Z, asama, istenen, kafeste) {
    [X, Z] = kiyiya(X, Z);
    const n = noktaBul(mera, X, Z), hepsi = turler(), top = hepsi.reduce((t, k) => t + payi(k, X, Z, n), 0) || 1;
    const w = (k) => { const p = payi(k, X, Z, n), fazla = obekler.filter((o) => o.id === k).length - p / top * obekler.length; return p / (1 + 0.5 * Math.max(0, fazla)); }; // payını aşan tür sıra bekler
    let adaylar = hepsi, ufak = false;
    if (asama === 1) { adaylar = adaylar.filter((k) => ASAMA[k] === 1 || k === 'kupes' || k === 'istavrit'); ufak = true; }
    else if (asama) adaylar = adaylar.filter((k) => ASAMA[k] === asama || (asama === 2 && k === 'cipura'));
    if (!adaylar.length) return null;
    const id = istenen ?? agirlikliSec(adaylar, w);
    if (!asama && !kafeste && (ASAMA[id] === 1 || id === 'kupes' || id === 'istavrit') && zar() < 0.35) ufak = true;
    const lidaki = id === 'cipura' && !kafeste && (asama === 2 || zar() < 0.5);
    let [az, cok] = (kafeste && CIFTLIK_SURU[id]) || BICIM[lidaki ? 'lidaki' : id]; const tur = TURLER[id];
    if (az > 8 && !istenen && zar() < 0.18) [az, cok] = [1, 4]; // sürüden kopmuş üç beş balık, bazen teki
    // sürünün boyu birbirine yakın olur; tek gezen iri olabilir. çupra: çoğu 0,5-0,8 kg, 1 kg üstü az, 2,5 kg binde birkaç
    const oran = gercek() && !ufak ? (id === 'cipura' ? lidaki ? Math.min(0.2, gercekOran(id, tur.cm, zar)) : Math.max(0.2, gercekOran(id, tur.cm, zar)) : gercekOran(id, tur.cm, zar)) : ufak ? rastgele(0.02, 0.22) : id === 'cipura' ? (lidaki ? rastgele(0.02, 0.2) : zar() < 0.03 ? rastgele(0.7, 1) : 0.24 + 0.34 * zar() ** 3) : kafeste && id === 'kupes' ? rastgele(0.45, 0.85) : boyOrani(az >= 3);
    return obekEkle({ id, X, Z, n0: Math.round(rastgele(az, cok)), oran, sapma: rastgele(-1, 0.5), asama: ufak ? 1 : lidaki ? 2 : id === 'cipura' && oran > 0.66 ? 4 : ASAMA[id], yon: rastgele(0, 7), sans: zar() });
  }
  // no: sürünün odadaki numarası · n0: ilk sayısı · yok: tutulan balıkların bitleri
  function obekEkle({ no, id, X, Z, n0, oran, sapma, asama, yon = 0, sans, baba }) {
    const tur = TURLER[id], az = BICIM[asama === 2 && id === 'cipura' ? 'lidaki' : id][0]; oran = y4(oran); sonNo = Math.max(sonNo, no ?? ++sonNo);
    const o = { no: no ?? sonNo, id, X, Z, evX: X, evZ: Z, n0, yok: 0, sayi: n0, r: baba ? 1 : n0 > 7 ? 1.3 + 0.4 * Math.sqrt(n0) : az >= 4 ? 2.2 : 3.2, canli: [], oran, sapma: y4(sapma), asama, yon, hiz: 0, ...aclikKur(no ?? sonNo), kork: 0, kacis: null, yer: null, gez: null, gezT: 0, yuksel: 0, sans, boy: baba ? baba.cm / 100 : (tur.cm[0] + oran * (tur.cm[1] - tur.cm[0])) / 100, ...(baba && { baba }) };
    obekler.push(o);
    return o;
  }
  // her sürünün kendi açlığı var: kimi günlerdir aç, kimi yeni beslenmiş. Herkeste aynı çıkar
  function aclikKur(no) { const t = 0.72 * (karma(meraId, no, 'ac') % 1000 / 1000) ** 1.7; return { tok: y4(t), dogal: y4(t * 0.6) }; }
  function uyandir(o) {
    o.kalk = kalkis(o);
    for (let i = 0; i < o.n0; i++) if (!(o.yok >> i & 1)) zarla(tohumlu(meraId, o.no, i), () => {
      const [x, z] = yerele(tekne, o.X + rastgele(-o.r, o.r), o.Z + rastgele(-o.r, o.r));
      const karisik = o.asama !== 1 && o.id !== 'cipura' && !o.baba && karma(o.no, 'karisik') % 100 < 45; // sürülerin yarıya yakınında küçük, orta, iri bir arada
      const f = olustur(x, z, o.id, gercek() && !o.baba && o.asama !== 1 ? (karisik ? gercekOran(o.id, TURLER[o.id].cm, zar) : sinirla(o.oran + rastgele(-0.04, 0.04), 0, 1)) : karisik ? sinirla(o.oran * 0.35 + boyOrani() * 0.75, 0, 1) : sinirla(o.oran + rastgele(-0.07, 0.07), 0, 1), o.sapma);
      if (o.baba) Object.assign(f, { baba: true, kilo: o.baba.kilo, uzunluk: o.baba.cm, olcek: o.baba.cm / 100, ad: f.ad });
      f.tok = sinirla(o.tok + (karma(o.no, i, 'ac') % 100 / 100 - 0.5) * 0.3, 0, 1);
      f.obek = o; { const D = dipte(x, z); f.y = -sinirla(seviye(f, D), 0.5, D - (gercek() ? 0.05 : 0.15)); } f.no = i; f.aci = o.yon + rastgele(-0.4, 0.4) - tekne.h; o.canli.push(f); liste.push(f);
    });
  }
  // meranın babası: tek balık, hep aynı yerde döner
  function babaKoy({ id, kilo, cm, x, z, r }) {
    const var_ = obekler.find((o) => o.baba); if (var_) return var_;
    const a = rastgele(0, 7), m = Math.sqrt(Math.random()) * r * 0.5, X = x + Math.cos(a) * m, Z = z + Math.sin(a) * m;
    const o = babaEkle([1e5 + Math.floor(Math.random() * 1e5), id, X, Z, a, kilo, cm]); ortak.gonder({ t: 'baba', b: [o.no, id, X, Z, a, kilo, cm] }); return o;
  }
  // 1e5 üstü numaralar mera babalarınındır: sıradan sürülerin sayacını ilerletmez
  function babaEkle([no, id, X, Z, yon, kilo, cm]) {
    if (!TURLER[id] || obekler.some((o) => o.baba)) return; const s = sonNo;
    const o = obekEkle({ no, id, X, Z, n0: 1, oran: 1, sapma: 0, asama: ASAMA[id], yon, sans: Math.random(), baba: { kilo, cm } }); sonNo = s; return o;
  }
  function babaAl(o) { uyut(o); obekler = obekler.filter((n) => n !== o); }
  function uyut(o) {
    for (const f of o.canli) { sil(f); liste.splice(liste.indexOf(f), 1); }
    o.canli = [];
  }
  function yakinlari() {
    for (const o of obekler) {
      const d = Math.hypot(o.X - tekne.x, o.Z - tekne.z);
      if (!o.canli.length && o.sayi > 0 && (d < 45 || (o.uyanik && d < 62 && ortak.izliyor()))) uyandir(o);
      else if (o.canli.length && d > (ortak.izliyor() ? (o.uyanik ? 70 : 47) : 60) && !o.canli.some((f) => f.mesgul)) uyut(o);
    }
    obekler = obekler.filter((o) => o.sayi > 0 || o.canli.length);
  }
  function bolEkle() {
    const a = rastgele(0, 7), n = mera.noktalar.length && zar() < 0.7 ? mera.noktalar[Math.floor(zar() * mera.noktalar.length)] : null, m = n ? Math.sqrt(zar()) * n.r : 12 + zar() ** 0.75 * 240;
    return obekKur((n?.x ?? 0) + Math.cos(a) * m, (n?.z ?? 0) + Math.sin(a) * m, 0);
  }
  // seviye oyun sırasında değişince: azalınca her uzaklıktan eşit eksilir (yemi yoklayan ya da oltadaki kalır), artınca azar azar gelir
  function bollukBak() {
    const k = sevKat('bolluk'); if (k !== bolluk) { bolluk = k; ilkObek = Math.round(temelObek * k); bolFark = true; }
    if (!bolFark || !temelObek) return;
    const u = (o) => Math.hypot(o.X - tekne.x, o.Z - tekne.z), l = obekler.filter((o) => !o.gece && !o.baba); let f = l.length - ilkObek;
    if (f > 0) { const oran = ilkObek / l.length; l.sort((p, q) => u(p) - u(q)).filter((_, i) => Math.floor((i + 1) * oran) === Math.floor(i * oran)).filter((o) => !o.canli.some((b) => b.mesgul)).forEach(babaAl); bolFark = false; } else { for (let i = 0; f < 0 && i < 12; i++, f++) { const o = bolEkle(); if (!o) break; } bolFark = f < 0; }
    ortak.tam();
  }
  function obekleriKur() { zarla(tohumlu(meraId, Math.floor(Date.now() / 216e5), kayit.oda === 'aile' ? '' : kayit.oda), obekleriDiz); yakinlari(); }
  function obekleriDiz() {
    obekler = []; sonNo = yerNo = 0; geceAnah = '';
    // yapıların çevresi: kayalık, erişte, kafes açığı. Her birinde ufaklar ve sürü balığı kesin vardır
    for (const n of mera.noktalar) for (const asama of Array(n.ciftlik ? 10 : 6).fill(0)) {
      const a = rastgele(0, 7), m = Math.sqrt(zar()) * n.r;
      obekKur(n.x + Math.cos(a) * m, n.z + Math.sin(a) * m, asama);
    }
    // aradaki boş sularda tek tük: çoğu ufak ve gezgin balık
    for (const asama of Array(40).fill(0)) { const a = rastgele(0, 7), m = 12 + zar() ** 0.75 * 240; obekKur(Math.cos(a) * m, Math.sin(a) * m, asama); }
    // kafes diplerinde balık kaynar: iri kupes sürüsü, kaçkın çupra ya da levrek; yanında ne denk gelirse
    kafesler.forEach(([x, z], i) => {
      for (const id of [i % 2 ? undefined : 'kupes', ['cipura', 'levrek', undefined, 'kefal', undefined][i % 5], undefined, undefined]) { const a = rastgele(0, 7), m = rastgele(9, 15); obekKur(x + Math.cos(a) * m, z + Math.sin(a) * m, 0, id, true); }
    });
    // çiftliğe yaklaştıkça sürü sıklaşır: yem artığı akıntıyla yayılır, balık da onun izinde durur
    if (kafesler.length) for (let i = 0; i < 22; i++) { const [x, z] = kafesler[Math.floor(zar() * kafesler.length)], a = rastgele(0, 7), m = 12 + zar() ** 1.5 * 95; obekKur(x + Math.cos(a) * m, z + Math.sin(a) * m, 0); }
    // Balık yoğunluğu seviyesi: seyrekte her yerden eşit eksilir, çokta yapıların çevresine ve açığa eklenir
    const n = obekler.length, k = bolluk = sevKat('bolluk'); if (k < 1) obekler = obekler.filter((_, i) => Math.floor((i + 1) * k) > Math.floor(i * k));
    for (let i = Math.round(n * k) - n; i > 0; i--) bolEkle();
    temelObek = n; ilkObek = obekler.length;
    // çiftlik çevresinde balık kaçan pelete alışıktır: orası hazır meradır
    yerler = mera.noktalar.filter((n) => n.ciftlik).map((n) => yerAc(n.x, n.z, { puan: 2, taban: 2, tur: { hamur: 0.8, yengec: 0.5 } }));
  }
  function modelAl(b) {
    if (!b.model) { b.model = balikModeli(TURLER[b.id]); b.model.scale.setScalar(b.olcek); b.model.visible = false; sahne.add(b.model); }
    return b.model;
  }
  const sil = (b) => {
    if (!b.model) return;
    sahne.remove(b.model);
    b.model.traverse((m) => m.geometry?.dispose());
  };

  function yemSil() { for (const y of yemler) bulutSil(y); yemler = []; for (const t of taneler) sahne.remove(t.m); taneler = []; }
  function bulutSil(y) { if (y.bulut) { sahne.remove(y.bulut); y.bulut.material.dispose(); y.bulut = null; } }
  function meraSec(id) {
    mera = MERALAR[id]; meraId = id;
    tekne.x = tekne.z = tekne.h = 0;
    liste.forEach(sil);
    liste = [];
    yemSil(); kaynama = null; kaynamaSayac = 90;
    obekleriKur();
  }
  // tekne yer değiştirince sudaki her şey ters yöne kayar; uzakta kalanların yerine o noktanın balıkları gelir
  function kaydir(dX, dZ, dh = 0) {
    const f = tasiyici(tekne, dX, dZ, dh);
    tekne.x += dX; tekne.z += dZ; tekne.h = Math.atan2(Math.sin(tekne.h + dh), Math.cos(tekne.h + dh));
    for (const y of yemler) { if (!y.torba) [y.x, y.z] = f(y.x, y.z); if (y.bulut) [y.bulut.position.x, y.bulut.position.z] = f(y.bulut.position.x, y.bulut.position.z); }
    if (kaynama) [kaynama.x, kaynama.z] = f(kaynama.x, kaynama.z);
    for (const b of liste) {
      [b.x, b.z] = f(b.x, b.z); b.aci -= dh;
      if (b.hedef) b.hedef = f(...b.hedef);
    }
    return f;
  }

  // derinlik değişimi hızla sınırlı: balık bir anda katman atlamaz
  const derinGit = (b, hedef, dt, enHiz) => { b.y += sinirla((hedef - b.y) * Math.min(1, dt * 0.8), -enHiz * dt, enHiz * dt); };
  function yuzdur(b, hx, hz, hiz, dt) {
    const hedef = Math.atan2(-(hz - b.z), hx - b.x);
    const fark = Math.atan2(Math.sin(hedef - b.aci), Math.cos(hedef - b.aci));
    // küçük balık çevik, iri balık geniş döner; kaçarken herkes sert döner
    const don = b.mesgul || b.kac ? 4.5 : sinirla(0.45 / b.olcek, 0.7, 2.2);
    b.aci += sinirla(fark * 2.5, -don, don) * dt;
    b.hiz += (hiz - b.hiz) * Math.min(1, dt * (b.kac ? 7 : 1.6));
    b.x += Math.cos(b.aci) * b.hiz * dt;
    b.z -= Math.sin(b.aci) * b.hiz * dt;
  }
  function yenile(b) {
    sil(b);
    const i = liste.indexOf(b); if (i >= 0) liste.splice(i, 1);
    if (b.obek) { const k = b.obek.canli.indexOf(b); if (k >= 0) { b.obek.canli.splice(k, 1); b.obek.yok |= 1 << b.no; b.obek.sayi--; } }
  }
  // bir balık (x,z)'den ok gibi fırlar, 1-2 saniye sonra sakinleşir
  function kacir(b, x, z) {
    const d = Math.max(0.05, Math.hypot(b.x - x, b.z - z)), m = 6 + b.olcek * 4;
    b.kac = rastgele(1, 1.8); b.sakin = b.kac + rastgele(8, 15); b.dur = 0;
    b.sur = sinirla(rastgele(5, 7.5) * b.olcek, 0.6, 5);
    b.hedef = [b.x + (b.x - x) / d * m, b.z + (b.z - z) / d * m];
  }
  // kaçan balık arkadaşlarını da ürkütür: sürü bir süre yeme küser
  function korkut(b, sure) {
    const o = b.obek; if (!o) return;
    o.kork = Math.max(o.kork, sure / kolay);
    for (const f of o.canli) if (f !== b && !f.mesgul && Math.hypot(f.x - b.x, f.y - b.y, f.z - b.z) < 5) kacir(f, b.x, b.z);
    if (sure > 60 && o.yer) { const a = rastgele(0, 7); o.kacis = [o.X + Math.cos(a) * 14, o.Z + Math.sin(a) * 14]; }
  }

  // ---- mera: koku birikir, balık aşama aşama toplanır ----
  function yerAc(X, Z, ek) { return { no: ++yerNo, X, Z, koku: 0, dip: 0, ust: 0, puan: 0, yas: 0, taban: 0, tur: {}, sans: zar(), X0: X, Z0: Z, ...ek }; }
  function yerBul(X, Z, ac) {
    let en = null, m = YER_CAP;
    for (const p of yerler) { const d = Math.hypot(X - p.X, Z - p.Z); if (d < m) { m = d; en = p; } }
    if (!en && ac) yerler.push(en = yerAc(X, Z));
    return en;
  }
  // odaya sonradan giren, yöneticinin toplanmış merasını alır
  function yerlerAl(gelen) {
    if (!Array.isArray(gelen) || !ortak.yalniz()) return; // yalnız eski sürümle aynı odadayken gerekir
    const n = (v, a, b) => sinirla(Number.isFinite(v) ? v : 0, a, b);
    yerler = gelen.slice(0, 40).map((p) => yerAc(n(p?.X, -300, 300), n(p?.Z, -300, 300), {
      koku: n(p?.koku, 0, 20), dip: n(p?.dip, 0, 20), ust: n(p?.ust, 0, 20), puan: n(p?.puan, 0, 4), yas: n(p?.yas, 0, 1e5), taban: n(p?.taban, 0, 4), sans: n(p?.sans, 0, 1),
      X0: n(p?.X0, -300, 300), Z0: n(p?.Z0, -300, 300), tur: Object.fromEntries(Object.keys(BATIS).map((k) => [k, n(p?.tur?.[k], 0, 20)]).filter(([, v]) => v > 0)),
    }));
  }
  function kokuSal(y, miktar, dip, W) {
    if (ortak.izliyor()) return; // kokuyu sürüleri yürüten bilgisayar hesaplar
    const [X, Z] = W ?? dunyaya(tekne, y.x, y.z), p = yerBul(X, Z, true), w = miktar / (p.koku + miktar + 0.15);
    p.X += (X - p.X) * w * 0.6; p.Z += (Z - p.Z) * w * 0.6; // sürü yemin olduğu yere kayar
    p.koku += miktar;
    if (dip - y.derin < 4) p.dip += miktar; else p.ust += miktar;
    p.tur[y.tur] = (p.tur[y.tur] ?? 0) + miktar;
    return p;
  }
  function yerleriYurut(dt, gurultu) {
    const son = Math.exp(-dt / KOKU_OMRU), hizlar = [1 / 1.1, 1 / 2.2, 1 / 4, 1 / 5];
    for (const p of yerler) {
      p.yas += dt; p.koku *= son; p.dip *= son; p.ust *= son;
      for (const k in p.tur) if (!p.taban) p.tur[k] *= Math.exp(-dt / (KOKU_OMRU * 3)); else p.tur[k] = Math.max(p.tur[k] * son, { hamur: 0.8, yengec: 0.5 }[k] ?? 0);
      const artar = p.koku > 0.12 && p.koku < 2.2 && (p.puan < 2 || p.dip > 0.08);
      if (artar) p.puan = Math.min(4, p.puan + hizlar[Math.min(3, Math.floor(p.puan))] / 60 * kolay * dt);
      else p.puan -= 0.1 / 60 * dt;
      if (gurultu > 0.25 && Math.hypot(p.X - tekne.x, p.Z - tekne.z) < 25) p.puan -= gurultu * 0.6 / 60 * dt;
      if (p.taban && p.koku < 0.1) { p.X += (p.X0 - p.X) * dt / 180; p.Z += (p.Z0 - p.Z) * dt / 180; } // yem bitince eski yerine döner
      p.puan = Math.max(p.taban, p.puan);
    }
    yerler = yerler.filter((p) => p.taban || p.yas < 90 || p.puan > 0.01 || p.koku > 0.02);
  }
  const yerCekim = (p, id) => { let en = 0, ust = Math.max(0.05, ...Object.values(p.tur)); for (const k in p.tur) en = Math.max(en, ceker(id, k) * Math.min(1, p.tur[k] / ust * 1.5)); return en; };
  const YER_KAP = [0, 2, 3, 3, 1]; // bir meraya aşama başına sığan sürü
  function yerSec(o) {
    if (o.gece || o.tok > 0.92) return null; // sürünün karnı doydu, yemin başından çekilir
    let en = null, enP = 0;
    for (const p of yerler) {
      if (p.puan < o.asama - (o.yer === p ? 1.3 : 0.7) || (o.asama === 4 && (p.sans + o.sans) % 1 > 0.55 && o.yer !== p)) continue;
      if (o.yer !== p && obekler.filter((q) => q !== o && q.yer === p && q.asama === o.asama).length >= YER_KAP[o.asama]) continue;
      const c = yerCekim(p, o.id); if (c < 0.3) continue;
      const dX = o.X - p.X, d = Math.hypot(dX, o.Z - p.Z);
      // koku akıntının altına yayılır: balık en çok oradan gelir
      const erim = (18 + 18 * p.puan) * (dX > 0 ? 1.4 : 0.75);
      if (d > erim && o.yer !== p) continue;
      const puan = c * (1 + p.koku) / (10 + d); if (puan > enP) { enP = puan; en = p; }
    }
    return en;
  }

  // yem öbeği gerçekten batar, akıntıyla sürüklenir, dipte dağılır
  function yemYurut(dt) {
    const [ax, az] = don(akis, 0, -tekne.h);
    for (const y of yemler) {
      y.t += dt;
      const dip = dipte(y.x, y.z);
      if (y.torba) {
        const h = y.asili ? Math.min(y.asili, dip - 0.5) : Math.max(1, dip - 0.8);
        y.derin += sinirla(h - y.derin, -0.8 * dt, 0.5 * dt);
        if (y.derin > h - 2 && y.kalan > 0) {
          const m = Math.min(y.kalan, y.miktar / (y.asili ? 480 : 360) * dt); y.kalan -= m;
          if (y.asili) { if ((y.birik = (y.birik ?? 0) + m) >= 0.07) { obekAc(y.x, y.z, y.tur, y.derin, y.birik, 0.25); y.birik = 0; } } // fileden kopan parça akıntıyla iz bırakır
          else { y.dokulen = Math.min(0.3, (y.dokulen ?? 0) + m); yedir(y, dt, dip); y.dokulen *= 1 - dt / 40; kokuSal(y, m * torbaKalite(y), dip); }
        }
        continue;
      }
      const [hizi, iner] = BATIS[y.tur], v = y.tur === 'ekmek' && y.t < EKMEK_YUZER ? 0.015 : hizi;
      y.yay = Math.min(5, y.yay + (y.dipte ? 0.004 : 0.028) * dt); y.inis += v * dt; // indikçe açılır, dipte serili kalır
      yedir(y, dt, dip); if (y.yiyen && y.derin < 1.2 && Math.random() < dt * Math.min(3, y.yiyen)) { const a = Math.random() * 6.283, r = Math.random() * y.yay; dunya.halkaEkle(y.x + Math.cos(a) * r, y.z + Math.sin(a) * r, 0.22, 0.9); } // yüzeydeki yemi yiyen balık halka bırakır
      if (y.derin < dip - 0.1) {
        y.derin = Math.min(dip, y.derin + v * dt);
        const k = 1 - 0.6 * y.derin / dip; y.x += ax * k * dt; y.z += az * k * dt;
        // inerken yalnız ufalanan kısım suda çözülür; balık yemediyse gerisi dibe varıp serilir
        const m = Math.min(y.kalan, y.miktar * iner * v / dip * dt); y.kalan -= m; kokuSal(y, m, dip);
      } else { y.dipte = true; const m = y.kalan * dt / DIP_OMUR[y.tur]; y.kalan -= m; kokuSal(y, m, dip); }
      if (y.bulut) {
        const b = y.bulut; b.position.x += ax * dt; b.position.z += az * dt; b.scale.setScalar(1.6 + Math.min(y.t, 45) * 0.1);
        b.material.opacity = sinirla(y.t / 2, 0, 1) * sinirla((42 - y.t) / 30, 0, 0.5) * sinirla(1 - (y.derin - 0.3) / 2.2, 0, 1) * Math.min(1, y.miktar); // yem battıkça yüzeyden silinir
        if (y.t > 42 && y.derin > 2.5) bulutSil(y);
      }
    }
    for (const y of yemler) if (!y.torba && y.kalan < y.miktar * 0.04) { y.bitti = true; bulutSil(y); }
    yemler = yemler.filter((y) => !y.bitti);
  }
  // yemin başındaki balıklar parça parça yer: her biri açlığına, yemi sevmesine ve midesine göre
  function yedir(y, dt, dip) {
    if ((y.sayT = (y.sayT ?? 0) - dt) > 0) return;
    y.sayT += 1; y.yiyen = 0; const ye = [], yay = y.yay ?? 1.2, boy = y.dipte || y.torba ? 0.9 : 0.8 + (y.inis ?? 0) * 0.35;
    let istenen = 0;
    for (const f of liste) {
      if (f.mesgul || f.kac || f.sakin > 6 || f.tok > 0.94) continue;
      const c = ceker(f.id, y.tur); if (c < 0.25) continue;
      const h = Math.hypot(f.x - y.x, f.z - y.z); if (h > yay + 9) continue;
      const kat = seviye(f, dip), sp = bant(f, dip), kim = y.derin + (y.dipte ? 0 : boy);
      if (kat + sp < y.derin - boy || kat - sp > kim) continue; // yem balığın katında değil
      f.lokma = y; f.lokmaT = 1.4;
      if (h < yay + 0.8 && -f.y > y.derin - boy - 1 && -f.y < kim + 1) { const g = mide(f) * 0.018 * c * (1.05 - f.tok); istenen += g; ye.push([f, g]); }
    }
    const var_ = (y.torba ? y.dokulen : y.kalan) * AVUC, pay = Math.min(1, var_ * 0.1 / (istenen || 1)); y.yiyen = ye.length;
    if (!istenen) return;
    for (const [f, g] of ye) f.tok = Math.min(1, f.tok + g * pay * DOYUM[y.tur] / mide(f));
    const m = istenen * pay / AVUC; if (y.torba) y.dokulen -= m; else { y.kalan -= m; kokuSal(y, m * 0.5, dip); }
  }
  function obekAc(x, z, tur, derin, miktar, yay) { const y = { x, z, t: EKMEK_YUZER, derin, inis: derin, yay, tur, miktar, kalan: miktar }; yemler.push(y); return y; }
  // suya düşen her tane kendi avucunun öbeğine katılır
  function suyaDustu(x, z, atis) {
    const pay = atis.miktar / atis.adet;
    if (!atis.yem) {
      const bulut = new THREE.Mesh(bulutGeo, new THREE.MeshBasicMaterial({ map: bulutHarita, transparent: true, opacity: 0, depthWrite: false }));
      bulut.position.set(x, 0.05, z); sahne.add(bulut);
      atis.yem = { x, z, t: 0, derin: 0.1, inis: 0.1, yay: 0.3 + (atis.dagil ?? 0.4) * 0.5, tur: atis.tur, miktar: 0, kalan: 0, bulut };
      yemler.push(atis.yem);
    }
    const y = atis.yem, w = pay / (y.miktar + pay); y.x += (x - y.x) * w; y.z += (z - y.z) * w; y.miktar += pay; y.kalan += pay;
  }
  // el ya da kepçe: `el` {x,y,z} noktasından hedefe savrulur; tekneye düşen güverteyi kirletir
  function yemAt(el, hx, hz, tur, miktar, bekle = 0) {
    const m = Math.hypot(hx - el.x, hz - el.z), dagil = yemDagil(tur, m), [diren, esinti] = UCUS[tur];
    const adet = miktar < 1 ? Math.max(2, Math.round(miktar * 18 * (tur === 'hamur' ? 0.5 : 1))) : Math.round((18 + miktar * 14) * (tur === 'hamur' ? 0.4 : 1)), atis = { adet, tur, miktar, dagil, yem: null }; // hamur avuçta sıkılmış top olarak gider
    for (let i = 0; i < adet; i++) {
      const g = new THREE.Mesh(taneGeo[i % 3 === 0 ? 1 : i % 7 === 0 ? 2 : 0], taneMat[tur]);
      g.scale.setScalar(rastgele(0.6, 1.3) * (tur === 'hamur' ? 2 : 1)); g.visible = false; sahne.add(g);
      const a = rastgele(0, 7), r = Math.sqrt(Math.random()) * dagil; let x = hx + Math.cos(a) * r, z = hz + Math.sin(a) * r, on = 0;
      if (tur !== 'hamur' && m > 0.5) { // avuçtan savrulan yem yelpaze açar: atış yönünde uzun, yana dar; önce çıkan uzağa düşer
        const ux = (hx - el.x) / m, uz = (hz - el.z) / m, e = Math.cos(a) * r * 1.7, y = Math.sin(a) * r * 0.8; on = e / dagil;
        x = hx + ux * e - uz * y; z = hz + uz * e + ux * y;
      }
      const sure = 0.42 + m * 0.055 + rastgele(-0.04, 0.05), sonum = (1 - Math.exp(-diren * sure)) / diren; // direnç hesaba katılır: tane yine nişan aldığın yere varır
      g.position.set(el.x + rastgele(-0.05, 0.05), el.y, el.z + rastgele(-0.05, 0.05));
      taneler.push({ m: g, t: -bekle - 0.1 + on * 0.05 - Math.random() * 0.05, don: rastgele(-9, 9), diren, esinti, atis, v: new THREE.Vector3((x - el.x) / sonum, (9.8 / diren * sure - el.y) / sonum - 9.8 / diren, (z - el.z) / sonum) });
    }
    return atis;
  }
  const torbaKalite = (y) => Math.max(0.5, 1 - y.t / 900); // torbadaki yem suda yıkandıkça kokusunu yitirir
  function torbaIndir(x, z, tur, miktar = 3, asili = 0) { const y = { x, z, t: 0, derin: 0, tur, miktar, kalan: miktar, torba: true, asili }; yemler.push(y); return y; }
  function torbaAl(y) { yemler = yemler.filter((n) => n !== y); }
  // yaylı kurşun gibi küçük kaynaklar
  const sizdir = (x, z, derin, tur, miktar) => { if (ortak.izliyor()) return ortak.birik(...dunyaya(tekne, x, z), derin, tur, miktar); kokuSal({ x, z, derin, tur }, miktar, dipte(x, z)); };

  // öbek bir bütün olarak döner ve ilerler; balıklar ona uyar
  // gece sürüleri: teknenin lambası ufak balığı, o da kalamarı toplar. Yerleri ortak saatten ve tekneden hesaplanır, herkes aynısını
  // görür; odaya gönderilmez (2e5 üstü numara), çünkü eski sürümler bu türü bilmez. Mehtapta lambanın ışığı zayıf kalır, uzakta dolanırlar
  const ISIGA = { istavrit: 1, lufer: 1, kolyoz: 1, kupes: 1 };
  function geceYurut(dt) {
    const gece = vakitAdi() === 'gece', an = meraId + ':' + Math.floor((oyunAn() / 3600e3 + 15) / 24);
    geceHiz += (Math.min(9, Math.hypot(tekne.x - geceEski[0], tekne.z - geceEski[1]) / Math.max(dt, 0.001)) - geceHiz) * Math.min(1, dt); geceEski = [tekne.x, tekne.z];
    const bos = (o) => !o.canli.some((f) => f.mesgul);
    for (const o of obekler.filter((n) => n.gece && !n.gece.gecit && (!gece || n.gece.an !== an) && bos(n))) babaAl(o);
    if (!gece) return;
    if (an !== geceAnah) {
      geceAnah = an; const s = sonNo, kok = 2e5 + (karma(an) % 9000) * 10, acik = 3.5 + ayIsigi() * 5;
      zarla(tohumlu(an, 'gece'), () => { for (let i = 0; i < (mevsimde('loligo') ? 5 : 3); i++) {
        const a = rastgele(0, 7), o = obekEkle({ no: kok + i, id: 'loligo', X: tekne.x + Math.cos(a) * 42, Z: tekne.z + Math.sin(a) * 42, n0: Math.round(rastgele(4, 8)), oran: zar() ** 2 * 0.82, sapma: 0, asama: 2, yon: a, sans: zar() });
        o.gece = { an, a, r: acik + rastgele(0, 5), w: (zar() < 0.5 ? -1 : 1) * rastgele(0.01, 0.03) };
      } }); sonNo = s;
    }
    const t = Date.now() / 1000 % 1e5;
    for (const o of obekler) {
      if (!o.gece || o.gece.gecit) continue; const g = o.gece, a = g.a + t * g.w;
      o.kork = Math.max(0, o.kork - dt); o.yuksel = 0; if (!o.canli.length) o.tok += sinirla(o.dogal - o.tok, -dt / SINDIRIM, dt / SINDIRIM);
      if (Math.hypot(tekne.x - o.X, tekne.z - o.Z) > 85 && bos(o)) { uyut(o); o.X = tekne.x + Math.cos(g.a) * 44; o.Z = tekne.z + Math.sin(g.a) * 44; } // tekne yer değiştirdi: ışığın yeni yerine
      const X = tekne.x + Math.cos(a) * g.r - o.X, Z = tekne.z + Math.sin(a) * g.r - o.Z, d = Math.hypot(X, Z), hiz = geceHiz > 0.8 ? 0.05 : Math.min(0.65, d * 0.25);
      o.hiz = hiz; o.hizli = d > 8; if (d > 0.05) { o.yon = Math.atan2(-Z, X); const k = Math.min(1, hiz * dt / d); o.X += X * k; o.Z += Z * k; }
    }
  }
  // geçen sürüler (gecit.js): yerleri ortak saatten çıkar, gece sürüleri gibi odaya gönderilmez (3e5 üstü numara)
  function gecitYurut(dt) {
    const an = oyunAn(), acik = gecitler(meraId, mera, goc, tohumlu, an);
    for (const o of obekler.filter((n) => n.gece?.gecit && (an > n.gece.gecit.son || !acik.some((g) => g.no === n.no && gecitYeri(g, an))) && !n.canli.some((f) => f.mesgul))) babaAl(o);
    for (const g of acik) {
      const y = gecitYeri(g, an); if (!y || !TURLER[g.id]) continue;
      const [X, Z] = kiyiya(y.x, y.z); let o = obekler.find((n) => n.no === g.no);
      if (!o) { const s = sonNo; zarla(tohumlu(meraId, g.no, 'gecit'), () => { const [az, cok] = BICIM[g.id]; o = obekEkle({ no: g.no, id: g.id, X, Z, n0: Math.min(30, Math.round(rastgele(az, cok))), oran: boyOrani(true), sapma: rastgele(-0.6, 0.6), asama: ASAMA[g.id], yon: g.yon, sans: g.sans }); }); sonNo = s; o.gece = { gecit: g }; }
      o.oyalanir = y.oyalanir; o.kork = Math.max(0, o.kork - dt); o.yuksel = 0; if (!o.canli.length) o.tok += sinirla(o.dogal - o.tok, -dt / SINDIRIM, dt / SINDIRIM);
      const a = X - o.X, b = Z - o.Z, d = Math.hypot(a, b), hiz = Math.min(4, d * 0.8); o.hiz = hiz; o.hizli = hiz > 1;
      if (d > 0.05) { o.yon = Math.atan2(-b, a); const k = Math.min(1, hiz * dt / d); o.X += a * k; o.Z += b * k; }
    }
  }
  const gecenler = () => { const an = oyunAn(); return gecitler(meraId, mera, goc, tohumlu, an).filter((g) => TURLER[g.id] && gecitYeri(g, an)).map((g) => ({ no: g.no, id: g.id, x: g.x, z: g.z, yol: gecitYolu(g), oyalanir: gecitYeri(g, an).oyalanir })); };
  function obekYuru(dt) {
    geceYurut(dt); gecitYurut(dt);
    if (ortak.izliyor()) { // yürüten bilgisayarın bildirdiği yöne süzülür, fark yavaşça kapanır
      const k = Math.min(1, dt * 1.2);
      for (const o of obekler) {
        if (o.gece) continue;
        o.kork = Math.max(0, o.kork - dt); o.yuksel = Math.max(0, o.yuksel - dt);
        const X = Math.cos(o.yon) * o.hiz * dt, Z = -Math.sin(o.yon) * o.hiz * dt, a = (o.fX ?? 0) * k, b = (o.fZ ?? 0) * k;
        o.X += X + a; o.Z += Z + b; o.fX = (o.fX ?? 0) - a; o.fZ = (o.fZ ?? 0) - b;
      }
      return;
    }
    const isik = vakitAdi() === 'gece' && geceHiz < 0.8;
    for (const o of obekler) {
      if (o.gece) continue;
      if (isik && ISIGA[o.id] && !o.yer) { const d = Math.hypot(tekne.x - o.evX, tekne.z - o.evZ); if (d < 60 && d > 9) { o.evX += (tekne.x - o.evX) / d * dt * 0.25; o.evZ += (tekne.z - o.evZ) / d * dt * 0.25; } }
      o.kork = Math.max(0, o.kork - dt); if (!o.canli.length) o.tok += sinirla(o.dogal - o.tok, -dt / SINDIRIM, dt / SINDIRIM); o.yuksel = Math.max(0, o.yuksel - dt);
      if (o.yer && !yerler.includes(o.yer)) o.yer = null;
      const p = o.yer; let hx, hz, hizli = false;
      if (o.kacis) { [hx, hz] = o.kacis; hizli = true; if (Math.hypot(hx - o.X, hz - o.Z) < 2 || o.kork < 5) o.kacis = null; }
      else if (o.koku) { [hx, hz] = o.koku; hizli = Math.hypot(hx - o.X, hz - o.Z) > 4; if ((o.kokuT -= dt) < 0) { o.koku = null; o.evX = o.X; o.evZ = o.Z; } }
      else {
        if ((o.gezT -= dt) < 0) { o.gezT = rastgele(12, 40); const a = rastgele(0, 7), m = p ? rastgele(0.5, 2.5 + o.asama * 0.7) : rastgele(3, 14); o.gez = [Math.cos(a) * m + (p ? 1.2 : 0), Math.sin(a) * m]; }
        o.gez ??= [0, 0];
        [hx, hz] = p ? [p.X + o.gez[0], p.Z + o.gez[1]] : [o.evX + o.gez[0], o.evZ + o.gez[1]];
        hizli = Math.hypot(hx - o.X, hz - o.Z) > (p ? 7 : 25);
      }
      const d = Math.hypot(hx - o.X, hz - o.Z), kat = YIRTICI[o.id] ? 1.7 : o.id === 'migri' ? 0.5 : 1;
      const hedefHiz = d < 0.6 ? 0.08 * o.boy : o.koku && hizli ? Math.max(0.7, 1.5 * kat * o.boy) : (hizli ? 1.5 : 0.55) * kat * o.boy;
      o.hiz += (hedefHiz - o.hiz) * Math.min(1, dt * 0.8);
      const h = Math.atan2(-(hz - o.Z), hx - o.X), f = Math.atan2(Math.sin(h - o.yon), Math.cos(h - o.yon));
      o.yon += sinirla(f, -0.6, 0.6) * dt * (d < 0.6 ? 0.2 : 1.4);
      o.X += Math.cos(o.yon) * o.hiz * dt; o.Z -= Math.sin(o.yon) * o.hiz * dt; o.hizli = hizli; [o.X, o.Z] = kiyiya(o.X, o.Z);
      if (p) { o.evX += (o.X - o.evX) * dt / 200; o.evZ += (o.Z - o.evZ) * dt / 200; } // alıştığı yeri evi beller
    }
  }
  // yemin çevresi boşsa kokuyu alan en yakın aç sürü oraya doğru yüzer; `istek(id)` türün o yeme ve derinliğe uygunluğu (0..1)
  function cagir(x, z, istek) {
    const [X, Z] = dunyaya(tekne, x, z);
    for (const o of obekler) if (o.koku) { if (Math.hypot(o.koku[0] - X, o.koku[1] - Z) < 12) return; o.koku = null; }
    // hep en uygun tür değil, uygun olanlardan biri gelir; aynı tür üst üste daha az
    const aday = [];
    for (const o of obekler) {
      if (o.gece || o.kork > 0 || o.tok > 0.7 || o.yer || o.kacis) continue;
      const d = Math.hypot(o.X - X, o.Z - Z), p = d < 70 ? istek(o.id) * (1.2 - o.tok) / (15 + d) : 0;
      if (p > 0.002) aday.push([o, p * (o.id === sonGelen ? 0.3 : 1)]);
    }
    const en = aday.length ? agirlikliSec(aday, (a) => a[1])[0] : null;
    if (en) { sonGelen = en.id; en.koku = [X, Z]; en.kokuT = 150; ortak.gonder({ t: 'koku', o: en.no, X: y4(X), Z: y4(Z) }); }
  }
  // tekne nereye demirlerse demirlesin çevresinden birkaç sürü geçer: ilk varışta çabuk, avlandıkça ağır ağır yenisi gelir
  const LIMAN_BALIK = { kefal: 22, isparoz: 18, kupes: 12, istavrit: 12, sarpa: 9, izmarit: 8, karagoz: 7, melanur: 6, zargana: 5, cipura: 4, levrek: 3 };
  function yoreDoldur() {
    if (!yoreYer || Math.hypot(tekne.x - yoreYer[0], tekne.z - yoreYer[1]) > 30) { yoreYer = [tekne.x, tekne.z]; yoreHak = Math.round(4 * sevKat('bolluk')); }
    const gunduz = obekler.filter((o) => !o.gece && !o.baba), yakin = gunduz.filter((o) => Math.hypot(o.X - tekne.x, o.Z - tekne.z) < 42);
    if (yakin.length >= Math.round(4 * sevKat('bolluk'))) { yoreHak = 0; return; }
    if (yoreHak > 0) yoreHak--; else if (Math.random() > 0.05 * sevKat('bolluk')) return; // boşalan yere ortalama dakikada bir sürü uğrar
    const a = rastgele(0, 7), m = yoreHak ? rastgele(14, 34) : rastgele(34, 41);
    if (mera.liman && Math.hypot(tekne.x - mera.liman.x, tekne.z - mera.liman.z) < 45) { // limanda: çoğu ufak, arada bir irisi
      const w = (k) => LIMAN_BALIK[k] * goc(k) * (0.15 + (istekli?.(k) ?? 0)) / (1 + 1.5 * yakin.filter((o) => o.id === k).length);
      obekKur(tekne.x + Math.cos(a) * m * 0.7, tekne.z + Math.sin(a) * m * 0.7, Math.random() < 0.8 ? 1 : 2, agirlikliSec(Object.keys(LIMAN_BALIK), w)); return;
    }
    // yarısından çoğu oltadaki yeme ve derinliğe bakan türlerden olur, kalanı ne denk gelirse
    const surpriz = Math.random() < 0.15; // arada hiç beklenmeyen bir tür uğrar
    const w = (k) => (surpriz ? Math.sqrt(payi(k, tekne.x, tekne.z)) : payi(k, tekne.x, tekne.z)) * (0.15 + (istekli?.(k) ?? 0)) / (1 + 0.6 * yakin.filter((o) => o.id === k).length), l = turler();
    obekKur(tekne.x + Math.cos(a) * m, tekne.z + Math.sin(a) * m, 0, Math.random() < 0.65 ? agirlikliSec(l, w) : undefined);
    if (gunduz.length > ilkObek + 25) { const u = (o) => Math.hypot(o.X - tekne.x, o.Z - tekne.z), en = gunduz.filter((o) => !o.canli.length && !o.yer).sort((p, q) => u(q) - u(p))[0]; if (en && u(en) > 120) babaAl(en); }
  }
  // Yem tutan yere uzaktan sürü gelir: çoğu kez kalabalık ufak balık, bazen ufağın peşinde irisi.
  // Akıntının altından kokuya doğru yüzerler; mera dolduysa ya da az önce geldiyse yenisi gelmez
  function yemSurusu() {
    for (const p of yerler) {
      if (p.koku < 0.22 || p.koku > 4) { if (p.koku < 0.05) p.gelT = null; continue; }
      if ((p.gelT = (p.gelT ?? rastgele(25, 50) / kolay) - 3) > 0) continue;
      p.gelT = rastgele(100, 190) / kolay;
      const yakin = obekler.filter((o) => !o.gece && !o.baba && Math.hypot(o.X - p.X, o.Z - p.Z) < 24);
      if (yakin.length >= 4 || yakin.reduce((t, o) => t + o.sayi, 0) > 55) continue;
      const a = rastgele(-0.9, 0.9), m = rastgele(24, 32), X = p.X + Math.cos(a) * m, Z = p.Z + Math.sin(a) * m, z = zar();
      const gelen = [];
      if (z < 0.75) gelen.push(obekKur(X, Z, 1)); // ufaklar: harami takımı
      if (z > 0.45) { // irisi: yeme bakan türden
        const w = (k) => payi(k, p.X, p.Z) * Math.max(0, yerCekim(p, k) - 0.2), l = turler().filter((k) => ASAMA[k] <= 3 && w(k) > 0.004);
        if (l.length) gelen.push(obekKur(X + 2, Z + 2, 0, agirlikliSec(l, w)));
      }
      for (const o of gelen) if (o) { o.koku = [p.X + rastgele(-1.5, 1.5), p.Z + rastgele(-1.5, 1.5)]; o.kokuT = 150; }
      if (gelen.length) ortak.tazele();
      return;
    }
  }
  // çiftlikte su durmaz: kafesin çevresinde halkalar, ara sıra küçük şıpırtı
  function kafesKayna(dt) {
    if ((kafesT -= dt) > 0) return; kafesT = rastgele(0.12, 0.45);
    let en = null, m = 70; for (const k of kafesler) { const [x, z] = yerele(tekne, k[0], k[1]), d = Math.hypot(x, z); if (d < m) { m = d; en = [x, z]; } }
    if (!en) { kafesT = 3; return; }
    const a = rastgele(0, 6.283), r = Math.random() < 0.3 ? rastgele(1, 6) : rastgele(8, 13), x = en[0] + Math.cos(a) * r, z = en[1] + Math.sin(a) * r;
    if (Math.random() < 0.16) dunya.sicrat(x, z, rastgele(0.06, 0.16)); else dunya.halkaEkle(x, z, rastgele(0.2, 0.5), 1);
  }
  // yırtıcı yaklaşınca küçükler dağılır, sonra bir süre toparlanır
  function urkut() {
    for (const p of liste) {
      if (!KOVALAR[p.id] || p.kilo < 0.8) continue;
      for (const f of liste) {
        if (f === p || f.mesgul || f.kac || f.sakin || f.id === p.id || f.kilo > p.kilo * 0.35) continue;
        if (Math.abs(f.y - p.y) < 3 && Math.hypot(f.x - p.x, f.z - p.z) < 3.5) kacir(f, p.x, p.z);
      }
    }
  }
  const yakinYer = (x, z, r = 14) => { let en = null, m = r; for (const p of yerler) { const [a, b] = yerele(tekne, p.X, p.Z), d = Math.hypot(a - x, b - z); if (d < m) { m = d; en = p; } } return en && { p: en, d: m }; };
  const bereket = (x, z) => { const y = yakinYer(x, z); return y ? sinirla(1.3 - y.d / 12, 0, 1) * sinirla(y.p.koku / 0.25, 0, 1) : 0; };
  // meranın kokusu bu türü ne kadar kızıştırdı (0..1)
  const cekiyor = (x, z, id) => { const y = yakinYer(x, z); return y ? yerCekim(y.p, id) * sinirla(1.3 - y.d / 12, 0, 1) * sinirla(y.p.koku / 0.25, 0, 1) : 0; };
  // iğne atılan yemin içinde mi (0..1): aynı yerde ve aynı katta duran iğneyi kapışan balık hemen bulur
  const yemBasi = (x, z, derin) => {
    let en = 0;
    for (const y of yemler) {
      const v = y.torba ? y.dokulen ?? 0 : y.kalan; if (v < 0.03) continue;
      const m = Math.hypot(y.x - x, y.z - z) / ((y.yay ?? 1.2) + 2.2), d = (y.derin - derin) / 2.6;
      en = Math.max(en, Math.exp(-m * m - d * d) * Math.min(1, v / 0.35 + 0.25));
    }
    return en;
  };
  // yemlenen yere gelmiş balık sayısı
  const yemde = (x, z) => { const y = yakinYer(x, z, 16); return y && y.p.koku > 0.05 ? liste.filter((f) => !f.kac && (f.obek?.yer === y.p || f.lokmaT > 0) && Math.hypot(f.x - x, f.z - z) < 16).length : 0; };
  const kaynamaya = (x, z) => (kaynama && Math.hypot(x - kaynama.x, z - kaynama.z) < 7 ? 1 : 0);
  // kaptanın ve bulucunun okuduğu özet
  function durum(x = 0, z = 0) {
    const y = yakinYer(x, z, 26), say = [0, 0, 0, 0, 0];
    for (const f of liste) if (Math.hypot(f.x - x, f.z - z) < 12) say[f.obek?.asama ?? 1]++;
    const yk = liste.filter((f) => Math.hypot(f.x - x, f.z - z) < 12);
    return { yer: y?.p ?? null, uzak: y?.d ?? 99, say, yemVar: yemler.length > 0, tok: yk.length ? yk.reduce((t, f) => t + f.tok, 0) / yk.length : 0 };
  }

  // su saydam çizilmez; balık gözden çıkan ışın boyunca yüzeyin hemen üstüne taşınıp aynı oranda küçültülür: ekranda tam derindeki yerinde,
  // kırılmayla biraz sığda görünür, tekne ve olta önünü kapatır. Yatık bakışta su ayna gibidir, balık seçilmez
  const goz = new THREE.Vector3();
  function ekranaKoy(kam) {
    kam.getWorldPosition(goz); suru.basla();
    for (const b of liste) {
      if (!b.sade || b.mesgul || b.zipla) continue;
      const T = TURLER[b.id]; let x = b.x, y = b.y + yuzeyPayi(b), z = b.z, boy = b.olcek, egik = 1;
      if (b.suAlti) {
        const s = suY(b.x, b.z), ust = s + 0.05 + (ruzgar.g ?? 0) * 0.07 + b.olcek * 0.1, dy = Math.min(ust - 0.01, s + b.y * 0.74);
        if (goz.y >= ust + 0.25) { const t = (goz.y - ust) / (goz.y - dy); egik = sinirla(((goz.y - dy) / Math.hypot(b.x - goz.x, dy - goz.y, b.z - goz.z) - 0.07) / 0.3, 0, 1); x = goz.x + (b.x - goz.x) * t; y = ust; z = goz.z + (b.z - goz.z) * t; boy *= t; }
      }
      const saydam = b.sadeS * egik; if (saydam < 0.012) continue;
      const guc = (sinirla(0.35 + b.hiz / b.olcek * 0.3, 0.35, 1.2) + (b.savrul ?? 0) * 0.7) * (T.kafadan ? 0.2 : 1);
      suru.ekle(b.id, x, y, z, boy, b.aci, b.yunus, b.yatis + b.sadeP * 0.3, saydam, b.sadeP, b.faz % (Math.PI * 2), T.kuyruk === 'yilan' ? -guc : guc);
    }
    suru.bitir(grafik.d.sadeMalzeme);
    for (const b of liste) {
      const m = b.model; if (!m?.visible || !b.suAlti) continue;
      const s = suY(b.x, b.z), ust = s + 0.05 + (ruzgar.g ?? 0) * 0.07 + b.olcek * 0.1, y = Math.min(ust - 0.01, s + b.y * 0.74); if (goz.y < ust + 0.25) continue;
      const t = (goz.y - ust) / (goz.y - y); b.egik = sinirla(((goz.y - y) / Math.hypot(b.x - goz.x, y - goz.y, b.z - goz.z) - 0.07) / 0.3, 0, 1);
      m.position.set(goz.x + (b.x - goz.x) * t, ust, goz.z + (b.z - goz.z) * t); m.scale.setScalar(b.olcek * t);
    }
  }
  function birBalik(b, dt) {
    const dip = dipte(b.x, b.z), o = b.obek, L = b.olcek;
    b.kac = Math.max(0, b.kac - dt); b.sakin = Math.max(0, b.sakin - dt);
    const [cx, cz] = o ? yerele(tekne, o.X, o.Z) : [b.x, b.z], r = o?.r ?? 4, p = o?.yer;
    let hiz;
    if (b.kac) hiz = b.sur;
    else {
      const P = b.sira ??= 4 + (karma(o?.no, b.no) % 500) / 100, adim = Math.floor(vakit / P + b.no * 0.37);
      if (b.adim !== adim) { // sürü içindeki yerini arada değiştirir; sıra ortak saatten gelir, herkes aynı yeri görür
        b.adim = adim;
        zarla(tohumlu(o?.no, b.no, adim), () => {
          const a = rastgele(0, 7), m = Math.sqrt(zar()) * r;
          b.kx = Math.cos(a) * m; b.kz = Math.sin(a) * m; b.ky = rastgele(-0.7, 0.7);
          // dip balığı ve yem başındaki balık durup didikler
          if (!o?.hizli && zar() < (b.dipPay != null ? 0.6 : p ? 0.35 : 0.15)) b.dur = rastgele(1.5, 4);
        });
      }
      b.dur = Math.max(0, b.dur - dt);
      const ileri = 0.8 + L * 1.5, ha = o ? o.yon - tekne.h : 0; // hedef, sürünün gittiği yönde biraz ilerisi
      b.hedef = [cx + b.kx + (o ? Math.cos(ha) * ileri : 0), cz + b.kz - (o ? Math.sin(ha) * ileri : 0)];
      const geride = Math.hypot(cx + b.kx - b.x, cz + b.kz - b.z);
      if ((b.lokmaT -= dt) > 0 && !o?.kork) { // yeme girer: aç balık kapışır, doymaya yakın olan ağır ağır didikler
        const y = b.lokma, e = Math.min(1.4, (y.yay ?? 1.2) / r + 0.25), hx = y.x + b.kx * e, hz = y.z + b.kz * e, m = Math.hypot(hx - b.x, hz - b.z);
        b.hedef = [hx, hz]; hiz = m < 0.35 ? 0.15 * L : sinirla((2.4 - 1.6 * b.tok) * L, 0.12, m > 3 ? 1.6 : 0.9);
      } else hiz = b.dur && geride < 3 ? 0.12 * L : sinirla((o?.hiz ?? 0) + (geride - 0.5) * 0.35 * L, 0.3 * L, (o?.hizli || geride > 3 ? 2.1 : 1.0) * L * (YIRTICI[b.id] ? 1.6 : 1));
    }
    yuzdur(b, ...b.hedef, hiz, dt);
    // katman: dip balığı dipten en çok 3 m kalkar; orta su balığı yemin katmanına yaklaşır
    let hd;
    if (b.dipPay != null) {
      const kk = (o?.kalk ?? 0) * dip; hd = dip - (b.dur && !b.atilgan && kk < 0.5 ? Math.min(0.12, b.dipPay) : b.dipPay * (1 + b.ky * (b.atilgan ? 0.15 : 0.4))) - kk * (1 + b.ky * 0.12);
      if (b.atilgan && p && p.koku > 0.05) hd += sinirla((p.dip / (p.dip + p.ust + 0.01) > 0.4 ? dip - 1.5 + b.ky : dip * 0.5) - hd, -b.atilgan, b.atilgan) * 0.7; // yemlenen kata iner, çıkar
    }
    else {
      const kat = b.ky * (1 + dip * 0.05); // derin suda sürü birkaç metre kalın durur
      const der = seviye(b, dip); hd = der + kat;
      if (p && p.koku > 0.05) { const agir = p.dip / (p.dip + p.ust + 0.01), cek = b.derin <= 0.15 ? 0.15 : 0.7; hd += ((agir > 0.4 ? dip - 1.5 - Math.abs(kat) + b.ky : Math.max(der * 0.5, 1.5)) - hd) * cek; }
      if (p && b.derin <= 0.15 && p.ust > 0.2) hd = 0.7 + L + b.ky; // yüzeyde yemlenen melanur, kefal
    }
    if (b.lokmaT > 0 && b.dipPay == null) { const y = b.lokma; hd = y.derin + b.ky * 0.6 * (1 + Math.min(2, y.derin * 0.1)); }
    if (b.dipPay == null) { const sp = bant(b, dip), der = seviye(b, dip); hd = sinirla(hd, der - sp, der + sp); } // hiçbir balık kendi katından kopup dibe dalmaz, yüzeye fırlamaz
    if (o?.yuksel) hd = 0.6 + Math.abs(b.ky);
    const ustS = o?.yuksel ? 0.5 : b.derin <= 0.15 ? 0.45 + L * 0.7 : 1.3 + L; // sırtı sudan çıkacak kadar yukarıda gezmez; yüzey balığı bile bir karış altındadır
    hd = sinirla(hd, Math.min(ustS, dip * 0.6), Math.max(0.5, dip - 0.12));
    const eski = b.y;
    if (!b.zipla) { derinGit(b, -hd, dt, o?.yuksel ? 0.4 : b.kac ? 0.35 : 0.18 + (b.dipPay != null ? b.hiz * 0.9 : 0)); // dip balığı yamacı izler
      if (b.y < -dip + 0.08) b.y = -dip + 0.08; }
    b.vy = (b.y - eski) / Math.max(dt, 1e-3);
  }

  function guncelle(dt, ortam = {}) {
    vakit += dt; ortak.sesle(dt); akis = ortam.akis ?? akis; kolay = ortam.kolay ? 2 : 1;
    const rz = ruzgar.g ?? 0;
    taneler = taneler.filter((n) => {
      n.t += dt;
      if (n.t < 0) return true;
      const m = n.m, q = m.position; m.visible = true;
      const s = Math.exp(-n.diren * dt), es = rz * 1.2 * n.esinti * dt; n.v.multiplyScalar(s); n.v.y -= 9.8 * dt; n.v.x += (ruzgar.x ?? 0.8) * es; n.v.z += (ruzgar.z ?? 0.3) * es;
      q.addScaledVector(n.v, dt); m.rotation.x += n.don * dt; m.rotation.z += n.don * 0.6 * dt;
      const zemin = kirli?.zemin(q.x, q.z) ?? 0;
      if (q.y > zemin || n.v.y > 0) return true;
      if (zemin > 0) kirli.kirinti(q.x, q.z, n.atis.tur);
      else { const iri = m.scale.x; if (Math.random() < 0.6) dunya.halkaEkle(q.x, q.z, (0.06 + iri * 0.12) * rastgele(0.8, 1.3), 0.6 + iri * 0.3); if (Math.random() < 0.3) dunya.sicrat(q.x, q.z, 0.015 + iri * 0.025); suyaDustu(q.x, q.z, n.atis); }
      sahne.remove(m);
      return false;
    });
    yemYurut(dt); parcalariCiz();
    if (!ortak.izliyor()) yerleriYurut(dt, ortam.gurultu ?? 0);
    // sürüler ağır yüzer: üç adımda bir, biriken süreyle yürür
    obekBirik += dt; if (kareNo % 3 === 0) { obekYuru(Math.min(obekBirik, 0.25)); obekBirik = 0; for (const o of obekler) if (o.canli.length) o.kalk = kalkis(o); }
    if ((urkSayac -= dt) < 0) { urkSayac = 0.25; urkut(); }
    if ((saniye -= dt) < 0) {
      saniye = 1; yakinlari();
      if (!ortak.izliyor()) for (const o of obekler) { if (o.canli.length) o.tok = o.canli.reduce((t, f) => t + f.tok, 0) / o.canli.length; o.yer = yerSec(o); }
      for (const f of liste) f.tok += sinirla((f.obek?.dogal ?? 0.2) - f.tok, -1 / SINDIRIM, 1 / SINDIRIM);
    }
    // avlanan sürünün yerini uzaktan gelen başka bir sürü doldurur
    if ((yoreT -= dt) < 0) { yoreT = 3; if (!ortak.izliyor()) bollukBak(); if (!ortak.izliyor() && geceHiz < 0.8) { yoreDoldur(); yemSurusu(); } }
    kafesKayna(dt);
    if ((gocSayac -= dt) < 0 && !ortak.izliyor()) { gocSayac = 240; if (obekler.filter((o) => !o.gece).length < ilkObek) { const a = rastgele(0, 7); obekKur(tekne.x + Math.cos(a) * 80, tekne.z + Math.sin(a) * 80, Math.random() < 0.6 ? 2 : 3); } }
    const gorus = 3.8 - rz * 1.6; // çırpıntıda görüş azalır
    const tamYakin = grafik.kat >= 9 ? 12 : grafik.kat >= 7 ? 7 : grafik.kat >= 5 ? 4 : 0; // bu kadar yakındaki yüzen balık ayrıntılı
    const seyrek = grafik.zayif || grafik.d?.sinir ? 3 : 2; let cizilen = 0; kareNo++; if (ilkModel) ilkT += dt;
    for (const b of liste) {
      // görünmeyen sakin balık seyrek, biriken süreyle yürür: uzaktaki dört adımda bir, derindeki iki (zayıf telefonda üç) adımda bir
      if (!b.mesgul && !b.zipla && !b.kac && !b.sade && !b.model?.visible) {
        const uzak = Math.abs(b.x) + Math.abs(b.z) > 34, derinde = -b.y > gorus + 0.6;
        if (uzak || derinde) { b.birik = (b.birik ?? 0) + dt; if ((kareNo + b.no) % (uzak ? 4 : seyrek)) continue; const s = Math.min(b.birik, 0.2); b.birik = 0; birBalik(b, s); continue; }
      }
      if (!b.mesgul) birBalik(b, dt); else if (b.kimde) arkadasta(b, dt);
      b.faz += dt * (1.6 + Math.min(22, b.hiz / b.olcek * 5) + (b.savrul ?? 0) * 13 / (0.5 + b.olcek)); // kuyruk vuruşu hıza bağlı: saniyede boy başına bir vuruş
      const gorunur = -b.y < gorus && (b.mesgul || Math.hypot(b.x, b.z) < 26 && ++cizilen <= 10 + grafik.kat * 3); // kalabalık sürüde en çok bu kadarı çizilir
      b.sade = gorunur && !b.gizle && !b.mesgul && !b.zipla && (ilkModel ? ilkModel !== b || ilkT > 3 : false) && Math.hypot(b.x, b.z) > tamYakin;
      if (b.sade) { if (b.model) b.model.visible = false; sadeGorunum(b, gorus, dt); continue; }
      if (!b.model && gorunur) { modelAl(b); ilkModel ??= b; }
      if (!b.model) continue;
      b.model.visible = !b.gizle && (gorunur || b.mesgul === 'elde');
      if (b.model.visible) {
        b.model.position.set(b.x, b.y + yuzeyPayi(b), b.z);
        b.model.rotation.y = b.aci;
        if (b.mesgul || (kareNo + b.no) % (grafik.kat >= 8 ? 1 : grafik.kat >= 4 ? 2 : 3) === 0) b.model.userData.yuz(b.faz, b.mesgul === 'elde' ? b.cirpinma ?? 0 : sinirla(0.35 + b.hiz / b.olcek * 0.3, 0.35, 1.2) + (b.savrul ?? 0) * 0.7);
        suGorunumu(b, gorus, dt);
      }
    }

    // yüzeyde gezen sıçrayan türler arada bir sudan çıkar; derindeki balık sıçramaz
    if ((zipSayac -= dt) < 0) {
      zipSayac = rastgele(10, 35);
      const b = liste.find((f) => !f.mesgul && !f.zipla && f.huy === 'sicrayan' && f.y > -1.3 && Math.hypot(f.x, f.z) > 6);
      if (b) { b.zipla = 0.001; b.zipY = b.y; b.zipH = 0.22 + b.olcek * 0.6; b.zipC = 0; modelAl(b); liste.push(...liste.splice(liste.indexOf(b), 1)); }
    }
    for (const b of liste) {
      if (!b.zipla || b.mesgul) continue;
      b.zipla += dt;
      // hız alıp yükselir, sudan çıkınca yalnız yerçekimi işler: atılan taş gibi yay çizer, burnu gidişini izler, başıyla dalar
      const v0 = Math.sqrt(19.6 * b.zipH), cikis = -2 * b.zipY / v0, h = b.zipla - cikis, yan = v0 * 0.55;
      let dikey;
      if (h < 0) { const q = b.zipla / cikis; b.y = b.zipY * (1 - q * q); dikey = v0 * q; b.hiz = Math.max(b.hiz, yan * q); }
      else { if (!b.zipC) { b.zipC = 1; dunya.sicrat(b.x, b.z, 0.1 + b.olcek * 0.35); } b.y = v0 * h - 4.9 * h * h; dikey = v0 - 9.8 * h; b.hiz = yan; }
      b.model.visible = true;
      b.model.position.set(b.x, b.y + yuzeyPayi(b), b.z); b.model.rotation.order = 'YZX';
      b.model.rotation.set(0, b.aci, Math.atan2(dikey, yan)); b.model.userData.yuz(b.faz += dt * 26, 0.8);
      suGorunumu(b, gorus, dt);
      if (h > 0 && b.y < -0.12) { b.zipla = 0; b.vy = dikey * 0.3; b.yunus = -0.5; dunya.sicrat(b.x, b.z, 0.12 + b.olcek * 0.4); }
    }

    // kaynama: yakında gerçekten yırtıcı sürüsü varsa yüzeye çıkar, martılar dalar
    if (!kaynama && (kaynamaSayac -= dt) < 0 && !ortak.izliyor()) {
      const o = obekler.find((n) => YIRTICI[n.id] && n.canli.length > 2 && !n.kork && Math.hypot(n.X - tekne.x, n.Z - tekne.z) > 9 && Math.hypot(n.X - tekne.x, n.Z - tekne.z) < 42);
      kaynamaSayac = o ? 0 : 15;
      if (o && !o.yuksel) o.yuksel = 75;
      if (o && o.canli.filter((f) => f.y > -2.5).length >= o.canli.length / 2) { const [x, z] = yerele(tekne, o.X, o.Z); kaynama = { x, z, o, t: rastgele(20, 32), s: 0 }; o.yuksel = 34; }
    }
    if (kaynama) {
      [kaynama.x, kaynama.z] = yerele(tekne, kaynama.o.X, kaynama.o.Z);
      if ((kaynama.s -= dt) < 0) {
        kaynama.s = rastgele(0.08, 0.35);
        const x = kaynama.x + rastgele(-2.5, 2.5), z = kaynama.z + rastgele(-2.5, 2.5);
        if (Math.random() < 0.4) dunya.sicrat(x, z, rastgele(0.1, 0.35)); else dunya.halkaEkle(x, z, 0.5, 0.9);
      }
      if (((kaynama.t -= dt) < 0 && !ortak.izliyor()) || !kaynama.o.canli.length) { kaynama = null; kaynamaSayac = rastgele(150, 320); }
    }
    // yüzeyde beslenen balık varsa su kıpırdar
    const ustYem = yemler.find((y) => !y.torba && y.derin < 1.2);
    if (ustYem && Math.random() < dt * 0.8 && liste.some((f) => f.y > -1.8 && Math.hypot(f.x - ustYem.x, f.z - ustYem.z) < 5)) dunya.halkaEkle(ustYem.x + rastgele(-1.4, 1.4), ustYem.z + rastgele(-1.4, 1.4), rastgele(0.15, 0.4), 1);
    const tazeYem = yemler.find((y) => !y.torba && y.t > 1 && y.t < 12 && y.derin < 1.6);
    // martılar gerçek bir yüzey sürüsünün üstünde toplanır
    if ((surBak -= dt) < 0) { surBak = 5; const uz = (n) => Math.hypot(n.X - tekne.x, n.Z - tekne.z), uy = (n) => n.canli.length > 3 && !n.kork && uz(n) > 12 && uz(n) < 110 && n.canli.reduce((a, f) => a + f.y, 0) / n.canli.length > -7; if (!surOb || !obekler.includes(surOb) || !uy(surOb)) surOb = obekler.filter(uy).sort((a, b) => uz(a) - uz(b))[0] ?? null; }
    if (surOb) [surYer.x, surYer.z] = yerele(tekne, surOb.X, surOb.Z);
    dunya.martiHedefi(kaynama ?? tazeYem ?? (surOb ? surYer : null));
  }

  // arkadaşın yemine giden ya da oltasındaki balık: onun yeminin yanında durur
  function arkadasta(b, dt) {
    const d = ortak.durum(b.kimde), y = d?.ye; b.gizle = !!d && d.h >= 2; // oltadakini arkadaşın gövdesiyle birlikte oda çizer
    if (!y) return;
    const [x, yy, z] = y;
    if (d.h >= 2) { const k = Math.min(1, dt * 5); b.x += (x - b.x) * k; b.y += (Math.min(yy, 0.5) - b.y) * k; b.z += (z - b.z) * k; return; }
    const m = Math.hypot(b.x - x, b.z - z); derinGit(b, sinirla(yy, 0.1 - dipte(b.x, b.z), -0.3), dt, 0.4);
    if (m > 0.5) yuzdur(b, x, z, m > 3 ? Math.max(0.55, 2.4 * b.olcek) : Math.max(0.2, 1.2 * b.olcek), dt); else b.hiz *= Math.max(0, 1 - dt * 3);
  }
  const obekBul = (no) => obekler.find((o) => o.no === no), balikBul = (no, i) => obekBul(no)?.canli.find((f) => f.no === i);
  const kim = (b) => [b.obek.no, b.no];
  const ortak = ortakKur({
    tekne, mera: () => meraId, vakit: () => vakit, obekler: () => obekler, yerler: () => yerler, bul: obekBul, ekle: obekEkle,
    aclikYaz: (o) => { if (!o.canli.length) return 0; const l = Array(o.n0).fill('-'); for (const f of o.canli) l[f.no] = Math.round(f.tok * 35).toString(36); return l.join(''); },
    aclikOku(o, ac) { if (typeof ac === 'string') for (const f of o.canli) { const v = parseInt(ac[f.no], 36); if (v >= 0) f.tok = v / 35; } },
    yedi(no, i, q) { const f = balikBul(no, i); if (f) f.tok = Math.min(1, f.tok + q); },
    saatAl(v) { if (Math.abs(v - vakit) > 0.4) vakit = v; },
    kaldir(o) { if (!o.canli.some((f) => f.mesgul)) babaAl(o); },
    // uzaktan gelen yer: yakınsa süzülür, çok ayrıysa sürü balıklarıyla birlikte oraya alınır
    cek(o, X, Z) {
      const dX = X - o.X, dZ = Z - o.Z; if (Math.hypot(dX, dZ) < 2.5) { o.fX = dX; o.fZ = dZ; return; }
      const [a, b] = yerele(tekne, o.X, o.Z), [c, d] = yerele(tekne, X, Z);
      for (const f of o.canli) if (!f.mesgul) { f.x += c - a; f.z += d - b; }
      o.X = X; o.Z = Z; o.fX = o.fZ = 0;
    },
    eksilt(o, yok) { for (let i = 0; i < o.n0; i++) if (yok >> i & 1 && !(o.yok >> i & 1)) { const f = o.canli.find((n) => n.no === i); if (f) { if (f.mesgul !== true && f.mesgul !== 'elde') yenile(f); } else { o.yok |= 1 << i; o.sayi--; } } },
    tut(no, i, k) {
      const o = obekBul(no); if (o && !o.canli.length && o.sayi > 0) uyandir(o);
      const f = balikBul(no, i); if (!f) return false;
      if (f.mesgul && !f.kimde && !cakisma?.(f, k)) return false;
      f.mesgul = 'arkadas'; f.kimde = k; f.zipla = 0;
    },
    birak(no, i, k) { const f = balikBul(no, i); if (!f?.kimde) return; f.kimde = null; f.gizle = false; f.mesgul = false; f.y = Math.min(f.y, -0.3); if (Array.isArray(k)) kacir(f, ...yerele(tekne, +k[0] || 0, +k[1] || 0)); },
    al(no, i) { const f = balikBul(no, i), o = obekBul(no); if (f) { if (f.mesgul !== true && f.mesgul !== 'elde') yenile(f); } else if (o && !(o.yok >> i & 1)) { o.yok |= 1 << i; o.sayi--; } },
    korkut(no, i, s) { const f = balikBul(no, i); if (f) korkut(f, s * kolay); },
    kokuya(no, X, Z) { const o = obekBul(no); if (o) { o.koku = [X, Z]; o.kokuT = 150; } },
    siz(X, Z, d, tr, q) { if (BATIS[tr]) kokuSal({ derin: d, tur: tr }, q, derinlikAl(mera, X, Z), [X, Z]); },
    baba: babaEkle,
    yerAl(l) {
      if (!Array.isArray(l)) return; const n = (v, a, b) => sinirla(Number.isFinite(v) ? v : 0, a, b);
      yerler = l.slice(0, 40).map((p) => { const t = [n(p?.[1], -900, 900), n(p?.[2], -900, 900), { no: p?.[0], koku: n(p?.[3], 0, 20), dip: n(p?.[4], 0, 20), ust: n(p?.[5], 0, 20), puan: n(p?.[6], 0, 4), taban: n(p?.[7], 0, 4), yas: n(p?.[8], 0, 1e5), sans: n(p?.[9], 0, 1), X0: n(p?.[10], -900, 900), Z0: n(p?.[11], -900, 900), tur: Object.fromEntries(Object.keys(BATIS).map((k) => [k, n(p?.[12]?.[k], 0, 20)]).filter(([, v]) => v > 0)) }];
        const e = yerler.find((q) => q.no === t[2].no), k = yerNo; if (e) return Object.assign(e, { X: t[0], Z: t[1] }, t[2]); const y = yerAc(...t); yerNo = Math.max(k, y.no); return y; });
    },
    kaynayan: () => kaynama?.o.no ?? 0,
    kaynat(no) { const o = no && obekBul(no); if (!o) { if (kaynama && !kaynama.yerel) { kaynama = null; } return; } if (kaynama?.o !== o) { const [x, z] = yerele(tekne, o.X, o.Z); kaynama = { x, z, o, t: 30, s: 0 }; } },
    serbest() { for (const f of liste) if (f.kimde) { f.kimde = null; f.gizle = false; f.mesgul = false; f.y = Math.min(f.y, -0.3); } },
  });

  return {
    tekne, ortak, karaVer, istekVer: (f) => { istekli = f; },
    // yeme yanaşan, bırakan, tutulan balık odaya da bildirilir
    // oltadaki yemi yiyen balığın da karnı doyar
    yedi(b, gram) { const q = gram / mide(b); b.tok = Math.min(1, (b.tok ?? 0) + q); if (b.obek) ortak.gonder({ t: 'yedi', f: kim(b), q: y4(Math.min(1, q)) }); },
    tut(b) { b.mesgul = true; b.zipla = 0; if (b.obek) ortak.gonder({ t: 'tut', f: kim(b) }); },
    birak(b, x, z) { b.mesgul = false; b.zipla = 0; const k = x != null; if (k) kacir(b, x, z); if (b.obek) ortak.gonder({ t: 'bos', f: kim(b), ...(k && { k: dunyaya(tekne, x, z).map(y4) }) }); },
    set cakisma(f) { cakisma = f; },
    get liste() { return liste; },
    get yemler() { return yemler; },
    get yerler() { return yerler; },
    get obekler() { return obekler; },
    get kaynama() { return kaynama; },
    set kir(k) { kirli = k; },
    torbaKalite, yemliYerler: () => yerler.filter((p) => !p.taban && p.koku > 0.02).sort((a, b) => b.koku - a.koku).slice(0, 4).map((p) => { const [x, z] = yerele(tekne, p.X, p.Z); return { no: p.no, x, z, guc: Math.min(1, p.koku / 0.8) }; }),
    babaKoy, babaAl, meraSec, guncelle, ekranaKoy, yuzdur, derinGit, yemAt, torbaIndir, torbaAl, sizdir, yerlerAl, cagir, yemBasi, yemde, bereket, cekiyor, durum, yakinYer, kacir, modelAl,
    korkut(b, sure) { korkut(b, sure); if (b.obek) ortak.gonder({ t: 'kork', f: kim(b), s: Math.round(sure / kolay) }); },
    // kovadan alınıp gösterilen balık: denizdekilerden değildir, bir süreye yayılmaz
    goster(id, kilo, uzunluk, ad) { const b = { ...TURLER[id], ad, id, kilo, uzunluk, olcek: uzunluk / 100, x: 0, y: 1, z: 0, derinlik: 0, aci: 0, hiz: 0, faz: 0, tok: 1, mesgul: 'elde', gosteri: true, model: null, kac: 0, sakin: 0, kx: 0, ky: 0, kz: 0, bekle: 0, dur: 0 }; liste.push(b); modelAl(b); return b; },
    yenile(b) { yenile(b); if (b.obek) ortak.gonder({ t: 'al', f: kim(b) }); },
    gecenler, yogunluk: (gen) => yogunlukHesapla({ mera, kafesler, turler: turler(), pay: (k, X, Z) => payi(k, X, Z) * gorunum(k), kara, gen }),
    kaynamaya, kaydir, _: { get obekler() { return obekler; }, meraSec, yakinlari, payi, kafesM, yoreDoldur, GOR, gorunum },
  };
}
