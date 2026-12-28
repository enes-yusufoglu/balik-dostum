// Öbür teknelerin yapısı: kaplama tahtalı gövde, çerçeveli cam, ağ, korkuluk, halat. Tayfa gerçek insan modelinden dondurulur.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { usta } from './filo.js';
import { insanYap, TIPLER } from './insan.js';
import { dondur } from './heykel.js';
import { dolgula } from './kisi.js';

const AHSAP = 1, SAC = 2, AG = 3, GUVERTE = 4, CAM = 5, BEYAZ = '#eeeae0', TAHTA = '#8a5a33', KOYU = '#23282c';
// yüzey dokusu köşedeki türe göre hesaplanır: resim yüklenmez, uzakta kendiliğinden düzleşir
export function dokula(m) {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('void main() {', 'attribute float dk; varying float vDk; varying vec3 vTy, vTn;\nvoid main() { vDk = dk; vTy = position; vTn = normal;');
    s.fragmentShader = s.fragmentShader.replace('void main() {', `varying float vDk; varying vec3 vTy, vTn;
float tkR(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }
float tkG(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(tkR(i), tkR(i + vec2(1., 0.)), f.x), mix(tkR(i + vec2(0., 1.)), tkR(i + vec2(1.)), f.x), f.y); }
float tkC(float v, float en) { float w = fwidth(v), d = abs(fract(v) - .5); return smoothstep(.5 - en - w, .5 - en * .4, d) * (1. - smoothstep(.25, .8, w)); }
void main() {`).replace('#include <color_fragment>', `#include <color_fragment>
 if (vDk > .5) {
  vec3 p = vTy; float yan = abs(vTn.x) > abs(vTn.z) ? p.z : p.x, L = tkG(p.zy * vec2(1.3, 2.1) + p.x) * .6 + tkG(p.zy * vec2(7., 9.)) * .4; vec3 c = diffuseColor.rgb;
  if (vDk < 1.5) { float s = floor(p.y / .135); c *= .9 + .16 * tkR(vec2(s, 3.)) * L + .06; c *= 1. - .34 * tkC(p.y / .135, .05) - .22 * tkC((yan + s * .83) / 2.6, .006); c *= .93 + .12 * tkG(vec2(yan * 3., p.y * 60.)); }
  else if (vDk < 2.5) { c *= .92 + .13 * L; c *= 1. - .16 * tkC(yan / 1.7, .012) - .12 * tkC(p.y / 1.15, .012); float pas = smoothstep(.62, .95, tkG(vec2(yan * 5.5, p.y * .55))) * smoothstep(.45, .8, tkG(vec2(yan * .7, 4.))); c = mix(c, vec3(.27, .115, .05), pas * .5); }
  else if (vDk < 3.5) { vec2 a = vec2(p.x + p.z + p.y * .5, p.x - p.z + p.y * .8) / .075; float o = max(tkC(a.x, .13), tkC(a.y, .13)); c *= .5 + .75 * tkG(p.xz * 5. + p.y * 6.) ; c = mix(c * .72, c * 1.35, mix(o, .4, smoothstep(.2, .7, fwidth(a.x)))); }
  else if (vDk < 4.5) { c *= .84 + .2 * tkR(vec2(floor(p.x / .115), 1.)) + .07 * L; c *= 1. - .38 * tkC(p.x / .115, .05); }
  else { c = mix(c, vec3(.42, .55, .62), .16 + .3 * smoothstep(.25, .75, tkG(vec2(yan * 1.1 + p.y * 1.4, 2.)))); }
  if (vDk < 2.5) { float su = p.y + .03 * tkG(vec2(yan * 4., 1.)); c = mix(c, vec3(.05, .075, .045), .6 * (1. - smoothstep(.02, .17, su)) * step(-.02, su)); }
  diffuseColor.rgb = c;
 }`);
  };
  m.customProgramCacheKey = () => 'tekne-doku'; return m;
}

function yumru(w, h, d, r, s = 2) { // kenarı yuvarlak kutu
  const g = new THREE.BoxGeometry(w, h, d, s + 2, s + 2, s + 2).toNonIndexed(), p = g.attributes.position, n = g.attributes.normal, a = new THREE.Vector3(), b = new THREE.Vector3(), ic = [w / 2 - r, h / 2 - r, d / 2 - r], bol = s + 2, boy = [w, h, d];
  for (let i = 0; i < p.count; i++) {
    a.fromBufferAttribute(p, i); const v = a.toArray().map((x, k) => { const t = Math.round((x / boy[k] + .5) * bol); return t === 0 ? -boy[k] / 2 : t === bol ? boy[k] / 2 : t === 1 ? -ic[k] : t === bol - 1 ? ic[k] : x; });
    b.set(...v.map((x, k) => Math.max(-ic[k], Math.min(ic[k], x)))); a.fromArray(v).sub(b); if (a.lengthSq() > 1e-9) { a.normalize(); n.setXYZ(i, a.x, a.y, a.z); a.multiplyScalar(r).add(b); } else a.copy(b); p.setXYZ(i, a.x, a.y, a.z);
  }
  return g;
}
const kume = (r, bas, tohum, ez = .7) => { const g = new THREE.SphereGeometry(r, 18, 9, 0, 6.3, 0, 1.6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .13 * Math.sin(x * 7 / r + tohum) * Math.cos(z * 6 / r + tohum * 2) + .09 * Math.sin(y * 9 / r + x * 5 / r); p.setXYZ(i, x * k, y * ez * k, z * k * bas); } g.computeVertexNormals(); return g; };

function atolye() {
  const u = usta(true), T = (k, f) => { const e = u.dk; u.dk = k; f(); u.dk = e; };
  const kose = (w, h, d, r, x, y, z, y2 = .06, dk = 0) => T(dk, () => u.koy(yumru(w, h, d, y2), r, x, y, z));
  const cam = (x, y, z, w, h, yon, cer = '#d9d4c6') => { const o = yon === 'x'; u.kutu(o ? .05 : w + .08, h + .08, o ? w + .08 : .05, cer, x, y, z); T(CAM, () => u.kutu(o ? .07 : w, h, o ? w : .07, '#16242c', x, y, z)); };
  const yol = (n, r, renk, y = 5) => { for (let i = 1; i < n.length; i++) u.boru(n[i - 1], n[i], y, r, renk); };
  const korkuluk = (n, h, renk = '#cfd3d5', ara = 2) => { for (const p of n) u.boru(p, [p[0], p[1] + h, p[2]], 5, .018, renk); for (let k = 1; k <= ara; k++) yol(n.map((p) => [p[0], p[1] + h * k / ara, p[2]]), k === ara ? .02 : .01, renk); };
  const halat = (x, y, z, r = .16, renk = '#c9b58a') => { for (let i = 0; i < 3; i++) u.koy(new THREE.TorusGeometry(r - i * .03, .022, 5, 14), renk, x, y + .02 + i * .035, z, Math.PI / 2); };
  const kasa = (x, y, z, ry, renk, dolu) => { const c = Math.cos(ry), s = Math.sin(ry), P = (w, h, d, a, b, e, r) => u.kutu(w, h, d, r, x + a * c + e * s, y + b, z - a * s + e * c, ry); P(.5, .02, .32, 0, .02, 0, renk); for (const k of [-1, 1]) { P(.02, .17, .32, k * .25, .1, 0, renk); P(.5, .17, .02, 0, .1, k * .16, renk); } if (dolu) for (let i = 0; i < 7; i++) u.koy(new THREE.SphereGeometry(.06, 6, 4).scale(.45, .4, 1.9), i % 3 ? '#9fb0b8' : '#6f858f', x + (-.18 + i * .06) * c, y + .15 + (i % 2) * .02, z - (-.18 + i * .06) * s, 0, ry + (i % 2 ? .2 : -.15)); };
  const lastik = (x, y, z) => { u.koy(new THREE.TorusGeometry(.2, .075, 7, 16), '#17181a', x, y, z, 0, Math.PI / 2); u.boru([x, y + .18, z], [x * .97, y + .55, z], 4, .012, '#b9a67c'); };
  const simit = (x, y, z, ry = 0) => { for (let i = 0; i < 8; i++) u.koy(new THREE.TorusGeometry(.24, .055, 7, 5, Math.PI / 4), i % 2 ? '#f3f0e8' : '#d8512a', x, y, z, 0, ry, i * Math.PI / 4); };
  // gövde: karina suyun altında yuvarlanır, baş yukarı açılır. -> yükseklik ve en okuyucuları
  function govde(L, B, H, D, yuk, r, { dk = AHSAP, kare = 0, ic = H * .42, N = 26 } = {}) {
    const st = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    const en = (t) => B * Math.max(.012, Math.sin(Math.min(1, t / .46) * Math.PI / 2) ** .8) * (1 - (kare ? .06 : .26) * Math.max(0, (t - .55) / .45) ** 2), ust = (t) => H + yuk * (1 - t) ** 2.6 + yuk * .22 * t ** 4;
    const X = (t, y) => { const s = Math.max(0, Math.min(1, (y + D) / (ust(t) + D))), k = st(t / .38); return en(t) * (1 - (1 - s) ** (1.15 + 1.75 * k)) ** (1.15 - .5 * k); };
    const Z = (t, y) => -L / 2 + t * L + (y > 0 ? -((1 - t) ** 8) * L * .055 * (y / H) : (1 - t) ** 6 * L * .09 * (-y / D));
    const ag = (m, f, renk, tur) => { for (const yan of [1, -1]) { const p = [], ix = []; for (let i = 0; i <= N; i++) for (let j = 0; j <= m; j++) { const [x, y, z] = f(i / N, j / m); p.push(x * yan, y, z); if (i < N && j < m) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(...(yan > 0 ? [a, a + 1, b, a + 1, b + 1, b] : [a, b, a + 1, a + 1, b, b + 1])); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); T(tur, () => u.koy(g, renk)); } };
    const serit = (a, b, m, renk, tur = dk) => ag(m, (t, j) => { const y0 = a(t), y = y0 + (b(t) - y0) * j; return [X(t, y), y, Z(t, y)]; }, renk, tur);
    serit(() => -D, () => .05, 6, r[0]); serit(() => .05, (t) => ust(t) * .76, 6, r[1]); serit((t) => ust(t) * .76, (t) => ust(t) * .87, 1, r[2]); serit((t) => ust(t) * .87, ust, 2, r[3]);
    const kal = Math.min(.12, B * .1), icx = (t) => Math.max(0, en(t) - kal), gy = (t) => ust(t) - ic;
    ag(1, (t, j) => [en(t) - Math.min(en(t), kal) * j, ust(t) + .001, Z(t, ust(t))], r[3], dk); const icb = (t) => Math.max(0, Math.min(icx(t), X(t, gy(t)) - .03)); ag(1, (t, j) => [j ? icb(t) : icx(t), ust(t) - ic * j, Z(t, ust(t) - ic * j)], r[5] ?? BEYAZ, dk); ag(2, (t, j) => [icb(t) * (1 - j), gy(t), Z(t, gy(t))], r[4], GUVERTE);
    { const p = [], ys = 8, h = ust(1), z = L / 2, q = []; for (let i = 0; i <= ys; i++) q.push(-D + (h + D) * i / ys); for (let i = 0; i < ys; i++) { const a = X(1, q[i]), b = X(1, q[i + 1]); p.push(-a, q[i], z, a, q[i], z, b, q[i + 1], z, -a, q[i], z, b, q[i + 1], z, -b, q[i + 1], z); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); T(dk, () => u.koy(g, r[1])); u.kutu(X(1, h) * 2, ic, .07, r[5] ?? BEYAZ, 0, h - ic / 2, L / 2 - .05); }
    for (const [k, ra] of [[1, .035], [.76, .026]]) for (const yan of [1, -1]) yol(Array.from({ length: 15 }, (_, i) => { const t = i / 14, y = ust(t) * k; return [(X(t, y) + .012) * yan, y, Z(t, y)]; }), ra * (L > 12 ? 2 : 1), r[3] === BEYAZ ? '#5d4630' : r[3]);
    yol(Array.from({ length: 6 }, (_, i) => { const y = -D * .6 + (ust(0) + D * .6 + .12) * i / 5; return [0, y, Z(0, y) - .02]; }), .05 * (L > 12 ? 2 : 1), r[3] === BEYAZ ? r[1] : TAHTA); // baş bodoslaması
    const tz = (z) => Math.max(0, Math.min(1, z / L + .5)); return { en: (z) => en(tz(z)), ust: (z) => ust(tz(z)), guv: (z) => gy(tz(z)),
      // borda yazısının oturacağı iki kavisli yüzey: [z ortası, y, uzunluk]
      yazi: (z, y, w, h = w * 48 / 256) => [1, -1].map((yan) => { const p = [], uv = [], ix = [], n = 12; for (let i = 0; i <= n; i++) for (let j = 0; j <= 2; j++) { const zz = z + (.5 - i / n) * w * yan, yy = y + (j / 2 - .5) * h; let t = tz(zz); for (let k = 0; k < 4; k++) t += (zz - Z(t, yy)) / L; p.push((X(t, yy) + .022 + L * .0016) * yan, yy, zz); uv.push(i / n, j / 2); if (i < n && j < 2) { const a = i * 3 + j; ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; }) };
  }
  return { u, T, kose, cam, yol, korkuluk, halat, kasa, lastik, simit, govde };
}

export const YAPI = {
  kayik(r) { // 5,6 m ahşap kayık: içten eğriler, oturak tahtaları, dıştan takma motor, kürek
    const { u, T, kose, yol, halat, govde } = atolye(), G = govde(5.6, 1, .62, .35, .42, ['#7e2f25', BEYAZ, r, TAHTA, '#a8794a', '#d8cdb4'], { ic: .5 });
    for (const z of [-1.9, -1.2, -.4, .4, 1.2, 2]) for (const k of [-1, 1]) u.boru([k * (G.en(z) - .13), G.guv(z), z], [k * (G.en(z) - .12), G.ust(z) - .03, z], 4, .025, '#b98a55');
    for (const z of [-.95, .5, 1.75]) T(GUVERTE, () => u.kutu(G.en(z) * 2 - .22, .045, .3, '#b98a55', 0, .5, z)); T(GUVERTE, () => u.kutu(1, .04, .7, '#b98a55', 0, .72, -1.95));
    kose(.3, .3, .42, '#22272b', 0, .98, 2.98, .09); kose(.31, .06, .43, r, 0, .93, 2.98, .02); u.kutu(.13, .75, .17, '#3a4045', 0, .5, 3.02); u.kutu(.09, .5, .12, '#3a4045', 0, -.05, 3.02); u.boru([0, .92, 2.8], [.1, .95, 2.2], 5, .02, KOYU);
    for (const k of [-1, 1]) { u.boru([k * .62, .56, -1.5], [k * .7, .58, 1.4], 6, .026, '#c79a5b'); u.kutu(.12, .02, .5, '#c79a5b', k * .71, .58, 1.6); }
    u.boru([.42, .95, .25], [1.6, 2.1, -.2], 5, .014, KOYU); u.boru([1.6, 2.1, -.2], [2.7, 2.75, -.7], 5, .007, KOYU); kose(.44, .28, .3, '#e9ecec', -.35, .3, -.55, .03); kose(.46, .05, .32, '#2f6fa8', -.35, .46, -.55, .02);
    u.koy(new THREE.CylinderGeometry(.14, .115, .27, 14, 1, true), '#3a7ca5', .4, .28, -.5); halat(.1, .75, -2, .14); yol([[0, .95, -2.75], [0, .8, -2.4], [.1, .77, -2.1]], .012, '#c9b58a');
    u.kisi(.05, .1, .52, -Math.PI / 2 + .1, 0, 'otur'); u.kisi(-.1, .1, 1.78, .25, 1, 'otur'); return [u.bitir(), 5.6, [[0, 1.6, 2.6]], u.kisiler, () => G.yazi(-1.25, .36, .85)];
  },
  taka(r) { // 9,4 m balıkçı takası
    const { u, T, kose, cam, yol, korkuluk, halat, kasa, lastik, simit, govde } = atolye(), G = govde(9.4, 1.6, .95, .7, .95, ['#7e2f25', r, '#e9bd3a', TAHTA, '#a8794a', '#dcd3bf']), d = G.guv(1.6);
    kose(1.75, 1.6, 2.2, BEYAZ, 0, d + .8, 1.7, .08); kose(2.05, .09, 2.75, r, 0, d + 1.66, 1.62, .04); u.kutu(1.77, .12, 2.22, r, 0, d + .1, 1.7);
    for (const x of [-.55, 0, .55]) cam(x, d + 1.15, .6, .42, .48, 'z'); for (const k of [-1, 1]) { cam(k * .88, d + 1.15, 1.15, .55, .46, 'x'); cam(k * .88, d + 1.15, 1.9, .5, .46, 'x'); }
    u.kutu(.68, 1.4, .05, TAHTA, .3, d + .75, 2.81); cam(.3, d + 1.12, 2.83, .36, .38, 'z', TAHTA); u.koy(new THREE.SphereGeometry(.025, 6, 5), '#d8b252', .56, d + .75, 2.86); simit(-.48, d + .95, 2.86);
    u.boru([-.6, d + 1.68, 2.4], [-.6, d + 2.7, 2.45], 9, .06, '#6b6f72'); u.boru([-.6, d + 2.65, 2.45], [-.6, d + 2.8, 2.6], 9, .06, '#33363a'); u.boru([.6, d + 1.7, 2.2], [.62, d + 3.4, 2.3], 5, .012, '#e8e8e8'); kose(.3, .1, .3, '#f4f4f2', .1, d + 1.78, 1.5, .04); kose(.7, .07, .08, '#f4f4f2', .1, d + 1.88, 1.5, .02);
    u.boru([0, .5, -1.5], [0, 4.6, -1.35], 9, .085, '#a06a3c'); u.boru([0, 1.6, -1.4], [.15, 3.6, .9], 7, .05, '#a06a3c'); for (const k of [-1, 1]) { u.boru([k * G.en(-1), G.ust(-1), -1], [0, 4.4, -1.35], 4, .011, '#41464a'); u.boru([k * G.en(-2.6), G.ust(-2.6), -2.6], [0, 4.4, -1.35], 4, .009, '#41464a'); } u.boru([0, 4.4, -1.35], [0, G.ust(-4.6), -4.75], 4, .009, '#41464a'); u.koy(new THREE.SphereGeometry(.07, 8, 6), '#fff2cf', 0, 4.68, -1.35); u.boru([.15, 3.6, .9], [.15, 1.4, .3], 4, .01, '#c9b58a');
    T(AG, () => { u.koy(kume(.72, 1.15, 1), '#a2492f', .3, G.guv(-2.6), -2.75); u.koy(kume(.55, 1.1, 3), '#2f7566', -.55, G.guv(-2), -2); }); for (let i = 0; i < 9; i++) u.koy(new THREE.SphereGeometry(.055, 7, 5), i % 4 ? '#e8b93a' : '#e9e5da', .3 + Math.cos(i * 1.7) * .5, G.guv(-2.6) + .28 + (i % 3) * .07, -2.75 + Math.sin(i * 1.7) * .55);
    for (const [x, z, a, k, f] of [[-.95, -.5, .1, '#3f78a8', 1], [.92, -.65, -.12, '#e4e1d6', 1], [.9, .05, .06, '#c8503a', 0], [.88, -.05, -.2, '#3f78a8', 0]]) kasa(x, G.guv(z) + (k === '#3f78a8' && !f ? .2 : 0), z, a, k, f);
    halat(-.9, G.guv(3.6), 3.6); halat(.2, G.guv(-3.7), -3.75, .15); kose(.34, .26, .26, '#4b5257', 0, G.guv(-3.3) + .13, -3.35, .05); for (const k of [-1, 1]) for (const z of [-1.7, .3, 2.4]) lastik(k * (G.en(z) + .06), G.ust(z) - .42, z);
    korkuluk([[-1.25, G.ust(3.2), 3.2], [-1.17, G.ust(4.4), 4.55], [0, G.ust(4.6), 4.62], [1.17, G.ust(4.4), 4.55], [1.25, G.ust(3.2), 3.2]], .55);
    for (const [k, c] of [[-1, '#c0302a'], [1, '#2f9a4c']]) kose(.06, .14, .22, c, k * .94, d + 1.48, .75, .02);
    u.kisi(-.35, G.guv(-.9), -1.05, 2.6, 2, 'tezgah'); u.kisi(.75, G.guv(3.6), 3.7, 2.4, 3, 'ayakta'); return [u.bitir(), 9.4, [[0, 4.7, -1.35], [0, 2.4, 1.7]], u.kisiler, () => G.yazi(-2.7, .98, 1.7)];
  },
  girgir(r) { // 19 m gırgır: köprüüstü, ağ yığını, makara vinci, projektörler
    const { u, T, kose, cam, yol, korkuluk, halat, kasa, lastik, simit, govde } = atolye(), G = govde(19, 2.9, 1.7, 1.2, 1.5, ['#6f2a22', r, BEYAZ, BEYAZ, '#6f7d78', '#dfe2de'], { dk: SAC, N: 30 }), d = G.guv(-3), q = d + 2.25;
    kose(3.8, 2.25, 5, BEYAZ, 0, d + 1.12, -3.1, .12, SAC); kose(4.5, .1, 5.7, '#e3e1d8', 0, q + .03, -3.1, .04); kose(3.1, 2, 3, BEYAZ, 0, q + 1.05, -3.5, .14); kose(3.7, .12, 3.8, r, 0, q + 2.12, -3.45, .05); u.kutu(3.83, .16, 5.02, r, 0, d + .1, -3.1);
    for (let i = -2; i <= 2; i++) cam(i * .57, q + 1.35, -5.01, .47, .7, 'z'); for (const k of [-1, 1]) { for (const z of [-4.5, -3.75, -3]) cam(k * 1.56, q + 1.35, z, .6, .65, 'x'); for (const z of [-4.8, -3.8, -2.8, -1.8]) { u.koy(new THREE.TorusGeometry(.19, .03, 6, 16), '#c9c4b4', k * 1.92, d + 1.45, z, 0, Math.PI / 2); T(CAM, () => u.koy(new THREE.CylinderGeometry(.17, .17, .05, 14), '#16242c', k * 1.91, d + 1.45, z, 0, 0, Math.PI / 2)); } }
    u.kutu(.75, 1.75, .06, '#8d9698', -.9, d + .95, -.57); cam(.7, d + 1.45, -.58, .7, .5, 'z'); simit(.2, d + 1.2, -.54); simit(1.58, q + .75, -2.3, Math.PI / 2);
    korkuluk([[-2.15, q + .08, -5.8], [-2.15, q + .08, -3.4], [-2.15, q + .08, -.4], [-.7, q + .08, -.35], [.7, q + .08, -.35], [2.15, q + .08, -.4], [2.15, q + .08, -3.4], [2.15, q + .08, -5.8]], .95, '#dfe2e2', 3);
    for (let i = 0; i < 8; i++) u.kutu(.55, .04, .16, '#8d9698', 1.55, d + .28 * (i + 1), .75 - i * .16); for (const k of [-1, 1]) u.boru([1.55 + k * .29, d, 1], [1.55 + k * .29, q + .5, -.35], 5, .025, '#8d9698');
    u.boru([0, q + 2.1, -2.6], [0, q + 6, -2.4], 9, .11, '#e4e4e0'); u.boru([-1.2, q + 4.6, -2.45], [1.2, q + 4.6, -2.45], 6, .05, '#e4e4e0'); kose(1.7, .1, .16, '#f4f4f2', 0, q + 3.6, -2.75, .03); kose(.4, .3, .4, '#f4f4f2', 0, q + 3.4, -2.75, .08); for (const x of [-1.3, -.8, .8, 1.3]) { u.koy(new THREE.CylinderGeometry(.13, .09, .16, 10), '#555b60', x, q + 2.32, -4.9, Math.PI / 2 - .2); u.koy(new THREE.CircleGeometry(.12, 10), '#fff6da', x, q + 2.33, -4.99, .2, Math.PI); }
    u.koy(new THREE.SphereGeometry(.32, 14, 9), '#f4f4f2', -1.1, q + 2.55, -2.6); for (const x of [.9, 1.15]) u.boru([x, q + 2.1, -2.3], [x, q + 4.6, -2.2], 5, .014, '#e8e8e8'); u.boru([1.1, q + .1, -1.2], [1.1, q + 2.9, -1.1], 10, .16, '#454b50');
    u.boru([0, d, 1.3], [0, d + 2.2, 1.5], 10, .22, '#d79a2a'); u.boru([0, d + 2.1, 1.45], [0, d + 4.9, 3.9], 8, .15, '#d79a2a'); u.boru([0, d + 1, 1.7], [0, d + 3.4, 2.85], 7, .07, '#a9b0b3'); u.koy(new THREE.CylinderGeometry(.46, .46, .14, 18), '#2b2f33', .22, d + 4.55, 4.1, 0, 0, Math.PI / 2); u.koy(new THREE.CylinderGeometry(.46, .46, .14, 18), '#2b2f33', -.22, d + 4.55, 4.1, 0, 0, Math.PI / 2); u.koy(new THREE.CylinderGeometry(.27, .27, .5, 14), '#3c4247', 0, d + 4.55, 4.1, 0, 0, Math.PI / 2); u.boru([0, d + 4.3, 4.3], [.2, d + 1.3, 5.4], 9, .16, '#234660');
    const e = G.guv(6); T(AG, () => { u.koy(kume(1.95, 1.05, 2), '#234660', -.2, e, 5.5); u.koy(kume(1.5, 1, 5, .62), '#6d3a2d', .75, e, 7.1); }); for (let i = 0; i < 26; i++) { const a = i * .24 - .5; u.koy(new THREE.SphereGeometry(.1, 7, 5).scale(1, .8, 1.25), i % 5 ? '#e2b338' : '#e9e5da', -.2 - Math.cos(a) * (1.25 + (i % 3) * .16), e + .75 + Math.sin(i * 1.9) * .16 - (i % 3) * .1, 5.5 + Math.sin(a) * 1.35, 0, a); }
    for (let i = 0; i < 6; i++) kasa(2 - (i % 2) * .05, G.guv(1) + .2 * (i % 3), .9 + (i > 2 ? .42 : 0), .05 * i, i % 2 ? '#3f78a8' : '#e4e1d6', i % 3 === 2); halat(-1.9, G.guv(2.4), 2.4, .24); halat(-.5, G.guv(-7.4), -7.3, .22); kose(.9, .5, .55, '#56606a', 0, G.guv(-7.8) + .25, -8, .1); u.koy(new THREE.CylinderGeometry(.2, .2, 1.3, 12), '#3c4247', 0, G.guv(-7.8) + .4, -8, 0, 0, Math.PI / 2);
    for (const k of [-1, 1]) for (const z of [-4, -.5, 3, 6.5]) lastik(k * (G.en(z) + .07), G.ust(z) - .7, z); korkuluk([[-2.35, G.ust(7), 7.4], [-2.2, G.ust(9), 9.2], [0, G.ust(9), 9.35], [2.2, G.ust(9), 9.2], [2.35, G.ust(7), 7.4]], .7);
    for (const [k, c] of [[-1, '#c0302a'], [1, '#2f9a4c']]) kose(.1, .2, .3, c, k * 1.62, q + 1.8, -4.4, .03);
    u.kisi(-1.7, G.guv(3), 3.1, -2.2, 4, 'tezgah'); u.kisi(1.35, G.guv(3.4), 3.5, 2.5, 3, 'cek'); u.kisi(-1.9, q + .08, -1.2, 1.4, 5, 'ayakta'); u.kisi(.4, G.guv(.4), .5, 2.9, 2, 'ayakta');
    return [u.bitir(), 19, [[0, q + 6.1, -2.4], [1.3, q + 2.3, -5], [-1.3, q + 2.3, -5]], u.kisiler, () => G.yazi(-6.2, 1.85, 2.8)];
  },
  sahil() { // 17 m sahil güvenlik kontrol botu: derin V gövde, eğik camlı köprüüstü, radar direği, mavi çakarlar
    const { u, T, kose, cam, yol, korkuluk, halat, simit, govde } = atolye(), A = '#f3f4f2', G = govde(17, 2.35, 1.35, .85, 1.15, ['#2a3036', A, A, '#2b3238', '#77827f', '#e4e7e6'], { dk: SAC, N: 28, kare: 1, ic: .3 }), d = G.guv(-1), q = d + 1.95, KA = '#20272d';
    kose(3.3, 1.5, 5.9, A, 0, d + .7, .1, .16, SAC); T(SAC, () => { u.kutu(3.1, .1, 1.5, A, 0, d + 1.1, -3.35, 0, -.62); u.kutu(3.2, 1.05, .09, A, 0, d + .55, -2.9); });
    kose(3, .5, 4.6, A, 0, d + 1.62, .35, .1, SAC); T(CAM, () => { u.kutu(2.8, .06, 1.25, '#14202a', 0, d + 1.78, -2.42, 0, -.82); for (const k of [-1, 1]) u.kutu(.05, .62, 3.9, '#14202a', k * 1.49, d + 1.62, .15); u.kutu(1.1, .6, .05, '#14202a', .7, d + 1.55, 2.68); });
    for (const x of [-.72, 0, .72]) u.kutu(.05, .07, 1.3, A, x, d + 1.8, -2.44, 0, -.82); for (const k of [-1, 1]) for (const z of [-1.1, .1, 1.3]) u.kutu(.08, .66, .09, A, k * 1.49, d + 1.62, z);
    kose(3.5, .11, 5.1, A, 0, q + .02, .35, .05); kose(2.1, .5, 1.5, A, 0, q + .3, .2, .1, SAC); T(CAM, () => u.kutu(2, .34, .05, '#14202a', 0, q + .72, -.5, 0, -.3)); u.kutu(.8, 1.6, .06, '#c9cfd1', -.8, d + .85, 3.07); kose(.34, .5, .34, KA, .6, q + .5, .95, .06);
    for (const k of [-1, 1]) { u.boru([k * 1.05, q, 1.5], [k * .35, q + 2.1, 1.95], 7, .055, A); u.boru([k * 1.05, q, 2.4], [k * .35, q + 2.1, 2.1], 7, .05, A); } kose(1.3, .09, .55, A, 0, q + 2.12, 2, .03); u.boru([0, q + 2.1, 2.05], [0, q + 3.7, 2.15], 7, .045, A); kose(1.5, .1, .16, '#f8f8f6', 0, q + 2.42, 1.8, .03); kose(.34, .24, .34, '#f8f8f6', 0, q + 2.28, 1.8, .07); u.koy(new THREE.SphereGeometry(.2, 12, 8), '#f8f8f6', .5, q + 2.36, 2.1);
    for (const k of [-1, 1]) { u.koy(new THREE.CylinderGeometry(.09, .1, .16, 10), '#2f6fd8', k * 1.35, q + .16, -1.6); u.boru([k * 1.5, q, 2.2], [k * 1.56, q + 2.6, 2.6], 4, .011, '#e6e8e8'); u.koy(new THREE.CylinderGeometry(.13, .1, .18, 10), '#50585e', k * .9, q + .2, -1.95, Math.PI / 2 - .1); u.koy(new THREE.CircleGeometry(.11, 10), '#fff6da', k * .9, q + .21, -2.05, .1, Math.PI); }
    { const e = G.guv(-5.2); u.koy(new THREE.CylinderGeometry(.16, .24, .75, 10), KA, 0, e + .38, -5.2); u.kutu(.3, .28, .7, KA, 0, e + .85, -5.25); u.boru([0, e + .9, -5.5], [0, e + .98, -6.6], 7, .03, '#15191c'); u.kutu(.62, .42, .03, '#5c666b', 0, e + .92, -5.5); } // baştaki kapalı kule
    for (const k of [-1, 1]) korkuluk([[k * .3, G.ust(-8.1), -7.95], [k * 1.35, G.ust(-6.3), -6.2], [k * 2, G.ust(-4), -4], [k * 2.2, G.ust(-1.4), -1.4]], .72, '#c6ccce'); for (const k of [-1, 1]) korkuluk([[k * 2.2, G.ust(3), 3.2], [k * 2.2, G.ust(5.5), 5.6], [k * 2.1, G.ust(8), 8.2]], .62, '#c6ccce');
    { const p = []; for (const k of [-1, 1]) { const s = []; for (let z = -8; z <= 8.3; z += .9) s.push([k * (G.en(z) + .06), G.ust(z) - .1, z]); yol(s, .11, KA); } } // siyah usturmaça kuşağı
    { const e = G.guv(6); T(0, () => { for (const k of [-1, 1]) u.koy(new THREE.CapsuleGeometry(.27, 2.3, 4, 10), '#454d53', k * .62, e + .42, 6.3, Math.PI / 2); }); u.koy(new THREE.SphereGeometry(.27, 10, 7), '#454d53', 0, e + .45, 5, 0, 0, 0); kose(1.1, .12, 2.2, '#2f353a', 0, e + .24, 6.3, .04); kose(.36, .7, .3, KA, 0, e + .62, 7.55, .06); kose(.5, .55, .4, '#d9dedd', 0, e + .5, 6.3, .06); } // kıçta lastik bot
    simit(1.2, d + 1, 3.1); halat(-1.4, G.guv(4.2), 4.3, .2); for (const [k, c] of [[-1, '#c0302a'], [1, '#2f9a4c']]) kose(.09, .16, .24, c, k * 1.72, q - .02, -1.9, .03);
    { const e = q + 3.3, g = new THREE.PlaneGeometry(.95, .6, 6, 1), s = g.attributes.position; for (let i = 0; i < s.count; i++) s.setZ(i, Math.sin((s.getX(i) + .47) * 6) * .05); u.koy(g, '#d3202a', 0, e, 2.68, 0, Math.PI / 2); for (const k of [-1, 1]) { u.koy(new THREE.RingGeometry(.09, .13, 14, 1, .6, 5.1), '#fff', k * .065, e, 2.62, 0, k * Math.PI / 2); u.koy(new THREE.CircleGeometry(.04, 5), '#fff', k * .065, e, 2.76, 0, k * Math.PI / 2); } }
    u.kisi(-1.85, G.guv(-3.4), -3.6, .5, 6, 'ayakta'); u.kisi(1.95, G.guv(4), 4, -1.3, 7, 'ayakta'); u.kisi(-.55, q + .06, 1.05, .1, 6, 'dumen');
    const t = [u.bitir(), 17, [[0, q + 3.8, 2.15], [.9, q + .22, -2.1], [-.9, q + .22, -2.1]], u.kisiler, () => G.yazi(-.6, .72, 11.6, .98)]; t.cakar = [[-1.35, q + .22, -1.6, 0x3f8cff], [1.35, q + .22, -1.6, 0x3f8cff], [0, q + 3.75, 2.15, 0x3f8cff]]; return t;
  },
  yelken(r) { // 11 m yelkenli
    const { u, T, kose, cam, yol, korkuluk, halat, govde } = atolye(), G = govde(11, 1.75, 1, .6, .35, ['#27425c', BEYAZ, r, BEYAZ, '#c9a36c'], { dk: 0, ic: .2 }), d = G.guv(-.8);
    kose(1.95, .5, 3.9, BEYAZ, 0, d + .2, -.9, .16); for (const k of [-1, 1]) for (const z of [-2, -1, 0]) cam(k * .965, d + .26, z, .7, .17, 'x', '#b9bdbf'); u.kutu(.6, .03, .7, '#33444f', 0, d + .46, -2); T(GUVERTE, () => { for (const k of [-1, 1]) u.kutu(.5, .32, 2.6, '#b98a55', k * .95, d + .12, 2.9); });
    u.boru([0, .8, -1.1], [0, 14, -1], 9, .085, '#cfd4d8'); u.boru([0, 1.95, -1], [0, 1.85, 3.7], 8, .06, '#cfd4d8'); for (const y of [5.4, 9.6]) u.boru([-.75, y, -1], [.75, y, -1], 5, .025, '#cfd4d8'); for (const k of [-1, 1]) { yol([[k * 1.6, 1, -1], [k * .75, 5.4, -1], [k * .72, 9.6, -1], [0, 13.8, -1]], .009, '#8b9296'); } u.boru([0, 13.9, -1], [0, 1.1, 5.4], 4, .008, '#8b9296');
    const yelken = (a, b, c, o, renk) => { const p = [], ix = [], n = 12; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const v = i / n, w = j / n * (1 - v), q0 = [0, 1, 2].map((k) => a[k] * (1 - v - w) + b[k] * v + c[k] * w), s = Math.sin(Math.PI * Math.min(1, w + v * .15)) * (1 - v) * o; p.push(q0[0] + s, q0[1], q0[2]); if (i < n && j < n) { const k = i * (n + 1) + j; ix.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); u.koy(g, renk); };
    yelken([0, 2.05, -.9], [0, 13.4, -.95], [.7, 2, 3.6], .75, '#f8f6ef'); yelken([0, 1.4, -5.3], [0, 12, -1.2], [1, 1.75, -.7], .7, '#f1ede1'); korkuluk([[-.35, 1.35, -5.2], [-1.2, 1.12, -3.4], [-1.65, 1.03, -.6], [-1.65, 1.02, 2.2], [-1.4, 1.05, 5.2]], .55, '#c3c8ca'); korkuluk([[.35, 1.35, -5.2], [1.2, 1.12, -3.4], [1.65, 1.03, -.6], [1.65, 1.02, 2.2], [1.4, 1.05, 5.2]], .55, '#c3c8ca');
    u.koy(new THREE.TorusGeometry(.42, .025, 6, 22), '#2b2f33', 0, d + .85, 4.1); for (let i = 0; i < 3; i++) u.boru([-.4 * Math.cos(i * 1.047), d + .85 - .4 * Math.sin(i * 1.047), 4.1], [.4 * Math.cos(i * 1.047), d + .85 + .4 * Math.sin(i * 1.047), 4.1], 4, .012, '#2b2f33'); kose(.25, .8, .25, BEYAZ, 0, d + .4, 3.95, .06); halat(.6, d, 1.6, .12, '#3f6fa8');
    u.kisi(-.72, d - .15, 2.9, -1.4, 5, 'otur'); u.kisi(0, d, 4.65, 0, 0, 'dumen'); return [u.bitir(), 11, [[0, 14.1, -1]], u.kisiler, null];
  },
};

// ---- tayfa: tip ve poz başına bir kez dondurulur, sonra herkes kopyasını kullanır
const T0 = TIPLER, TAYFA = [
  { ...T0.dede, tisort: 0x6f7f86, bas: ['sapka', 'sac'], sapka: 0x2c3a46 }, { ...T0.genc, tisort: 0x2f5d50 }, { ...T0.tayfa, tisort: 0xb98a3c, giyim: ['uzunkol', 'tulum', 'cizme'], tulum: 0x3f6f8e, cizmeRenk: 0x23282b },
  { ...T0.kaptan, tisort: 0x7a3b2e, sort: 0x39424e, giyim: ['uzunkol', 'pantolon'] }, { ...T0.tayfa, tisort: 0x394a57, giyim: ['uzunkol', 'tulum', 'cizme'], tulum: 0xd9772b, cizmeRenk: 0x20302c, biyik: true, sakal: false }, { ...T0.genc, tisort: 0xe6e1d4, sort: 0x3a4657, giyim: ['pantolon'] },
  { ...T0.tayfa, tisort: 0x1f2f45, sort: 0x1b2738, ayakkabi: 0x15181b, sapka: 0x172334, bas: ['sapka', 'sac'], giyim: ['uzunkol', 'pantolon'], sakal: false }, { ...T0.genc, tisort: 0x1f2f45, sort: 0x1b2738, ayakkabi: 0x15181b, sapka: 0x172334, yelek: 0xd8632a, giyim: ['uzunkol', 'pantolon', 'yelek'] }, // sahil güvenlik
];
const donmus = new Map(); let sira = Promise.resolve(), mat = null; const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const birOl = (no, durus) => { const k = no + durus; if (!donmus.has(k)) donmus.set(k, sira = sira.then(async () => { const i = await insanYap(TAYFA[no], false); if (!i) return null; for (let t = 0; t < 40; t++) i.poz(t * .05, durus, 0, 0, no * .13 - .3, 0, 0); const g = dondur(i, .03); i.birak(); await bekle(60); return g; }).catch(() => null)); return donmus.get(k); };
const insanMat = () => { if (!mat) { mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); dolgula(mat); } return mat; };
let donukMat = null;
export const donukMalzeme = () => { if (!donukMat) { donukMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, side: THREE.DoubleSide }); dolgula(donukMat); } return donukMat; };
// tekneye binerken önceden derlenecek örnekler: insanlar sonradan gelince kare takılmasın
export const insanOrnek = () => { const g = new THREE.PlaneGeometry(1, 1); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12), 3)); return [insanMat(), donukMalzeme()].map((m) => new THREE.Mesh(g, m)); };
export async function tekneInsan(kisiler, gecerli = () => true) { // -> ağ ya da null
  const l = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), bir = new THREE.Vector3(1, 1, 1);
  for (const k of kisiler) { const g = await birOl(k.no, k.durus); if (!gecerli()) return null; if (g) l.push(g.clone().applyMatrix4(m.compose(new THREE.Vector3(k.x, k.y, k.z), q.setFromAxisAngle(Y, k.ry), bir))); }
  if (!l.length) return null; const g = mergeGeometries(l); l.forEach((x) => x.dispose());
  return new THREE.Mesh(g, insanMat());
}
// sahil güvenlik bordası: eğik kırmızı kuşak, kurum yazısı, botun adı. Üst yarı sancak (baş sağda), alt yarı iskele (baş solda)
export function kurumYaz(ad, yuzeyler) {
  const E = 1024, H = 88, c = document.createElement('canvas'); c.width = E; c.height = H * 2; const k = c.getContext('2d'); k.textBaseline = 'middle';
  for (const [y, s] of [[0, 1], [H, -1]]) {
    k.save(); k.beginPath(); k.rect(0, y, E, H); k.clip(); const X = (u) => (s > 0 ? u : 1 - u) * E;
    for (const [u, w, r] of [[.74, .075, '#cf1f2b'], [.835, .018, '#cf1f2b'], [.873, .012, '#1d3f7c']]) { k.fillStyle = r; k.beginPath(); k.moveTo(X(u), y + H); k.lineTo(X(u + w), y + H); k.lineTo(X(u + w + .045), y); k.lineTo(X(u + .045), y); k.fill(); }
    k.fillStyle = '#15233a'; k.textAlign = 'center'; k.font = '800 62px Arial, sans-serif'; k.fillText('SAHİL GÜVENLİK', X(.445), y + H * .52, 520); k.font = '700 34px Arial, sans-serif'; k.fillText(ad.toLocaleUpperCase('tr'), X(.085), y + H * .56, 165); k.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), g = new THREE.Group();
  yuzeyler().forEach((y, i) => { const a = y.attributes.uv; for (let n = 0; n < a.count; n++) a.setY(n, a.getY(n) / 2 + (i ? 0 : .5)); g.add(new THREE.Mesh(y, m)); });
  g.userData.birak = () => { t.dispose(); m.dispose(); g.children.forEach((p) => p.geometry.dispose()); }; return g;
}
// bordaya elle yazılmış gibi duran ad: gövdenin kavisini izler
export function adYaz(ad, yuzeyler, koyu = false) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 48; const k = c.getContext('2d'); k.font = 'italic 700 34px Georgia, serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineWidth = 5; k.strokeStyle = koyu ? 'rgba(240,236,224,.7)' : 'rgba(20,24,28,.75)'; k.fillStyle = koyu ? '#1f3550' : '#f6f1e2'; k.strokeText(ad, 128, 25, 246); k.fillText(ad, 128, 25, 246);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), g = new THREE.Group();
  for (const y of yuzeyler()) g.add(new THREE.Mesh(y, m));
  g.userData.birak = () => { t.dispose(); m.dispose(); g.children.forEach((p) => p.geometry.dispose()); }; return g;
}
