// Yemlenen yer su üstünde yağlı, bulanık bir lekeyle belli olur: yem çoksa geniş ve koyu, tükendikçe küçülüp silinir.
import * as THREE from 'three';
import { GVD, suDisi } from './deniz.js';

const BOL = 8, UZAK = 80; // örtünün bölmesi; bundan uzaktaki leke seçilmez, çizilmez
function dokuYap() {
  const t = document.createElement('canvas'); t.width = t.height = 256; const c = t.getContext('2d'), R = Math.random;
  const benek = (n, yay, r0, r1, a) => { for (let i = 0; i < n; i++) { const u = R() * 6.3, m = Math.sqrt(R()) * yay, r = r0 + R() * r1, x = 128 + Math.cos(u) * m, y = 128 + Math.sin(u) * m * 0.86, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); } };
  benek(46, 66, 18, 34, 0.17); // bulanıklık
  benek(26, 96, 7, 16, 0.2); // kopan parçalar
  benek(150, 92, 0.8, 1.8, 0.85); // yüzen kırıntı
  return new THREE.CanvasTexture(t);
}
export function isaretKur(sahne) {
  const hepsi = []; let doku;
  const yap = () => {
    doku ??= dokuYap();
    const g = new THREE.Mesh(new THREE.PlaneGeometry(2, 2, BOL, BOL).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: doku, color: 0xe9dfbd, transparent: true, opacity: 0, depthWrite: false }));
    g.material.onBeforeCompile = (s) => { // teknenin içine taşan yanı çizilmez
      s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec2 lkP;\nvoid main() {').replace('#include <project_vertex>', '#include <project_vertex>\nlkP = (modelMatrix * vec4(transformed, 1.)).xz;');
      s.fragmentShader = s.fragmentShader.replace('void main() {', `varying vec2 lkP;\n${GVD}\nvoid main() {\n${suDisi('lkP.x', 'lkP.y')}`);
    };
    g.name = 'yemLekesi'; g.renderOrder = 2; g.frustumCulled = false; g.visible = false; g.userData.don = Math.random() * 6; sahne.add(g); return g;
  };
  // liste: [{ no, x, z, guc }] tekneye göre. Yer akıntıyla kayarsa leke de usulca kayar
  return (dt, liste, suY) => {
    liste.forEach((y, i) => {
      const g = hepsi[i] ??= yap(), u = g.userData, yeni = u.no !== y.no, k = yeni ? 1 : Math.min(1, dt * 3), hedef = Math.sqrt(y.guc);
      if (yeni) { u.no = y.no; u.guc = 0; u.x = y.x; u.z = y.z; }
      u.x += (y.x - u.x) * k; u.z += (y.z - u.z) * k; u.guc += (hedef - u.guc) * Math.min(1, dt * 0.7); // açılarak yayılır, yavaşça söner
      const uzak = Math.hypot(u.x, u.z); g.visible = uzak < UZAK && u.guc > 0.03; if (!g.visible) return;
      const r = 0.7 + 2.9 * u.guc, a = u.don + u.no, cs = Math.cos(a) * r, sn = Math.sin(a) * r, p = g.geometry.attributes.position, uv = g.geometry.attributes.uv, pay = 0.035 + uzak * 0.003;
      g.position.set(u.x, 0, u.z); g.material.opacity = Math.min(0.72, 0.2 + 0.55 * u.guc);
      for (let j = 0; j < p.count; j++) { const s = uv.getX(j) * 2 - 1, t = 1 - uv.getY(j) * 2, x = s * cs - t * sn, z = s * sn + t * cs; p.setXYZ(j, x, suY(u.x + x, u.z + z) + pay, z); }
      p.needsUpdate = true;
    });
    for (let i = liste.length; i < hepsi.length; i++) { hepsi[i].visible = false; hepsi[i].userData.no = null; }
  };
}
