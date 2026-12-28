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
  const s = Math.max(Math.min(1, Math.max(0, (v - 0.14) * 1.15)), havaBak(ms).yagmur * 0.5), [a, b] = BANT[duzey] ?? BANT[4];
  return Math.min(1, Math.max(0, a + (b - a) * s + (0.5 * Math.sin(sn / 19) + 0.5 * Math.sin(sn / 7.3 + 1)) * (b - a) * (0.02 + 0.08 * s)));
}
export function havaBak(ms) { // { bulut: 0-1, yagmur: 0-1 }
  if (HAZIR[havaSec.v]) return HAZIR[havaSec.v];
  const d = Math.floor(ms / DILIM), v = rast(d) + (rast(d + 1) - rast(d)) * ara(0.15, 0.85, ms / DILIM - d);
  // sis: bazı sabahlar 4.30-9 arası çöker, güneş yükselince dağılır; yağmurla birlikte olmaz
  const s = (ms / 3600e3 + 3) % 24, g = Math.floor((ms / 3600e3 + 3) / 24), yag = ara(0.79, 0.93, v);
  return { bulut: ara(0.46, 0.78, v), yagmur: yag, sis: rast(g * 3.3 + 9) > 0.7 ? ara(4, 5.5, s) * (1 - ara(7.5, 9.5, s)) * (1 - yag) : 0 };
}

const ALAN = [-26, 26, -12, 40], UST = 12, BOY = 13; // çatı haritası: x, z sınırları; üstten bakılır
export function havaKur({ sahne, cizici, ustler, damla, seviye }) {
  const EN = 3600, yer = new Float32Array(EN * 6), uc = new Float32Array(EN * 2);
  for (let i = 0; i < EN; i++) { const p = [Math.random(), Math.random(), Math.random()]; yer.set([...p, ...p], i * 6); uc[i * 2 + 1] = 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(yer, 3)); g.setAttribute('uc', new THREE.BufferAttribute(uc, 1));
  const harita = new THREE.WebGLRenderTarget(256, 256, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const U = { t: { value: 0 }, ruz: { value: 0 }, goz: { value: new THREE.Vector3() }, renk: { value: new THREE.Color(0xc3d2dc) }, guc: { value: 0 }, harita: { value: harita.texture }, alan: { value: new THREE.Vector4(...ALAN) } };
  const mal = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `uniform float t, ruz; uniform vec3 goz; uniform vec4 alan; uniform sampler2D harita; attribute float uc; varying float gor;
      void main() {
        const vec3 kutu = vec3(15.0, 9.0, 15.0);
        vec3 hiz = vec3(0.5 + ruz * 3.0, -9.5 - fract(position.x * 37.0) * 2.0, 0.4);
        vec3 p = position * kutu + hiz * t; p = mod(p - goz + kutu * 0.5, kutu) - kutu * 0.5 + goz;
        vec2 u = vec2((p.x - alan.x) / (alan.y - alan.x), (alan.w - p.z) / (alan.w - alan.z));
        float cati = texture2D(harita, u).r * ${BOY.toFixed(1)} + ${(UST - BOY).toFixed(1)};
        vec3 d = p - goz; gor = p.y > max(cati, 0.0) ? smoothstep(0.7, 2.0, length(d)) * (1.0 - smoothstep(5.5, 7.5, length(d.xz))) * (1.0 - uc * 0.75) : 0.0;
        p -= normalize(hiz) * uc * 0.5;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: 'uniform vec3 renk; uniform float guc; varying float gor; void main() { if (gor < 0.01) discard; gl_FragColor = vec4(renk, gor * guc); }' });
  const cizgi = new THREE.LineSegments(g, mal); cizgi.frustumCulled = false; cizgi.visible = false; cizgi.renderOrder = 5; sahne.add(cizgi);
  const kam = new THREE.OrthographicCamera(ALAN[0], ALAN[1], -ALAN[2], -ALAN[3], 0, BOY); kam.position.set(0, UST, 0); kam.up.set(0, 0, -1); kam.lookAt(0, 0, 0);
  const derin = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }), sil = new THREE.Color();
  let bak = 0, say = 0;
  function catiCiz() {
    const gizli = sahne.children.filter((c) => c.visible && !ustler.includes(c)), h = cizici.getRenderTarget(), a = cizici.getClearAlpha(), ar = sahne.background; cizici.getClearColor(sil);
    for (const c of gizli) c.visible = false;
    try { sahne.background = null; sahne.overrideMaterial = derin; cizici.setClearColor(0, 1); cizici.setRenderTarget(harita); cizici.clear(); cizici.render(sahne, kam); }
    finally { sahne.overrideMaterial = null; sahne.background = ar; cizici.setRenderTarget(h); cizici.setClearColor(sil, a); for (const c of gizli) c.visible = true; }
  }
  // güvertenin üstü örtülü mü: çatı haritasından okunur (yağmur başlarken bir kez)
  let ort = null; const OX = 108, OY = 148, OW = 40, OH = 96;
  const ortulu = (x, z) => {
    if (!ort) return false; const i = Math.floor((x - ALAN[0]) / (ALAN[1] - ALAN[0]) * 256) - OX, j = Math.floor((ALAN[3] - z) / (ALAN[3] - ALAN[2]) * 256) - OY;
    return i >= 0 && j >= 0 && i < OW && j < OH && ort[(j * OW + i) * 4] / 255 * BOY + UST - BOY > 1.6;
  };
  return {
    ortulu, cizgi, harita, catiCiz,
    guncelle(dt, yagmur, ruz, goz, isik) {
      cizgi.visible = yagmur > 0.02; if (!cizgi.visible) { bak = 0; ort = null; return; }
      if ((bak -= dt) < 0) { bak = 4; catiCiz(); if (!ort) { ort = new Uint8Array(OW * OH * 4); try { cizici.readRenderTargetPixels(harita, OX, OY, OW, OH, ort); } catch { ort = null; } } }
      const n = Math.round((700 + seviye() * 290) * (0.35 + 0.65 * yagmur)); g.setDrawRange(0, Math.min(EN, n) * 2);
      U.t.value = (U.t.value + dt) % 600; U.ruz.value += (ruz - U.ruz.value) * 0.004; U.goz.value.copy(goz); U.guc.value = 0.75 * isik * Math.min(1, yagmur * 3);
      for (say += dt * yagmur * (6 + seviye() * 3); say > 1; say--) { const a = Math.random() * 6.283, m = 3 + Math.random() * 9; damla(Math.cos(a) * m, Math.sin(a) * m); }
    },
  };
}
