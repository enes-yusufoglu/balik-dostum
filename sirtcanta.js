// Kişisel balıkçı çantası: sırtta çapraz duran uzun ve geniş kılıf. Olta uzun gözde, takım öndeki iki cepte durur.
// Olta çantadaysa kamışın ucu ve makinenin kabarıklığı görünür. Bütün parçalar tek ağdır: kişi başına bir iki çizim.
import * as THREE from 'three';
import { birlestir } from './birlestir.js';
import { etiket, GOVDE } from './yemkutusu.js';

const mat = (c) => new THREE.MeshLambertMaterial({ color: c });
const koyu = mat(0x1d2420), kayis = mat(0x15191b), fermuar = mat(0xa9b4ba), file = mat(0x39434a);
const kapsul = new THREE.CapsuleGeometry(0.5, 1, 4, 12), halka = new THREE.TorusGeometry(0.24, 0.014, 5, 22), kutu = new THREE.BoxGeometry(1, 1, 1);

export function sirtCanta(no, ad, kamisRengi) {
  const g = new THREE.Group(), egik = new THREE.Group(), renk = mat(GOVDE[(no ?? 0) % GOVDE.length]);
  const e = (kok, ge, m, x, y, z, a, b, c) => { const n = new THREE.Mesh(ge, m); n.position.set(x, y, z); n.scale.set(a, b, c); kok.add(n); return n; };
  e(egik, kapsul, renk, 0, 0, 0, 0.23, 0.62, 0.13); // uzun gövde: 1,24 m
  e(egik, kapsul, koyu, 0, -0.5, 0, 0.236, 0.13, 0.136); e(egik, kapsul, koyu, 0, 0.55, 0, 0.2, 0.08, 0.12); // taban ve ağız koruması
  e(egik, kapsul, renk, 0, -0.24, 0.06, 0.25, 0.17, 0.13); e(egik, kapsul, file, 0, 0.14, 0.055, 0.2, 0.13, 0.1); // büyük takım cebi, üstte file cep
  e(egik, kutu, fermuar, 0.085, 0.02, 0.052, 0.006, 0.95, 0.006); e(egik, kutu, fermuar, 0, -0.13, 0.115, 0.19, 0.006, 0.006);
  for (const y of [0.36, -0.42]) e(egik, kutu, kayis, 0, y, 0.004, 0.236, 0.028, 0.138);
  egik.rotation.z = 0.42; egik.position.set(-0.01, 0.1, 0.05); g.add(egik);
  const a = e(g, halka, kayis, 0, 0.1, -0.1, 0.95, 1.25, 1); a.rotation.set(0.1, 0, 0.5);
  birlestir(egik, { kaba: true });
  const yaz = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.0425), new THREE.MeshLambertMaterial({ map: etiket(ad || 'Çantam') })); yaz.position.set(0, -0.24, 0.127); egik.add(yaz);
  const olta = new THREE.Group(); // yalnız olta çantadayken görünür
  e(olta, new THREE.CylinderGeometry(0.006, 0.012, 0.62, 6), mat(kamisRengi), 0.03, 0.88, 0, 1, 1, 1); e(olta, new THREE.CylinderGeometry(0.005, 0.01, 0.5, 6), mat(kamisRengi), -0.03, 0.82, 0.01, 1, 1, 1);
  e(olta, kapsul, renk, -0.02, 0.36, 0.06, 0.13, 0.07, 0.11); birlestir(olta, { kaba: true }); egik.add(olta);
  g.position.set(0, 1.2, 0.17);
  g.traverse((n) => { if (n.isMesh) n.castShadow = false; });
  return { g, renk: kamisRengi, ad, no, dolu(v) { olta.visible = v; }, birak() { g.removeFromParent(); g.traverse((n) => { if (n.isMesh && ![kapsul, halka, kutu].includes(n.geometry)) n.geometry.dispose(); }); yaz.material.map.dispose(); yaz.material.dispose(); } };
}
