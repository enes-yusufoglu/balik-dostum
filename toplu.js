// Güvertedeki ufak eşya: kıpırdamayan düz renkli parçalar kendiliğinden tek ağda çizilir. Görüntü aynı kalır, ekran kartına giden çizim azalır.
// Bir parça oynar, gizlenir, renk ya da malzeme değiştirirse o karede ağdan ayrılıp yine kendi başına çizilir.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { boyali } from './birlestir.js';

const EN_KOSE = 9000, BEKLE = 3; // bu kadar tur (1 sn) değişmeyen parça katılır
const uygun = (n) => {
  const m = n.material, g = n.geometry;
  return n.isMesh && !n.isInstancedMesh && !n.isSkinnedMesh && !Array.isArray(m) && (m.isMeshLambertMaterial || (m.isMeshStandardMaterial && !m.isMeshPhysicalMaterial))
    && m.visible && !m.transparent && !m.map && !m.normalMap && !m.roughnessMap && !m.metalnessMap && !m.emissiveMap && !m.aoMap && !m.bumpMap && !m.alphaMap && !m.lightMap && !m.envMap && !m.alphaTest && !m.wireframe && !m.flatShading && !m.polygonOffset && m.depthWrite && m.depthTest && m.colorWrite && !m.clippingPlanes
    && !(m.emissive.getHex() && m.emissiveIntensity) && !Object.hasOwn(m, 'onBeforeCompile') && !Object.hasOwn(m, 'customProgramCacheKey') && !Object.hasOwn(n, 'onBeforeRender') && !Object.hasOwn(n, 'onAfterRender')
    && !n.renderOrder && !n.morphTargetInfluences && !g.groups.length && g.drawRange.start === 0 && g.drawRange.count === Infinity && g.attributes.normal && g.attributes.position?.count <= EN_KOSE && (!g.attributes.color || !m.vertexColors || !g.attributes.color.isInterleavedBufferAttribute);
};
const tur = (n) => { const m = n.material; return [m.type, m.side, m.fog, m.toneMapped, m.isMeshStandardMaterial ? m.roughness + '/' + m.metalness + '/' + m.envMapIntensity : m.reflectivity, n.castShadow, n.receiveShadow].join(); };
// parçayla kök arasındaki yerin sayıları: biri değişirse parça oynamış demektir
const yaz = (n, kok, d) => {
  let i = 0; const m = n.material, a = n.geometry.attributes;
  d[i++] = m.id; d[i++] = m.color.r; d[i++] = m.color.g; d[i++] = m.color.b; d[i++] = m.side + (m.transparent ? 8 : 0) + (m.visible ? 16 : 0); d[i++] = m.emissive ? m.emissive.r + m.emissive.g + m.emissive.b : 0;
  d[i++] = n.geometry.id; d[i++] = a.position.version ?? 0; d[i++] = a.color?.version ?? 0; d[i++] = n.geometry.drawRange.count;
  let k = n; for (; k && k !== kok; k = k.parent) {
    d[i++] = k.id; d[i++] = k.visible ? 1 : 0;
    if (k.matrixAutoUpdate) { const p = k.position, q = k.quaternion, s = k.scale; d[i++] = p.x; d[i++] = p.y; d[i++] = p.z; d[i++] = q.x; d[i++] = q.y; d[i++] = q.z; d[i++] = q.w; d[i++] = s.x; d[i++] = s.y; d[i++] = s.z; }
    else for (const e of k.matrix.elements) d[i++] = e;
  }
  d.length = i; return !!k;
};
const ayni = (a, b) => { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i] && !(a[i] !== a[i] && b[i] !== b[i])) return false; return true; };

export function topluKur(kok) {
  const bilgi = new WeakMap(), ust = new THREE.Group(), gecici = []; ust.name = 'toplu'; kok.add(ust);
  let uyeler = [], aglar = [], bak = 0, sonKur = -1e9, sn = 0;
  const ayir = (u) => { u.icinde = false; u.n.layers.mask = u.maske; u.n.userData.toplu = false; };
  const bosalt = () => { for (const u of uyeler) if (u.icinde) ayir(u); for (const a of aglar) { ust.remove(a); a.geometry.dispose(); a.material.dispose(); } uyeler = []; aglar = []; };
  function kur(liste) {
    bosalt(); kok.updateMatrixWorld(true); const ters = kok.matrixWorld.clone().invert(), kume = new Map(), M = new THREE.Matrix4();
    for (const u of liste) { M.multiplyMatrices(ters, u.n.matrixWorld); if (M.determinant() <= 0) continue; const t = tur(u.n) + (M.elements[14] < -2); if (!kume.has(t)) kume.set(t, []); kume.get(t).push([u, M.clone()]); }
    for (const l of kume.values()) {
      if (l.length < 3) continue;
      const p = l.map(([u, m]) => boyali(u.n, m)), g = mergeGeometries(p), malz = l[0][0].n.material.clone(); malz.color.setHex(0xffffff); malz.vertexColors = true; malz.name = '';
      const ag = new THREE.Mesh(g, malz); ag.castShadow = l[0][0].n.castShadow; ag.receiveShadow = l[0][0].n.receiveShadow; ag.userData.isindi = 2; let bas = 0;
      l.forEach(([u], i) => { u.ag = ag; u.bas = bas; u.son = bas += p[i].index.count; u.icinde = true; u.maske = u.n.layers.mask || 1; u.n.layers.mask = 0; u.n.userData.toplu = true; uyeler.push(u); p[i].dispose(); });
      ust.add(ag); aglar.push(ag);
    }
  }
  function tara() {
    const hazir = [];
    kok.traverseVisible((n) => {
      if (!n.isMesh || n.parent === ust) return; let u = bilgi.get(n);
      if (u?.icinde) { hazir.push(u); return; }
      if (u?.kopus > 3 || !uygun(n)) return; // sık oynayan parça hep ayrı kalır
      if (!u) bilgi.set(n, u = { n, iz: [], tur: 0, kopus: 0, icinde: false });
      yaz(n, kok, gecici); if (ayni(gecici, u.iz)) u.tur++; else { u.tur = 0; u.iz = gecici.slice(); }
      if (u.tur >= BEKLE) hazir.push(u);
    });
    return hazir;
  }
  return {
    get sayi() { return [uyeler.filter((u) => u.icinde).length, aglar.length]; }, bosalt,
    // her karede çizimden hemen önce
    guncelle(dt) {
      sn += dt;
      for (const u of uyeler) {
        if (!u.icinde || (yaz(u.n, kok, gecici) && ayni(gecici, u.iz))) continue;
        ayir(u); u.kopus++; u.tur = 0; const ix = u.ag.geometry.index; ix.array.fill(0, u.bas, u.son); ix.needsUpdate = true;
      }
      if ((bak += dt) < 1) return; bak = 0;
      const h = tara(), yeni = h.filter((u) => !u.icinde).length;
      if (yeni >= 5 && sn - sonKur > (aglar.length ? 25 : 0)) { sonKur = sn; kur(h); }
    },
  };
}
