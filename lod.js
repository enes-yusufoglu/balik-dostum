// Uzaktaki ayrıntı: ekranda birkaç noktadan küçük kalacak parça çizilmez, yaklaşınca kendiliğinden belirir.
// Birleştirilmiş yapılarda (evler, dükkânlar) parçalar büyükten küçüğe dizilidir; uzakta yalnız büyükleri çizilir.
import * as THREE from 'three';
import { grafik } from './grafik.js';

const kure = new THREE.Sphere(), goz = new THREE.Vector3(), yer = new THREE.Vector3(), ters = new THREE.Matrix4(), olc = new THREE.Vector3();
// tek ağa birleşmiş yapıyı bağlı parçalarına ayırır, büyükten küçüğe dizer: görüntü aynı kalır, uzakta küçükler çizilmeyebilir
export function parcala(m) {
  const g = m.geometry, p = g.attributes.position, N = p.count, ix = g.index?.array, T = (ix ? ix.length : N) / 3 | 0, at = (i) => (ix ? ix[i] : i);
  const ust = new Int32Array(N), bul = (i) => { while (ust[i] !== i) { ust[i] = ust[ust[i]]; i = ust[i]; } return i; }, kose = new Map();
  for (let i = 0; i < N; i++) { ust[i] = i; const k = (Math.round(p.getX(i) * 250) + 32768) * 4294967296 + (Math.round(p.getY(i) * 250) + 32768) * 65536 + Math.round(p.getZ(i) * 250) + 32768, e = kose.get(k); if (e === undefined) kose.set(k, i); else ust[i] = bul(e); }
  for (let i = 0; i < T; i++) { const a = bul(at(i * 3)); ust[bul(at(i * 3 + 1))] = a; ust[bul(at(i * 3 + 2))] = a; }
  const L = new Map();
  for (let i = 0; i < T; i++) { const r = bul(at(i * 3)); let e = L.get(r); if (!e) L.set(r, e = { u: [], b: [1e9, 1e9, 1e9, -1e9, -1e9, -1e9] }); e.u.push(i); for (let j = 0; j < 3; j++) { const v = at(i * 3 + j); for (let q = 0; q < 3; q++) { const d = p.getComponent(v, q); if (d < e.b[q]) e.b[q] = d; if (d > e.b[q + 3]) e.b[q + 3] = d; } } }
  const S = [...L.values()].map((e) => ({ u: e.u, r: Math.hypot(e.b[3] - e.b[0], e.b[4] - e.b[1], e.b[5] - e.b[2]) / 2 })).sort((a, b) => b.r - a.r);
  const yeni = new (N > 65535 ? Uint32Array : Uint16Array)(T * 3), boy = [], son = []; let k = 0;
  for (const s of S) { for (const i of s.u) { yeni[k++] = at(i * 3); yeni[k++] = at(i * 3 + 1); yeni[k++] = at(i * 3 + 2); } boy.push(s.r); son.push(k); }
  g.setIndex(new THREE.BufferAttribute(yeni, 1)); m.userData.kademe = { boy, son };
}
// Kendi teknemiz: her yana bakarken bütünü çizilmesin. Ağ boyuna ve enine bölümlere ayrılır, arkada kalan bölüm çizilmez;
// bölümün içinde parçalar büyükten küçüğe dizilir, birkaç adım ötede noktaya dönen vida ve halka atlanır. Köşeler ortaktır, bellek artmaz.
export function bolumle(m, boy = 3.4) {
  const g = m.geometry, p = g.attributes.position; parcala(m); const ix = g.index.array, { boy: B, son } = m.userData.kademe; delete m.userData.kademe;
  const kutu = new Map(); let i = 0;
  const kat = (x, z) => Math.floor(z / boy) * 2 + (x > 0 ? 1 : 0), koy = (a, r, t) => { let e = kutu.get(a); if (!e) kutu.set(a, e = { l: [], boy: [], son: [] }); e.l.push(ix[t], ix[t + 1], ix[t + 2]); if (e.boy[e.boy.length - 1] === r) e.son[e.son.length - 1] = e.l.length; else { e.boy.push(r); e.son.push(e.l.length); } };
  B.forEach((r, k) => {
    if (r > 1.1) { for (; i < son[k]; i += 3) koy(kat((p.getX(ix[i]) + p.getX(ix[i + 1]) + p.getX(ix[i + 2])) / 3, (p.getZ(ix[i]) + p.getZ(ix[i + 1]) + p.getZ(ix[i + 2])) / 3), r, i); return; } // küpeşte, gövde: üçgen üçgen paylaşılır
    let x = 0, z = 0, n = 0; for (let t = i; t < son[k]; t++, n++) { x += p.getX(ix[t]); z += p.getZ(ix[t]); } const a = kat(x / n, z / n); for (; i < son[k]; i += 3) koy(a, r, i);
  });
  const L = []; for (const e of kutu.values()) {
    const h = new THREE.BufferGeometry(), k = new THREE.Box3(), dz = p.count > 65535 ? Uint32Array : Uint16Array; for (const [ad, a] of Object.entries(g.attributes)) h.setAttribute(ad, a); h.setIndex(new THREE.BufferAttribute(new dz(e.l), 1));
    for (const t of e.l) k.expandByPoint(yer.fromBufferAttribute(p, t)); h.boundingBox = k; h.boundingSphere = k.getBoundingSphere(new THREE.Sphere());
    const c = new THREE.Mesh(h, m.material); c.castShadow = m.castShadow; c.receiveShadow = m.receiveShadow; c.renderOrder = m.renderOrder; c.matrixAutoUpdate = false; c.userData = { asil: m.userData.asil ?? null, bolum: { boy: e.boy, son: e.son } }; m.add(c); L.push(c);
  }
  m.layers.mask = 0; m.userData.bolumler = L; return L; // asıl ağ yerinde durur, yalnız çizilmez
}
export function bolumAyrinti(liste, kamera) {
  const esik = grafik.d.uzak / 360 * Math.tan(kamera.fov * Math.PI / 360); goz.setFromMatrixPosition(kamera.matrixWorld);
  for (const c of liste) { const { boy, son } = c.userData.bolum, k = c.geometry.boundingSphere, en = Math.max(0.4, yer.copy(k.center).applyMatrix4(c.matrixWorld).distanceTo(goz) - k.radius) * esik; let a = 0, u = boy.length; while (a < u) { const o = (a + u) >> 1; if (boy[o] >= en) a = o + 1; else u = o; } const s = a ? son[a - 1] : 0; if (c.geometry.drawRange.count !== s) c.geometry.setDrawRange(0, s); }
}
// uzaktan bakılan ağın sade eşi: aynı küçük kareye, aynı yöne ve renge düşen köşeler birleşir. Kare ekranda yarım noktadan küçükken fark görünmez
export function uzakEs(geo, hucre) {
  const A = Object.entries(geo.attributes), p = geo.attributes.position, nr = geo.attributes.normal, r = geo.attributes.color, N = p.count, ix = geo.index?.array, T = (ix ? ix.length : N) / 3 | 0;
  const no = new Uint32Array(N), kume = new Map(), say = [], k = (v) => Math.round(v / hucre);
  for (let i = 0; i < N; i++) {
    const x = nr.getX(i), y = nr.getY(i), z = nr.getZ(i), a = Math.abs(x), b = Math.abs(y), c = Math.abs(z), yon = a > b && a > c ? (x > 0 ? 0 : 1) : b > c ? (y > 0 ? 2 : 3) : z > 0 ? 4 : 5;
    const ad = k(p.getX(i)) + ',' + k(p.getY(i)) + ',' + k(p.getZ(i)) + ',' + yon + (r ? ',' + Math.round(Math.sqrt(r.getX(i)) * 6) + ',' + Math.round(Math.sqrt(r.getY(i)) * 6) + ',' + Math.round(Math.sqrt(r.getZ(i)) * 6) : '');
    let e = kume.get(ad); if (e === undefined) { kume.set(ad, e = say.length); say.push(0); } no[i] = e; say[e]++;
  }
  const g = new THREE.BufferGeometry(), M = say.length;
  for (const [ad, a] of A) { const b = a.itemSize, d = new Float32Array(M * b); for (let i = 0; i < N; i++) for (let q = 0; q < b; q++) d[no[i] * b + q] += a.getComponent(i, q) / say[no[i]]; g.setAttribute(ad, new THREE.BufferAttribute(d, b)); }
  g.normalizeNormals(); const u = [], var_ = new Set();
  for (let i = 0; i < T; i++) {
    const a = no[ix ? ix[i * 3] : i * 3], b = no[ix ? ix[i * 3 + 1] : i * 3 + 1], c = no[ix ? ix[i * 3 + 2] : i * 3 + 2]; if (a === b || b === c || a === c) continue;
    const s = [a, b, c].sort((x, y) => x - y), f = s[0] * M * M + s[1] * M + s[2]; if (var_.has(f)) continue; var_.add(f); u.push(a, b, c);
  }
  g.setIndex(u); return g;
}
const bolunur = (m) => m.isMesh && !m.isInstancedMesh && !m.isSkinnedMesh && !Array.isArray(m.material) && !m.material.map && !m.material.alphaTest && !m.material.transparent && !m.geometry.groups.length && !m.geometry.morphAttributes.position && (m.geometry.index?.count ?? m.geometry.attributes.position.count) > 7500;
export function uzakAyrinti(kamera) {
  // 1. katman yalnız gözle görülür: denizdeki küçük aynada seçilmeyecek parça aynaya hiç çizilmez
  const bilgi = new WeakMap(); let bak = 0; kamera.layers.enable(1);
  // kökün içindeki yeri ve boyu bir kez ölçülür: kök tekneyle birlikte dönse de değişmez
  const olcu = (n) => {
    let b = bilgi.get(n); if (b) return b;
    if (n.isInstancedMesh) { if (!n.boundingSphere) n.computeBoundingSphere(); kure.copy(n.boundingSphere); } else { if (!n.geometry.boundingSphere) n.geometry.computeBoundingSphere(); kure.copy(n.geometry.boundingSphere); }
    n.updateWorldMatrix(true, false); olc.setFromMatrixScale(n.matrixWorld);
    b = { yer: -1, r: kure.radius * Math.max(olc.x, olc.y, olc.z), m: kure.center.clone() }; bilgi.set(n, b); return b;
  };
  return function guncelle(kokler, zorla) {
    if (!zorla && ++bak % 15) return; // saniyede birkaç kez yeter
    // eşik: ekranda kaç noktadan küçük olan atlanır; seviye yükseldikçe ayrıntı uzakta da kalır
    const nokta = grafik.d.uzak, tan = Math.tan(kamera.fov * Math.PI / 360), esik = nokta / 360 * tan, esikA = 8 / Math.max(128, grafik.d.yansima) * tan;
    goz.setFromMatrixPosition(kamera.matrixWorld); let ayrildi = false;
    for (const kok of kokler) kok?.traverseVisible((n) => {
      if (!n.isMesh || !n.geometry?.attributes.position || n.frustumCulled === false || n.userData.toplu) return;
      const b = olcu(n); if (!(b.r > 0)) return;
      const d = yer.copy(b.m).applyMatrix4(n.matrixWorld).distanceTo(goz), yakin = Math.max(0.5, d - b.r); let k = n.userData.kademe;
      if (!k && !ayrildi && kok.name === 'kiyi' && yakin > 25 && bolunur(n)) { parcala(n); k = n.userData.kademe; ayrildi = true; } // turda bir ağ: kare takılmasın
      if (k) { // büyükten küçüğe dizili parçalar: eşiği geçen son parçaya kadar çiz
        const en = yakin * esik; let a = 0, u = k.boy.length; while (a < u) { const o = (a + u) >> 1; if (k.boy[o] >= en) a = o + 1; else u = o; }
        n.geometry.setDrawRange(0, a ? k.son[a - 1] : 0); return;
      }
      const o = b.r / yakin, e = b.yer === 0 ? 0.85 : 1; // küçük pay: sınırda yanıp sönmesin
      const y = o < esik * e && !n.isSkinnedMesh ? 0 : o < esikA * (b.yer !== 2 ? 0.85 : 1) || n.isSkinnedMesh || n.name === 'tasDolgu' ? 2 : 1;
      if (y !== b.yer) { b.yer = y; n.layers.mask = y; } // 0 hiç, 2 yalnız göz, 1 göz ve ayna
    });
  };
}
