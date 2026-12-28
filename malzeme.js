// Herkesin küpeşte dibinde kendi malzeme çantası ve buzluğu durur, üstünde adı yazar. Takım çantadan değişir; balık kıçtaki masada ayıklanır.
import * as THREE from 'three';
import { birlestir } from './birlestir.js';
import { etiket, GOVDE } from './yemkutusu.js';
import { CANTA_YERI, KOVA_YERI, BALIK_MASASI, buzlukYari, kosede, karada } from './tekne.js';
import { karaYuksek } from './iskele.js';
import { ESKI, ustKutu, kutuGovde, kutuKapak } from './kutu.js';

const mat = (renk, ek) => new THREE.MeshLambertMaterial({ color: renk, ...ek });
const koyu = mat(0x23292d), ic = mat(0xcfd4cf), metal = mat(0xa9b4ba), kurs = mat(0x5d666c), turuncu = mat(0xe0762f), beyaz = mat(0xe9ebe6), tahta = mat(0x9a6a3c), erimis = mat(0x9fb4bb), buzM = mat(0xe4f4fb, { emissive: 0x24343c, flatShading: true });
const zar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5; return x - Math.floor(x); };
// buzun üst yüzü: hafif engebeli yatak ve üstünde kırık parçalar. Herkesin kutusunda aynı şekil kullanılır
let buzG = null, erimisG = null;
const buzSekli = () => { if (buzG) return buzG; const g = new THREE.Group(), y = new THREE.PlaneGeometry(0.51, 0.33, 7, 5).rotateX(-Math.PI / 2), p = y.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, zar(i + 3) * 0.018); y.computeVertexNormals(); g.add(new THREE.Mesh(y, buzM));
  for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.TetrahedronGeometry(0.017 + zar(i + 50) * 0.014), buzM); m.position.set((zar(i) - 0.5) * 0.47, 0.012 + zar(i + 90) * 0.012, (zar(i + 40) - 0.5) * 0.29); m.rotation.set(zar(i + 9) * 6, zar(i + 19) * 6, 0); g.add(m); }
  birlestir(g, { kaba: true }); let b = null; g.traverse((n) => { if (n.isMesh) b ??= n; }); return (buzG = b); };
const kap = (g, w, h, d, m, x, y, z) => { const n = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); n.position.set(x, y, z); n.castShadow = true; g.add(n); return n; };
const sil = (g, r, h, m, x, y, z, rx = 0, rz = 0) => { const n = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 14), m); n.position.set(x, y, z); n.rotation.set(rx, 0, rz); g.add(n); return n; };
const at = (k, x, z, no) => { k.position.set(x, 0.205, z); k.rotation.y = (no % 2 ? -1 : 1) * Math.PI / 2; }; // önü güverteye bakar

const EN = 0.42, YUK = 0.25, DERIN = 0.2;
function cantaYap(no) {
  const g = new THREE.Group(), govde = new THREE.Group(), kapak = new THREE.Group(), renk = mat(GOVDE[no % GOVDE.length]), yaziMat = mat(0xffffff);
  kap(govde, EN, 0.05, DERIN, koyu, 0, 0.025, 0);
  for (const s of [-1, 1]) { kap(govde, 0.012, YUK - 0.05, DERIN, renk, s * (EN / 2 - 0.006), YUK / 2 + 0.025, 0); kap(govde, EN, YUK - 0.05, 0.012, renk, 0, YUK / 2 + 0.025, s * (DERIN / 2 - 0.006)); kap(govde, 0.03, YUK, 0.006, koyu, s * 0.165, YUK / 2, DERIN / 2 + 0.003); }
  kap(govde, 0.25, 0.09, 0.02, koyu, 0, 0.075, DERIN / 2 + 0.008); // ön cep
  // içi: iki makine, misina makarası, iğne kutusu
  kap(govde, EN - 0.03, 0.004, DERIN - 0.03, ic, 0, 0.15, 0); sil(govde, 0.032, 0.05, metal, -0.14, 0.185, 0.02, 0, Math.PI / 2); sil(govde, 0.02, 0.07, kurs, -0.14, 0.185, 0.02, 0, Math.PI / 2);
  sil(govde, 0.036, 0.03, turuncu, -0.05, 0.168, -0.03); sil(govde, 0.036, 0.03, beyaz, -0.05, 0.168, 0.05); kap(govde, 0.15, 0.03, 0.11, beyaz, 0.09, 0.168, 0); for (const x of [0.045, 0.09, 0.135]) kap(govde, 0.03, 0.004, 0.08, kurs, x, 0.185, 0);
  birlestir(govde, { kaba: true }); g.add(govde);
  kapak.position.set(0, YUK, -DERIN / 2); g.add(kapak);
  const kg = new THREE.Group(); kapak.add(kg);
  kap(kg, EN + 0.008, 0.028, DERIN + 0.01, renk, 0, 0.014, DERIN / 2); kap(kg, EN + 0.012, 0.007, DERIN + 0.014, koyu, 0, 0.002, DERIN / 2);
  const kulp = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.009, 6, 14, Math.PI), koyu); kulp.position.set(0, 0.026, DERIN * 0.24); kulp.rotation.x = -0.9; kg.add(kulp);
  birlestir(kg, { kaba: true });
  const on = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.065), yaziMat); on.position.set(0, 0.185, DERIN / 2 + 0.004); g.add(on);
  const ust = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.065).rotateX(-Math.PI / 2), yaziMat); ust.position.set(0, 0.03, DERIN * 0.74); kapak.add(ust);
  // buzluk: mavi kapaklı kutu; kaç tane varsa üst üste, en üstteki açılır. Önünde ad
  const k = new THREE.Group(), kutu = new THREE.Group(); k.add(kutu);
  const bz = new THREE.Mesh(buzSekli().geometry, buzSekli().material), er = new THREE.Mesh(erimisG ??= new THREE.PlaneGeometry(0.51, 0.33).rotateX(-Math.PI / 2), erimis); bz.userData.ortak = er.userData.ortak = true; bz.visible = er.visible = false; k.add(bz, er);
  const ke = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.07), yaziMat); k.add(ke);
  let boylar = null, U = null, kKapak = null, kAci = 1.9, icH = 0, icB = false, icS = false;
  function kutuKur(l) {
    if (boylar && (l === boylar || l.join() === boylar.join())) return; boylar = l; U = ustKutu(l);
    for (const n of [...kutu.children]) { n.removeFromParent(); n.traverse((x) => { if (x.isMesh) x.geometry.dispose(); }); }
    const gv = kutuGovde(l); birlestir(gv, { kaba: true }); kKapak = kutuKapak(l); birlestir(kKapak.children[0], { kaba: true }); kKapak.rotation.x = -kAci; kutu.add(gv, kKapak);
    ke.position.set(0, U.y + U.h * 0.5, U.d / 2 + 0.004); bz.scale.set(U.boyu / 0.5, 1, U.en / 0.33); er.scale.copy(bz.scale); icCiz();
  }
  function icCiz() { const g = kAci > 0.05; bz.visible = g && icH > 0 && icB; er.visible = g && icH > 0 && icS; bz.position.y = er.position.y = U.y + icH; }
  kutuKur(ESKI);
  const c = CANTA_YERI(no), v = KOVA_YERI(no); at(g, c.x, c.z, no); at(k, v.x, v.z, no);
  let adi = null, aci = 0, ilkYer = true; const asa = new THREE.Vector3();
  return {
    g, k,
    // içi: h yükseklik (0: boş), b: buz var mı, s: su var mı
    icKoy(h, b, s) { if (h === icH && b === icB && s === icS) return; icH = h; icB = b; icS = s; icCiz(); },
    kutuKur, kapakAcik: () => kAci > 0.05,
    // buzluğun kapağı: açıkken arkaya yaslanır
    kapak(d, dt) { const h = d ? 1.9 : 0; if (kAci === h) return; kAci += (h - kAci) * Math.min(1, dt * 7); if (Math.abs(h - kAci) < 0.01) kAci = h; kKapak.rotation.x = -kAci; icCiz(); },
    // yer: güvertede durduğu nokta [x, z, yön]; el: taşınırken [x, y, z, yön, sallanma]
    kovaKoy(yer, el, dt, kesin) {
      if (el && kesin) { k.position.set(el[0], el[1], el[2]); k.rotation.set(0, el[3], el[4] * 0.12, 'YXZ'); ilkYer = false; return; }
      const [x, y, z, r] = el ?? (yer ? [yer[0], 0.205 + (karada(yer[0], yer[1]) ? karaYuksek(yer[0], yer[1]) : 0), yer[1], yer[2]] : [v.x, 0.205, v.z, (no % 2 ? -1 : 1) * Math.PI / 2]), t = ilkYer ? 1 : Math.min(1, dt * (el ? 10 : 9)); ilkYer = false;
      if (t < 1 && !el && k.position.x === x && k.position.y === y && k.position.z === z && !k.rotation.x && !k.rotation.z) return;
      k.position.lerp(asa.set(x, y, z), t); if (!el && k.position.distanceToSquared(asa) < 4e-6) { k.position.copy(asa); k.rotation.set(0, r, 0, 'YXZ'); return; }
      k.rotation.set(k.rotation.x * (1 - t), k.rotation.y + Math.atan2(Math.sin(r - k.rotation.y), Math.cos(r - k.rotation.y)) * t, k.rotation.z * (1 - t), 'YXZ');
    },
    ad(a) { if (a === adi) return; adi = a; yaziMat.map?.dispose(); yaziMat.map = etiket(a); yaziMat.needsUpdate = true; },
    ac(d, dt) { const h = d ? 1.75 : 0; if (aci === h) return; aci += (h - aci) * Math.min(1, dt * 7); if (Math.abs(h - aci) < 0.004) aci = h; kapak.rotation.x = -aci; },
    birak() { for (const p of [g, k]) { p.removeFromParent(); p.traverse((n) => { if (n.isMesh && !n.userData.ortak) n.geometry.dispose(); }); } yaziMat.map?.dispose(); yaziMat.dispose(); },
  };
}

function masaYap(tekne) {
  const g = new THREE.Group(), [x, z, w, d] = BALIK_MASASI, y = 0.62; g.position.set(x, 0.205, z);
  kap(g, w * 2, 0.03, d * 2, beyaz, 0, y, 0); for (const s of [-1, 1]) { kap(g, w * 2, 0.03, 0.012, beyaz, 0, y + 0.02, s * d); kap(g, 0.012, 0.03, d * 2, beyaz, s * w, y + 0.02, 0); for (const t of [-1, 1]) sil(g, 0.014, y, metal, s * (w - 0.03), y / 2, t * (d - 0.03)); }
  kap(g, w * 2 - 0.06, 0.012, d * 2 - 0.06, metal, 0, 0.2, 0);
  kap(g, 0.27, 0.018, 0.17, tahta, -0.08, y + 0.025, -0.07); kap(g, 0.13, 0.003, 0.022, metal, -0.07, y + 0.037, -0.07).rotation.y = 0.35; kap(g, 0.08, 0.014, 0.02, koyu, -0.168, y + 0.041, -0.034).rotation.y = 0.35;
  kap(g, 0.14, 0.05, 0.13, koyu, 0.14, y + 0.042, 0.06); kap(g, 0.15, 0.008, 0.14, metal, 0.14, y + 0.072, 0.06); // el terazisi
  const kad = sil(g, 0.035, 0.006, beyaz, 0.14, y + 0.042, -0.007, Math.PI / 2); kad.castShadow = false;
  // su kovası rafta durur: buzluk dolunca balık buraya konur
  { const kv = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.105, 0.24, 14, 1, true), kovaM); kv.position.set(...SU_KOVASI.map((n, i) => n - [x, 0.205, z][i])); g.add(kv); const su = new THREE.Mesh(new THREE.CircleGeometry(0.128, 14).rotateX(-Math.PI / 2), suM); su.position.copy(kv.position).y += 0.07; g.add(su); }
  birlestir(g, { kaba: true }); tekne.add(g);
}

// ortası [x, y, z]
export const SU_KOVASI = [BALIK_MASASI[0] - 0.02, 0.205 + 0.206 + 0.12, BALIK_MASASI[1]];
const kovaM = mat(0x3b78b8, { side: THREE.DoubleSide }), suM = mat(0x6fa3b0);
export function malzemeKur(tekne) {
  masaYap(tekne); const l = new Map();
  return {
    // kisiler: [{ id, ad, yer, acik, sirtta, kv }]; kv: kovanın yeri [x, z, yön, elde mi], boşsa çantanın yanı; sirtta: iskeledeyken çanta sahibinin sırtındadır
    diz(kisiler) {
      kosede.length = 0; for (const x of kisiler) { const c = CANTA_YERI(x.yer), v = KOVA_YERI(x.yer), b = x.id === 'ben'; kosede.push([c.x, c.z, 0.11, 0.21, b]); if (!x.kv?.[3]) kosede.push([x.kv?.[0] ?? v.x, x.kv?.[1] ?? v.z, ...buzlukYari(x.kv?.[2] ?? Math.PI / 2), b, true]); }
      for (const [id, k] of l) if (!kisiler.some((x) => x.id === id && x.yer === k.yer)) { k.birak(); l.delete(id); }
      for (const x of kisiler) { let k = l.get(x.id); if (!k) { k = cantaYap(x.yer); k.yer = x.yer; tekne.add(k.g, k.k); l.set(x.id, k); } k.kv = x.kv; k.ad(x.ad); k.acik = x.acik; k.g.visible = !x.sirtta; }
    },
    // el(id): kovası elinde olanın o anki eli
    guncelle(dt, el, benim) { for (const [id, k] of l) { k.ac(k.acik, dt); const kv = id === 'ben' ? benim : k.kv; k.kovaKoy(kv, kv?.[3] ? el(id) : null, dt, id === 'ben'); } },
    kova: (id) => l.get(id)?.k,
    ic: (id, [h, b, s]) => l.get(id)?.icKoy(h, b, s),
    kapakAcik: (id) => !!l.get(id)?.kapakAcik(),
    kutu(id, boylar, acik, dt) { const k = l.get(id); if (k) { k.kutuKur(boylar); k.kapak(acik, dt); } },
  };
}
