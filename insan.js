// İnsanlar: Blender'da yapılan eklemli model (model/insan.glb), kişiye göre renk, beden, saç, şapka ve duruş.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { grafik } from './grafik.js';
import { sandalyeler } from './tekne.js';
const OTURUS = -0.04; // kalça, oturağın ortasının biraz gerisinde
import { tekParca } from './birlestir.js';

const kaynak = {};
const model = () => (grafik.d.hafifInsan ? 'insan-hafif' : 'insan');
const yukle = (ad = model()) => (kaynak[ad] ??= new GLTFLoader().loadAsync(`./model/${ad}.glb`).then((g) => g.scene).catch((h) => { console.warn('insan modeli yüklenemedi', h); delete kaynak[ad]; return null; }));
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));

// giysi ve görünüş: ten, saç, üst, alt, ayakkabı; baş: sapka | hasir | sac | uzunsac
export const TIPLER = {
  kaptan: { ten: 0xb98262, sac: 0xc9c6c0, tisort: 0x1d2f4a, sort: 0x3a3f45, ayakkabi: 0x2a211b, sapka: 0xf1efe8, bas: ['sapka', 'sac'], biyik: true, sakal: false, en: 1.13, boy: 1 },
  tayfa: { ten: 0xa9714f, sac: 0x17120f, tisort: 0xe9e5da, sort: 0x2e4258, ayakkabi: 0xd8d8d4, bas: ['sac'], biyik: false, sakal: true, en: 0.98, boy: 1.01 },
  dede: { ten: 0xc49272, sac: 0xe2dfd8, tisort: 0x7f9aa6, sort: 0x6d6250, ayakkabi: 0x4a3626, bas: ['hasir', 'sac'], biyik: true, sakal: false, en: 1.08, boy: 0.96 },
  abla: { ten: 0xd2a183, sac: 0x3b2417, tisort: 0xb8483e, sort: 0x26394d, ayakkabi: 0xe8e4dc, bas: ['uzunsac', 'hasir'], en: 0.88, boy: 0.94 },
  genc: { ten: 0xba8260, sac: 0x2a1a10, tisort: 0xd9a441, sort: 0x55604a, ayakkabi: 0x2b2f36, sapka: 0x274a63, bas: ['sapka', 'sac'], en: 0.93, boy: 0.98 },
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

const giysiMalz = (renk, puruz = 0.8) => new THREE.MeshStandardMaterial({ color: renk, roughness: puruz });
// gövde ağının bir parçasını kopyalayıp dışa şişirir: yelek ve tulum göğsü bedene tam oturur
// gövdenin kesilmiş parçalarını şişirip kumaş yapar; her parça bir düzlem listesi. pay: yana şişme, on: öne arkaya şişme
function kabuk(kaynakAg, malz, pay, parcalar, on = pay) {
  const g = new THREE.Group(); malz.side = THREE.DoubleSide;
  for (const d of parcalar) { const geo = d.reduce(dilim, kaynakAg.geometry); if (geo.attributes.position.count) g.add(new THREE.Mesh((geo === kaynakAg.geometry ? geo.clone() : geo).scale(pay, 1, on), malz)); }
  return g;
}
const alti = (y) => [0, -1, 0, y], ustu = (y) => [0, 1, 0, -y], arasi = (a, b) => [[1, 0, 0, -a], [-1, 0, 0, b]], ikiYan = (a, b, ...d) => [[...arasi(a, b), ...d], [...arasi(-b, -a), ...d]];
// geometrinin a·x + b·y + c·z + d ≥ 0 tarafını tam düzlemden keser (kenarı düz kalır); şerit, sakal çizgisi ve yaka bununla çıkar
function dilim(g, [a, b, c, d]) {
  const k = g.attributes.position, n = g.attributes.normal, ix = g.index, adet = ix ? ix.count : k.count, P = [], N = [];
  for (let i = 0; i < adet; i += 3) {
    const u = [0, 1, 2].map((j) => { const v = ix ? ix.getX(i + j) : i + j; return [k.getX(v), k.getY(v), k.getZ(v), n.getX(v), n.getY(v), n.getZ(v)]; });
    const m = u.map((v) => a * v[0] + b * v[1] + c * v[2] + d), cik = [];
    if (m[0] < 0 && m[1] < 0 && m[2] < 0) continue;
    for (let j = 0; j < 3; j++) { const l = (j + 1) % 3; if (m[j] >= 0) cik.push(u[j]); if (m[j] >= 0 !== m[l] >= 0) { const t = m[j] / (m[j] - m[l]); cik.push(u[j].map((x, q) => x + (u[l][q] - x) * t)); } }
    for (let j = 1; j + 1 < cik.length; j++) for (const v of [cik[0], cik[j], cik[j + 1]]) { P.push(v[0], v[1], v[2]); N.push(v[3], v[4], v[5]); }
  }
  const y = new THREE.BufferGeometry(); y.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); y.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); return y;
}
// ağın kesilmiş parçasını yüzeyine paralel dışa alır
function zar(ag, malz, pay, duzlemler) {
  const g = duzlemler.reduce(dilim, ag.geometry), k = g.attributes.position, n = g.attributes.normal;
  if (g === ag.geometry || !k.count) return null;
  for (let i = 0; i < k.count; i++) k.setXYZ(i, k.getX(i) + n.getX(i) * pay, k.getY(i) + n.getY(i) * pay, k.getZ(i) + n.getZ(i) * pay);
  malz.side = THREE.DoubleSide; const m = new THREE.Mesh(g, malz); ag.add(m); return m;
}
const karis = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
function yuzYap(p, tip) { // saç, bıyık ve sakal çeşitleri
  const agi = (n) => (n?.isMesh ? n : n?.children.find((c) => c.isMesh)), bas = agi(p.bas), sac = agi(p.sac);
  const ek = (geo, x, y, z, rx = 0) => { const m = new THREE.Mesh(geo, giysiMalz(tip.sac, 0.85)); m.position.set(x, y, z); m.rotation.x = rx; p.bas.add(m); };
  if (tip.sacTur === 'kazinmis') zar(bas, giysiMalz(karis(tip.ten, tip.sac, 0.5), 0.9), 0.0016, [[0, 1, 0.75, -0.232], [0, 1, 0, -0.16]]);
  if (tip.sacTur === 'tepe' && sac) sac.geometry = dilim(sac.geometry, [0, -1, 0, 0.052]);
  if (tip.sacTur === 'kuyruk') { ek(new THREE.SphereGeometry(0.026, 10, 8), 0, 0.235, 0.118); ek(new THREE.CapsuleGeometry(0.02, 0.15, 4, 10), 0, 0.145, 0.142, -0.12); }
  if (tip.sacTur === 'topuz') ek(new THREE.SphereGeometry(0.036, 12, 10), 0, 0.27, 0.108);
  if (tip.biyikTur === 1) p.biyik?.scale.set(0.95, 0.55, 0.8); if (tip.biyikTur === 3) p.biyik?.scale.set(1.5, 1.35, 1.15);
  if (tip.sakalTur === 1) zar(bas, giysiMalz(karis(tip.ten, tip.sac, 0.34), 0.85), 0.0012, [[0, -1, 0.42, 0.176], [0, 1, 0, -0.07], [0, 0, -1, 0.02]]);
  const sk = agi(p.sakal);
  if (tip.sakalTur === 2 && sk) sk.geometry = dilim(dilim(sk.geometry, [1, 0, 0, 0.022]), [-1, 0, 0, 0.022]);
  if (tip.sakalTur === 4) p.sakal?.scale.set(1.1, 1.4, 1.12);
}
function giydir(p, tip) {
  const var_ = (ad) => tip.giyim?.includes(ad), agi = (n) => (n?.isMesh ? n : n?.children.find((c) => c.isMesh));
  const kutu = (ana, malz, w, h, l, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), malz); m.position.set(x, y, z); ana.add(m); return m; };
  const kapla = (ad, malz, pay) => { const n = agi(p[ad]); if (!n) return; n.geometry = n.geometry.clone().scale(pay, 1, pay); n.material = malz; };
  const paca = var_('tulum') ? tip.tulum : tip.sort;
  if (var_('uzunkol')) { const m = giysiMalz(tip.tisort); for (const k of 'SD') { kapla('pazu' + k, m, 1.12); kapla('dirsek' + k, m, 1.13); } }
  if (var_('pantolon') || var_('tulum')) {
    const m = giysiMalz(paca);
    for (const k of 'SD') { kapla('ustdiz' + k, m, 1.1); kapla('diz' + k, var_('cizme') ? giysiMalz(tip.cizmeRenk, 0.35) : m, var_('cizme') ? 1.22 : 1.24); if (var_('tulum')) { const u = agi(p['uyluk' + k]); if (u) u.material = m; } }
    if (var_('tulum')) { const u = agi(p.kalca); if (u) u.material = m; }
  }
  if (var_('cizme')) for (const k of 'SD') { const a = agi(p['ayak' + k]); if (a) a.material = giysiMalz(tip.cizmeRenk, 0.35); }
  const govde = agi(p.govde);
  const simit = (ana, malz, r, kal, y, en = 1, z = 0, eg = 0) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, kal, 7, 20), malz); m.rotation.x = Math.PI / 2 + eg; m.scale.set(1, en, 1); m.position.set(0, y, z); ana.add(m); return m; };
  if (govde && var_('atlet')) { // kolsuz: omuzlar ve yaka açık
    const ten = giysiMalz(tip.ten, 0.58);
    for (const k of 'SD') { const o = agi(p['omuz' + k]); if (o) o.material = ten; }
    for (const y of [-1, 1]) zar(govde, ten, 0.0018, [[y, -0.12, 0, -0.068]]);
    zar(govde, ten, 0.0018, [[0, 1, 0.9, -0.29], [1, 0, 0, 0.07], [-1, 0, 0, 0.07], [0, 0, -1, 0.01]]);
  }
  if (govde && var_('cizgili')) { // denizci çizgileri
    const m = giysiMalz(tip.tisort === 0xe9e6dd ? 0x1d2f4a : 0xe9e6dd);
    const serit = (ag, y0, y1) => { if (ag) for (let y = y0; y < y1; y += 0.052) zar(ag, m, 0.0016, [[0, 1, 0, -y], [0, -1, 0, y + 0.022]]); };
    serit(govde, 0.02, 0.38); for (const k of 'SD') { serit(agi(p['omuz' + k]), -0.23, 0.0); serit(agi(p['pazu' + k]), -0.3, -0.22); serit(agi(p['dirsek' + k]), -0.2, -0.02); }
  }
  if (govde && var_('kazak')) { // kalın örgü: dik yaka, bol gövde, lastikli etek ve kol ağzı
    const m = giysiMalz(tip.tisort, 0.98), koyu = giysiMalz(karis(tip.tisort, 0x000000, 0.18), 0.98);
    p.govde.add(kabuk(govde, m, var_('tulum') ? 1.03 : 1.07, [[alti(0.45)]])); simit(p.govde, koyu, 0.066, 0.02, 0.462, 1.02, 0.006, -0.16);
    for (const k of 'SD') { kapla('omuz' + k, m, 1.12); simit(p['dirsek' + k], koyu, 0.031, 0.009, -0.225); }
  }
  if (govde && var_('yagmurluk')) { // boydan fermuarlı, kapüşonu arkada
    const m = giysiMalz(tip.yagmurluk, 0.32), koyu = giysiMalz(karis(tip.yagmurluk, 0x000000, 0.3), 0.45);
    p.govde.add(kabuk(govde, m, 1.14, [[alti(0.455)]])); kapla('kalca', m, 1.1);
    for (const k of 'SD') { kapla('omuz' + k, m, 1.22); kapla('pazu' + k, m, 1.2); kapla('dirsek' + k, m, 1.2); simit(p['dirsek' + k], koyu, 0.034, 0.008, -0.22); }
    simit(p.govde, m, 0.078, 0.026, 0.452, 1.15, 0.014, -0.28); const kap = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 10), m); kap.scale.set(1.05, 0.72, 0.6); kap.position.set(0, 0.4, 0.115); p.govde.add(kap);
    kutu(p.govde, koyu, 0.022, 0.42, 0.012, 0, 0.2, -0.158).rotation.x = -0.02;
    for (const x of [-0.095, 0.095]) kutu(p.govde, koyu, 0.09, 0.018, 0.014, x, 0.06, -0.147);
  }
  if (govde && var_('canyelegi')) { // dolgulu, tokalı, yansıtıcı bantlı
    const m = giysiMalz(tip.canyelegi, 0.75), kemer = giysiMalz(0x17191b, 0.7), bant = giysiMalz(0xdfe6e8, 0.3);
    p.govde.add(kabuk(govde, m, 1.12, [[ustu(0.03), alti(0.31), ...arasi(-0.165, 0.165)], ...ikiYan(0.052, 0.125, ustu(0.3))], 1.3));
    for (const y of [0.1, 0.23]) { simit(p.govde, kemer, 0.207, 0.008, y, 0.78); kutu(p.govde, kemer, 0.05, 0.032, 0.02, 0, y, -0.168); }
    for (const x of [-0.1, 0.1]) kutu(p.govde, bant, 0.05, 0.022, 0.008, x, 0.3, -0.172);
    kutu(p.govde, kemer, 0.01, 0.3, 0.01, 0, 0.18, -0.166);
  }
  if (var_('kova')) { // kova şapka
    const m = giysiMalz(tip.kovaRenk, 0.92); m.side = THREE.DoubleSide;
    const t = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.092], [0.05, 0.09], [0.076, 0.078], [0.09, 0.012], [0.094, 0], [0.128, -0.026]].reverse().map(([r, y]) => new THREE.Vector2(r, y)), 28), m);
    t.scale.set(1.08, 1.05, 1.27); t.position.set(0, 0.25, -0.004); t.rotation.x = -0.05; p.bas.add(t);
  }
  if (govde && var_('yelek')) { // fermuarlı, cepli balıkçı yeleği
    p.govde.add(kabuk(govde, giysiMalz(tip.yelek), 1.11, [[alti(0.36)], ...ikiYan(0.04, 0.4, ustu(0.355), alti(0.46))]));
    kutu(p.govde, giysiMalz(0x24272a), 0.012, 0.36, 0.012, 0, 0.13, -0.148).rotation.x = -0.03;
    const cep = giysiMalz(new THREE.Color(tip.yelek).multiplyScalar(0.78).getHex());
    for (const x of [-0.09, 0.09]) { kutu(p.govde, cep, 0.085, 0.09, 0.03, x, 0.04, -0.128); kutu(p.govde, cep, 0.07, 0.065, 0.026, x, 0.24, -0.136); }
  }
  if (govde && var_('tulum')) { // göğüslüklü balıkçı tulumu ve askıları
    p.govde.add(kabuk(govde, giysiMalz(tip.tulum, 0.5), 1.08, [[alti(0.12)], [ustu(0.115), alti(0.3), ...arasi(-0.12, 0.12)], ...ikiYan(0.068, 0.112, ustu(0.295))], 1.1));
    kutu(p.govde, giysiMalz(0x2a2d30), 0.03, 0.03, 0.012, -0.09, 0.27, -0.135); kutu(p.govde, giysiMalz(0x2a2d30), 0.03, 0.03, 0.012, 0.09, 0.27, -0.135);
  }
  if (var_('gozluk')) {
    const cam = giysiMalz(0x101820, 0.12), cerceve = giysiMalz(0x1a1c1e, 0.4);
    for (const y of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.021, 10, 8), cam); c.scale.set(1.05, 0.8, 0.35); c.position.set(y * 0.031, 0.19, -0.104); c.rotation.y = -y * 0.22; p.bas.add(c);
      kutu(p.bas, cerceve, 0.004, 0.008, 0.1, y * 0.073, 0.195, -0.04);
    }
    kutu(p.bas, cerceve, 0.13, 0.006, 0.012, 0, 0.205, -0.099);
  }
  if (var_('bere')) {
    const m = giysiMalz(tip.bereRenk, 0.95), t = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), m);
    t.scale.set(0.098, 0.112, 0.116); t.position.set(0, 0.222, 0.016); t.rotation.x = 0.12; p.bas.add(t);
    const k = new THREE.Mesh(new THREE.TorusGeometry(1, 0.13, 6, 18), m); k.scale.set(0.094, 0.112, 0.12); k.rotation.x = Math.PI / 2 + 0.12; k.position.set(0, 0.226, 0.016); p.bas.add(k);
  }
  if (var_('boyunluk')) { const k = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.022, 7, 16), giysiMalz(0x2d6f86)); k.rotation.x = Math.PI / 2 - 0.2; k.position.set(0, 0.475, 0.005); p.govde.add(k); }
}

export async function insanYap(tip, golge = true) {
  const ad0 = model(), kok = await yukle(ad0);
  if (!kok) return null;
  const g = kok.clone(true), malz = {}, p = {};
  g.traverse((n) => {
    if (n.name && !p[n.name]) p[n.name] = n;
    if (!n.isMesh) return;
    const ad = n.material.name;
    if (!malz[ad]) {
      const m = malz[ad] = n.material.clone();
      if (tip[ad] != null) m.color.setHex(tip[ad]);
      if (ad === 'ten') { m.roughness = 0.58; m.emissive.copy(m.color).multiplyScalar(0.06).multiply(new THREE.Color(1, 0.5, 0.35)); }
      if (ad === 'biyik') m.color.setHex(tip.sac);
      if (ad === 'bebek') { m.color.setHex(0x24140c); m.roughness = 0.08; }
      if (ad === 'goz') { m.color.setHex(0xe9e4dc); m.roughness = 0.2; }
    }
    n.material = malz[ad];
  });
  for (const ad of ['sapka', 'hasir', 'sac', 'uzunsac']) if (p[ad]) p[ad].visible = tip.bas.includes(ad);
  if (p.sac && (tip.basKapali ?? tip.bas.length > 1)) p.sac.scale.set(0.95, 0.93, 0.96); // şapkanın altından taşmasın
  if (p.biyik) p.biyik.visible = !!tip.biyik;
  if (p.sakal) p.sakal.visible = !!tip.sakal;
  for (const k of 'SD') for (const e of ['ten']) void e, p['kas' + k] && (p['kas' + k].visible = true);
  if (tip.sacTur) yuzYap(p, tip);
  g.scale.set(tip.boy, tip.boy, tip.boy);
  p.govde.scale.set(tip.en, 1, tip.en); p.bas.scale.x /= tip.en; p.bas.scale.z /= tip.en;
  if (tip.giyim) giydir(p, tip);
  if (golge) for (const ad of ['govde', 'uylukS', 'uylukD', 'bas', 'omuzS', 'omuzD']) p[ad]?.traverse((n) => { if (n.isMesh && !/goz|bebek|kapak|kas|biyik/.test(n.name + n.parent.name)) n.castShadow = true; });
  g.traverse((n) => { if (n.isMesh) n.receiveShadow = golge; });
  if (ad0 === 'insan-hafif') tekParca(g, golge);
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
      else { o.set(-yuru * s * 0.38, 0, -y * 0.07); d.set(0.12 + yuru * 0.25, 0, y * 0.05); }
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
  return { g, p, poz };
}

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
    { tip: 'dede', durus: 'otur', r: 0.5, koltuk: 7, misafir: true },
    { tip: 'genc', durus: 'otur', r: 0.5, koltuk: 8, misafir: true },
    { tip: 'abla', x: -1.8, z: 0.7, yaw: Math.PI / 2, durus: 'olta', r: 0.5, misafir: true },
  ];
  const hepsi = [];
  let odada = false, izlenen = null, alkisla = false, oyuncu = null;
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
  const engelle = () => { engeller.length = 0; for (const k of hepsi) if (k.g.visible) engeller.push([k.g.position.x, k.g.position.z, k.r]); };
  let kurulu = null;
  const kur = () => { const bu = kurulu = model(); return Promise.all(KISI.map((k) => insanYap(TIPLER[k.tip], golge).then((i) => {
    if (!i || bu !== kurulu) return;
    const eski = hepsi.findIndex((e) => e.tip === k.tip); // yeni model hazır olunca eskisinin yerini alır
    if (eski >= 0) { const e = hepsi.splice(eski, 1)[0]; e.g.removeFromParent(); e.kamis?.removeFromParent(); e.ip?.removeFromParent(); }
    if (k.koltuk) { const s = sandalyeler[k.koltuk]; k.yaw = s.y; k.x = s.x - Math.sin(s.y) * OTURUS; k.z = s.z - Math.cos(s.y) * OTURUS; }
    i.g.position.set(k.x, 0.2, k.z); i.g.rotation.y = k.yaw; i.g.visible = !(odada && k.misafir);
    tekne.add(i.g); hepsi.push({ ...i, ...k });
    if (k.durus === 'otur' && k.tip === 'dede') { // ince belli çay bardağı
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.08, 12), new THREE.MeshPhysicalMaterial({ color: 0x9a2f0c, roughness: 0.1, transparent: true, opacity: 0.85 }));
      c.position.set(0, -0.09, -0.03); i.p.elD.add(c); hepsi.at(-1).cay = true;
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
    izle(k, bak, alkis) { oyuncu = k; izlenen = bak || alkis ? k : null; alkisla = alkis; },
    odada(v) { if (v === odada) return; odada = v; for (const k of hepsi) if (k.misafir) { k.g.visible = !v; if (k.kamis) k.kamis.visible = k.ip.visible = !v; } engelle(); },
    guncelle(t) {
      for (const k of hepsi) {
        if (!k.g.visible) continue;
        // uzaktaki yüz ayrıntıları çizilmez
        const yakin = !oyuncu || Math.hypot(oyuncu.x - k.g.position.x, oyuncu.z - k.g.position.z) < 4.5;
        if (yakin !== k.yakin) { k.yakin = yakin; for (const [ad, n] of Object.entries(k.p)) if (/^(bebek|kapakU|kapakA|kas)[SD]$/.test(ad)) n.visible = yakin; }
        // mücadelede oyuncuya bakarlar; kaptan ve elinde olta olan alkışlamaz
        let bak = null;
        if (izlenen) { const a = Math.atan2(-(izlenen.x - k.g.position.x), -(izlenen.z - k.g.position.z)) - k.yaw; bak = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(bak) > 2.1) bak = null; }
        k.alkis = (k.alkis ?? 0) + ((alkisla && k.misafir && k.durus === 'otur' && !k.cay ? 1 : 0) - (k.alkis ?? 0)) * 0.08;
        k.poz(t, k.durus, 0, 0, bak, k.alkis);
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
