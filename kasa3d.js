// Teknede görünen balık: buzlukta ve sığmayınca güvertede. Elde ne varsa o görünür, satılınca boşalır.
import * as THREE from 'three';
import { para } from './para.js';
import { TURLER } from './turler.js';
import { KOVA_YERI, karada } from './tekne.js';
import { yiginKur } from './balikyigin.js';
import { ustKutu, ESKI } from './kutu.js';
import { SU_KOVASI } from './malzeme.js';
const EN_COK = 26, GOZUKEN = 16; // güvertede ve buzlukta çizilen en çok balık: buzlukta alttakiler zaten görünmez
const zar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5; return x - Math.floor(x); };
// Kutuda gerçek hacim: 1 kilo balık 1 litredir, üst üste yığılınca aralar boş kalır. Yükseklik toplam kilodan gelir.
const TABAN = 0.075; // buz yatağının üstü
const yigin = (kg, U) => Math.min(U.tav, TABAN + kg / 1000 / 0.6 / U.alan);
const icYuz = (kg, buz, U, su) => [kg > 0 || buz || su ? Math.max(su && !buz ? 0.13 : 0.055, yigin(Math.min(kg, U.kg), U) - (buz ? 0.03 : su ? 0.035 : 0.05)) : 0, !!buz, !!su && !buz];
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), X1 = new THREE.Vector3(1, 0, 0), Y1 = new THREE.Vector3(0, 1, 0), Z1 = new THREE.Vector3(0, 0, 1);
// alt: bu balığın altındaki kilo. Sığan boylu boyunca yan yatar; uzun olan burnu dipte, kuyruğu kenardan dışarıda durur
function kovaya(n, i, L, kg, alt, U) { const BOYU = U.boyu;
  const kalin = Math.min(0.08, Math.cbrt(kg / 1000) * 0.42), y0 = yigin(alt, U) + kalin * 0.35, a = (i % 2 ? Math.PI : 0) + (zar(i + 7) - 0.5) * (L < 0.3 ? 0.5 : 0.12);
  const egim = L > BOYU ? Math.acos(BOYU / L) : (zar(i + 5) - 0.5) * 0.12, yon = zar(i + 11) < 0.5 ? 1 : -1, bos = Math.max(0, BOYU - L);
  n.scale.setScalar(L); n.position.set((zar(i + 3) - 0.5) * bos, y0 + Math.max(0, Math.sin(egim)) * L * 0.42, ((i * 3 % 5) / 4 - 0.5) * Math.max(0.08, U.en - 0.12));
  n.quaternion.setFromAxisAngle(Y1, a).multiply(q1.setFromAxisAngle(Z1, -egim)).multiply(q2.setFromAxisAngle(X1, yon * (Math.PI / 2 - 0.1 - zar(i) * 0.2)));
}
export function kasaKur(tekne) {
  const kg = new THREE.Group(), KOVA = [0, 0, 0]; tekne.add(kg); // kendi kovamızla birlikte taşınır
  const kova = yiginKur(kg), yer = yiginKur(tekne), sukova = yiginKur(tekne), canli = yiginKur(kg), n = new THREE.Object3D(); // canli: kutudaki en diri balık, yeni tutulduysa ara sıra çırpınır
  let cT = -1, bekle = 150 + Math.random() * 120, diri = null;
  let son = '', kutuKg = 0, U = ustKutu(ESKI), uzun = false; const topla = (l) => l.reduce((t, f) => t + f.kg, 0);
  function koy(m, l, f) {
    const s = l.slice(-EN_COK); m.userData.doldur(s.map((b, i) => { n.scale.setScalar(1); f(b, i, s.length); n.updateMatrix(); return [b.t, n.matrix.clone()]; }));
  }
  const boy = (b) => { const { kg: [k0, k1], cm: [l0, l1] } = TURLER[b.t]; return Math.cbrt(Math.max(1, l0 ** 3 + (b.kg - k0) / (k1 - k0) * (l1 ** 3 - l0 ** 3))) / 100; };
  function guncelle() {
    const y = para.yerler(), oz = para.liste.map((f, i) => f.no + y[i][0] + y[i][1]).join() + (para.buz > 0) + para.kutular; if (oz === son) return; son = oz; U = ustKutu(para.kutular);
    const al = (...k) => para.liste.filter((f, i) => k.includes(y[i]));
    const kv = al('kova'); diri = kv.length ? kv.reduce((a, f) => (f.s >= a.s ? f : a)) : null; const sira = []; { let t = 0; for (let i = kv.length - 1; i >= 0 && sira.length < GOZUKEN; i--) { if (sira.length && (t += kv[i].kg) > U.kg) break; if (!sira.length) t = kv[i].kg; sira.unshift(kv[i]); } } if (diri) { const k = sira.indexOf(diri); if (k >= 0) sira.splice(k, 1); else sira.shift(); sira.push(diri); }
    let alt = Math.max(0, Math.min(topla(kv), U.kg) - topla(sira)); uzun = sira.some((f) => boy(f) > U.boyu); const altlar = sira.map((f) => { const a = alt; alt += f.kg; return a; }); kutuKg = alt;
    const diz = (b, i) => { kovaya(n, i, boy(b), b.kg, altlar[i], U); };
    const no = sira.indexOf(diri); koy(kova, sira.filter((f) => f !== diri), (b, i) => diz(b, i < no ? i : i + 1));
    koy(canli, diri ? [diri] : [], (b) => { diz(b, no); canli.position.set(KOVA[0], KOVA[1] + 0.12, KOVA[2]); n.position.sub(canli.position); });
    // su kovası: burunları aşağıda, dik durur
    koy(sukova, al('sukova'), (b, i, l) => { const L = Math.min(0.3, boy(b)), a = i * 2.4; n.scale.setScalar(L); n.position.set(SU_KOVASI[0] + Math.cos(a) * 0.05, SU_KOVASI[1] - 0.05 + L * 0.3, SU_KOVASI[2] + Math.sin(a) * 0.05); n.rotation.set(0, a, -Math.PI / 2 + 0.25, 'YXZ'); });
    koy(yer, al('guverte'), (b, i) => { const L = Math.min(0.9, boy(b)); n.scale.setScalar(L); n.position.set(0.2 + (zar(i + 2) - 0.5) * 0.2, 0.212 + L * 0.045 + (i % 3) * 0.014, 5.95 - (i % 5) * 0.17); n.rotation.set(Math.PI / 2, (i % 2 ? Math.PI : 0) + (zar(i) - 0.5) * 0.7, 0, 'YXZ'); });
  }
  // arkadaşların buzluğu: odadan gelen son birkaç balık. Hepsi tek çizimde
  const DOST = 6, dost = yiginKur(tekne); let dostSon = '';
  const ayri = (k) => k && (k[3] || karada(k[0], k[1])); // elde ya da iskelede: kovası tekneyle sallanmaz
  const eldeki = new Map(); // arkadaşın elindeki kova: balıkları kovaya bağlı durur
  function dostlar(l, kovaAl) { // [{ id, yer, b: [[tür, cm]…], d: doluluk 0-1, kv }]
    for (const [id, m] of eldeki) if (m.parent !== kovaAl(id) || !l.some((x) => x.id === id && ayri(x.kv))) { m.removeFromParent(); m.userData.doldur([]); eldeki.delete(id); }
    for (const x of l) if (ayri(x.kv) && !eldeki.has(x.id) && kovaAl(x.id)) { const m = yiginKur(kovaAl(x.id)); eldeki.set(x.id, m); m.userData.doldur(dizi(x)); }
    l = l.filter((x) => !eldeki.has(x.id)); const oz = JSON.stringify(l); if (oz === dostSon) return; dostSon = oz; const cik = [];
    for (const x of l.slice(0, 9)) { const Y = KOVA_YERI(x.yer); cik.push(...dizi(x, tm.compose(tp.set(x.kv?.[0] ?? Y.x, 0.205, x.kv?.[1] ?? Y.z), q3.setFromAxisAngle(Y1, x.kv?.[2] ?? (x.yer % 2 ? -1 : 1) * Math.PI / 2), T1))); }
    dost.userData.doldur(cik);
  }
  const kiloCm = (t, cm) => { const { kg: [k0, k1], cm: [l0, l1] } = TURLER[t]; return Math.max(0.01, k0 + (cm ** 3 - l0 ** 3) / (l1 ** 3 - l0 ** 3) * (k1 - k0)); };
  const tm = new THREE.Matrix4(), tp = new THREE.Vector3(), q3 = new THREE.Quaternion(), T1 = new THREE.Vector3(1, 1, 1), kilo = (d) => d.k ?? (d.d ?? 0) * 8; // eski sürüm yalnız doluluk yollar
  function dizi(x, M) { const cik = [], s = x.b.slice(-DOST).filter(([t]) => TURLER[t]); let alt = Math.max(0, kilo(x) - s.reduce((a, [t, cm]) => a + kiloCm(t, cm), 0));
    const V = ustKutu(x.q ?? ESKI); alt = Math.min(alt, Math.max(0, V.kg - s.reduce((a, [t, cm]) => a + kiloCm(t, cm), 0)));
    s.forEach(([t, cm], i) => { const kg = kiloCm(t, cm); kovaya(n, i, cm / 100, kg, alt, V); n.position.y += V.y; alt += kg; n.updateMatrix(); cik.push([t, M ? n.matrix.clone().premultiply(M) : n.matrix.clone()]); });
    return cik;
  }
  // odaya giden özet: buzluğumuzdaki son balıklar ve doluluk
  function ozet() { const y = para.yerler(), l = para.liste.filter((f, i) => y[i] === 'kova'); const k = l.reduce((t, f) => t + f.kg, 0); return { ne: 'kovam', b: l.slice(-DOST).map((f) => [f.t, Math.round(boy(f) * 100)]), d: Math.round(Math.min(1, k / 8) * 10) / 10, k: Math.round(k), z: para.buz > 0 ? 1 : 0, s: para.su > 0 ? 1 : 0, q: para.kutular }; }
  // üç beş dakikada bir, bir saniyelik hafif çırpınış; ses(uzaklık için yer) yalnız çırpınırken
  function canlan(dt, ses) {
    if (cT < 0) { if (!diri || diri.s < 94) return; if ((bekle -= dt) > 0) return; bekle = 180 + Math.random() * 120; cT = 0; ses(kg.position); }
    cT += dt; const g = Math.max(0, 1 - cT / 1.3); if (g === 0) cT = -1;
    canli.rotation.set(Math.sin(cT * 31) * 0.16 * g, Math.sin(cT * 23) * 0.5 * g, Math.sin(cT * 37) * 0.14 * g); canli.position.y = KOVA[1] + 0.12 + Math.abs(Math.sin(cT * 14)) * 0.035 * g;
  }
  para.dinle(guncelle); setInterval(guncelle, 5000); guncelle();
  const asa = new THREE.Vector3();
  return { get ic() { return icYuz(kutuKg, para.buz > 0, U, para.su > 0); }, dostIc: (d) => icYuz(kilo(d), d.z, ustKutu(d.q ?? ESKI), d.s), get uzun() { return uzun; }, dolu: (d) => kilo(d) > 0 || !!d.z, goster(v) { kg.visible = v; }, guncelle, canlan, cirpinsin() { bekle = 0; }, dostlar, ozet, tasi(k) { if (k) { kg.position.copy(asa.set(0, U.y, 0).applyQuaternion(k.quaternion)).add(k.position); kg.quaternion.copy(k.quaternion); } } };
}