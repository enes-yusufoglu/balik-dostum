// Uzaktaki ayrıntı: ekranda birkaç noktadan küçük kalacak parça çizilmez, yaklaşınca kendiliğinden belirir.
// Birleştirilmiş yapılarda (evler, dükkânlar) parçalar büyükten küçüğe dizilidir; uzakta yalnız büyükleri çizilir.
import * as THREE from 'three';
import { grafik } from './grafik.js';

const kure = new THREE.Sphere(), goz = new THREE.Vector3(), yer = new THREE.Vector3(), ters = new THREE.Matrix4(), olc = new THREE.Vector3();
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
    const s = grafik.seviye, nokta = s <= 3 ? 2.4 : s <= 6 ? 1.6 : s <= 8 ? 1 : 0.6, tan = Math.tan(kamera.fov * Math.PI / 360), esik = nokta / 360 * tan, esikA = 8 / Math.max(128, grafik.d.yansima) * tan;
    goz.setFromMatrixPosition(kamera.matrixWorld);
    for (const kok of kokler) kok?.traverseVisible((n) => {
      if (!n.isMesh || !n.geometry?.attributes.position || n.frustumCulled === false) return;
      const b = olcu(n); if (!(b.r > 0)) return;
      const d = yer.copy(b.m).applyMatrix4(n.matrixWorld).distanceTo(goz), yakin = Math.max(0.5, d - b.r), k = n.userData.kademe;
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
