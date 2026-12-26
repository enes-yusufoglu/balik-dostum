// İnsanlar: Blender'da yapılan eklemli model (model/insan.glb), kişiye göre renk, beden, saç, şapka ve duruş.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { grafik } from './grafik.js';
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
const OYUNCU = ['genc', 'abla', 'tayfa', 'dede', 'kaptan'];
export const oyuncuTipi = (yer, renk) => ({ ...TIPLER[OYUNCU[yer % OYUNCU.length]], tisort: renk, sapka: yer % 2 ? 0xf1efe8 : 0x2c3e50 });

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
  if (p.sac && tip.bas.length > 1) p.sac.scale.set(0.95, 0.93, 0.96); // şapkanın altından taşmasın
  if (p.biyik) p.biyik.visible = !!tip.biyik;
  if (p.sakal) p.sakal.visible = !!tip.sakal;
  for (const k of 'SD') for (const e of ['ten']) void e, p['kas' + k] && (p['kas' + k].visible = true);
  g.scale.set(tip.boy, tip.boy, tip.boy);
  p.govde.scale.set(tip.en, 1, tip.en); p.bas.scale.x /= tip.en; p.bas.scale.z /= tip.en;
  if (golge) for (const ad of ['govde', 'uylukS', 'uylukD', 'bas', 'omuzS', 'omuzD']) p[ad]?.traverse((n) => { if (n.isMesh && !/goz|bebek|kapak|kas|biyik/.test(n.name + n.parent.name)) n.castShadow = true; });
  g.traverse((n) => { if (n.isMesh) n.receiveShadow = golge; });
  if (ad0 === 'insan-hafif') tekParca(g, golge);
  const faz = Math.random() * 20;
  let bakis = 0, hedef = 0, sonra = 0;

  // durus: 'ayakta' | 'olta' | 'otur' | 'dumen' | 'tezgah'; yuru: 0..1, adim: faz
  function poz(t, durus, yuru = 0, adim = 0, bak = null, alkis = 0) {
    const n = Math.sin((t + faz) * 1.5), agir = Math.sin((t + faz) * 0.33);
    const otur = durus === 'otur';
    p.kalca.position.y = otur ? 0.6 : 0.95 - yuru * 0.02 * Math.abs(Math.sin(adim)) ;
    p.kalca.position.x = otur || yuru > 0.2 ? 0 : agir * 0.018;
    p.govde.rotation.set(otur ? 0.1 + n * 0.008 : (durus === 'tezgah' ? -0.2 : durus === 'olta' ? 0.05 : -0.03 * yuru) + n * 0.008, 0, otur ? 0 : -agir * 0.02 * (1 - yuru));
    for (const [k, y] of [['S', 1], ['D', -1]]) {
      const a = adim + (y > 0 ? 0 : Math.PI), s = Math.sin(a);
      p['uyluk' + k].rotation.set(otur ? 1.42 : yuru * s * 0.48, 0, otur ? -y * 0.1 : 0);
      p['diz' + k].rotation.x = otur ? -1.4 : -yuru * (0.12 + 0.75 * Math.max(0, Math.cos(a))) - (1 - yuru) * Math.max(0, y * agir) * 0.1;
      p['ayak' + k].rotation.x = otur ? 0 : yuru * 0.18 * s;
      const o = p['omuz' + k].rotation, d = p['dirsek' + k].rotation;
      if (durus === 'olta') { o.set((y > 0 ? 0.95 : 0.5) + n * 0.015, 0, y * 0.3); d.set((y > 0 ? 0.55 : 1.0) + n * 0.02, 0, y * 0.42); }
      else if (otur) { o.set(0.5 + n * 0.01, 0, y * 0.06 * 0); d.set(y > 0 ? 0.75 : 1.05 + 0.5 * cay(t), 0, y * 0.25); }
      else if (durus === 'dumen') { o.set(y > 0 ? 0.85 : 0.1, 0, y > 0 ? 0.1 : 0.06); d.set(y > 0 ? 0.5 : 0.25, 0, y * 0.05); }
      else if (durus === 'tezgah') { o.set(0.55 + Math.sin(t * 1.7 + y) * 0.07, 0, y * 0.1); d.set(0.95 + Math.cos(t * 2.3 + y) * 0.08, 0, y * 0.35); }
      else { o.set(-yuru * s * 0.38, 0, -y * 0.07); d.set(0.12 + yuru * 0.25, 0, y * 0.05); }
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
    bakis += (hedef - bakis) * 0.03;
    p.bas.rotation.set(durus === 'olta' ? -0.16 : durus === 'tezgah' ? -0.3 : 0.02 * n, bakis, 0);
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
    { tip: 'kaptan', x: 0.92, z: -5.95, yaw: 0.12, durus: 'dumen', r: 0.42 },
    { tip: 'tayfa', x: -0.62, z: -4.35, yaw: Math.PI / 2, durus: 'tezgah', r: 0.4 },
    { tip: 'dede', x: 0, z: 4.85, yaw: Math.PI / 2, durus: 'otur', r: 0.5, koltuk: 1, misafir: true },
    { tip: 'genc', x: 0, z: 3.9, yaw: -Math.PI / 2, durus: 'otur', r: 0.5, koltuk: -1, misafir: true },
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
    const x = k.koltuk ? k.koltuk * 1.52 : k.x;
    i.g.position.set(x, 0.2, k.z); i.g.rotation.y = k.yaw; i.g.visible = !(odada && k.misafir);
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
