// Günün akışı: gök, güneş, ay, ışık ve su rengi saatten sürekli hesaplanır; vakitler arasında sıçrama yoktur.
// Gök her karede gölgelendiricide boyanır, bulutların biçimi bir kez hesaplanıp saklanır.
import * as THREE from 'three';
import { DOGUS, BATIS } from './saat.js';

const P = {
  gece: { ufuk: [44, 62, 92], orta: [20, 34, 64], tepe: [8, 14, 34], ates: [44, 62, 92], kiz: 0, hale: 0.5, haleRenk: [0.72, 0.8, 0.95], bulut: [70, 84, 112], golge: 0.55, bk: 0.6, sis: 0x24344e, isik: 0xa9c2f2, guc: 1.15, gokR: 0x7f9bd0, yerR: 0x28364c, gokG: 0.95, cevre: 1, gunesSu: 0x9fb4dc, su: 0x06283e, kopuk: 0.42, duzA: 0x26384f, duzB: 0x0c1730, aynaG: 0.9, ayna: [0.75, 0.88, 1], g: 1, y: 1 },
  alaca: { ufuk: [186, 126, 116], orta: [86, 92, 142], tepe: [24, 38, 84], ates: [250, 108, 62], kiz: 0.8, hale: 0.6, haleRenk: [1, 0.74, 0.5], bulut: [136, 108, 128], golge: 0.55, bk: 0.8, sis: 0x716a7e, isik: 0xffb088, guc: 1, gokR: 0x9aa2cc, yerR: 0x3c4250, gokG: 1, cevre: 0.92, gunesSu: 0xd89a80, su: 0x0c3450, kopuk: 0.6, duzA: 0x8a7078, duzB: 0x232f58, aynaG: 0.9, ayna: [0.88, 0.74, 0.68], g: 0.45, y: 0.25 },
  sabah: { ufuk: [246, 214, 184], orta: [150, 188, 218], tepe: [58, 112, 178], ates: [255, 176, 108], kiz: 1, hale: 0.9, haleRenk: [1, 0.86, 0.62], bulut: [255, 226, 200], golge: 0.72, bk: 0.92, sis: 0xc9c4bb, isik: 0xffd2a0, guc: 2.6, gokR: 0xdce4f2, yerR: 0x5a625c, gokG: 0.95, cevre: 0.85, gunesSu: 0xffcf9a, su: 0x14566f, kopuk: 0.92, duzA: 0xbfc4c6, duzB: 0x34608f, aynaG: 0.7, ayna: [0.64, 0.76, 0.86], g: 0, y: 0 },
  gunduz: { ufuk: [200, 223, 238], orta: [112, 176, 226], tepe: [36, 98, 176], ates: [200, 223, 238], kiz: 0, hale: 1, haleRenk: [1, 0.93, 0.78], bulut: [252, 250, 246], golge: 0.76, bk: 0.92, sis: 0x9fbdd6, isik: 0xfff0d8, guc: 3, gokR: 0xcfe6ff, yerR: 0x4a6a70, gokG: 1, cevre: 0.9, gunesSu: 0xfff2d8, su: 0x0a5a86, kopuk: 1, duzA: 0x9ebddb, duzB: 0x29549e, aynaG: 0.62, ayna: [0.5, 0.67, 0.8], g: 0, y: 0 },
  batim: { ufuk: [240, 170, 122], orta: [150, 130, 168], tepe: [44, 62, 120], ates: [255, 116, 44], kiz: 1, hale: 0.95, haleRenk: [1, 0.72, 0.38], bulut: [255, 168, 118], golge: 0.55, bk: 0.92, sis: 0xb58f86, isik: 0xffa460, guc: 2.5, gokR: 0xc8b4cc, yerR: 0x56525a, gokG: 1, cevre: 0.85, gunesSu: 0xff9a4c, su: 0x123c58, kopuk: 0.78, duzA: 0xc08a74, duzB: 0x3a4a7c, aynaG: 0.9, ayna: [1, 0.62, 0.4], g: 0.12, y: 0 },
};
// gün hiç durmadan akar: kuşlukta ışık hâlâ yumuşak, öğlen en beyaz, ikindide sararır
const DIZI = [[0, 'gece'], [3.4, 'gece'], [4.9, 'alaca'], [6.3, 'sabah'], [9, 'kusluk'], [13, 'gunduz'], [16.6, 'ikindi'], [18.4, 'altin'], [19.8, 'batim'], [21, 'alaca'], [22.6, 'gece'], [24, 'gece']];
const RENK = new Set(['sis', 'isik', 'gokR', 'yerR', 'gunesSu', 'su']), DUZ = new Set(['duzA', 'duzB']);
for (const p of Object.values(P)) for (const k in p) if (RENK.has(k)) p[k] = new THREE.Color(p[k]); else if (DUZ.has(k)) p[k] = new THREE.Color().setHex(p[k], THREE.LinearSRGBColorSpace); else if (k === 'ayna') p[k] = new THREE.Color().setRGB(...p[k]); else if (Array.isArray(p[k])) p[k] = new THREE.Vector3(...p[k]).multiplyScalar(k === 'haleRenk' ? 1 : 1 / 255);

const kar = (a, b, f, ek = {}) => { const s = {}; for (const k in a) s[k] = a[k].clone ? a[k].clone().lerp(b[k], f) : a[k] + (b[k] - a[k]) * f; return Object.assign(s, ek); };
P.kusluk = kar(P.gunduz, P.sabah, 0.32); P.ikindi = kar(P.gunduz, P.batim, 0.24); P.altin = kar(P.gunduz, P.batim, 0.62);
// duraklar arasında hız sürer (duraklarda yavaşlayıp yeniden hızlanan renk "birden değişti" gibi görünüyordu); eğri komşu renkleri aşmaz
const kanallar = [];
{ const n = DIZI.length - 1, T = DIZI.map((d) => d[0]), oku = (v) => v.isColor ? [v.r, v.g, v.b] : v.isVector3 ? [v.x, v.y, v.z] : [v];
  for (const k in P.gunduz) for (let c = 0; c < oku(P.gunduz[k]).length; c++) {
    const y = DIZI.map((d) => oku(P[d[1]][k])[c]), e = y.slice(1).map((v, i) => (v - y[i]) / (T[i + 1] - T[i])), m = y.map((_, i) => { const a = e[(i - 1 + n) % n], b = e[i % n]; return a * b <= 0 ? 0 : 2 * a * b / (a + b); });
    kanallar.push([k, c, y, m]);
  } }

const yum = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
// yön: derece pusula (0 kuzey, 90 doğu), y: yükseklik açısı
const yonu = (v, pus, yuk) => { const a = pus * Math.PI / 180, e = yuk * Math.PI / 180; return v.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); };

export const palet = Object.fromEntries(Object.entries(P.gunduz).map(([k, v]) => [k, v.clone ? v.clone() : v]));
export const gunesYon = new THREE.Vector3(), ayYon = new THREE.Vector3(), isikYonu = new THREE.Vector3();
// saate göre palet, güneş, ay ve sahneyi aydınlatan yön; dönen: { gunes, ay } görünürlükleri
export const durum = { gunes: 1, ay: 0, saat: 12 };
export function gunHesapla(s) {
  durum.saat = s = ((s % 24) + 24) % 24;
  let i = 0; while (DIZI[i + 1][0] <= s) i++; const en = DIZI[i + 1][0] - DIZI[i][0], f = (s - DIZI[i][0]) / en, f2 = f * f, f3 = f2 * f, h1 = 2 * f3 - 3 * f2 + 1, h2 = (f3 - 2 * f2 + f) * en, h3 = 3 * f2 - 2 * f3, h4 = (f3 - f2) * en;
  for (const [k, c, y, m] of kanallar) { const v = y[i] * h1 + m[i] * h2 + y[i + 1] * h3 + m[i + 1] * h4, q = palet[k]; if (q.isColor) q[c === 0 ? 'r' : c === 1 ? 'g' : 'b'] = v; else if (q.isVector3) q.setComponent(c, v); else palet[k] = v; }
  // güneş doğudan çıkar, güneyden geçer, batıda batar; ay geceyi aynı yoldan dolaşır
  const g = (s - DOGUS) / (BATIS - DOGUS), n = ((s - BATIS + 24) % 24) / (24 - BATIS + DOGUS), gy = g >= 0 && g <= 1 ? 58 * Math.sin(Math.PI * g) : -34 * Math.sin(Math.PI * (g < 0 ? g + (24 / (BATIS - DOGUS)) - 1 : g - 1) / ((24 / (BATIS - DOGUS)) - 1));
  yonu(gunesYon, 62 + (g < -0.2 ? g + 24 / (BATIS - DOGUS) : g) * 236, gy);
  yonu(ayYon, 78 + n * 204, n <= 1 ? 6 + 40 * Math.sin(Math.PI * n) : 6 - 60 * Math.min(n - 1, 0.5));
  durum.gunes = yum(-3, 0.5, gy); durum.ay = n <= 1 ? yum(0.03, 0.16, n) * (1 - yum(0.86, 0.98, n)) : 0;
  // ışığı veren: güneş ufka inince söner, ay yükselince onun ışığı gelir; değişim ışık sıfırken olur
  const gi = yum(-0.5, 14, gy), ai = durum.ay, gunduzMu = gi > 0 || gy > -0.5;
  palet.guc *= gunduzMu ? 0.12 + 0.88 * gi : 0.12 + 0.88 * ai;
  isikYonu.copy(gunduzMu ? gunesYon : ayYon); if (isikYonu.y < 0.09) { const h = Math.hypot(isikYonu.x, isikYonu.z) || 1, c = Math.sqrt(1 - 0.0081) / h; isikYonu.set(isikYonu.x * c, 0.09, isikYonu.z * c); }
  return durum;
}

// ---------- gök ----------
// doku: R kümülüs, G sirüs, B bulut kabartısı (yana kaydırılıp ışıklı yüz bulunur), A üstten gelen ışık
function bulutHesapla(W) { // tek başına çalışır: işçiye metin olarak gider
  const yum = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const H = W / 4, veri = new Uint8Array(W * H * 4), N = 64, r = Float32Array.from({ length: N * N * N }, Math.random);
  const g3 = (x, y, z) => {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let a = x - X, b = y - Y, c = z - Z;
    a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
    const o = (i, j, k) => r[((X + i) & 63) + ((Y + j) & 63) * N + ((Z + k) & 63) * N * N], l = (p, q, t) => p + (q - p) * t;
    return l(l(l(o(0, 0, 0), o(1, 0, 0), a), l(o(0, 1, 0), o(1, 1, 0), a), b), l(l(o(0, 0, 1), o(1, 0, 1), a), l(o(0, 1, 1), o(1, 1, 1), a), b), c);
  };
  const fbm = (x, y, z, n) => { let t = 0, a = 0.5; for (let i = 0; i < n; i++) { t += a * g3(x, y, z); x *= 2.03; y *= 2.03; z *= 2.03; a *= 0.5; } return t / (1 - a); };
  for (let j = 0; j < H; j++) {
    const el = (j / (H - 1)) * Math.PI / 2, y = Math.sin(el), c = Math.cos(el), zk = 1 / (y + 0.12);
    for (let i = 0; i < W; i++) {
      const a = (i / W) * Math.PI * 2, px = -Math.cos(a) * c * zk, pz = Math.sin(a) * c * zk, o = (j * W + i) * 4;
      const kum = y > 0.01 && y < 0.56 ? fbm(px * 1.15 + 9, y * 5, pz * 1.15, 5) : 0, ust = kum > 0.5 ? fbm(px * 1.15 + 9, y * 5 + 0.35, pz * 1.15, 4) : kum;
      veri[o] = yum(0.55, 0.7, kum) * yum(0.02, 0.09, y) * (1 - yum(0.3, 0.55, y)) * 255;
      veri[o + 1] = y > 0.12 ? yum(0.5, 0.85, fbm(px * 0.6, 3, pz * 2.4, 4)) * 0.42 * yum(0.12, 0.35, y) * 255 : 0;
      veri[o + 2] = kum * 255; veri[o + 3] = Math.min(255, Math.max(0, (kum - ust) * 255 + 128));
    }
  }
  return veri;
}
// hesap ayrı işlemcide yürür, oyunun açılışını tutmaz; olmazsa burada yapılır
export let bulutHazir = Promise.resolve();
function bulutDokusu(W) {
  const H = W / 4, d = new THREE.DataTexture(new Uint8Array(W * H * 4), W, H), koy = (v) => { d.image.data.set(v); d.needsUpdate = true; };
  bulutHazir = new Promise((tamam, olmadi) => {
    const adres = URL.createObjectURL(new Blob([`${bulutHesapla}\nconst v = bulutHesapla(${W}); postMessage(v, [v.buffer]);`], { type: 'text/javascript' })), is = new Worker(adres), bit = () => { is.terminate(); URL.revokeObjectURL(adres); };
    is.onmessage = (e) => { koy(e.data); bit(); tamam(); }; is.onerror = () => { bit(); olmadi(); };
  }).catch(() => koy(bulutHesapla(W)));
  d.wrapS = THREE.RepeatWrapping; d.magFilter = d.minFilter = THREE.LinearFilter; return d;
}
export function gokYap(W, havaU) {
  const u = { ufuk: palet.ufuk, orta1: palet.orta, tepe: palet.tepe, ates: palet.ates, bulutR: palet.bulut, haleR: palet.haleRenk, gunY: gunesYon, ayY: ayYon }, sayi = { kiz: { value: 0 }, golge: { value: 0 }, bk: { value: 0 }, haleG: { value: 1 }, haleA: { value: 0 }, kay: { value: 0 } };
  const m = new THREE.MeshBasicMaterial({ map: bulutDokusu(W), side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false });
  m.onBeforeCompile = (s) => {
    for (const k in u) s.uniforms[k] = { value: u[k] }; Object.assign(s.uniforms, sayi, havaU);
    s.vertexShader = 'varying vec3 vYon;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vYon = position;');
    s.fragmentShader = `varying vec3 vYon; uniform vec3 ufuk, orta1, tepe, ates, bulutR, haleR, gunY, ayY; uniform float kiz, golge, bk, haleG, haleA, kay, kap, orta, sisG; uniform vec3 sisR;
      float hal(float n){ return pow(n,8.)*.22+pow(n,60.)*.35+pow(n,900.)*.9; }\n` + s.fragmentShader.replace('#include <map_fragment>', `
      vec3 yn = normalize(vYon); float y = max(0., yn.y), c = max(.001, length(yn.xz));
      vec3 g = mix(mix(ufuk, orta1, smoothstep(0., .22, y)), tepe, smoothstep(.15, .9, y));
      float yatay = dot(yn.xz, gunY.xz) / (c * max(.001, length(gunY.xz)));
      g = mix(g, ates, smoothstep(-.35, 1., yatay) * (1. - smoothstep(0., .34, y)) * .85 * kiz);
      g = mix(g, haleR, min(1., hal(max(0., dot(yn, gunY))) * haleG));
      g = mix(g, vec3(.72,.8,.95), min(1., hal(max(0., dot(yn, ayY))) * haleA));
      vec2 uv = vMapUv + vec2(kay, 0.); vec4 b = texture2D(map, uv);
      vec3 isY = gunY.y > -.02 ? gunY : ayY; float yan = (yn.x * isY.z - yn.z * isY.x) / c;
      float isikli = golge + (1. - golge) * smoothstep(-.08, .12, (b.a - .502) + (b.b - texture2D(map, uv + vec2(yan * .006, .004)).b) * 1.6);
      g = mix(g, bulutR, b.g); g = mix(g, bulutR * isikli, b.r * bk);
      g += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.; // renk basamağı görünmesin
      g = clamp(g, 0., 1.); g = mix(g / 12.92, pow((g + .055) / 1.055, vec3(2.4)), step(.04045, g));
      float gri = dot(g, vec3(.3, .59, .11)); g = mix(g, mix(vec3(orta), vec3(gri), .45) * vec3(.9, .96, 1.03), kap * .93); g = mix(g, sisR, sisG * (1. - .45 * smoothstep(.1, .8, y)));
      diffuseColor.rgb *= g;`);
  };
  const ver = () => { sayi.kiz.value = palet.kiz; sayi.golge.value = palet.golge; sayi.bk.value = palet.bk; sayi.haleG.value = palet.hale * durum.gunes; sayi.haleA.value = 0.5 * durum.ay; };
  return { malzeme: m, ver, kay: sayi.kay };
}
