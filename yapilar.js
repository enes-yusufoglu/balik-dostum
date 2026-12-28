// Kıyıdaki yapılar: rüzgâr gülleri, taş köy, cami, fener, kale, tapınak, kumsal; gökte flamingo katarı, suda uçurtma sörfü.
// Yerler meraya göre sabit, hareketler saatten çıkar: teknedeki herkes aynı anda aynı şeyi görür.
import * as THREE from 'three';
import { birlestir } from './birlestir.js';
import { oyunSaati } from './saat.js';

const yonde = (d, m) => [Math.sin(d * Math.PI / 180) * m, -Math.cos(d * Math.PI / 180) * m];
const rasgele = (t) => () => { t = (t * 1664525 + 1013904223) >>> 0; return t / 4294967296; };
const slot = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
// [ad, tür, yön, uzaklık, ...]; hepsi var olan adaların üstünde: yeni engel çıkmaz
const YER = {
  foca: [['Foça', 'koy', -120, 172, 30], ['Rüzgâr gülleri', 'gul', 24, 208], ['Fener', 'fener', -42, 134], ['Kumsal', 'kumsal', 95, 215]],
  tasburun: [['Rüzgâr gülleri', 'gul', -84, 82], ['Taş köy', 'koy', 72, 190, 22], ['Fener', 'fener', -128, 112]],
  kazikli: [['Balıkçı köyü', 'koy', 70, 268, 26], ['Fener', 'fener', -70, 236], ['Rüzgâr gülleri', 'gul', 4, 362]],
  didim: [['Didim', 'koy', 160, 236, 30], ['Apollon Tapınağı', 'tapinak', -101, 330], ['Rüzgâr gülleri', 'gul', 47, 420], ['Kumsal', 'kumsal', 183, 236]],
  bodrum: [['Bodrum Kalesi', 'kale', 76, 304], ['Bodrum', 'koy', 84, 310, 26], ['Rüzgâr gülleri', 'gul', -20, 416], ['Fener', 'fener', -140, 232]],
};
const SORF = { foca: [95, 165], didim: [187, 168] }; // uçurtma sörfünün gidip geldiği yer: kumsalın önü
const FLAMINGO = ['foca', 'kazikli']; // Gediz ve Güllük lagünlerinin yakını
export const kerterizler = (id) => (YER[id] ?? []).filter((y) => y[1] !== 'kumsal').map(([ad, tur, a, m]) => { const [x, z] = yonde(a, m); return { ad, tur, x, z }; });

// adanın o noktadaki yüksekliği: küre ağının açı dilimi bulunur, halkalar arasında orantılanır
function zemin(ada, X, Z) {
  const p = ada.geometry.attributes.position, { widthSegments: W, heightSegments: H } = ada.geometry.parameters, x = X - ada.position.x, z = Z - ada.position.z, d = Math.hypot(x, z);
  let a = Math.atan2(z, -x); if (a < 0) a += Math.PI * 2; const s = Math.round(a / (Math.PI * 2) * W); let oy = p.getY(s), od = 0;
  for (let i = 0; i <= H; i++) { const k = i * (W + 1) + s, r = Math.hypot(p.getX(k), p.getZ(k)), y = p.getY(k); if (r >= d) return oy + (y - oy) * (d - od) / Math.max(1e-6, r - od); oy = y; od = r; }
  return -9;
}

let bayrakDoku = null;
function bayrak() {
  if (bayrakDoku) return bayrakDoku; const c = document.createElement('canvas'); c.width = 192; c.height = 128; const x = c.getContext('2d'), d = (r, a, b, k) => { x.fillStyle = r; x.beginPath(); x.arc(a, b, k, 0, 7); x.fill(); };
  x.fillStyle = '#e30a17'; x.fillRect(0, 0, 192, 128); d('#fff', 64, 64, 32); d('#e30a17', 72, 64, 25.6); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 5, r = i % 2 ? 6.1 : 16; x.lineTo(107 + Math.cos(a) * r, 64 + Math.sin(a) * r); } x.fill();
  bayrakDoku = new THREE.CanvasTexture(c); bayrakDoku.colorSpace = THREE.SRGBColorSpace; return bayrakDoku;
}

export function yapilarKur(id, g, adalar, detay) {
  const zar = rasgele([...id].reduce((t, k) => t * 33 + k.charCodeAt(0), 5) >>> 0), arasi = (a, b) => a + zar() * (b - a), pencere = [], isik = [], dolu = [], engel = [], carklar = [], canli = new THREE.Group();
  const malz = new Map(), mat = (r) => malz.get(r) ?? malz.set(r, new THREE.MeshStandardMaterial({ color: r, roughness: 0.8 })).get(r);
  const yuk = (x, z) => Math.max(...adalar.map((a) => zemin(a, x, z)));
  // denizden görünen yer: kıyıdan içeri ilk uygun yükseklik; sirt: ufuk çizgisini çizen nokta (arkasında kalıp gizlenmez)
  function yamac(a, m, enAz, enCok) { for (let u = Math.max(60, m - 70); u < m + 110; u += 1.5) { const [x, z] = yonde(a, u), y = yuk(x, z); if (y >= enAz) return y <= enCok * 1.6 ? [x, y, z] : null; } return null; }
  function sirt(a, m) { let iyi = null, en = 0.03; for (let u = Math.max(60, m - 90); u < m + 160; u += 3) { const [x, z] = yonde(a, u), y = yuk(x, z), e = (y - 2) / u; if (y > 5 && e > en) { en = e; iyi = [x, y, z]; } } return iyi; }
  function grup(x, y, z, don = 0, olc = 1) { const k = new THREE.Group(); k.position.set(x, y, z); k.rotation.y = Math.atan2(-x, -z) + don; k.scale.setScalar(olc); g.add(k); return k; }
  const koy = (k, geo, renk, x, y, z, rx = 0, ry = 0, rz = 0) => { const n = new THREE.Mesh(geo, mat(renk)); n.position.set(x, y, z); n.rotation.set(rx, ry, rz); k.add(n); return n; };
  const kutu = (w, h, d) => new THREE.BoxGeometry(w, h, d), boru = (a, b, h, n = 10) => new THREE.CylinderGeometry(a, b, h, n), koni = (a, h, n = 10) => new THREE.ConeGeometry(a, h, n);
  const lamba = (k, x, y, z) => { k.updateMatrixWorld(true); const v = new THREE.Vector3(x, y, z).applyMatrix4(k.matrix); pencere.push(v.x, v.y, v.z); };

  const servi = (x, y, z, b) => { const k = grup(x, y, z); koy(k, boru(0.12, 0.16, b * 0.3, 5), 0x6b4a2f, 0, b * 0.1, 0); koy(k, koni(b * 0.15, b, 7), 0x2f4a2a, 0, b * 0.62, 0); };
  function ev(x, y, z, tur) { // tas: taş duvar kiremit çatı; beyaz: düz dam, mavi kepenk
    const w = arasi(4, 6.5), d = arasi(4, 5.5), kat = zar() < 0.4 ? 2 : 1, h = kat * 2.9, k = grup(x, y, z, arasi(-0.35, 0.35), 1.15), beyaz = tur === 'beyaz' || zar() < 0.35;
    const duvar = beyaz ? [0xf6f3ea, 0xefe9db, 0xfbfaf6][Math.floor(zar() * 3)] : [0xcbb592, 0xbfa57f, 0xd8c6a4][Math.floor(zar() * 3)], kepenk = beyaz ? [0x2f6fa8, 0x2f6fa8, 0x3f8f8a][Math.floor(zar() * 3)] : [0x3d6b52, 0x7a4a2c, 0x2f6fa8][Math.floor(zar() * 3)];
    koy(k, kutu(w, h + 0.5, d), duvar, 0, h / 2 - 0.25, 0); koy(k, kutu(w + 0.7, 7, d + 0.9), [0xa8997c, 0xb3a486, 0x9d8f74][Math.abs(Math.floor(x * 7)) % 3], 0, -3.62, 0.1); // yamaçta taş istinat
    if (beyaz && zar() < 0.75) { koy(k, kutu(w + 0.25, 0.35, d + 0.25), duvar, 0, h + 0.1, 0); koy(k, kutu(0.7, 0.9, 0.7), duvar, w * 0.3, h + 0.7, -d * 0.25); }
    else { const c = koy(k, koni(0.75, 1.7, 4), 0xb5563a, 0, h + 0.85, 0, 0, Math.PI / 4); c.scale.set(w * 1.02, 1, d * 1.02); c.rotation.set(0, 0, 0); c.geometry.rotateY(Math.PI / 4); }
    for (let f = 0; f < kat; f++) for (const s of [-1, 1]) {
      const px = s * w * 0.28, py = f * 2.9 + 1.6; if (!f && s < 0) { koy(k, kutu(1.05, 2.1, 0.1), kepenk, px, 1.05, d / 2 + 0.02); continue; }
      koy(k, kutu(0.8, 1.15, 0.06), 0x33424c, px, py, d / 2 + 0.02); for (const q of [-1, 1]) koy(k, kutu(0.36, 1.2, 0.1), kepenk, px + q * 0.6, py, d / 2 + 0.05);
      if (zar() < 0.6) lamba(k, px, py, d / 2 + 0.3);
    }
    if (beyaz && zar() < 0.4) for (let i = 0; i < 5; i++) koy(k, new THREE.IcosahedronGeometry(arasi(0.35, 0.6), 0), 0xc2337a, -w * 0.45 + arasi(-0.3, 0.5), 2 + arasi(-0.5, 0.7), d / 2 + 0.25); // begonvil
  }
  function cami(x, y, z) {
    const k = grup(x, y, z, 0.2, 1.25), tas = 0xe9e2d0, kursun = 0x7f929b;
    koy(k, kutu(9, 9, 9), tas, 0, 0.8, 0); koy(k, kutu(17, 7, 13.5), 0xa8997c, 1.4, -3.4, 1.6); // avlu ve istinat duvarı
    koy(k, kutu(9.5, 0.4, 9.5), 0xd6cdb8, 0, 5.4, 0); koy(k, boru(3.7, 3.9, 1.3, 16), tas, 0, 6.2, 0); koy(k, new THREE.SphereGeometry(3.7, 18, 9, 0, 6.2832, 0, Math.PI / 2), kursun, 0, 6.8, 0); koy(k, koni(0.14, 1.2, 6), 0xe2b64a, 0, 11, 0);
    for (const s of [-1, 0, 1]) { koy(k, new THREE.SphereGeometry(1.35, 10, 6, 0, 6.2832, 0, Math.PI / 2), kursun, s * 3, 3.6, 6.1); koy(k, boru(0.16, 0.18, 7, 6), tas, s * 3 - 1.4, 0, 7.2); koy(k, kutu(0.9, 1.9, 0.08), 0x3a4b55, s * 2.7, 2.6, 4.54); }
    koy(k, kutu(9, 0.35, 3), tas, 0, 3.5, 6); koy(k, kutu(2, 12, 2), tas, 6.2, 0, 1); koy(k, boru(0.75, 0.85, 12, 12), tas, 6.2, 11.5, 1); koy(k, boru(1.3, 0.8, 0.9, 12), 0xd6cdb8, 6.2, 17.3, 1); koy(k, boru(0.62, 0.66, 3.4, 12), tas, 6.2, 19.2, 1); koy(k, koni(0.9, 4, 12), kursun, 6.2, 22.8, 1);
    lamba(k, 6.2, 17.9, 2.4); lamba(k, 0, 2.6, 7.4);
  }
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
  function kale(x, y, z) { // dört kuleli, sancaklı kıyı kalesi
    const k = grup(x, y, z, 0, 1.5), t = 0xc2ab82, k2 = 0xb39b73, dis = (w, X, Y, Z, ry = 0) => { for (let i = 0; i < w / 1.5; i++) { const o = -w / 2 + 0.75 + i * 1.5; koy(k, kutu(0.8, 0.8, 0.8), t, X + Math.cos(ry) * o, Y, Z - Math.sin(ry) * o); } };
    koy(k, kutu(30, 14, 2), t, 0, 0, 9); dis(30, 0, 7.4, 9.5); for (const s of [-1, 1]) { koy(k, kutu(2, 14, 18), t, s * 14, 0, 0); koy(k, boru(3, 3.5, 18, 12), k2, s * 15, 0.5, 9); for (let i = 0; i < 9; i++) koy(k, kutu(0.8, 0.9, 0.8), k2, s * 15 + Math.cos(i / 9 * 6.283) * 2.6, 9.9, 9 + Math.sin(i / 9 * 6.283) * 2.6); lamba(k, s * 9, 3, 10.4); }
    koy(k, kutu(7.5, 24, 7.5), t, -5, 1.5, -3); koy(k, kutu(6.5, 20, 6.5), k2, 5.5, 1.2, -4); for (const [X, Z, w, Y] of [[-5, 0.4, 7.5, 13.9], [5.5, -1, 6.5, 11.6]]) dis(w, X, Y, Z);
    for (const [X, Y] of [[-5, 9], [-5, 4.5], [5.5, 7]]) { koy(k, kutu(0.7, 1.7, 0.2), 0x3b3227, X, Y, X < 0 ? 0.8 : -0.72); lamba(k, X, Y, 1.4); } koy(k, kutu(3, 4.2, 0.3), 0x4a3826, 0, 2, 10.05);
    koy(k, boru(0.1, 0.12, 8, 6), 0xdedede, -5, 17.4, -3); const b = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.8, 6, 1).translate(2.1, 0, 0), new THREE.MeshStandardMaterial({ map: bayrak(), side: THREE.DoubleSide, roughness: 0.9 })); const tut = new THREE.Group(); tut.position.copy(k.position); tut.rotation.copy(k.rotation); tut.scale.copy(k.scale); b.position.set(-4.9, 19.8, -3); tut.add(b); canli.add(tut); canli.userData.bayrak = b;
  }
  function tapinak(x, y, z) { // Apollon: basamaklı taban, kimi yıkık sütunlar
    const k = grup(x, y, z, 0.3, 1.7), t = 0xded2b8; for (let i = 0; i < 3; i++) koy(k, kutu(30 - i * 1.6, i ? 0.7 : 5, 15 - i * 1.6), i % 2 ? 0xcfc2a5 : t, 0, i ? i * 0.7 : -2.1, 0).material = mat(i ? (i % 2 ? 0xcfc2a5 : t) : 0xa39a78);
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const tam = zar() < (s > 0 ? 0.62 : 0.8), h = tam ? 9 : arasi(1.2, 5), X = -12 + i * 3, Z = s * 5; koy(k, boru(0.62, 0.78, h, 12), t, X, 1.8 + h / 2, Z); koy(k, boru(0.95, 0.95, 0.4, 12), 0xcfc2a5, X, 2, Z); if (tam) { koy(k, kutu(1.9, 0.6, 1.9), 0xcfc2a5, X, 11, Z); if (i < 8 && zar() < 0.55) koy(k, kutu(3.2, 0.9, 1.5), t, X + 1.5, 11.75, Z); } }
    for (let i = 0; i < 8; i++) koy(k, boru(0.7, 0.7, 1, 10), t, arasi(-13, 13), 2.4, arasi(-3, 3), Math.PI / 2, 0, arasi(0, 3)); lamba(k, -8, 3, 7); lamba(k, 0, 3, 7); lamba(k, 8, 3, 7);
  }
  function kumsal(a, m) { // renkli şemsiyeler, şezlonglar
    let n = 0; const R = [0xe4573d, 0xf2c23c, 0x2f86c1, 0xffffff, 0x3aa08a]; for (let i = 0; i < 40 && n < 15; i++) { const p = yamac(a + (i - 20) * 0.7, m, 0.5, 2.4); if (!p) continue; n++; const k = grup(p[0], p[1], p[2], arasi(-0.4, 0.4), 1.2); koy(k, boru(0.05, 0.05, 2.6, 5), 0xd8d2c4, 0, 1.2, 0); koy(k, koni(1.5, 0.65, 8), R[n % 5], 0, 2.6, 0); for (const s of [-1, 1]) { koy(k, kutu(0.6, 0.14, 1.7), 0xf4efe2, s * 0.75, 0.35, 0.2); koy(k, kutu(0.6, 0.12, 0.7), 0xf4efe2, s * 0.75, 0.6, -0.8, 0.7); } }
  }

  for (const [, tur, a, m, n] of YER[id] ?? []) {
    if (tur === 'gul') gulTarlasi(a, m);
    else if (tur === 'fener') { const p = yamac(a, m, 2.5, 9); if (p) fener(...p); }
    else if (tur === 'kale') { const p = yamac(a, m, 4, 9); if (p) { kale(...p); dolu.push([p[0], p[2], 30]); engel.push([p[0], p[2], 26]); } }
    else if (tur === 'tapinak') { const p = yamac(a, m, 13, 24); if (p) { const u = Math.hypot(p[0], p[2]), on = (s) => yuk(p[0] * (1 - 13 / u) - p[2] / u * s, p[2] * (1 - 13 / u) + p[0] / u * s); tapinak(p[0], Math.min(p[1], Math.max(5, (on(-22) + on(0) + on(22)) / 3 + 3)), p[2]); dolu.push([p[0], p[2], 30]); } }
    else if (tur === 'kumsal') kumsal(a, m);
    else { // köy: yamaca sıra sıra; ortada cami, aralarda servi
      const c = yamac(a, m, 4, 8), uzakMi = (x, z, d) => dolu.every((q) => Math.hypot(q[0] - x, q[1] - z) > d + q[2]); if (c) { cami(...c); dolu.push([c[0], c[2], 9]); }
      for (let i = 0, k = 0; i < n * 9 && k < n * detay * 0.5; i++) { const [x, z] = yonde(a + (zar() + zar() - 1) * 26 * 170 / m, m + arasi(-22, 45)), y = yuk(x, z); if (y < 2.2 || y > 28 || !uzakMi(x, z, 4.6)) continue; k++; dolu.push([x, z, 4.6]); if (zar() < 0.17) servi(x, y, z, arasi(6, 10)); else ev(x, y, z, id === 'bodrum' || id === 'didim' ? 'beyaz' : 'tas'); }
    }
  }

  // uçurtma sörfü: rüzgâr altında gidip gelen iki sörfçü
  const sorf = [];
  if (SORF[id]) for (let i = 0; i < 2; i++) {
    const s = new THREE.Group(), kisi = new THREE.Group(), renk = [[0xff5a3c, 0xffd23c], [0x27b3c9, 0xffffff]][i];
    const m = (geo, r, x, y, z, rx = 0, rz = 0) => { const q = new THREE.Mesh(geo, mat(r)); q.position.set(x, y, z); q.rotation.set(rx, 0, rz); kisi.add(q); };
    m(kutu(1.5, 0.06, 0.42), 0xf4f4f4, 0, 0.1, 0); m(new THREE.CapsuleGeometry(0.13, 0.75, 3, 8), 0x1d2b36, 0, 0.62, 0.12, 0.2); m(new THREE.CapsuleGeometry(0.19, 0.42, 3, 8), renk[0], 0, 1.24, 0.34, 0.5); m(new THREE.SphereGeometry(0.13, 10, 8), 0xb98262, 0, 1.68, 0.5); m(new THREE.CapsuleGeometry(0.05, 0.5, 3, 6), 0xb98262, 0, 1.42, 0.02, 1.2);
    birlestir(kisi); const N = 14, yer = [], ren = [], c = new THREE.Color(), sira = []; // hilal uçurtma
    for (let k = 0; k <= N; k++) { const f = (k / N - 0.5) * 2.3, w = 0.35 + Math.cos(f * 1.25) * 0.9; for (const q of [-1, 1]) { yer.push(Math.sin(f) * 3.6, Math.cos(f) * 2.4, q * w * 0.75 - Math.abs(f) * 0.35); c.setHex(Math.floor(k / 3) % 2 ? renk[1] : renk[0]); ren.push(c.r, c.g, c.b); } if (k < N) { const o = k * 2; sira.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
    const kg = new THREE.BufferGeometry(); kg.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3)); kg.setAttribute('color', new THREE.Float32BufferAttribute(ren, 3)); kg.setIndex(sira); kg.computeVertexNormals();
    const kite = new THREE.Mesh(kg, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 })), ig = new THREE.BufferGeometry(); ig.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3));
    const ip = new THREE.LineSegments(ig, new THREE.LineBasicMaterial({ color: 0xf4f4f4, transparent: true, opacity: 0.55 })); ip.frustumCulled = false; s.add(kisi, kite, ip); canli.add(s);
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute([0.5, 0, 0, -4.5, 0, 0.9, -3.2, 0, 0, -4.5, 0, -0.9], 3)); wg.setIndex([0, 2, 1, 0, 3, 2]); wg.computeVertexNormals();
    const kopuk = new THREE.Mesh(wg, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide })); kopuk.position.y = 0.05; kisi.add(kopuk); s.visible = false; sorf.push({ s, kisi, kite, ig, kopuk, i, v: 0 });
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
    if (canli.userData.bayrak) { const p = canli.userData.bayrak.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 1.8 - t * 5) * 0.09 * p.getX(i)); p.needsUpdate = true; }
    const saat = oyunSaati(), dl = Math.floor(s / 1500), gelen = slot(dl + 0.7) < 0.5 && s % 1500 < 420; // sörfçü: 25 dakikada bir şans, 7 dakika
    for (const q of sorf) { // yalnız gündüz ve sert rüzgârda: 13 kn'den sonra biri, 17 kn'den sonra ikincisi; kumsaldan çıkar, kumsala döner
      const { s: gr, kisi, kite, ig, kopuk, i } = q, cikar = api.sorfDene || (gelen && saat > 10 && saat < 19 && yagmur < 0.1 && kn > (i ? 17 : 13)); q.v = Math.min(1, Math.max(0, q.v + (cikar ? dt : -dt) / 25));
      gr.visible = q.v > 0; if (!q.v) continue; const [a, m] = SORF[id], [ox, oz] = yonde(a, m - i * 16 + (1 - q.v) ** 2 * 36), u = Math.hypot(ox, oz), tx = -oz / u, tz = ox / u, T = 46 + i * 9, f = (s % (T * 1000)) / T + i * 0.4, w = Math.sin(f * Math.PI * 2), yon = Math.cos(f * Math.PI * 2), yer = [ox + tx * w * 52, oz + tz * w * 52];
      for (const b of kacin) { const dx = yer[0] - b.x, dz = yer[1] - b.z, d = Math.hypot(dx, dz) || 1, pay = 24; if (d < pay) { yer[0] += dx / d * (pay - d); yer[1] += dz / d * (pay - d); } } // teknelerin içinden geçmez
      const [x, z] = yer;
      const zip = Math.max(0, Math.sin(s * 0.42 + i * 2.1) - 0.93) * 40, y = zip * 1.1 + Math.sin(s * 1.7 + i) * 0.06; kisi.position.set(x, y, z); kisi.rotation.set(0, Math.atan2(-tz, tx) + (yon < 0 ? Math.PI : 0), 0); const eg = Math.min(1, Math.abs(yon) * 1.6), yn = Math.sign(yon) * eg;
      const kx = x + tx * yn * 7 - ox / u * 12, kz = z + tz * yn * 7 - oz / u * 12, ky = y + 15 + Math.sin(s * 0.9 + i) * 1.2; kite.position.set(kx, ky, kz); kite.rotation.set(0.35, Math.atan2(kx - x, kz - z), -yn * 0.5, 'YXZ');
      const p = ig.attributes.position, uc = (k, q) => { const v = new THREE.Vector3(q * 3.2, 0.7, 0).applyEuler(kite.rotation).add(kite.position); p.setXYZ(k, v.x, v.y, v.z); }; p.setXYZ(0, x, y + 1.4, z); uc(1, -1); p.setXYZ(2, x, y + 1.4, z); uc(3, 1); p.needsUpdate = true;
      kopuk.visible = zip < 0.1; kopuk.scale.set(0.3 + eg * 1.1, 1, 0.6 + eg * 0.5);
    }
    const n = Math.floor(s / SLOT), g2 = s - n * SLOT - 40; suru.visible = g2 >= 0 && g2 < GEC && (!!api.kay || (gunduz && yagmur < 0.2 && FLAMINGO.includes(id) && (saat < 10 || saat > 17) && slot(n + 0.9) < 0.6));
    if (suru.visible) { const a = slot(n) * Math.PI * 2, yan = (slot(n + 0.5) - 0.5) * 90 + (slot(n + 0.5) > 0.5 ? 25 : -25), d = (g2 / GEC * 2 - 1) * R, dx = Math.sin(a), dz = -Math.cos(a); suru.position.set(dx * d - dz * yan, 24 + slot(n + 0.3) * 9 + Math.sin(s * 0.3) * 1.5, dz * d + dx * yan); suru.rotation.y = -a; for (const [b, kl, f] of kanat) { const c = Math.sin(s * 5.2 + f) * 0.5 + 0.08; kl[0].rotation.z = c; kl[1].rotation.z = -c; b.position.y = Math.sin(s * 0.8 + f) * 0.25; } }
  }
  const api = { canli, pencere, isik, engel, guncelle, kay: 0, sorfDene: false, get gul() { return { n: carklar.length, devir }; }, get flamingo() { return suru.visible ? suru.position : null; } };
  return api;
}
