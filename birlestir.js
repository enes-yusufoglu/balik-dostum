// Birbirine göre kıpırdamayan parçaları tek çizime indirir: görüntü aynı kalır, ekran kartına giden çizim sayısı düşer.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const kural = (m, kaba) => [m.type, m.transparent, m.opacity, m.side, !!m.wireframe, !!m.flatShading, m.depthWrite,
  ...(kaba ? [Math.round((m.roughness ?? 0) * 3), Math.round(m.metalness ?? 0)] : [m.roughness, m.metalness]), m.emissive?.getHex()].join();

// geometriyi verilen konuma taşır, malzeme rengini köşelere yazar
export function boyali(n, matris) {
  const k = n.geometry, g = new THREE.BufferGeometry(), adet = k.attributes.position.count, m = n.material;
  g.setAttribute('position', k.attributes.position.clone());
  g.setAttribute('normal', k.attributes.normal.clone());
  g.applyMatrix4(matris);
  const renk = new Float32Array(adet * 3), es = m.vertexColors && k.attributes.color;
  for (let i = 0; i < adet; i++) {
    renk[i * 3] = m.color.r * (es ? es.getX(i) : 1); renk[i * 3 + 1] = m.color.g * (es ? es.getY(i) : 1); renk[i * 3 + 2] = m.color.b * (es ? es.getZ(i) : 1);
  }
  g.setAttribute('color', new THREE.BufferAttribute(renk, 3));
  g.setIndex(k.index ? Array.from(k.index.array) : Array.from({ length: adet }, (_, i) => i));
  return g;
}

// kok altındaki dokusuz parçaları tek ağa indirir; asıl malzemelerin rengi sonradan değişirse tazele() yeni rengi yazar
export function tekAg(kok, malz, haric = [], secili = null) {
  kok.updateMatrixWorld(true);
  const ters = kok.matrixWorld.clone().invert(), liste = [];
  const gez = (n) => { for (const c of n.children) { if (haric.includes(c) || !c.visible) continue; if (c.isMesh && !c.material.map && c.geometry.attributes.normal) liste.push(c); gez(c); } };
  if (secili) liste.push(...secili); else gez(kok);
  const parca = liste.map((n) => boyali(n, ters.clone().multiply(n.matrixWorld))), g = mergeGeometries(parca), m = new THREE.Mesh(g, malz);
  const boy = parca.map((p) => p.attributes.position.count), renk = liste.map((n) => n.material);
  for (const p of parca) p.dispose();
  const kose = liste.map((n) => (n.material.vertexColors ? n.geometry.attributes.color : null));
  const tazele = () => { const a = g.attributes.color; let i = 0; boy.forEach((b, k) => { const { r, g: y, b: v } = renk[k].color, e = kose[k]; for (let j = 0; j < b; j++, i++) a.setXYZ(i, r * (e ? e.getX(j) : 1), y * (e ? e.getY(j) : 1), v * (e ? e.getZ(j) : 1)); }); a.needsUpdate = true; };
  return { m, liste, tazele };
}

// hafif seviyelerde kökün düz renkli çocukları tek ağda çizilir; seviye yükselince asılları geri gelir. haric: ayrı kalacak malzeme adları
export function duzBirles(kok, sade, haric = []) {
  if (!kok) return null;
  let b = kok.userData.duzTek;
  if (!b) {
    if (!sade) return null;
    const l = kok.children.filter((n) => { const m = n.userData.asil ?? n.material; return n.isMesh && !n.isInstancedMesh && !n.isSkinnedMesh && n.visible && n.geometry.attributes.normal && !haric.includes(m.name) && !m.transparent; });
    if (l.length < 2) return null;
    b = tekAg(kok, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), [], l); b.m.castShadow = l.some((n) => n.castShadow); b.m.receiveShadow = true; kok.add(b.m); kok.userData.duzTek = b;
  }
  b.m.visible = sade; for (const n of b.liste) n.visible = !sade;
  return b;
}

// kok altındaki sabit parçaları birleştirir. ayri: yalnız doğrudan çocuklar, malzeme nesnesi korunur (rengi sonradan değişen parçalar için)
export function birlestir(kok, { kaba = false, ayri = false, bolge = 0 } = {}) {
  kok.updateMatrixWorld(true);
  const ters = kok.matrixWorld.clone().invert(), kume = new Map();
  const bak = (n) => {
    if (!n.isMesh || n.isInstancedMesh || n.isSkinnedMesh || Array.isArray(n.material) || n.material.map || !n.geometry.attributes.normal || (ayri && n.children.length)) return;
    const matris = ters.clone().multiply(n.matrixWorld);
    if (matris.determinant() <= 0) return;
    const a = (ayri ? n.material.uuid : kural(n.material, kaba)) + n.castShadow + n.receiveShadow + (bolge ? ':' + Math.round(matris.elements[12] / bolge) + ',' + Math.round(matris.elements[14] / bolge) : '');
    if (!kume.has(a)) kume.set(a, []);
    kume.get(a).push([n, matris]);
  };
  if (ayri) kok.children.forEach(bak); else kok.traverse((n) => { if (n !== kok) bak(n); });
  for (const liste of kume.values()) {
    if (liste.length < 2) continue;
    let kademe = null; // bolge: parçalar büyükten küçüğe dizilir, uzakta küçükler çizilmez (lod.js)
    if (bolge) {
      for (const l of liste) { const g = l[0].geometry; if (!g.boundingSphere) g.computeBoundingSphere(); l[2] = g.boundingSphere.radius * l[1].getMaxScaleOnAxis(); }
      liste.sort((a, b) => b[2] - a[2]); let son = 0; kademe = { boy: liste.map((l) => l[2]), son: liste.map(([n]) => (son += n.geometry.index?.count ?? n.geometry.attributes.position.count)) };
    }
    const ilk = liste[0][0], g = mergeGeometries(liste.map(([n, m]) => boyali(n, m)));
    let malz = ilk.material;
    if (ayri) g.deleteAttribute('color');
    else { malz = ilk.material.clone(); malz.color.setHex(0xffffff); malz.vertexColors = true; }
    const m = new THREE.Mesh(g, malz);
    if (kademe) m.userData.kademe = kademe;
    m.castShadow = ilk.castShadow; m.receiveShadow = ilk.receiveShadow;
    for (const [n] of liste) { n.removeFromParent(); n.geometry.dispose(); }
    kok.add(m);
  }
}

// eklemli insanı tek örtülü ağa çevirir: eklemler kemik olur, bir insan tek çizim eder
const EKLEM = /^(kalca|govde|bas|(omuz|dirsek|el|uyluk|diz|ayak)[SD])$/;
export function tekParca(g, golge) {
  g.updateMatrixWorld(true);
  const ters = g.matrixWorld.clone().invert(), kemik = [], parca = [], sil = [];
  const gez = (n, k) => {
    if (!n.visible) return;
    if (EKLEM.test(n.name)) { k = kemik.length; kemik.push(n); }
    if (n.isMesh && k >= 0) {
      const b = boyali(n, ters.clone().multiply(n.matrixWorld)), adet = b.attributes.position.count;
      const no = new Uint16Array(adet * 4), pay = new Float32Array(adet * 4);
      for (let i = 0; i < adet; i++) { no[i * 4] = k; pay[i * 4] = 1; }
      b.setAttribute('skinIndex', new THREE.BufferAttribute(no, 4)); b.setAttribute('skinWeight', new THREE.BufferAttribute(pay, 4));
      parca.push(b);
    }
    for (const c of n.children) gez(c, k);
  };
  gez(g, -1);
  if (!kemik.length || !parca.length) return;
  g.traverse((n) => { if (n === g || kemik.includes(n)) { if (n.isMesh) n.layers.disableAll(); } else if (n.isMesh) sil.push(n); });
  for (const n of sil) { if (!kemik.some((k) => { let u = k; while ((u = u.parent)) if (u === n) return true; return false; })) n.removeFromParent(); else n.layers.disableAll(); }
  const m = new THREE.SkinnedMesh(mergeGeometries(parca), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }));
  m.castShadow = m.receiveShadow = golge;
  g.add(m); m.updateMatrixWorld(true);
  m.bind(new THREE.Skeleton(kemik));
  m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.5);
}
