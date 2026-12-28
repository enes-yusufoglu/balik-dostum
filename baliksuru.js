// Suda yüzen balıklar: aynı türün hepsi tek çizimde. Gövde ekran kartında kıvrılır, işlemci tek tek uğraşmaz.
// Oltaya gelen, sıçrayan, elde duran balık ayrıntılı modelle çizilir (balik.js).
import * as THREE from 'three';
import { atlas, sekil, iste } from './balikyigin.js';

const CAP = 48, GOVDE = 840; // sekil(): ilk 840 köşe gövde, gerisi yüzgeç
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YZX'), V = new THREE.Vector3(), S = new THREE.Vector3();
function isle(s) {
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 hal; varying vec2 vHal;`).replace('#include <begin_vertex>', `#include <begin_vertex>
{ float g = abs(hal.w), u = hal.w < 0. ? max(0., .48 - position.x) * .11 : pow(max(0., .45 - position.x), 2.) * .15;
transformed.z += sin(hal.z + position.x * (hal.w < 0. ? 9. : 6.)) * g * u; vHal = hal.xy; }`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec2 vHal;`).replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.a *= vHal.x;`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance = mix(vec3(.007, .0091, .0097), vec3(.62, .745, .82), vHal.y * .45);`);
}
const malzeme = {};
const malzemeAl = (sade) => malzeme[sade ? 1 : 0] ??= Object.assign(new (sade ? THREE.MeshLambertMaterial : THREE.MeshStandardMaterial)({ map: atlas(), vertexColors: true, transparent: true, depthWrite: false, ...(sade ? {} : { roughness: 0.36, metalness: 0.3 }) }), { onBeforeCompile: isle, customProgramCacheKey: () => 'suru' + (sade ? 1 : 0) });

// tekneye binerken önceden derlenecek örnek
export const suruOrnek = () => [true, false].map((sade) => { const g = new THREE.PlaneGeometry(1, 1); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12), 3)); g.setAttribute('hal', new THREE.InstancedBufferAttribute(new Float32Array(4), 4)); return new THREE.InstancedMesh(g, malzemeAl(sade), 1); });

export function suruKur(sahne) {
  const turler = new Map();
  function ag(id) {
    let a = turler.get(id); if (a) return a;
    const k = sekil(id), g = new THREE.BufferGeometry(), ix = [...k.index.array];
    for (let i = GOVDE; i < k.index.count; i += 3) ix.push(k.index.array[i], k.index.array[i + 2], k.index.array[i + 1]); // yüzgeç iki yandan görünür
    for (const n of ['position', 'normal', 'uv', 'color']) g.setAttribute(n, k.attributes[n]);
    g.setIndex(ix); const hal = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4); hal.setUsage(THREE.DynamicDrawUsage); g.setAttribute('hal', hal);
    const m = new THREE.InstancedMesh(g, malzemeAl(true), CAP); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.frustumCulled = false; m.count = 0; m.visible = false; m.layers.mask = 2; m.name = 'suru'; sahne.add(m); iste(id); // 2: suyun aynasında görünmez
    turler.set(id, a = { m, hal }); return a;
  }
  return {
    basla() { for (const a of turler.values()) a.m.count = 0; },
    ekle(id, x, y, z, boy, aci, yunus, yatis, saydam, parlak, faz, guc) {
      const a = ag(id), n = a.m.count; if (n >= CAP) return; a.m.count++;
      E.set(yatis, aci, yunus); a.m.setMatrixAt(n, M4.compose(V.set(x, y, z), Q.setFromEuler(E), S.setScalar(boy))); a.hal.setXYZW(n, saydam, parlak, faz, guc);
    },
    bitir(sade) { for (const a of turler.values()) { a.m.visible = a.m.count > 0; if (!a.m.visible) continue; a.m.material = malzemeAl(sade); a.m.instanceMatrix.needsUpdate = true; a.hal.needsUpdate = true; } },
  };
}
