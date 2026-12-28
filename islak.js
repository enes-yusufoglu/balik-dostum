// Yağmurda ıslanan yüzeyler: üstü açık yerler koyulaşır, göğü yansıtır; yağmur dinince ağır ağır kurur. Örtülü yer (çatı, tente altı) kuru kalır.
import * as THREE from 'three';
export const ALAN = [-26, 26, -12, 40], UST = 12, BOY = 13; // çatı haritası: x, z sınırları; üstten bakılır
export const CATI = `
#include <packing>
  uniform sampler2D harita; uniform vec4 alan;
  float cati(vec2 k) { vec2 u = vec2((k.x - alan.x) / (alan.y - alan.x), (alan.w - k.y) / (alan.w - alan.z)); return u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0 ? -9.0 : ${UST.toFixed(1)} - unpackRGBAToDepth(texture2D(harita, u)) * ${BOY.toFixed(1)}; }`;
// islak: 0-1; ters: şimdiki dünya yerinden haritanın çizildiği andaki yere (tekne sallanır)
export const U = { islak: { value: 0 }, harita: { value: null }, alan: { value: new THREE.Vector4(...ALAN) }, gok: { value: new THREE.Color(0xaebcc6) }, ters: { value: new THREE.Matrix4() }, islakT: { value: 0 }, yag: { value: 0 } };
const GUR = `float isH(vec2 p) { vec3 a = fract(vec3(p.xyx) * 0.1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
float isG(vec2 p) { vec2 i = floor(p), k = fract(p); k = k * k * (3.0 - 2.0 * k); return mix(mix(isH(i), isH(i + vec2(1.0, 0.0)), k.x), mix(isH(i + vec2(0.0, 1.0)), isH(i + vec2(1.0, 1.0)), k.x), k.y); }
`;
// üstü açık mı: dört komşu yumuşatılır. Teknede yalnız çatı ve tente örter; sandalye, insan altında köşeli kuru yer kalmaz
const ORTU = `
float ortu1(vec2 k, float y, bool tek) { float c = cati(k); return tek && y > -0.05 && c < 2.15 ? 1.0 : smoothstep(-0.22, -0.1, y - c); }
float ortu(vec2 k, float y, bool tek) { float a = (alan.y - alan.x) / 256.0; vec2 g = (k - alan.xz) / a - 0.5, i = floor(g), f = g - i; i = (i + 0.5) * a + alan.xz;
  return mix(mix(ortu1(i, y, tek), ortu1(i + vec2(a, 0.0), y, tek), f.x), mix(ortu1(i + vec2(0.0, a), y, tek), ortu1(i + vec2(a), y, tek), f.x), f.y); }
`;
// hafif kademede (30 kare sınırlı telefon) ıslaklık hiç eklenmez: ekran kartı programları kısa kalır, çabuk derlenir
export const kuru = { v: false };
function islat(s) {
  if (kuru.v || !s.fragmentShader.includes('#include <opaque_fragment>') || !s.vertexShader.includes('#include <project_vertex>')) return;
  Object.assign(s.uniforms, { islak: { get value() { return kuru.v ? 0 : U.islak.value; } }, harita: U.harita, alan: U.alan, gok: U.gok, ters: U.ters, islakT: U.islakT, yagU: U.yag });
  s.vertexShader = 'varying vec3 vIsl;\n' + s.vertexShader.replace('#include <project_vertex>', `vec4 islP = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      islP = instanceMatrix * islP;
    #endif
    vIsl = (modelMatrix * islP).xyz;
    #include <project_vertex>`);
  s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_pars_fragment>', '#include <clipping_planes_pars_fragment>\nvarying vec3 vIsl; uniform float islak, islakT, yagU; uniform vec3 gok; uniform mat4 ters;\n' + GUR + CATI.replace('#include <packing>', s.fragmentShader.includes('#include <packing>') ? '' : '#include <packing>') + ORTU)
    .replace('#include <opaque_fragment>', `#ifndef USE_SKINNING
    if (islak > 0.004 && vViewPosition.z > 48.0) { if (vIsl.y > 0.08) outgoingLight *= 1.0 - 0.2 * islak; } // uzak: yalnız koyulaşır, benek yok
    else if (islak > 0.004) {
      bool tek = abs(vIsl.x) < 3.5 && abs(vIsl.z) < 10.4; vec3 q = tek ? (ters * vec4(vIsl, 1.0)).xyz : vIsl;
      if (tek || q.y > 0.08) {
        vec3 yon = inverseTransformDirection(normal, viewMatrix); float up = clamp(yon.y, 0.0, 1.0);
        float acik = ortu(q.xz + yon.xz * 0.07, q.y, tek);
        vec2 gp = mat2(0.82, 0.57, -0.57, 0.82) * vec2(q.x, q.z * 0.8) + 40.0; // eksene oturmaz: kare kare görünmez
        float ben = isG(gp * 0.95) * 0.62 + isG(gp * 2.7) * 0.26 + isG(gp * 7.0) * 0.12;
        ben = mix(ben, 0.5, smoothstep(14.0, 40.0, vViewPosition.z)); float w = (1.0 - smoothstep(30.0, 48.0, vViewPosition.z) * 0.5) * acik * smoothstep(0.0, 0.55, islak * 1.55 - ben * 0.55) * mix(0.5 + 0.18 * sin((q.x + q.z) * 19.0 + sin(q.y * 3.0) * 0.6) * sin((q.x + q.z) * 7.3), 1.0, up);
        float f = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.4), esik = mix(0.8, 0.56, islak), gol = smoothstep(0.9, 0.96, up) * smoothstep(esik, esik + 0.035, ben) * acik;
        vec3 koyu = outgoingLight * mix(vec3(1.0), vec3(0.62, 0.55, 0.49), w);
        outgoingLight = koyu + gok * w * (0.01 + 0.3 * f) * (0.25 + 0.75 * up);
        if (gol > 0.01) { // birikinti: düz su yüzü, içinde göğün yansıması, yağarken açılan halkalar
          vec2 eg = vec2(sin(q.x * 9.0 + islakT * 1.1), sin(q.z * 8.0 - islakT)) * 0.006;
          if (yagU > 0.03 && vViewPosition.z < 12.0) for (int i = 0; i < 2; i++) {
            vec2 hp = q.xz * (i == 0 ? 4.3 : 6.1) + float(i) * 17.3 + 60.0, hc = floor(hp); float hz = isH(hc), dn = islakT * 0.4 + hz * 9.0, yas = fract(dn), on = step(isH(hc + floor(dn) * 3.1), yagU * 0.5);
            vec2 hd = fract(hp) - 0.5 - (vec2(hz, isH(hc + 5.0)) - 0.5) * 0.4; float m = length(hd), ha = (m - yas * 0.42) * 16.0;
            eg += hd / max(m, 0.02) * sin(ha * 2.2) * exp(-ha * ha) * (1.0 - yas) * on * 0.55;
          }
          vec3 bak = inverseTransformDirection(normalize(vViewPosition), viewMatrix), sn = normalize(vec3(eg.x, 1.0, eg.y)), yan = reflect(-bak, sn);
          float fr = 0.2 + 0.8 * pow(1.0 - clamp(dot(sn, bak), 0.0, 1.0), 2.6), kiyi = gol * (1.0 - gol) * 4.0;
          float cak = 1.0 + 0.35 * (isG(yan.xz * 3.0 + 9.0) - 0.5) + clamp((eg.x + eg.y) * 1.6, -0.5, 0.9); // bulutlu gök yansıması
          outgoingLight = mix(outgoingLight, mix(koyu * 0.72, gok * mix(1.1, 0.85, clamp(yan.y, 0.0, 1.0)) * cak, fr), gol) + gok * kiyi * 0.1;
        }
      }
    }
    #endif
    #include <opaque_fragment>`);
}
THREE.MeshLambertMaterial.prototype.customProgramCacheKey = THREE.MeshStandardMaterial.prototype.customProgramCacheKey = function () { return this.onBeforeCompile.toString() + (kuru.v ? 'kuru' : ''); };
THREE.MeshLambertMaterial.prototype.onBeforeCompile = islat; THREE.MeshStandardMaterial.prototype.onBeforeCompile = islat;
