// Bakkal: istenen ürünü raftan ya da dolaptan alır, tezgâha koyar. İnsan çizilmeyen seviyede ürün tezgâhta belirir.
import * as THREE from 'three';
import { MARKET } from './carsi.js';
import { cevrimBoyu } from './el.js';

const EV = [MARKET.x + 0.45, MARKET.on + 1.35, 0.1], TEZ = [MARKET.x - 0.2, MARKET.on + 1.4, 0], SICAK = 6, YUVA = 4;
const RAF_YER = [[MARKET.x - 0.95, MARKET.ar - 0.78, Math.PI], [MARKET.x - 0.2, MARKET.ar - 0.78, Math.PI], [MARKET.x + 0.35, MARKET.ar - 0.78, Math.PI]], DOLAP_YER = [MARKET.x + 0.78, MARKET.on + 1.45, Math.PI + 0.45];
const DIK = ['sise', 'cam', 'teneke', 'karton', 'bardak'], sira = [];
export function bakkalIste(k, kap, svg) { if (sira.length < 6) sira.push({ k, kap, svg }); }

export function bakkalKur(kok, DY) {
  const geo = new THREE.PlaneGeometry(1, 72 / 64).rotateY(Math.PI), doku = new Map(), tezgah = [], v = (x, y, z) => new THREE.Vector3(x, y, z);
  const el = { S: { p: v(-0.1, 1, -0.4), r: v(1, 0, 0), f: v(0, -0.3, -1), tut: 'gevsek' }, D: { p: v(0.1, 1, -0.4), r: v(-1, 0, 0), f: v(0, -0.3, -1), tut: 'gevsek' } };
  let is = null, adimlar = [], elde = null, son = 0, x = EV[0], z = EV[1], yaw = EV[2], yuru = 0, faz = 0, bekle = 0, kol = 0, yuk = 1, ileri = 0.38;
  function resim(i) {
    let m = doku.get(i.k);
    if (!m) { // ambalaj, dükkân ekranındaki çizimin kendisi
      const d = new THREE.Texture(), r = new Image(); d.colorSpace = THREE.SRGBColorSpace; r.onload = () => { d.image = r; d.needsUpdate = true; };
      r.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(i.svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="144" '));
      m = new THREE.MeshLambertMaterial({ map: d, alphaTest: 0.4, side: THREE.DoubleSide }); doku.set(i.k, m);
    }
    const n = new THREE.Mesh(geo, m); n.scale.setScalar(i.kap === 'sise' ? 0.27 : DIK.includes(i.kap) ? 0.21 : 0.2); kok.add(n); return n;
  }
  function tezgahaKoy(n, t) {
    if (tezgah.length >= YUVA) kaldir(tezgah.shift());
    const dolu = tezgah.map((a) => a.yer), yer = [0, 1, 2, 3].find((a) => !dolu.includes(a)) ?? 0;
    n.position.set(MARKET.x - 0.4 + yer * 0.17, DY + 1 + n.scale.y * 0.53, MARKET.on + 0.86); n.rotation.set(0, 0, 0); tezgah.push({ n, yer, t });
  }
  const kaldir = (a) => a.n.removeFromParent();
  function planla(t) {
    is = sira.shift(); const r = DIK.includes(is.kap) && is.kap !== 'karton' ? DOLAP_YER : RAF_YER[is.k.length % 3];
    adimlar = [{ yer: r, kol: 1, yuk: is.kap === 'paket' ? 1.32 : 1.18, ileri: 0.5, sure: 0.55, son: () => { elde = resim(is); } }, { yer: TEZ, kol: 1, yuk: 1.06, ileri: 0.52, sure: 0.4, son: (s) => { tezgahaKoy(elde, s); elde = null; is = null; } }];
  }
  return function adim(t, kisi) {
    const dt = Math.min(0.1, Math.max(0, t - son)); son = t;
    for (let i = tezgah.length - 1; i >= 0; i--) { const a = tezgah[i], q = t - a.t - SICAK; if (q > 0) { a.n.position.z -= dt * 1.6; a.n.position.y += dt * 0.25; if (q > 0.45) { kaldir(a); tezgah.splice(i, 1); } } } // müşteri alır
    if (!kisi) { if (elde) { tezgahaKoy(elde, t); elde = null; } if (is) { is = null; adimlar = []; } if (sira.length && (bekle += dt) > 0.9) { bekle = 0; tezgahaKoy(resim(sira.shift()), t); } return; }
    if (!is && sira.length) planla(t);
    const a = adimlar[0] ?? { yer: EV, kol: 0 }, dx = a.yer[0] - x, dz = a.yer[1] - z, m = Math.hypot(dx, dz), hiz = 1.15 + Math.min(0.7, sira.length * 0.2), gider = m > 0.05;
    const hedef = gider ? Math.atan2(-dx, -dz) : a.yer[2], fark = Math.atan2(Math.sin(hedef - yaw), Math.cos(hedef - yaw)); yaw += Math.sign(fark) * Math.min(Math.abs(fark), dt * 6.5);
    const yol = gider && Math.abs(fark) < 0.7 ? Math.min(m, dt * hiz) : 0; if (yol) { x += dx / m * yol; z += dz / m * yol; }
    yuru += ((yol || Math.abs(fark) > 0.3 ? (yol ? 1 : 0.4) : 0) - yuru) * (1 - Math.exp(-dt * 9)); faz += Math.PI * 2 * dt * (yol ? hiz / cevrimBoyu(hiz) : Math.abs(fark) > 0.3 ? 1 : 0);
    const varis = !gider && Math.abs(fark) < 0.06, uzan = varis && a.kol; if (varis && adimlar.length) { bekle += dt; if (bekle > a.sure) { bekle = 0; adimlar.shift(); a.son(t); } } else if (adimlar.length) bekle = 0;
    kol += ((uzan || elde ? 1 : 0) - kol) * (1 - Math.exp(-dt * 8)); yuk += ((uzan ? a.yuk : 1.04) - yuk) * (1 - Math.exp(-dt * 9)); ileri += ((uzan ? a.ileri : 0.36) - ileri) * (1 - Math.exp(-dt * 9));
    kisi.g.position.set(x, DY, z); kisi.g.rotation.y = yaw;
    const calis = is || elde || uzan; el.S.p.set(-0.09, yuk, -ileri); el.D.p.set(0.09, yuk, -ileri);
    kisi.poz(t, 'ayakta', yuru, faz, calis ? 0 : Math.sin(t * 0.21) * 0.45, 0, 0, { yur: { hiz, x: 0, z: -1 }, ...(calis ? { is: 'tasi', el } : {}) });
    if (elde) { const o = ileri + 0.06; elde.position.set(x - Math.sin(yaw) * o, DY + yuk + 0.08, z - Math.cos(yaw) * o); elde.rotation.y = yaw; }
  };
}
