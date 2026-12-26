// Balığı tekneye alma: ağzındaki iğnenin görünümü ve kepçe.
import * as THREE from 'three';

// yer: iğnenin oturduğu nokta (balık modeli birimi, +x baş). tutma: kaldırırken dayanma gücü
export const IGNE_YERI = {
  damak: { ad: 'üst damakta', durum: 'sağlam', tutma: 1, dx: -0.035, dy: 0.012 },
  kose: { ad: 'çene köşesinde', durum: 'sağlam', tutma: 0.85, dx: -0.085, dy: -0.018 },
  dudak: { ad: 'dudak ucunda', durum: 'ZAYIF', tutma: 0.35, dx: -0.006, dy: -0.012 },
};

export function igneTak(model, yer) {
  igneSok(model);
  const agiz = model.userData.agiz, y = IGNE_YERI[yer];
  const altin = new THREE.MeshBasicMaterial({ color: 0xffd166, depthTest: false });
  const g = new THREE.Group();
  const kanca = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 8, 20, Math.PI * 1.4), altin);
  kanca.rotation.z = Math.PI * 0.8;
  const sap = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.06, 6), altin);
  sap.position.set(0.03, 0.02, 0); sap.rotation.z = -0.6;
  g.add(kanca, sap);
  g.position.set(agiz.x + y.dx, agiz.y + y.dy, 0);
  g.traverse((n) => { n.renderOrder = 5; });
  model.add(g);
  model.userData.igne = g;
}

export function igneSok(model) {
  const g = model?.userData.igne;
  if (!g) return;
  model.remove(g);
  g.traverse((n) => n.geometry?.dispose());
  model.userData.igne = null;
}

export function kepceKur(sahne) {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xb8c2c8, roughness: 0.3, metalness: 0.9 });
  const cember = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.014, 8, 40), metal);
  cember.rotation.x = Math.PI / 2;
  const ag = new THREE.Mesh(new THREE.SphereGeometry(0.33, 20, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x1b2a2f, wireframe: true, transparent: true, opacity: 0.75 }));
  ag.scale.y = 1.15;
  const sap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 10), metal);
  const govde = new THREE.Group(); govde.add(cember, ag);
  g.add(govde, sap);
  g.visible = false;
  sahne.add(g);
  const EL = new THREE.Vector3(-0.45, 1.05, -0.1), yon = new THREE.Vector3(), uc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  return {
    sil() { g.removeFromParent(); g.traverse((n) => { n.geometry?.dispose(); n.material?.dispose(); }); },
    // el: sapı tutan el. yer: ağzın (çemberin) merkezi; boy: balığa göre büyüklük
    goster(yer, boy = 1, el = EL) {
      g.visible = !!yer;
      if (!yer) return;
      govde.position.copy(yer); govde.scale.setScalar(boy);
      // sap, çemberin ele bakan kenarına bağlanır
      yon.set(el.x - yer.x, 0, el.z - yer.z); const u = yon.length(); if (u > 0.01) yon.multiplyScalar(0.34 * boy / u);
      uc.copy(yer).add(yon); yon.subVectors(uc, el);
      sap.position.copy(el).addScaledVector(yon, 0.5);
      sap.scale.y = Math.max(0.05, yon.length()); yon.normalize();
      sap.quaternion.setFromUnitVectors(Y, yon);
    },
  };
}
