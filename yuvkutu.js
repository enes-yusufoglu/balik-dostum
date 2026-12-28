// Köşeleri yuvarlak, kenarı pahlı gövde: televizyon, teyp, dolap kapağı gibi eşyalar için. Ön yüzü +z'ye bakar, ortası sıfırda.
import * as THREE from 'three';
export function yuvKutu(w, h, d, r = 0.02, pah = 0.006) {
  const s = new THREE.Shape(), a = w / 2 - pah, c = h / 2 - pah; s.moveTo(-a + r, -c);
  s.lineTo(a - r, -c); s.quadraticCurveTo(a, -c, a, -c + r); s.lineTo(a, c - r); s.quadraticCurveTo(a, c, a - r, c); s.lineTo(-a + r, c); s.quadraticCurveTo(-a, c, -a, c - r); s.lineTo(-a, -c + r); s.quadraticCurveTo(-a, -c, -a + r, -c);
  return new THREE.ExtrudeGeometry(s, { depth: d - pah * 2, bevelEnabled: true, bevelSize: pah, bevelThickness: pah, bevelSegments: Math.max(w, h) < 0.06 ? 1 : 2, curveSegments: Math.max(w, h) < 0.06 ? 2 : 4 }).translate(0, 0, pah - d / 2);
}
