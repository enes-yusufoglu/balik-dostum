// Mangalın ateşi: çırayla yanar, üfledikçe ya da yelpazeledikçe köz harlanır, bırakınca ağır ağır söner. Alev, kıvılcım ve köz parıltısı burada çizilir.
import * as THREE from 'three';
const sin = (v, a, b) => Math.max(a, Math.min(b, v));
// isi: köz (0 sönük, 1 kıvamında), alev: alevin boyu, cira: tutuşturma çırasından kalan saniye, bos: ızgara boşken geçen süre
export const atesYeni = () => ({ yanik: false, isi: 0, alev: 0, cira: 0, bos: 0, parla: 0, hava: 0 });
export const atesYak = (a) => { if (a.yanik) return; Object.assign(a, { yanik: true, isi: Math.max(a.isi, 0.08), cira: 26, bos: 0 }); };
// bir adım: ufle 0-1. Dönen değer pişme hızı (1: kıvamında köz)
export function atesAdim(a, dt, ufle, dolu) {
  a.hava += (ufle - a.hava) * Math.min(1, dt * 6);
  if (!a.yanik) { a.parla = Math.max(0, a.parla - dt * 2.2); a.isi = Math.max(0, a.isi - dt * 0.03); a.alev = Math.max(0, a.alev - dt); return 0; }
  a.cira = Math.max(0, a.cira - dt); a.bos = dolu ? 0 : a.bos + dt;
  const kendi = a.cira > 0 ? 0.5 : 0.34;
  if (a.hava > 0.05) a.isi = Math.min(1.25, a.isi + a.hava * 0.11 * dt);
  else a.isi += a.isi < kendi ? 0.02 * dt : -(a.isi - kendi) * 0.0075 * dt;
  a.parla = Math.max(0, a.parla - dt * 0.9); if (dolu && a.isi > 0.7 && Math.random() < dt * 0.12 * a.isi) a.parla = 0.35 + Math.random() * 0.35; // yağ damladı
  const hedef = Math.min(0.55, a.cira / 20) + a.hava * a.isi * 1.15 + a.parla + Math.max(0, a.isi - 0.95) * 0.6;
  a.alev += (hedef - a.alev) * Math.min(1, dt * (hedef > a.alev ? 5 : 1.6));
  if (a.bos > 200) { a.yanik = false; a.cira = 0; }
  return a.isi < 0.2 ? 0 : sin(a.isi * 1.1, 0, 1.2) + Math.max(0, a.alev - 0.9) * 0.6;
}

export function atesCiz(kok, Y) {
  const DIL = 11, yer = [], kose = [], tur = []; const ix = [];
  for (let i = 0; i < DIL; i++) { const x = -0.21 + 0.42 * i / (DIL - 1), z = ((i * 7) % 5 - 2) * 0.04, f = (i * 0.377) % 1; for (const [a, c] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { yer.push(x, 0, z); kose.push(a, c); tur.push(f); } ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3)); g.setAttribute('kose', new THREE.Float32BufferAttribute(kose, 2)); g.setAttribute('tur', new THREE.Float32BufferAttribute(tur, 1)); g.setIndex(ix);
  const U = { t: { value: 0 }, alev: { value: 0 }, hava: { value: 0 } };
  const alev = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide,
    vertexShader: `attribute vec2 kose; attribute float tur; uniform float t, alev, hava; varying vec2 k; varying float f;
      void main() { k = kose; f = tur; float boy = (0.1 + 0.3 * alev) * (0.65 + 0.5 * fract(tur * 7.3)) * (0.82 + 0.18 * sin(t * (7.0 + tur * 5.0) + tur * 40.0)) * smoothstep(0.02, 0.3, alev);
        vec3 p = position; p.y += kose.y * boy; p.z += kose.y * kose.y * boy * (0.25 + hava * 0.9); p.x += sin(t * 6.0 + tur * 30.0) * 0.02 * kose.y;
        vec4 m = modelViewMatrix * vec4(p, 1.0); m.x += kose.x * (0.035 + 0.03 * min(alev, 1.2)); gl_Position = projectionMatrix * m; }`,
    fragmentShader: `uniform float t, alev; varying vec2 k; varying float f;
      float z(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3.0 - 2.0 * u); vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1, 0), vec2(127.1, 311.7)), dot(i + vec2(0, 1), vec2(127.1, 311.7)), dot(i + 1.0, vec2(127.1, 311.7)))) * 43758.5); return mix(mix(h.x, h.y, u.x), mix(h.z, h.w, u.x), u.y); }
      void main() { float n = z(vec2(k.x * 1.6 + f * 50.0, k.y * 3.0 - t * 3.4)) * 0.65 + z(vec2(k.x * 3.4 + f * 90.0, k.y * 6.0 - t * 6.0)) * 0.35;
        float en = (1.0 - k.y) * (0.55 + 0.45 * smoothstep(0.0, 0.18, k.y)), x = abs(k.x + (n - 0.5) * 0.9 * k.y); float a = smoothstep(en, en * 0.35, x) * smoothstep(0.02, 0.3, 1.15 - k.y - n * 0.75);
        float ic = smoothstep(0.0, 0.8, a) * (1.0 - k.y); vec3 r = mix(vec3(1.0, 0.24, 0.03), vec3(1.0, 0.72, 0.22), ic); r = mix(r, vec3(0.25, 0.35, 0.9), 0.35 * smoothstep(0.12, 0.0, k.y));
        a *= min(1.0, alev * 2.2) * 0.72; if (a < 0.01) discard; gl_FragColor = vec4(r * a, a * 0.62); }` })); alev.position.y = Y - 0.09; alev.frustumCulled = false; alev.visible = false; alev.renderOrder = 7; kok.add(alev);
  // köz parıltısı
  const k = document.createElement('canvas'); k.width = k.height = 64; { const c = k.getContext('2d'), r = c.createRadialGradient(32, 32, 1, 32, 32, 32); r.addColorStop(0, 'rgba(255,150,60,.8)'); r.addColorStop(0.45, 'rgba(255,90,25,.25)'); r.addColorStop(1, 'rgba(255,60,10,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); }
  const isilti = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(k), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); isilti.position.y = Y; isilti.scale.set(0.8, 0.42, 1); isilti.visible = false; isilti.renderOrder = 6; kok.add(isilti);
  // kıvılcım
  const N = 26, ky = new Float32Array(N * 3).map(() => Math.random()), kg = new THREE.BufferGeometry(); kg.setAttribute('position', new THREE.BufferAttribute(ky, 3)); const KU = { t: U.t, guc: { value: 0 }, hava: U.hava };
  const kiv = new THREE.Points(kg, new THREE.ShaderMaterial({ uniforms: KU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float t, guc, hava; varying float a; void main() { float f = fract(t * (0.5 + position.z * 0.6) + position.x * 9.0), v = position.y; vec3 p = vec3((position.x - 0.5) * 0.4 + sin(t * 3.0 + v * 40.0) * 0.05 * f, f * (0.35 + v * 0.55), (v - 0.5) * 0.15 + f * f * (0.15 + hava * 0.6));
      a = step(fract(v * 17.0), guc) * (1.0 - f); vec4 m = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = clamp(9.0 / max(0.4, -m.z), 1.5, 9.0); }`,
    fragmentShader: 'varying float a; void main() { float d = 1.0 - smoothstep(0.2, 0.5, length(gl_PointCoord - 0.5)); if (a * d < 0.02) discard; gl_FragColor = vec4(vec3(1.0, 0.55, 0.18) * a * d, a * d); }' })); kiv.position.y = Y - 0.06; kiv.frustumCulled = false; kiv.visible = false; kiv.renderOrder = 7; kok.add(kiv);
  return (t, a, yakin, sade) => {
    U.t.value = t % 600; U.alev.value = a.alev; U.hava.value = a.hava; alev.visible = yakin && a.alev > 0.03;
    isilti.visible = yakin && a.isi > 0.1; isilti.material.opacity = sin(a.isi * 0.4 + a.alev * 0.35, 0, 0.85) * (0.9 + 0.1 * Math.sin(t * 9));
    KU.guc.value = sin(a.hava * 1.2 + a.parla * 0.8 + (a.alev > 0.3 ? 0.15 : 0), 0, 1); kiv.visible = yakin && !sade && KU.guc.value > 0.05;
  };
}
