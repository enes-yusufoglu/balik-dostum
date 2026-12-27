// Teknede görünen balık: kovada, strafor kutuda ve sığmayınca güvertede. Elde ne varsa o görünür, satılınca boşalır.
import * as THREE from 'three';
import { para } from './para.js';
import { TURLER } from './turler.js';
import { KOVA_YERI } from './tekne.js';
import { yiginKur } from './balikyigin.js';
const EN_COK = 14, KUTU = [0.8, 0.22, 6.42];
const zar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5; return x - Math.floor(x); };
export function kasaKur(tekne) {
  const kg = new THREE.Group(), KOVA = [0, 0.005, 0]; tekne.add(kg); // kendi kovamızla birlikte taşınır
  const kova = yiginKur(kg), kutu = yiginKur(tekne), yer = yiginKur(tekne), canli = yiginKur(kg), n = new THREE.Object3D(); // canli: kovadaki en diri balık, taze suda ara sıra çırpınır
  let cT = -1, bekle = 150 + Math.random() * 120, diri = null;
  // strafor kutu: yalnız alınınca durur, içinde buz varsa beyaz kırık buz görünür
  const straf = new THREE.Group(), sm = new THREE.MeshLambertMaterial({ color: 0xf6f8f8 }); straf.position.set(...KUTU); straf.visible = false; tekne.add(straf);
  for (const [w, h, d, x, y, z] of [[0.6, 0.03, 0.44, 0, 0.015, 0], [0.6, 0.26, 0.035, 0, 0.13, 0.205], [0.6, 0.26, 0.035, 0, 0.13, -0.205], [0.035, 0.26, 0.375, 0.283, 0.13, 0], [0.035, 0.26, 0.375, -0.283, 0.13, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), sm); m.position.set(x, y, z); straf.add(m); }
  const buz = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.024, 0), new THREE.MeshLambertMaterial({ color: 0xe4f4fb, emissive: 0x24343c }), 90); straf.add(buz);
  for (let i = 0; i < 90; i++) { n.position.set((zar(i) - 0.5) * 0.52, 0.1 + zar(i + 200) * 0.03, (zar(i + 400) - 0.5) * 0.36); n.rotation.set(zar(i + 9) * 6, zar(i + 19) * 6, 0); n.scale.setScalar(0.7 + zar(i + 77) * 0.8); n.updateMatrix(); buz.setMatrixAt(i, n.matrix); }
  let son = '';
  function koy(m, l, f) {
    const s = l.slice(-EN_COK); m.userData.doldur(s.map((b, i) => { n.scale.setScalar(1); f(b, i, s.length); n.updateMatrix(); return [b.t, n.matrix.clone()]; }));
  }
  const boy = (b) => { const { kg: [k0, k1], cm: [l0, l1] } = TURLER[b.t]; return Math.cbrt(Math.max(1, l0 ** 3 + (b.kg - k0) / (k1 - k0) * (l1 ** 3 - l0 ** 3))) / 100; };
  function guncelle() {
    const y = para.yerler(), oz = para.liste.map((f, i) => f.no + y[i][0] + y[i][1]).join() + para.kutu + (para.buz > 0); if (oz === son) return; son = oz;
    const al = (...k) => para.liste.filter((f, i) => k.includes(y[i])), dolu = Math.min(1, al('kova').reduce((t, f) => t + f.kg, 0) / 8);
    straf.visible = !!para.kutu; buz.visible = para.buz > 0;
    // kovada baş aşağı: kuyruklar ağızdan görünür, kova doldukça yükselir
    const kv = al('kova'); diri = kv.length ? kv.reduce((a, f) => (f.s >= a.s ? f : a)) : null; const sira = kv.slice(-EN_COK); if (diri && !sira.includes(diri)) sira[0] = diri;
    const diz = (b, i) => { const L = Math.min(0.42, boy(b)), a = i * 2.4, r = 0.03 + 0.055 * Math.sqrt((i + 0.5) / EN_COK); n.scale.setScalar(L); n.position.set(KOVA[0] + Math.cos(a) * r, KOVA[1] + Math.max(0.03 + L * 0.5, 0.15 + dolu * 0.07), KOVA[2] + Math.sin(a) * r); n.rotation.set((zar(i) - 0.5) * 0.35, a, -Math.PI / 2 + (zar(i + 5) - 0.5) * 0.3, 'YXZ'); };
    const no = sira.indexOf(diri); koy(kova, sira.filter((f) => f !== diri), (b, i) => diz(b, i < no ? i : i + 1));
    koy(canli, diri ? [diri] : [], (b) => { diz(b, no); canli.position.set(KOVA[0], KOVA[1] + 0.12, KOVA[2]); n.position.sub(canli.position); });
    koy(kutu, al('buz'), (b, i, t) => { const L = Math.min(0.5, boy(b)); n.scale.setScalar(L); n.position.set(KUTU[0] + (zar(i) - 0.5) * (0.5 - L), KUTU[1] + 0.14 + (i / t) * 0.05, KUTU[2] + ((i % 7) / 6 - 0.5) * 0.28); n.rotation.set(Math.PI / 2 + (zar(i + 3) - 0.5) * 0.3, (i % 2 ? Math.PI : 0) + (zar(i + 6) - 0.5) * 0.3, 0, 'YXZ'); });
    koy(yer, al('guverte'), (b, i) => { const L = Math.min(0.9, boy(b)); n.scale.setScalar(L); n.position.set(0.2 + (zar(i + 2) - 0.5) * 0.2, 0.212 + L * 0.045 + (i % 3) * 0.014, 5.95 - (i % 5) * 0.17); n.rotation.set(Math.PI / 2, (i % 2 ? Math.PI : 0) + (zar(i) - 0.5) * 0.7, 0, 'YXZ'); });
  }
  // arkadaşların kovası: odadan gelen son birkaç balık. Hepsi tek çizimde
  const DOST = 6, dost = yiginKur(tekne); let dostSon = '';
  const eldeki = new Map(); // arkadaşın elindeki kova: balıkları kovaya bağlı durur
  function dostlar(l, kovaAl) { // [{ id, yer, b: [[tür, cm]…], d: doluluk 0-1, kv }]
    for (const [id, m] of eldeki) if (m.parent !== kovaAl(id) || !l.some((x) => x.id === id && x.kv?.[3])) { m.removeFromParent(); m.userData.doldur([]); eldeki.delete(id); }
    for (const x of l) if (x.kv?.[3] && !eldeki.has(x.id) && kovaAl(x.id)) { const m = yiginKur(kovaAl(x.id)); eldeki.set(x.id, m); m.userData.doldur(dizi(x, 0, 0.005, 0)); }
    l = l.filter((x) => !eldeki.has(x.id)); const oz = JSON.stringify(l); if (oz === dostSon) return; dostSon = oz; const cik = [];
    for (const x of l.slice(0, 9)) { const Y = KOVA_YERI(x.yer); cik.push(...dizi(x, x.kv?.[0] ?? Y.x, 0.21, x.kv?.[1] ?? Y.z)); }
    dost.userData.doldur(cik);
  }
  function dizi({ b, d }, X, Y, Z) { const cik = [];
    b.slice(-DOST).forEach(([t, cm], i) => {
      const L = Math.min(0.42, cm / 100), a = i * 2.4, r = 0.03 + 0.055 * Math.sqrt((i + 0.5) / EN_COK); n.scale.setScalar(L); n.position.set(X + Math.cos(a) * r, Y + Math.max(0.03 + L * 0.5, 0.15 + d * 0.07), Z + Math.sin(a) * r); n.rotation.set((zar(i) - 0.5) * 0.35, a, -Math.PI / 2 + (zar(i + 5) - 0.5) * 0.3, 'YXZ'); n.updateMatrix(); cik.push([t, n.matrix.clone()]); });
    return cik;
  }
  // odaya giden özet: kovamızdaki son balıklar ve doluluk
  function ozet() { const y = para.yerler(), l = para.liste.filter((f, i) => y[i] === 'kova'); return { ne: 'kovam', b: l.slice(-DOST).map((f) => [f.t, Math.round(boy(f) * 100)]), d: Math.round(Math.min(1, l.reduce((t, f) => t + f.kg, 0) / 8) * 10) / 10 }; }
  // üç beş dakikada bir, bir saniyelik hafif çırpınış; ses(uzaklık için yer) yalnız çırpınırken
  function canlan(dt, ses) {
    if (cT < 0) { if (!diri || diri.s < 55 || !(para.su > 0)) return; if ((bekle -= dt) > 0) return; bekle = 180 + Math.random() * 120; cT = 0; ses(kg.position); }
    cT += dt; const g = Math.max(0, 1 - cT / 1.3); if (g === 0) cT = -1;
    canli.rotation.set(Math.sin(cT * 31) * 0.16 * g, Math.sin(cT * 23) * 0.5 * g, Math.sin(cT * 37) * 0.14 * g); canli.position.y = KOVA[1] + 0.12 + Math.abs(Math.sin(cT * 14)) * 0.035 * g;
  }
  para.dinle(guncelle); setInterval(guncelle, 5000); guncelle();
  return { guncelle, canlan, cirpinsin() { bekle = 0; }, dostlar, ozet, tasi(k) { if (k) { kg.position.copy(k.position); kg.quaternion.copy(k.quaternion); } } };
}