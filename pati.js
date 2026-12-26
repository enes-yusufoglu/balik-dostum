// Rıhtımdaki kedi ve köpek: oturur, bakınır, verilen balığı yer
import * as THREE from 'three';
import { HAYVANLAR } from './hayvan.js';
import { TURLER } from './turler.js';
import { balikCiz } from './balikcizim.js';

export const HAYVAN = [[-1.7, 20.5, 0.2], [-2.75, 19.5, 0.34]]; // x, z, gövde payı: kedi, köpek
const YON = [2.2, 1.75]; // baktıkları yan: rıhtımda yürüyene doğru
const coz = (m, T) => new T(Uint8Array.from(atob(m), (c) => c.charCodeAt(0)).buffer);
const kil = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }), kara = new THREE.MeshStandardMaterial({ color: 0x14100d, roughness: 0.18 }), burun = new THREE.MeshStandardMaterial({ color: 0xc9786c, roughness: 0.5 });
function parca(m, mil) { // mil: dönme noktası
  const g = new THREE.BufferGeometry(), p = coz(m.p, Int16Array), r = coz(m.r, Uint8Array), P = new Float32Array(p.length), C = new Float32Array(r.length), k = new THREE.Color();
  for (let i = 0; i < p.length; i++) P[i] = p[i] / 20000 - mil[i % 3];
  for (let i = 0; i < r.length; i += 3) { k.setRGB(r[i] / 255, r[i + 1] / 255, r[i + 2] / 255, THREE.SRGBColorSpace); C.set([k.r, k.g, k.b], i); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(new THREE.BufferAttribute(coz(m.i, Uint16Array), 1)); g.computeVertexNormals();
  const n = new THREE.Mesh(g, kil); n.position.set(...mil); n.castShadow = true; return n;
}
const kure = (r, x, y, z, m, s = [1, 1, 1]) => { const n = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), m); n.position.set(x, y, z); n.scale.set(...s); return n; };

export function patiKur(DY) {
  const kok = new THREE.Group(), h = {};
  for (const [i, ad, basMil, kuyMil] of [[0, 'kedi', [0.03, 0.29, 0], [-0.15, 0.03, 0]], [1, 'kopek', [0.27, 0.62, 0], [-0.33, 0.5, 0]]]) {
    const v = HAYVANLAR[ad], g = new THREE.Group(), bas = parca(v.b, basMil), kuyruk = parca(v.k, kuyMil), yan = (f) => [1, -1].forEach(f);
    if (ad === 'kedi') { const goz = new THREE.MeshStandardMaterial({ color: 0xb7c24a, roughness: 0.15 }); yan((y) => bas.add(kure(0.0088, 0.0565, 0.058, y * 0.021, goz, [0.7, 1, 1]), kure(0.0062, 0.0605, 0.058, y * 0.0215, kara, [0.6, 1.15, 0.5]))); bas.add(kure(0.0055, 0.0815, 0.044, 0, burun, [0.7, 0.7, 1.2])); }
    else { yan((y) => bas.add(kure(0.0125, 0.158, 0.095, y * 0.042, kara))); bas.add(kure(0.017, 0.282, 0.046, 0, kara, [0.8, 0.8, 1.1])); }
    g.add(parca(v.g, [0, 0, 0]), bas, kuyruk); g.position.set(HAYVAN[i][0], DY, HAYVAN[i][1]); g.rotation.y = -YON[i] + Math.PI; kok.add(g);
    h[ad] = { g, bas, kuyruk, ye: 0, sev: 0, yem: null, egim: 0 };
  }
  let son = 0;
  return {
    kok, h,
    besle(kim, l) { // balık önüne konur, 7 saniyede biter
      const k = h[kim], f = l[0]; if (!f) return; k.yem?.removeFromParent();
      const t = document.createElement('canvas'); t.width = 256; t.height = 128; balikCiz(t.getContext('2d'), TURLER[f.t], 128, 64, 210, {});
      const doku = new THREE.CanvasTexture(t); doku.colorSpace = THREE.SRGBColorSpace; const b = Math.min(0.42, 0.14 + f.kg ** 0.33 * 0.22);
      k.yem = new THREE.Mesh(new THREE.PlaneGeometry(b * 1.2, b * 0.6), new THREE.MeshStandardMaterial({ map: doku, transparent: true, alphaTest: 0.2, roughness: 0.4 }));
      k.yem.rotation.set(-Math.PI / 2, 0, Math.PI / 2); k.yem.position.set(kim === 'kedi' ? 0.2 : 0.47, 0.012, 0); k.g.add(k.yem); k.ye = 7 + Math.min(5, l.length);
    },
    sev() { h.kedi.sev = h.kopek.sev = 3; },
    guncelle(t, uzak) {
      const dt = Math.min(0.1, Math.max(0, t - son)); son = t; kok.visible = uzak < 70; if (!kok.visible) return;
      for (const [ad, k] of Object.entries(h)) {
        const kopek = ad === 'kopek', yer = k.ye > 0, neseli = yer || k.sev > 0; k.ye -= dt; k.sev -= dt;
        if (!yer && k.yem) { k.yem.removeFromParent(); k.yem.material.map.dispose(); k.yem = null; }
        if (k.yem) k.yem.scale.setScalar(Math.max(0.25, Math.min(1, k.ye / 5)));
        k.egim += ((yer ? (kopek ? -1.25 : -0.95) : 0) - k.egim) * Math.min(1, dt * 4);
        k.bas.rotation.z = k.egim + (yer ? Math.sin(t * 11) * 0.06 : Math.sin(t * 0.7 + (kopek ? 2 : 0)) * 0.05);
        k.bas.rotation.y = yer ? 0 : Math.sin(t * 0.31 + (kopek ? 1.4 : 0)) * 0.45 * Math.max(0, Math.sin(t * 0.17));
        k.kuyruk.rotation.y = Math.sin(t * (kopek ? (neseli ? 13 : 4) : 1.6)) * (kopek ? (neseli ? 0.5 : 0.16) : 0.1);
        k.g.scale.y = 1 + Math.sin(t * (kopek ? 3.4 : 2.2)) * 0.006; // soluk
      }
    },
  };
}
