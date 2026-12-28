// Teknede görünen balık: kovada, strafor kutuda ve sığmayınca güvertede. Elde ne varsa o görünür, satılınca boşalır.
import * as THREE from 'three';
import { para } from './para.js';
import { TURLER } from './turler.js';
import { KOVA_YERI, KIC, STRAF, strafVar, genislik, karada } from './tekne.js';
import { yiginKur } from './balikyigin.js';
import { kovaYari } from './malzeme.js';
const EN_COK = 26, KUTU = [STRAF[0], 0.205, STRAF[1]];
const zar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5; return x - Math.floor(x); };
// Kovada gerçek hacim: 1 kilo balık 1 litredir, üst üste yığılınca aralar boş kalır. Yükseklik toplam kilodan gelir.
const ALAN = 0.0615, TABAN = 0.02, SU_L = 0.0052; // m², m, kovadaki deniz suyu (m³)
const yigin = (kg) => TABAN + kg / 1000 / 0.6 / ALAN;
export const kovaSu = (kg) => Math.min(0.27, TABAN + Math.max((SU_L + kg / 1000) / ALAN, yigin(kg) - 0.05));
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), X1 = new THREE.Vector3(1, 0, 0), Y1 = new THREE.Vector3(0, 1, 0), Z1 = new THREE.Vector3(0, 0, 1);
// alt: bu balığın altındaki kilo. Kovaya sığan yan yatar; uzun olan çapraz durur, burnu dipte kuyruğu kenarda
function kovaya(n, i, L, kg, alt) {
  const kalin = Math.min(0.07, Math.cbrt(kg / 1000) * 0.42), y0 = Math.min(yigin(alt), 0.27) + kalin / 2, cap = kovaYari(y0) * 2 - 0.035, a = i * 2.4 + 0.5;
  const egim = L > cap ? Math.acos(cap / L) : (zar(i + 5) - 0.5) * 0.24, yon = zar(i + 11) < 0.5 ? 1 : -1, r = Math.sqrt(Math.max(0, cap * cap - L * L)) / 2 * 0.85 * (zar(i + 3) * 2 - 1);
  n.scale.setScalar(L); n.position.set(Math.sin(a) * r, y0 + Math.max(0, Math.sin(egim)) * L * 0.42, Math.cos(a) * r);
  n.quaternion.setFromAxisAngle(Y1, a).multiply(q1.setFromAxisAngle(Z1, -egim)).multiply(q2.setFromAxisAngle(X1, yon * (Math.PI / 2 - 0.12 - zar(i) * 0.3)));
}
export function kasaKur(tekne) {
  const kg = new THREE.Group(), KOVA = [0, 0, 0]; tekne.add(kg); // kendi kovamızla birlikte taşınır
  const kova = yiginKur(kg), kutu = yiginKur(tekne), yer = yiginKur(tekne), canli = yiginKur(kg), n = new THREE.Object3D(); // canli: kovadaki en diri balık, taze suda ara sıra çırpınır
  let cT = -1, bekle = 150 + Math.random() * 120, diri = null;
  // strafor kutu: yalnız alınınca durur, içinde buz varsa beyaz kırık buz görünür
  const straf = new THREE.Group(), sm = new THREE.MeshLambertMaterial({ color: 0xf6f8f8 }); straf.position.set(...KUTU); straf.visible = false; tekne.add(straf);
  for (const [w, h, d, x, y, z] of [[0.6, 0.03, 0.44, 0, 0.015, 0], [0.6, 0.26, 0.035, 0, 0.13, 0.205], [0.6, 0.26, 0.035, 0, 0.13, -0.205], [0.035, 0.26, 0.375, 0.283, 0.13, 0], [0.035, 0.26, 0.375, -0.283, 0.13, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), sm); m.position.set(x, y, z); straf.add(m); }
  const buz = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.024, 0), new THREE.MeshLambertMaterial({ color: 0xe4f4fb, emissive: 0x24343c }), 90); straf.add(buz);
  for (let i = 0; i < 90; i++) { n.position.set((zar(i) - 0.5) * 0.52, 0.1 + zar(i + 200) * 0.03, (zar(i + 400) - 0.5) * 0.36); n.rotation.set(zar(i + 9) * 6, zar(i + 19) * 6, 0); n.scale.setScalar(0.7 + zar(i + 77) * 0.8); n.updateMatrix(); buz.setMatrixAt(i, n.matrix); }
  // file livar: borda dışında suda asılı üç çemberli ağ. Tekne yürürken toplanıp kıç köşede durur
  const LV = [-(genislik(KIC - 0.4) + 0.3), 0, KIC - 0.4], livar = new THREE.Group(), lb = yiginKur(livar); livar.visible = false; tekne.add(livar);
  { const cember = new THREE.MeshLambertMaterial({ color: 0x3d4a44 }), nok = [], C = [0.2, -0.12, -0.5, -0.88], R = [0.21, 0.2, 0.2, 0.18];
    C.forEach((y, i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(R[i], i ? 0.006 : 0.01, 6, 28).rotateX(Math.PI / 2), cember); t.position.y = y; livar.add(t); });
    const S = 22, K = 26, yy = (k) => C[0] + (C[3] - C[0]) * k / K, rr = (k) => 0.205 - 0.03 * k / K; // baklava göz: iki yana burulan ipler
    for (let s = 0; s < S; s++) for (let k = 0; k < K; k++) for (const y of [1, -1]) { const a = (s + y * k * 0.5) / S * 6.2832, b = (s + y * (k + 1) * 0.5) / S * 6.2832; nok.push(Math.cos(a) * rr(k), yy(k), Math.sin(a) * rr(k), Math.cos(b) * rr(k + 1), yy(k + 1), Math.sin(b) * rr(k + 1)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(nok, 3)); livar.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x7f9a86, transparent: true, opacity: 0.75 })));
    const ip = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.62, 6), new THREE.MeshLambertMaterial({ color: 0xd8cba6 })); ip.position.set(0.14, 0.46, 0); ip.rotation.z = -0.5; livar.add(ip); }
  let son = '', suKg = 0; const topla = (l) => l.reduce((t, f) => t + f.kg, 0);
  function koy(m, l, f) {
    const s = l.slice(-EN_COK); m.userData.doldur(s.map((b, i) => { n.scale.setScalar(1); f(b, i, s.length); n.updateMatrix(); return [b.t, n.matrix.clone()]; }));
  }
  const boy = (b) => { const { kg: [k0, k1], cm: [l0, l1] } = TURLER[b.t]; return Math.cbrt(Math.max(1, l0 ** 3 + (b.kg - k0) / (k1 - k0) * (l1 ** 3 - l0 ** 3))) / 100; };
  function guncelle() {
    const y = para.yerler(), oz = para.liste.map((f, i) => f.no + y[i][0] + y[i][1]).join() + para.kutu + (para.buz > 0) + para.livar + para.livarSuda; if (oz === son) return; son = oz; strafVar(!!para.kutu);
    const al = (...k) => para.liste.filter((f, i) => k.includes(y[i]));
    straf.visible = !!para.kutu; livar.visible = !!para.livar;
    if (para.livarSuda) { livar.position.set(...LV); livar.scale.set(1, 1, 1); } else { livar.position.set(-1.98, 0.23, KIC - 0.95); livar.scale.set(1, 0.09, 1); } // toplanınca çemberler üst üste oturur
    koy(lb, para.livarSuda ? al('livar') : [], (b, i) => { const L = Math.min(0.42, boy(b)), a = i * 2.4; n.scale.setScalar(L); n.position.set(Math.cos(a) * 0.07, -0.2 - (i % 6) * 0.1, Math.sin(a) * 0.07); n.rotation.set(0, a, (zar(i + 4) - 0.5) * 0.7); }); buz.visible = para.buz > 0;
    const kv = al('kova'); diri = kv.length ? kv.reduce((a, f) => (f.s >= a.s ? f : a)) : null; const sira = kv.slice(-EN_COK); if (diri) { const k = sira.indexOf(diri); if (k >= 0) sira.splice(k, 1); else sira.shift(); sira.push(diri); }
    let alt = topla(kv) - topla(sira); const altlar = sira.map((f) => { const a = alt; alt += f.kg; return a; }); suKg = alt;
    const diz = (b, i) => { kovaya(n, i, boy(b), b.kg, altlar[i]); };
    const no = sira.indexOf(diri); koy(kova, sira.filter((f) => f !== diri), (b, i) => diz(b, i < no ? i : i + 1));
    koy(canli, diri ? [diri] : [], (b) => { diz(b, no); canli.position.set(KOVA[0], KOVA[1] + 0.12, KOVA[2]); n.position.sub(canli.position); });
    let kt = topla(al('buz').slice(0, -EN_COK)); koy(kutu, al('buz'), (b, i, t) => { const L = Math.min(0.53, boy(b)); kt += b.kg; n.scale.setScalar(L); n.position.set(KUTU[0] + (zar(i) - 0.5) * (0.53 - L), KUTU[1] + 0.135 + Math.min(0.1, kt / 108), KUTU[2] + ((i % 7) / 6 - 0.5) * 0.28); n.rotation.set(Math.PI / 2 + (zar(i + 3) - 0.5) * 0.3, (i % 2 ? Math.PI : 0) + (zar(i + 6) - 0.5) * 0.3, 0, 'YXZ'); });
    koy(yer, al('guverte'), (b, i) => { const L = Math.min(0.9, boy(b)); n.scale.setScalar(L); n.position.set(0.2 + (zar(i + 2) - 0.5) * 0.2, 0.212 + L * 0.045 + (i % 3) * 0.014, 5.95 - (i % 5) * 0.17); n.rotation.set(Math.PI / 2, (i % 2 ? Math.PI : 0) + (zar(i) - 0.5) * 0.7, 0, 'YXZ'); });
  }
  // arkadaşların kovası: odadan gelen son birkaç balık. Hepsi tek çizimde
  const DOST = 6, dost = yiginKur(tekne); let dostSon = '';
  const ayri = (k) => k && (k[3] || karada(k[0], k[1])); // elde ya da iskelede: kovası tekneyle sallanmaz
  const eldeki = new Map(); // arkadaşın elindeki kova: balıkları kovaya bağlı durur
  function dostlar(l, kovaAl) { // [{ id, yer, b: [[tür, cm]…], d: doluluk 0-1, kv }]
    for (const [id, m] of eldeki) if (m.parent !== kovaAl(id) || !l.some((x) => x.id === id && ayri(x.kv))) { m.removeFromParent(); m.userData.doldur([]); eldeki.delete(id); }
    for (const x of l) if (ayri(x.kv) && !eldeki.has(x.id) && kovaAl(x.id)) { const m = yiginKur(kovaAl(x.id)); eldeki.set(x.id, m); m.userData.doldur(dizi(x, 0, 0, 0)); }
    l = l.filter((x) => !eldeki.has(x.id)); const oz = JSON.stringify(l); if (oz === dostSon) return; dostSon = oz; const cik = [];
    for (const x of l.slice(0, 9)) { const Y = KOVA_YERI(x.yer); cik.push(...dizi(x, x.kv?.[0] ?? Y.x, 0.205, x.kv?.[1] ?? Y.z)); }
    dost.userData.doldur(cik);
  }
  const kiloCm = (t, cm) => { const { kg: [k0, k1], cm: [l0, l1] } = TURLER[t]; return Math.max(0.01, k0 + (cm ** 3 - l0 ** 3) / (l1 ** 3 - l0 ** 3) * (k1 - k0)); };
  function dizi({ b, d }, X, Y, Z) { const cik = [], s = b.slice(-DOST).filter(([t]) => TURLER[t]); let alt = Math.max(0, d * 8 - s.reduce((a, [t, cm]) => a + kiloCm(t, cm), 0));
    s.forEach(([t, cm], i) => {
      const kg = kiloCm(t, cm); kovaya(n, i, cm / 100, kg, alt); alt += kg; n.position.x += X; n.position.y += Y; n.position.z += Z; n.updateMatrix(); cik.push([t, n.matrix.clone()]); });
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
  return { get su() { return kovaSu(suKg); }, dostSu: (d) => kovaSu(d * 8), guncelle, canlan, cirpinsin() { bekle = 0; }, dostlar, ozet, tasi(k) { if (k) { kg.position.copy(k.position); kg.quaternion.copy(k.quaternion); } } };
}