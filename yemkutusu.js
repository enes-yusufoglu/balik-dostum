// Güvertedeki masada duran yem kutusu: yanına gidip bakınca açılır, bölmeden yem seçilir.
import * as THREE from 'three';
import { birlestir } from './birlestir.js';

const mat = (renk, puruz = 0.7, metal = 0) => new THREE.MeshStandardMaterial({ color: renk, roughness: puruz, metalness: metal });
const kap = (r, b, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, b, 4, 10), m);
const kure = (r, m, x = 1, y = 1, z = 1) => { const k = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m); k.scale.set(x, y, z); return k; };
const yay = (r, k, aci, m) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, k, 8, 20, aci), m); t.rotation.x = -Math.PI / 2; return t; };
const yatir = (m) => { m.rotation.z = Math.PI / 2; return m; };

// tek bir yem parçası (bölmede üç tane yatar)
const PARCA = {
  kurt: () => yay(0.03, 0.006, Math.PI * 1.6, mat(0x93463a, 0.5)),
  mamun: () => { const g = new THREE.Group(); g.add(yay(0.026, 0.01, Math.PI * 1.1, mat(0xc9a69a, 0.4))); for (const s of [-1, 1]) { const k = kure(0.008, mat(0xb9685a), 2.4, 0.7, 0.8); k.position.set(0.03, 0, s * 0.012); g.add(k); } return g; },
  karides: () => yay(0.022, 0.011, Math.PI * 1.25, mat(0xf0a27c, 0.45)),
  midye: () => { const g = new THREE.Group(); g.add(kure(0.03, mat(0x1b2233, 0.3, 0.3), 1.5, 0.35, 0.85)); const et = kure(0.018, mat(0xe8912f, 0.5), 1.3, 0.55, 0.8); et.position.y = 0.01; g.add(et); return g; },
  sulunez: () => yatir(kap(0.009, 0.075, mat(0xd8c39a, 0.5))),
  yengec: () => { const g = new THREE.Group(), m = mat(0x55663a, 0.55); g.add(kure(0.026, m, 1.2, 0.5, 1)); for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) { const b = yatir(kap(0.0035, 0.026, m)); b.position.set(s * 0.036, -0.004, i * 0.016); b.rotation.y = i * s * -0.4; g.add(b); } return g; },
  hamur: () => kure(0.022, mat(0xf0e2bd, 0.95)),
  sardalya: () => { const g = new THREE.Group(); g.add(kure(0.026, mat(0xb9c8d2, 0.2, 0.8), 1.9, 0.3, 0.7)); const s = kure(0.02, mat(0x8a3b3b, 0.6), 1.8, 0.3, 0.6); s.position.y = 0.007; g.add(s); return g; },
  kalamar: () => { const g = new THREE.Group(), m = mat(0xf3e6e4, 0.35); const h = yatir(new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.06, 14), m)); h.rotation.z = -Math.PI / 2; g.add(h); for (let i = -1; i <= 1; i++) { const k = yatir(kap(0.003, 0.03, m)); k.position.set(-0.048, 0, i * 0.008); g.add(k); } return g; },
  kasik: () => kure(0.024, mat(0xdfe8ee, 0.12, 1), 1.9, 0.22, 0.8),
  rapala: () => { const g = new THREE.Group(); g.add(kure(0.014, mat(0xdfe8ee, 0.15, 1), 3.4, 0.8, 0.9)); const s = kure(0.013, mat(0x2a6f8f, 0.3, 0.6), 3.2, 0.6, 0.8); s.position.y = 0.006; g.add(s); return g; },
  silikon: () => { const g = new THREE.Group(), m = mat(0xa8f060, 0.45); g.add(yatir(kap(0.009, 0.06, m))); const k = yay(0.012, 0.004, Math.PI, m); k.position.x = -0.042; g.add(k); return g; },
  jig: () => yatir(kap(0.012, 0.075, mat(0xc7d6e0, 0.15, 1))),
  tuy: () => { const g = new THREE.Group(); for (const [i, r] of [0xf4f1e8, 0xe8c33a, 0xd2503a].entries()) { const t = yatir(kap(0.006, 0.05, mat(r, 0.8))); t.position.z = (i - 1) * 0.022; g.add(t); } return g; },
};

export function yemKutusuKur(tekne) {
  const g = new THREE.Group(); g.position.set(0, 0.4, -0.6); g.scale.setScalar(1.3); tekne.add(g);
  const tahta = mat(0x8a6238, 0.8), ic = mat(0x2a2118, 0.9), isik = new THREE.MeshBasicMaterial({ color: 0xffd166 });
  const taban = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.025, 0.34), ic); g.add(taban);
  const citalar = new THREE.Group(); g.add(citalar);
  const cerceve = new THREE.Group(); g.add(cerceve);
  for (const [w, d, x, z] of [[0.15, 0.008, 0, -0.072], [0.15, 0.008, 0, 0.072], [0.008, 0.15, -0.072, 0], [0.008, 0.15, 0.072, 0]]) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, d), isik); c.position.set(x, 0.062, z); cerceve.add(c);
  }
  // iğne boşken kutunun üstünde "YEM" yazısı: uzaktan bulunsun
  const tuval = Object.assign(document.createElement('canvas'), { width: 128, height: 64 }), k = tuval.getContext('2d');
  k.font = 'bold 40px system-ui'; k.textAlign = 'center'; k.lineWidth = 6; k.strokeStyle = '#08202e'; k.strokeText('YEM', 64, 45); k.fillStyle = '#ffd166'; k.fillText('YEM', 64, 45);
  const yazi = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tuval), depthTest: false }));
  yazi.scale.set(0.34, 0.17, 1); yazi.position.y = 0.34; g.add(yazi);
  let anahtar = '', yerler = [];
  const cita = (w, d, x, z) => { const c = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), tahta); c.position.set(x, 0.035, z); citalar.add(c); };

  function diz(liste) {
    for (const y of yerler) g.remove(y);
    citalar.clear();
    const sutun = Math.min(4, liste.length), sira = Math.ceil(liste.length / sutun), e = 0.16;
    taban.scale.set((sutun * e + 0.02) / 0.66, 1, (sira * e + 0.02) / 0.34);
    for (let i = 0; i <= sutun; i++) cita(0.012, sira * e, (i - sutun / 2) * e, 0);
    for (let j = 0; j <= sira; j++) cita(sutun * e, 0.012, 0, (j - sira / 2) * e);
    birlestir(citalar);
    yerler = liste.map((yem, i) => {
      const y = new THREE.Group();
      y.position.set((i % sutun - (sutun - 1) / 2) * e, 0.028, (Math.floor(i / sutun) - (sira - 1) / 2) * e);
      for (let k = 0; k < 3; k++) {
        const p = PARCA[yem]();
        const tasiyici = new THREE.Group(); tasiyici.add(p);
        tasiyici.position.set((k - 1) * 0.012, k === 1 ? 0.012 : 0, (k - 1) * 0.038);
        tasiyici.rotation.y = k * 1.1 - 0.9 + i;
        y.add(tasiyici);
      }
      birlestir(y, { kaba: true });
      g.add(y);
      return y;
    });
  }

  return {
    yerles(x, z, yaw) { g.position.set(x, 0.867, z); g.rotation.y = yaw; },
    // liste: bu takıma uyan yemler; secili: elin üstünde durduğu bölme (yoksa -1)
    goster(liste, secili, boy, t, bosIgne) {
      yazi.visible = bosIgne && secili < 0;
      const yeni = liste.join();
      if (yeni !== anahtar) { anahtar = yeni; diz(liste); }
      cerceve.visible = secili >= 0;
      yerler.forEach((y, i) => y.scale.setScalar(i === secili ? [0.85, 1.05, 1.3][boy] + Math.sin(t * 5) * 0.03 : 1));
      if (secili >= 0) cerceve.position.set(yerler[secili].position.x, 0, yerler[secili].position.z);
    },
  };
}
