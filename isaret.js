// Yemlenen yer su üstünde küçük bir işaret şamandırasıyla belli olur: sarı top, ortasından geçen çubuk, ucunda bez
import * as THREE from 'three';
import { birlestir } from './birlestir.js';

export function isaretKur(sahne) {
  const hepsi = [];
  const yap = () => {
    const g = new THREE.Group(), m = (renk) => new THREE.MeshStandardMaterial({ color: renk, roughness: 0.6 });
    const koy = (geo, mat, x, y) => { const p = new THREE.Mesh(geo, mat); p.position.set(x, y, 0); g.add(p); };
    koy(new THREE.SphereGeometry(0.11, 14, 10), m(0xf2b81f), 0, 0.03);
    koy(new THREE.CylinderGeometry(0.113, 0.113, 0.035, 14), m(0x2a2f33), 0, 0.03);
    koy(new THREE.CylinderGeometry(0.008, 0.008, 0.62, 6), m(0xd8d2c0), 0, 0.33);
    const bez = new THREE.PlaneGeometry(0.2, 0.13, 4, 1), p = bez.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + 0.1) * 26) * 0.018);
    bez.computeVertexNormals(); const kumas = m(0xe0492f); kumas.side = THREE.DoubleSide; koy(bez, kumas, 0.105, 0.56);
    birlestir(g, { ayri: true }); g.visible = false; sahne.add(g); return g;
  };
  // liste: [{ no, x, z }] tekneye göre. Yer akıntıyla kayarsa işaret de usulca kayar
  return (dt, liste, suY) => {
    liste.forEach((y, i) => {
      const g = hepsi[i] ??= yap(), yeni = g.userData.no !== y.no || !g.visible, k = yeni ? 1 : Math.min(1, dt * 3);
      g.userData.no = y.no; g.visible = true;
      g.position.x += (y.x - g.position.x) * k; g.position.z += (y.z - g.position.z) * k; g.position.y = suY(g.position.x, g.position.z);
      const e = 0.3; g.rotation.set((suY(g.position.x, g.position.z + e) - g.position.y) / e * 0.6, 0, -(suY(g.position.x + e, g.position.z) - g.position.y) / e * 0.6);
    });
    for (let i = liste.length; i < hepsi.length; i++) hepsi[i].visible = false;
  };
}
