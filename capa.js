// Demir: baştaki ırgat döner, çapa zinciriyle yavaşça iner ya da sarılır. s = verilen zincir (m), 0 = yerinde.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { kupeste, BAS } from './tekne.js';

export const IRGAT = { x: 0, z: -8.2 };
const AX = 0.26, U = kupeste(BAS), AGIZ = [U + 0.02, -9.24], SU = AGIZ[0] - 0.78; // SU: çapanın suya değdiği zincir boyu
const BAKLA = 0.075, GORUNEN = 1.3, ENCOK = 64;
export const capa = { s: 0, h: 0, asagi: null, tutuyor: true };
let ag = null, son = -1;

const sinir = (x, a, b) => Math.max(a, Math.min(b, x));
// asagi: demir atılı mı; derin: çapanın altındaki su. Dönen: bu adımda olan ('su', 'dip', 'yerinde' ya da null)
export function capaAdim(dt, asagi, derin) {
  const son_ = SU + Math.max(1, derin), once = capa.s;
  if (capa.asagi === null) { capa.asagi = asagi; capa.s = asagi ? son_ : 0; }
  if (capa.asagi !== asagi) { capa.asagi = asagi; capa.h = asagi ? 1 : -1; }
  let ne = null;
  if (capa.h) { // suyun üstünde ağır ağır; suyun içinde derinlik ne olursa olsun 5-6 saniye
    const hiz = capa.s < SU + 0.4 ? 0.62 : Math.max(0.9, derin / (capa.h > 0 ? 4.5 : 5.5));
    capa.s = sinir(capa.s + capa.h * hiz * dt, 0, son_);
    if ((once < SU) !== (capa.s < SU)) ne = 'su';
    if (capa.h > 0 ? capa.s >= son_ : capa.s <= 0) { capa.h = 0; ne = asagi ? 'dip' : 'yerinde'; }
  } else capa.s = asagi ? son_ : 0;
  capa.tutuyor = asagi ? capa.h === 0 : capa.s > SU + derin * 0.8;
  if (ag && son !== capa.s) ciz(son = capa.s);
  return ne;
}

// kollu gemi demiri: anele, çipo, beden, iki kol ve tırnaklar; asılı dururken kolları başa paralel
function demirGeo() {
  const boru = (n, k, d = 14) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n.map((p) => new THREE.Vector3(...p))), d, k, 7), kol = [];
  for (let i = 0; i <= 8; i++) { const a = -1.15 + i / 8 * 2.3; kol.push([Math.sin(a) * 0.27, -0.5 - Math.cos(a) * 0.27, 0]); }
  const l = [new THREE.TorusGeometry(0.045, 0.012, 7, 14).translate(0, -0.03, 0), new THREE.CylinderGeometry(0.02, 0.034, 0.68, 9).translate(0, -0.41, 0), new THREE.CylinderGeometry(0.016, 0.016, 0.42, 8).rotateX(Math.PI / 2).translate(0, -0.13, 0), boru(kol, 0.027, 18)];
  for (const z of [-0.21, 0.21]) l.push(new THREE.SphereGeometry(0.028, 8, 6).translate(0, -0.13, z));
  for (const y of [-1, 1]) l.push(new THREE.ConeGeometry(0.075, 0.17, 4).scale(1, 1, 0.45).rotateZ(-y * 0.35).translate(y * 0.262, -0.37, 0));
  return mergeGeometries(l.map((g) => { const n = g.index ? g.toNonIndexed() : g; return n; }));
}

export function capaBagla(sahne) { // teknenin modelinden çapa ve tambur ayrılır, kendi dönme noktalarına alınır
  const c = sahne.getObjectByName('capa'), t = sahne.getObjectByName('irgat');
  if (!c || !t) return;
  const merkez = (m, x, y, z) => { m.geometry.translate(-x, -y, -z); m.geometry.computeBoundingSphere(); m.position.set(x, y, z); m.rotation.order = 'YXZ'; };
  c.geometry.dispose(); c.geometry = demirGeo(); c.position.set(AX, AGIZ[0], AGIZ[1]); c.material = new THREE.MeshStandardMaterial({ color: 0x8d979c, roughness: 0.45, metalness: 0.6 });
  merkez(t, 0, 0.42, IRGAT.z);
  const bakla = new THREE.TorusGeometry(0.034, 0.0095, 5, 8).scale(1, 1.4, 1), zincir = new THREE.InstancedMesh(bakla, new THREE.MeshStandardMaterial({ color: 0x9aa3a8, roughness: 0.42, metalness: 0.75 }), ENCOK);
  zincir.frustumCulled = false; zincir.castShadow = false; sahne.add(zincir);
  ag = { c, t, zincir }; son = -1; ciz(capa.s);
}

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), D = new THREE.Vector3(), BIR = new THREE.Vector3(1, 1, 1);
const TAMBUR = new THREE.Vector3(0.05, 0.53, -8.2), KENAR = new THREE.Vector3(AX, U + 0.12, -8.75), AGZI = new THREE.Vector3(AX, AGIZ[0] + 0.06, AGIZ[1]);
function ciz(s) {
  const y = AGIZ[0] - s, z = AGIZ[1];
  ag.c.position.y = y; ag.c.visible = y > -4;
  ag.t.rotation.x = -s / 0.1;
  // zincir: tamburdan küpeşteye, makaradan aşağı; baklalar zincirle birlikte yürür
  const uc = new THREE.Vector3(AX, Math.max(y, -GORUNEN), z), yol = [TAMBUR, KENAR, AGZI, uc];
  let n = 0, tasan = (s % (BAKLA * 2)), no = 0;
  for (let i = 0; i + 1 < yol.length; i++) {
    const a = yol[i], b = yol[i + 1]; D.subVectors(b, a); const boy = D.length(); if (boy < 1e-4) continue; D.divideScalar(boy); Q.setFromUnitVectors(Y, D);
    for (; tasan <= boy && n < ENCOK; tasan += BAKLA, no++) ag.zincir.setMatrixAt(n++, M.compose(P.copy(a).addScaledVector(D, tasan), no % 2 ? Q.clone().multiply(Q2) : Q, BIR));
    tasan -= boy;
  }
  ag.zincir.count = n; ag.zincir.instanceMatrix.needsUpdate = true;
}
