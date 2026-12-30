// Rıhtımdaki kedi ve köpek: oturur, bakınır, verilen balığı yer
import * as THREE from 'three';
import { TURLER } from './turler.js';
import { balikCiz } from './balikcizim.js';
import { kara as karaYol } from './tekne.js';

export const HAYVAN = [[-1.7, 20.5, 0.2], [-2.75, 19.5, 0.34]]; // x, z, gövde payı: kedi, köpek
const GEZ = [[-1.7, 20.5], [-2.75, 19.5], [2, 19.2], [7.4, 19.3], [-6.4, 19.6], [0.6, 18.3], [-3.6, 25.6], [12, 19.6], [-14.6, 20.6], [-10.6, 22.6]];
const YON = [2.2, 1.75]; // baktıkları yan: rıhtımda yürüyene doğru
const coz = (m, T) => new T(Uint8Array.from(atob(m), (c) => c.charCodeAt(0)).buffer);
const kil = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }), kara = new THREE.MeshStandardMaterial({ color: 0x14100d, roughness: 0.18 }), burun = new THREE.MeshStandardMaterial({ color: 0xc9786c, roughness: 0.5 });
// köpeğin bacakları: gövde ağının alt kısmı çapraz ikişer sallanır
const adimU = { faz: { value: 0 }, guc: { value: 0 } }, kilYuru = new THREE.MeshLambertMaterial({ vertexColors: true });
kilYuru.onBeforeCompile = (s) => { s.uniforms.faz = adimU.faz; s.uniforms.guc = adimU.guc; s.vertexShader = 'uniform float faz, guc;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n float bk = max(0.0, 0.36 - position.y); float cp = position.x * position.z > 0.0 ? 0.0 : 3.14159; transformed.x += sin(faz + cp) * bk * guc; transformed.y += max(0.0, cos(faz + cp)) * bk * 0.22 * guc * step(position.y, 0.2);'); };
// yürüyen kedi: oturan gövdenin yerine ince uzun gövde ve dört bacak
function kediGovde() {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xc77f4a, roughness: 0.92 }), a = new THREE.MeshStandardMaterial({ color: 0xead9c2, roughness: 0.92 }), ko = new THREE.MeshStandardMaterial({ color: 0xa35f30, roughness: 0.92 });
  const p = (geo, mat, x, y, z, rz = 0) => { const n = new THREE.Mesh(geo, mat); n.position.set(x, y, z); n.rotation.z = rz; n.castShadow = true; g.add(n); return n; };
  // gövde: omuzdan kalçaya kalınlığı değişen tek parça; çizgiler sırtta
  const nk = [[-0.185, 0.012], [-0.175, 0.04], [-0.14, 0.059], [-0.08, 0.061], [0, 0.054], [0.06, 0.056], [0.1, 0.05], [0.135, 0.036], [0.15, 0.01]].map(([x, r]) => new THREE.Vector2(r, x));
  const gv = p(new THREE.LatheGeometry(nk, 14), m, 0, 0.168, 0, -Math.PI / 2); gv.scale.set(1.1, 1, 0.86);
  p(new THREE.SphereGeometry(0.036, 10, 8), a, 0.122, 0.168, 0); p(new THREE.CapsuleGeometry(0.034, 0.06, 4, 10), m, 0.14, 0.205, 0, -0.75);
  for (let i = 0; i < 5; i++) { const c = p(new THREE.TorusGeometry(0.054, 0.0035, 4, 12, Math.PI * 0.62), ko, -0.14 + i * 0.05, 0.176, 0); c.rotation.set(0, Math.PI / 2, 0.6); c.rotation.order = 'YXZ'; c.scale.y = 1.06; }
  const kv = new THREE.CatmullRomCurve3([[-0.17, 0.185, 0], [-0.225, 0.21, 0], [-0.255, 0.28, 0.005], [-0.25, 0.35, 0.012], [-0.275, 0.395, 0.015]].map((v) => new THREE.Vector3(...v))); p(new THREE.TubeGeometry(kv, 14, 0.015, 7), m, 0, 0, 0); p(new THREE.SphereGeometry(0.016, 7, 6), a, -0.275, 0.395, 0.015);
  const bacak = [[0.105, 0.032, 0], [0.105, -0.032, Math.PI], [-0.125, 0.034, Math.PI], [-0.125, -0.034, 0]].map(([x, z, f]) => { const b = new THREE.Group(), n = new THREE.Mesh(new THREE.CylinderGeometry(x < 0 ? 0.031 : 0.024, 0.014, 0.145, 8), m), e = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), a); n.position.y = -0.07; n.castShadow = true; e.scale.set(1.3, 0.75, 1); e.position.set(0.008, -0.142, 0); b.add(n, e); b.position.set(x, 0.155, z); b.userData.f = f; g.add(b); return b; });
  g.visible = false; return { g, bacak };
}
function govde(m, mil) { // mil: dönme noktası
  const g = new THREE.BufferGeometry(), p = coz(m.p, Int16Array), r = coz(m.r, Uint8Array), P = new Float32Array(p.length), C = new Float32Array(r.length), k = new THREE.Color();
  for (let i = 0; i < p.length; i++) P[i] = p[i] / 20000 - mil[i % 3];
  for (let i = 0; i < r.length; i += 3) { k.setRGB(r[i] / 255, r[i + 1] / 255, r[i + 2] / 255, THREE.SRGBColorSpace); C.set([k.r, k.g, k.b], i); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(new THREE.BufferAttribute(coz(m.i, Uint16Array), 1)); g.computeVertexNormals();
  return g;
}
const kure = (r, x, y, z, m, s = [1, 1, 1]) => { const n = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), m); n.position.set(x, y, z); n.scale.set(...s); return n; };

export function patiKur(DY) {
  const bekleyen = []; // hayvanların gövdesi arkada iner, oyunun açılışını tutmaz
  const kok = new THREE.Group(), h = {};
  for (const [i, ad, basMil, kuyMil] of [[0, 'kedi', [0.03, 0.29, 0], [-0.15, 0.03, 0]], [1, 'kopek', [0.27, 0.62, 0], [-0.33, 0.5, 0]]]) {
    const p2 = (ne, mil) => { const n = new THREE.Mesh(new THREE.BufferGeometry(), kil); n.position.set(...mil); n.castShadow = true; n.visible = false; bekleyen.push([ad, ne, mil, n]); return n; }, g = new THREE.Group(), bas = p2('b', basMil), kuyruk = p2('k', kuyMil), yan = (f) => [1, -1].forEach(f);
    if (ad === 'kedi') { const goz = new THREE.MeshStandardMaterial({ color: 0xb7c24a, roughness: 0.15 }); yan((y) => bas.add(kure(0.0088, 0.0565, 0.058, y * 0.021, goz, [0.7, 1, 1]), kure(0.0062, 0.0605, 0.058, y * 0.0215, kara, [0.6, 1.15, 0.5]))); bas.add(kure(0.0055, 0.0815, 0.044, 0, burun, [0.7, 0.7, 1.2])); }
    else { yan((y) => bas.add(kure(0.0125, 0.158, 0.095, y * 0.042, kara))); bas.add(kure(0.017, 0.282, 0.046, 0, kara, [0.8, 0.8, 1.1])); }
    const otu = p2('g', [0, 0, 0]); if (ad === 'kopek') otu.material = kilYuru; g.add(otu, bas, kuyruk); g.position.set(HAYVAN[i][0], DY, HAYVAN[i][1]); g.rotation.y = -YON[i] + Math.PI; kok.add(g);
    h[ad] = { g, bas, kuyruk, ye: 0, sev: 0, yem: null, egim: 0, otu, basY: bas.position.clone(), kuyY: kuyruk.position.clone(), yaw: -YON[i] + Math.PI, hiz: 0, faz: 0, bekle: 8 + i * 5, hedef: null, yolda: 0, yur: ad === 'kedi' ? kediGovde() : null };
    if (h[ad].yur) g.add(h[ad].yur.g);
  }
  const hazir = import('./hayvan.js').then(({ HAYVANLAR }) => { for (const [ad, ne, mil, n] of bekleyen) { n.geometry = govde(HAYVANLAR[ad][ne], mil); n.visible = true; } geldi = true; }).catch(() => {});
  let son = 0, geldi = false;
  const bos = (x, z, r, i) => x > -12.6 && x < 21.6 && z > 17 && z < 30.6 && !karaYol.engel.some((e) => e !== HAYVAN[i] && (e.length === 3 ? Math.hypot(x - e[0], z - e[1]) < e[2] + r : Math.abs(x - e[0]) < e[2] + r && Math.abs(z - e[1]) < e[3] + r));
  // gezme: arada başka köşeye gider, oyuncu yaklaşınca köpek karşılar, kedi yalnız balığa gelir
  function gez(k, i, dt, o) {
    const kopek = i === 1, y = HAYVAN[i], oy = o && Math.hypot(o.x - y[0], o.z - y[1]), pesinde = o && k.ye <= 0 && k.sev <= 0 && (kopek ? oy < 7 && k.bikti <= 0 : o.balik && oy < 9), dur = kopek ? 1.25 : 0.95;
    k.bikti = Math.max(0, (k.bikti ?? 0) - dt); if (kopek && pesinde && oy < dur + 0.4) { k.yaninda = (k.yaninda ?? 0) + dt; if (k.yaninda > 14) { k.yaninda = 0; k.bikti = 40; k.bekle = 1; } }
    if (k.ye > 0 || k.sev > 0) k.hedef = null; else if (pesinde) k.hedef = oy > dur + (k.hiz > 0 ? 0 : 0.6) ? [o.x, o.z] : null;
    else { const n = Math.floor(Date.now() / 32000 + i * 0.5); if (n !== k.durak) { k.durak = n; const r = Math.sin(n * 12.9898 + i * 78.233) * 43758.5453; k.hedef = GEZ[Math.floor((r - Math.floor(r)) * GEZ.length)]; k.yolda = 0; } } // durak saatten bulunur: herkes hayvanı aynı yere giderken görür
    let v = 0;
    if (k.hedef) {
      const dx = k.hedef[0] - y[0], dz = k.hedef[1] - y[1], m = Math.hypot(dx, dz), a0 = Math.atan2(-dz, dx), q = bos(y[0], y[1], y[2] * 0.6, i) ? y[2] * 0.6 : 0.02;
      // önü kapalıysa yanından dolaş: yön bir süre korunur ki yerinde titremesin
      if ((k.sapSure = (k.sapSure ?? 0) - dt) < 0) { const L = Math.min(0.5, m), acik = (e) => bos(y[0] + Math.cos(a0 + e) * L, y[1] - Math.sin(a0 + e) * L, q, i) && bos(y[0] + Math.cos(a0 + e) * L * 0.4, y[1] - Math.sin(a0 + e) * L * 0.4, q, i), e = [0, 0.7, -0.7, 1.3, -1.3, 1.9, -1.9, 2.6, -2.6].sort((A, B) => Math.abs(A - (k.sap ?? 0) * 0.6) - Math.abs(B - (k.sap ?? 0) * 0.6)).find(acik) ?? 0; k.sap = e; k.sapSure = e ? 0.7 : 0.15; }
      const a = a0 + (k.sap ?? 0); let f = a - k.yaw; f = Math.atan2(Math.sin(f), Math.cos(f)); k.yaw += f * Math.min(1, dt * 5);
      const h = (kopek ? 1.15 : 0.75) * (pesinde && m > 3 ? 1.8 : 1), s = h * dt, X = y[0] + Math.cos(k.yaw) * s, Z = y[1] - Math.sin(k.yaw) * s; k.yolda += dt;
      if (m < 0.35 || k.yolda > 25) { k.hedef = null; k.yolda = 0; } else if (Math.abs(f) < 1.2) { if ((bos(X, Z, q, i) || !bos(y[0], y[1], 0, i)) && !(o && Math.hypot(X - o.x, Z - o.z) < 0.75)) { y[0] = X; y[1] = Z; v = h; } else { k.yaw += dt * 3; if (k.yolda > 4) k.hedef = null; } }
    } else if (o && oy < 3 && k.ye <= 0) { let f = Math.atan2(-(o.z - y[1]), o.x - y[0]) - k.yaw; f = Math.atan2(Math.sin(f), Math.cos(f)); if (Math.abs(f) > 0.5) k.yaw += f * Math.min(1, dt * 2.5); }
    k.hiz += (v - k.hiz) * Math.min(1, dt * 6); k.faz += k.hiz * dt * (kopek ? 9 : 17); k.g.position.set(y[0], DY + Math.abs(Math.sin(k.faz)) * 0.012 * Math.min(1, k.hiz), y[1]); k.g.rotation.y = k.yaw;
    if (kopek) { adimU.faz.value = k.faz; adimU.guc.value = Math.min(1, k.hiz) * 0.75; }
    else { const yu = k.hiz > 0.12; k.otu.visible = !yu; k.yur.g.visible = yu; if (yu) { k.bas.position.set(0.165, 0.222, 0); k.kuyruk.visible = false; for (const b of k.yur.bacak) b.rotation.z = Math.sin(k.faz + b.userData.f) * 0.5; } else { k.bas.position.copy(k.basY); k.kuyruk.visible = true; } }
  }
  let oyuncu = null;
  return {
    kok, h, hazir, oyuncu(o) { oyuncu = o; },
    besle(kim, l) { // balık önüne konur, 7 saniyede biter
      const k = h[kim], f = l[0]; if (!f) return; k.yem?.removeFromParent();
      const t = document.createElement('canvas'); t.width = 256; t.height = 128; balikCiz(t.getContext('2d'), TURLER[f.t], 128, 64, 210, {});
      const doku = new THREE.CanvasTexture(t); doku.colorSpace = THREE.SRGBColorSpace; const b = Math.min(0.42, 0.14 + f.kg ** 0.33 * 0.22);
      k.yem = new THREE.Mesh(new THREE.PlaneGeometry(b * 1.2, b * 0.6), new THREE.MeshStandardMaterial({ map: doku, transparent: true, alphaTest: 0.2, roughness: 0.4 }));
      k.yem.rotation.set(-Math.PI / 2, 0, Math.PI / 2); k.yem.position.set(kim === 'kedi' ? 0.2 : 0.47, 0.012, 0); k.g.add(k.yem); k.ye = 7 + Math.min(5, l.length);
    },
    sev() { h.kedi.sev = h.kopek.sev = 3; },
    guncelle(t, uzak) {
      const dt = Math.min(0.1, Math.max(0, t - son)); son = t; kok.visible = geldi && uzak < 70; if (!kok.visible) return;
      for (const [ad, k] of Object.entries(h)) {
        const kopek = ad === 'kopek', yer = k.ye > 0, neseli = yer || k.sev > 0; k.ye -= dt; k.sev -= dt; gez(k, kopek ? 1 : 0, dt, oyuncu);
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
