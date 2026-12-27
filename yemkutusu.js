// Güvertedeki masada duran yem kutusu: yanına gidip bakınca açılır, bölmeden yem seçilir.
import * as THREE from 'three';
import { birlestir } from './birlestir.js';
import { yemSekli } from './yemsekil.js';

const mat = (renk, puruz = 0.7, metal = 0) => new THREE.MeshStandardMaterial({ color: renk, roughness: puruz, metalness: metal });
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
        const p = yemSekli(yem); p.scale.setScalar(1.15);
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
