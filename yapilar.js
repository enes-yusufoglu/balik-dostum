// Kıyıdaki yapılar: rüzgâr gülleri ve fener; gökte flamingo katarı. Köy, cami, kale ve kumsal uzaktan yapma durduğu için kalktı.
// Yerler meraya göre sabit, hareketler saatten çıkar: teknedeki herkes aynı anda aynı şeyi görür.
import * as THREE from 'three';
import { birlestir } from './birlestir.js';
import { oyunSaati } from './saat.js';

const yonde = (d, m) => [Math.sin(d * Math.PI / 180) * m, -Math.cos(d * Math.PI / 180) * m];
const rasgele = (t) => () => { t = (t * 1664525 + 1013904223) >>> 0; return t / 4294967296; };
const slot = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
// [ad, tür, yön, uzaklık, ...]; hepsi var olan adaların üstünde: yeni engel çıkmaz
const YER = {
  foca: [['Rüzgâr gülleri', 'gul', 24, 208], ['Fener', 'fener', -42, 134]],
  tasburun: [['Rüzgâr gülleri', 'gul', -84, 82], ['Fener', 'fener', -128, 112]],
  kazikli: [['Fener', 'fener', -70, 236], ['Rüzgâr gülleri', 'gul', 4, 362]],
  didim: [['Rüzgâr gülleri', 'gul', 47, 420]],
  bodrum: [['Rüzgâr gülleri', 'gul', -20, 416], ['Fener', 'fener', -140, 232]],
  kusadasi: [['Fener', 'fener', -138, 252], ['Rüzgâr gülleri', 'gul', 36, 434]],
  karaburun: [['Fener', 'fener', -52, 276], ['Rüzgâr gülleri', 'gul', 92, 246]],
};
const FLAMINGO = ['foca', 'kazikli']; // Gediz ve Güllük lagünlerinin yakını
export const kerterizler = (id) => (YER[id] ?? []).map(([ad, tur, a, m]) => { const [x, z] = yonde(a, m); return { ad, tur, x, z }; });

// adanın o noktadaki yüksekliği: küre ağının açı dilimi bulunur, halkalar arasında orantılanır
function zemin(ada, X, Z) {
  const p = ada.geometry.attributes.position, { widthSegments: W, heightSegments: H } = ada.geometry.parameters, x = X - ada.position.x, z = Z - ada.position.z, d = Math.hypot(x, z);
  let a = Math.atan2(z, -x); if (a < 0) a += Math.PI * 2; const s = Math.round(a / (Math.PI * 2) * W); let oy = p.getY(s), od = 0;
  for (let i = 0; i <= H; i++) { const k = i * (W + 1) + s, r = Math.hypot(p.getX(k), p.getZ(k)), y = p.getY(k); if (r >= d) return oy + (y - oy) * (d - od) / Math.max(1e-6, r - od); oy = y; od = r; }
  return -9;
}

export function yapilarKur(id, g, adalar) {
  const zar = rasgele([...id].reduce((t, k) => t * 33 + k.charCodeAt(0), 5) >>> 0), arasi = (a, b) => a + zar() * (b - a), pencere = [], isik = [], engel = [], carklar = [], canli = new THREE.Group();
  const malz = new Map(), mat = (r) => malz.get(r) ?? malz.set(r, new THREE.MeshStandardMaterial({ color: r, roughness: 0.8 })).get(r);
  const yuk = (x, z) => Math.max(...adalar.map((a) => zemin(a, x, z)));
  // denizden görünen yer: kıyıdan içeri ilk uygun yükseklik; sirt: ufuk çizgisini çizen nokta (arkasında kalıp gizlenmez)
  function yamac(a, m, enAz, enCok) { for (let u = Math.max(60, m - 70); u < m + 110; u += 1.5) { const [x, z] = yonde(a, u), y = yuk(x, z); if (y >= enAz) return y <= enCok * 1.6 ? [x, y, z] : null; } return null; }
  function sirt(a, m) { let iyi = null, en = 0.03; for (let u = Math.max(60, m - 90); u < m + 160; u += 3) { const [x, z] = yonde(a, u), y = yuk(x, z), e = (y - 2) / u; if (y > 5 && e > en) { en = e; iyi = [x, y, z]; } } return iyi; }
  function grup(x, y, z, don = 0, olc = 1) { const k = new THREE.Group(); k.position.set(x, y, z); k.rotation.y = Math.atan2(-x, -z) + don; k.scale.setScalar(olc); g.add(k); return k; }
  const koy = (k, geo, renk, x, y, z, rx = 0, ry = 0, rz = 0) => { const n = new THREE.Mesh(geo, mat(renk)); n.position.set(x, y, z); n.rotation.set(rx, ry, rz); k.add(n); return n; };
  const kutu = (w, h, d) => new THREE.BoxGeometry(w, h, d), boru = (a, b, h, n = 10) => new THREE.CylinderGeometry(a, b, h, n), koni = (a, h, n = 10) => new THREE.ConeGeometry(a, h, n);
  const lamba = (k, x, y, z) => { k.updateMatrixWorld(true); const v = new THREE.Vector3(x, y, z).applyMatrix4(k.matrix); pencere.push(v.x, v.y, v.z); };

  // rüzgâr gülleri: sırt boyunca dizili, direği 62 m, kanadı 34 m; pervane yüzünü rüzgâra (batıya) verir, tarla olarak en çok 45 derece sapar
  const uyariM = new THREE.MeshBasicMaterial({ color: 0xff3a2c, fog: false, toneMapped: false }); uyariM.visible = false;
  let kanatG = null, golG = null, kanatM = null;
  function kanatlar() { // üç kanat tek ağ: kökte yuvarlak, ortada geniş, uçta ince ve burkuk
    const P = [], I = [], K = [[1, 0.75, 0.75, 0.5], [4, 1, 0.6, 0.45], [8, 1.75, 0.4, 0.32], [16, 1.35, 0.26, 0.16], [25, 0.9, 0.15, 0.06], [32, 0.5, 0.08, 0.01], [34, 0.12, 0.03, 0]];
    for (let n = 0; n < 3; n++) { const A = n * Math.PI * 2 / 3, ca = Math.cos(A), sa = Math.sin(A), o = P.length / 3;
      for (const [r, g, k, b] of K) for (const [u, v] of [[-0.35, 0], [0, k], [0.65 + g * 0.3, 0], [0, -k]]) { const x = u * g * 1.3 * Math.cos(b) - v * Math.sin(b), z = u * g * 1.3 * Math.sin(b) + v * Math.cos(b); P.push(x * ca - r * sa, x * sa + r * ca, z); }
      for (let i = 0; i < K.length - 1; i++) for (let j = 0; j < 4; j++) { const p = o + i * 4 + j, q = o + i * 4 + (j + 1) % 4; I.push(p, q, p + 4, q, q + 4, p + 4); } }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); q.computeVertexNormals(); return q;
  }
  // kulenin ayağı adanın çizilen yüzeyine oturur: p[1] ortadaki, p[3] çevredeki en alçak yer
  const isin = new THREE.Raycaster(), yuzey = (x, z) => { isin.set(new THREE.Vector3(x, 300, z), new THREE.Vector3(0, -1, 0)); return Math.max(-9, ...adalar.map((a) => isin.intersectObject(a, false)[0]?.point.y ?? -9)); };
  const otur = (p) => { for (const a of adalar) a.updateMatrixWorld(true); p[1] = yuzey(p[0], p[2]); p[3] = Math.min(p[1], ...[[3, 0], [-3, 0], [0, 3], [0, -3]].map(([i, j]) => yuzey(p[0] + i, p[2] + j))); };
  function gulTarlasi(a0, m) {
    const ruz = Math.atan2(-1, 0), [bx, bz] = yonde(a0, -1); let f = Math.atan2(bx, bz) - ruz; f = ((f + Math.PI / 2) % Math.PI + Math.PI) % Math.PI - Math.PI / 2; const yuz = ruz + Math.max(-0.78, Math.min(0.78, f)), yer = [];
    const ara = m < 300 ? 34 : 56; for (let i = 0; i < 37 && yer.length < 5; i++) { const p = sirt(a0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 9 * 57.3 / Math.max(140, m), m); if (p) otur(p); if (p && p[1] > 16 && p[1] - p[3] < 6 && yer.every((q) => Math.hypot(q[0] - p[0], q[2] - p[2]) > ara)) yer.push(p); }
    kanatG ??= kanatlar(); golG ??= new THREE.SphereGeometry(1.5, 12, 9).scale(1, 1, 1.35); kanatM ??= new THREE.MeshStandardMaterial({ color: 0xf4f6f7, roughness: 0.55, side: THREE.DoubleSide });
    yer.forEach(([x, y, z, alt], i) => {
      const olc = Math.min(1, Math.max(0.6, Math.hypot(x, z) / 330)) * (0.95 + zar() * 0.1), k = grup(x, y - 1.5, z, 0, olc); k.rotation.y = yuz;
      koy(k, boru(1.15, 2.1, 62, 16), 0xf1f4f5, 0, 31, 0); const kok = (y - alt) / olc + 3; koy(k, boru(2.12, 2.3, 3 + kok, 16), 0xb9c2c6, 0, 1.4 - kok / 2, 0); koy(k, kutu(3, 3.2, 9), 0xeef1f3, 0, 63, -1.2); koy(k, boru(1.3, 1.5, 1.6, 12), 0xdfe5e8, 0, 63, 4, Math.PI / 2);
      const c = new THREE.Group(); c.position.set(0, 63, 5.6); c.add(new THREE.Mesh(kanatG, kanatM), new THREE.Mesh(golG, kanatM)); c.rotation.z = zar() * 6.28;
      const l = new THREE.Mesh(new THREE.SphereGeometry(1.4, 8, 6), uyariM); l.position.set(0, 65.8, -3.5);
      const tut = new THREE.Group(); tut.position.copy(k.position); tut.rotation.copy(k.rotation); tut.scale.copy(k.scale); tut.add(c, l); canli.add(tut); carklar.push([c, 0.95 + i % 3 * 0.05]);
    });
  }
  function fener(x, y, z) {
    const k = grup(x, y, z, 0, 1.3); koy(k, boru(2.6, 3, 5, 12), 0xb9a98c, 0, -1.6, 0);
    for (let i = 0; i < 5; i++) koy(k, boru(1.45 - i * 0.12, 1.57 - i * 0.12, 2.4, 16), i % 2 ? 0xc8392b : 0xf6f4ee, 0, 2 + i * 2.4, 0);
    koy(k, boru(1.6, 1.3, 0.35, 16), 0x3a4b55, 0, 13, 0); koy(k, boru(0.75, 0.75, 1.5, 12), 0xfff2c4, 0, 13.9, 0); koy(k, koni(1.15, 1.1, 12), 0xc8392b, 0, 15.2, 0); koy(k, kutu(4, 6.6, 3.4), 0xf3eee1, 3.4, 0, -0.6); koy(k, koni(0.75, 1.3, 4).rotateY(Math.PI / 4), 0xb5563a, 3.4, 3.95, -0.6).scale.set(4.2, 1, 3.6); koy(k, kutu(0.7, 0.9, 0.08), 0x33424c, 3.4, 1.9, 1.12); lamba(k, 3.4, 1.9, 1.3);
    k.updateMatrixWorld(true); const v = new THREE.Vector3(0, 13.9, 0).applyMatrix4(k.matrix); isik.push([v.x, v.y, v.z, 0xfff0c8]);
  }
  for (const [, tur, a, m] of YER[id] ?? []) {
    if (tur === 'gul') gulTarlasi(a, m); else { const p = yamac(a, m, 2.5, 9); if (p) fener(...p); }
  }

  // flamingo katarı: çok seyrek; lagün yakınındaki meralarda, sabah ya da akşamüstü, bir buçuk dakikada göğü geçer
  const suru = new THREE.Group(), kanat = []; suru.visible = false; canli.add(suru);
  { const P = 0xf59ab0, K = 0x2a1c22, govde = [], ek = (geo, x, y, z, rx = 0) => { geo.rotateX(rx); geo.translate(x, y, z); govde.push(geo); };
    const kan = (s) => { const b = new THREE.BufferGeometry(), v = [], r = [], c = new THREE.Color(), u = (x, z, h) => { v.push(s * x, 0, z); c.setHex(h); r.push(c.r, c.g, c.b); }; for (const [[a1, a2], [b1, b2], h1, h2] of [[[0, -0.22], [0, 0.22], P, 0xf7b4c2], [[0.45, -0.24], [0.45, 0.2], 0xe8506e, K], [[0.8, -0.14], [0.8, 0.16], K, K]].slice(0, 3)) { u(a1, a2, h1); u(b1, b2, h2); } b.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); b.setAttribute('color', new THREE.Float32BufferAttribute(r, 3)); b.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4]); b.computeVertexNormals(); return b; };
    const kg = [kan(1), kan(-1)], km = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9, emissive: 0x5a1a2c }), pm = [P, 0xf7b4c2].map((r) => new THREE.MeshStandardMaterial({ color: r, roughness: 0.9, emissive: 0x7a3546 }));
    ek(new THREE.SphereGeometry(0.17, 8, 6).scale(0.8, 0.8, 1.7), 0, 0, 0); ek(boru(0.035, 0.05, 0.75, 6), 0, 0.02, -0.6, Math.PI / 2); ek(new THREE.SphereGeometry(0.07, 7, 5), 0, 0.02, -1); ek(boru(0.018, 0.022, 0.85, 5), 0, -0.03, 0.66, Math.PI / 2);
    for (let i = 0; i < 11; i++) { const b = new THREE.Group(); for (const q of govde) b.add(new THREE.Mesh(q.clone(), pm[i % 3 ? 0 : 1])); const gaga = new THREE.Mesh(boru(0.012, 0.03, 0.16, 5), mat(K)); gaga.position.set(0, -0.04, -1.1); gaga.rotation.x = 2.1; b.add(gaga); birlestir(b); const kl = kg.map((q) => { const w = new THREE.Mesh(q, km); b.add(w); return w; }); b.position.set((i % 2 ? 1 : -1) * Math.ceil(i / 2) * 1.5, 0, Math.ceil(i / 2) * 1.7); b.scale.setScalar(1.35); suru.add(b); kanat.push([b, kl, i * 0.7]); } }

  const SLOT = 2400, GEC = 95, R = 210; let sonT = 0, devir = -1;
  function guncelle(t, { gunduz, yagmur = 0, ruzgar = 0.5, kacin = [] }) {
    const s = Date.now() / 1000 + (api.kay ?? 0);
    const kn = 3 + ruzgar * 17, dt = Math.min(0.1, Math.max(0, t - sonT)); sonT = t;
    if (carklar.length) { // rüzgâr gülü 6 kn altında durur, 20 kn'de dakikada 15 tur döner; ağır pervane yavaş hızlanır
      const hedef = kn < 6 ? 0 : Math.min(15, 5 + (kn - 6) * 0.72) * Math.PI / 30; devir = devir < 0 ? hedef : devir + (hedef - devir) * Math.min(1, dt / 5);
      for (const [c, h] of carklar) c.rotation.z -= devir * h * dt;
      uyariM.visible = !gunduz && t % 3 < 1.4;
    }
    const saat = oyunSaati();
    const n = Math.floor(s / SLOT), g2 = s - n * SLOT - 40; suru.visible = g2 >= 0 && g2 < GEC && (!!api.kay || (gunduz && yagmur < 0.2 && FLAMINGO.includes(id) && (saat < 10 || saat > 17) && slot(n + 0.9) < 0.6));
    if (suru.visible) { const a = slot(n) * Math.PI * 2, yan = (slot(n + 0.5) - 0.5) * 90 + (slot(n + 0.5) > 0.5 ? 25 : -25), d = (g2 / GEC * 2 - 1) * R, dx = Math.sin(a), dz = -Math.cos(a); suru.position.set(dx * d - dz * yan, 24 + slot(n + 0.3) * 9 + Math.sin(s * 0.3) * 1.5, dz * d + dx * yan); suru.rotation.y = -a; for (const [b, kl, f] of kanat) { const c = Math.sin(s * 5.2 + f) * 0.5 + 0.08; kl[0].rotation.z = c; kl[1].rotation.z = -c; b.position.y = Math.sin(s * 0.8 + f) * 0.25; } }
  }
  const api = { canli, pencere, isik, engel, guncelle, kay: 0, get gul() { return { n: carklar.length, devir }; }, get flamingo() { return suru.visible ? suru.position : null; } };
  return api;
}
