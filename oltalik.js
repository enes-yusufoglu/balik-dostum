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
// küpeşteye gömülü sabit yuvalar (blender/tekne.py ile aynı yerler)
export const YUVA = [-1.1, 1.05, 3.2, 5.35, 7.5];
const yuvada = (y) => YUVA.some((z) => Math.abs(z - y.z) < 0.03);
// bırakılan olta en yakın boş yuvaya girer; hepsi doluysa ya da yuva uzaksa durduğu yerde kalır
export function yuvaBul(k, dolu = []) {
  let en = null, u = 1.12; for (const z of YUVA) { const f = Math.abs(z - k.z); if (f < u && !dolu.some((d) => d.yon === k.yon && Math.abs(d.z - z) < 0.12)) { u = f; en = z; } }
  return en === null ? k : { x: k.yon * (genislik(en) - 0.045), z: en, yon: k.yon };
}
export function oltalikKur(tekne) {
  const liste = new Map(), metal = new THREE.MeshLambertMaterial({ color: 0xb9c2c7 }), koyu = new THREE.MeshLambertMaterial({ color: 0x15171a }), mantar = new THREE.MeshLambertMaterial({ color: 0x8a6238 }), govdeM = new Map(), telM = new THREE.LineBasicMaterial({ color: 0xdfe8ec, transparent: true, opacity: 0.55 });
  const geo = { bilezik: new THREE.LatheGeometry([[0.031, 0.001], [0.033, 0.0055], [0.038, 0.007], [0.052, 0.0055], [0.056, 0.002], [0.056, -0.006]].map((n) => new THREE.Vector2(...n)), 24), delik: new THREE.CircleGeometry(0.032, 20).rotateX(-Math.PI / 2).translate(0, 0.0034, 0), sap: new THREE.CylinderGeometry(0.016, 0.019, 0.62, 8).translate(0, 0.27, 0), dugum: new THREE.CylinderGeometry(0.021, 0.021, 0.03, 8), govde: new THREE.CylinderGeometry(0.0035, 0.0135, 2, 7).translate(0, 1.58, 0), halka: new THREE.TorusGeometry(1, 0.13, 4, 10) };
  metal.side = THREE.DoubleSide;
  // yuvanın içi: ağzında bir parça ışık alan çelik duvar, aşağısı karanlık
  const k = document.createElement('canvas'); k.width = k.height = 64; const c = k.getContext('2d'), dg = c.createRadialGradient(32, 36, 14, 32, 32, 32); dg.addColorStop(0, '#050607'); dg.addColorStop(0.55, '#0d0f11'); dg.addColorStop(0.86, '#33383b'); dg.addColorStop(1, '#565d61'); c.fillStyle = dg; c.fillRect(0, 0, 64, 64);
  const icM = new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(k) }); icM.map.colorSpace = THREE.SRGBColorSpace;
  const icler = new THREE.InstancedMesh(geo.delik, icM, YUVA.length * 2), ko = new THREE.Object3D(); icler.name = 'oltaYuvasi';
  YUVA.forEach((z, i) => { for (const yon of [-1, 1]) { ko.position.set(yon * (genislik(z) - 0.045), kupeste(z) + 0.0465, z); ko.rotation.z = yon * 0.087; ko.updateMatrix(); icler.setMatrixAt(i * 2 + (yon > 0 ? 1 : 0), ko.matrix); } }); tekne.add(icler);
  const kur = (renk) => {
    const g = new THREE.Group(), e = (ge, m, y = 0) => { const n = new THREE.Mesh(ge, m); n.position.y = y; g.add(n); return n; };
    if (!govdeM.has(renk)) govdeM.set(renk, new THREE.MeshLambertMaterial({ color: renk }));
    e(geo.sap, mantar); e(geo.dugum, koyu, 0.3); e(geo.dugum, koyu, 0.58); e(geo.govde, govdeM.get(renk));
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
  // sabit yuvanın dışında duran olta için küpeşteye oturan aynı bilezik
  const bilezik = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo.bilezik, metal), new THREE.Mesh(geo.delik, icM)); return g; };
  const sil = (k) => { k.removeFromParent(); const y = k.userData.yazi; if (y) { y.material.map.dispose(); y.material.dispose(); } };
  return {
    // l: [{ id, x, z, yon, renk, ad }]
    diz(l) {
      for (const [id, g] of liste) if (!l.some((y) => y.id === id)) { sil(g.userData.levha); g.userData.bilezik.removeFromParent(); tekne.remove(g); liste.delete(id); }
      for (const y of l) {
        let g = liste.get(y.id); if (g && (g.userData.renk !== y.renk || g.userData.ad !== y.ad)) { sil(g.userData.levha); g.userData.bilezik.removeFromParent(); tekne.remove(g); g = null; }
        if (!g) { g = kur(y.renk); liste.set(y.id, g); g.userData.ad = y.ad; g.userData.levha = levha(y.ad || '?'); g.userData.an = performance.now(); g.userData.bilezik = bilezik(); tekne.add(g, g.userData.levha, g.userData.bilezik); }
        const i = Math.max(0, 1 - (performance.now() - g.userData.an) / 450), us = i * i * 0.45; g.position.set(y.x - y.yon * us * 0.8, kupeste(y.z) + 0.052 + us, y.z); g.rotation.set(0, 0, -y.yon * 0.42); const bz = g.userData.bilezik; bz.visible = !yuvada(y); bz.position.set(y.x, kupeste(y.z) + 0.0465, y.z); bz.rotation.z = y.yon * 0.087;
        const e = g.userData.levha; e.position.set(y.x - y.yon * 0.085, kupeste(y.z) - 0.125, y.z); e.rotation.y = -y.yon * Math.PI / 2;
      }
    },
    say: () => liste.size,
  };
}
