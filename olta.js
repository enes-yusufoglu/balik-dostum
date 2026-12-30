// Kamış (Ryuji Sparrow), makine (Ryuji Ares X), misina, şamandıra ve uçtaki takım.
import { hatKur, kupeste } from './hat.js';
import { BAS, KIC, genislik } from './tekne.js';
import { carpismaKur } from './kamiscarp.js';
import { ipRengi, MAKINELER } from './turler.js';
import { KAMISLAR } from './turler.js';
import { kamisBicim } from './kamisbicim.js';
import { bicim } from './makinebicim.js';
import * as THREE from 'three';
import { birlestir, tekAg } from './birlestir.js';
import { karabinaYap, takimYap } from './takimuc.js';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const DILIM = 40, KENAR = 10, NOKTA = 60, ARA = 28, ALTN = 8, HALKA = 9;

const COS = Array.from({ length: KENAR + 1 }, (_, j) => Math.cos(j / KENAR * Math.PI * 2)), SIN = Array.from({ length: KENAR + 1 }, (_, j) => Math.sin(j / KENAR * Math.PI * 2));
const mat = (color, roughness = 0.4, metalness = 0.4) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const sil = (r1, r2, boy, m, dilim = 24) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, boy, dilim), m);
const halka = (r, k, m) => new THREE.Mesh(new THREE.TorusGeometry(r, k, 8, 28), m);
function yazi(metin, renk, en = 256) {
  const t = document.createElement('canvas');
  t.width = en; t.height = 64;
  const c = t.getContext('2d');
  c.fillStyle = renk; c.font = 'italic 900 40px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(metin, en / 2, 32);
  const d = new THREE.CanvasTexture(t);
  d.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map: d, transparent: true, depthWrite: false, side: THREE.DoubleSide });
}

// spin makine (Ares X 4000): gövde, ayak, rotor, açılır kapanır tel, sarılı örgü, altın topuzlu kol
// +z kamış ucuna doğru, +y kamışa doğru
export function gercekMakine() {
  const g = new THREE.Group();
  const govde = mat(0x2a2d33, 0.28, 0.8), siyah = mat(0x0e0f11, 0.32, 0.65), altin = mat(0xd9a93a, 0.2, 1), gumus = mat(0xd6dce0, 0.18, 1);
  const ip = mat(0x3fd257, 0.55, 0.1), isim = yazi('ARES X', '#e8c068');
  const ekle = (m, x, y, z, rx = 0, ry = 0, rz = 0, ust = g) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); ust.add(m); return m; };
  const torna = (nokt, m, dilim = 32) => new THREE.Mesh(new THREE.LatheGeometry(nokt.map(([r, y]) => new THREE.Vector2(r, y)), dilim), m);
  const kutu = (x, y, z, m) => new THREE.Mesh(new THREE.BoxGeometry(x, y, z), m);
  const kapsul = (r, boy, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, boy, 6, 14), m);
  const lastik = mat(0x17181a, 0.9, 0), ahsap = mat(0x8a5a32, 0.75, 0);
  const rotor = new THREE.Group(), tel = new THREE.Group(), kafa = new THREE.Group(), kol = new THREE.Group();
  g.add(rotor, kafa, kol); tel.position.z = 0.064; rotor.add(tel); kol.position.set(-0.033, 0.004, -0.028);
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.8 }); let taze = [], sarili = null, biten = null;
  const klips = new THREE.Mesh(new THREE.TorusGeometry(0.0312, 0.0009, 5, 40, 2.6), ip); klips.position.z = 0.0405; klips.rotation.z = 2.7; klips.visible = false; // eteğe inip klipse takılan ip
  const izM = new THREE.MeshBasicMaterial({ color: 0xdfe6ea, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }), iz = new THREE.Mesh(new THREE.RingGeometry(0.0385, 0.0445, 40), izM);
  iz.position.z = 0.066; iz.visible = false;
  // topuz: elin tuttuğu parça. y yönü kolun ucuna doğru
  const topuzKoy = (tur, x, y, ust) => {
    if (tur === 't') { ekle(kapsul(0.0088, 0.026, lastik), x, y, 0, Math.PI / 2, 0, 0, ust).scale.set(0.95, 1, 1); ekle(sil(0.0062, 0.0074, 0.014, altin, 16), x + 0.011, y, 0, 0, 0, Math.PI / 2, ust); }
    else if (tur === 'kulp') { ekle(kapsul(0.009, 0.013, lastik), x + 0.002, y, 0, 0, 0, Math.PI / 2, ust).scale.set(1.15, 1, 0.55); ekle(sil(0.0052, 0.0052, 0.005, altin, 14), x + 0.016, y, 0, 0, 0, Math.PI / 2, ust); }
    else if (tur === 'ahsap') { ekle(torna([[0, -0.019], [0.0085, -0.018], [0.0125, -0.008], [0.0105, 0.006], [0.0072, 0.015], [0, 0.0155]], ahsap, 18), x, y, 0, 0, 0, -Math.PI / 2, ust); ekle(sil(0.0045, 0.0045, 0.003, gumus, 12), x - 0.0195, y, 0, 0, 0, Math.PI / 2, ust); }
    else if (tur === 'iri') { ekle(new THREE.Mesh(new THREE.SphereGeometry(0.0225, 24, 16), lastik), x - 0.003, y, 0, 0, 0, 0, ust).scale.set(0.95, 1, 1); ekle(halka(0.0214, 0.0016, altin), x + 0.006, y, 0, 0, Math.PI / 2, 0, ust); ekle(sil(0.009, 0.009, 0.0035, altin, 18), x - 0.0238, y, 0, 0, 0, Math.PI / 2, ust); }
    else { ekle(new THREE.Mesh(new THREE.SphereGeometry(0.018, 24, 16), altin), x, y, 0, 0, 0, 0, ust).scale.set(0.82, 1, 1); ekle(halka(0.0176, 0.0013, siyah), x, y, 0, 0, Math.PI / 2, 0, ust); }
  };
  // makinenin parçaları biçimine göre bir kez kurulur; başka biçimde makine takılınca yeniden
  const kur = (b) => {
    if (biten === b) return; biten = b;
    klips.removeFromParent(); iz.removeFromParent();
    for (const k of [kol, kafa, tel, rotor, g]) for (const n of [...k.children]) if (n.isMesh) { n.removeFromParent(); n.geometry.dispose(); }
    // kamışa oturan ayak ve eğik boyun
    ekle(kapsul(0.0055, 0.1, siyah), 0, 0.078, -0.006, Math.PI / 2).scale.set(1.5, 1, 0.7);
    for (const z of [-0.05, 0.04]) ekle(sil(0.015, 0.015, 0.014, altin), 0, 0.083, z, Math.PI / 2);
    ekle(kapsul(0.008, 0.052, govde), 0, 0.047, -0.014, -0.3).scale.set(0.8 * b.sirt, 1, 1.5 * b.sirt);
    // gövde: yumuşak hatlı kasa, yanlarda kapak, vida ve yazı
    const S = b.sirt, yan = 0.0262 + (S - 1) * 0.022;
    ekle(new THREE.Mesh(new THREE.SphereGeometry(0.034, 32, 20), govde), 0, 0.004, -0.028).scale.set(0.78 * (1 + (S - 1) * 0.8), S, 1.25 * S);
    ekle(sil(0.02, 0.028, 0.03, govde), 0, 0.002, -0.002, Math.PI / 2);
    ekle(new THREE.Mesh(new THREE.SphereGeometry(0.018, 20, 12), siyah), 0, -0.002, -0.064 - (S - 1) * 0.03).scale.set(1, 1.1, 0.8);
    for (const yon of [-1, 1]) {
      ekle(sil(0.021, 0.021, 0.004, siyah), yon * yan, 0.004, -0.028, 0, 0, Math.PI / 2);
      ekle(halka(0.021, 0.0022, altin), yon * (yan + 0.0023), 0.004, -0.028, 0, Math.PI / 2);
      ekle(new THREE.Mesh(new THREE.PlaneGeometry(0.041, 0.0112), isim), yon * (yan + 0.0051), 0.004, -0.028, 0, yon * Math.PI / 2);
      for (const [y, z] of [[0.024, -0.04], [-0.02, -0.042]]) ekle(sil(0.0028, 0.0028, 0.003, gumus), yon * (yan - 0.0007), y, z, 0, 0, Math.PI / 2);
    }
    for (let i = 0; i < b.kanat; i++) { const f = (i - (b.kanat - 1) / 2) * 0.32; ekle(kutu(0.03, 0.0035, 0.0022, siyah), 0, 0.004 - Math.cos(f) * 0.034 * S, -0.028 + Math.sin(f) * 0.0425 * S, f); } // kasanın altındaki kaburgalar
    // rotor: etek, iki kol, tel makarası ve açılır tel
    const K = b.etek === 'kalin' ? 1.3 : b.etek === 'delik' ? 0.84 : 1;
    ekle(torna([[0.02, 0], [0.034, 0.004], [0.035, 0.016], [0.028, 0.024], [0.012, 0.026]], govde), 0, 0, 0.008, Math.PI / 2, 0, 0, rotor);
    ekle(halka(0.035, 0.0018, altin), 0, 0, 0.017, 0, 0, 0, rotor);
    for (const yon of [-1, 1]) {
      if (b.etek === 'delik') for (const e of [-1, 1]) ekle(kapsul(0.0034, 0.038, siyah), yon * 0.0385, e * 0.0062, 0.042, Math.PI / 2, 0, 0, rotor).scale.set(0.9, 1, 1); // içi boş, iki çıtalı hafif kol
      else ekle(kapsul(0.0052, 0.038, siyah), yon * 0.0385, 0, 0.042, Math.PI / 2, 0, 0, rotor).scale.set(0.8, 1, 1.7 * K);
      ekle(sil(0.0068 * K, 0.0068 * K, 0.01, altin), yon * 0.0395, 0, 0.064, 0, 0, Math.PI / 2, rotor);
    }
    tel.add(new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.0021 * (K > 1 ? 1.35 : K), 8, 48, Math.PI), gumus));
    ekle(sil(0.0052, 0.0052, 0.012, gumus), 0.0415, 0.006, 0, 0, 0, 0, tel); // misina makarası
    // makara: dudaklı alüminyum kafa, üstünde sarılı örgü, fren düğmesi
    ekle(torna([[0.02, 0], [0.03, 0.002], [0.0305, 0.008], [0.019, 0.011], [0.019, 0.039], [0.031, 0.043], [0.0325, 0.047], [0.028, 0.049], [0.012, 0.05]], govde), 0, 0, 0.033, Math.PI / 2, 0, 0, kafa);
    ekle(torna([[0.019, 0.011], [0.0255, 0.013], [0.0265, 0.025], [0.0255, 0.037], [0.019, 0.039]], ip), 0, 0, 0.033, Math.PI / 2, 0, 0, kafa);
    for (let i = 0; i < 9; i++) ekle(halka(0.0262, 0.0005, ip), 0, 0, 0.047 + i * 0.0026, 0, 0, i % 2 ? 0.05 : -0.05, kafa); // sarım izleri
    ekle(halka(0.0318, 0.0017, altin), 0, 0, 0.079, 0, 0, 0, kafa);
    const D = b.dugme; ekle(torna([[0.012 * D, 0], [0.0135 * D, 0.004], [0.011 * D, 0.011], [0.004, 0.013], [0, 0.013]], altin, 20), 0, 0, 0.082, Math.PI / 2, 0, 0, kafa);
    if (D > 1.05) for (let i = 0; i < 8; i++) ekle(kapsul(0.0016, 0.006, siyah), Math.cos(i * 0.785) * 0.0131 * D, Math.sin(i * 0.785) * 0.0131 * D, 0.0868, Math.PI / 2, 0, 0, kafa); // iri düğmenin parmak tırtıkları
    for (let i = 0; i < b.delik; i++) { const f = i * Math.PI * 2 / b.delik, r = Math.max(0.0215, 0.0135 * D + 0.005); ekle(new THREE.Mesh(new THREE.CircleGeometry(Math.min(0.0042, 0.028 - r, 9 / b.delik * 0.0042), 12), siyah), Math.cos(f) * r, Math.sin(f) * r, 0.0831, 0, 0, 0, kafa); }
    // sarım kolu (sol yanda)
    const kollar = b.kol === 'cift' ? [0, Math.PI] : [0], k = b.boyK;
    ekle(sil(0.009, 0.011, 0.012, altin), -0.002 - (yan - 0.0262), 0, 0, 0, 0, Math.PI / 2, kol);
    for (const f of kollar) {
      const u = new THREE.Group(); u.rotation.x = f; kol.add(u); const ince = b.kol === 'cift' ? 0.8 : b.topuz === 'iri' ? 1.18 : 1;
      ekle(kapsul(0.0042 * ince, 0.03 * k, govde), -0.012, 0.014 * k, 0, 0, 0, 0.12, u).scale.set(1, 1, 1.6);
      ekle(kapsul(0.0038 * ince, 0.032 * k, govde), -0.017, 0.043 * k, 0, 0, 0, 0.2, u).scale.set(1, 1, 1.3);
      ekle(sil(0.0035, 0.0035, 0.024, gumus), -0.029, 0.06 * k, 0, 0, 0, Math.PI / 2, u);
      topuzKoy(b.topuz, -0.048, 0.06 * k, u);
    }
    ekle(kutu(0.0052, 0.0022, 0.0085, siyah), Math.cos(2.7) * 0.0312, Math.sin(2.7) * 0.0312, 0.0395, 0, 0, 2.7, kafa); // misina klipsi, oyuncuya bakan yanda
    ekle(kutu(0.0016, 0.004, 0.0095, altin), Math.cos(2.7) * 0.0338, Math.sin(2.7) * 0.0338, 0.0395, 0, 0, 2.7, kafa);
    const sk = sarili?.scale.x ?? 1; birlestir(kafa, { ayri: true });
    sarili = kafa.children.find((x) => x.material === ip); sarili?.scale.set(sk, sk, 1);
    // her kıpırdayan bölüm tek çizim: renkler köşelerde durur, makine değişince yenilenir
    taze = [];
    for (const [x, haric] of [[g, [rotor, kafa, kol]], [rotor, [tel]], [tel, []], [kafa, [sarili]], [kol, []]]) {
      const t = tekAg(x, metal, haric); for (const n of t.liste) { n.removeFromParent(); n.geometry.dispose(); }
      for (const n of [...x.children]) if (n.isGroup && !n.children.length) n.removeFromParent();
      x.add(t.m); taze.push(t.tazele);
    }
    kafa.add(klips); g.add(iz);
  };
  kur(bicim('ares'));
  const dolu = (d, hiz) => { const k = 0.8 + 0.2 * d; sarili?.scale.set(k, k, 1); izM.opacity = Math.min(0.34, Math.max(0, hiz - 9) * 0.012); iz.visible = izM.opacity > 0.01; };
  let once = null; // makine değişince biçimi, gövde rengi, süsü ve adı da değişir
  const giy = (m) => {
    if (once === m) return; once = m;
    govde.color.setHex(m.govde ?? 0x2a2d33); altin.color.setHex(m.sus ?? 0xd9a93a); govde.roughness = m.puruz ?? 0.28; altin.roughness = m.puruz ? 0.6 : 0.2;
    const y = yazi(m.yazi ?? 'ARES X', m.yaziRenk ?? '#e8c068'); isim.map.dispose(); isim.map = y.map; isim.needsUpdate = true; y.dispose(); metal.roughness = m.puruz ?? 0.28;
    kur(bicim(Object.keys(MAKINELER).find((k) => MAKINELER[k] === m) ?? Object.keys(MAKINELER).find((k) => MAKINELER[k].ad === m?.ad) ?? 'ares')); for (const f of taze) f();
  };
  return { g, kol, rotor, kafa, tel, ip, giy, dolu, klips };
}

const tekneUstu = (x, z) => z > BAS - 0.05 && z < KIC + 0.05 && Math.abs(x) < genislik(z) + 0.05;
const gozden = V();
function gorunur(kamera, n) { // suya giriş noktası gözle arasında güverte/borda varsa su altı çizgisi çizilmez
  const h = kupeste(kamera.z);
  if (kamera.y <= h) return false;
  gozden.lerpVectors(kamera, n, (kamera.y - h) / Math.max(0.01, kamera.y - n.y));
  return tekneUstu(kamera.x, kamera.z) ? !tekneUstu(gozden.x, gozden.z) : true;
}

// kamışın tutamağı ve halkaları: elindeki kamış da arkadaşınki de aynı parçalarla kurulur
export function kamisParcalari() {
  const celik = mat(0xcfd6da, 0.2, 1), siyah = mat(0x0f1011, 0.3, 0.7), altin = mat(0xd9a93a, 0.22, 1), sapMat = mat(0x151617, 0.95, 0), yukari = V(0, 1, 0), gecici = V();
  const parca = (s, m) => ({ s, m });
  const kopuk = mat(0x1c1c1e, 0.9, 0), somun = mat(0x8f979d, 0.25, 1), govde = mat(0xffffff, 0.25, 0.3), derz = mat(0x6d4a28, 0.9, 0), pirinc = mat(0xb08a3c, 0.35, 0.9), koyuDip = mat(0x0b0c0e, 0.4, 0.2);
  // sap her kamışta kendi biçimiyle kurulur: ölçüler dipten metre
  function sapKurucu(K, B, dipR) {
    const p = [], ekle = (y, m) => { m.position.y = y; p.push(m); return m; }, boru = (y0, y1, r1, r2, m, d) => ekle((y0 + y1) / 2, sil(r1, r2, y1 - y0, m, d));
    const mantar = K.sapTur === 'mantar', dip = B.alt[0][0], r0 = B.alt[0][3], gri = B.onKopuk ? kopuk : sapMat, son = B.on[0] + B.on[1];
    govde.color.setHex(B.alt.length > 1 ? K.blank : 0x0b0c0e);
    boru(dip, 0.16, dipR * 0.98, dipR * 0.98, govde, 12); // bölmeli sapta arada çubuk görünür
    for (const [y0, y1, a, b] of B.alt) {
      boru(y0, y1, a, b, sapMat);
      if (B.alt.length > 1) boru(y1, y1 + 0.004, a * 0.86, a * 0.98, somun);
      if (mantar) for (let y = y0 + B.dilim; y < y1 - 0.004; y += B.dilim) { const r = b + (a - b) * (y - y0) / (y1 - y0) + 0.00012; ekle(y, sil(r, r, 0.0007, derz, 18)); }
      if (B.sarim) for (let i = 0; i < B.sarim; i++) { const y = 0.03 + i * 0.024, r = b + (a - b) * (y - y0) / (y1 - y0) + 0.0007; ekle(y, sil(r, r, 0.012, i % 2 ? derz : pirinc, 18)); }
    }
    boru(0.173, 0.303, 0.0145, 0.0145, siyah); boru(0.1755, 0.1815, 0.0165, 0.0165, altin); boru(0.2996, 0.3056, 0.0165, 0.0165, altin); // makine yatağı
    boru(B.on[0], son, B.on[2], B.on[3], gri);
    if (mantar) for (let y = B.on[0] + B.dilim; y < son - 0.004; y += B.dilim) { const r = B.on[3] + (B.on[2] - B.on[3]) * (y - B.on[0]) / B.on[1] + 0.00012; ekle(y, sil(r, r, 0.0007, derz, 18)); }
    ekle(0.3366, sil(0.0152, 0.0152, 0.014, somun, 6)); boru(son - 0.002, son + 0.016, dipR * 1.08, B.on[2] * 0.96, altin); ekle(son + 0.05, halka(0.0052, 0.0009, celik)).position.z = 0;
    // dip tapası
    if (B.tapa === 'mantar') { boru(dip - 0.018, dip, r0 * 1.06, r0 * 0.98, kopuk); boru(dip - 0.001, dip + 0.004, r0 * 1.03, r0 * 1.03, somun); }
    else if (B.tapa === 'iri') { const t = new THREE.Mesh(new THREE.SphereGeometry(r0 * 1.42, 18, 12), kopuk); t.scale.y = 0.85; ekle(dip - 0.008, t); boru(dip + 0.004, dip + 0.02, r0 * 1.02, r0 * 1.25, kopuk); }
    else if (B.tapa === 'yuva') { boru(dip - 0.045, dip, r0 * 1.12, r0 * 1.12, somun); const a = sil(r0 * 0.3, r0 * 0.3, r0 * 2.26, koyuDip, 8); a.rotation.z = Math.PI / 2; ekle(dip - 0.04, a); boru(dip - 0.047, dip - 0.044, r0 * 0.86, r0 * 0.86, koyuDip); }
    else if (B.tapa === 'pirinc') { boru(dip - 0.02, dip, r0 * 1.06, r0 * 0.9, pirinc); boru(0.146, 0.156, 0.0172, 0.0172, pirinc); }
    else if (B.tapa === 'ince') boru(dip - 0.012, dip, r0 * 1.04, r0 * 0.8, kopuk);
    else boru(dip - 0.024, dip, r0 * 1.12, r0 * 1.04, kopuk);
    return p;
  }
  // halkalar: çelik çerçeve, içinde koyu seramik; ince tel ayaklar çubuğa iplikle sarılır. Bir kez kurulur, kamışa göre ölçeklenir
  const cerceve = mat(0x9aa2a8, 0.28, 1), seramik = mat(0x1c1e22, 0.12, 0.2), sargi = mat(0x101214, 0.35, 0.1), susleme = mat(0xd9a93a, 0.3, 0.8);
  const hCember = new THREE.TorusGeometry(1, 0.085, 8, 26), hIc = new THREE.TorusGeometry(0.86, 0.1, 8, 26), hAyak = new THREE.CylinderGeometry(0.07, 0.07, 1, 6).translate(0, 0.5, 0), hSar = new THREE.CylinderGeometry(1, 1, 1, 10).rotateX(Math.PI / 2);
  const halkalar = Array.from({ length: HALKA }, () => {
    const g = new THREE.Group(), kafes = new THREE.Group();
    kafes.add(new THREE.Mesh(hCember, cerceve), new THREE.Mesh(hIc, seramik));
    const ayaklar = [-1, 1].flatMap((yon) => [-1, 1].map((x) => { const a = new THREE.Mesh(hAyak, cerceve); a.userData = { yon, x }; g.add(a); return a; }));
    const sar1 = new THREE.Mesh(hSar, sargi), sar2 = new THREE.Mesh(hSar, sargi), sus = new THREE.Mesh(hSar, susleme);
    const kur = new THREE.Group(); kur.add(...g.children, kafes, sar1, sar2, sus); // parçalar ekranda değil: ölçü verilince tek ağa dönüşür
    return { s: 1, r: 0.01, g, kur, tek: null, kafes, ayaklar, sar1, sar2, sus };
  });
  const halkaMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.6 }), tutMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.35 });
  const sapKur = new THREE.Group(), sapG = new THREE.Group(); let tutamak = null;
  function kur(K, boy) {
    const dipR = (K.dipMm ?? 12) / 2000, ucR = (K.ucMm ?? 2) / 2000, adet = Math.min(HALKA, K.halka ?? 6);
    const B = kamisBicim(K, Object.keys(KAMISLAR).find((k) => KAMISLAR[k].ad === K.ad)), duz = (s) => ucR + (dipR - ucR) * (1 - s) ** 0.85;
    const cap = B.ek === 'cek' ? (s) => (s >= 1 ? ucR : duz(Math.floor(s * 5) / 5) * (1 - 0.1 * ((s * 5) % 1))) : B.ek === 'iki' ? (s) => duz(s) * (Math.abs(s - 0.5) < 0.02 ? 1.16 : 1) : duz; // çekmeli kamış kademe kademe incelir, iki parçalı ek yerinde kalınlaşır
    const ilkS = () => Math.min(0.42, 0.72 / boy); // çubuğun yarıçapı; ilk halka makineden ~45 cm ileride
    sapMat.color.setHex(K.sap); sapMat.roughness = K.sapTur === 'mantar' ? 0.82 : 0.95;
    susleme.color.setHex([0x8d969c, 0xd9a93a, 0xc23b2c][(K.kalite ?? 2) - 1]);
    const r0 = (K.ilkMm ?? 28) / 2000, r1 = Math.max(0.0024, r0 * 0.17), s0 = ilkS();
    halkalar.forEach((h, i) => {
      h.g.visible = i < adet; h.acik = i < adet; if (!h.acik) return;
      const k = i / (adet - 1), son = i === adet - 1; // halkalar uca doğru küçülür ve sıklaşır
      h.s = son ? 0.998 : s0 + (1 - s0) * (1 - (1 - k) ** 1.35); h.r = r1 + (r0 - r1) * (1 - k) ** 2.1;
      const c0 = cap(h.s), y = -(c0 + h.r * (son ? 1.05 : 1.45)); h.y = y;
      h.kafes.position.set(0, y, 0); h.kafes.scale.setScalar(h.r); h.kafes.rotation.x = son ? 0 : -0.22;
      const uzun = h.r * 1.5 + 0.004;
      for (const a of h.ayaklar) {
        const { yon, x } = a.userData; a.visible = !son && (yon < 0 || h.r > 0.0055); // iri halka iki, ince halka tek ayaklı
        const px = x * h.r * 0.72, py = y + h.r * 0.68, dx = -px, dy = -c0 - py, dz = yon * uzun, b = Math.hypot(dx, dy, dz);
        a.position.set(px, py, 0); a.scale.set(Math.max(0.0055, h.r), b, Math.max(0.0055, h.r)); a.quaternion.setFromUnitVectors(yukari, gecici.set(dx / b, dy / b, dz / b));
      }
      const sr = c0 + 0.0009, su = son ? 0.007 : Math.max(0.007, h.r * 0.8);
      h.sar1.position.set(0, 0, son ? -su / 2 : -uzun); h.sar1.scale.set(sr, sr, su);
      h.sar2.visible = !son && h.r > 0.0055; h.sar2.position.set(0, 0, uzun); h.sar2.scale.set(sr, sr, su);
      h.sus.position.set(0, 0, h.sar1.position.z - su / 2 - 0.0015); h.sus.scale.set(sr * 1.03, sr * 1.03, 0.0025);
      if (h.tek) { h.tek.removeFromParent(); h.tek.geometry.dispose(); }
      h.g.add(h.tek = tekAg(h.kur, halkaMat).m);
    });
    if (tutamak) { tutamak.removeFromParent(); tutamak.geometry.dispose(); }
    for (const x of [...sapKur.children]) { x.removeFromParent(); x.geometry.dispose(); }
    sapKur.add(...sapKurucu(K, B, dipR));
    tutamak = tekAg(sapKur, tutMat).m; tutamak.castShadow = true; sapG.add(tutamak);
    return { dipR, ucR, adet, cap, bolmeli: B.alt.length > 1 };
  }
  const sil2 = () => { for (const n of [tutamak, ...halkalar.map((h) => h.tek), hCember, hIc, hAyak, hSar]) (n?.geometry ?? n)?.dispose(); for (const x of sapKur.children) x.geometry.dispose(); halkaMat.dispose(); tutMat.dispose(); };
  return { sapG, halkalar, kur, sil: sil2 };
}

export function oltaKur(sahne) {
  const ilkParca = sahne.children.length;
  const blank = new THREE.MeshStandardMaterial({ color: 0xc4dc2c, roughness: 0.22, metalness: 0.35, vertexColors: true });

  const kamisGeo = new THREE.BufferGeometry();
  const nk = (DILIM + 1) * (KENAR + 1);
  kamisGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nk * 3), 3)); kamisGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nk * 3), 3));
  const renk = new Float32Array(nk * 3);
  kamisGeo.setAttribute('color', new THREE.BufferAttribute(renk, 3));
  const idx = [];
  for (let i = 0; i < DILIM; i++) for (let j = 0; j < KENAR; j++) {
    const k = i * (KENAR + 1) + j;
    idx.push(k, k + 1, k + KENAR + 1, k + 1, k + KENAR + 2, k + KENAR + 1);
  }
  kamisGeo.setIndex(idx);
  const kamis = new THREE.Mesh(kamisGeo, blank);
  kamis.frustumCulled = false; kamis.castShadow = true;

  const yazilar = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.016), yazi('', '#111111', 384));
  const PR = kamisParcalari(), { sapG, halkalar } = PR;
  let kurulan = null, adet = 0, cap = () => 0.005, bolmeli = false; // cap: çubuğun yarıçapı
  function kamisKur(K) {
    kurulan = K; ({ adet, cap, bolmeli } = PR.kur(K, boy)); blank.color.setHex(0xffffff);
    const ana = new THREE.Color(K.blank), uc = new THREE.Color(K.uc ?? K.blank), koyu = new THREE.Color(0x0b0c0e), c = new THREE.Color();
    for (let i = 0; i <= DILIM; i++) {
      const s = i / DILIM; c.copy(s * boy < 0.34 && !(bolmeli && s * boy < 0.2) ? koyu : s > 0.86 ? uc : ana);
      for (let j = 0; j <= KENAR; j++) c.toArray(renk, (i * (KENAR + 1) + j) * 3);
    }
    kamisGeo.attributes.color.needsUpdate = true;
    yazilar.material.map?.dispose(); yazilar.material.dispose();
    yazilar.material = yazi(K.yazi ?? '', K.yaziRenk ?? '#ffffff', 384);
  }

  const makine = gercekMakine();

  const takimUcu = takimYap(), karabina = karabinaYap();
  sahne.add(kamis, yazilar, makine.g, takimUcu, karabina, sapG, ...halkalar.map((h) => h.g));

  const hatMat = (kalin) => new LineMaterial({ color: 0x3fd257, linewidth: kalin, transparent: true, opacity: 0.8 });
  const hatYap = (n, m) => {
    const geo = new LineGeometry(), dizi = new Float32Array(n * 3);
    geo.setPositions(dizi);
    const l = new Line2(geo, m);
    l.frustumCulled = false;
    sahne.add(l);
    return { geo, dizi, l };
  };
  const misinaMat = hatMat(1), araMat = hatMat(0.8);
  const misina = hatYap(NOKTA, misinaMat), ara = hatYap(ARA, araMat);
  // su altındaki misina: soluk görünür, yemin hangi yöne ve ne kadar indiğini gösterir
  const altMat = hatMat(0.7);
  altMat.opacity = 0.32; altMat.depthTest = false; altMat.depthWrite = false;
  // derine indikçe suya karışıp gözden kaybolur
  altMat.onBeforeCompile = (s) => {
    const v = s.vertexShader, f = s.fragmentShader;
    s.vertexShader = v.replace('void main() {', 'varying float inis;\nvoid main() {\n inis = position.y < 0.5 ? instanceStart.y : instanceEnd.y;');
    s.fragmentShader = f.replace('void main() {', 'varying float inis;\nvoid main() {').replace('float alpha = opacity;', 'float alpha = opacity * exp(min(0., inis) * 1.35) * smoothstep(-2.8, -1.7, inis);');
    if (s.vertexShader === v || !s.fragmentShader.includes('exp(min')) console.warn('misina: gölgelendirici eşleşmedi');
  };
  const alt2 = hatYap(ALTN, altMat);
  const hat = hatKur();

  const samandira = new THREE.Group();
  const yariKure = (r, renk2, ust) => new THREE.Mesh(
    new THREE.SphereGeometry(r, 20, 12, 0, Math.PI * 2, ust ? 0 : Math.PI / 2, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: renk2, roughness: 0.3, emissive: renk2, emissiveIntensity: 0.25 }));
  const anten = sil(0.008, 0.008, 0.22, new THREE.MeshStandardMaterial({ color: 0xffd21f, emissive: 0xaa7700 }));
  anten.position.y = 0.16;
  const alt = yariKure(0.06, 0xf5f2ea, false), ust = yariKure(0.06, 0xe02d22, true);
  alt.scale.y = 1.7;
  samandira.add(ust, alt, anten);
  sahne.add(samandira);

  const uc = V(0, 2, -1), kok = V(), yon = V(), nokta = V(), teget = V(), n1 = V(), n2 = V(), yukari = V(0, 1, 0);
  const tambur = V(), gecici = V(), ex = V(), ey = V(), ez = V(), taban = new THREE.Matrix4();
  let yukseklik = 0.5, sapma = 0, donus = 0, donBek = 0, donHiz = 0, cozul = 0, dayan = 0, boy = 1.7, telAci = 0.5;
  const yesil = new THREE.Color(), sari = new THREE.Color(0xffc53d), kirmizi = new THREE.Color(0xff3b30);

  // yuvarlanmasız yönelim: parça yönüne döner ama kendi ekseninde dönmez
  const yonelt = (q, ileri) => { // yerel +z = ileri, +y yukarı bakar
    ez.copy(ileri).normalize(); ex.crossVectors(yukari, ez).normalize(); ey.crossVectors(ez, ex);
    q.setFromRotationMatrix(taban.makeBasis(ex, ey, ez));
  };
  const dikYonelt = (q, eksen) => { // silindirler için: yerel +y = eksen
    ey.copy(eksen).normalize(); ex.crossVectors(yukari, ey).normalize(); ez.crossVectors(ex, ey);
    q.setFromRotationMatrix(taban.makeBasis(ex, ey, ez));
  };

  // d: { kamera, yaw, egim, yan, hal, gerilim, savurma, hedefBukum, yem, yemSuda, altta, bosluk, acik, sariyor, takim, yemTur, kamisSecimi, makineSecimi, misina }
  // guncelle: kamış ve misina hesabı (saniyede en az 50). ciz: görüntü (yalnız ekrana çizilirken)
  let sonD = null, sonT = 0, sonL = null;
  const egri = (s, v) => hat.nokta(s * hat.UC, 0, hat.UC, v);
  const carp = carpismaKur(), carpan = { mal: '', vurus: 0, zor: 0, egim: 0, takili: false, kapali: false }; // vurus: okuyan sıfırlar (m/sn)
  let el = 0, elHiz = 0, yukHiz = 0, yanHizi = 0, kamisYaw = 0;
  // kamışın inebileceği en alçak açı
  function enAlt(d) {
    const s = Math.sin(d.yaw - sapma), c = Math.cos(d.yaw - sapma), K = kok, Y = K.y || 1.5;
    let r = -Math.asin(Math.min(0.95, (Y + 0.1) / boy)); // uç suyun bir karış altına kadar
    let ic = tekneUstu(K.x, K.z);
    if (!ic) return r;
    for (let u = 0.08; u <= boy; u += 0.08) {
      const z = K.z - c * u;
      if (tekneUstu(K.x - s * u, z)) continue;
      ic = false; r = Math.max(r, -Math.atan2(Math.max(0.02, Y - kupeste(z) - 0.05), u)); break;
    }
    return ic ? Math.max(r, -Math.asin(sinirla((Y - 0.5) / boy, 0, 0.95))) : r;
  }
  const inis = (derece, yol) => { const a = derece * 0.01745, k = sinirla((derece - 25) / 25, 0, 1); return -Math.min(yol, a + Math.max(0, yol - 0.8725) * k * k); }; // aşağı da bire bir; elin yetmediği son kısım hızlanır
  function guncelle(d, dt, t) {
    sonD = d; sonT = t;
    boy = d.kamisSecimi.boy;
    // aşağı eğince kamış ucu suya değecek kadar iner; el de alçalır. Küpeşteye ya da güverteye girmez
    const alt = enAlt(d), asagi = sinirla(-d.egim / 40, 0, 1);
    // gergin misinada kamış balıktan hızlı kalkamaz: misina esnemez, yük kamışa biner
    const enKalk = d.kalkHiz == null ? 9 : d.kalkHiz * (d.canli ? 2.5 : 1) / boy * dt;
    // el ve kamış ağırlığı olan bir kütledir: yavaş hızlanır, yavaş durur; uçtaki yük arttıkça daha ağır davranır. Dip birden sıçramaz, uç esner
    const yukU = Math.min(20, hat.f?.T ?? 0), vurus = d.tasma > 0.3, atis = d.savurma || d.hal === 'ucus', canli = d.canli, w = canli ? 75 / (1 + yukU * 0.012) : vurus ? 26 : atis ? 20 : 13 / (1 + yukU * 0.03), enIvme = canli ? 2500 : vurus ? 400 : atis ? 160 : 45 / (1 + yukU * 0.05); // canli: kamış elin hareketiyle aynı hızda, aynı açıda kalkar iner
    const kutle = (hiz, fark, asag, yuk) => { let y = (hiz + dt * w * w * fark) / (1 + 2 * w * dt + w * w * dt * dt); if (y * hiz >= 0 && Math.abs(y) > Math.abs(hiz)) y = hiz + sinirla(y - hiz, -enIvme * dt, enIvme * dt); return sinirla(y, asag, yuk); };
    elHiz = kutle(elHiz, asagi - el, d.kalkHiz != null ? -Math.min(3, enKalk / dt) : canli ? -9 : -4, canli ? 9 : 4); el += elHiz * dt;
    const hedefEl = 0.52 + (canli ? 0 : d.tasma * 0.65) + (d.egim < 0 ? (canli ? inis(-d.egim, 0.52 - alt) : (alt - 0.52) * asagi) : Math.min(70, d.egim) * (canli ? 0.01745 : 0.014)) + (d.savurma ? 0.55 : 0) - (d.hal === 'ucus' ? 0.3 : 0);
    yukHiz = kutle(yukHiz, sinirla(hedefEl, alt, 1.5) - yukseklik, canli ? (d.hal === 'cekim' ? -5 : -14) : d.hal === 'cekim' ? -1.7 : -5, Math.min(canli ? 14 : 12, enKalk / dt)); yukseklik += yukHiz * dt;
    if (yukseklik < alt) { yukseklik += (alt - yukseklik) * Math.min(1, dt * 18); yukHiz = Math.max(0, yukHiz); }
    yanHizi = kutle(yanHizi, sinirla(d.yan, -70, 70) * 0.0165 - sapma, canli ? -10 : -4, canli ? 10 : 4); sapma += yanHizi * dt;
    // başını çevirince kamış bir an geriden gelir
    { const f = Math.atan2(Math.sin(d.yaw - kamisYaw), Math.cos(d.yaw - kamisYaw)); kamisYaw = d.yaw - sinirla(f * (1 - Math.min(1, dt * (canli ? 32 : 14))), -0.3, 0.3); }

    // çantaya girip çıkarken: el omuz üstünden sırta gider, kamış ucu arkaya yatar. Küpeştedeki tutucudan ise önden, aşağıdan gelir
    const c0 = 1 - sinirla(d.elde ?? 1, 0, 1), c = c0 * c0 * (3 - 2 * c0), ks = d.tutucu ? [-0.08, -0.32, -0.3] : [0.14, 0.12 + Math.sin(c0 * Math.PI) * 0.06, 0.72], kd = yukseklik + c * (d.tutucu ? 0.75 : 1.75);
    kok.set(el * 0.12 + sapma * 0.1 + ks[0] * c, -0.3 + Math.max(-0.05, (yukseklik - 0.52) * 0.08) - el * 0.3 + ks[1] * c, -0.5 - el * 0.2 + ks[2] * c).applyAxisAngle(yukari, d.yaw).add(d.kamera.position);
    { const b = carp.adim(kok, kamisYaw - sapma, kd, boy, dt, c0 > 0 || carpan.kapali); // kamış tekneye girmez
      yon.set(-Math.sin(b.yaw) * Math.cos(b.dik), Math.sin(b.dik), -Math.cos(b.yaw) * Math.cos(b.dik));
      const y = carp.yasla(kok, kamisYaw - sapma, kd, boy, dt, c0 > 0 || carpan.kapali); d.daya = y.daya && { i: Math.max(2, Math.round(y.daya.s * hat.UC)), p: y.daya.p, n: y.daya.n };
      if (y.vurus) { carpan.vurus = Math.max(carpan.vurus, y.vurus); carpan.mal = y.mal; } carpan.zor = y.zor; carpan.egim = y.egim; carpan.takili = y.takili;
      kok.addScaledVector(yon, -b.geri);
      if (y.egim > 0) { kok.addScaledVector(gecici.set(...y.n), -y.egim * boy * 0.1); yon.multiplyScalar(Math.cos(y.egim)).addScaledVector(gecici, Math.sin(y.egim)).normalize(); } } // dip yüzeye doğru yürür, uç geride kalır
    hat.guncelle(d, kok, yon, dt);
    egri(1, uc);
    { const adim = Math.min(donBek * Math.min(1, dt * 16), 27 * dt); donus += adim; donBek = Math.min(donBek - adim, 2.2); donHiz += (adim / Math.max(dt, 1e-4) * (d.makineSecimi.oran ?? 5.2) - donHiz) * Math.min(1, dt * 10); } // kol yumuşak kalkar, yumuşak durur
    dayan = Math.max(0, dayan - dt * 7);
    if (d.acik) cozul -= (hat.f.L - (sonL ?? hat.f.L)) * 26; sonL = hat.f.L; // açık telde ip makaradan halka halka boşalır
    telAci += ((d.acik ? -1.9 : 0.5) - telAci) * Math.min(1, dt * 16); // tel aç / kapat
  }
  function ciz(kalin = 1, oran = 1) {
    const d = sonD, t = sonT;
    if (!d) return;
    if (kurulan !== d.kamisSecimi) kamisKur(d.kamisSecimi);
    const p = kamisGeo.attributes.position, nr = kamisGeo.attributes.normal;
    for (let i = 0; i <= DILIM; i++) {
      const s = i / DILIM;
      egri(s, nokta); egri(s + 0.01, teget).sub(nokta).normalize();
      n1.crossVectors(teget, yukari).normalize(); n2.crossVectors(teget, n1);
      const r = cap(s);
      for (let j = 0; j <= KENAR; j++) {
        const c = COS[j], sn = SIN[j], nx = n1.x * c + n2.x * sn, ny = n1.y * c + n2.y * sn, nz = n1.z * c + n2.z * sn, q = i * (KENAR + 1) + j;
        p.setXYZ(q, nokta.x + nx * r, nokta.y + ny * r, nokta.z + nz * r); nr.setXYZ(q, nx, ny, nz);
      }
    }
    p.needsUpdate = true;
    nr.needsUpdate = true;
    for (const h of halkalar) {
      if (!h.acik) continue;
      egri(h.s, h.g.position);
      yonelt(h.g.quaternion, egri(h.s + 0.01, teget).sub(h.g.position));
    }
    egri(0, sapG.position); dikYonelt(sapG.quaternion, egri(0.4 / boy, gecici).sub(sapG.position));
    egri(0.47 / boy, yazilar.position);
    yazilar.position.y += cap(0.47 / boy) + 0.0015;
    ex.copy(yon); ey.crossVectors(yukari, ex).normalize(); ez.crossVectors(ex, ey); // düzlem yukarı bakar, yazı kamış boyunca
    yazilar.quaternion.setFromRotationMatrix(taban.makeBasis(ex, ey, ez));
    egri(1, uc);

    // makine kamışın altında, ekseni kamışla aynı
    const olcu = d.makineSecimi.boy * 1.24;
    yonelt(makine.g.quaternion, yon);
    egri(0.14 / boy * 1.7, makine.g.position);
    gecici.set(0, -1, 0).applyQuaternion(makine.g.quaternion);
    makine.g.position.addScaledVector(gecici, 0.092 * olcu);
    makine.g.scale.setScalar(olcu);
    makine.kol.rotation.x = donus + Math.sin(dayan * Math.PI) * 0.09; // karabina uca dayanınca kol azıcık esner, dönmez
    makine.rotor.rotation.z = donus * (d.makineSecimi.oran ?? 5.2);
    makine.kafa.position.z = Math.sin(donus * 0.55) * 0.007;
    makine.tel.rotation.x = telAci; makine.klips.visible = !!d.klips;
    makine.giy(d.makineSecimi);
    makine.ip.color.setHex(ipRengi(d.misina, hat.f.L));
    makine.dolu(Math.max(0, Math.min(1, ((d.ipM ?? 150) - hat.f.L) / Math.max(40, d.misina.boy ?? 150))), donHiz);
    { const a = d.acik ? cozul : makine.rotor.rotation.z + 0.14, r = d.acik ? 0.031 : 0.0425; tambur.set(Math.cos(a) * r, Math.sin(a) * r, d.acik ? 0.081 : 0.064).multiplyScalar(olcu); } // ip tel makarasından çıkar, rotorla birlikte döner
    tambur.applyQuaternion(makine.g.quaternion).add(makine.g.position);

    // makineden halkaların içinden uca giden misina
    // halkadan halkaya düz gider, her halkada kırılır
    n1.copy(tambur);
    for (let k = 0, i = 0; k < adet; k++) {
      const h = halkalar[k], son = k === adet - 1, parcaS = Math.floor((ARA - 1 - i) / (adet - k));
      n2.set(0, h.y - (son ? 0 : h.r * 0.55), 0).applyQuaternion(h.g.quaternion).add(h.g.position); // ip halkanın dibine yaslanır
      for (let j = 0; j < parcaS; j++) { nokta.lerpVectors(n1, n2, j / parcaS).toArray(ara.dizi, i * 3); i++; }
      n1.copy(n2); if (son) n2.toArray(ara.dizi, i * 3);
    }
    ara.geo.setPositions(ara.dizi);

    // uçtan suya misina: çözücünün düğümlerinden geçen eğri
    const G = d.gerilim, D = hat.durum, suda = D.su && !d.yuzer && !d.havada;
    const bit = suda ? D.k : d.yuzer ? hat.KUR : hat.IGNE;
    for (let i = 0; i < NOKTA; i++) {
      hat.nokta(hat.UC + (bit - hat.UC) * i / (NOKTA - 1), hat.UC, hat.IGNE, nokta);
      if (d.yuzer && i) nokta.y = Math.max(nokta.y, d.suY + 0.012); // yüzen misina suya serilir
      if (G > 0.35 && d.hal === 'cekim') nokta.y += Math.sin(t * (80 + G * 60)) * Math.sin(i / (NOKTA - 1) * Math.PI * 3) * 0.003 * G;
      nokta.toArray(misina.dizi, i * 3);
    }
    misina.geo.setPositions(misina.dizi);
    alt2.l.visible = suda && gorunur(d.kamera.position, gecici.set(...D.giris));
    if (alt2.l.visible) { // su altında üç metreye kadar, sönerek seçilir
      hat.nokta(Math.min(hat.KUR, D.k + 1), hat.UC, hat.IGNE, nokta); const altBoy = gorunur(d.kamera.position, gecici.copy(nokta)) ? 3 : 0.6;
      const a = D.k, j = Math.min(hat.KUR - 1, Math.floor(a)), x = hat.f.x, q = 3 * j;
      const boyu = Math.max(0.01, Math.hypot(x[q + 3] - x[q], x[q + 4] - x[q + 1], x[q + 5] - x[q + 2])), b = Math.min(hat.KUR, a + altBoy / boyu);
      for (let i = 0; i < ALTN; i++) hat.nokta(a + (b - a) * i / (ALTN - 1), hat.UC, hat.IGNE, nokta).toArray(alt2.dizi, i * 3);
      alt2.geo.setPositions(alt2.dizi);
    }
    const g1 = d.hal === 'cekim' ? sinirla(G, 0, 1) : 0;
    const ipR = ipRengi(d.misina, hat.f.L), mm = d.misina.mm ?? 0.2, say = d.misina.say ?? 0.88;
    yesil.setHex(ipR);
    misinaMat.color.copy(yesil);
    if (g1 > 0.72) misinaMat.color.lerp(g1 < 0.86 ? sari : kirmizi, sinirla((g1 - 0.72) / 0.2, 0, 1));
    araMat.color.setHex(ipR); altMat.color.setHex(ipR);
    // gerçek misina bir ekran noktasından incedir: ince ip soluk, kalın ip dolgun çizilir
    const en = (0.62 + mm * 2) * kalin, nokta1 = 1.25 / oran; // ekran noktasından ince çizgi kesik görünür: en sabit kalır, incelik saydamlığa geçer
    const cizgi = (m, e, s) => { m.linewidth = Math.max(e, nokta1); m.opacity = Math.min(1, s * Math.max(0.6, Math.min(1, e / nokta1))); };
    cizgi(araMat, en * 0.95, say); cizgi(altMat, en * 0.85, 0.62 * say); cizgi(misinaMat, en * (1 + g1 * 0.25), say + g1 * (1 - say) * 0.9); // gergin misina ışığı yakalar
    for (const m of [misinaMat, araMat, altMat]) m.resolution.set(innerWidth, innerHeight);

    { // karabina: takımın bir karış üstünde; sonuna kadar sarınca tam kamış ucuna gelir
      let kalan = Math.max(0.1, d.fiz.aski - 0.045), i = hat.KUR; const x = hat.f.x;
      for (; i > hat.UC + 1; i--) { const q = 3 * i, u = Math.hypot(x[q] - x[q - 3], x[q + 1] - x[q - 2], x[q + 2] - x[q - 1]); if (u >= kalan) { i -= kalan / u; break; } kalan -= u; }
      hat.nokta(Math.max(hat.UC, i), hat.UC, hat.IGNE, karabina.position); hat.nokta(Math.max(hat.UC, i - 0.6), hat.UC, hat.IGNE, gecici).sub(karabina.position);
      karabina.visible = karabina.position.y > d.suY - 0.1 && d.fiz.hal !== 'yok';
      if (gecici.lengthSq() > 1e-8) karabina.quaternion.setFromUnitVectors(yukari, gecici.normalize());
    }
    takimUcu.visible = d.havada || d.kursunGor;
    if (takimUcu.visible) {
      takimUcu.userData.sec(d.takim, d.yemTur, d.yemli, d.yemBoy, d.yemKalan, d.kursunG, !d.havada, d.hamurKalan, d.igneB, d.cesit);
      for (const [grup, i] of [[takimUcu.userData.ust, hat.KUR], [takimUcu.userData.alt, hat.IGNE]]) {
        hat.nokta(i, hat.UC, hat.IGNE, grup.position);
        hat.nokta(i - 1, hat.UC, hat.IGNE, gecici).sub(grup.position).normalize();
        grup.quaternion.setFromUnitVectors(yukari, gecici); // takım misinayla aynı doğrultuda durur
      }
      takimUcu.userData.alt.visible = d.havada;
      takimUcu.userData.sallan(t, 0);
    }
  }

  function samandiraKoy(konum, gorunur, yatma) {
    samandira.visible = gorunur;
    samandira.position.copy(konum);
    samandira.rotation.z = yatma;
    // uzaktayken de seçilebilsin
    const uzak = Math.hypot(konum.x, konum.z);
    samandira.scale.setScalar(uzak < 3 ? 0.6 : sinirla(uzak / 9, 1, 2.6));
  }

  // kamaradayken elde olta görünmesin (duvarın içinden geçmesin)
  const parcalar = sahne.children.slice(ilkParca);
  let gizlenen = [];
  const goster = (acik) => {
    for (const p of gizlenen) p.visible = true;
    gizlenen = acik ? [] : parcalar.filter((p) => p.visible);
    for (const p of gizlenen) p.visible = false;
  };

  return {
    uc, hat, carpan, makineYer: makine.g.position, guncelle, ciz, samandiraKoy, goster,
    sar: (m) => { donBek += m * 2 * Math.PI / (sonD?.turM ?? 0.82 * (sonD?.makineSecimi.hiz ?? 1)); }, // kol, sarılan misina kadar döner
    sonaDayan: () => { dayan = 1; },
    bosalt: (m) => { makine.kafa.rotation.z += m * 14; },
  };
}
