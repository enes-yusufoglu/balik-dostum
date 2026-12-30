// Orta güverte: katlanır masa ve av tezgâhı. Avda kanatlar iner, ortada cetvel, terazi ve ayıklama tahtası kalır.
// Sofra kurulunca (ya da teknede altıncı kişiye yem kutusu gerekince) av takımı kalkar, kanatlar açılır; masa boşalınca kendiliğinden kapanır.
// Kamara duvarının gölgesinde ortak strafor yem kutusu durur: herkesin yemi kendi hesabındadır, oradan da takılır.
import * as THREE from 'three';
import { MASA, MASA_AC, YEM_DOLABI, HAMUR_KOVASI } from './tekne.js';
import { usta } from './filo.js';
import { TURLER } from './turler.js';
import { balikModeli } from './balik.js';
import { boyCm } from './para.js';

const TAHTA = ['#9a6538', '#8f5c32', '#a56e40', '#94603a', '#8a5830'], UST = 0.85, KAPANIS = 9000;
export function tezgahKur({ tekne, konum }) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }), kok = new THREE.Group(); kok.name = 'tezgah'; kok.position.z = MASA.z; tekne.add(kok);
  const ag = (g, ust = kok) => { const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; ust.add(m); return m; };
  const DAR = MASA.dar, B = MASA.boy, KANAT = (MASA.acik - DAR) / 2;
  { const u = usta(), n = 5, w = DAR / n;
    for (let i = 0; i < n; i++) u.kutu(w - 0.004, 0.034, B, TAHTA[i], -DAR / 2 + w * (i + 0.5), UST - 0.017, 0);
    for (const s of [-1, 1]) { u.kutu(0.03, 0.08, B - 0.24, '#744824', s * (DAR / 2 - 0.05), UST - 0.075, 0); u.kutu(DAR - 0.1, 0.08, 0.03, '#744824', 0, UST - 0.075, s * (B / 2 - 0.13)); u.kutu(0.045, 0.045, B - 0.34, '#744824', s * 0.17, 0.4, 0); for (const z of [-1, 1]) u.kutu(0.065, 0.6, 0.065, '#7d4f29', s * 0.19, 0.51, z * (B / 2 - 0.16)); }
    // hortum: ayağa asılı kangal, ucu tezgâhın kıç başında musluk
    for (let i = 0; i < 4; i++) u.koy(new THREE.TorusGeometry(0.13 + (i % 2) * 0.008, 0.013, 7, 26), i % 2 ? '#2f7d62' : '#35886b', 0, 0.6, B / 2 - 0.09 + i * 0.024); u.boru([0, 0.73, B / 2 - 0.05], [0, 0.84, B / 2 + 0.02], 8, 0.013, '#2f7d62');
    ag(u.bitir()); }
  // kanatlar: menteşesi orta tahtanın kenarında
  const kanat = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * (DAR / 2 + 0.003), UST - 0.03, 0); const u = usta(), w = KANAT / 2; for (let i = 0; i < 2; i++) u.kutu(w - 0.004, 0.028, B - 0.02, TAHTA[(i + (s > 0 ? 1 : 3)) % 5], s * w * (i + 0.5), 0.016, 0); u.kutu(KANAT, 0.03, 0.03, '#744824', s * KANAT / 2, -0.012, -B * 0.3); u.kutu(KANAT, 0.03, 0.03, '#744824', s * KANAT / 2, -0.012, B * 0.3); for (const z of [-0.6, 0, 0.6]) u.kutu(0.05, 0.004, 0.06, '#c0a060', s * 0.012, 0.031, z); ag(u.bitir(), g); kok.add(g); return g; });
  // av takımı
  const av = new THREE.Group(); kok.add(av);
  const CX = -0.187, CZ = 0.44, CB = 1; // takım iskele yarısında: sancak yarısı yem kutularının
  { const u = usta();
    u.kutu(0.21, 0.016, CB + 0.05, '#eef1ee', CX, UST + 0.008, CZ); u.kutu(0.21, 0.07, 0.016, '#dfe4e0', CX, UST + 0.04, CZ - CB / 2 - 0.02);
    for (let i = 1; i <= 50; i++) { const on = i % 5 === 0, b = on ? 0.075 : 0.035; u.kutu(b, 0.0012, i % 10 ? 0.0025 : 0.005, i % 10 ? '#33434b' : '#c23a2a', CX - 0.1 + b / 2, UST + 0.0167, CZ - CB / 2 + i * 0.02); }
    // terazi: ayaklı, gözü kıça bakar
    const tx = -0.19, tz = -0.87; u.kutu(0.17, 0.07, 0.2, '#c9443a', tx, UST + 0.036, tz); u.koy(new THREE.CylinderGeometry(0.095, 0.075, 0.02, 24), '#cfd6d9', tx, UST + 0.09, tz); u.kutu(0.1, 0.045, 0.004, '#12201c', tx, UST + 0.04, tz + 0.102); u.kutu(0.07, 0.02, 0.005, '#7be3a4', tx, UST + 0.04, tz + 0.1035);
    // ayıklama tahtası, bıçak, bez
    u.kutu(0.19, 0.02, 0.32, '#d8c39a', -0.19, UST + 0.01, -0.3); u.kutu(0.022, 0.012, 0.17, '#d5dcdf', -0.14, UST + 0.026, -0.35); u.kutu(0.026, 0.02, 0.11, '#26282a', -0.14, UST + 0.03, -0.215); u.kutu(0.12, 0.012, 0.08, '#3f7fa6', -0.2, UST + 0.006, -0.55, 0.2); u.kutu(0.12, 0.013, 0.02, '#e9ecec', -0.2, UST + 0.006, -0.55, 0.2);
    ag(u.bitir(), av); }
  { // santim yazıları
    const c = Object.assign(document.createElement('canvas'), { width: 64, height: 1024 }), k = c.getContext('2d'); k.fillStyle = '#eef1ee'; k.fillRect(0, 0, 64, 1024); k.fillStyle = '#22323a'; k.font = '700 34px system-ui'; k.textAlign = 'center'; k.textBaseline = 'middle'; for (let i = 1; i < 10; i++) k.fillText(String(i * 10), 32, i * 102.4);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.0625, CB).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: t })); m.position.set(CX + 0.065, UST + 0.0166, CZ); av.add(m); }
  // ortak yem dolabı: buzlu strafor, kapağı aralık
  { const [x, z] = YEM_DOLABI, w = 0.54, d = 0.36, u = usta(), g = new THREE.Group(); g.position.set(x, 0.2, z); tekne.add(g); const S = '#f2f4f1', y0 = 0.34;
    u.kutu(w + 0.02, 0.03, d + 0.02, '#8a5830', 0, y0 - 0.015, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) u.kutu(0.045, y0 - 0.03, 0.045, '#744824', a * (w / 2 - 0.03), (y0 - 0.03) / 2, b * (d / 2 - 0.03)); u.kutu(w - 0.06, 0.025, d - 0.06, '#8a5830', 0, 0.12, 0);
    u.kutu(w, 0.03, d, S, 0, y0 + 0.015, 0); for (const a of [-1, 1]) { u.kutu(0.03, 0.24, d, S, a * (w / 2 - 0.015), y0 + 0.12, 0); u.kutu(w, 0.24, 0.03, S, 0, y0 + 0.12, a * (d / 2 - 0.015)); } u.kutu(0.018, 0.2, d - 0.05, '#dfe5e4', 0.03, y0 + 0.12, 0);
    u.kutu(w + 0.02, 0.035, d + 0.02, '#e6ebe8', 0, y0 + 0.4, -d / 2 - 0.02, 0, -1.25);
    const r = ((t) => () => ((t = (t * 16807) % 2147483647) / 2147483647))(77);
    for (let i = 0; i < 46; i++) u.kutu(0.034, 0.028, 0.032, i % 3 ? '#dbeef4' : '#c4e2ec', 0.05 + r() * 0.18, y0 + 0.165 + r() * 0.03, (r() - 0.5) * 0.26, r() * 3, r()); // buz: sardalya ve kalamar üstünde
    for (let i = 0; i < 5; i++) { u.koy(new THREE.SphereGeometry(0.016, 8, 6).scale(1, 0.7, 4.2), i % 2 ? '#8fa6b4' : '#6f8b9e', 0.085 + i * 0.03, y0 + 0.21, (i % 2) * 0.04 - 0.05); } u.koy(new THREE.ConeGeometry(0.028, 0.15, 10).rotateX(Math.PI / 2), '#e9d3d6', 0.13, y0 + 0.212, 0.1);
    u.kutu(0.24, 0.012, 0.26, '#cfc9b8', -0.115, y0 + 0.18, 0, 0.06); u.kutu(0.2, 0.012, 0.21, '#d9d4c4', -0.12, y0 + 0.19, 0.005, -0.12); for (let i = 0; i < 9; i++) u.kutu(0.07, 0.001, 0.004, '#77756c', -0.16 + (i % 2) * 0.085, y0 + 0.1966, -0.08 + i * 0.02, -0.12); // ıslak gazete: mamun, sülünes, boru kurdu
    for (let i = 0; i < 4; i++) u.koy(new THREE.CapsuleGeometry(0.009, 0.05, 3, 8).rotateX(Math.PI / 2), '#e2a184', -0.18 + i * 0.03, y0 + 0.206, -0.03 + (i % 2) * 0.03, 0, 0.4 * i); for (let i = 0; i < 3; i++) u.kutu(0.018, 0.012, 0.12, '#b79a62', -0.08 + i * 0.024, y0 + 0.205, 0.06, 0.15 * i);
    ag(u.bitir(), g);
    const c = Object.assign(document.createElement('canvas'), { width: 256, height: 96 }), k = c.getContext('2d'); k.fillStyle = '#f2f4f1'; k.fillRect(0, 0, 256, 96); k.fillStyle = '#1f5f86'; k.font = '800 62px system-ui'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('YEM', 128, 50); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.09), new THREE.MeshLambertMaterial({ map: t })); m.position.set(0, y0 + 0.12, d / 2 + 0.001); g.add(m); }

  // hamur kovası: alçak sehpada, yanında bir yaylı kurşun ve bez
  { const [x, z] = HAMUR_KOVASI, u = usta(), g = new THREE.Group(); g.position.set(x, 0.2, z); tekne.add(g); const y = 0.28;
    for (let i = 0; i < 3; i++) u.kutu(0.108, 0.026, 0.32, TAHTA[i], (i - 1) * 0.112, y - 0.013, 0); for (const a of [-1, 1]) { for (const b of [-1, 1]) u.kutu(0.04, y - 0.026, 0.04, '#744824', a * 0.13, (y - 0.026) / 2, b * 0.12); u.kutu(0.03, 0.04, 0.24, '#744824', a * 0.13, 0.12, 0); }
    u.koy(new THREE.CylinderGeometry(0.135, 0.108, 0.2, 24, 1, true), '#3f7fa6', 0, y + 0.1, 0); u.koy(new THREE.CylinderGeometry(0.108, 0.108, 0.012, 24), '#356c8d', 0, y + 0.006, 0);
    u.koy(new THREE.TorusGeometry(0.136, 0.007, 8, 28).rotateX(Math.PI / 2), '#e9ecec', 0, y + 0.2, 0); u.koy(new THREE.TorusGeometry(0.137, 0.004, 6, 24, Math.PI).rotateX(-1.05), '#c8ced1', 0, y + 0.19, 0);
    u.koy(new THREE.SphereGeometry(0.126, 20, 10).scale(1, 0.3, 1), '#e3cf9f', 0, y + 0.145, 0); // hamur, üstünde avuç izi ve kopan parçalar
    for (const [a, b, c] of [[-0.045, 0.03, 0.036], [0.04, -0.03, 0.032], [0.02, 0.055, 0.026]]) u.koy(new THREE.SphereGeometry(c, 12, 8).scale(1, 0.7, 1), '#ead9ae', a, y + 0.178, b);
    ag(u.bitir(), g);
    const c = Object.assign(document.createElement('canvas'), { width: 256, height: 80 }), k = c.getContext('2d'); k.fillStyle = '#f4f0e2'; k.fillRect(0, 0, 256, 80); k.fillStyle = '#6b4320'; k.font = '800 50px system-ui'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('HAMUR', 128, 42);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1275, 0.1195, 0.062, 12, 1, true, -0.62, 1.24), new THREE.MeshLambertMaterial({ map: t })); m.position.set(0, y + 0.1, 0); g.add(m); }

  let u = 0, son = 0, balik = null, balikSon = 0;
  const sil = () => { if (!balik) return; av.remove(balik); balik.traverse((e) => e.material?.dispose()); balik = null; };
  return {
    get acik() { return u; },
    // son tutulan balık cetvelde bir dakika durur: ağzı sıfırda, kuyruğu gerçek boyunda
    balik(t, kg) {
      if (!TURLER[t] || !(kg > 0)) return; sil(); const b = Math.min(1, boyCm(t, kg) / 100), m = balikModeli(TURLER[t]), ic = new THREE.Group(); m.traverse((e) => { if (e.material) e.material = e.material.clone(); });
      const k = new THREE.Box3().setFromObject(m), s = k.getSize(new THREE.Vector3()); m.position.sub(k.getCenter(new THREE.Vector3())); ic.add(m); if (s.x > s.z) ic.rotation.y = -Math.PI / 2; const o = b / Math.max(s.x, s.z);
      balik = new THREE.Group(); balik.add(ic); balik.scale.setScalar(o); balik.rotation.z = Math.PI / 2; balik.position.set(CX - 0.015, UST + 0.018 + Math.min(s.x, s.z) * o * 0.42, CZ - CB / 2 + b / 2); av.add(balik); balikSon = performance.now() + 75000;
    },
    guncelle(dt, say) {
      const an = performance.now(); if (MASA.sira > 5) say = 1; if (say > 0) son = an; const hedef = say > 0 || (u > 0 && son && an - son < KAPANIS) ? 1 : 0;
      if (balik && an > balikSon) sil();
      if (u === hedef && kanat[0].userData.u === u) return;
      u = hedef > u ? Math.min(1, u + dt * 1.6) : Math.max(0, u - dt * 1.1); const e = u * u * (3 - 2 * u);
      kanat[0].userData.u = u; kanat[0].rotation.z = (1 - e) * 1.5; kanat[1].rotation.z = -(1 - e) * 1.5; av.visible = u < 0.25;
      MASA_AC(u > 0.05); const y = MASA.en / 2 + 0.23;
      if (u > 0 && !konum.kat && Math.abs(konum.x) < y && Math.abs(konum.z - MASA.z) < B / 2 + 0.2) konum.x = (konum.x < 0 ? -1 : 1) * y; // açılan kanat kişiyi yana iter
    },
  };
}
