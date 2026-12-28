// Denizdeki başka tekneler: kayık, taka, gırgır, yelkenli. Büyük tekneler (gulet, feribot, yük gemisi) denizde dolaşmaz.
// Yerleri yalnız saatten hesaplanır: aynı merada herkes aynı tekneyi aynı yerde görür, odaya haber gitmez.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { don, dunyaya } from './yon.js';
import { iskelePozu } from './iskele.js';
import { dalgaY, gecenDalga } from './deniz.js';
import { grafik } from './grafik.js';

const C = new THREE.Color(), M = new THREE.Matrix4(), E = new THREE.Euler(), V = new THREE.Vector3(), Q = new THREE.Quaternion(), BIR = new THREE.Vector3(1, 1, 1);
// parça toplayıcı: hepsi tek ağ, renk köşelerde
export function usta() {
  const l = [];
  const koy = (g, renk, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), BIR)); C.set(renk);
    const n = g.attributes.position.count, r = new Float32Array(n * 3); for (let i = 0; i < n; i++) C.toArray(r, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(r, 3)); l.push(g);
  };
  const u = {
    koy, kutu: (w, h, d, r, x, y, z, ry = 0, rx = 0) => koy(new THREE.BoxGeometry(w, h, d), r, x, y, z, rx, ry),
    boru: (a, b, y, r, renk = '#ddd') => { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), g = new THREE.CylinderGeometry(r * 0.8, r, d.length(), y); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); koy(g, renk, ...p.lerp(q, 0.5).toArray()); },
    ucgen: (n, renk) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...n, ...n.slice(0, 3), ...n.slice(6, 9), ...n.slice(3, 6)], 3)); g.computeVertexNormals(); koy(g, renk); },
    // denizci: kasketli, uzaktan insan
    kisi: (x, y, z, ry = 0, renk = '#35506b', otur = false) => {
      const ten = '#b98362', pan = '#2c3138', h = otur ? 0.44 : 0.84; // önce kendi ekseninde kurulur (yüzü -z), sonra döndürülür
      const p = (g, r, px, py, pz, rx = 0, rz = 0) => { if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(px, py, pz); g.rotateY(ry); koy(g, r, x, y, z); };
      for (const k of [-1, 1]) {
        if (otur) { p(new THREE.CylinderGeometry(0.075, 0.085, 0.42, 6), pan, k * 0.1, h, -0.2, Math.PI / 2); p(new THREE.CylinderGeometry(0.07, 0.055, 0.42, 6), pan, k * 0.1, 0.22, -0.42); } else p(new THREE.CylinderGeometry(0.095, 0.065, 0.8, 7), pan, k * 0.095, 0.45, 0, 0, k * 0.03);
        p(new THREE.BoxGeometry(0.095, 0.08, 0.25), '#1c1a18', k * 0.105, 0.04, otur ? -0.46 : -0.04);
        const one = otur ? 0.75 : 0.22; // üst kol gövdeye yakın, ön kol öne kırık
        p(new THREE.CapsuleGeometry(0.052, 0.2, 2, 6), renk, k * 0.235, h + 0.42, -0.02, one * 0.4, k * 0.14);
        p(new THREE.CapsuleGeometry(0.042, 0.2, 2, 6), ten, k * 0.262, h + 0.2, -0.05 - one * 0.12, one * 1.3); p(new THREE.SphereGeometry(0.05, 6, 5), ten, k * 0.262, h + 0.07, -0.08 - one * 0.28);
      }
      p(new THREE.CylinderGeometry(0.2, 0.165, 0.52, 10).scale(1, 1, 0.68), renk, 0, h + 0.3, 0); p(new THREE.SphereGeometry(0.2, 10, 5, 0, 6.3, 0, 1.57).scale(1.02, 0.38, 0.68), renk, 0, h + 0.555, 0);
      p(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 7), ten, 0, h + 0.65, 0); p(new THREE.SphereGeometry(0.108, 10, 8).scale(0.88, 1.12, 1), ten, 0, h + 0.79, -0.01); p(new THREE.BoxGeometry(0.028, 0.04, 0.04), ten, 0, h + 0.78, -0.118);
      p(new THREE.SphereGeometry(0.112, 10, 5, 0, 6.3, 0, 1.75).scale(0.94, 0.95, 1.03), '#2a2420', 0, h + 0.815, 0.014); p(new THREE.CylinderGeometry(0.11, 0.115, 0.075, 10), '#22303c', 0, h + 0.885, 0); p(new THREE.BoxGeometry(0.16, 0.015, 0.09), '#22303c', 0, h + 0.86, -0.13);
    },
    // gövde: baş -z. [boy, yarı en, borda, su çekimi, baş yükselmesi], renkler: karina, borda, şerit, küpeşte, güverte
    govde: (L, B, H, D, yuk, [karina, borda, serit, kupes, guv], kare = 0) => {
      const N = 18, en = (t) => B * Math.max(0.02, Math.sin(Math.min(1, t / 0.42) * Math.PI / 2) ** 0.85) * (1 - (kare ? 0.06 : 0.3) * Math.max(0, (t - 0.55) / 0.45) ** 2), ust = (t) => H + yuk * (1 - t) ** 2.6 + yuk * 0.22 * t ** 4, egik = (t) => -L / 2 + t * L;
      const nok = (t, u) => { const w = en(t), h = ust(t); return u < 1 ? [w * [0.03, 0.72][0] + (w * 0.86 - w * 0.03) * u, -D + D * 0.55 * u] : [0, 0]; };
      const serida = (a, b, renk) => { const p = [], ix = []; for (let i = 0; i <= N; i++) { const t = i / N; for (const f of [a, b]) { const [x, y] = f(t); const bas = y > 0 ? (1 - t) ** 8 * -L * 0.05 * (y / H) : (1 - t) ** 6 * L * 0.09 * (-y / D); p.push(x, y, egik(t) + bas); } if (i < N) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const a2 = g.clone().applyMatrix4(new THREE.Matrix4().makeScale(-1, 1, 1)); a2.setIndex(ix.map((_, i) => ix[i - i % 3 + [0, 2, 1][i % 3]])); a2.computeVertexNormals(); koy(g, renk); koy(a2, renk); };
      const Y = (k, w = 1) => (t) => [en(t) * w, ust(t) * k];
      serida((t) => [0, -D], (t) => [en(t) * 0.8, -D * 0.45], karina); serida((t) => [en(t) * 0.8, -D * 0.45], (t) => [en(t) * 0.93, 0.06], karina);
      serida((t) => [en(t) * 0.93, 0.06], Y(0.74, 0.985), borda); serida(Y(0.74, 0.985), Y(0.88), serit); serida(Y(0.88), (t) => [en(t), ust(t)], kupes);
      serida((t) => [en(t), ust(t)], (t) => [Math.max(0, en(t) - 0.1), ust(t)], kupes); serida((t) => [Math.max(0, en(t) - 0.1), ust(t)], (t) => [Math.max(0, en(t) - 0.12), ust(t) - H * 0.42], guv); serida((t) => [Math.max(0, en(t) - 0.12), ust(t) - H * 0.42], (t) => [0, ust(t) - H * 0.42], guv);
      const w = en(1), h = ust(1); koy(new THREE.BoxGeometry(w * 1.96, h, 0.08), borda, 0, h / 2, L / 2 - 0.03); koy(new THREE.BoxGeometry(w * 1.6, D * 0.8, 0.08), karina, 0, -D * 0.4, L / 2 - 0.04);
      return { en, ust, guv: (t) => ust(t) - H * 0.42 };
    },
    bitir: () => { const g = mergeGeometries(l); for (const x of l) x.dispose(); return g; },
  };
  return u;
}
const TAHTA = '#8a5a33', BEYAZ = '#f1eee4';
export const YAP = {
  kayik(r) { // 5,5 m ahşap kayık: arkada dıştan motor, içinde oltacı
    const u = usta(), g = u.govde(5.6, 0.95, 0.62, 0.35, 0.42, ['#7e2f25', BEYAZ, r, TAHTA, '#a8794a']);
    for (const z of [-0.9, 0.4, 1.6]) u.kutu(1.6, 0.05, 0.3, '#b98a55', 0, 0.5, z); u.kutu(0.24, 0.5, 0.34, '#2b2f33', 0, 0.85, 2.95); u.kutu(0.1, 0.8, 0.14, '#444', 0, 0.2, 2.98);
    u.kisi(0.05, 0.12, 0.45, 1.2, '#7a3b2e', true); u.boru([0.35, 1.0, 0.3], [2.4, 2.3, -0.3], 5, 0.022, '#223'); u.kutu(0.45, 0.3, 0.3, '#e8e3d2', -0.3, 0.45, -0.9); u.kisi(-0.1, 0.12, 1.65, 2.9, '#2f5d50', true); return [u.bitir(), 5.6, [[0, 1.6, 2.6]]];
  },
  taka(r) { // 9 m balıkçı takası: yüksek baş, arkada kamara, direkte ağ
    const u = usta(); u.govde(9.4, 1.6, 0.95, 0.7, 0.95, ['#7e2f25', r, '#f2c230', TAHTA, '#a8794a']);
    u.kutu(1.7, 1.55, 2.1, BEYAZ, 0, 1.3, 1.7); u.kutu(1.95, 0.09, 2.5, r, 0, 2.12, 1.65); u.kutu(1.72, 0.5, 1.5, '#24404f', 0, 1.6, 1.6); u.kutu(1.3, 0.5, 2.12, '#24404f', 0, 1.62, 1.7);
    u.boru([0, 0.7, -1.5], [0, 4.6, -1.35], 7, 0.08, TAHTA); u.boru([0, 1.6, -1.4], [0, 3.7, 1.8], 6, 0.05, TAHTA); for (const k of [-1, 1]) u.boru([k * 1.35, 1, -1], [0, 4.4, -1.35], 4, 0.014, '#333');
    u.koy(new THREE.SphereGeometry(0.62, 9, 6, 0, 6.3, 0, 1.6), '#b5482e', 0.25, 0.55, -2.6); u.koy(new THREE.SphereGeometry(0.5, 9, 6, 0, 6.3, 0, 1.6), '#2f7f6a', -0.45, 0.55, -2.1); for (const [x, z] of [[-0.8, -0.6], [0.7, -0.7], [0.6, 0]]) u.kutu(0.5, 0.3, 0.36, '#e9e6da', x, 0.72, z);
    for (const k of [-1, 1]) for (const z of [-1.5, 0.3, 2.2]) u.koy(new THREE.TorusGeometry(0.24, 0.09, 6, 12), '#1d1f22', k * 1.66, 0.62, z, 0, Math.PI / 2);
    u.kisi(-0.5, 0.55, -0.2, 0.4, '#c88a2a'); u.kisi(0.55, 0.55, -1.7, -1.4, '#3a5a7c'); return [u.bitir(), 9.4, [[0, 4.7, -1.35], [0, 2.4, 1.7]]];
  },
  girgir(r) { // 19 m gırgır: önde köprüüstü, arkada ağ yığını, vinç ve yedek bot
    const u = usta(); u.govde(19, 2.9, 1.7, 1.2, 1.5, ['#6f2a22', r, BEYAZ, BEYAZ, '#7d8a86']);
    u.kutu(3.6, 2.2, 4.6, BEYAZ, 0, 2.1, -3.1); u.kutu(3, 1.9, 2.8, BEYAZ, 0, 4.1, -3.4); u.kutu(3.04, 0.8, 2.6, '#1d3a48', 0, 4.4, -3.5); u.kutu(3.5, 0.12, 3.4, r, 0, 5.1, -3.3); u.boru([0, 5, -2.4], [0, 9, -2.2], 7, 0.1, '#e8e8e8'); u.kutu(1.5, 0.12, 0.3, '#ddd', 0, 7.4, -2.3); u.kutu(0.9, 0.35, 0.35, '#e4e6e8', 0, 6.2, -2.7);
    u.boru([0, 1.4, 1], [0, 5.4, 3.6], 7, 0.16, '#e2a32a'); u.koy(new THREE.CylinderGeometry(0.42, 0.42, 0.5, 12), '#333', 0, 5.4, 3.8, 0, 0, Math.PI / 2);
    u.koy(new THREE.SphereGeometry(1.9, 12, 6, 0, 6.3, 0, 1.6), '#25455c', 0, 0.95, 5.2); u.koy(new THREE.SphereGeometry(1.4, 12, 6, 0, 6.3, 0, 1.6), '#7a3a2c', 0.7, 0.95, 6.6); for (let i = 0; i < 12; i++) u.koy(new THREE.SphereGeometry(0.17, 6, 5), '#e8c43a', -1.8 + (i % 6) * 0.35, 1.6 + (i % 3) * 0.2, 3.9 + i * 0.27);
    for (const [x, z, k] of [[-1.6, 2, '#d9772b'], [1.7, 2.7, '#3a5a7c'], [-0.5, 0.2, '#d9772b'], [1.9, 7, '#d9772b']]) u.kisi(x, 1, z, x, k); return [u.bitir(), 19, [[0, 9.1, -2.2], [1.6, 5.3, -2], [-1.6, 5.3, -2]]];
  },
  yelken(r) { // 11 m yelkenli
    const u = usta(); u.govde(11, 1.7, 1, 0.6, 0.35, ['#27425c', BEYAZ, r, BEYAZ, '#c9a36c']); u.kutu(1.8, 0.45, 3.6, BEYAZ, 0, 1.05, -0.8); u.kutu(1.82, 0.18, 2.6, '#1d3a48', 0, 1.1, -0.8);
    u.boru([0, 0.8, -1.1], [0, 14, -1], 7, 0.09, '#cfd4d8'); u.boru([0, 1.9, -1], [0, 1.8, 3.7], 6, 0.07, '#cfd4d8'); u.ucgen([0, 2.1, -0.9, 0.35, 13.4, -0.9, 0.75, 2.1, 3.6], '#fbfaf5'); u.ucgen([0, 1.4, -5.2, 0.5, 12, -1.2, 1.1, 1.8, -0.7], '#f3efe2');
    u.kisi(0.5, 0.7, 3.4, 1.2, '#e8e4da', true); u.kisi(-0.6, 0.7, 2.6, -0.6, '#c4453a', true); return [u.bitir(), 11, [[0, 14.1, -1]]];
  },
  gulet(r) { // 24 m Bodrum guleti
    const u = usta(); u.govde(24, 3.2, 1.7, 1.3, 1.7, ['#5a1f18', '#7b4a27', BEYAZ, '#a8703c', '#c08c55']); u.kutu(3.6, 1, 8.5, '#a8703c', 0, 1.8, -0.4); u.kutu(3.64, 0.4, 7.8, '#203540', 0, 1.9, -0.4); u.kutu(4.6, 0.1, 5.4, '#f4efe2', 0, 3.7, 7); for (const x of [-2, 2]) for (const z of [4.6, 9.3]) u.boru([x, 1.2, z], [x, 3.7, z], 5, 0.05, '#ddd');
    u.boru([0, 1, -5], [0, 16, -4.6], 8, 0.16, '#9a6a3a'); u.boru([0, 1, 3], [0, 14, 3.4], 8, 0.15, '#9a6a3a'); u.boru([0, 2.6, -4.8], [0, 2.8, 2], 6, 0.1, '#9a6a3a'); u.boru([0, 2.4, -11.4], [0, 3.4, -15], 7, 0.12, '#9a6a3a'); u.boru([0, 2.8, -4.4], [0, 3, 1.6], 7, 0.22, '#f1ead8'); u.ucgen([0, 3.2, -14.4, 0.4, 14.5, -4.9, 1.2, 3, -5.6], '#f6f1e3');
    for (const [x, z, k] of [[-1, 6, '#e6e1d4'], [1.1, 7.2, '#d4574a'], [0.3, 8.6, '#4a86b5'], [-1.4, -7, '#e6e1d4']]) u.kisi(x, 1.1, z, x * 2, k, z > 0); return [u.bitir(), 24, [[0, 16.1, -4.6], [0, 14.1, 3.4]]];
  },
  feribot() { // 62 m araba vapuru
    const u = usta(); u.govde(62, 7.5, 4.2, 2, 2.6, ['#7a2620', '#1f4f86', BEYAZ, BEYAZ, '#8d9698'], 1); u.kutu(12.5, 3, 44, BEYAZ, 0, 5.4, 3); u.kutu(11, 2.7, 34, BEYAZ, 0, 8.2, 2); u.kutu(12.56, 1, 40, '#1d3a48', 0, 5.8, 3); u.kutu(11.06, 1, 31, '#1d3a48', 0, 8.5, 2); u.kutu(8, 2.6, 6, BEYAZ, 0, 10.8, -10); u.kutu(8.1, 1, 6.1, '#1d3a48', 0, 11.2, -10);
    u.kutu(3.2, 5, 4.4, '#d6a21f', 0, 12, 10); u.kutu(3.3, 1.1, 4.5, '#b3261e', 0, 13.2, 10); u.boru([0, 11, -7], [0, 18, -7], 6, 0.2); for (const x of [-5.8, 5.8]) for (const z of [-4, 4, 12]) u.kutu(1.1, 1.1, 5, '#e2762b', x, 10.4, z); return [u.bitir(), 62, [[0, 18.2, -7], [5, 9, -14], [-5, 9, -14], [5, 6, 20], [-5, 6, 20]]];
  },
  gemi(r) { // 105 m kuru yük
    const u = usta(); u.govde(105, 8.5, 7, 3, 3, ['#7a2620', r, r, '#e6e2d6', '#6d3b30'], 1); for (const [z, k] of [[-30, '#7a8d8a'], [-14, '#8a6b3f'], [2, '#7a8d8a'], [18, '#8a6b3f']]) u.kutu(12, 1.7, 13, k, 0, 7.4, z); for (const z of [-22, 10]) { u.boru([0, 6, z], [0, 19, z], 8, 0.55, '#d6b13a'); u.boru([0, 13, z], [5, 20, z - 10], 6, 0.35, '#d6b13a'); }
    u.kutu(14, 11, 9, '#efece0', 0, 11.5, 40); u.kutu(16, 2.4, 6, '#efece0', 0, 17.8, 39); u.kutu(16.1, 1.1, 6.1, '#1d3a48', 0, 18.1, 39); u.kutu(4, 5, 4, r, 0, 18, 46); u.boru([0, 9, -47], [0, 18, -47], 6, 0.3); return [u.bitir(), 105, [[0, 18.4, -47], [0, 22, 40], [6, 10, 36], [-6, 10, 36]]];
  },
};
// [tür, renk, ad, hız m/sn]
const KADRO = [
  ['taka', '#1f6fa8', 'Hayırlı İşler', 3.4], ['kayik', '#2a7f62', 'Yakamoz', 2.6], ['kayik', '#1f5fa8', 'Ceylan', 2.4], ['yelken', '#1f4f86', 'Meltem', 2.8], ['taka', '#b3322a', 'Rastgele', 3.2], ['girgir', '#1b5e7c', 'Barbaros Reis', 4.2], ['kayik', '#c0392b', 'Deniz Kızı', 2.5],
];
const BUYUK = []; // ufuktan geçecek gemi: [tür, renk, ad, hız, uzaklık, süre]
const zar = (n) => { const x = Math.sin(n * 91.7 + 3.1) * 43758.5453; return x - Math.floor(x); };

export function filoKur({ sahne, isikNoktalari }) {
  const grup = new THREE.Group(); sahne.add(grup);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  let liste = [], pozlar = { x: 0, z: 0, h: 0 }, geceMi = false;
  const temizle = () => { for (const t of liste) { grup.remove(t.g); t.ag.geometry.dispose(); t.isik.geometry.dispose(); t.isik.material.dispose(); t.kopuk.geometry.dispose(); } liste = []; };
  // düz yol adaya ya da kafese giriyorsa kenarından dolaşır
  function yol(a, b, engel, d = 0) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1 || d > 5) return [b];
    let en = null; for (const [x, z, r] of engel) { const u = Math.max(0, Math.min(1, ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / (L * L))), px = a[0] + (b[0] - a[0]) * u, pz = a[1] + (b[1] - a[1]) * u, m = Math.hypot(px - x, pz - z), g = r + 12 - m; if (u > 0.02 && u < 0.98 && g > 0 && (!en || g > en.g)) en = { g, x, z, r, px, pz, m }; }
    if (!en) return [b]; const nx = en.m > 0.5 ? (en.px - en.x) / en.m : -(b[1] - a[1]) / L, nz = en.m > 0.5 ? (en.pz - en.z) / en.m : (b[0] - a[0]) / L, o = [en.x + nx * (en.r + 20), en.z + nz * (en.r + 20)];
    return [...yol(a, o, engel, d + 1), ...yol(o, b, engel, d + 1)];
  }
  const bosMu = (x, z, engel, pay = 10) => engel.every(([a, b, r]) => Math.hypot(a - x, b - z) > r + pay);
  function rota(no, hiz, tip, id, mera, engel) {
    const p = iskelePozu(id), t = no * 7 + id.length * 13, durak = [];
    for (let k = 0; k < 12 && durak.length < 1; k++) { const y = dunyaya(p, (k % 2 ? 1 : -1) * (24 + no * 9 + k * 6), -16 - (no % 3) * 13 - k * 4); if (bosMu(...y, engel)) durak.push([...y, 60 + zar(t) * 70]); } // liman önünde demirde bekler
    const nk = mera.noktalar, gez = tip === 'yelken' || tip === 'gulet' ? 4 : 2;
    for (let i = 0; i < gez; i++) { const n = nk[(no * 3 + i * 2 + 1) % nk.length]; for (let k = 0; k < 14; k++) { const a = zar(t + i * 5 + k) * 6.283, m = n.ciftlik ? 60 + k * 9 : n.r * 0.5 + k * 9, x = n.x + Math.cos(a) * m, z = n.z + Math.sin(a) * m; if (Math.hypot(x, z) > 30 && bosMu(x, z, engel, 14)) { durak.push([x, z, gez === 4 ? 12 : 150 + zar(t + i) * 160]); break; } } }
    if (durak.length < 2) return null;
    const par = []; let T = 0; durak.forEach((d, i) => { const s = durak[(i + 1) % durak.length], n = [[d[0], d[1]], ...yol([d[0], d[1]], [s[0], s[1]], engel)]; let L = 0; const u = [0]; for (let k = 1; k < n.length; k++) u.push(L += Math.hypot(n[k][0] - n[k - 1][0], n[k][1] - n[k - 1][1])); par.push({ t0: T, dur: d[2], n, u, L, h: 0 }); T += d[2] + L / hiz + 6; });
    return { par, T, hiz };
  }
  const uzerinde = (y, s) => { s = Math.max(0, Math.min(y.L, s)); let k = 1; while (k < y.u.length - 1 && y.u[k] < s) k++; const w = (s - y.u[k - 1]) / Math.max(0.01, y.u[k] - y.u[k - 1]); return [y.n[k - 1][0] + (y.n[k][0] - y.n[k - 1][0]) * w, y.n[k - 1][1] + (y.n[k][1] - y.n[k - 1][1]) * w]; };
  function yer(r, an) {
    const t = ((an % r.T) + r.T) % r.T; let i = r.par.length - 1; while (i && r.par[i].t0 > t) i--; const y = r.par[i], g = t - y.t0 - y.dur;
    const at = (gg) => { const top = y.L / r.hiz + 6, u = Math.max(0, Math.min(1, gg / top)), s = u < 0.1 ? u * u * 5 : u > 0.9 ? 1 - 0.0 - (1 - u) ** 2 * 5 : 0.05 + (u - 0.1) * 1.125; return s * y.L; };
    const s = at(g), [x1, z1] = uzerinde(y, s - 7), [x2, z2] = uzerinde(y, s + 7), [x0, z0] = uzerinde(y, s), v = g > 0 ? (at(g + 0.5) - at(g - 0.5)) : 0;
    return { x: (x0 * 2 + x1 + x2) / 4, z: (z0 * 2 + z1 + z2) / 4, h: Math.hypot(x2 - x1, z2 - z1) > 1 ? Math.atan2(-(x2 - x1), -(z2 - z1)) : 0, v };
  }
  function ekle(tip, renk, ad, veri) {
    const [geo, boy, lamba] = YAP[tip](renk), g = new THREE.Group(), ag = new THREE.Mesh(geo, mat); g.add(ag);
    const isik = isikNoktalari([...lamba.map((l) => [...l, 0xfff0c8]), [-boy * 0.12, 1.6, -boy * 0.3, 0xff4030], [boy * 0.12, 1.6, -boy * 0.3, 0x40ff70]], boy > 40 ? 11 : 3.4); isik.visible = geceMi; g.add(isik);
    const kg = new THREE.PlaneGeometry(1, 1, 1, 6).rotateX(-Math.PI / 2), p = kg.attributes.position, r = []; for (let i = 0; i < p.count; i++) { const u = p.getZ(i) + 0.5; p.setX(i, p.getX(i) * (0.5 + u * 1.6)); r.push(1, 1, 1, (1 - u) ** 1.5); } kg.setAttribute('color', new THREE.Float32BufferAttribute(r, 4));
    const kopuk = new THREE.Mesh(kg, new THREE.MeshBasicMaterial({ color: 0xe6f3f5, vertexColors: true, transparent: true, opacity: 0.4, depthWrite: false })); kopuk.scale.set(boy * 0.26, 1, boy * 1.5); kopuk.position.set(0, 0.12, boy * 1.15); g.add(kopuk);
    grup.add(g); const t = { g, ag, isik, kopuk, boy, tip, ad, x: 0, z: 0, h: 0, v: 0, faz: zar(boy + liste.length) * 7, ...veri }; liste.push(t); return t;
  }
  function kur(id, mera, engel) {
    temizle(); adalar = engel; const say = Math.round(Math.max(3, Math.min(KADRO.length, KADRO.length * grafik.d.ada + 1.5))), kay = [...id].reduce((t, k) => t + k.charCodeAt(0), 0);
    for (let i = 0; i < say; i++) { const [tip, renk, ad, hiz] = KADRO[i], r = rota(i + kay % 5, hiz, tip, id, mera, engel); if (r) ekle(tip, renk, ad, { r }); }
    // ufuktan geçen gemiler: adalara değmeyen bir doğru seçilir
    for (const [tip, renk, ad, v, uz, T] of BUYUK) for (let k = 0; k < 24; k++) {
      const a = (k * 0.262 + kay) % 6.283, m = [Math.sin(a) * uz, -Math.cos(a) * uz], d = [Math.cos(a), Math.sin(a)], Y = v * T / 2, L = [m[0] - d[0] * Y, m[1] - d[1] * Y], S = [m[0] + d[0] * Y, m[1] + d[1] * Y], bul = engel.every(([x, z, r]) => { const u = Math.max(0, Math.min(1, ((x - L[0]) * d[0] + (z - L[1]) * d[1]) / (2 * Y))); return Math.hypot(L[0] + d[0] * 2 * Y * u - x, L[1] + d[1] * 2 * Y * u - z) > r + 25; });
      const p = iskelePozu(id), u = (p.x - L[0]) * d[0] + (p.z - L[1]) * d[1]; if (!bul || Math.abs((p.x - m[0]) * Math.sin(a) - (p.z - m[1]) * Math.cos(a)) < 170 && u > -60 && u < 2 * Y + 60) continue;
      ekle(tip, renk, ad, { duz: { L, d, Y: 2 * Y, v, T: T * 1.35, h: Math.atan2(-d[0], -d[1]) } }); break;
    }
    yerlestir(Date.now() / 1000, 0, null);
  }
  // Bizim tekneye yol verir. Kaçış payı (b.kac) göründüğü yerden sürer; rotasının üstünden geçsek de karşı yana sıçramaz.
  function yolVer(b, y, tekne, dt) {
    const k = b.kac ||= { x: 0, z: 0, px: y.x, pz: y.z, ilk: true }, en = 20 + b.boy * 0.6, adim = (m, h) => (m > 1e-6 ? Math.min(1, h * dt / m) : 0);
    { const n = adim(Math.hypot(k.x, k.z), 2.2); k.x -= k.x * n; k.z -= k.z * n; } // yol açılınca rotasına döner
    let X = y.x + k.x, Z = y.z + k.z, dx = X - tekne.x, dz = Z - tekne.z, m = Math.hypot(dx, dz);
    if (m < en + 45 && biz.v > 1) { // üstüne geliyorsak yolumuzun dışına çekilir
      const ux = biz.x / biz.v, uz = biz.z / biz.v, boyuna = dx * ux + dz * uz, yan = dx * -uz + dz * ux;
      if (boyuna > 0 && Math.abs(yan) < en) { const s = (yan < 0 ? -1 : 1) * 3.4 * dt * Math.min(1, (en + 45 - m) / 25); X -= uz * s; Z += ux * s; dx = X - tekne.x; dz = Z - tekne.z; m = Math.hypot(dx, dz); }
    }
    if (m < en) { const it = en / Math.max(0.5, m); X = tekne.x + dx * it; Z = tekne.z + dz * it; }
    for (const [x, z, r] of adalar) { const ax = X - x, az = Z - z, u = Math.hypot(ax, az), sinir = Math.min(r + 6, Math.hypot(y.x - x, y.z - z)); if (u < sinir) { X = x + ax / Math.max(0.5, u) * sinir; Z = z + az / Math.max(0.5, u) * sinir; } } // karaya itilmez
    k.x = X - y.x; k.z = Z - y.z; y.x = X; y.z = Z;
    if (dt && !k.ilk && Math.hypot(k.x, k.z) > 1) { const hx = X - k.px, hz = Z - k.pz, v = Math.hypot(hx, hz) / dt; y.v = v; if (v > 0.8) y.h = Math.atan2(-hx, -hz); } // burnu gittiği yöne döner
    k.px = X; k.pz = Z; k.ilk = false;
  }
  let sonT = 0, adalar = []; const biz = { x: 0, z: 0, v: 0, px: null, pz: 0 };
  function yerlestir(an, t, tekne) {
    const dt = Math.max(0, Math.min(0.1, t - sonT)); sonT = t;
    if (tekne && dt) { if (biz.px !== null) { biz.x += ((tekne.x - biz.px) / dt - biz.x) * 0.2; biz.z += ((tekne.z - biz.pz) / dt - biz.z) * 0.2; biz.v = Math.hypot(biz.x, biz.z); if (biz.v > 25) biz.x = biz.z = biz.v = 0; } biz.px = tekne.x; biz.pz = tekne.z; }
    for (const b of liste) {
      if (b.duz) { const s = (an % b.duz.T) * b.duz.v; b.g.visible = s < b.duz.Y; b.x = b.duz.L[0] + b.duz.d[0] * s; b.z = b.duz.L[1] + b.duz.d[1] * s; b.h = b.duz.h; b.v = b.duz.v; }
      else {
        const y = yer(b.r, an); if (tekne) yolVer(b, y, tekne, dt); b.v = y.v; if (Math.abs(y.v) > 0.3 || !b.kuruldu) { const f = Math.atan2(Math.sin(y.h - b.h), Math.cos(y.h - b.h)); b.h += b.kuruldu ? f * 0.03 : f; b.kuruldu = true; }
        b.x = y.x; b.z = y.z;
      }
      if (tekne && dt && b.v > 1.2 && b.v < 9 && b.g.visible) { // ardındaki dalga bize ulaştı mı: iz, arkaya doğru 19,5 derece açılır
        const fx = -Math.sin(b.h), fz = -Math.cos(b.h), rx = tekne.x - b.x, rz = tekne.z - b.z, il = rx * fx + rz * fz, lx = rx - fx * il, lz = rz - fz * il, l = Math.hypot(lx, lz), icinde = -il > l * 2.83;
        if (b.icinde === false && icinde && l < 110 && l > 4 && t - (b.dalAn ?? -99) > 25) { b.dalAn = t; gecenDalga(tekne.x, tekne.z, fx * 0.816 + lx / l * 0.578, fz * 0.816 + lz / l * 0.578, b.v, Math.min(0.16, 0.05 * (b.boy / 9.4) ** 1.1 * (b.v / 3.4) ** 2 * (15 / Math.max(15, l)) ** 0.4)); }
        b.icinde = icinde;
      }
      const k = Math.min(1, 7 / b.boy); b.g.position.set(b.x, Math.sin(t * 0.9 + b.faz) * 0.12 * k + (b.boy < 12 ? 0.02 : 0), b.z); b.g.rotation.set(Math.sin(t * 0.8 + b.faz * 2) * 0.035 * k, b.h, Math.sin(t * 1.1 + b.faz) * 0.05 * k + (b.tip === 'yelken' ? 0.09 : 0), 'YXZ');
      b.kopuk.visible = b.v > 0.8; b.kopuk.material.opacity = Math.min(0.42, b.v * 0.11);
    }
  }
  return {
    kur, get liste() { return liste; },
    kaydir(t) { const [x, z] = don(-t.x, -t.z, -t.h); grup.position.set(x, 0, z); grup.rotation.y = -t.h; pozlar = t; },
    gece(v) { geceMi = v; for (const b of liste) b.isik.visible = v; },
    guncelle(t) { yerlestir(Date.now() / 1000, t, pozlar); },
    // en yakın tekne: [tekne, metre]
    yakin() { let e = null, m = 1e9; for (const b of liste) { if (!b.g.visible) continue; const d = Math.hypot(b.x - pozlar.x, b.z - pozlar.z) - b.boy / 2; if (d < m) { m = d; e = b; } } return [e, m]; },
  };
}
