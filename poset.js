// Balık poşeti: kovadan alınan balıklar içine konur. Karada elimizde asılı durur, teknede kovanın yanına bırakılır.
import * as THREE from 'three';
import { yiginKur } from './balikyigin.js';
import { TURLER } from './turler.js';
import { para } from './para.js';
import { GOZ, KOVA_YERI, karada, yerVar, zemin } from './tekne.js';

const EN_COK = 7, zar = (n) => { const x = Math.sin(n * 91.7 + 47.3) * 43758.5; return x - Math.floor(x); };
const boy = (b) => { const { kg: [k0, k1], cm: [l0, l1] } = TURLER[b.t]; return Math.cbrt(Math.max(1, l0 ** 3 + (b.kg - k0) / (k1 - k0) * (l1 ** 3 - l0 ** 3))) / 100; };

export function posetKur({ tekne, konum, bakis, kovam, yerim }) {
  const g = new THREE.Group(), naylon = new THREE.MeshLambertMaterial({ color: 0xeaf3f6, transparent: true, opacity: 0.46, side: THREE.DoubleSide, depthWrite: false });
  // torba: dibi dolgun, ağzı büzülmüş; iki kulp
  const t = new THREE.LatheGeometry([[0.002, 0], [0.07, 0.004], [0.105, 0.05], [0.112, 0.13], [0.098, 0.22], [0.07, 0.3], [0.045, 0.34]].map(([x, y]) => new THREE.Vector2(x, y)), 18), p = t.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + Math.sin(Math.atan2(z, x) * 7 + y * 9) * 0.045 * Math.min(1, y * 5); p.setXYZ(i, x * k, y, z * k * 0.8); }
  t.computeVertexNormals(); g.add(new THREE.Mesh(t, naylon));
  for (const s of [-1, 1]) { const k = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.005, 5, 12, Math.PI), naylon); k.scale.y = 1.9; k.position.set(0, 0.33, s * 0.018); g.add(k); }
  const balik = yiginKur(g), n = new THREE.Object3D(); g.scale.set(1.18, 1.12, 1.18); g.visible = false; tekne.add(g);
  let son = '', adim = 0, eskiX = 0, eskiZ = 0, sal = 0, yer = null, yerT = 0;
  function doldur() {
    const l = para.posetteki(), oz = l.map((f) => f.no).join(); if (oz === son) return; son = oz; yerT = 0;
    // burunları dipte, kuyrukları ağızda; büyük olan dışarı taşar
    balik.userData.doldur(l.slice(-EN_COK).map((f, i) => {
      const L = Math.min(0.75, boy(f)), a = i * 2.4, r = Math.min(0.045, 0.012 * i), e = Math.PI / 2 - 0.03 - zar(i) * 0.1; n.scale.setScalar(L);
      n.position.set(Math.cos(a) * r, 0.03 + L * 0.47 + (i % 3) * 0.02, Math.sin(a) * r); n.rotation.set(0, a, -e, 'YXZ'); n.updateMatrix(); return [f.t, n.matrix.clone()];
    }));
  }
  function koyYeri() {
    let [x, z] = kovam.nerede(); if (kovam.elde || karada(x, z)) { const k = KOVA_YERI(yerim()); x = k.x; z = k.z; }
    for (const u of [0.34, 0.42]) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, X = x + Math.cos(a) * u, Z = z + Math.sin(a) * u; if (yerVar(X, Z, 0.12)) return [X, Z]; }
    return null;
  }
  return {
    g,
    guncelle(dt) {
      doldur(); if (!son) { g.visible = false; return; }
      const yol = Math.hypot(konum.x - eskiX, konum.z - eskiZ); eskiX = konum.x; eskiZ = konum.z; adim += Math.min(yol, 0.3) * 4.2;
      if (karada(konum.x, konum.z)) { // sol elde
        const s = Math.sin(bakis.yaw), c = Math.cos(bakis.yaw), i = 0.5, r = -0.34, it = Math.min(1, yol / Math.max(dt, 0.001) / 1.8); sal += (Math.sin(adim) * 0.13 * it - sal) * Math.min(1, dt * 7);
        g.position.set(konum.x - s * i + c * r, zemin(konum.x, konum.z)[0] + GOZ - 1.14, konum.z - c * i - s * r); g.rotation.set(sal, bakis.yaw, sal * 0.5, 'YXZ'); g.visible = true; return;
      }
      if ((yerT -= dt) <= 0) { yerT = 1; yer = koyYeri(); }
      g.visible = !!yer; if (yer) { g.position.set(yer[0], 0.207, yer[1]); g.rotation.set(0, 0.6, 0, 'YXZ'); }
    },
  };
}
