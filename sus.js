// Limanın süsü: beyaz duvarlara tırmanan begonvil, zeytinyağı tenekesinde sardunya, rıhtım lambaları arasında bayraklı ampul dizisi.
// Hepsi birkaç toplu çizimdir; yerler sabittir, odada herkes aynısını görür.
import * as THREE from 'three';

// [x, z, boy, yayılma, yön]: gövde yerden çıkar, tepede yön tarafına saçılır
const BEGONVIL = [[16.1, 23.2, 3.5, 2.1, 1], [-12.7, 25.9, 3.2, 1.9, -1], [-5.6, 37.7, 4.6, 2.6, 1], [8.1, 38.5, 4.8, 2.4, 1], [24.6, 38.5, 5, 2.4, -1], [-22.6, 37.6, 4.4, 2.3, 1], [-7.1, 24.2, 2.2, 1.1, 1]];
const SAKSI = [[15.4, 22.85], [16.9, 22.9], [17.4, 22.85], [-12.2, 25.4], [-12.1, 24.8], [-3.2, 37.4], [-1.8, 37.4], [10.8, 38.9], [11.5, 38.9], [-20.5, 37.4], [-9.9, 39.1], [-10.6, 39.1], [25.4, 38.3]];
const DIZI = [[-16, -6], [15, 24]];

export function susKur({ kok, isikNoktalari, DY, sade }) {
  let t = 71; const zar = () => { t = (t * 16807) % 2147483647; return t / 2147483647; }, ar = (a, b) => a + zar() * (b - a);
  const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
  for (let i = 0; i < 30; i++) { // üçer yapraklı çiçek öbeği
    const a = ar(0, 6.3), q = Math.sqrt(zar()) * 34, p = ar(0.72, 1) * 255 | 0; x.save(); x.translate(48 + Math.cos(a) * q, 48 + Math.sin(a) * q); x.rotate(ar(0, 6.3));
    for (let j = 0; j < 3; j++) { x.rotate(2.09); x.fillStyle = `rgb(${p},${p},${p})`; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(7, -5, 1, -11); x.quadraticCurveTo(-7, -5, 0, 0); x.fill(); }
    x.fillStyle = 'rgba(255,250,210,.9)'; x.fillRect(-1, -1, 2, 2); x.restore();
  }
  const doku = new THREE.CanvasTexture(c); doku.colorSpace = THREE.SRGBColorSpace;
  const o = new THREE.Object3D(), renk = new THREE.Color(), yer = [], dal = [], N = sade ? 170 : 300;
  const PEMBE = [0xd6246e, 0xe0357f, 0xb81f78, 0xc93a8e], YESIL = [0x4d6b2c, 0x5f7d38, 0x3f5b28];
  const biri = (k) => k[Math.floor(zar() * k.length)];
  for (const [bx, bz, boy, yay, yon] of BEGONVIL) {
    dal.push([bx, bz, boy]);
    for (let i = 0; i < N; i++) {
      const u = zar(), ust = u ** 0.55, g = 0.12 + yay * ust ** 2.2; // yukarı çıktıkça genişler
      const yx = bx + yon * ar(-0.35, 1) * g + ar(-0.1, 0.1), sark = Math.abs(yx - bx) * 0.22 * zar();
      const cicek = zar() < 0.3 + ust * 0.45;
      yer.push([yx, DY + 0.3 + ust * boy + ar(-0.3, 0.3) - sark, bz - ar(0.02, 0.18 + ust * 0.4), ar(0.26, 0.46), cicek ? biri(PEMBE) : biri(YESIL)]);
    }
  }
  for (const [sx, sz] of SAKSI) { const r = zar() < 0.65 ? 0xd2232a : 0xe86a8f; for (let i = 0; i < 16; i++) yer.push([sx + ar(-0.17, 0.17), DY + 0.36 + ar(0, 0.24), sz + ar(-0.17, 0.17), ar(0.12, 0.2), i % 3 ? biri(YESIL) : r]); }
  const cm = new THREE.MeshLambertMaterial({ map: doku, alphaTest: 0.45, side: THREE.DoubleSide });
  // ince yaprak ışığı iki yüzünden de alır: ışık yönü yaprağa değil göğe göre hesaplanır, arkası kararmaz
  cm.onBeforeCompile = (g) => { g.fragmentShader = g.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize((viewMatrix * vec4(0., 1., -.35, 0.)).xyz);'); };
  const cicekler = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), cm, yer.length);
  yer.forEach(([a, b, d, s, r], i) => { o.position.set(a, b, d); o.rotation.set(ar(-0.8, 0.5), Math.PI + ar(-0.9, 0.9), ar(0, 6.3)); o.scale.setScalar(s); o.updateMatrix(); cicekler.setMatrixAt(i, o.matrix); cicekler.setColorAt(i, renk.set(r).multiplyScalar(ar(0.75, 1.15))); });
  cicekler.computeBoundingSphere(); kok.add(cicekler);

  const govde = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.055, 1, 6).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: 0x5b4632 }), dal.length * 2);
  dal.forEach(([a, d, b], i) => [-0.05, 0.07].forEach((k, j) => { o.position.set(a + k, DY, d - 0.05); o.rotation.set(0, 0, k); o.scale.set(1, b * 0.8, 1); o.updateMatrix(); govde.setMatrixAt(i * 2 + j, o.matrix); }));
  govde.computeBoundingSphere(); kok.add(govde);

  // zeytinyağı tenekesi
  const e = document.createElement('canvas'); e.width = 64; e.height = 96; const y = e.getContext('2d');
  y.fillStyle = '#f4f1e6'; y.fillRect(0, 0, 64, 96); y.fillStyle = '#ffffff'; y.fillRect(0, 0, 64, 10); y.fillRect(0, 86, 64, 10); y.fillStyle = '#5d7a2e'; y.beginPath(); y.ellipse(32, 44, 19, 24, 0, 0, 7); y.fill(); y.fillStyle = '#f2e6b0'; y.font = 'bold 11px sans-serif'; y.textAlign = 'center'; y.fillText('EGE', 32, 42); y.font = '8px sans-serif'; y.fillText('zeytinyağı', 32, 54);
  const ed = new THREE.CanvasTexture(e); ed.colorSpace = THREE.SRGBColorSpace;
  const teneke = new THREE.InstancedMesh(new THREE.BoxGeometry(0.27, 0.38, 0.27).translate(0, 0.19, 0), new THREE.MeshLambertMaterial({ map: ed }), SAKSI.length);
  SAKSI.forEach(([a, d], i) => { o.position.set(a, DY, d); o.rotation.set(0, ar(-0.4, 0.4), 0); o.scale.setScalar(ar(0.85, 1.05)); o.updateMatrix(); teneke.setMatrixAt(i, o.matrix); teneke.setColorAt(i, renk.set([0xffffff, 0xe9c35a, 0xd9705a, 0x8fb4cf][i % 4])); });
  teneke.computeBoundingSphere(); kok.add(teneke);

  // bayraklı ampul dizisi: iki lamba arasında sarkar
  const ampul = [], bayrak = [], TEPE = DY + 3.05;
  for (const [a, b] of DIZI) {
    const h = (k) => new THREE.Vector3(a + (b - a) * k, TEPE - 0.55 * 4 * k * (1 - k), 17.4);
    const ip = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...Array(13)].map((_, i) => h(i / 12))), 36, 0.009, 4), new THREE.MeshLambertMaterial({ color: 0x22262a })); kok.add(ip);
    for (let i = 1; i < 24; i++) (i % 2 ? ampul : bayrak).push(h(i / 24));
  }
  const camM = new THREE.MeshLambertMaterial({ color: 0xfff1cf, emissive: 0xffc46a, emissiveIntensity: 0 }), cam = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 8, 6).translate(0, -0.07, 0), camM, ampul.length);
  ampul.forEach((p, i) => cam.setMatrixAt(i, o.matrix.makeTranslation(p.x, p.y, p.z))); cam.computeBoundingSphere(); kok.add(cam);
  const f = document.createElement('canvas'); f.width = 96; f.height = 64; const z = f.getContext('2d'); z.fillStyle = '#e30a17'; z.fillRect(0, 0, 96, 64);
  z.fillStyle = '#fff'; z.beginPath(); z.arc(36, 32, 16, 0, 7); z.fill(); z.fillStyle = '#e30a17'; z.beginPath(); z.arc(40, 32, 12.8, 0, 7); z.fill(); z.fillStyle = '#fff'; z.beginPath(); for (let i = 0; i < 5; i++) { const q = Math.PI + i * 2.5133; z.lineTo(57.5 + Math.cos(q) * 8, 32 + Math.sin(q) * 8); } z.fill();
  const fd = new THREE.CanvasTexture(f); fd.colorSpace = THREE.SRGBColorSpace;
  // iki yüz ayrı: ay yıldız arkadan bakınca ters görünmesin
  const on = new THREE.PlaneGeometry(0.33, 0.22).translate(0, -0.12, 0.002), by = new THREE.InstancedMesh(on, new THREE.MeshLambertMaterial({ map: fd }), bayrak.length * 2);
  bayrak.forEach((p, i) => [0, Math.PI].forEach((d, j) => { o.position.copy(p); o.rotation.set(0, d, 0); o.scale.setScalar(1); o.updateMatrix(); by.setMatrixAt(i * 2 + j, o.matrix); }));
  by.computeBoundingSphere(); kok.add(by);
  const hale = isikNoktalari(ampul.map((p) => [p.x, p.y - 0.07, p.z, 0xffc46a]), 0.55); hale.visible = false; kok.add(hale);
  return { vakit(g) { camM.emissiveIntensity = g ? 2.4 : 0; hale.visible = g; } };
}
