// Yemlerin ve sahtelerin gerçek şekli: hem yem kutusunda hem iğnenin ucunda aynı model görünür.
// Hepsi x boyunca yatar, başı +x yönündedir, boyları yaklaşık 6-9 cm.
import * as THREE from 'three';
import { birlestir } from './birlestir.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mat = (color, roughness = 0.6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide });
const koy = (g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s) => { const n = new THREE.Mesh(geo, m); n.position.set(x, y, z); n.rotation.set(rx, ry, rz); if (s) n.scale.set(...s); g.add(n); return n; };
const kure = (r, a = 10, b = 7) => new THREE.SphereGeometry(r, a, b);
let tohum = 7; const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;

// incelen, boğumlu boru. r(u): yarıçap, basik: dikey ezilme
function boru(noktalar, r, adim = 28, kenar = 8, basik = 1) {
  const e = new THREE.CatmullRomCurve3(noktalar.map((p) => V(...p))), ko = [], id = [], a = V(), t = V(), y = V(), n = V(0, 1, 0);
  for (let i = 0; i <= adim; i++) {
    const u = i / adim; e.getPoint(u, a); e.getTangent(u, t);
    y.crossVectors(n, t).normalize(); const d = new THREE.Vector3().crossVectors(t, y), q = r(u);
    for (let j = 0; j <= kenar; j++) { const w = j / kenar * Math.PI * 2, c = Math.cos(w) * q, s = Math.sin(w) * q * basik; ko.push(a.x + y.x * c + d.x * s, a.y + y.y * c + d.y * s, a.z + y.z * c + d.z * s); }
  }
  for (let i = 0; i < adim; i++) for (let j = 0; j < kenar; j++) { const k = i * (kenar + 1) + j, l = k + kenar + 1; id.push(k, l, k + 1, k + 1, l, l + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ko, 3)); g.setIndex(id); g.computeVertexNormals(); return g;
}
// köşelere renk yazar: tek parçada sırt-karın geçişi, pul, şerit (fazladan çizim olmaz)
const R1 = new THREE.Color(), R2 = new THREE.Color();
const kar = (a, b, k) => R1.setHex(a).lerp(R2.setHex(b), Math.min(1, Math.max(0, k)));
function boya(geo, f) { const p = geo.attributes.position, l = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const c = f(p.getX(i), p.getY(i), p.getZ(i), i); l[i * 3] = c.r; l[i * 3 + 1] = c.g; l[i * 3 + 2] = c.b; } geo.setAttribute('color', new THREE.BufferAttribute(l, 3)); return geo; }
const boyaM = (p, m) => { const n = mat(0xffffff, p, m); n.vertexColors = true; return n; };
function goz(g, x, y, z, r, iris = 0xf2cf3a) { for (const s of [-1, 1]) { koy(g, kure(r, 10, 7), mat(iris, 0.15, 0.2), x, y, s * z, 0, 0, 0, [1, 1, 0.55]); koy(g, kure(r * 0.58, 8, 6), mat(0x060608, 0.08), x + r * 0.08, y, s * (z + r * 0.3), 0, 0, 0, [1, 1, 0.6]); } }
const halka = (g, x, y, r, m, don = 0) => koy(g, new THREE.TorusGeometry(r, r * 0.2, 5, 12), m, x, y, 0, don);
const tel = (noktalar, r) => boru(noktalar, (u) => r * (1 - u * 0.6), 6, 4);
const celik = () => mat(0x9aa4aa, 0.3, 1);
// üçlü çarpma iğnesi: aşağı (−y) sarkar
function uclu(g, x, y, m, b = 1) { for (let i = 0; i < 3; i++) { const k = new THREE.Group(); k.position.set(x, y, 0); k.rotation.y = i * 2.094; koy(k, new THREE.TorusGeometry(0.0055 * b, 0.0008 * b, 4, 8, Math.PI), m, 0.0055 * b, -0.012 * b, 0, 0, 0, Math.PI); koy(k, new THREE.CylinderGeometry(0.0008 * b, 0.0008 * b, 0.012 * b, 4), m, 0, -0.006 * b, 0); g.add(k); } koy(g, new THREE.TorusGeometry(0.0022, 0.0006, 4, 8), m, x, y, 0); }
function yelpaze(g, m, x, y, yon = -1) { for (let i = -1; i <= 1; i++) koy(g, kure(0.007, 8, 5), m, x + yon * 0.006, y, i * 0.005, 0, i * 0.5 * -yon, 0, [1.3, 0.18, 0.5]); }

function karidesGovde(g, m, kalin, seg) { // kıvrık, altı boğumlu gövde
  const y = [[0.03, 0.004, 0], [0.018, 0.013, 0], [0.002, 0.016, 0], [-0.014, 0.011, 0], [-0.024, 0, 0], [-0.026, -0.01, 0]].map(([a, b]) => [a, 0.006, b]);
  koy(g, boru(y, (u) => kalin * (1 - u * 0.62) * (0.9 + 0.13 * Math.abs(Math.sin(u * seg * Math.PI))) * Math.min(1, 0.35 + u * 7), 42, 9, 1.15), m);
}

function teke(g) { // canlı karides: saydam boz gövde, sivri burun, uzun duyarga
  const m = mat(0xb9a488, 0.25), k = mat(0x7d6a50, 0.4), s = mat(0x0b0b0c, 0.15);
  karidesGovde(g, m, 0.0088, 6);
  koy(g, kure(0.009), m, 0.031, 0.006, 0.003, 0, 0, 0, [1.6, 1, 0.9]);
  koy(g, new THREE.ConeGeometry(0.0018, 0.02, 5), k, 0.05, 0.01, 0.002, 0, 0, -1.45);
  for (const z of [-1, 1]) { koy(g, kure(0.0022, 7, 5), s, 0.04, 0.011, 0.003 + z * 0.0065); koy(g, tel([[0.042, 0.008, z * 0.003], [0.066, 0.014, z * 0.02], [0.05, 0.004, z * 0.046]], 0.0007), k); koy(g, tel([[0.042, 0.007, z * 0.002], [0.062, 0.006, z * 0.008], [0.074, 0.002, z * 0.012]], 0.0007), k); }
  for (let i = 0; i < 5; i++) for (const z of [0, 1]) koy(g, tel([[0.03 - i * 0.006, 0.002, 0.004 + i * 0.0015], [0.032 - i * 0.007, -0.002, -0.008 + z * 0.004], [0.026 - i * 0.007, -0.004, -0.016 + z * 0.006]], 0.0008), k);
  for (let i = 0; i < 5; i++) koy(g, new THREE.TorusGeometry(0.0072 - i * 0.0008, 0.0006, 4, 12), k, 0.018 - i * 0.009, 0.006, 0.013 + (i === 1 || i === 2 ? 0.003 : 0) - (i === 4 ? 0.008 : 0), 0, Math.PI / 2 + (i - 1.5) * 0.4, 0);
  yelpaze(g, m, -0.026, 0.005);
}

const SEKIL = {
  kurt(g) { // boru kurdu: kızıl, boğum boğum, yanları tüylü ayaklı
    const m = mat(0x9c4434, 0.35), a = mat(0xc4705a, 0.5), p = [[0.036, 0.005, 0.006], [0.024, 0.006, -0.012], [0.004, 0.005, -0.012], [-0.006, 0.006, 0.008], [-0.022, 0.005, 0.014], [-0.036, 0.004, 0]];
    koy(g, boru(p, (u) => 0.0052 * (1 - u * 0.45) * (0.86 + 0.16 * Math.sin(u * 150)) * Math.min(1, 0.4 + u * 12), 96, 7), m);
    const e = new THREE.CatmullRomCurve3(p.map((q) => V(...q)));
    for (let i = 2; i < 26; i++) { const u = i / 27, n = e.getPoint(u), t = e.getTangent(u); for (const s of [-1, 1]) koy(g, new THREE.ConeGeometry(0.0009, 0.006, 3), a, n.x - t.z * s * 0.006, n.y - 0.001, n.z + t.x * s * 0.006, 0, Math.atan2(-t.x * s, -t.z * s), Math.PI / 2 * -1); }
    koy(g, kure(0.004), mat(0x5a2018, 0.4), 0.037, 0.005, 0.007);
  },
  mamun(g) { // mamun: çamurda yaşayan soluk, yumuşak karides. Küçük sivri burunsuz baş, bir iri bir ufak kıskaç, enli karın
    const m = mat(0xf0d3bd, 0.32), k = mat(0xe08a6a, 0.4), s = mat(0x1a1414, 0.3);
    const G = 12, K = 60, geo = boru([[0.026, 0.008, 0], [0.012, 0.0095, 0.001], [-0.006, 0.009, 0.004], [-0.022, 0.0075, 0.002], [-0.034, 0.006, -0.004]], (u) => (u < 0.34 ? 0.0066 + 0.0022 * Math.sin(u / 0.34 * Math.PI) : 0.0066 + 0.0032 * Math.sin((u - 0.34) / 0.66 * Math.PI) * (0.86 + 0.16 * Math.abs(Math.sin(u * 28)))) * Math.min(1, 0.45 + u * 9) * (u > 0.9 ? 1 - (u - 0.9) * 4 : 1), K, G, 0.86);
    boya(geo, (x, y, z, i) => { const u = Math.floor(i / (G + 1)) / K; return kar(0xf8e6d6, 0xe59c7c, (u < 0.34 ? 0.42 : 0.12) + (Math.abs(Math.sin(u * 28)) < 0.2 && u > 0.34 ? 0.4 : 0) + (y - 0.008) * 24); }); koy(g, geo, boyaM(0.3, 0));
    koy(g, tel([[0.022, 0.006, 0.005], [0.032, 0.006, 0.012], [0.038, 0.006, 0.011]], 0.0032), m); koy(g, kure(0.0062, 12, 8), k, 0.046, 0.0065, 0.0095, 0, 0.15, 0, [1.55, 0.6, 0.95]);
    for (const [q, w] of [[0.0028, 0.2], [-0.0024, -0.25]]) koy(g, new THREE.ConeGeometry(0.0021, 0.0135, 6), k, 0.0595, 0.0065, 0.0085 + q, 0, w, -Math.PI / 2);
    koy(g, tel([[0.022, 0.006, -0.005], [0.031, 0.005, -0.01], [0.042, 0.005, -0.008]], 0.0021), m); koy(g, kure(0.0026, 8, 6), k, 0.044, 0.005, -0.008, 0, 0, 0, [1.6, 0.7, 0.9]);
    for (const z of [-1, 1]) { koy(g, kure(0.0011, 6, 4), s, 0.0285, 0.0105, z * 0.0022); koy(g, tel([[0.027, 0.008, z * 0.002], [0.044, 0.012, z * 0.016], [0.06, 0.007, z * 0.026]], 0.0006), k); for (let i = 0; i < 4; i++) koy(g, tel([[0.016 - i * 0.005, 0.005, z * 0.005], [0.018 - i * 0.007, 0.004, z * 0.014], [0.012 - i * 0.008, 0, z * 0.019]], 0.0009), m); }
    for (let i = -1; i <= 1; i++) koy(g, kure(0.0062, 8, 5), m, -0.039, 0.006, -0.005 + i * 0.0045, 0, i * -0.5 - 0.2, 0, [1.25, 0.2, 0.55]);
  },
  cimcim(g) { // çimçim: parmak ucu kadar, saydam canlı karides; iğneye ikisi üçü birden takılır
    for (const [x, y, z, d, b] of [[0.006, 0, -0.011, 0.3, 0.62], [-0.004, 0.001, 0.012, -0.5, 0.56], [0.002, 0.007, 0.001, 2.9, 0.5]]) { const t = new THREE.Group(); teke(t); t.position.set(x, y, z); t.rotation.y = d; t.scale.setScalar(b); g.add(t); }
  },
  karides(g) { // ayıklanmış karides: kuyruğu üstünde, boğumları kızıl çizgili
    const y = [[0.03, 0.004, 0], [0.018, 0.013, 0], [0.002, 0.016, 0], [-0.014, 0.011, 0], [-0.024, 0, 0], [-0.026, -0.01, 0]].map(([a, b]) => [a, 0.006, b]);
    const G = 14, K = 64, geo = boru(y, (u) => { const b = (u * 6) % 1; return 0.0116 * (1 - u * 0.6) * (0.88 + 0.16 * Math.pow(Math.sin(Math.min(1, b * 1.15) * Math.PI), 0.5)) * Math.min(1, 0.04 + Math.sqrt(u) * 3.6); }, K, G, 1.12);
    boya(geo, (x, yy, z, i) => { const u = Math.floor(i / (G + 1)) / K, b = (u * 6) % 1; return kar(0xf9d9c2, 0xe2683f, (b < 0.2 ? 0.95 - b * 3 : 0.22) * (0.55 + (yy - 0.0) * 45) + u * 0.18); });
    koy(g, geo, boyaM(0.3, 0));
    const f = mat(0xc8402a, 0.35), v = mat(0x6a3a2a, 0.5); koy(g, boru([[0.026, 0.0152, 0.007], [0.012, 0.0175, 0.0135], [-0.006, 0.0165, 0.0125], [-0.017, 0.0135, 0.004]], () => 0.0007, 14, 4), v);
    for (let i = -1; i <= 1; i++) koy(g, kure(0.007, 9, 6), f, -0.0275 - (i ? 0 : 0.002), 0.006 + (i ? 0 : 0.0015), -0.0165 + i * 0.001, 0, Math.PI / 2 + i * 0.5, 0, [1.45, 0.2, 0.55]);
  },
  midye(g) { // açılmış midye: iki siyah kabuk, sedefli iç, turuncu et
    const dis = mat(0x171c2b, 0.25, 0.2), sedef = mat(0xb9bfd2, 0.15, 0.4), et = mat(0xe58a2c, 0.35), k = mat(0x4a3020, 0.5);
    for (const s of [-1, 1]) { const y = new THREE.Group(); y.position.set(0, 0.002, s * 0.002); y.rotation.x = s * 0.28; koy(y, new THREE.SphereGeometry(0.02, 14, 6, 0, 6.29, Math.PI / 2, Math.PI / 2), dis, 0, 0.009, s * 0.017, 0, 0, 0, [1.75, 0.5, 0.85]); koy(y, new THREE.SphereGeometry(0.0185, 14, 6, 0, 6.29, Math.PI / 2, Math.PI / 2), sedef, 0, 0.0095, s * 0.017, 0, 0, 0, [1.75, 0.42, 0.85]); g.add(y); }
    koy(g, kure(0.012), et, 0.002, 0.008, 0.017, 0, 0.1, 0, [1.8, 0.55, 0.85]); koy(g, boru([[0.02, 0.012, 0.01], [0, 0.015, 0.006], [-0.022, 0.012, 0.012]], () => 0.0024, 14, 6), k); koy(g, kure(0.005), mat(0xf4c078, 0.4), -0.012, 0.014, 0.019);
  },
  sulunez(g) { // sülünez: ince uzun kabuk, ucundan taşan beyaz ayak
    const kab = mat(0x9a7a48, 0.35), koyu = mat(0x6b5230, 0.5), et = mat(0xf1e2cc, 0.3);
    for (const s of [-1, 1]) koy(g, new THREE.CylinderGeometry(0.0085, 0.0085, 0.066, 12, 1, true, s > 0 ? 0.25 : Math.PI + 0.25, Math.PI - 0.5), kab, -0.006, 0.006, s * 0.0012, 0, 0, Math.PI / 2);
    for (let i = 0; i < 6; i++) koy(g, new THREE.TorusGeometry(0.0087, 0.0004, 3, 14), koyu, -0.034 + i * 0.011, 0.006, 0, 0, Math.PI / 2, 0);
    koy(g, new THREE.CapsuleGeometry(0.0062, 0.06, 4, 8), et, -0.004, 0.006, 0, 0, 0, Math.PI / 2); koy(g, boru([[0.026, 0.006, 0], [0.04, 0.007, 0.003], [0.052, 0.003, 0]], (u) => 0.0068 * (1 - u * 0.35), 12, 8), et); koy(g, kure(0.005), mat(0xe0bfa0, 0.4), 0.052, 0.003, 0);
  },
  yengec(g) { // yeşil kıyı yengeci: kabuk, iki kıskaç, sekiz eklemli bacak
    const m = mat(0x55663a, 0.4), a = mat(0x7c8a50, 0.45), u = mat(0xb06a38, 0.4), s = mat(0x0b0b0c, 0.2);
    koy(g, kure(0.019, 12, 8), m, 0, 0.009, 0, 0, 0, 0, [1, 0.48, 1.28]); koy(g, kure(0.0175, 12, 6), mat(0xc9bd8a, 0.5), 0, 0.006, 0, 0, 0, 0, [1, 0.42, 1.25]);
    for (let i = -2; i <= 2; i++) koy(g, new THREE.ConeGeometry(0.002, 0.005, 4), a, 0.018 - Math.abs(i) * 0.0022, 0.01, i * 0.006, 0, 0, -Math.PI / 2);
    for (const z of [-1, 1]) {
      koy(g, kure(0.0021, 6, 5), s, 0.019, 0.013, z * 0.006);
      koy(g, tel([[0.012, 0.008, z * 0.016], [0.022, 0.01, z * 0.028], [0.03, 0.008, z * 0.022]], 0.0036), a); koy(g, kure(0.0065), u, 0.034, 0.008, z * 0.017, 0, z * 0.5, 0, [1.3, 0.7, 0.8]);
      for (const f of [-1, 1]) koy(g, new THREE.ConeGeometry(0.0024, 0.012, 5), u, 0.045, 0.008 + f * 0.0015, z * 0.012 + f * 0.003, 0, z * 0.5, -Math.PI / 2 + f * 0.15);
      for (let i = 0; i < 4; i++) { const x = 0.008 - i * 0.007, w = 0.006 - i * 0.008; koy(g, tel([[x, 0.008, z * 0.02], [x + w * 0.5, 0.017, z * 0.031], [x + w, 0.006, z * 0.041], [x + w * 1.3, -0.001, z * 0.046]], 0.0023), i % 2 ? m : a); }
    }
  },
  hamur(g) { // ekmek hamuru: elde yuvarlanmış, parmak izli, peynir ve kırıntılı
    const geo = kure(0.019, 20, 14), p = geo.attributes.position, a = V();
    const el = (x, y, z) => 0.075 * Math.sin(x * 190 + 1) * Math.cos(z * 170) + 0.05 * Math.sin(y * 260 + x * 90) + 0.018 * Math.sin(x * 900) * Math.sin(y * 820) * Math.sin(z * 860);
    for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); const n = 1 + el(a.x, a.y, a.z); p.setXYZ(i, a.x * n * 1.12, a.y * n * 0.88, a.z * n); }
    geo.computeVertexNormals(); boya(geo, (x, y, z) => kar(0xc9a869, 0xf6ead0, 0.62 + el(x / 1.12, y / 0.88, z) * 4.5)); koy(g, geo, boyaM(0.85, 0), 0, 0.012, 0);
    const k = mat(0xb07f3e, 0.95), b = mat(0xfaf4e4, 0.8); for (let i = 0; i < 16; i++) { const q = i * 2.4, w = -0.9 + ((i * 0.618) % 1) * 2.1; koy(g, new THREE.IcosahedronGeometry(i % 3 ? 0.0014 : 0.0024, 0), i % 3 ? k : b, Math.cos(q) * Math.cos(w) * 0.0208, 0.012 + Math.sin(w) * 0.0163, Math.sin(q) * Math.cos(w) * 0.0186, i, i * 2, 0, [1, 0.7, 1]); }
  },
  sardalya(g) { // sardalya filetosu: gümüş deri altta, kızıl et ve kılçık izi üstte
    const sek = new THREE.Shape(); sek.moveTo(0.045, 0); sek.quadraticCurveTo(0.028, 0.017, 0, 0.016); sek.quadraticCurveTo(-0.028, 0.012, -0.045, 0.004); sek.lineTo(-0.045, -0.004); sek.quadraticCurveTo(-0.028, -0.011, 0, -0.014); sek.quadraticCurveTo(0.028, -0.014, 0.045, 0);
    const y = (d, b) => new THREE.ExtrudeGeometry(sek, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 10 });
    koy(g, y(0.001, 0.001), mat(0xb8cad8, 0.15, 0.9), 0, 0.001, 0, -Math.PI / 2); koy(g, y(0.0025, 0.0022), mat(0xa84a44, 0.35), 0, 0.004, 0, -Math.PI / 2, 0, 0, [0.93, 0.86, 1]);
    koy(g, new THREE.CapsuleGeometry(0.0022, 0.074, 3, 6), mat(0x74282a, 0.4), 0, 0.0085, 0.0005, 0, 0, Math.PI / 2, [0.6, 1, 1]);
    const k = mat(0xd89088, 0.4); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) koy(g, new THREE.BoxGeometry(0.0007, 0.0006, 0.0105 - Math.abs(i - 4) * 0.0012), k, -0.03 + i * 0.0075 - 0.002, 0.0089, s * 0.0062, 0, s * -0.6, 0);
  },
  hamsi(g) { // hamsi: ince uzun, koyu yeşil-mavi sırt, gümüş yan, uzun ağız
    const dis = g; g = new THREE.Group(); g.position.set(0, 0.006, -0.008); g.rotation.x = Math.PI / 2; dis.add(g); // yan yatar
    const G = 12, K = 44, geo = boru([[0.045, 0.007, 0], [0.02, 0.008, 0], [-0.012, 0.008, 0], [-0.036, 0.0085, 0]], (u) => 0.0012 + 0.0078 * Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, u * 0.93 + 0.02), 0.62)), 0.8), K, G, 1);
    const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * 0.58); geo.computeVertexNormals();
    boya(geo, (x, y) => { const h = (y - 0.0078) / 0.0078; return h > 0.42 ? kar(0x3f7f86, 0x17343f, (h - 0.42) * 2.2) : h > 0.28 ? kar(0xe9eef0, 0x3f7f86, (h - 0.28) * 7) : kar(0xf4f5f2, 0xb9c6cd, (h + 1) * 0.7 * (0.6 + 0.4 * Math.sin(x * 1400))); }); koy(g, geo, boyaM(0.2, 0.35));
    goz(g, 0.0335, 0.0092, 0.0034, 0.0021, 0xe8e4d0); koy(g, boru([[0.043, 0.0058, 0], [0.034, 0.0042, 0], [0.0285, 0.005, 0]], () => 0.0011, 8, 5), mat(0x8c9aa0, 0.4));
    const y = mat(0xa9b8ba, 0.4); for (const s of [-1, 1]) koy(g, kure(0.0075, 8, 5), y, -0.043, 0.0085 + s * 0.0045, 0, 0, 0, -s * 0.65, [1.1, 0.32, 0.1]); koy(g, kure(0.005, 8, 5), y, 0.002, 0.0165, 0, 0, 0, -0.5, [1, 0.5, 0.1]); koy(g, kure(0.004, 8, 5), y, -0.02, 0.0015, 0, 0, 0, 0.3, [1.3, 0.4, 0.1]);
  },
  ahtapot(g) { // ahtapot kolu parçası: morumsu kahve deri, altı ak, iki sıra vantuz; ucu kıvrık
    const n = [[0.038, 0.009, -0.006], [0.018, 0.0085, 0.004], [-0.004, 0.0075, 0.005], [-0.022, 0.0065, -0.003], [-0.032, 0.006, -0.015], [-0.024, 0.006, -0.023], [-0.017, 0.006, -0.017]], r = (u) => 0.0098 * (1 - u * 0.8), G = 12, K = 60, geo = boru(n, (u) => r(u) * Math.min(1, 0.86 + u * 5), K, G, 0.92);
    boya(geo, (x, y, z, i) => { const w = (i % (G + 1)) / G * Math.PI * 2, b = 0.5 + 0.5 * Math.sin(x * 900 + Math.sin(z * 1100) * 2); return Math.sin(w) > 0.72 ? kar(0xf3e3dc, 0xd9b6ac, b) : kar(0x9a5a52, 0x5e3038, b * 0.8); }); koy(g, geo, boyaM(0.28, 0));
    const et = mat(0xf8f0ea, 0.35), v = mat(0xf0d9d0, 0.4), e = new THREE.CatmullRomCurve3(n.map((q) => V(...q))); koy(g, kure(0.0084, 14, 10), et, 0.038, 0.009, -0.006, 0, 0.46, 0, [0.16, 0.92, 1]);
    for (let i = 1; i < 17; i++) { const u = i / 18, c = e.getPoint(u), t = e.getTangent(u), q = r(u); for (const s of [-1, 1]) koy(g, new THREE.TorusGeometry(q * 0.26, q * 0.12, 5, 9), v, c.x - t.z * s * q * 0.4, c.y + q * 0.84, c.z + t.x * s * q * 0.4, Math.PI / 2 + s * t.x * 0.4, 0, 0); }
  },
  kalamar(g) { // küçük kalamar: külah gövde, yan yüzgeç, göz, on kol
    const m = mat(0xf1e4e2, 0.25), n = mat(0xa8597a, 0.4), s = mat(0x0c0c10, 0.12);
    koy(g, boru([[-0.044, 0.007, 0], [-0.02, 0.008, 0], [0.008, 0.008, 0]], (u) => 0.0012 + 0.0098 * Math.sqrt(u), 20, 12, 0.85), m);
    for (const z of [-1, 1]) { koy(g, kure(0.01, 8, 5), m, -0.031, 0.008, z * 0.009, 0, z * 0.6, 0, [1.35, 0.14, 0.75]); koy(g, kure(0.0032, 8, 6), mat(0xe6ece8, 0.2), 0.013, 0.008, z * 0.0064); koy(g, kure(0.002, 7, 5), s, 0.0135, 0.0085, z * 0.0086); }
    koy(g, kure(0.0076), m, 0.012, 0.008, 0, 0, 0, 0, [1, 0.8, 0.95]);
    for (let i = 0; i < 9; i++) { const z = (i - 4) * 0.0013, u = i === 1 || i === 7 ? 0.05 : 0.034 + rnd() * 0.006; koy(g, tel([[0.016, 0.008, z], [0.016 + u * 0.5, 0.009 + rnd() * 0.003, z * 2.4], [0.014 + u, 0.002 + rnd() * 0.004, z * 3.6 + rnd() * 0.004]], 0.0019), i % 3 ? m : n); }
    for (let i = 0; i < 26; i++) { const u = rnd(), w = rnd() * Math.PI, r = 0.0014 + 0.0096 * Math.sqrt(u); koy(g, new THREE.CircleGeometry(0.0007 + rnd() * 0.0007, 5), n, -0.044 + u * 0.05, 0.008 + Math.sin(w) * r * 0.87, Math.cos(w) * r * 1.03, -Math.PI / 2 + Math.PI / 2 - w + 0, 0, 0); }
  },
  kasik(g) { // Norveç tipi kaşık: dövme gümüş, mavi sırtlı, kırmızı şeritli; halka, fırdöndü ve kırmızı boncuklu üçlü iğne
    const geo = kure(0.017, 34, 16), p = geo.attributes.position, a = V();
    for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); const u = a.x / 0.017; p.setXYZ(i, a.x * 2.1, a.y * 0.1 + 0.0075 * u * Math.abs(u) * (u > 0 ? 0.8 : 1) - 0.0022 * Math.cos(a.z * 150) + 0.0005 * Math.sin(a.x * 1500) * Math.cos(a.z * 900), a.z * (0.72 - u * 0.24)); }
    geo.computeVertexNormals(); boya(geo, (x, y, z) => { const ust = Math.abs(z - 0.0012 - x * 0.05); return ust < 0.0022 && Math.abs(x) < 0.03 ? R1.setHex(0xd4241a) : z > 0.0034 ? kar(0xdfe8ee, 0x2673b8, (z - 0.0034) * 420) : kar(0xe9eff3, 0xaebbc4, Math.sin(x * 640) * Math.sin(z * 900) * 0.7); });
    koy(g, geo, boyaM(0.14, 0.95), 0, 0.006, 0, 1.15);
    const c = celik(), k = new THREE.Group(); halka(g, 0.0395, 0.012, 0.0033, c); halka(g, -0.0385, 0.0005, 0.0033, c); halka(g, 0.045, 0.012, 0.0026, c, Math.PI / 2);
    k.position.set(-0.041, 0.0005, 0); k.rotation.z = -Math.PI / 2; uclu(k, 0, 0, c, 1.45); koy(k, kure(0.0022, 8, 6), mat(0xd8281e, 0.2), 0, -0.006, 0); g.add(k);
  },
  rapala(g) { // sahte balık: pullu gümüş yan, lacivert sırt, kızıl karın, solungaç, saydam dalma dudağı, iki üçlü iğne
    const G = 14, K = 48, geo = boru([[0.046, 0.0115, 0], [0.02, 0.0125, 0], [-0.02, 0.012, 0], [-0.046, 0.0128, 0]], (u) => 0.0014 + 0.0088 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.7)), 0.75), K, G, 1.28);
    boya(geo, (x, y, z) => {
      const h = (y - 0.0122) / 0.0112, serit = Math.max(0, Math.sin(x * 330 + 1)) > 0.55 && x < 0.022 && x > -0.036, pul = 0.5 + 0.5 * Math.sin(x * 1500 + Math.sin(y * 2600) * 1.4);
      if (x > 0.0225 && x < 0.0245 && h > -0.6 && h < 0.75) return R1.setHex(0x7a1c16);
      if (h > 0.42) return kar(0x2a86b8, 0x0d2c4a, (h - 0.42) * 2.4 + (serit ? 0.5 : 0)); if (h > -0.05 && serit) return R1.setHex(0x1b557c);
      if (h > 0.3) return kar(0xdfeaf0, 0x2a86b8, (h - 0.3) * 8); if (h < -0.5) return kar(0xf0e6da, 0xe8702c, (-h - 0.5) * 3); return kar(0xf2f6f8, 0xa9b8c2, pul * 0.75);
    });
    koy(g, geo, boyaM(0.16, 0.35)); goz(g, 0.0325, 0.0142, 0.0074, 0.0032);
    for (const z of [-1, 1]) koy(g, kure(0.005, 8, 5), mat(0xc9d8df, 0.25, 0.3), 0.015, 0.0095, z * 0.0089, 0, z * 0.25, -0.25, [1.2, 0.55, 0.12]);
    koy(g, new THREE.CylinderGeometry(0.0078, 0.005, 0.0009, 18), mat(0xe2f4fa, 0.04), 0.0495, 0.0035, 0, 0, 0, -0.75, [1.55, 1, 1]);
    for (const s of [-1, 1]) koy(g, kure(0.007, 8, 5), mat(0x3f86a8, 0.3, 0.2), -0.05, 0.0128 + s * 0.0045, 0, 0, 0, -s * 0.7, [1.1, 0.38, 0.12]);
    const c = celik(); uclu(g, 0.012, 0.0015, c, 1.3); uclu(g, -0.034, 0.0065, c, 1.1); halka(g, 0.0475, 0.0125, 0.0022, c);
  },
  silikon(g) { // silikon balıkçık: simli yarı saydam gövde, titreyen topuk kuyruk, gözlü kurşun baş
    const G = 10, K = 40, c = celik(), geo = boru([[0.026, 0.008, 0], [0, 0.008, 0], [-0.022, 0.0082, 0], [-0.03, 0.0075, 0]], (u) => 0.0078 * (1 - Math.pow(u, 1.3) * 0.72) * (0.93 + 0.09 * Math.sin(u * 92) * (u < 0.8)), K, G, 1.18);
    boya(geo, (x, y, z, i) => (i * 7919) % 23 === 0 ? R1.setHex(0xffffff) : y > 0.0105 ? kar(0x9cc83a, 0x3f6a1c, (y - 0.0105) * 260) : kar(0xeef7c4, 0xb4dc4a, (y - 0.001) * 110)); koy(g, geo, boyaM(0.22, 0.05));
    koy(g, kure(0.0088, 12, 8), mat(0xc6e65c, 0.22), -0.0335, 0.0035, 0, 0, 0, 0.45, [0.3, 1, 0.85]);
    const bas = kure(0.0088, 18, 12); boya(bas, (x, y) => y > 0.002 ? kar(0x8fb23a, 0x35521a, (y - 0.002) * 160) : kar(0xf1efe2, 0xc2d56a, (y + 0.006) * 120)); koy(g, bas, boyaM(0.18, 0.25), 0.03, 0.008, 0, 0, 0, 0, [1.25, 1.02, 0.95]);
    goz(g, 0.0335, 0.0102, 0.0067, 0.0031); koy(g, kure(0.0044, 8, 5), mat(0xb52a1e, 0.35), 0.0235, 0.0045, 0, 0, 0, 0, [0.5, 0.9, 1.75]);
    halka(g, 0.0325, 0.0186, 0.0024, c); koy(g, tel([[-0.004, 0.012, 0], [-0.007, 0.022, 0], [-0.0015, 0.029, 0], [0.0065, 0.0255, 0]], 0.0012), c);
  },
  jig(g) { // metal jig: köşeli kurşun balık, mavi sırt, pembe yan, hologram pul, ipli asist iğne, arkada üçlü
    const geo = new THREE.CylinderGeometry(0.0092, 0.0092, 0.08, 10, 30), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getY(i) / 0.04, k = 0.2 + 0.86 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u + 0.18) / 1.2, 2.2)), 0.7); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.66); }
    geo.rotateZ(-Math.PI / 2); geo.computeVertexNormals();
    boya(geo, (x, y, z) => { const h = y / 0.0085, pul = 0.5 + 0.5 * Math.sin(x * 900 + y * 1500); return h > 0.45 ? kar(0x2f8fdc, 0x123a7c, (h - 0.45) * 1.7) : h > 0.12 ? kar(0xbfe6f4, 0x3f9be0, (h - 0.12) * 2.6) : h > -0.42 ? kar(0xf4f8fa, 0xa8bccb, pul) : kar(0xf3a6c8, 0xe0417f, (-h - 0.42) * 2); });
    koy(g, geo, boyaM(0.12, 0.6), 0, 0.009, 0); goz(g, 0.026, 0.0105, 0.0042, 0.003, 0xf7f3d0);
    const c = celik(), ip = mat(0xd8332a, 0.8); halka(g, 0.043, 0.009, 0.003, c, Math.PI / 2); halka(g, -0.043, 0.009, 0.003, c); halka(g, 0.0485, 0.009, 0.0032, c);
    koy(g, tel([[0.0485, 0.0115, 0], [0.041, 0.0195, 0.006], [0.027, 0.018, 0.0125]], 0.0014), ip); koy(g, new THREE.CylinderGeometry(0.0017, 0.0015, 0.008, 7), ip, 0.024, 0.0178, 0.0128, 0, 0, Math.PI / 2);
    koy(g, tel([[0.027, 0.0178, 0.0125], [0.008, 0.0185, 0.0145], [0.001, 0.0125, 0.0155], [0.0045, 0.0065, 0.0155], [0.0105, 0.0085, 0.0155]], 0.0013), c);
    const k = new THREE.Group(); k.position.set(-0.0455, 0.009, 0); k.rotation.z = -Math.PI / 2; uclu(k, 0, 0, c, 1.1); g.add(k);
  },
  zoka(g) { // kalamar zokası: kumaş gövdeli sahte karides, tüy kanat, karnında kurşun, kuyrukta iki sıra taç iğne
    const geo = boru([[0.036, 0.012, 0], [0.022, 0.014, 0], [0, 0.011, 0], [-0.022, 0.0075, 0], [-0.034, 0.008, 0]], (u) => 0.0016 + 0.0068 * Math.sin(Math.min(1, u * 1.25 + 0.12) * Math.PI) ** 0.8 * (1 - u * 0.35), 26, 10, 1.1);
    boya(geo, (x, y, z) => { const c = 0.5 + 0.5 * Math.sin(x * 620); return y > 0.0135 ? kar(0xf08a2c, 0xb8341c, c) : y > 0.0095 ? kar(0xf7c06a, 0xe8792e, c) : kar(0xe9f7dc, 0xbfe8b0, c); });
    koy(g, geo, boyaM(0.42, 0.1)); goz(g, 0.028, 0.0145, 0.0062, 0.0028, 0xf7f3d0);
    koy(g, new THREE.CylinderGeometry(0.0034, 0.0044, 0.012, 8), mat(0x6d747a, 0.4), 0.014, 0.0035, 0, 0, 0, 0.25, [1.3, 1, 0.6]);
    const c = celik(), t = mat(0xf4efe2, 0.8); halka(g, 0.0385, 0.0125, 0.0028, c);
    for (const z of [-1, 1]) for (let i = 0; i < 3; i++) koy(g, tel([[0.012, 0.011, z * 0.0055], [0.002, 0.012 + i * 0.002, z * 0.011], [-0.009, 0.0095 + i * 0.003, z * 0.0135]], 0.0008), t);
    for (const [x, r] of [[-0.036, 0.0062], [-0.041, 0.005]]) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, y = Math.cos(a), z = Math.sin(a); koy(g, tel([[x, 0.008, 0], [x - 0.003, 0.008 + y * r * 0.7, z * r * 0.7], [x + 0.0035, 0.008 + y * r, z * r]], 0.0005), c); }
    koy(g, new THREE.CylinderGeometry(0.0013, 0.0013, 0.012, 6), c, -0.038, 0.008, 0, 0, 0, Math.PI / 2);
  },
  tuy(g) { // çapari: iğneye bağlanmış martı ve boyalı tavuk tüyleri
    const c = celik(), b = mat(0xb52a22, 0.7);
    for (const [i, r] of [0xf6f3ea, 0xe9c43c, 0xd9563c].entries()) {
      const z = (i - 1) * 0.02, m = mat(r, 0.85); koy(g, tel([[0.028, 0.006, z], [-0.008, 0.005, z], [-0.017, 0.009, z], [-0.012, 0.014, z], [-0.006, 0.012, z]], 0.0011), c); koy(g, new THREE.CylinderGeometry(0.0017, 0.0017, 0.007, 7), b, 0.021, 0.006, z, 0, 0, Math.PI / 2);
      for (let k = 0; k < 9; k++) { const a = (k - 4) * 0.09; koy(g, tel([[0.02, 0.0065, z], [0, 0.007 + (k % 3) * 0.0012, z + a * 0.02], [-0.026 + Math.abs(a) * 0.02, 0.006 + (k % 2) * 0.002, z + a * 0.034]], 0.0016), m); }
    }
  },
};

// çaparinin tek kolu: iğne, kırmızı sargı, tüy demeti, bir tel sim. Ucu +x'te (göz)
[[0xf6f3ea, 0xd9e4ea], [0xe9c43c, 0xf6f3ea], [0xd9563c, 0xf0d9c8]].forEach(([r1, r2], no) => { SEKIL['tuy' + no] = (g) => {
  const c = celik(), m1 = mat(r1, 0.85), m2 = mat(r2, 0.85), sim = mat(0xe6f2f8, 0.1, 0.9);
  koy(g, tel([[0.03, 0, 0], [-0.004, 0, 0], [-0.016, 0.0045, 0], [-0.0135, 0.0125, 0], [-0.004, 0.0135, 0]], 0.0013), c); halka(g, 0.0325, 0, 0.0024, c);
  koy(g, new THREE.CylinderGeometry(0.0019, 0.0023, 0.009, 8), mat(0xb52a22, 0.5), 0.0225, 0, 0, 0, 0, Math.PI / 2); koy(g, kure(0.0024, 8, 6), mat(0x16181a, 0.2), 0.0275, 0, 0);
  for (let k = 0; k < 14; k++) { const a = k * 2.4, w = 0.35 + (k % 4) * 0.22, y = Math.sin(a) * 0.0055 * w, z = Math.cos(a) * 0.0055 * w, son = -0.03 - (k * 0.618 % 1) * 0.012; koy(g, tel([[0.02, y * 0.2, z * 0.2], [-0.004, y * 1.2, z * 1.2], [son, y * 0.8 - 0.001, z * 0.9]], 0.0017), k % 3 ? m1 : m2); }
  for (const s of [-1, 1]) koy(g, tel([[0.02, 0, s * 0.001], [-0.01, 0.003 * s, s * 0.004], [-0.036, 0.001, s * 0.003]], 0.0009), sim);
}; });

const kasa = {};
export function yemSekli(ad) { // hazır model; ağ ortaktır, her çağrıda kopya kümesi döner
  if (!kasa[ad]) { const g = new THREE.Group(); (SEKIL[ad] ?? SEKIL.hamur)(g); birlestir(g, { kaba: true }); kasa[ad] = g; }
  return kasa[ad].clone();
}
