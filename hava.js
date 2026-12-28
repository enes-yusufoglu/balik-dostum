// Hava: bulut ve yağmur. Oyun saatinden hesaplanır, teknedeki herkes aynı havayı görür. Yağmur çatının altına girmez.
import * as THREE from 'three';
const DILIM = 2.5 * 3600e3; // 2,5 oyun saati = 25 dakika
const rast = (n) => { const s = Math.sin(n * 91.7 + 47.3) * 43758.5453; return s - Math.floor(s); };
const ara = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
// oyuncunun seçtiği hava: 0 kendiliğinden, 1 güneşli, 2 bulutlu, 3 yağmurlu. Teknede ortaktır.
export const havaSec = { v: 0 };
const HAZIR = [null, { bulut: 0.06, yagmur: 0, sis: 0 }, { bulut: 0.8, yagmur: 0, sis: 0 }, { bulut: 0.95, yagmur: 0.85, sis: 0 }];
// rüzgâr da saatten hesaplanır: 12 dakikalık dilimler arasında ağır ağır geçer, bazen süt liman bazen dalgalı; üstünde ufak esintiler oynar.
// duzey: 0 süt liman, 1 hafif, 2 orta, 3 sert, 4 değişken
const BANT = [[0, 0.03], [0.02, 0.5], [0.35, 0.75], [0.75, 1], [0, 1]], RDILIM = 1.2 * 3600e3;
export function ruzgarBak(ms, duzey = 4) {
  const d = Math.floor(ms / RDILIM), v = rast(d + 500.5) + (rast(d + 501.5) - rast(d + 500.5)) * ara(0.1, 0.9, ms / RDILIM - d), sn = ms / 6000 % 1e5;
  // değişken: çoğu zaman süt limanla orta arası; pek seyrek (birkaç saatte bir) birkaç dakikalığına kabarır
  const f = ms / RDILIM - d, kabar = duzey === 4 && rast(d + 1300.5) > 0.955 ? ara(0.12, 0.4, f) * (1 - ara(0.55, 0.85, f)) * (0.7 + 0.3 * rast(d + 77.5)) : 0;
  const s0 = Math.min(1, Math.max(0, (v - 0.14) * 1.15)) * (duzey === 4 ? 0.45 : 1), s = Math.max(s0 + (1 - s0) * kabar * 0.85, havaBak(ms).yagmur * 0.45), [a, b] = BANT[duzey] ?? BANT[4];
  return Math.min(1, Math.max(0, a + (b - a) * s + (0.5 * Math.sin(sn / 19) + 0.5 * Math.sin(sn / 7.3 + 1)) * (b - a) * (0.02 + 0.08 * s)));
}
export function havaBak(ms) { // { bulut: 0-1, yagmur: 0-1 }
  if (HAZIR[havaSec.v]) return HAZIR[havaSec.v];
  const d = Math.floor(ms / DILIM), v = rast(d) + (rast(d + 1) - rast(d)) * ara(0.15, 0.85, ms / DILIM - d);
  // sis: bazı sabahlar 4.30-9 arası çöker, güneş yükselince dağılır; yağmurla birlikte olmaz
  // yağmur çok seyrektir: ortalama yarım günde bir, on dakika kadar; önce bulut toplar, sonra dağılır
  const f = ms / DILIM - d, R = rast(d + 900.5) > 0.965, yag = R ? ara(0.28, 0.42, f) * (1 - ara(0.66, 0.84, f)) * (0.45 + 0.55 * rast(d + 41.5)) : 0;
  const s = (ms / 3600e3 + 3) % 24, g = Math.floor((ms / 3600e3 + 3) / 24);
  return { bulut: Math.max(ara(0.55, 0.95, v) * 0.75, R ? 0.95 * ara(0, 0.26, f) * (1 - ara(0.84, 1, f)) : 0), yagmur: yag, sis: rast(g * 3.3 + 9) > 0.7 ? ara(4, 5.5, s) * (1 - ara(7.5, 9.5, s)) * (1 - yag) : 0 };
}

import { ALAN, UST, BOY, CATI, U as I } from './islak.js';
export function havaKur({ sahne, cizici, ustler, damla, seviye, tekne }) {
  const EN = 3600, yer = new Float32Array(EN * 6), uc = new Float32Array(EN * 2);
  for (let i = 0; i < EN; i++) { const p = [Math.random(), Math.random(), Math.random()]; yer.set([...p, ...p], i * 6); uc[i * 2 + 1] = 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(yer, 3)); g.setAttribute('uc', new THREE.BufferAttribute(uc, 1));
  const harita = new THREE.WebGLRenderTarget(256, 256, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const U = { t: { value: 0 }, ruz: { value: 0 }, goz: { value: new THREE.Vector3() }, renk: { value: new THREE.Color(0xc3d2dc) }, guc: { value: 0 }, harita: I.harita, alan: I.alan }; I.harita.value = harita.texture;
  const mal = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `uniform float t, ruz; uniform vec3 goz; attribute float uc; varying float gor; ${CATI}
      void main() {
        const vec3 kutu = vec3(15.0, 9.0, 15.0);
        vec3 hiz = vec3(0.5 + ruz * 3.0, -9.5 - fract(position.x * 37.0) * 2.0, 0.4);
        vec3 p = position * kutu + hiz * t; p = mod(p - goz + kutu * 0.5, kutu) - kutu * 0.5 + goz;
        vec3 d = p - goz; gor = p.y > max(cati(p.xz), 0.0) ? smoothstep(0.7, 2.0, length(d)) * (1.0 - smoothstep(5.5, 7.5, length(d.xz))) * (1.0 - uc * 0.75) : 0.0;
        p -= normalize(hiz) * uc * 0.5;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: 'uniform vec3 renk; uniform float guc; varying float gor; void main() { if (gor < 0.01) discard; gl_FragColor = vec4(renk, gor * guc); }' });
  const cizgi = new THREE.LineSegments(g, mal); cizgi.frustumCulled = false; cizgi.visible = false; cizgi.renderOrder = 5; sahne.add(cizgi);
  // güverteye, masaya, iskeleye vuran damla: küçük bir taç sıçrar
  const SN = 700, sy = new Float32Array(SN * 3); for (let i = 0; i < sy.length; i++) sy[i] = Math.random();
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sy, 3));
  const SU = { t: U.t, goz: U.goz, guc: U.guc, renk: U.renk, harita: I.harita, alan: I.alan, duz: { value: new THREE.Matrix4() }, boy: { value: 800 } };
  const sek = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: SU, transparent: true, depthWrite: false,
    vertexShader: `uniform float t, boy; uniform vec3 goz; uniform mat4 duz; varying float q; varying float tur; ${CATI}
      float zar(float a) { return fract(sin(a * 91.7) * 43758.5); }
      void main() {
        float per = 0.45 + position.z * 0.7, f = t / per + position.x * 7.0, n = floor(f); q = fract(f) * per / 0.2; tur = zar(n + position.y * 57.0);
        vec2 h = vec2(zar(n * 1.31 + position.x * 113.0), zar(n * 2.17 + position.y * 71.0)); const float K = 11.0;
        vec2 p = mod(h * K - goz.xz, K) - K * 0.5 + goz.xz; float c = cati(p); bool tek = abs(p.x) < 3.4 && abs(p.y) < 10.3;
        vec3 w = vec3(p.x, c + 0.018, p.y); if (tek) w = (duz * vec4(w, 1.0)).xyz;
        vec4 m = viewMatrix * vec4(w, 1.0); gl_Position = projectionMatrix * m;
        gl_PointSize = clamp((0.05 + 0.05 * tur) * projectionMatrix[1][1] * boy * 0.5 / max(0.2, -m.z), 2.0, 64.0);
        if (q > 1.0 || c < (tek ? -0.9 : 0.08) || distance(p, goz.xz) > 5.4) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`,
    fragmentShader: `uniform vec3 renk; uniform float guc; varying float q; varying float tur;
      void main() { vec2 p = gl_PointCoord * 2.0 - 1.0; p.y = -p.y; float a = 0.0;
        for (int i = 0; i < 5; i++) { float k = float(i) - 2.0 + (tur - 0.5) * 0.6; vec2 d = vec2(k * 0.4 * q, (2.6 + tur - abs(k) * 0.55) * q * (1.0 - q) - 0.05); a = max(a, 1.0 - smoothstep(0.04, max(0.07, 0.17 * (1.2 - q)), length(p - d))); }
        a = max(a, (1.0 - smoothstep(0.0, 0.16, length(p * vec2(0.35, 1.0)))) * (1.0 - smoothstep(0.0, 0.35, q)));
        a *= (1.0 - q * 0.6) * min(1.0, guc * 1.1); if (a < 0.02) discard; gl_FragColor = vec4(renk * 1.12, a); }` })); sek.frustumCulled = false; sek.visible = false; sek.renderOrder = 5; sahne.add(sek); const olcu = new THREE.Vector2(), yatik = new THREE.Matrix4();
  const kam = new THREE.OrthographicCamera(ALAN[0], ALAN[1], -ALAN[2], -ALAN[3], 0, BOY); kam.position.set(0, UST, 0); kam.up.set(0, 0, -1); kam.lookAt(0, 0, 0);
  const derin = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide, depthPacking: THREE.RGBADepthPacking }), sil = new THREE.Color();
  let bak = 0, say = 0, ilk = true;
  function catiCiz() {
    const gizli = sahne.children.filter((c) => c.visible && !ustler.includes(c)), h = cizici.getRenderTarget(), a = cizici.getClearAlpha(), ar = sahne.background; cizici.getClearColor(sil);
    for (const c of gizli) c.visible = false;
    try { sahne.background = null; sahne.overrideMaterial = derin; cizici.setClearColor(0xffffff, 1); tekne.updateWorldMatrix(true, false); yatik.copy(tekne.matrixWorld).invert(); cizici.setRenderTarget(harita); cizici.clear(); cizici.render(sahne, kam); }
    finally { sahne.overrideMaterial = null; sahne.background = ar; cizici.setRenderTarget(h); cizici.setClearColor(sil, a); for (const c of gizli) c.visible = true; }
  }
  // güvertenin üstü örtülü mü: çatı haritasından okunur (yağmur başlarken bir kez)
  let ort = null; const OX = 108, OY = 148, OW = 40, OH = 96;
  const ortulu = (x, z) => {
    if (!ort) return false; const i = Math.floor((x - ALAN[0]) / (ALAN[1] - ALAN[0]) * 256) - OX, j = Math.floor((ALAN[3] - z) / (ALAN[3] - ALAN[2]) * 256) - OY;
    return i >= 0 && j >= 0 && i < OW && j < OH && UST - ort[(j * OW + i) * 4] / 255 * BOY > 1.6;
  };
  return {
    ortulu, cizgi, harita, catiCiz, sek, tazele() { ort = null; bak = 0; },
    guncelle(dt, yagmur, ruz, goz, isik) {
      I.yag.value = yagmur; const once = I.islak.value; I.islak.value = ilk ? Math.min(1, yagmur * 1.4) : yagmur > 0.05 ? Math.min(1, once + dt * yagmur / 16) : Math.max(0, once - dt / 110); ilk = false;
      if (I.islak.value > 0) { sahne.fog ? I.gok.value.copy(sahne.fog.color) : I.gok.value.setHex(0xaebcc6).multiplyScalar(isik); I.islakT.value = (I.islakT.value + dt * 2) % 6283; SU.duz.value.multiplyMatrices(tekne.matrixWorld, yatik); I.ters.value.copy(SU.duz.value).invert(); }
      cizgi.visible = yagmur > 0.02; sek.visible = yagmur > 0.05 && goz.y > -0.3; if (!cizgi.visible) { bak = 0; ort = null; return; }
      if (sek.visible) { sg.setDrawRange(0, Math.round((160 + seviye() * 54) * Math.min(1, 0.25 + yagmur))); SU.boy.value = cizici.getDrawingBufferSize(olcu).y; }
      if ((bak -= dt) < 0) { bak = 4; catiCiz(); if (!ort) { ort = new Uint8Array(OW * OH * 4); try { cizici.readRenderTargetPixels(harita, OX, OY, OW, OH, ort); } catch { ort = null; } } }
      const n = Math.round((700 + seviye() * 290) * (0.35 + 0.65 * yagmur)); g.setDrawRange(0, Math.min(EN, n) * 2);
      U.t.value = (U.t.value + dt) % 600; U.ruz.value += (ruz - U.ruz.value) * 0.004; U.goz.value.copy(goz); U.guc.value = 0.75 * isik * Math.min(1, yagmur * 3);
      for (say += dt * yagmur * (6 + seviye() * 3); say > 1; say--) { const a = Math.random() * 6.283, m = 3 + Math.random() * 9; damla(Math.cos(a) * m, Math.sin(a) * m); }
    },
  };
}
