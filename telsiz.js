// Kaptan köşkünün tavanına asılı deniz telsizi: ışıklı kanal ekranı, düğmeler, askıda ahize ve kıvrımlı kablosu.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const R = { siyah: 0x1c2125, koyu: 0x343b41, celik: 0xb4bcc2, kirmizi: 0xc4281f, tus: 0xd5dadd };
export function telsizYap() {
  const l = [], renk = new THREE.Color();
  const ekle = (g, r, x, y, z, rx = 0) => { if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); if (rx) g.rotateX(rx); g.translate(x, y, z); renk.set(R[r]); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).map((_, i) => [renk.r, renk.g, renk.b][i % 3]), 3)); l.push(g); };
  const kutu = (w, h, d, ...a) => ekle(new THREE.BoxGeometry(w, h, d), ...a), sil = (r1, r2, h, n, ...a) => ekle(new THREE.CylinderGeometry(r1, r2, h, n), ...a);
  kutu(0.19, 0.08, 0.12, 'siyah', 0, 0, 0); kutu(0.204, 0.092, 0.016, 'koyu', 0, 0, 0.056); kutu(0.112, 0.048, 0.004, 'siyah', -0.012, 0.016, 0.065);
  for (let i = 0; i < 6; i++) kutu(0.194, 0.003, 0.07, 'koyu', 0, -0.03 + i * 0.012, -0.015); // soğutma dilimleri
  for (const k of [-1, 1]) { const x = k < 0 ? -0.086 : 0.074; sil(0.012, 0.014, 0.02, 16, 'celik', x, 0.016, 0.074, Math.PI / 2); kutu(0.002, 0.009, 0.002, 'kirmizi', x, 0.021, 0.085); kutu(0.006, 0.075, 0.026, 'celik', k * 0.104, 0.034, 0); sil(0.011, 0.011, 0.012, 12, 'siyah', k * 0.106, 0.004, 0); }
  kutu(0.214, 0.006, 0.026, 'celik', 0, 0.071, 0);
  for (let i = 0; i < 6; i++) kutu(0.017, 0.01, 0.006, i ? 'tus' : 'kirmizi', -0.062 + i * 0.022, -0.027, 0.066);
  const ax = 0.138; kutu(0.012, 0.03, 0.03, 'celik', 0.112, -0.004, 0.03); // ahize askısı
  kutu(0.046, 0.082, 0.03, 'siyah', ax, -0.008, 0.036); kutu(0.038, 0.026, 0.034, 'koyu', ax, 0.018, 0.037); kutu(0.007, 0.036, 0.018, 'tus', ax + 0.025, -0.004, 0.036);
  for (let i = 0; i < 5; i++) kutu(0.026, 0.0025, 0.002, 'celik', ax, 0.009 + i * 0.0045, 0.055);
  const yol = []; for (let i = 0; i <= 160; i++) { const t = i / 160, a = t * Math.PI * 40, r = 0.0055 * Math.min(1, t * 12, (1 - t) * 12); yol.push(new THREE.Vector3(ax - t * 0.1 + Math.cos(a) * r, -0.049 - Math.sin(Math.PI * t) * 0.05 + t * 0.012, 0.036 + Math.sin(a) * r)); }
  ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(yol), 240, 0.0018, 4), 'siyah', 0, 0, 0);
  const grup = new THREE.Group(); grup.name = 'telsiz';
  grup.add(new THREE.Mesh(mergeGeometries(l), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15 })));
  const T = document.createElement('canvas'); T.width = 256; T.height = 100;
  const c = T.getContext('2d'); c.fillStyle = '#d99434'; c.fillRect(0, 0, 256, 100); c.fillStyle = '#2a1703'; c.textBaseline = 'middle';
  c.font = '800 84px system-ui'; c.fillText('16', 10, 54); c.font = '700 30px system-ui'; c.fillText('156.800', 122, 34); c.font = '600 22px system-ui'; c.fillText('ACİL  25 W', 122, 72);
  const d = new THREE.CanvasTexture(T); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4;
  const e = new THREE.Mesh(new THREE.PlaneGeometry(0.104, 0.0406), new THREE.MeshBasicMaterial({ map: d })); e.position.set(-0.012, 0.016, 0.0675); grup.add(e);
  return grup;
}
