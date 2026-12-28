// Küpeştedeki olta: elden bırakılınca kelepçeli tutucuya oturur, kendi yerinde durur. Odadakilerin oltası da burada çizilir.
import * as THREE from 'three';
import { makineYap } from './uzak.js';
import { etiket } from './yemkutusu.js';
import { genislik, kupeste, KIC, karada, kamarada, kattaMi } from './tekne.js';

// küpeşteye bir adım yakın mıyız, hangi yanda
export function kupesteYeri(k, menzil = 1) {
  if (kattaMi(k) || karada(k.x, k.z) || kamarada(k.x, k.z) || k.z < -7.4 || k.z > KIC - 0.7) return null;
  const yon = k.x < 0 ? -1 : 1, x = genislik(k.z); return x - Math.abs(k.x) < menzil ? { x: yon * (x - 0.04), z: k.z, yon } : null;
}
export function oltalikKur(tekne) {
  const liste = new Map(), metal = new THREE.MeshLambertMaterial({ color: 0xb9c2c7 }), koyu = new THREE.MeshLambertMaterial({ color: 0x15171a }), mantar = new THREE.MeshLambertMaterial({ color: 0x8a6238 }), govdeM = new Map(), telM = new THREE.LineBasicMaterial({ color: 0xdfe8ec, transparent: true, opacity: 0.55 });
  const geo = { tup: new THREE.CylinderGeometry(0.03, 0.026, 0.3, 10, 1, true).translate(0, 0.1, 0), kelepce: new THREE.BoxGeometry(0.07, 0.05, 0.09), sap: new THREE.CylinderGeometry(0.016, 0.019, 0.62, 8).translate(0, 0.27, 0), dugum: new THREE.CylinderGeometry(0.021, 0.021, 0.03, 8), govde: new THREE.CylinderGeometry(0.0035, 0.0135, 2, 7).translate(0, 1.58, 0), halka: new THREE.TorusGeometry(1, 0.13, 4, 10) };
  metal.side = THREE.DoubleSide;
  const kur = (renk) => {
    const g = new THREE.Group(), e = (ge, m, y = 0) => { const n = new THREE.Mesh(ge, m); n.position.y = y; g.add(n); return n; };
    if (!govdeM.has(renk)) govdeM.set(renk, new THREE.MeshLambertMaterial({ color: renk }));
    e(geo.tup, metal); e(geo.kelepce, metal, -0.03); e(geo.sap, mantar); e(geo.dugum, koyu, 0.3); e(geo.dugum, koyu, 0.58); e(geo.govde, govdeM.get(renk));
    const mk = makineYap(); mk.position.set(0, 0.44, 0); mk.rotation.set(-Math.PI / 2, 0, 0); g.add(mk);
    const nokta = [new THREE.Vector3(0, 0.44, 0.1)];
    for (const [y, r] of [[0.95, 0.024], [1.35, 0.017], [1.75, 0.012], [2.15, 0.009], [2.57, 0.007]]) { const h = e(geo.halka, metal, y); h.scale.setScalar(r); h.position.z = 0.012 + r; h.rotation.x = Math.PI / 2; nokta.push(new THREE.Vector3(0, y, 0.012 + r)); }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(nokta), telM)); g.userData.renk = renk;
    return g;
  };
  // tutucunun altında iple asılı ad levhası; içeriden okunur
  const levhaG = new THREE.PlaneGeometry(0.34, 0.085), arkaG = new THREE.BoxGeometry(0.36, 0.102, 0.012), ipG = new THREE.CylinderGeometry(0.0025, 0.0025, 0.1, 4);
  const levha = (ad) => {
    const g = new THREE.Group(), y = new THREE.Mesh(levhaG, new THREE.MeshLambertMaterial({ map: etiket(ad) })); y.position.z = 0.007; g.add(y, new THREE.Mesh(arkaG, mantar));
    for (const s of [-1, 1]) { const i = new THREE.Mesh(ipG, koyu); i.position.set(s * 0.055, 0.092, 0); i.rotation.z = s * 0.85; g.add(i); }
    g.userData.yazi = y; return g;
  };
  const sil = (k) => { k.removeFromParent(); const y = k.userData.yazi; if (y) { y.material.map.dispose(); y.material.dispose(); } };
  return {
    // l: [{ id, x, z, yon, renk, ad }]
    diz(l) {
      for (const [id, g] of liste) if (!l.some((y) => y.id === id)) { sil(g.userData.levha); tekne.remove(g); liste.delete(id); }
      for (const y of l) {
        let g = liste.get(y.id); if (g && (g.userData.renk !== y.renk || g.userData.ad !== y.ad)) { sil(g.userData.levha); tekne.remove(g); g = null; }
        if (!g) { g = kur(y.renk); liste.set(y.id, g); g.userData.ad = y.ad; g.userData.levha = levha(y.ad || '?'); g.userData.an = performance.now(); tekne.add(g, g.userData.levha); }
        const i = Math.max(0, 1 - (performance.now() - g.userData.an) / 450), us = i * i * 0.45; g.position.set(y.x - y.yon * us * 0.8, kupeste(y.z) + 0.06 + us, y.z); g.rotation.set(0, 0, -y.yon * 0.42);
        const e = g.userData.levha; e.position.set(y.x - y.yon * 0.085, kupeste(y.z) - 0.125, y.z); e.rotation.y = -y.yon * Math.PI / 2;
      }
    },
    say: () => liste.size,
  };
}
