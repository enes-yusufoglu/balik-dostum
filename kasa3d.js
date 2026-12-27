// Teknede görünen balık: kovada, strafor kutuda ve sığmayınca güvertede. Elde ne varsa o görünür, satılınca boşalır.
import * as THREE from 'three';
import { para } from './para.js';
import { TURLER } from './turler.js';
import { KOVA_YERI } from './tekne.js';

const EN_COK = 14, KUTU = [0.8, 0.22, 6.42];
const zar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5; return x - Math.floor(x); };
function balikGeo() { // 1 birim boy: yassı gövde, kuyruk
  const g = new THREE.SphereGeometry(0.5, 20, 12), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), k = x < 0 ? Math.max(0.16, 1 + x * 1.75) : 1; p.setXYZ(i, x * 0.86 + 0.07, p.getY(i) * 0.36 * k, p.getZ(i) * 0.17 * k); }
  const s = new THREE.BufferGeometry(), u = [[-0.34, 0, 0], [-0.52, 0.13, 0], [-0.44, 0, 0], [-0.34, 0, 0], [-0.44, 0, 0], [-0.52, -0.13, 0]], n0 = p.count, P = new Float32Array((n0 + 6) * 3); P.set(p.array); P.set(u.flat(), n0 * 3);
  s.setAttribute('position', new THREE.BufferAttribute(P, 3)); s.setIndex([...g.index.array, n0, n0 + 1, n0 + 2, n0 + 3, n0 + 4, n0 + 5]); s.computeVertexNormals();
  // sırtı koyu, karnı açık; gözün yeri kara
  const C = new Float32Array((n0 + 6) * 3); for (let i = 0; i < n0 + 6; i++) { const x = P[i * 3], y = P[i * 3 + 1], k = i >= n0 ? 0.42 : x > 0.36 && x < 0.44 && Math.abs(y - 0.03) < 0.05 ? 0.12 : y > 0.07 ? 0.34 : y > 0 ? 0.62 : y > -0.09 ? 0.9 : 1; C.fill(k, i * 3, i * 3 + 3); }
  s.setAttribute('color', new THREE.BufferAttribute(C, 3)); return s;
}
export function kasaKur(tekne) {
  let KOVA = [KOVA_YERI(0).x, 0.21, KOVA_YERI(0).z]; // kendi kovamız: yerimize göre
  const geo = balikGeo(), mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: true }), yap = () => { const m = new THREE.InstancedMesh(geo, mat, EN_COK); m.count = 0; m.frustumCulled = false; tekne.add(m); return m; };
  const kova = yap(), kutu = yap(), yer = yap(), n = new THREE.Object3D(), renk = new THREE.Color(), beyaz = new THREE.Color(0xffffff);
  // strafor kutu: yalnız alınınca durur, içinde buz varsa beyaz kırık buz görünür
  const straf = new THREE.Group(), sm = new THREE.MeshLambertMaterial({ color: 0xf6f8f8 }); straf.position.set(...KUTU); straf.visible = false; tekne.add(straf);
  for (const [w, h, d, x, y, z] of [[0.6, 0.03, 0.44, 0, 0.015, 0], [0.6, 0.26, 0.035, 0, 0.13, 0.205], [0.6, 0.26, 0.035, 0, 0.13, -0.205], [0.035, 0.26, 0.375, 0.283, 0.13, 0], [0.035, 0.26, 0.375, -0.283, 0.13, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), sm); m.position.set(x, y, z); straf.add(m); }
  const buz = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.024, 0), new THREE.MeshLambertMaterial({ color: 0xe4f4fb, emissive: 0x24343c }), 90); straf.add(buz);
  for (let i = 0; i < 90; i++) { n.position.set((zar(i) - 0.5) * 0.52, 0.1 + zar(i + 200) * 0.03, (zar(i + 400) - 0.5) * 0.36); n.rotation.set(zar(i + 9) * 6, zar(i + 19) * 6, 0); n.scale.setScalar(0.7 + zar(i + 77) * 0.8); n.updateMatrix(); buz.setMatrixAt(i, n.matrix); }
  let son = '';
  function koy(m, l, f) {
    m.count = Math.min(EN_COK, l.length);
    l.slice(-EN_COK).forEach((b, i) => { n.scale.setScalar(1); f(b, i, m.count); n.scale.y *= (TURLER[b.t].en ?? 0.3) / 0.36; n.updateMatrix(); m.setMatrixAt(i, n.matrix); m.setColorAt(i, renk.set(TURLER[b.t].yan ?? "#9fb0b8").lerp(beyaz, 0.25)); });
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }
  const boy = (b) => { const { kg: [k0, k1], cm: [l0, l1] } = TURLER[b.t]; return Math.cbrt(Math.max(1, l0 ** 3 + (b.kg - k0) / (k1 - k0) * (l1 ** 3 - l0 ** 3))) / 100; };
  function guncelle() {
    const y = para.yerler(), oz = para.liste.map((f, i) => f.no + y[i][0] + y[i][1]).join() + para.kutu + (para.buz > 0); if (oz === son) return; son = oz;
    const al = (...k) => para.liste.filter((f, i) => k.includes(y[i])), dolu = Math.min(1, al('kova').reduce((t, f) => t + f.kg, 0) / 8);
    straf.visible = !!para.kutu; buz.visible = para.buz > 0;
    // kovada baş aşağı: kuyruklar ağızdan görünür, kova doldukça yükselir
    koy(kova, al('kova'), (b, i) => { const L = Math.min(0.42, boy(b)), a = i * 2.4, r = 0.03 + 0.055 * Math.sqrt((i + 0.5) / EN_COK); n.scale.setScalar(L); n.position.set(KOVA[0] + Math.cos(a) * r, KOVA[1] + Math.max(0.03 + L * 0.5, 0.15 + dolu * 0.07), KOVA[2] + Math.sin(a) * r); n.rotation.set((zar(i) - 0.5) * 0.35, a, -Math.PI / 2 + (zar(i + 5) - 0.5) * 0.3, 'YXZ'); });
    koy(kutu, al('buz'), (b, i, t) => { const L = Math.min(0.5, boy(b)); n.scale.setScalar(L); n.position.set(KUTU[0] + (zar(i) - 0.5) * (0.5 - L), KUTU[1] + 0.14 + (i / t) * 0.05, KUTU[2] + ((i % 7) / 6 - 0.5) * 0.28); n.rotation.set(Math.PI / 2 + (zar(i + 3) - 0.5) * 0.3, (i % 2 ? Math.PI : 0) + (zar(i + 6) - 0.5) * 0.3, 0, 'YXZ'); });
    koy(yer, al('guverte'), (b, i) => { const L = Math.min(0.9, boy(b)); n.scale.setScalar(L); n.position.set(0.2 + (zar(i + 2) - 0.5) * 0.2, 0.215 + L * 0.085 + (i % 3) * 0.012, 5.95 - (i % 5) * 0.17); n.rotation.set(Math.PI / 2, (i % 2 ? Math.PI : 0) + (zar(i) - 0.5) * 0.7, 0, 'YXZ'); });
  }
  para.dinle(guncelle); setInterval(guncelle, 5000); guncelle();
  return { guncelle, yer(no) { const y = KOVA_YERI(no); if (y.x === KOVA[0] && y.z === KOVA[2]) return; KOVA = [y.x, 0.21, y.z]; son = ''; guncelle(); } };
}
