// Liman: Çarşı Market, yem ve av dükkânının sahibi, rıhtıma bağlı küçük tekne, arka bahçedeki serviler.
// Yerler iskelenin kendi ekseninde. Zayıf cihazda insanlar sade çizilir.
import * as THREE from 'three';
import { usta, YAP } from './filo.js';
import { dokula, donukMalzeme } from './tekneler.js';
import { insanYap, TIPLER } from './insan.js';
import { grafik } from './grafik.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { dondur } from './heykel.js';
import { carsiKur, MARKET } from './carsi.js';
import { BANKAMATIK } from './banka.js';
import { bakkalKur } from './bakkal.js';

const DY = 0.8;
// kişi: [tip, x, z, bakış, duruş]; bakış 0 = denize
const KISI = [
  { t: { ...TIPLER.tayfa, tisort: 0xe9e2cc, sort: 0x4b4438, onluk: 0x2f7d6b, bas: ['sac'], biyik: true, sakal: false, sisman: 0.55, yuz: 4 }, x: MARKET.x + 0.45, z: MARKET.on + 1.35, y: 0.1, d: 'ayakta', r: '#e9e2cc', bakkal: 1 }, // bakkal
  { t: { ...TIPLER.abla, tisort: 0x2c5b8f, sort: 0x39424e, basortuRenk: 0xd9dfe6, yuz: 1 }, x: 17.9, z: 22.75, y: 0.15, d: 'ayakta', r: '#2c5b8f' }, // mağaza
];
// bağlı tekneler: [tip, renk, x, z, dönüş]
const TEKNE = [['taka', '#1f7a6c', 16.5, 14.1, -Math.PI / 2]];
export const LIMAN_ENGEL = KISI.map((k) => [k.x, k.z, 0.3]);
export const LIMAN_TEKNE = [[13.6, 14.1, 2.2], [16.5, 14.1, 2.2], [19.4, 14.1, 2.2]];

// çarşının ağı: market, dükkânın çatısı, rıhtımdaki kasalar, duvarın arkasında serviler ve çalılar
function carsiAgi() {
  const u = usta(); carsiKur(u);
  for (const [x, z, n, r] of [[20.5, 22.9, 3, '#d9772b'], [21.1, 22.3, 2, '#3a7fb4']]) for (let i = 0; i < n; i++) { u.kutu(0.6, 0.2, 0.4, r, x, 0.11 + i * 0.22, z, i * 0.12); u.kutu(0.54, 0.02, 0.34, '#23303a', x, 0.215 + i * 0.22, z, i * 0.12); }
  for (const [x, z] of [[-3.2, 17.1], [18.6, 17.2]]) for (let i = 0; i < 3; i++) u.koy(new THREE.TorusGeometry(0.26 - i * 0.02, 0.03, 4, 12), '#cdbb8c', x, 0.03 + i * 0.05, z, Math.PI / 2);
  // sahil bankları: denize bakar
  for (const x of [-9.4, 20.6]) { for (const k of [-0.75, 0.75]) { u.kutu(0.06, 0.42, 0.4, '#2b3036', x + k, 0.21, 27.6); u.kutu(0.05, 0.5, 0.05, '#2b3036', x + k, 0.62, 27.8, 0, 0.15); } for (let i = 0; i < 3; i++) u.kutu(1.8, 0.04, 0.12, '#8a5a33', x, 0.44, 27.45 + i * 0.14); for (let i = 0; i < 2; i++) u.kutu(1.8, 0.1, 0.03, '#8a5a33', x, 0.62 + i * 0.16, 27.79 + i * 0.03); }
  const rast = (i) => { const s = Math.sin(i * 91.7 + 2.3) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0; i < 17; i++) { const x = -13 + i * 2.1 + rast(i) * 1.1, z = 33 + rast(i + 40) * 3.4, b = 3.6 + rast(i + 9) * 2.6;
    if (i % 3 === 1) { u.koy(new THREE.IcosahedronGeometry(1, 1).scale(1.35, 0.85, 1.1), ['#55703a', '#667f45'][i % 2], x, 0.75, z); u.koy(new THREE.IcosahedronGeometry(0.8, 1), '#5f7a40', x + 1.1, 0.6, z + 0.3); continue; }
    u.koy(new THREE.CylinderGeometry(0.42, 0.62, b * 0.55, 8, 1), ['#33502f', '#3a5934', '#2f4a2c'][i % 3], x, b * 0.32, z); u.koy(new THREE.ConeGeometry(0.44, b * 0.62, 8, 1), ['#3b5c35', '#42663b', '#365531'][i % 3], x, b * 0.88, z); }
  // bankamatik: marketle balıkhanenin arasında, yüzü denize
  { const [X, Z] = BANKAMATIK; u.kutu(1.5, 0.05, 1.5, '#9aa4a6', X, 0.025, Z - 0.1); u.kutu(0.78, 1.95, 0.62, '#1f7a5a', X, 1, Z); u.kutu(0.96, 0.4, 0.8, '#17594a', X, 2.16, Z - 0.05); u.kutu(0.66, 0.5, 0.04, '#0f1a20', X, 1.42, Z - 0.315); u.kutu(0.56, 0.4, 0.02, '#8fd8ff', X, 1.42, Z - 0.338);
    u.kutu(0.7, 0.05, 0.26, '#cfd6d8', X, 1.03, Z - 0.42, 0, 0.35); for (let i = 0; i < 12; i++) u.kutu(0.045, 0.02, 0.035, '#2b3036', X - 0.2 + (i % 3) * 0.06, 1.075 - (i / 3 | 0) * 0.016, Z - 0.35 - (i / 3 | 0) * 0.047, 0, 0.35);
    u.kutu(0.16, 0.05, 0.02, '#ffd166', X + 0.2, 1.17, Z - 0.32); u.kutu(0.36, 0.05, 0.03, '#0f1a20', X, 0.86, Z - 0.315); }
  return u.bitir();
}
LIMAN_ENGEL.push([BANKAMATIK[0], BANKAMATIK[1], 0.48, 0.42], [-9.4, 27.65, 0.95, 0.25], [20.6, 27.65, 0.95, 0.25]);
const EK_ENGEL = [[MARKET.x, 25.5, 2, 1.7], [MARKET.x - 1.75, 23.6, 0.75, 0.45], [MARKET.x + 1.75, 23.6, 0.75, 0.45], [20.5, 22.9, 0.4], [21.1, 22.3, 0.4]]; LIMAN_ENGEL.push(...EK_ENGEL);

export function limanKur({ ayrinti, isikNoktalari, tabela, sadelestir }) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), tekMat = dokula(mat.clone()), kok = new THREE.Group(), insanlar = [];
  ayrinti.add(kok); let kurulu = false, isteklim = -1, sade = null, gece = false, tekneler = [];
  const isik = isikNoktalari([[16.5, 4.5, 14.1, 0xfff2d0], [12, DY + 2.3, 22.7, 0xffd9a0], [17, DY + 2.3, 22.7, 0xffd9a0]], 1.7); isik.visible = false; kok.add(isik);
  // gece: dükkânın önüne vuran sıcak ışık
  const geceK = new THREE.Group(); geceK.visible = false; kok.add(geceK);
  function geceKur() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,190,110,.75)'); gr.addColorStop(0.5, 'rgba(255,160,80,.28)'); gr.addColorStop(1, 'rgba(255,140,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    const im = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide });
    const p = (en, boy, X, y, z, rx, op = 1) => { const m = im.clone(); m.opacity = op; const n = new THREE.Mesh(new THREE.PlaneGeometry(en, boy), m); n.position.set(X, y, z); n.rotation.x = rx; n.renderOrder = 3; geceK.add(n); };
    p(7, 4, 14.5, DY + 0.035, 22, -Math.PI / 2, 0.75);
  }
  function kur() {
    kurulu = true; geceKur();
    const g = new THREE.Mesh(carsiAgi(), mat); g.position.y = DY; g.castShadow = g.receiveShadow = true; kok.add(g);
    const b2 = tabela('ÇARŞI MARKET', 2.7, 0.46, '#2f5d50', '#fff3cf', 'bakkal · manav · soğuk içecek'); b2.position.set(MARKET.x, DY + 2.86, MARKET.on - 0.42); kok.add(b2);
    const b3 = tabela('HARMAN BANKASI', 0.92, 0.3, '#17594a', '#ffd166', 'bankamatik'); b3.position.set(BANKAMATIK[0], DY + 2.16, BANKAMATIK[1] - 0.465); kok.add(b3);
    for (const [tip, renk, x, z, h] of TEKNE) { const [geo] = YAP[tip](renk), b = new THREE.Mesh(geo, tekMat); b.position.set(x, 0, z); b.rotation.y = h; b.castShadow = tip !== 'gulet'; kok.add(b); tekneler.push(b); }
    sadelestir(kok);
  }
  let bakkal = null;
  function insanKur(n) {
    isteklim = n; for (const i of insanlar) i?.birak?.(); insanlar.length = 0; sade?.geometry.dispose(); sade?.removeFromParent(); sade = null;
    if (n < KISI.length) { const u = usta(); KISI.slice(n).forEach((k) => u.kisi(k.x, 0, k.z, k.y, k.r, k.d === 'otur')); sade = new THREE.Mesh(u.bitir(), mat); sade.position.y = DY; kok.add(sade); }
    const yerles = (i, k) => { const o = k.d === 'otur' ? 0.04 : 0; i.g.position.set(k.x + Math.sin(k.y) * o, DY, k.z + Math.cos(k.y) * o); i.g.rotation.y = k.y; };
    // canlı çizilmeyenler: sade biçim hemen görünür, arkasından gerçek kişinin donmuş hali gelir (kare başına bir kişi, takılma olmasın)
    (async () => {
      const l = []; for (const k of KISI.slice(n)) { const i = await insanYap(k.t, false); if (!i) return; if (isteklim !== n) { i.birak(); return; } yerles(i, k); for (let t = 0; t < 40; t++) i.poz(t * 0.05, k.d, 0, 0, Math.sin(k.x * 7) * 0.3, 0, 0); l.push(dondur(i)); i.birak(); await new Promise((r) => setTimeout(r, 30)); if (isteklim !== n) return; }
      if (!l.length || !sade) return; sade.geometry.dispose(); sade.geometry = mergeGeometries(l); sade.material = donukMalzeme(); sade.position.y = 0;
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
      bakkal ??= bakkalKur(kok, DY); bakkal(t, insanlar.find((i) => i.k.bakkal));
      insanlar.forEach((i, j) => i.k.bakkal || i.poz(t, i.k.d, 0, 0, Math.sin(t * 0.21 + j * 1.9) * 0.45, 0, 0));
    },
  };
}
