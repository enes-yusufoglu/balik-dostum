// Yağmur tenteleri: üst güvertenin kıç kenarındaki makaradan masanın üstüne açılan körüklü tente ve mangalın küçük siperi. Kenarlardan su damlar.
import * as THREE from 'three';
import { usta } from './filo.js';
import { UST, ustYari, kupeste, genislik, KIC } from './tekne.js';
export const ACIK = { o: 0 }; // 0: sarılı, 1: açık; kamış çarpması okur
const X = 1.42, Z0 = UST.son + 0.1, Y0 = 2.6, L = 3.5, DUS = 0.34, G = 0.2; // yarı en, makara yeri, açık boy, uçtaki alçalma
export const tenteKot = (z) => Y0 - DUS * (z - Z0) / L; // açıkken bezin yüksekliği
export const tenteVar = (x, z, p = 0) => ACIK.o > 0.05 && Math.abs(x) < X + p && z > Z0 - p && z < Z0 + L * ACIK.o + p;
const yum = (v) => v * v * (3 - 2 * v);
function bezDoku() {
  const k = document.createElement('canvas'); k.width = 256; k.height = 64; const c = k.getContext('2d');
  for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#efe9da' : '#23456e'; c.fillRect(i * 32, 0, 32, 64); }
  c.globalAlpha = 0.06; for (let i = 0; i < 64; i += 2) { c.fillStyle = i % 4 ? '#000' : '#fff'; c.fillRect(0, i, 256, 1); }
  const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
export function tenteKur({ tekne, mangal, ses }) {
  const kok = new THREE.Group(); kok.name = 'tente'; tekne.add(kok);
  const mal = new THREE.MeshLambertMaterial({ map: bezDoku(), side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0 }), metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.4 });
  mal.emissiveMap = mal.map; // bez ışığı geçirir: altı zifiri olmaz
  const NX = 10, NZ = 9, g = new THREE.PlaneGeometry(1, 1, NX, NZ), p = g.attributes.position; // son sıra: öndeki sarkan etek
  const bez = new THREE.Mesh(g, mal); bez.frustumCulled = false; kok.add(bez);
  { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 1.5); }
  const parca = (f) => { const u = usta(); f(u); const m = new THREE.Mesh(u.bitir(), metal); kok.add(m); return m; };
  parca((u) => { u.boru([-X - 0.06, Y0, Z0], [X + 0.06, Y0, Z0], 12, 0.055, '#e9e5da'); for (const x of [-X - 0.06, X + 0.06]) u.kutu(0.03, 0.14, 0.13, '#4b5258', x, Y0, Z0); });
  const cubuk = parca((u) => u.boru([-X - 0.02, 0, 0], [X + 0.02, 0, 0], 10, 0.024, '#d9dcdd'));
  const KOL = L / 2 + 0.03, kollar = [-1, 1].map((y) => [0, 1].map(() => { const m = parca((u) => { u.boru([0, 0, 0], [0, 0, KOL], 8, 0.017, '#b9bec2'); u.kutu(0.05, 0.05, 0.05, '#4b5258', 0, 0, 0); }); m.userData.y = y; return m; }));
  // mangal siperi: borunun ucunda iki kanat, kuruyken aşağı katlı durur
  const siper = new THREE.Group(), sx = mangal.x, sz = mangal.z, SY = kupeste(sz) + 1.12; siper.position.set(sx, SY, sz); kok.add(siper);
  { const u = usta(); u.boru([-0.24, -1.14, 0.3], [-0.24, 0.0, 0.3], 8, 0.013, '#b9bec2'); u.boru([0, 0, 0.36], [0, 0, -0.34], 8, 0.012, '#b9bec2'); u.boru([-0.24, 0, 0.3], [0, 0, 0.3], 8, 0.011, '#b9bec2'); siper.add(new THREE.Mesh(u.bitir(), metal)); }
  const kanat = [-1, 1].map((y) => { const k = new THREE.PlaneGeometry(0.44, 0.7, 4, 1).rotateX(-Math.PI / 2).translate(y * 0.22, 0, 0), t = k.attributes.uv; for (let i = 0; i < t.count; i++) t.setXY(i, t.getY(i) * 0.5, t.getX(i)); const m = new THREE.Mesh(k, mal); siper.add(m); m.userData.y = y; return m; });
  // kenardan damlayan su
  const N = 44, dy = new Float32Array(N * 3).fill(-50), dv = new Float32Array(N), dalt = new Float32Array(N), dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dy, 3));
  const dk = document.createElement('canvas'); dk.width = dk.height = 32;
  { const c = dk.getContext('2d'), r = c.createLinearGradient(0, 2, 0, 30); r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.7, 'rgba(255,255,255,0.7)'); r.addColorStop(1, 'rgba(255,255,255,0.9)'); c.fillStyle = r; c.beginPath(); c.moveTo(16, 1); c.quadraticCurveTo(19, 22, 18, 27); c.arc(16, 27, 2, 0, Math.PI); c.quadraticCurveTo(13, 22, 16, 1); c.fill(); }
  const dm = new THREE.PointsMaterial({ color: 0xc9d8e0, size: 0.08, map: new THREE.CanvasTexture(dk), transparent: true, opacity: 0.8, depthWrite: false });
  dm.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 40.0);\n#include <logdepthbuf_vertex>'); };
  const damla = new THREE.Points(dg, dm); damla.frustumCulled = false; damla.visible = false; kok.add(damla);
  let o = 0, zaman = 0, cizik = -1, bos = 0, sayac = 0;
  function serbestDamla() {
    const i = dv.findIndex((v, n) => dy[n * 3 + 1] < -40); if (i < 0) return; let x, y, z; const r = Math.random();
    if (r < 0.45 && o > 0.9) { x = (Math.random() * 2 - 1) * X; z = Z0 + L * o + 0.02; y = tenteKot(z) - 0.15; }
    else if (r < 0.6 && o > 0.9) { x = (Math.random() < 0.5 ? -1 : 1) * 0.42 + sx; z = sz + (Math.random() - 0.5) * 0.66; y = SY - 0.14; }
    else { z = UST.son - Math.random() * 7.2; const y1 = Math.random() < 0.5 ? -1 : 1; x = y1 * (ustYari(z) + 0.05); y = UST.y - 0.24; }
    dy.set([x, y, z], i * 3); dv[i] = 0; dalt[i] = Math.abs(x) > genislik(z) - 0.12 ? -0.4 : z > KIC - 1.2 && x < -1.2 ? kupeste(z) : G;
  }
  return {
    kok, acik: () => o,
    guncelle(dt, { yagmur, islak, ruz, yakin, isik }) { mal.emissiveIntensity = 0.17 * isik;
      const hedef = yagmur > (o > 0.5 ? 0.04 : 0.1) || (o > 0.5 && islak > 0.25) ? 1 : 0, once = o;
      o = hedef > o ? Math.min(1, o + dt / 7) : Math.max(0, o - dt / 7); zaman += dt; let bitti = false;
      if (o !== once) { if (yakin && (sayac += dt) > 0.28) { sayac = 0; ses?.(); } bitti = o === 1 || o === 0; }
      if (o !== once || cizik < 0 || (o > 0 && (bos += dt) > 0.05)) {
        bos = 0; cizik = 1; const e = yum(o), B = L * e; ACIK.o = e; bez.visible = e > 0.01; const uv = g.attributes.uv, v0 = (1 - e) * 1.75;
        for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
          const n = j * (NX + 1) + i, u = i / NX, v = Math.min(1, j / (NZ - 1)), etek = j === NZ, z = B * v, sark = Math.sin(v * Math.PI) * 0.05 * e;
          const dal = Math.sin(zaman * 5.2 + u * 7 + v * 5) * 0.012 * (0.4 + ruz * 1.6) * Math.sin(v * Math.PI);
          p.setXYZ(n, (u * 2 - 1) * X, Y0 + 0.05 - (DUS + 0.03) * z / L - sark + dal - (etek ? 0.15 : 0), Z0 + z + (etek ? 0.03 + Math.sin(zaman * 4 + u * 9) * 0.02 * (0.3 + ruz) : 0));
          uv.setY(n, v0 + z / 2 + (etek ? 0.08 : 0));
        }
        p.needsUpdate = uv.needsUpdate = true; g.computeVertexNormals();
        const uz = Math.max(0.09, B), uy = Y0 - DUS * uz / L; cubuk.position.set(0, uy, Z0 + uz);
        for (const [y, k] of [[-1, kollar[0]], [1, kollar[1]]]) { // omuz makarada, el çubukta; dirsek içe kırılır
          const ax = y * (X - 0.12), yy = Y0 - 0.075 - (y > 0 ? 0.035 : 0), by = uy - 0.03 - (y > 0 ? 0.02 : 0), yar = uz / 2, ic = Math.sqrt(Math.max(0, KOL * KOL - yar * yar)), ex = ax - y * ic, ez = Z0 + yar, ey = (yy + by) / 2;
          k[0].position.set(ax, yy, Z0); k[0].lookAt(k[0].parent.localToWorld(new THREE.Vector3(ex, ey, ez))); k[1].position.set(ex, ey, ez); k[1].lookAt(k[1].parent.localToWorld(new THREE.Vector3(ax, by, Z0 + uz)));
        }
        for (const k of kanat) { k.rotation.z = -k.userData.y * (1.45 - 1.08 * e); k.scale.x = 0.12 + 0.88 * e; } // kuruyken sırta sarılı durur, ateşin üstünü kapatmaz
      }
      // damlalar
      if (yakin && islak > 0.05) { damla.visible = true; if (Math.random() < dt * (4 + yagmur * 60) * islak) serbestDamla(); } else if (!yakin) damla.visible = false;
      if (damla.visible) { let var_ = false; for (let i = 0; i < N; i++) { if (dy[i * 3 + 1] < -40) continue; var_ = true; dv[i] += 9.8 * dt; dy[i * 3 + 1] -= dv[i] * dt; if (dy[i * 3 + 1] < dalt[i]) dy[i * 3 + 1] = -50; } dg.attributes.position.needsUpdate = true; if (!var_ && islak <= 0.05) damla.visible = false; }
      return bitti;
    },
  };
}
