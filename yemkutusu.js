// Herkesin kendi yem kutusu: masada durur, kapağında adı yazar. Kendi kutumuzun başına gelince kapak açılır, bölmeden yem seçilir.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { birlestir } from './birlestir.js';
import { yemSekli } from './yemsekil.js';
import { KUTU_YERI } from './tekne.js';

// Lambert: düşük grafikte malzeme değiştirilmesin (renk ve ad sonradan yazılıyor), her seviyede ucuz kalsın
const mat = (renk) => new THREE.MeshLambertMaterial({ color: renk });
const EN = 0.258, DERIN = 0.366, YUK = 0.08; // kutunun içi masaya on kişilik sığacak kadar
export const GOVDE = [0x2f6f9f, 0xc24a33, 0x3d8a55, 0xd29a28, 0x7a4fa0, 0x2a8f8f, 0xb04270, 0x67752e, 0x4756b8, 0x80563a];
const kapakMat = new THREE.MeshLambertMaterial({ color: 0xdfeef5, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide });
const ic = mat(0xe4e8e8), cita = mat(0x8fa0a8), koyu = mat(0x22282c), isik = new THREE.MeshBasicMaterial({ color: 0xffd166 });
const kap = (g, w, h, d, m, x, y, z) => { const n = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); n.position.set(x, y, z); g.add(n); return n; };

// beyaz bant üstüne keçeli kalemle yazılmış ad
export function etiket(ad) {
  const c = Object.assign(document.createElement('canvas'), { width: 256, height: 64 }), k = c.getContext('2d');
  k.fillStyle = '#f4f0e2'; k.fillRect(0, 0, 256, 64); k.fillStyle = '#1c2a33'; k.textAlign = 'center'; k.textBaseline = 'middle';
  let p = 42; do k.font = `700 ${p}px "Segoe Print","Comic Sans MS",system-ui`; while (k.measureText(ad).width > 236 && (p -= 2) > 16);
  k.fillText(ad, 128, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

const etiketGeo = () => new THREE.PlaneGeometry(0.212, 0.053);
// no verilirse gövde o kişinin renginde tek ağa birleşir (arkadaş kutuları: az çizim)
function kutuYap(no = -1, dolgu = null) {
  const g = new THREE.Group(), govde = new THREE.Group(), kapak = new THREE.Group(), renk = mat(no < 0 ? 0xffffff : GOVDE[no % GOVDE.length]);
  kap(govde, EN, 0.008, DERIN, renk, 0, 0.004, 0);
  for (const s of [-1, 1]) { kap(govde, 0.007, YUK, DERIN, renk, s * (EN / 2 - 0.0035), YUK / 2, 0); kap(govde, EN, YUK, 0.007, renk, 0, YUK / 2, s * (DERIN / 2 - 0.0035)); }
  kap(govde, EN - 0.05, 0.02, DERIN - 0.02, cita, 0, -0.012, 0); for (const s of [-1, 1]) kap(govde, 0.02, 0.022, 0.16, cita, s * 0.08, -0.03, -0.06); // küpeşteye bağlı raf
  g.add(govde); kap(no < 0 ? g : govde, EN - 0.014, 0.004, DERIN - 0.014, ic, 0, 0.01, 0);
  if (dolgu) govde.add(...dolgu.clone().children);
  birlestir(govde, no < 0 ? { ayri: true } : { kaba: true });
  kapak.position.set(0, YUK + 0.003, -DERIN / 2); g.add(kapak);
  kap(kapak, EN, 0.006, DERIN, kapakMat, 0, 0, DERIN / 2);
  const kenar = new THREE.Group(); kapak.add(kenar);
  for (const s of [-1, 1]) kap(kenar, 0.008, 0.012, DERIN, koyu, s * (EN / 2 - 0.004), 0, DERIN / 2);
  kap(kenar, EN, 0.012, 0.008, koyu, 0, 0, 0.004); kap(kenar, EN, 0.012, 0.008, koyu, 0, 0, DERIN - 0.004);
  for (const s of [-1, 1]) { kap(kenar, 0.035, 0.024, 0.012, koyu, s * 0.112, -0.005, DERIN + 0.003); kap(kenar, 0.03, 0.014, 0.014, koyu, s * 0.08, -0.002, -0.004); } // mandallar ve menteşeler
  birlestir(kenar);
  const yaziMat = new THREE.MeshLambertMaterial(), ust = new THREE.Mesh(mergeGeometries([etiketGeo().rotateX(-Math.PI / 2).translate(0, 0.005, DERIN * 0.5), etiketGeo().rotateX(Math.PI / 2).translate(0, -0.005, DERIN * 0.8)]), yaziMat), on = new THREE.Mesh(etiketGeo().scale(0.9, 0.9, 1).translate(0, YUK / 2, DERIN / 2 + 0.002), yaziMat);
  kapak.add(ust); g.add(on);
  let adi = null, aci = 0;
  return {
    g, kapak,
    get kapali() { return aci < 0.05; },
    yerles(no, yon) { const y = { ...KUTU_YERI(no) }; if (yon) y.yon = yon; g.position.set(y.x, y.y, y.z); g.rotation.y = y.yon * Math.PI / 2; renk.color.setHex(GOVDE[no % GOVDE.length]); },
    ad(a) { if (a === adi) return; adi = a; yaziMat.map?.dispose(); yaziMat.map = etiket(a); yaziMat.needsUpdate = true; },
    ac(v, dt) { const h = v ? 1.8 : 0; if (aci === h) return; aci += (h - aci) * Math.min(1, dt * 7); if (Math.abs(h - aci) < 0.004) aci = h; kapak.rotation.x = -aci; },
    birak() { g.removeFromParent(); g.traverse((n) => { if (n.isMesh) n.geometry.dispose(); }); renk.dispose(); yaziMat.map?.dispose(); yaziMat.dispose(); },
  };
}

// bir bölmedeki yemler: elde kaç tane ve hangi boydaysa o kadar parça, en çok 4 (yengeç 2)
const parcalar = (stok, cok) => {
  if (!Array.isArray(stok)) return Array(Math.min(2, stok)).fill(1);
  const l = [], top = stok.reduce((a, [n]) => a + n, 0), kac = Math.min(cok, top);
  stok.forEach(([n], b) => { if (n && l.length < kac) l.push(b); });
  while (l.length < kac) { let en = 0, puan = -1; stok.forEach(([n], b) => { const p = n / (1 + l.filter((x) => x === b).length); if (p > puan) { puan = p; en = b; } }); l.push(en); }
  return l.sort((a, b) => b - a);
};
function doldur(y, yem, boylar, w, d) {
  y.traverse((n) => { if (n.isMesh && n.userData.benim) n.geometry.dispose(); }); y.clear();
  boylar.forEach((b, i) => {
    const t = new THREE.Group(), s = Math.min(1, w / 0.085) * [0.62, 0.86, 1.15][b]; t.add(yemSekli(yem)); t.scale.setScalar(s);
    const n = boylar.length, a = i * 2.4; t.position.set(n > 1 ? Math.cos(a) * w * 0.13 : 0, 0.004 + i * 0.004, n > 1 ? ((i + 0.5) / n - 0.5) * d * 0.7 : 0); t.rotation.y = i * 1.3 - 0.6; y.add(t);
  });
  birlestir(y, { kaba: true }); y.traverse((n) => { if (n.isMesh) n.userData.benim = true; });
}
function bolmeler(n) { const sutun = Math.min(3, n), sira = Math.ceil(n / sutun), w = (EN - 0.014) / sutun, d = (DERIN - 0.014) / sira; return { sutun, sira, w, d, yer: (i) => [(i % sutun - (sutun - 1) / 2) * w, 0.013, (Math.floor(i / sutun) - (sira - 1) / 2) * d] }; }
function citala(g, b) {
  g.traverse((n) => n.geometry?.dispose()); g.clear();
  for (let i = 1; i < b.sutun; i++) kap(g, 0.004, 0.058, DERIN - 0.014, cita, (i - b.sutun / 2) * b.w, 0.04, 0);
  for (let j = 1; j < b.sira; j++) kap(g, EN - 0.014, 0.058, 0.004, cita, 0, 0.04, (j - b.sira / 2) * b.d);
  birlestir(g);
}

export function yemKutusuKur(tekne) {
  const ben = kutuYap(), g = ben.g; tekne.add(g); ben.yerles(0);
  const citalar = new THREE.Group(), cerceve = new THREE.Group(); g.add(citalar, cerceve);
  const kenarlar = [0, 1, 2, 3].map(() => kap(cerceve, 1, 0.006, 1, isik, 0, 0.074, 0));
  // iğne boşken kutunun üstünde "YEM" yazısı: uzaktan bulunsun
  const tuval = Object.assign(document.createElement('canvas'), { width: 128, height: 64 }), k = tuval.getContext('2d');
  k.font = 'bold 40px system-ui'; k.textAlign = 'center'; k.lineWidth = 6; k.strokeStyle = '#08202e'; k.strokeText('YEM', 64, 45); k.fillStyle = '#ffd166'; k.fillText('YEM', 64, 45);
  const yazi = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tuval), depthTest: false }));
  yazi.scale.set(0.34, 0.17, 1); yazi.position.y = 0.5; g.add(yazi);
  let yer = -1, yan = 0, hedefYan = 0, anahtar = '', yerler = [], duzen = null;
  const baska = new Map(); let dolgu = null; // öbür kutuların içi: hepsinde aynı, tek ağ

  function diz(liste) {
    for (const y of yerler) { doldur(y, '', [], 1, 1); g.remove(y); }
    duzen = bolmeler(liste.length); citala(citalar, duzen);
    yerler = liste.map((_, i) => { const y = new THREE.Group(); y.position.set(...duzen.yer(i)); g.add(y); return y; });
    const { w, d } = duzen; [[w, 0.005, 0, -d / 2], [w, 0.005, 0, d / 2], [0.005, d, -w / 2, 0], [0.005, d, w / 2, 0]].forEach(([a, b, x, z], i) => { kenarlar[i].scale.set(a, 1, b); kenarlar[i].position.set(x, 0.074, z); });
  }
  function dolguYap() {
    // arkadaşın yemi kapak altından, uzaktan görünür: ayrıntılı yem yerine renkli birkaç lokma (kutu başına 30 kat az köşe)
    const l = [0xa8453a, 0xd9c9a4, 0xe8906a, 0xe0983a, 0xc9b98a, 0x5a7038, 0xa04a48, 0xe6d6dc, 0xf0e2bc], lokma = new THREE.IcosahedronGeometry(1, 1), b = bolmeler(9), d = new THREE.Group(), c = new THREE.Group();
    citala(c, b); d.add(c); l.forEach((renk, i) => { const [x, y, z] = b.yer(i), m = mat(renk); for (let j = 0; j < 5; j++) { const n = new THREE.Mesh(lokma, m), a = j * 2.4 + i; n.scale.set(0.02, 0.007, 0.009); n.rotation.y = a * 1.7; n.position.set(x + Math.cos(a) * b.w * 0.2, y + 0.006 + j * 0.003, z + Math.sin(a) * b.d * 0.28); d.add(n); } }); birlestir(d, { kaba: true }); return d;
  }

  return {
    // yon: sahibi masanın hangi yanında (−1 iskele, 1 sancak). Kapak hep ondan öteye açılır
    sahip(no, ad, yon) { hedefYan = yon; if (yer !== no || (yan !== yon && ben.kapali)) ben.yerles(yer = no, yan = yon); ben.ad(ad); },
    // l: [{ id, ad, yer, acik }]
    digerleri(l) {
      for (const [id, k] of baska) if (!l.some((x) => x.id === id && x.yer === k.yer)) { k.birak(); baska.delete(id); }
      for (const x of l) {
        let k = baska.get(x.id); if (!k) { k = kutuYap(x.yer, dolgu ??= dolguYap()); k.yerles(k.yer = x.yer); tekne.add(k.g); baska.set(x.id, k); }
        k.ad(x.ad); k.acik = x.acik;
      }
    },
    // d: { liste: bu takıma uyan yemler, stok(k), secili: elin üstünde durduğu yem ya da null, boy, t, dt, bosIgne, acik }
    goster(d) {
      yazi.visible = d.bosIgne && !d.secili; ben.ac(d.acik && yan === hedefYan, d.dt); for (const k of baska.values()) k.ac(k.acik, d.dt);
      const yeni = d.liste.join(); if (yeni !== anahtar) { anahtar = yeni; diz(d.liste); }
      let isi = 1; // karede en çok bir bölme yenilenir
      d.liste.forEach((yem, i) => { const y = yerler[i]; if (!isi) return; const p = parcalar(d.stok(yem), yem === 'yengec' ? 2 : 4), a = p.join(); if (y.userData.a !== a) { y.userData.a = a; doldur(y, yem, p, duzen.w, duzen.d); isi--; } });
      const s = d.secili ? d.liste.indexOf(d.secili) : -1; cerceve.visible = s >= 0;
      yerler.forEach((y, i) => y.position.y = 0.013 + (i === s ? 0.014 + Math.sin(d.t * 5) * 0.004 : 0));
      if (s >= 0) cerceve.position.set(yerler[s].position.x, 0, yerler[s].position.z);
    },
  };
}
