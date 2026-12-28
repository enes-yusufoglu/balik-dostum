// Yağmurda ıslanan yüzeyler: üstü açık yerler koyulaşır, göğü yansıtır; yağmur dinince ağır ağır kurur. Örtülü yer (çatı, tente altı) kuru kalır.
import * as THREE from 'three';
export const ALAN = [-26, 26, -12, 40], UST = 12, BOY = 13; // çatı haritası: x, z sınırları; üstten bakılır
export const CATI = `
#include <packing>
  uniform sampler2D harita; uniform vec4 alan;
  float cati(vec2 k) { vec2 u = vec2((k.x - alan.x) / (alan.y - alan.x), (alan.w - k.y) / (alan.w - alan.z)); return u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0 ? -9.0 : ${UST.toFixed(1)} - unpackRGBAToDepth(texture2D(harita, u)) * ${BOY.toFixed(1)}; }`;
// islak: 0-1; ters: şimdiki dünya yerinden haritanın çizildiği andaki yere (tekne sallanır)
export const U = { islak: { value: 0 }, harita: { value: null }, alan: { value: new THREE.Vector4(...ALAN) }, gok: { value: new THREE.Color(0xaebcc6) }, ters: { value: new THREE.Matrix4() }, islakT: { value: 0 } };
function islat(s) {
  if (!s.fragmentShader.includes('#include <opaque_fragment>') || !s.vertexShader.includes('#include <project_vertex>')) return;
  Object.assign(s.uniforms, { islak: U.islak, harita: U.harita, alan: U.alan, gok: U.gok, ters: U.ters, islakT: U.islakT });
  s.vertexShader = 'varying vec3 vIsl;\n' + s.vertexShader.replace('#include <project_vertex>', `vec4 islP = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      islP = instanceMatrix * islP;
    #endif
    vIsl = (modelMatrix * islP).xyz;
    #include <project_vertex>`);
  s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_pars_fragment>', '#include <clipping_planes_pars_fragment>\nvarying vec3 vIsl; uniform float islak, islakT; uniform vec3 gok; uniform mat4 ters;\n' + CATI.replace('#include <packing>', s.fragmentShader.includes('#include <packing>') ? '' : '#include <packing>'))
    .replace('#include <opaque_fragment>', `#ifndef USE_SKINNING
    if (islak > 0.004 && vViewPosition.z > 48.0) { if (vIsl.y > 0.08) outgoingLight *= 1.0 - 0.2 * islak; } // uzak: yalnız koyulaşır, benek yok
    else if (islak > 0.004) {
      bool tek = abs(vIsl.x) < 3.5 && abs(vIsl.z) < 10.4; vec3 q = tek ? (ters * vec4(vIsl, 1.0)).xyz : vIsl;
      if (tek || q.y > 0.08) {
        vec3 yon = inverseTransformDirection(normal, viewMatrix); float up = clamp(yon.y, 0.0, 1.0);
        vec2 k = q.xz + yon.xz * 0.07;
        float acik = smoothstep(-0.22, -0.1, q.y - cati(k));
        float ben = 0.5 + 0.25 * sin(q.x * 5.1 + sin(q.z * 2.3) * 1.7) + 0.25 * sin(q.z * 3.7 + sin(q.x * 3.1) * 1.3);
        ben = mix(ben, 0.5, smoothstep(14.0, 40.0, vViewPosition.z)); float w = (1.0 - smoothstep(30.0, 48.0, vViewPosition.z) * 0.5) * acik * smoothstep(0.0, 0.55, islak * 1.55 - ben * 0.55) * mix(0.5 + 0.18 * sin((q.x + q.z) * 19.0 + sin(q.y * 3.0) * 0.6) * sin((q.x + q.z) * 7.3), 1.0, up);
        float f = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.4), gol = up * smoothstep(0.52, 0.86, ben), kip = 0.92 + 0.08 * sin(q.x * 41.0 + islakT * 1.7) * sin(q.z * 37.0 - islakT);
        vec3 koyu = outgoingLight * mix(vec3(1.0), vec3(0.62, 0.55, 0.49), w); koyu *= 1.0 - 0.18 * w * gol;
        outgoingLight = koyu + gok * w * kip * (0.015 + (0.42 + 0.7 * gol) * f) * (0.25 + 0.75 * up);
      }
    }
    #endif
    #include <opaque_fragment>`);
}
THREE.MeshLambertMaterial.prototype.onBeforeCompile = islat; THREE.MeshStandardMaterial.prototype.onBeforeCompile = islat;
