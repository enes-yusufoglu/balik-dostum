// Balığı tekneye alma: ağzındaki iğnenin görünümü ve kepçe.
import * as THREE from 'three';

// yer: iğnenin oturduğu nokta (balık modeli birimi, +x baş). tutma: kaldırırken dayanma gücü
export const IGNE_YERI = {
  damak: { ad: 'üst damakta', durum: 'sağlam', tutma: 1, dx: -0.035, dy: 0.012 },
  kose: { ad: 'çene köşesinde', durum: 'sağlam', tutma: 0.85, dx: -0.085, dy: -0.018 },
  dudak: { ad: 'dudak ucunda', durum: 'ZAYIF', tutma: 0.35, dx: -0.006, dy: -0.012 },
  yutmus: { ad: 'boğazında', durum: 'yutmuş', tutma: 1, dx: -0.12, dy: -0.005 },
};

// Gerçek tür: iğne kendi boyunda ve kendi biçiminde durur. Göz (halka) misina yönünde, sap ağzın içinde, uç saplandığı yerden dışarı çıkar.
// w: iğnenin açıklığı, balık boyunun payı olarak. Etin içinde kalan kısım soluk görünür, dışarıda kalan parlar.
const metal = new THREE.MeshStandardMaterial({ color: 0xe8edf0, roughness: 0.22, metalness: 0.75, emissive: 0x2a3034 });
const golge = new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.34, depthTest: false, depthWrite: false });
function gercekIgne(w) {
  const r = w / 2, boy = w * 2.3, tel = w * 0.075, n = [];
  n.push([0, 0], [-boy * 0.5, 0], [-boy, 0]);
  for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI; n.push([-boy - Math.sin(a) * r, r - Math.cos(a) * r]); }
  n.push([-boy + w * 0.55, w * 0.98], [-boy + w * 1.05, w * 0.9]); // uç hafif içe bakar
  const yol = new THREE.CatmullRomCurve3(n.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'catmullrom', 0.2);
  const g = new THREE.Group(), ekle = (geo, x = 0, y = 0, rz = 0) => { for (const m of [metal, golge]) { const p = new THREE.Mesh(geo, m); p.position.set(x, y, 0); p.rotation.z = rz; p.renderOrder = m === golge ? 5 : 1; g.add(p); } };
  ekle(new THREE.TubeGeometry(yol, 40, tel, 7));
  ekle(new THREE.TorusGeometry(tel * 1.9, tel * 0.75, 6, 14), tel * 2.2, 0);
  ekle(new THREE.ConeGeometry(tel, w * 0.3, 7), -boy + w * 1.18, w * 0.875, -Math.PI / 2 - 0.12);
  ekle(new THREE.ConeGeometry(tel * 0.7, w * 0.26, 5), -boy + w * 0.86, w * 0.8, Math.PI / 2 + 0.55); // damak (geri dönen çentik)
  g.userData.boy = boy;
  return g;
}
const DURUS = { // [göz ağızdan ne kadar önde (iğne boyu payı), yükseklik, yana açı, dik açı]
  damak: [0.42, -0.3, 0.12, 0.1], kose: [0.3, -0.35, 0.8, -0.06], dudak: [0.86, -0.55, 0.3, 0.28], yutmus: [-0.9, 0, 0.2, 0],
};
export function igneTakGercek(model, yer, acik, olcek) {
  igneSok(model);
  const agiz = model.userData.agiz, w = Math.max(0.022, Math.min(0.07, acik * 1.15 / Math.max(0.05, olcek))), [on, yuk, yan, dik] = DURUS[yer] ?? DURUS.kose;
  const g = gercekIgne(w); g.rotation.order = 'YZX'; g.rotation.set(yan, 0, dik);
  g.position.set(agiz.x + g.userData.boy * on, agiz.y + w * yuk, yer === 'kose' ? 0.016 : 0);
  model.add(g); model.userData.igne = g;
}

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
