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
const tel = (noktalar, r) => boru(noktalar, (u) => r * (1 - u * 0.6), 6, 4);
const celik = () => mat(0x9aa4aa, 0.3, 1);
// üçlü çarpma iğnesi: aşağı (−y) sarkar
function uclu(g, x, y, m, b = 1) { for (let i = 0; i < 3; i++) { const k = new THREE.Group(); k.position.set(x, y, 0); k.rotation.y = i * 2.094; koy(k, new THREE.TorusGeometry(0.0055 * b, 0.0008 * b, 4, 8, Math.PI), m, 0.0055 * b, -0.012 * b, 0, 0, 0, Math.PI); koy(k, new THREE.CylinderGeometry(0.0008 * b, 0.0008 * b, 0.012 * b, 4), m, 0, -0.006 * b, 0); g.add(k); } koy(g, new THREE.TorusGeometry(0.0022, 0.0006, 4, 8), m, x, y, 0); }
function yelpaze(g, m, x, y, yon = -1) { for (let i = -1; i <= 1; i++) koy(g, kure(0.007, 8, 5), m, x + yon * 0.006, y, i * 0.005, 0, i * 0.5 * -yon, 0, [1.3, 0.18, 0.5]); }

function karidesGovde(g, m, kalin, seg) { // kıvrık, altı boğumlu gövde
  const y = [[0.03, 0.004, 0], [0.018, 0.013, 0], [0.002, 0.016, 0], [-0.014, 0.011, 0], [-0.024, 0, 0], [-0.026, -0.01, 0]].map(([a, b]) => [a, 0.006, b]);
  koy(g, boru(y, (u) => kalin * (1 - u * 0.62) * (0.9 + 0.13 * Math.abs(Math.sin(u * seg * Math.PI))) * Math.min(1, 0.35 + u * 7), 42, 9, 1.15), m);
}

const SEKIL = {
  kurt(g) { // boru kurdu: kızıl, boğum boğum, yanları tüylü ayaklı
    const m = mat(0x9c4434, 0.35), a = mat(0xc4705a, 0.5), p = [[0.036, 0.005, 0.006], [0.024, 0.006, -0.012], [0.004, 0.005, -0.012], [-0.006, 0.006, 0.008], [-0.022, 0.005, 0.014], [-0.036, 0.004, 0]];
    koy(g, boru(p, (u) => 0.0052 * (1 - u * 0.45) * (0.86 + 0.16 * Math.sin(u * 150)) * Math.min(1, 0.4 + u * 12), 96, 7), m);
    const e = new THREE.CatmullRomCurve3(p.map((q) => V(...q)));
    for (let i = 2; i < 26; i++) { const u = i / 27, n = e.getPoint(u), t = e.getTangent(u); for (const s of [-1, 1]) koy(g, new THREE.ConeGeometry(0.0009, 0.006, 3), a, n.x - t.z * s * 0.006, n.y - 0.001, n.z + t.x * s * 0.006, 0, Math.atan2(-t.x * s, -t.z * s), Math.PI / 2 * -1); }
    koy(g, kure(0.004), mat(0x5a2018, 0.4), 0.037, 0.005, 0.007);
  },
  mamun(g) { // canlı teke: saydam boz gövde, sivri burun, uzun duyarga
    const m = mat(0xb9a488, 0.25), k = mat(0x7d6a50, 0.4), s = mat(0x0b0b0c, 0.15);
    karidesGovde(g, m, 0.0088, 6);
    koy(g, kure(0.009), m, 0.031, 0.006, 0.003, 0, 0, 0, [1.6, 1, 0.9]);
    koy(g, new THREE.ConeGeometry(0.0018, 0.02, 5), k, 0.05, 0.01, 0.002, 0, 0, -1.45);
    for (const z of [-1, 1]) { koy(g, kure(0.0022, 7, 5), s, 0.04, 0.011, 0.003 + z * 0.0065); koy(g, tel([[0.042, 0.008, z * 0.003], [0.066, 0.014, z * 0.02], [0.05, 0.004, z * 0.046]], 0.0007), k); koy(g, tel([[0.042, 0.007, z * 0.002], [0.062, 0.006, z * 0.008], [0.074, 0.002, z * 0.012]], 0.0007), k); }
    for (let i = 0; i < 5; i++) for (const z of [0, 1]) koy(g, tel([[0.03 - i * 0.006, 0.002, 0.004 + i * 0.0015], [0.032 - i * 0.007, -0.002, -0.008 + z * 0.004], [0.026 - i * 0.007, -0.004, -0.016 + z * 0.006]], 0.0008), k);
    for (let i = 0; i < 5; i++) koy(g, new THREE.TorusGeometry(0.0072 - i * 0.0008, 0.0006, 4, 12), k, 0.018 - i * 0.009, 0.006, 0.013 + (i === 1 || i === 2 ? 0.003 : 0) - (i === 4 ? 0.008 : 0), 0, Math.PI / 2 + (i - 1.5) * 0.4, 0);
    yelpaze(g, m, -0.026, 0.005);
  },
  karides(g) { // ayıklanmış karides: turuncu-pembe boğumlar, kuyruğu üstünde
    karidesGovde(g, mat(0xf2a07a, 0.35), 0.0112, 5);
    const b = mat(0xfbe3d3, 0.4); for (let i = 0; i < 5; i++) koy(g, new THREE.TorusGeometry(0.0102 - i * 0.0011, 0.0009, 4, 12), b, 0.02 - i * 0.0095, 0.006, [0.012, 0.016, 0.0145, 0.0095, 0.002][i], 0, Math.PI / 2 + (i - 1) * 0.42, 0);
    yelpaze(g, mat(0xd8553a, 0.4), -0.026, 0.005);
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
    const geo = new THREE.IcosahedronGeometry(0.019, 3), p = geo.attributes.position, a = V();
    for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); const n = 1 + 0.09 * Math.sin(a.x * 260 + 1) * Math.cos(a.z * 230) + 0.05 * Math.sin(a.y * 420); p.setXYZ(i, a.x * n * 1.12, a.y * n * 0.86, a.z * n); }
    geo.computeVertexNormals(); koy(g, geo, mat(0xecdcb0, 0.9), 0, 0.012, 0);
    const k = mat(0xb98a4a, 0.95); for (let i = 0; i < 9; i++) { const q = rnd() * 6.28, w = 0.3 + rnd() * 0.9; koy(g, new THREE.IcosahedronGeometry(0.0022, 0), k, Math.cos(q) * Math.cos(w) * 0.02, 0.012 + Math.sin(w) * 0.016, Math.sin(q) * Math.cos(w) * 0.018); }
  },
  sardalya(g) { // sardalya filetosu: gümüş deri altta, kızıl et ve kılçık izi üstte
    const sek = new THREE.Shape(); sek.moveTo(0.045, 0); sek.quadraticCurveTo(0.028, 0.017, 0, 0.016); sek.quadraticCurveTo(-0.028, 0.012, -0.045, 0.004); sek.lineTo(-0.045, -0.004); sek.quadraticCurveTo(-0.028, -0.011, 0, -0.014); sek.quadraticCurveTo(0.028, -0.014, 0.045, 0);
    const y = (d, b) => new THREE.ExtrudeGeometry(sek, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 10 });
    koy(g, y(0.001, 0.001), mat(0xb8cad8, 0.15, 0.9), 0, 0.001, 0, -Math.PI / 2); koy(g, y(0.0025, 0.0022), mat(0xa84a44, 0.35), 0, 0.004, 0, -Math.PI / 2, 0, 0, [0.93, 0.86, 1]);
    koy(g, new THREE.CapsuleGeometry(0.0022, 0.074, 3, 6), mat(0x74282a, 0.4), 0, 0.0085, 0.0005, 0, 0, Math.PI / 2, [0.6, 1, 1]);
    const k = mat(0xd89088, 0.4); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) koy(g, new THREE.BoxGeometry(0.0007, 0.0006, 0.0105 - Math.abs(i - 4) * 0.0012), k, -0.03 + i * 0.0075 - 0.002, 0.0089, s * 0.0062, 0, s * -0.6, 0);
  },
  kalamar(g) { // küçük kalamar: külah gövde, yan yüzgeç, göz, on kol
    const m = mat(0xf1e4e2, 0.25), n = mat(0xa8597a, 0.4), s = mat(0x0c0c10, 0.12);
    koy(g, boru([[-0.044, 0.007, 0], [-0.02, 0.008, 0], [0.008, 0.008, 0]], (u) => 0.0012 + 0.0098 * Math.sqrt(u), 20, 12, 0.85), m);
    for (const z of [-1, 1]) { koy(g, kure(0.01, 8, 5), m, -0.031, 0.008, z * 0.009, 0, z * 0.6, 0, [1.35, 0.14, 0.75]); koy(g, kure(0.0032, 8, 6), mat(0xe6ece8, 0.2), 0.013, 0.008, z * 0.0064); koy(g, kure(0.002, 7, 5), s, 0.0135, 0.0085, z * 0.0086); }
    koy(g, kure(0.0076), m, 0.012, 0.008, 0, 0, 0, 0, [1, 0.8, 0.95]);
    for (let i = 0; i < 9; i++) { const z = (i - 4) * 0.0013, u = i === 1 || i === 7 ? 0.05 : 0.034 + rnd() * 0.006; koy(g, tel([[0.016, 0.008, z], [0.016 + u * 0.5, 0.009 + rnd() * 0.003, z * 2.4], [0.014 + u, 0.002 + rnd() * 0.004, z * 3.6 + rnd() * 0.004]], 0.0019), i % 3 ? m : n); }
    for (let i = 0; i < 26; i++) { const u = rnd(), w = rnd() * Math.PI, r = 0.0014 + 0.0096 * Math.sqrt(u); koy(g, new THREE.CircleGeometry(0.0007 + rnd() * 0.0007, 5), n, -0.044 + u * 0.05, 0.008 + Math.sin(w) * r * 0.87, Math.cos(w) * r * 1.03, -Math.PI / 2 + Math.PI / 2 - w + 0, 0, 0); }
  },
  kasik(g) { // Norveç tipi kaşık: dövme gümüş, kırmızı şerit, halka ve üçlü iğne
    const geo = kure(0.017, 18, 12), p = geo.attributes.position, a = V(); for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); const u = a.x / 0.017; p.setXYZ(i, a.x * 2.1, a.y * 0.09 + 0.006 * u * u - 0.0016 * Math.cos(a.z * 180) + 0.0005 * Math.sin(a.x * 1500) * Math.cos(a.z * 900), a.z * (0.62 - u * 0.2)); } geo.computeVertexNormals();
    koy(g, geo, mat(0xe2e9ee, 0.16, 1), 0, 0.004, 0); koy(g, boru([[0.024, 0.0078, 0], [0, 0.005, 0.001], [-0.024, 0.0078, 0]], (u) => 0.0032 * Math.sin(u * Math.PI) + 0.0004, 18, 7, 0.3), mat(0xc8281e, 0.3));
    const c = celik(); koy(g, new THREE.TorusGeometry(0.0035, 0.0007, 5, 12), c, 0.0385, 0.009, 0, Math.PI / 2); koy(g, new THREE.TorusGeometry(0.0035, 0.0007, 5, 12), c, -0.0385, 0.009, 0, Math.PI / 2); const k = new THREE.Group(); k.position.set(-0.041, 0.009, 0); k.rotation.z = -Math.PI / 2; uclu(k, 0, 0, c, 1.3); g.add(k);
  },
  rapala(g) { // sahte balık: mavi sırt, gümüş yan, turuncu karın, göz, dalma dudağı, iki üçlü iğne
    const f = (k) => boru([[0.044, 0.012, 0], [0.02, 0.0125, 0], [-0.02, 0.012, 0], [-0.045, 0.0125, 0]], (u) => k * (0.0012 + 0.0088 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.8)), 26, 14, 1.18), gum = mat(0xdce6ec, 0.14, 0.9), sirt = mat(0x1d5f86, 0.22, 0.4), kar = mat(0xe8893a, 0.35);
    koy(g, f(1), gum); koy(g, f(0.9), sirt, 0, 0.0019, 0); koy(g, f(0.86), kar, 0, -0.0009, 0);
    for (const z of [-1, 1]) { koy(g, kure(0.0027, 9, 7), mat(0xf6d23a, 0.2), 0.03, 0.0135, z * 0.0066); koy(g, kure(0.0015, 7, 5), mat(0x08080a, 0.1), 0.0304, 0.0137, z * 0.0086); for (let i = 0; i < 6; i++) koy(g, new THREE.BoxGeometry(0.0012, 0.006, 0.0004), sirt, 0.014 - i * 0.0085, 0.0155, z * (0.0094 - Math.abs(i - 1) * 0.0007), 0, 0, 0.25); }
    koy(g, new THREE.CylinderGeometry(0.007, 0.0055, 0.0009, 14), mat(0xd8ecf2, 0.08), 0.047, 0.0045, 0, 0, 0, -0.75, [1.5, 1, 1]); koy(g, new THREE.CircleGeometry(0.008, 10, -0.9, 1.8), mat(0xc9d6dc, 0.2, 0.6), -0.043, 0.0125, 0, 0, 0, Math.PI);
    const c = celik(); uclu(g, 0.012, 0.0025, c, 1.15); uclu(g, -0.036, 0.007, c, 1); koy(g, new THREE.TorusGeometry(0.0022, 0.0006, 4, 8), c, 0.046, 0.012, 0);
  },
  silikon(g) { // silikon balıkçık: boğumlu gövde, titreyen topuk kuyruk, kurşun baş
    const m = mat(0xb6ec5a, 0.28), b = mat(0x6f7a80, 0.4, 0.8), c = celik();
    koy(g, boru([[0.026, 0.008, 0], [0, 0.008, 0], [-0.026, 0.008, 0]], (u) => 0.0074 * (1 - u * 0.72) * (0.92 + 0.1 * Math.sin(u * 70)), 60, 10, 1.1), m); koy(g, kure(0.0072, 10, 7), m, -0.0305, 0.0045, 0, 0, 0, 0.5, [0.35, 1, 0.8]);
    koy(g, kure(0.0085, 12, 9), b, 0.03, 0.008, 0, 0, 0, 0, [1.15, 1, 0.95]); for (const z of [-1, 1]) { koy(g, kure(0.0026, 8, 6), mat(0xf3e24a, 0.2), 0.033, 0.0095, z * 0.0066); koy(g, kure(0.0014, 6, 5), mat(0x08080a, 0.1), 0.0335, 0.0097, z * 0.0085); }
    koy(g, new THREE.TorusGeometry(0.0022, 0.0006, 4, 8), c, 0.0315, 0.0178, 0); koy(g, tel([[-0.002, 0.012, 0], [-0.006, 0.021, 0], [-0.001, 0.027, 0], [0.006, 0.0245, 0]], 0.0011), c);
  },
  jig(g) { // metal jig: köşeli kurşun balık, mavi-pembe holografik sırt, ipli asist iğne
    const geo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.076, 6, 10), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getY(i) / 0.038, k = 0.18 + 0.86 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u + 0.18) / 1.2, 2.2)), 0.7); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.72); } geo.computeVertexNormals();
    koy(g, geo, mat(0xd3dfe6, 0.12, 1), 0, 0.009, 0, 0, 0, -Math.PI / 2); koy(g, geo.clone(), mat(0x2f7fd0, 0.16, 0.7), 0, 0.0112, 0, 0, 0, -Math.PI / 2, [0.82, 0.93, 0.9]); koy(g, geo.clone(), mat(0xe25f9a, 0.2, 0.6), 0, 0.0068, 0, 0, 0, -Math.PI / 2, [0.8, 0.9, 0.86]);
    for (const z of [-1, 1]) { koy(g, kure(0.0026, 8, 6), mat(0xf7f3d0, 0.2), 0.024, 0.01, z * 0.0046); koy(g, kure(0.0014, 6, 5), mat(0x08080a, 0.1), 0.0243, 0.01, z * 0.0067); }
    const c = celik(); koy(g, new THREE.TorusGeometry(0.003, 0.0007, 5, 10), c, 0.0405, 0.009, 0); koy(g, new THREE.TorusGeometry(0.003, 0.0007, 5, 10), c, -0.0405, 0.009, 0);
    koy(g, tel([[0.042, 0.009, 0], [0.036, 0.018, 0.006], [0.024, 0.017, 0.012]], 0.0013), mat(0xd8332a, 0.8)); koy(g, tel([[0.026, 0.017, 0.011], [0.01, 0.018, 0.014], [0.004, 0.012, 0.015], [0.01, 0.007, 0.015]], 0.0012), c);
  },
  tuy(g) { // çapari: iğneye bağlanmış martı ve boyalı tavuk tüyleri
    const c = celik(), b = mat(0xb52a22, 0.7);
    for (const [i, r] of [0xf6f3ea, 0xe9c43c, 0xd9563c].entries()) {
      const z = (i - 1) * 0.02, m = mat(r, 0.85); koy(g, tel([[0.028, 0.006, z], [-0.008, 0.005, z], [-0.017, 0.009, z], [-0.012, 0.014, z], [-0.006, 0.012, z]], 0.0011), c); koy(g, new THREE.CylinderGeometry(0.0017, 0.0017, 0.007, 7), b, 0.021, 0.006, z, 0, 0, Math.PI / 2);
      for (let k = 0; k < 9; k++) { const a = (k - 4) * 0.09; koy(g, tel([[0.02, 0.0065, z], [0, 0.007 + (k % 3) * 0.0012, z + a * 0.02], [-0.026 + Math.abs(a) * 0.02, 0.006 + (k % 2) * 0.002, z + a * 0.034]], 0.0016), m); }
    }
  },
};

const kasa = {};
export function yemSekli(ad) { // hazır model; ağ ortaktır, her çağrıda kopya kümesi döner
  if (!kasa[ad]) { const g = new THREE.Group(); (SEKIL[ad] ?? SEKIL.hamur)(g); birlestir(g, { kaba: true }); kasa[ad] = g; }
  return kasa[ad].clone();
}
