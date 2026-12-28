// Sahnenin yer hesabı: gizli nesneler (öbür kat, kullanılmayan takım, uzak yapı) her karede boşuna hesaplanmaz.
// Yalnız çizimden gelen çağrı hızlanır; elle istenen updateMatrixWorld(true) eskisi gibi her şeyi hesaplar.
import { Object3D, Material } from 'three';
// iki yüzü de görünen saydam parça tek seferde çizilir: iki geçişte three her karede malzemeyi yeniden kurar (karede 10-15 kurma)
Object.defineProperty(Material.prototype, 'forceSinglePass', { get: () => true, set() {} });
const temel = Object3D.prototype.updateMatrixWorld;
function yuru(n, zorla) {
  if (n.updateMatrixWorld !== temel) { n.updateMatrixWorld(zorla); return; } // kamera, ışık, kemikli gövde kendi yolunu bilir
  if (n.matrixAutoUpdate) n.updateMatrix();
  if (n.matrixWorldNeedsUpdate || zorla) {
    if (n.matrixWorldAutoUpdate) { if (n.parent) n.matrixWorld.multiplyMatrices(n.parent.matrixWorld, n.matrix); else n.matrixWorld.copy(n.matrix); }
    n.matrixWorldNeedsUpdate = false; zorla = true;
  }
  const c = n.children;
  for (let i = 0; i < c.length; i++) {
    const k = c[i];
    if (!k.visible) { k.uykuda = true; continue; }
    const uyandi = k.uykuda; if (uyandi) k.uykuda = false; // yeniden görünen parça bütün altıyla tazelenir
    yuru(k, zorla || uyandi);
  }
}
export function hizliMatris(sahne) {
  function hizli(zorla) {
    if (zorla) return temel.call(sahne, true);
    if (sahne.matrixAutoUpdate) sahne.updateMatrix();
    const c = sahne.children; let z = false;
    if (sahne.matrixWorldNeedsUpdate) { sahne.matrixWorld.copy(sahne.matrix); sahne.matrixWorldNeedsUpdate = false; z = true; }
    for (let i = 0; i < c.length; i++) { const k = c[i]; if (!k.visible) { k.uykuda = true; continue; } const u = k.uykuda; if (u) k.uykuda = false; yuru(k, z || u); }
  }
  sahne.updateMatrixWorld = hizli;
}
