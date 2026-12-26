// İnsanlar: Blender'da yapılan eklemli model (model/insan.glb), kişiye göre renk, beden, saç, şapka ve duruş.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { grafik } from './grafik.js';
import { sandalyeler } from './tekne.js';
const OTURUS = -0.04; // kalça, oturağın ortasının biraz gerisinde
import { kisiYap, tut } from './kisi.js';
import { boyali } from './birlestir.js';
import { takilar } from './aksesuar.js';

import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const kaynak = {};
const model = () => (grafik.d.hafifInsan ? 'kisi-hafif' : 'kisi');
const yukle = (ad = model()) => (kaynak[ad] ??= new GLTFLoader().loadAsync(`./model/${ad}.glb`).catch((h) => { console.warn('insan modeli yüklenemedi', h); delete kaynak[ad]; return null; }));
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));

// giysi ve görünüş: ten, saç, üst, alt, ayakkabı; baş: sapka | hasir | sac | uzunsac
export const TIPLER = {
  kaptan: { ten: 0xb98262, sac: 0xc9c6c0, tisort: 0x1d2f4a, sort: 0x3a3f45, ayakkabi: 0x2a211b, sapka: 0xf1efe8, bas: ['sapka', 'sac'], biyik: true, sakal: false, yasli: 0.35, yuz: 1, sisman: 0.4, boy: 1 },
  tayfa: { ten: 0xa9714f, sac: 0x17120f, tisort: 0xe9e5da, sort: 0x2e4258, ayakkabi: 0xd8d8d4, bas: ['sac'], biyik: false, sakal: true, yuz: 3, boy: 1.01 },
  dede: { ten: 0xc49272, sac: 0xe2dfd8, tisort: 0x7f9aa6, sort: 0x6d6250, ayakkabi: 0x4a3626, bas: ['hasir', 'sac'], biyik: true, sakal: false, yasli: 1, yuz: 4, sisman: 0.25, boy: 0.96 },
  abla: { ten: 0xd2a183, sac: 0x3b2417, tisort: 0xb8483e, sort: 0x26394d, ayakkabi: 0xe8e4dc, bas: ['uzunsac', 'hasir'], kadin: 1, yuz: 2, zayif: 0.3, boy: 0.94 },
  genc: { ten: 0xba8260, sac: 0x2a1a10, tisort: 0xd9a441, sort: 0x55604a, ayakkabi: 0x2b2f36, sapka: 0x274a63, bas: ['sapka', 'sac'], genc: 1, yuz: 5, zayif: 0.4, boy: 0.98 },
};
// Oyuncu kılıkları: on yerin onu da farklı giyinir. giyim: uzunkol, pantolon, cizme, yelek, tulum, gozluk, bere, boyunluk
const OYUNCU = [
  { tip: 'genc', giyim: ['gozluk', 'yelek'], yelek: 0x4f5b45, sapka: 0x2c3e50, sort: 0x55604a },
  { tip: 'abla', giyim: ['gozluk', 'pantolon', 'uzunkol'], sort: 0x2f4256 },
  { tip: 'tayfa', giyim: ['tulum', 'cizme', 'uzunkol'], tulum: 0xe07a1f, cizmeRenk: 0x23282b, bas: ['sac'] },
  { tip: 'dede', giyim: ['yelek', 'pantolon', 'uzunkol'], yelek: 0xb59b6a, sort: 0x5a5342 },
  { tip: 'kaptan', giyim: ['bere', 'pantolon', 'uzunkol', 'cizme'], bereRenk: 0x1f2a36, sort: 0x2d3338, cizmeRenk: 0x1d2a24, bas: ['sac'], sakal: true, sac: 0x5d5851 },
  { tip: 'genc', giyim: ['tulum', 'cizme', 'gozluk'], tulum: 0x2e5a4a, cizmeRenk: 0x20362e, ten: 0xc99673, sapka: 0xf1efe8, sac: 0x5a3a1e, sakal: true, en: 1.04 },
  { tip: 'abla', giyim: ['yelek', 'pantolon', 'boyunluk'], yelek: 0xd8552b, bas: ['uzunsac', 'sapka'], sapka: 0x22384a, sac: 0x17110d, sort: 0x3c4247 },
  { tip: 'tayfa', giyim: ['bere', 'gozluk', 'yelek', 'pantolon', 'uzunkol'], bereRenk: 0x7c2d26, yelek: 0x2c3a4a, sort: 0x4a4438, bas: ['sac'] },
  { tip: 'dede', giyim: ['gozluk', 'boyunluk'], bas: ['sapka', 'sac'], sapka: 0x6b7a4a, sac: 0x9a9690, sort: 0x4b5a66 },
  { tip: 'kaptan', giyim: ['yelek', 'pantolon', 'cizme'], yelek: 0xe2a51d, sapka: 0x27343f, sac: 0x201813, sort: 0x39424a, cizmeRenk: 0x2a2320, en: 1.06 },
];
export const oyuncuTipi = (yer, renk) => { const k = OYUNCU[yer % OYUNCU.length]; return { ...TIPLER[k.tip], ...k, tisort: renk }; };

// kılıktaki istekleri modeldeki parçalara çevirir; hafif modelde olmayan parça yerine en yakını giyilir
const YEDEK = { polo: 'tisort', gomlek: 'uzunkol', kapusonlu: 'kazak', cizgili: 'uzunkol', kot: 'pantolon', esofman: 'pantolon', kapri: 'sort', sandalet: null, terlik: null, bot: 'spor', bandana: 'bere', eldiven: null,
  sac_kivircik: 'sac_kisa', sac_dalgali: 'sac_uzun', sac_kut: 'sac_uzun', sac_yanlar: 'sac_kisa', sac_daginik: 'sac_kisa', orgu_sac: 'kuyruk', sac_uzun: 'sac_kisa' };
const EK = { polo: 'polo_ek', gomlek: 'gomlek_ek', kapusonlu: 'kapuson_ek', kot: 'kot_ek', esofman: 'esofman_ek' }; // modelde ana kabuk + küçük ek olarak duranlar
const SAC = { kisa: 'sac_kisa', tepe: 'sac_tepe', uzun: 'sac_uzun', kuyruk: 'kuyruk', topuz: 'topuz', kivircik: 'sac_kivircik', dalgali: 'sac_dalgali', kut: 'sac_kut', orgu: 'orgu_sac', yanlar: 'sac_yanlar', daginik: 'sac_daginik' };
export function parcala(tip, varMi) {
  const v = (ad) => tip.giyim?.includes(ad), sec = [], renk = {};
  const koy = (ad, r) => { while (ad && !varMi(ad)) ad = YEDEK[ad]; if (ad) { sec.push(ad); if (r != null) renk[ad] = r; } return ad; };
  const ust = koy(['atlet', 'cizgili', 'kazak', 'polo', 'gomlek', 'kapusonlu', 'uzunkol'].find(v) ?? 'tisort', tip.tisort);
  for (const d of ['tulum', 'yelek', 'yagmurluk', 'canyelegi']) if (v(d)) koy(d, tip[d]);
  if (!v('tulum')) koy(['kot', 'esofman', 'kapri', 'pantolon'].find(v) ?? 'sort', tip.sort);
  if (v('cizme')) koy('cizme', tip.cizmeRenk); else if (tip.ayakkabi !== tip.ten) koy(['sandalet', 'terlik', 'bot'].find(v) ?? 'spor', tip.ayakkabi);
  if (v('boyunluk')) koy('boyunluk', 0x2d6f86);
  if (v('eldiven')) koy('eldiven', tip.eldivenRenk);
  const bas = ['bere', 'kova', 'bandana'].find(v) ?? (tip.bas.includes('sapka') ? 'kep' : tip.bas.includes('hasir') ? 'hasir' : null);
  const st = tip.sacTur ?? (tip.bas.includes('uzunsac') ? 'uzun' : tip.bas.includes('sac') ? 'kisa' : 'sifir');
  if (SAC[st]) koy(SAC[st]);
  if (bas) koy(bas, { bere: tip.bereRenk, kova: tip.kovaRenk, bandana: tip.bereRenk, kep: tip.sapka }[bas] ?? 0xffffff);
  const biyik = tip.biyikTur ?? (tip.biyik ? 2 : 0), sakal = tip.sakalTur ?? (tip.sakal ? 3 : 0);
  if (biyik) koy('biyik_' + biyik); if (sakal > 1) koy('sakal_' + sakal);
  return { parcalar: sec, renk, kazinmis: st === 'kazinmis' ? 1 : 0, kirli: sakal === 1 ? 1 : 0, desenli: [ust] };
}
const adimAt = () => new Promise((r) => setTimeout(r)); // kişiler arka arkaya aynı karede kurulmaz

let sira = Promise.resolve();
export async function insanYap(tip, golge = true) {
  const gltf = await yukle();
  if (!gltf) return null;
  await (sira = sira.then(adimAt));
  const var_ = (ad) => !!gltf.scene.getObjectByName(EK[ad] ?? ad), k = parcala(tip, var_), cizgili = tip.giyim?.includes('cizgili');
  const kisi = kisiYap(gltf, {
    ...k, ten: tip.ten, sac: tip.sac, goz: tip.goz, kas: [1, 0.55, 1.5][tip.kasTur ?? 0],
    desen: cizgili ? 1 : tip.desen ?? 0, desenRenk: !cizgili && tip.desenRenk === tip.tisort ? (tip.tisort === 0xe9e6dd ? 0x1d2f4a : 0xe9e6dd) : cizgili ? (tip.tisort === 0xe9e6dd ? 0x1d2f4a : 0xe9e6dd) : tip.desenRenk,
    bicim: { kadin: tip.kadin ?? 0, sisman: tip.sisman ?? 0, zayif: tip.zayif ?? 0, kasli: tip.kasli ?? 0.35, genc: tip.genc ?? 0, yasli: tip.yasli ?? 0, ...(tip.yuz ? { ['yuz' + tip.yuz]: 1 } : {}) },
  });
  const { g, p, ag, capa } = kisi;
  ag.castShadow = ag.receiveShadow = golge;
  if (tip.kupe || tip.kolye || tip.saat || tip.bilek || tip.gozluk || tip.giyim?.includes('gozluk')) tak(kisi, tip, capa, golge);
  g.scale.setScalar(tip.boy);
  const acik = 0.15 + 0.12 * (tip.sisman ?? 0) + 0.05 * (tip.kasli ?? 0.35) + (tip.giyim?.some((x) => x === 'canyelegi' || x === 'yagmurluk') ? 0.05 : 0); // kolun gövdeden açıklığı
  let elde = '';
  const elAl = (durus, cevir) => { // parmaklar duruşa göre kapanır
    const y = durus === 'cek' || durus === 'olta' ? ['kol', 'kamis'] : durus === 'kepce' ? ['kamis', 'kamis'] : durus === 'goster' ? ['kamis', 'gevsek'] : durus === 'dumen' ? ['kamis', 'gevsek'] : durus === 'otur' ? ['gevsek', 'kamis'] : durus === 'tasi' ? ['yumruk', 'yumruk'] : ['gevsek', 'gevsek'];
    if (y.join() === elde) return; elde = y.join(); tut(kisi, gltf, 'S', y[0]); tut(kisi, gltf, 'D', y[1]);
  };
  const faz = Math.random() * 20;
  let bakis = 0, hedef = 0, sonra = 0;

  // durus: 'ayakta' | 'olta' | 'cek' (balıkla mücadele) | 'goster' (balığı kaldırır) | 'kepce' | 'otur' | 'dumen' | 'tezgah'; yuru: 0..1, adim: faz; cevir: makine kolunun açısı
  let egil = 0, cok = 0, oturma = tip.oturur ? 1 : 0, sonT = 0, sonDurus = '', gecis = 0;
  const kolSon = [0, 0, 0, 0].map(() => new THREE.Vector3());
  function poz(t, durus, yuru = 0, adim = 0, bak = null, alkis = 0, cevir = 0, ek = null) { // ek: { don: gövde dönüşü (oturarak olta), tasi: sandalye sürüklüyor, av: mücadelenin hâli (uzak.js avHali) }
    const gt = sinirla(t - sonT, 0, 0.1), hiz = 1 - Math.exp(-gt * 6), av = ek?.av, G = av?.yuk ?? 0, KOS = av?.kos ?? 0, P = av?.pompa ?? 0; sonT = t;
    if (durus !== sonDurus) { sonDurus = durus; gecis = 1; } else gecis = Math.max(0, gecis - gt * 2.8); // kollar yeni duruşa sıçramaz, akar
    const n = Math.sin((t + faz) * 1.5), agir = Math.sin((t + faz) * 0.33);
    const otur = durus === 'otur' || ek?.don !== undefined, ayri = durus === 'otur'; // ayri: elinde çay
    if (otur) yuru = 0;
    elAl(ek?.tasi ? 'tasi' : durus);
    egil += ((durus === 'cek' ? (av ? 0.05 + G * 0.13 + P * 0.1 - KOS * 0.1 : 0.17) : durus === 'kepce' ? -0.3 : durus === 'goster' ? 0.07 : 0) - egil) * hiz; cok += ((otur ? 0 : durus === 'cek' ? (av ? 0.55 + G * 0.6 + KOS * 0.25 : 1) : durus === 'kepce' ? 1.3 : 0) - cok) * hiz; oturma += ((otur ? 1 : 0) - oturma) * hiz * 1.2;
    p.kalca.position.y = -cok * 0.035 + 0.95 - yuru * 0.02 * Math.abs(Math.sin(adim)) - oturma * (0.95 - 0.53 / tip.boy);
    p.kalca.position.x = otur || yuru > 0.2 ? 0 : agir * 0.018;
    p.govde.rotation.set(egil * (otur ? 0.5 : 1) + (otur ? 0.1 + n * 0.008 : (durus === 'tezgah' ? -0.2 : durus === 'olta' ? 0.05 : -0.03 * yuru) + n * 0.008) + (av ? av.vurus * 0.2 - av.husran * 0.13 : 0), otur ? ek?.don ?? 0 : av?.yana ?? 0, otur ? 0 : -agir * 0.02 * (1 - yuru));
    for (const [k, y] of [['S', 1], ['D', -1]]) {
      const a = adim + (y > 0 ? 0 : Math.PI), s = Math.sin(a);
      p['uyluk' + k].rotation.set(otur ? 1.42 * oturma : yuru * s * 0.48 + cok * (y > 0 ? 0.42 : 0.02), 0, otur ? -y * 0.13 * oturma : 0);
      p['diz' + k].rotation.x = otur ? -1.36 * oturma : -cok * (y > 0 ? 0.52 : 0.3) - yuru * (0.12 + 0.75 * Math.max(0, Math.cos(a))) - (1 - yuru) * Math.max(0, y * agir) * 0.1;
      p['ayak' + k].rotation.x = otur ? 0 : yuru * 0.18 * s + cok * (y > 0 ? 0.1 : 0.28);
      const o = p['omuz' + k].rotation, d = p['dirsek' + k].rotation;
      if (ek?.tasi) { o.set(0.72, 0, y * 0.05); d.set(0.5 + n * 0.02, 0, y * 0.08); }
      else if (durus === 'cek' || (durus === 'olta' && cevir)) { // sağ el kamışta, sol el makinenin kolunu çevirir
        const c = Math.cos(cevir) * 0.16, w = Math.sin(cevir) * 0.16, guc = durus === 'cek' ? 1 : 0;
        if (av && guc) { // balık asılınca kollar öne açılır, kamışı kaldırınca dirsek kırılır; kalama boşalırken el koldan çekilir
          const sars = Math.sin(t * 27) * 0.022 * KOS + Math.sin(t * 11.3) * 0.012 * G, uzan = KOS * 0.3 + Math.max(0, -P) * 0.22, kir = Math.max(0, P) * 0.24 + av.vurus * 0.35;
          if (y > 0) { const cek = 1 - KOS; o.set(0.62 + w * cek + uzan * 0.8 + kir * 0.5 + sars, 0, 0.14 + KOS * 0.04); d.set(1.0 + c * cek - uzan * 1.2 + kir * 0.7, 0, 0.4 - KOS * 0.14); }
          else { o.set(0.62 + uzan * 0.8 + kir * 0.6 + sars, 0, -0.1); d.set(1.22 - uzan * 1.5 + kir * 0.6 - sars, 0, -0.22); }
        } else if (y > 0) { o.set(0.62 + w, 0, 0.14); d.set(1.0 + c, 0, 0.4); } else { o.set(0.5 + guc * 0.2 + n * 0.02, 0, -0.1); d.set(1.0 + guc * 0.25, 0, -0.22); }
      } else if (durus === 'goster') { if (y > 0) { o.set(1.35 + n * 0.03, 0, 0.12); d.set(0.62 + n * 0.03, 0, 0.1); } else { const v = (av?.sevinc ?? 0) * (0.6 + 0.4 * Math.sin(t * 9)); o.set(0.2 + v * 0.75, 0, -0.1); d.set(0.95 + v * 0.6, 0, -0.1); } }
      else if (durus === 'kepce') { if (y > 0) { o.set(1.05 + n * 0.03, 0, 0.05); d.set(0.3, 0, 0.05); } else { o.set(0.75, 0, -0.25); d.set(1.25, 0, -0.35); } }
      else if (durus === 'olta') { o.set((y > 0 ? 0.6 : 0.5) + n * 0.015, 0, y > 0 ? 0.16 : -0.1); d.set((y > 0 ? 0.95 : 1.0) + n * 0.02, 0, y > 0 ? 0.5 : -0.22); }
      else if (ayri) { o.set(0.5 + n * 0.01, 0, y * 0.06 * 0); d.set(y > 0 ? 0.75 : 1.05 + 0.5 * cay(t), 0, y * 0.25); }
      else if (durus === 'dumen') { o.set(y > 0 ? 0.85 : 0.1, 0, y > 0 ? 0.1 : 0.06); d.set(y > 0 ? 0.5 : 0.25, 0, y * 0.05); }
      else if (durus === 'tezgah') { o.set(0.55 + Math.sin(t * 1.7 + y) * 0.07, 0, y * 0.1); d.set(0.95 + Math.cos(t * 2.3 + y) * 0.08, 0, y * 0.35); }
      else { o.set(-yuru * s * 0.38, 0, -y * acik); d.set(0.14 + yuru * 0.25, 0, y * acik * 0.55); }
      if (av?.husran > 0.01) { o.x -= av.husran * 0.22; d.x -= av.husran * 0.3; }
      const no = y > 0 ? 0 : 2, g3 = 1 - gecis * gecis * (3 - 2 * gecis);
      for (const [r, v] of [[o, kolSon[no]], [d, kolSon[no + 1]]]) { if (gecis > 0) { v.x += (r.x - v.x) * Math.max(g3, hiz); v.z += (r.z - v.z) * Math.max(g3, hiz); r.x = v.x; r.z = v.z; } else v.set(r.x, 0, r.z); }
    }
    if (alkis > 0.01) { // balık güverteye gelince alkış
      const v = 0.5 + 0.5 * Math.sin((t + faz) * 15);
      for (const [k, y] of [['S', 1], ['D', -1]]) {
        const o = p['omuz' + k].rotation, d = p['dirsek' + k].rotation, l = THREE.MathUtils.lerp;
        o.x = l(o.x, 0.75, alkis); o.z = l(o.z, y * 0.12, alkis); d.x = l(d.x, 1.15, alkis); d.z = l(d.z, y * (0.62 - v * 0.24), alkis);
      }
    }
    if (bak !== null) { hedef = sinirla(bak, -1.15, 1.15); sonra = t + 1; }
    else if (t > sonra) { sonra = t + 2.5 + Math.random() * 5; hedef = (Math.random() - 0.5) * (durus === 'olta' ? 0.5 : 1); }
    bakis += (hedef - bakis) * Math.min(1, gt * (av && durus === 'cek' ? 5 : 2.2));
    p.bas.rotation.set((av?.husran ?? 0) * -0.35 + (durus === 'cek' ? (av ? -0.3 + P * 0.16 + KOS * 0.12 : -0.3) : durus === 'goster' ? 0.02 : durus === 'olta' ? -0.16 : durus === 'tezgah' ? -0.3 : 0.02 * n), bakis + (av?.husran ?? 0) * Math.sin(t * 5.5) * 0.3, 0);
  }
  const cay = (t) => sinirla(Math.sin((t + faz) * 0.22) * 6 - 5, 0, 1); // arada çayından yudum alır
  const birak = () => { g.removeFromParent(); g.traverse((n) => { if (n.isSkinnedMesh) { n.geometry.dispose(); n.skeleton.dispose(); for (const m of [n.material].flat()) if (!m.userData.ortak && m !== TAKI) m.dispose(); } }); }; // ekran kartı belleğini geri verir
  return { g, p, poz, birak };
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

// Teknenin kendi insanları: kaptan, çayı demleyen tayfa ve üç misafir. Odada misafirler çekilir (yer oyuncularındır).
export function murettebat(tekne, engeller, golge) {
  const KISI = [
    { tip: 'kaptan', x: 0.66, z: -5.32, yaw: 0.12, durus: 'dumen', r: 0.42 },
    { tip: 'tayfa', x: -0.54, z: -4.15, yaw: Math.PI / 2, durus: 'tezgah', r: 0.4 },
    { tip: 'dede', durus: 'otur', r: 0.5, koltuk: 2, misafir: true },
    { tip: 'genc', durus: 'otur', r: 0.5, koltuk: 3, misafir: true },
    { tip: 'abla', x: -1.8, z: 0.7, yaw: Math.PI / 2, durus: 'olta', r: 0.5, misafir: true },
  ];
  const hepsi = [];
  let odada = false, izlenen = null, alkisla = false;
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), m1 = new THREE.Matrix4();
  const engelle = () => { engeller.length = 0; for (const k of hepsi) if (k.g.visible) engeller.push([k.g.position.x, k.g.position.z, k.r]); };
  let kurulu = null;
  const kur = () => { const bu = kurulu = model(); return Promise.all(KISI.map((k) => insanYap(TIPLER[k.tip], golge).then((i) => {
    if (!i) return; if (bu !== kurulu) { i.birak(); return; }
    const eski = hepsi.findIndex((e) => e.tip === k.tip); // yeni model hazır olunca eskisinin yerini alır
    if (eski >= 0) { const e = hepsi.splice(eski, 1)[0]; e.birak(); e.kamis?.removeFromParent(); e.ip?.removeFromParent(); }
    if (k.koltuk) { const s = sandalyeler[k.koltuk]; k.yaw = s.y; k.x = s.x - Math.sin(s.y) * OTURUS; k.z = s.z - Math.cos(s.y) * OTURUS; }
    i.g.position.set(k.x, 0.2, k.z); i.g.rotation.y = k.yaw; i.g.visible = !(odada && k.misafir);
    tekne.add(i.g); hepsi.push({ ...i, ...k });
    if (k.durus === 'otur' && k.tip === 'dede') { // ince belli çay bardağı
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.08, 12), new THREE.MeshPhysicalMaterial({ color: 0x9a2f0c, roughness: 0.1, transparent: true, opacity: 0.85 }));
      c.position.set(0, -0.09, -0.03); i.p.elD.add(c); hepsi.at(-1).cay = c;
    }
    if (k.durus === 'olta') {
      const kamis = elKamisi(0x7a1f1f), ip = new THREE.Line(new THREE.BufferGeometry().setFromPoints([v1, v2]), new THREE.LineBasicMaterial({ color: 0xcfe8dc, transparent: true, opacity: 0.7 }));
      ip.frustumCulled = false; tekne.add(kamis, ip);
      kamis.visible = ip.visible = i.g.visible;
      Object.assign(hepsi.at(-1), { kamis, ip });
    }
    engelle();
  }))); };
  const hazir = kur();
  return {
    hazir,
    yenile() { if (model() === kurulu) return false; kur(); return true; },
    izle(k, bak, alkis) { izlenen = bak || alkis ? k : null; alkisla = alkis; },
    odada(v) { if (v === odada) return; odada = v; for (const k of hepsi) if (k.misafir) { k.g.visible = !v; if (k.kamis) k.kamis.visible = k.ip.visible = !v; } engelle(); },
    guncelle(t) {
      for (const k of hepsi) {
        if (!k.g.visible) continue;
        // mücadelede oyuncuya bakarlar; kaptan ve elinde olta olan alkışlamaz
        let bak = null;
        if (izlenen) { const a = Math.atan2(-(izlenen.x - k.g.position.x), -(izlenen.z - k.g.position.z)) - k.yaw; bak = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(bak) > 2.1) bak = null; }
        k.alkis = (k.alkis ?? 0) + ((alkisla && k.misafir && k.durus === 'otur' && !k.cay ? 1 : 0) - (k.alkis ?? 0)) * 0.08;
        k.poz(t, k.durus, 0, 0, bak, k.alkis);
        if (k.cay) { k.p.elD.updateWorldMatrix(true, false); k.cay.quaternion.setFromRotationMatrix(m1.extractRotation(k.p.elD.matrixWorld)).invert(); } // bardak hep dik
        if (!k.kamis) continue;
        k.g.updateWorldMatrix(true, true);
        tekne.worldToLocal(k.p.elD.getWorldPosition(v1));
        v2.set(v1.x - 1.55, v1.y + 0.42 + Math.sin(t * 0.8) * 0.03, v1.z);
        k.kamis.userData.kur(v1, v2);
        const a = k.ip.geometry.attributes.position;
        a.setXYZ(0, v2.x, v2.y, v2.z); a.setXYZ(1, v2.x - 0.35, 0, v2.z + 0.15); a.needsUpdate = true;
      }
    },
  };
}
