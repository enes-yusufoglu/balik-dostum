// Kol ve bacak çözümü: el ya da ayak bileği verilen noktaya uzanır, dirsek ve diz kendiliğinden kırılır, bilek tutulan şeye göre döner.
import * as THREE from 'three';

export const AVUC = { S: new THREE.Vector3(0.026, -0.088, -0.012), D: new THREE.Vector3(-0.026, -0.088, -0.012) }; // tutulan şeyin geçtiği yer, el kemiğinde
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion();
const X = new THREE.Vector3(1, 0, 0), a = V(), b = V(), w = V(), e = V(), k = V(), v = V(), c = V(), r2 = V(), f2 = V(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), q1 = Q(), q2 = Q(), q3 = Q(), govQ = Q(), govP = V(), bos = Q();
const sinirla = (x, y, z) => Math.max(y, Math.min(z, x));

// A-B-C kemikleri: C, A'nın ebeveyn uzayındaki hedefe gider. kutup: eklemin baktığı yan; yon: dirsek +1, diz -1
export function ikiKemik(A, B, C, hedef, kutup, yon) {
  a.copy(B.position); b.copy(C.position); v.copy(hedef).sub(A.position);
  const la = a.length(), lb = b.length(), d = sinirla(v.length(), Math.abs(la - lb) + 0.03, (la + lb) * 0.997); v.normalize();
  B.quaternion.setFromAxisAngle(X, yon * Math.acos(sinirla((d * d - la * la - lb * lb) / (2 * la * lb), -1, 1)));
  w.copy(b).applyQuaternion(B.quaternion).add(a).normalize();
  e.copy(a).addScaledVector(w, -a.dot(w)); if (e.lengthSq() < 1e-7) e.set(0, 0, yon); e.normalize();
  k.copy(kutup).addScaledVector(v, -kutup.dot(v)).normalize();
  m1.makeBasis(w, e, c.crossVectors(w, e)); m2.makeBasis(v, k, c.crossVectors(v, k));
  A.quaternion.setFromRotationMatrix(m2.multiply(m1.transpose()));
}

// gövdenin o anki yeri: kol hedefleri kişinin kendi uzayında verilir
export function govdeAl(p) { govP.copy(p.govde.position).add(p.kalca.position); govQ.copy(p.govde.quaternion).invert(); }
export const govdeden = (p, x, y, z, c = V()) => c.set(x, y, z).applyQuaternion(p.govde.quaternion).add(p.govde.position).add(p.kalca.position); // gövdeye bağlı nokta, kişinin uzayında

const kutupS = new THREE.Vector3(-0.62, -1, 0.42), kutupD = new THREE.Vector3(0.62, -1, 0.42), hedefV = V(), elQ = Q(), avQ = Q(), tw = Q();
// yer: tutulan nokta, r: başparmağın baktığı yön (tutulan çubuğun ucu), f: el ayasının uzandığı yön
export function kolUzat(p, yan, yer, r, f, ac = 0) {
  const A = p['omuz' + yan], B = p['dirsek' + yan], C = p['el' + yan];
  r2.copy(r).normalize().applyQuaternion(govQ); f2.copy(f).applyQuaternion(govQ); f2.addScaledVector(r2, -f2.dot(r2)).normalize();
  m1.makeBasis(c.crossVectors(f2, r2), a.copy(f2).negate(), b.copy(r2).negate()); elQ.setFromRotationMatrix(m1);
  const ku = yan === 'S' ? kutupS : kutupD; ku.x = (yan === 'S' ? -1 : 1) * (0.62 + ac); avQ.copy(elQ);
  for (let tur = 0; tur < 3; tur++) { // bilek sınırda kalınca kol yeniden uzanır: avuç hep tuttuğu yerde
  hedefV.copy(yer).sub(govP).applyQuaternion(govQ).sub(c.copy(AVUC[yan]).applyQuaternion(avQ));
  ikiKemik(A, B, C, hedefV, ku, 1);
  q1.copy(A.quaternion).multiply(B.quaternion).invert().multiply(elQ); if (q1.w < 0) q1.set(-q1.x, -q1.y, -q1.z, -q1.w);
  // bileğin burulması ön kola dağılır, bükülmesi insan bileğinin sınırında durur
  a.copy(C.position).normalize(); const po = q1.x * a.x + q1.y * a.y + q1.z * a.z; tw.set(a.x * po, a.y * po, a.z * po, q1.w); if (tw.lengthSq() < 1e-6) tw.identity(); else tw.normalize();
  q3.copy(tw).invert(); q1.multiply(q3); // q1: bükülme, tw: burulma
  const aci = 2 * Math.acos(sinirla(Math.abs(q1.w), 0, 1)); if (aci > 1.05) q1.copy(q2.copy(bos).slerp(q1, 1.05 / aci));
  const bur = 2 * Math.acos(sinirla(Math.abs(tw.w), 0, 1)); if (bur > 1.75) tw.copy(q2.copy(bos).slerp(tw, 1.75 / bur));
  q2.copy(bos).slerp(tw, 0.55); B.quaternion.multiply(q2); C.quaternion.copy(q2.invert()).multiply(q1).multiply(tw);
  if (aci <= 1.05 && bur <= 1.75) break; avQ.copy(A.quaternion).multiply(B.quaternion).multiply(C.quaternion);
  }
}

// yürüyüş: bir tam çevrimde alınan yol (iki adım)
export const cevrimBoyu = (hiz) => sinirla(0.46 + 0.5 * hiz, 0.5, 1.35);
const kalP = V(), ayY = V(), dizK = V(), ayQ = Q(), E = new THREE.Euler(0, 0, 0, 'YXZ');
// bileğin yeri ve tabanın eğimi: yer: [x, z], kalk: yerden yükseklik, egim: + burun yukarı, don: ayağın dışa dönüklüğü
export function bacakKoy(p, yan, x, y, z, egim, don, kutupY = 0) {
  const A = p['uyluk' + yan], B = p['diz' + yan], C = p['ayak' + yan];
  kalP.copy(p.kalca.position); q3.copy(p.kalca.quaternion).invert(); ayY.set(x, y, z).sub(kalP).applyQuaternion(q3); dizK.set(-Math.sin(don), kutupY, -Math.cos(don)).applyQuaternion(q3);
  ikiKemik(A, B, C, ayY, dizK, -1);
  ayQ.setFromEuler(E.set(egim, don, 0, 'YXZ')).premultiply(q3);
  C.quaternion.copy(q1.copy(A.quaternion).multiply(B.quaternion).invert()).multiply(ayQ);
}
// u: çevrimdeki yer 0..1 -> [ileri (yarım adım birimi), kalkış, eğim]; basan ayak yerde geriye kayar, öbürü havadan öne geçer
const D = [0, 0, 0];
export function adimEgrisi(u) {
  u -= Math.floor(u);
  if (u < 0.6) { const s = u / 0.6, t = Math.max(0, (s - 0.62) / 0.38); D[0] = 1 - 2 * s; D[2] = s < 0.18 ? 0.26 * (1 - s / 0.18) : -0.62 * t * t; D[1] = D[2] < 0 ? -D[2] * 0.125 : D[2] * 0.045; }
  else { const s = (u - 0.6) / 0.4, y = s * s * (3 - 2 * s); D[0] = -1 + 2 * y; D[2] = -0.62 * Math.max(0, 1 - s * 1.9) + 0.26 * Math.max(0, s * 2 - 1); D[1] = 0.0775 * (1 - s) * (1 - s) + 0.0117 * s * s + 0.075 * Math.sin(Math.PI * s); }
  return D;
}
