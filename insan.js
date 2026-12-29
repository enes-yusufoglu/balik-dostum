// İnsanlar: Blender'da yapılan eklemli model (model/insan.glb), kişiye göre renk, beden, saç, şapka ve duruş.
import { isaretEl, isaretPay, isaretTut } from './elisaret.js';
import * as THREE from 'three';
import { EKLI } from './kapali.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { grafik } from './grafik.js';
import { sandalyeler } from './tekne.js';
const OTURUS = -0.04; // kalça, oturağın ortasının biraz gerisinde
import { kisiYap, tut, tutus } from './kisi.js';
import { boyali } from './birlestir.js';
import { AVUC, kolUzat, bacakKoy, govdeAl, govdeden, adimEgrisi, cevrimBoyu } from './el.js';
import { kaptanKur } from './kaptan.js';
import { takilar } from './aksesuar.js';

import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const kaynak = {};
const model = () => (grafik.d.hafifInsan ? 'kisi-hafif' : 'kisi');
const yukle = (ad = model()) => (kaynak[ad] ??= new GLTFLoader().loadAsync(`./model/${ad}.glb`).catch((h) => { console.warn('insan modeli yüklenemedi', h); delete kaynak[ad]; return null; }));
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));

// giysi ve görünüş: ten, saç, üst, alt, ayakkabı; baş: sapka | hasir | sac | uzunsac
export const TIPLER = {
  kaptan: { ten: 0xb98262, sac: 0xb3aa9d, kirli: 0.3, tisort: 0x1d2f4a, sort: 0x3a3f45, ayakkabi: 0x2a211b, sapka: 0xf1efe8, bas: ['sapka', 'sac'], biyik: true, biyikTur: 3, sakal: false, yasli: 0.35, yuz: 1, sisman: 0.4, boy: 1 },
  tayfa: { ten: 0xa9714f, sac: 0x17120f, tisort: 0xe9e5da, sort: 0x2e4258, ayakkabi: 0xd8d8d4, bas: ['sac'], biyik: false, sakal: true, yuz: 3, boy: 1.01 },
  mico: { ten: 0xb47e58, sac: 0x1d1510, tisort: 0x35607a, sort: 0x2f3a45, ayakkabi: 0x23282b, bereRenk: 0xb5502e, yelek: 0x3c4a3a, cizmeRenk: 0x20302c, giyim: ['bere', 'yelek', 'uzunkol', 'pantolon', 'cizme'], bas: ['sac'], biyik: true, biyikTur: 1, sakal: false, kirli: 0.55, genc: 0.6, yuz: 5, zayif: 0.25, boy: 0.99 },
  dede: { ten: 0xc49272, sac: 0xe2dfd8, tisort: 0x7f9aa6, sort: 0x6d6250, ayakkabi: 0x4a3626, bas: ['hasir', 'sac'], biyik: true, sakal: false, yasli: 1, yuz: 4, sisman: 0.25, boy: 0.96 },
  abla: { ten: 0xd2a183, sac: 0x3b2417, tisort: 0xb8483e, sort: 0x26394d, ayakkabi: 0xe8e4dc, bas: [], giyim: ['tunik', 'pantolon', 'basortu'], basortuRenk: 0xe6d9c3, kadin: 1, yuz: 2, zayif: 0.3, boy: 0.94 },
  genc: { ten: 0xba8260, sac: 0x2a1a10, tisort: 0xd9a441, sort: 0x55604a, ayakkabi: 0x2b2f36, sapka: 0x274a63, bas: ['sapka', 'sac'], genc: 1, yuz: 5, zayif: 0.4, boy: 0.98 },
};
// Oyuncu kılıkları: on yerin onu da farklı giyinir. giyim: uzunkol, pantolon, cizme, yelek, tulum, gozluk, bere, boyunluk
const OYUNCU = [
  { tip: 'genc', giyim: ['gozluk', 'yelek'], yelek: 0x4f5b45, sapka: 0x2c3e50, sort: 0x55604a },
  { tip: 'abla', giyim: ['gozluk', 'pantolon', 'tunik', 'basortu'], sort: 0x2f4256 },
  { tip: 'tayfa', giyim: ['tulum', 'cizme', 'uzunkol'], tulum: 0xe07a1f, cizmeRenk: 0x23282b, bas: ['sac'] },
  { tip: 'dede', giyim: ['yelek', 'pantolon', 'uzunkol'], yelek: 0xb59b6a, sort: 0x5a5342 },
  { tip: 'kaptan', giyim: ['bere', 'pantolon', 'uzunkol', 'cizme'], bereRenk: 0x1f2a36, sort: 0x2d3338, cizmeRenk: 0x1d2a24, bas: ['sac'], sakal: true, sac: 0x5d5851 },
  { tip: 'genc', giyim: ['tulum', 'cizme', 'gozluk'], tulum: 0x2e5a4a, cizmeRenk: 0x20362e, ten: 0xc99673, sapka: 0xf1efe8, sac: 0x5a3a1e, sakal: true, en: 1.04 },
  { tip: 'abla', giyim: ['yelek', 'pantolon', 'uzunkol', 'boyunluk'], yelek: 0xd8552b, bas: ['uzunsac', 'sapka'], sapka: 0x22384a, sac: 0x17110d, sort: 0x3c4247 },
  { tip: 'tayfa', giyim: ['bere', 'gozluk', 'yelek', 'pantolon', 'uzunkol'], bereRenk: 0x7c2d26, yelek: 0x2c3a4a, sort: 0x4a4438, bas: ['sac'] },
  { tip: 'dede', giyim: ['gozluk', 'boyunluk'], bas: ['sapka', 'sac'], sapka: 0x6b7a4a, sac: 0x9a9690, sort: 0x4b5a66 },
  { tip: 'kaptan', giyim: ['yelek', 'pantolon', 'cizme'], yelek: 0xe2a51d, sapka: 0x27343f, sac: 0x201813, sort: 0x39424a, cizmeRenk: 0x2a2320, en: 1.06 },
];
// yağmurda üstüne yağmurluk geçirir; tulum ve can yeleği zaten su geçirmez
const YAGMURLUK = [0xe0b22c, 0x2f5d8a, 0x3f7a4c, 0xc4482f];
export const havaTipi = (tip, yagmurda, no = 0) => (!yagmurda || tip.giyim?.some((x) => x === 'yagmurluk' || x === 'tulum' || x === 'canyelegi') ? tip
  : { ...tip, yagmurluk: YAGMURLUK[no % YAGMURLUK.length], giyim: [...(tip.giyim ?? []).filter((x) => x !== 'yelek' && x !== 'mont' && x !== 'pardosu'), 'yagmurluk'] });
export const oyuncuTipi = (yer, renk) => { const k = OYUNCU[yer % OYUNCU.length]; return { ...TIPLER[k.tip], ...k, tisort: renk }; };

// kılıktaki istekleri modeldeki parçalara çevirir; hafif modelde olmayan parça yerine en yakını giyilir
const YEDEK = { polo: 'tisort', gomlek: 'uzunkol', kapusonlu: 'kazak', cizgili: 'uzunkol', kot: 'pantolon', esofman: 'pantolon', kapri: 'pantolon', dizalti: 'kapri', etek: 'pantolon', tunik: 'uzunkol', mont: 'yagmurluk', pardosu: 'yagmurluk', basortu: 'bandana', sandalet: null, terlik: null, bot: 'spor', bandana: 'bere', eldiven: null,
  sac_kivircik: 'sac_kisa', sac_dalgali: 'sac_uzun', sac_kut: 'sac_uzun', sac_yanlar: 'sac_kisa', sac_daginik: 'sac_kisa', orgu_sac: 'kuyruk', sac_uzun: 'sac_kisa' };
const EK = { polo: 'polo_ek', gomlek: 'gomlek_ek', kapusonlu: 'kapuson_ek', kot: 'kot_ek', esofman: 'esofman_ek' }; // modelde ana kabuk + küçük ek olarak duranlar
const SAC = { kisa: 'sac_kisa', tepe: 'sac_tepe', uzun: 'sac_uzun', kuyruk: 'kuyruk', topuz: 'topuz', kivircik: 'sac_kivircik', dalgali: 'sac_dalgali', kut: 'sac_kut', orgu: 'orgu_sac', yanlar: 'sac_yanlar', daginik: 'sac_daginik' };
export function parcala(tip, varMi) {
  const v = (ad) => tip.giyim?.includes(ad), sec = [], renk = {};
  const koy = (ad, r) => { while (ad && !varMi(ad)) ad = YEDEK[ad]; if (ad) { sec.push(ad); if (r != null) renk[ad] = r; } return ad; };
  const ust = koy(['tunik', 'atlet', 'cizgili', 'kazak', 'polo', 'gomlek', 'kapusonlu', 'uzunkol'].find(v) ?? 'tisort', tip.tisort);
  for (const d of ['tulum', 'yelek', 'yagmurluk', 'canyelegi', 'mont', 'pardosu']) if (v(d)) koy(d, tip[d]);
  if (!v('tulum')) koy(['etek', 'kot', 'esofman', 'kapri', 'pantolon'].find(v) ?? 'dizalti', tip.sort);
  if (v('cizme')) koy('cizme', tip.cizmeRenk); else if (tip.ayakkabi !== tip.ten) koy(['sandalet', 'terlik', 'bot'].find(v) ?? 'spor', tip.ayakkabi);
  if (v('boyunluk')) koy('boyunluk', 0x2d6f86);
  if (v('eldiven')) koy('eldiven', tip.eldivenRenk);
  const bas = ['bere', 'kova', 'bandana'].find(v) ?? (tip.bas.includes('sapka') ? 'kep' : tip.bas.includes('hasir') ? 'hasir' : null);
  const st = tip.sacTur ?? (tip.bas.includes('uzunsac') ? 'uzun' : tip.bas.includes('sac') ? 'kisa' : 'sifir');
  if (v('basortu')) koy('basortu', tip.basortuRenk); else if (SAC[st]) koy(SAC[st]);
  if (bas && !v('basortu')) koy(bas, { bere: tip.bereRenk, kova: tip.kovaRenk, bandana: tip.bereRenk, kep: tip.sapka }[bas] ?? 0xffffff);
  const biyik = tip.biyikTur ?? (tip.biyik ? 2 : 0), sakal = tip.sakalTur ?? (tip.sakal ? 3 : 0);
  if (biyik) koy('biyik_' + biyik); if (sakal > 1) koy('sakal_' + sakal);
  return { parcalar: sec, renk, kazinmis: st === 'kazinmis' ? 1 : 0, kirli: tip.kirli ?? (sakal === 1 ? 1 : 0), desenli: [ust] };
}
const adimAt = () => new Promise((r) => setTimeout(r)); // kişiler arka arkaya aynı karede kurulmaz

// Beden hattı: bel içeri girer, bol paça bacağa yaklaşır, omuz daralır; kolun gövdeye ne kadar yakın sarkacağı bu ölçüden çıkar.
const yumusa = (a, b, x) => { const u = sinirla((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
function bedenHatti({ p, ag, serbest = [] }, tip) {
  const ge = ag.geometry, P = ge.attributes.position, S = ge.attributes.skinIndex.array, W = ge.attributes.skinWeight.array, a = P.array, ad = ag.skeleton.bones.map((b) => b.name);
  const govde = ad.map((n) => n === 'govde' || n === 'kalca'), alt = ad.map((n) => /^(uyluk|diz|ayak)/.test(n)), kal = ad.map((n) => /^uyluk/.test(n));
  const yer = (n) => new THREE.Vector3().setFromMatrixPosition(ag.skeleton.boneInverses[ad.indexOf(n)].clone().invert());
  const D = yer('dizD'), A = yer('ayakD'), sis = Math.min(1, tip.sisman ?? 0), bel = (tip.kadin ? 0.035 : 0.085) * (1 - sis), Y1 = yer('dirsekD').y, Y2 = yer('omuzD').y - 0.63;
  let g1 = 0, g2 = 0;
  for (let i = 0, q = 0, k = 0; i < P.count; i++, q += 4, k += 3) {
    const y = a[k + 1]; if (y > 1.42) continue;
    let g = 0, l = 0, u = 0; for (let j = 0; j < 4; j++) { const w = W[q + j], s = S[q + j]; if (govde[s]) g += w; else if (alt[s]) { l += w; if (kal[s]) u += w; } }
    if (g > 0.01 && y > 0.93) { const c = 1 - bel * g * yumusa(0.93, 1.1, y) * (1 - yumusa(1.12, 1.4, y)); a[k] *= c; a[k + 2] *= 1 - (1 - c) * 0.45; }
    if (l > 0.5 && y < 0.62 && y > 0.1 && !serbest.some(([b, s]) => i >= b && i < s)) { // yalnız kumaşın bolluğu alınır, çıplak bacak olduğu gibi kalır
      const t = (D.y - y) / (D.y - A.y), y2 = a[k] < 0 ? -1 : 1, mx = y2 * Math.abs(D.x + (A.x - D.x) * t), mz = D.z + (A.z - D.z) * t, dx = a[k] - mx, dz = a[k + 2] - mz, r = Math.hypot(dx, dz);
      if (r > 0.062) { const f = 1 - (0.38 * (r - 0.062) / r) * yumusa(0.1, 0.22, y) * (1 - yumusa(0.45, 0.62, y)); a[k] = mx + dx * f; a[k + 2] = mz + dz * f; }
    }
    if (g + l > 0.8) { if (Math.abs(y - Y1) < 0.05) g1 = Math.max(g1, Math.abs(a[k])); if (Math.abs(y - Y2) < 0.09) g2 = Math.max(g2, Math.abs(a[k])); }
  }
  P.needsUpdate = true;
  for (const k of ['omuzS', 'omuzD']) p[k].position.x *= tip.kadin ? 0.96 : 0.94;
  const kol = 0.046 + 0.012 * sis + 0.008 * (tip.kasli ?? 0.35), o = Math.abs(p.omuzD.position.x), d = p.dirsekD.position, e = p.elD.position;
  const x1 = Math.max(g1 + kol, o + 0.045), x2 = Math.max(g2 + 0.042, o + 0.03);
  const om = Math.asin(sinirla((x1 - o) / Math.hypot(d.x, d.y), -0.5, 0.9)) - Math.atan2(Math.abs(d.x), -d.y);
  const di = om - (Math.asin(sinirla((x2 - x1) / Math.hypot(e.x, e.y), -0.5, 0.5)) - Math.atan2(Math.abs(e.x), -e.y));
  return [om, di];
}

let sira = Promise.resolve();
export async function insanYap(tip, golge = true) {
  const gltf = await yukle();
  if (!gltf) return null;
  await (sira = sira.then(adimAt));
  const var_ = (ad) => EKLI.includes(ad) || ad === 'tunik' || ad === 'pardosu' || !!gltf.scene.getObjectByName(EK[ad] ?? ad), k = parcala(tip, var_), cizgili = tip.giyim?.includes('cizgili');
  const kisi = kisiYap(gltf, {
    ...k, ten: tip.ten, sac: tip.sac, goz: tip.goz, kas: [1, 0.55, 1.5][tip.kasTur ?? 0],
    desen: cizgili ? 1 : tip.desen ?? 0, desenRenk: !cizgili && tip.desenRenk === tip.tisort ? (tip.tisort === 0xe9e6dd ? 0x1d2f4a : 0xe9e6dd) : cizgili ? (tip.tisort === 0xe9e6dd ? 0x1d2f4a : 0xe9e6dd) : tip.desenRenk,
    bicim: { kadin: tip.kadin ?? 0, sisman: tip.sisman ?? 0, zayif: tip.zayif ?? 0, kasli: tip.kasli ?? 0.35, genc: tip.genc ?? 0, yasli: tip.yasli ?? 0, ...(tip.yuz ? { ['yuz' + tip.yuz]: 1 } : {}) },
  });
  const { g, p, ag, capa } = kisi;
  ag.castShadow = ag.receiveShadow = golge;
  if (tip.kupe || tip.kolye || tip.saat || tip.bilek || tip.gozluk || tip.giyim?.includes('gozluk')) tak(kisi, tip, capa, golge);
  g.scale.setScalar(tip.boy);
  const [acik, icine] = bedenHatti(kisi, tip); // kolun gövdeden açıklığı, dirseğin içe dönüşü
  let elde = '';
  const TUT = { olta: ['kol', 'kamis'], cek: ['kol', 'kamis'], kepce: ['kamis', 'kamis'], goster: ['yumruk', 'kamis'], dumen: ['kamis', 'kamis'], otur: ['gevsek', 'bardak'], tasi: ['kamis', 'kamis'], tezgah: ['gevsek', 'gevsek'], kova: ['gevsek', 'kamis'] }, SERBEST = ['gevsek', 'gevsek'];
  const elAl = (y) => { // parmaklar tutulan şeye göre kapanır
    if (y[0] + y[1] === elde) return; elde = y[0] + y[1];
    for (const k of [0, 1]) { const h = tutus(y[k]); EL[k].a1 = h[0]; EL[k].b1 = h[1]; EL[k].bos = y[k] === 'gevsek'; if (EL[k].a < 0) { EL[k].a = h[0]; EL[k].b = h[1]; } EL[k].oynar = true; }
  };
  const EL = [0, 1].map(() => ({ a: -1, b: 0, a1: 0, b1: 0, bos: false, oynar: false, o: [0, 0, 0, 0] }));
  const parmaklar = (t, gt) => EL.forEach((h, k) => { // tutuş akarak değişir; boş elde parmaklar arada tek tek kıpırdar
    if (h.a < 0 || (!h.oynar && !h.bos)) return;
    const q = Math.min(1, gt * 9); h.a += (h.a1 - h.a) * q; h.b += (h.b1 - h.b) * q; let var_ = Math.abs(h.a1 - h.a) + Math.abs(h.b1 - h.b) > 0.004;
    const can = h.bos ? sinirla(Math.sin((t + faz) * 0.31 + k * 2) * 3 - 1.2, 0.12, 1) : 0;
    for (let i = 0; i < 4; i++) { const w = can * 0.13 * Math.sin((t + faz) * (1.1 + i * 0.17) + i * 0.9 + k); h.o[i] += (w - h.o[i]) * q; if (Math.abs(h.o[i]) > 0.002) var_ = true; }
    tut(kisi, gltf, k ? 'D' : 'S', [h.a, h.b, h.o]); h.oynar = var_;
  });
  const faz = Math.random() * 20;
  let bakis = 0, hedef = 0, sonra = 0, kirpAn = Math.random() * 4, sek = 0, sekX = 0, sekY = 0;
  // gözler: 2-6 saniyede bir kırpar (arada çift), bakış küçük sıçramalarla gezer, baş dönerken göz önden gider
  const gozler = (t, gt, sevinc, asagi, uyku = 0) => {
    const Y = kisi.yuz; if (t < kirpAn - 8 || t > kirpAn + 20) kirpAn = t + 1; const d = t - kirpAn;
    const kapa = d < 0 || d > 0.2 ? 0 : d < 0.07 ? d / 0.07 : d < 0.1 ? 1 : (0.2 - d) / 0.1; if (d > 0.2) kirpAn = t + (Math.random() < 0.15 ? 0.12 : 2 + Math.random() * 4);
    Y.gul.value += (sevinc - Y.gul.value) * Math.min(1, gt * 5); Y.kirp.value = Math.max(kapa, Y.gul.value * 0.3, asagi * 0.35, uyku);
    if (t > sek || t < sek - 6) { sek = t + 0.6 + Math.random() * 2.2; sekX = (Math.random() - 0.5) * 0.09; sekY = (Math.random() - 0.5) * 0.04; }
    const k = Math.min(1, gt * 22), B = Y.bakU.value; B.x += (sinirla(sekX - (hedef - bakis) * 0.16, -0.12, 0.12) - B.x) * k; B.y += (sekY - asagi * 0.06 - B.y) * k;
  };
  const BY = 0.95 + p.uylukS.position.y + p.dizS.position.y + p.ayakS.position.y;

  // durus: 'ayakta' | 'olta' | 'cek' (balıkla mücadele) | 'goster' (balığı kaldırır) | 'kepce' | 'otur' | 'dumen' | 'tezgah'; yuru: 0..1, adim: faz; cevir: makine kolunun açısı
  const basH = { S: { h: 0, o: 0, x: 0, z: 0, v: 0 }, D: { h: 0, o: 0, x: 0, z: 0, v: 0 } }; let basIn = 0;
  let egil = 0, cok = 0, com = 0, oturma = tip.oturur ? 1 : 0, sonT = 0, sonDurus = '', gecis = 0;
  const KOL = ['omuzS', 'dirsekS', 'elS', 'omuzD', 'dirsekD', 'elD'], kolSon = KOL.map(() => new THREE.Quaternion()), once = KOL.map(() => new THREE.Quaternion());
  const kp = new THREE.Vector3(), kr = new THREE.Vector3(), kf = new THREE.Vector3(), kn = new THREE.Vector3(), kk = new THREE.Vector3();
  const YON = { dum: new THREE.Vector3(0, -0.35, -1), kamis: new THREE.Vector3(0, -0.8, -0.5) };
  // ek: { don: gövde dönüşü (oturarak olta), tasi: sandalye sürüklüyor, av: mücadelenin hâli (uzak.js avHali), kamis: kamışın yönü, kol: avuçtan makine koluna, kep: kepçe sapının yönü,
  //       yur: { hiz, x, z } yürüdüğü yön, el: { S, D: { p, r, f, tut } } özel iş, egil, cok }; yönler kişinin kendi uzayında
  function poz(t, durus, yuru = 0, adim = 0, bak = null, alkis = 0, cevir = 0, ek = null) {
    const gt = sinirla(t - sonT, 0, 0.1), hiz = 1 - Math.exp(-gt * 6), av = ek?.av, G = av?.yuk ?? 0, KOS = av?.kos ?? 0, P = av?.pompa ?? 0; sonT = t;
    const ad = durus + (ek?.tasi ? 't' : ek?.kova ? 'k' : '') + (ek?.is ?? '');
    if (ad !== sonDurus) { sonDurus = ad; gecis = 1; } else gecis = Math.max(0, gecis - gt * 2.8); // kollar yeni duruşa sıçramaz, akar
    const n = Math.sin((t + faz) * 1.5), agir = Math.sin((t + faz) * 0.33), agirY = Math.sin((t + faz) * 0.21 + 2);
    const otur = durus === 'otur' || ek?.don !== undefined, ayri = durus === 'otur'; // ayri: elinde çay
    if (otur) yuru = 0;
    egil += ((ek?.egil ?? (durus === 'cek' ? (av ? 0.05 + G * 0.13 + P * 0.1 - KOS * 0.1 : 0.17) : durus === 'kepce' ? -0.42 : durus === 'goster' ? 0.07 : durus === 'tezgah' ? -0.2 : ek?.tasi ? -0.22 : 0)) - egil) * hiz;
    cok += ((ek?.cok ?? (otur ? 0 : durus === 'cek' ? (av ? 0.55 + G * 0.6 + KOS * 0.25 : 1) : durus === 'kepce' ? 1.5 : ek?.tasi ? 0.5 : 0)) - cok) * hiz; oturma += ((otur ? 1 : 0) - oturma) * hiz * 1.2;

    com += ((ek?.com ?? 0) - com) * hiz; // çömelerek yürüme: kalça iner, dizler kırılır
    // bacaklar: basan ayak yerde kalır, kalça onların üstünde gezer
    const cv = adim / (Math.PI * 2), yx = ek?.yur?.x ?? 0, yz = ek?.yur?.z ?? -1, yari = (ek?.yur?.cb ?? cevrimBoyu(ek?.yur?.hiz ?? 1.2)) * 0.3 / tip.boy, dal = Math.cos(adim * 2), mrd = ek?.basamak; basIn += ((mrd ? 1 : 0) - basIn) * hiz;
    p.kalca.position.set(yuru * Math.sin(adim) * 0.02 + (otur ? 0 : agir * 0.024 * (1 - yuru)), 0.938 + 0.0085 * (1 - yuru) * Math.max(0, 1 - cok * 2) - cok * 0.062 - yuru * (0.026 + yari * 0.05 + 0.014 * dal) - oturma * (0.95 - 0.53 / tip.boy) - basIn * 0.07 - com * 0.34, com * 0.13);
    p.kalca.rotation.set(0, yuru * Math.sin(adim) * 0.09 * -yz, otur ? 0 : agir * 0.02 * (1 - yuru) + yuru * Math.cos(adim) * 0.025);
    p.govde.rotation.set(egil * (otur ? 0.5 : 1) + (otur ? 0.1 + n * 0.008 : (durus === 'olta' ? 0.03 : -0.045 * yuru) + n * 0.008) + (av ? av.vurus * 0.2 - av.husran * 0.13 : 0), (otur ? ek?.don ?? 0 : av?.yana ?? 0) - p.kalca.rotation.y * 1.9, otur ? 0 : -agir * 0.032 * (1 - yuru) - yuru * Math.cos(adim) * 0.02);
    for (const [k, y] of [['S', 1], ['D', -1]]) {
      const u = p['uyluk' + k].position.x + p['diz' + k].position.x + p['ayak' + k].position.x, c = adimEgrisi(cv + (y > 0 ? 0 : 0.5)), o = 1 - oturma, ac = cok * 0.045;
      const dz = (cok * (y > 0 ? -0.16 : 0.13) + (y > 0 ? -0.025 : 0.02)) * (1 - yuru), dur = Math.max(0, y * agirY - 0.55) * (1 - yuru) * o;
      let x = u * (0.8 + 0.2 * oturma - 0.24 * yuru) - y * ac * (1 - yuru) - y * dur * 0.02 + yuru * yari * c[0] * yx, z = o * (dz - dur * 0.05 + yuru * yari * c[0] * yz) - oturma * (0.4 + (y > 0 ? 0.03 : -0.02));
      const b = basH[k], f = 1 - Math.exp(-gt * 17); // merdiven: basan ayak basamağın ortasında durur, havadaki varacağı basamağa kalkar
      if (mrd) {
        const w = cv + (y > 0 ? 0 : 0.5), s = (w - Math.floor(w) - 0.6) / 0.4, hv = yuru > 0.4 && s > 0, il = yari * (1 + (1 - s) * 4 / 3), m = mrd(hv ? x - yuru * yari * c[0] * yx + il * yx : x, (hv ? z - yuru * yari * c[0] * yz + il * yz : z) - 0.06);
        if (!b.v) { b.h = mrd.y; b.x = b.z = 0; b.v = 1; } if (!hv || m[0] > b.h || s > 0.5) { b.h += (m[0] - b.h) * f; b.x += (m[1] - b.x) * f; b.z += (m[2] - b.z) * f; } b.o = sinirla(b.h - mrd.y, -0.36, 0.29);
      } else if (b.o || b.v) { b.v = 0; b.o = Math.abs(b.o) < 0.002 ? 0 : b.o * (1 - f); b.x *= 1 - f; b.z *= 1 - f; }
      x += b.x; z += b.z;
      bacakKoy(p, k, x - y * 0.03 * oturma, BY + yuru * c[1] + b.o, z + 0.01, yuru * c[2] * (yz < 0 ? 1 : -0.4), y * (0.17 - 0.09 * yuru), oturma * 0.8);
    }

    // kollar: tuttuğu şeye uzanır
    p.kalca.updateMatrix(); govdeAl(p);
    const oz = ek?.el, T = ek?.tasi || ek?.kova === true ? TUT.tasi : ek?.kova ? TUT.kova : TUT[durus] ?? SERBEST; elAl([oz ? oz.S?.tut ?? 'gevsek' : T[0], oz ? oz.D?.tut ?? 'gevsek' : T[1]]);
    for (const [k, y] of [['S', 1], ['D', -1]]) {
      let var_ = true, ac = 0; const s = Math.sin(adim + (y > 0 ? 0 : Math.PI)), oltali = durus === 'olta' || durus === 'cek' || durus === 'kepce' || durus === 'goster';
      if (oz) { const h = oz[k]; if (h) { kp.copy(h.p); kr.copy(h.r); kf.copy(h.f); ac = h.ac ?? 0; } else var_ = false; }
      else if (ek?.tasi) { kp.set(-y * 0.19, 0.84 + n * 0.004, -0.42); kr.set(y, 0, 0); kf.set(0, -0.35, -1); }
      else if (ek?.kova === true) { kp.set(-y * 0.3, 0.86 + n * 0.004, -0.42); kr.set(y, 0, 0); kf.set(0, -0.35, -1); }
      else if (ek?.kova) { if (y < 0) { kp.set(0.33, 0.765 + n * 0.003, -0.05); kr.set(0, 0, -1); kf.set(0, -1, 0); } else var_ = false; }
      else if (oltali && (y < 0 || durus === 'olta' || durus === 'cek')) { // sağ el kamışta, sol el makinenin kolunda
        if (durus === 'cek') {
          const sars = (Math.sin(t * 27) * 0.008 * KOS + Math.sin(t * 11.3) * 0.005 * G), uzan = KOS * 0.13 + Math.max(0, -P) * 0.09, kir = Math.max(0, P) * 0.13 + (av?.vurus ?? 0) * 0.16;
          govdeden(p, 0.12, 0.3 + kir * 0.8 - KOS * 0.05 + sars, -0.36 - uzan + kir * 0.55, kp);
        } else if (durus === 'kepce') govdeden(p, 0.24, 0.22, -0.3, kp); else if (durus === 'goster') govdeden(p, 0.25, 0.1 + n * 0.004, -0.26, kp);
        else govdeden(p, 0.13, 0.13 + n * 0.004, -0.33, kp);
        if (ek?.kamis) kr.copy(ek.kamis); else kr.set(-0.06, 0.55, -0.83);
        kr.y = Math.min(kr.y, 0.93); kf.copy(YON.kamis);
        if (y > 0) { // makine kolunun topuzu; kalama boşalırken el koldan çekilir
          if (ek?.kol) kn.copy(ek.kol); else { kr.normalize(); kk.set(0, 1, 0).addScaledVector(kr, -kr.y).normalize(); kn.crossVectors(kk, kr).multiplyScalar(0.085).addScaledVector(kr, 0.08 - Math.sin(cevir) * 0.05).addScaledVector(kk, -0.085 + Math.cos(cevir) * 0.05); }
          kp.add(kn); if (KOS > 0.02) { kp.x -= KOS * 0.05; kp.y -= KOS * 0.05; }
          kr.set(0.9, 0.12, -0.42); kf.set(0.2, -0.45, -0.88); ac = 0.25;
        }
      } else if (durus === 'kepce') { govdeden(p, -0.2, 0.2, -0.42, kp); if (ek?.kep) kr.copy(ek.kep); else kr.set(-0.1, -0.55, -0.8); kf.set(0.2, -0.75, -0.65); }
      else if (durus === 'goster') { const v = (av?.sevinc ?? 0) * (0.6 + 0.4 * Math.sin(t * 9)); govdeden(p, -0.13, 0.5 + v * 0.1 + n * 0.006, -0.44, kp); kr.set(1, 0.05, 0.1); kf.set(0, 0.25, -1); }
      else if (ayri) {
        if (y > 0) { kp.set(-0.15, 0.6 / tip.boy + 0.02, -0.27); kr.set(1, 0, -0.35); kf.set(0.12, -0.25, -1); }
        else { const yu = cay(t); kp.set(0.17, 0.72 / tip.boy + n * 0.003, -0.3); govdeden(p, p.bas.position.x + 0.015, p.bas.position.y + 0.035, p.bas.position.z - 0.15, kn); kp.lerp(kn, yu); kr.set(0, 1, yu * 0.35); kf.set(-0.75, 0, -0.65); }
      } else if (durus === 'dumen') { kp.set(-y * 0.17, 0.86, -0.42); kr.set(y * 0.5, 0.85, 0.1); kf.set(0, -0.2, -1); }
      else if (durus === 'tezgah') { kp.set(-y * 0.16 + Math.sin(t * 1.7 + y) * 0.03, 0.9, -0.4 + Math.cos(t * 2.3 + y) * 0.03); kr.set(y, 0.2, -0.5); kf.set(0, -0.3, -1); }
      else var_ = false;
      if (var_) kolUzat(p, k, kp, kr, kf, ac);
      else { // serbest kol: karşı bacakla sallanır, dirsek hafif kırık, avuç uyluğa bakar
        const yk = yuru * (0.55 + 0.45 * Math.min(1, ek?.yur?.hiz ?? 1));
        p['omuz' + k].rotation.set(0.03 - yk * s * -0.42 * yz * -1 + n * 0.008, -y * 0.12, -y * (acik + 0.015 * agir * y)); p['dirsek' + k].rotation.set(0.2 + yk * (0.2 + 0.22 * Math.max(0, -s)), -y * 0.35, y * icine); p['el' + k].rotation.set(0.06, -y * 0.12, -y * 0.1);
      }
    }
    if (av?.husran > 0.01) { p.omuzS.rotateX(-av.husran * 0.22); p.omuzD.rotateX(-av.husran * 0.22); }
    { const g3 = Math.max(1 - gecis * gecis * (3 - 2 * gecis), hiz); KOL.forEach((k, i) => { if (gecis > 0) p[k].quaternion.copy(kolSon[i].slerp(p[k].quaternion, g3)); else kolSon[i].copy(p[k].quaternion); }); }
    if (alkis > 0.01) { // balık güverteye gelince alkış
      const v = Math.abs(Math.sin((t + faz) * 7.5)); KOL.forEach((k, i) => once[i].copy(p[k].quaternion));
      for (const [k, y] of [['S', 1], ['D', -1]]) { govdeden(p, -y * (0.012 + v * 0.1), 0.3 + y * 0.012, -0.34, kp); kr.set(0, 0.75, 0.3); kf.set(0, 0.55, -0.8); kolUzat(p, k, kp, kr, kf, 0.3); }
      KOL.forEach((k, i) => p[k].quaternion.copy(once[i].slerp(p[k].quaternion, alkis))); if (alkis > 0.5) elAl(['acik', 'acik']);
    }
    if (ek?.isaret) { // el işareti: boştaki el yapar; olta tutan sol eliyle, "iri" yalnız iki el boşken iki elle
      const { ad: ia, s } = ek.isaret, u = isaretPay(s), bos = durus === 'ayakta', iki = ia === 'iri' && bos;
      KOL.forEach((k, i) => once[i].copy(p[k].quaternion));
      for (const [k, y] of [['S', 1], ['D', -1]]) if (iki || (bos ? y < 0 : y > 0)) { isaretEl(ia, y, s, kp, kr, kf); kolUzat(p, k, kp, kr, kf, 0.2); }
      KOL.forEach((k, i) => p[k].quaternion.copy(once[i].slerp(p[k].quaternion, u)));
      if (u > 0.3) elAl([iki || !bos ? isaretTut(ia) : 'gevsek', iki || bos ? isaretTut(ia) : 'kamis']);
    }
    if (bak !== null) { hedef = sinirla(bak, -1.15, 1.15); sonra = t + 1; }
    else if (t > sonra) { sonra = t + 2.5 + Math.random() * 5; hedef = (Math.random() - 0.5) * (durus === 'olta' ? 0.5 : 1); }
    bakis += (hedef - bakis) * Math.min(1, gt * (av && durus === 'cek' ? 5 : 2.2));
    p.bas.rotation.set((ek?.basX ?? 0) + (av?.husran ?? 0) * -0.35 + (durus === 'cek' ? (av ? -0.3 + P * 0.16 + KOS * 0.12 : -0.3) : durus === 'goster' ? 0.02 : durus === 'olta' ? -0.16 : durus === 'tezgah' ? -0.3 : 0.02 * n), bakis + (av?.husran ?? 0) * Math.sin(t * 5.5) * 0.3 - p.kalca.rotation.y * -0.9, 0);
    parmaklar(t, gt); gozler(t, gt, Math.max(alkis, durus === 'goster' ? 0.9 : 0, ek?.gul ?? 0), durus === 'tezgah' || durus === 'cek' ? 1 : 0, ek?.uyku ?? 0);
  }
  const agizAc = (v) => { if (!p.cene) return; agizA += (Math.min(1, v * 1.35) - agizA) * (v > agizA ? 0.6 : 0.3); p.cene.rotation.x = agizA * -0.16; if (agizA > 0.01) { soyT += agizA; p.bas.rotation.x += Math.sin(soyT * 0.42) * 0.025 * agizA; } }; // sesle birlikte ağız açılır, baş hafif oynar
  let agizA = 0, soyT = 0;
  const cay = (t) => sinirla(Math.sin((t + faz) * 0.22) * 6 - 5, 0, 1); // arada çayından yudum alır
  const birak = () => { g.removeFromParent(); g.traverse((n) => { if (n.isSkinnedMesh) { n.geometry.dispose(); n.skeleton.dispose(); for (const m of [n.material].flat()) if (!m.userData.ortak && m !== TAKI) m.dispose(); } }); }; // ekran kartı belleğini geri verir
  return { g, p, poz, birak, agizAc, yuz: kisi.yuz };
}

// takıları iskelete bağlı tek ağda toplar
function tak(kisi, tip, capa, golge) {
  const { g, p, ag } = kisi, kemik = ag.skeleton.bones, ters = ag.skeleton.boneInverses, bellek = {};
  const noktalar = (ad) => bellek[ad] ??= (() => {
    const i = kemik.indexOf(p[ad]), a = ag.geometry.attributes, c = [], v = new THREE.Vector3(), gor = new Set(ag.geometry.index.array);
    for (const n of gor) { let w = 0; for (let j = 0; j < 4; j++) if (a.skinIndex.getComponent(n, j) === i) w += a.skinWeight.getComponent(n, j); if (w > 0.4 || ad === 'govde') { v.fromBufferAttribute(a.position, n).applyMatrix4(ters[i]); if (ad !== 'govde' || (Math.abs(v.x) < 0.17 && v.y > 0.2 && v.y < 0.52)) c.push(v.x, v.y, v.z); } }
    return c;
  })();
  const yer = (ad) => capa[ad].position.toArray();
  const liste = takilar(p, { ...tip, gozluk: tip.gozluk ?? 1 }, noktalar, { goz: yer('gozD'), kulak: yer('kulakMemeD'), sap: yer('kulakUstD'), bilekY: capa.bilekS.position.y + 0.012, boyun: yer('boyun'), boyunR: [capa.boyun.userData.rx, capa.boyun.userData.rz] });
  g.updateMatrixWorld(true);
  const dunya = g.matrixWorld.clone().invert(), parca = liste.map((m) => {
    const i = kemik.indexOf(m.parent), b = boyali(m, dunya.clone().multiply(m.matrixWorld)), n = b.attributes.position.count, no = new Uint8Array(n * 4), pay = new Float32Array(n * 4);
    for (let j = 0; j < n; j++) { no[j * 4] = i; pay[j * 4] = 1; }
    b.setAttribute('skinIndex', new THREE.BufferAttribute(no, 4)); b.setAttribute('skinWeight', new THREE.BufferAttribute(pay, 4)); m.removeFromParent(); m.geometry.dispose(); return b;
  });
  if (!parca.length) return;
  const m = new THREE.SkinnedMesh(mergeGeometries(parca), TAKI); m.boundingSphere = ag.boundingSphere; m.castShadow = false; m.receiveShadow = golge; g.add(m);
  m.bind(new THREE.Skeleton(kemik, kemik.map((k) => k.matrixWorld.clone().premultiply(dunya).invert())), new THREE.Matrix4());
}
const TAKI = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.25 });

const ucGeo = new THREE.CylinderGeometry(0.0025, 0.012, 1, 8).translate(0, 0.5, 0), YUKARI = new THREE.Vector3(0, 1, 0);
export function elKamisi(renk = 0x1c2226) { // iki nokta arasında incelen kamış
  const m = new THREE.Mesh(ucGeo, new THREE.MeshStandardMaterial({ color: renk, roughness: 0.35, metalness: 0.4 }));
  m.frustumCulled = false; const y = new THREE.Vector3();
  m.userData.kur = (a, b) => { y.subVectors(b, a); const u = y.length() || 0.01; m.position.copy(a); m.scale.set(1, u, 1); m.quaternion.setFromUnitVectors(YUKARI, y.divideScalar(u)); };
  return m;
}

// Teknenin kendi insanları: kaptan (kaptan.js) ve üç misafir. Odada misafirler çekilir (yer oyuncularındır).
export function murettebat(tekne, engeller, golge) {
  const KISI = [
    { tip: 'kaptan', x: 0, z: -4.4, yaw: 0, durus: 'ayakta', r: 0.34 },
    { tip: 'dede', durus: 'otur', r: 0.5, koltuk: 2, misafir: true },
    { tip: 'genc', durus: 'otur', r: 0.5, koltuk: 3, misafir: true },
    { tip: 'abla', x: -1.8, z: 0.7, yaw: Math.PI / 2, durus: 'olta', r: 0.5, misafir: true },
  ];
  const hepsi = [], kaptan = kaptanKur(tekne, golge);
  let odada = false, izlenen = null, alkisla = false;
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), m1 = new THREE.Matrix4();
  const engelle = () => { engeller.length = 0; for (const k of hepsi) if (k.tip !== 'kaptan' && k.g.visible) engeller.push([k.g.position.x, k.g.position.z, k.r]); };
  let kurulu = null;
  let yagmurda = false, giyAn = 0;
  const kurBir = (k, bu, ys = yagmurda) => insanYap(havaTipi(TIPLER[k.tip], ys, KISI.indexOf(k) + 1), golge).then((i) => {
    if (!i) return; if (bu !== kurulu) { i.birak(); return; }
    const eski = hepsi.findIndex((e) => e.tip === k.tip); // yeni model hazır olunca eskisinin yerini alır
    if (eski >= 0) { const e = hepsi.splice(eski, 1)[0]; e.birak(); e.kamis?.removeFromParent(); e.ip?.removeFromParent(); }
    if (k.koltuk) { const s = sandalyeler[k.koltuk]; k.yaw = s.y; k.x = s.x - Math.sin(s.y) * OTURUS; k.z = s.z - Math.cos(s.y) * OTURUS; }
    i.g.position.set(k.x, 0.2, k.z); i.g.rotation.y = k.yaw; i.g.visible = !(odada && k.misafir);
    tekne.add(i.g); hepsi.push({ ...i, ...k, ys });
    if (k.durus === 'otur' && k.tip === 'dede') { // ince belli çay bardağı
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.08, 12), new THREE.MeshPhysicalMaterial({ color: 0x9a2f0c, roughness: 0.1, transparent: true, opacity: 0.85 }));
      c.position.set(-0.026, -0.088, -0.012); i.p.elD.add(c); hepsi.at(-1).cay = c;
    }
    if (k.durus === 'olta') {
      const kamis = elKamisi(0x7a1f1f), ip = new THREE.Line(new THREE.BufferGeometry().setFromPoints([v1, v2]), new THREE.LineBasicMaterial({ color: 0xcfe8dc, transparent: true, opacity: 0.7 }));
      ip.frustumCulled = false; tekne.add(kamis, ip);
      kamis.visible = ip.visible = i.g.visible;
      Object.assign(hepsi.at(-1), { kamis, ip, ek: { kamis: new THREE.Vector3(0, 0.26, -0.965) } });
    }
    engelle();
  });
  const kur = () => { const bu = kurulu = model(); return Promise.all(KISI.map((k) => kurBir(k, bu))); };
  const hazir = kur();
  return {
    hazir, kaptan,
    yenile() { if (model() === kurulu) return false; kur(); return true; },
    izle(k, bak, alkis) { izlenen = bak || alkis ? k : null; alkisla = alkis; },
    odada(v) { if (v === odada) return; odada = v; for (const k of hepsi) if (k.misafir) { k.g.visible = !v; if (k.kamis) k.kamis.visible = k.ip.visible = !v; } engelle(); },
    yagmurda(v) { yagmurda = v; },
    guncelle(t) {
      if (t - giyAn > 2) { const k = hepsi.find((e) => e.ys !== yagmurda && e.g.visible); if (k) { giyAn = t; k.ys = yagmurda; kurBir(KISI.find((e) => e.tip === k.tip), kurulu); } } // sırayla giyinirler
      for (const k of hepsi) {
        if (!k.g.visible) continue;
        // mücadelede oyuncuya bakarlar; kaptan ve elinde olta olan alkışlamaz
        let bak = null;
        if (izlenen) { const a = Math.atan2(-(izlenen.x - k.g.position.x), -(izlenen.z - k.g.position.z)) - k.yaw; bak = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(bak) > 2.1) bak = null; }
        k.alkis = (k.alkis ?? 0) + ((alkisla && (k.tip === 'kaptan' ? kaptan.is === 'izle' : k.misafir && k.durus === 'otur' && !k.cay) ? 1 : 0) - (k.alkis ?? 0)) * 0.08;
        if (k.tip === 'kaptan') { kaptan.guncelle(t, k, k.alkis); continue; }
        k.poz(t, k.durus, 0, 0, bak, k.alkis, 0, k.ek);
        if (k.cay) { k.p.elD.updateWorldMatrix(true, false); k.cay.quaternion.setFromRotationMatrix(m1.extractRotation(k.p.elD.matrixWorld)).invert(); } // bardak hep dik
        if (!k.kamis) continue;
        k.g.updateWorldMatrix(true, true);
        tekne.worldToLocal(k.p.elD.localToWorld(v1.copy(AVUC.D)));
        v2.set(v1.x - 1.55, v1.y + 0.42 + Math.sin(t * 0.8) * 0.03, v1.z);
        k.kamis.userData.kur(v1, v2);
        const a = k.ip.geometry.attributes.position;
        a.setXYZ(0, v2.x, v2.y, v2.z); a.setXYZ(1, v2.x - 0.35, 0, v2.z + 0.15); a.needsUpdate = true;
      }
    },
  };
}
