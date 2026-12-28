// Pasarela: teknenin kendi iniş tahtası. Bağlanınca küpeşteden döner, uzar, rıhtıma oturur (kamaradan da açılıp kapanır: kara.kapali); halat çözülünce toplanıp bordaya yaslanır.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { kara } from './tekne.js';
import { salinim } from './deniz.js';
import { gicirti, irgat, dip } from './ses.js';

const SURE = 2.6, Z = 2.5, UZAMA = 0.42, RIHTIM = 0.83; // saniye, küpeştedeki yeri, sürgünün payı, rıhtımın üstü (dünya)
const kutu = (w, h, d, x, y, z, renk, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rz) g.rotateZ(rz); g.translate(x, y, z); const c = new THREE.Color(renk), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const TIK = [0xa8713c, 0x9c6733, 0xb07a44, 0xa26c38, 0xab7540], METAL = 0xb9c0c4;
// boyu +x, eni z: tik lataların iki yanında alüminyum kiriş, ayak kaymasın diye enine çıtalar
function tahta(boy, en, kalin) {
  const p = [], n = 5, w = en / n; for (let i = 0; i < n; i++) p.push(kutu(boy, kalin * 0.6, w - 0.008, boy / 2, 0, (i - 2) * w, TIK[i]));
  for (const s of [-1, 1]) p.push(kutu(boy, kalin * 1.5, 0.028, boy / 2, -0.004, s * (en / 2 + 0.014), METAL));
  for (let x = 0.12; x < boy - 0.04; x += 0.2) p.push(kutu(0.024, 0.014, en, x, kalin * 0.3 + 0.006, 0, 0x6b4423));
  return mergeGeometries(p);
}
function basamak(boy, en) { // eğik duran iki kiriş, üç basamak; -x yönünde aşağı iner (45 derece)
  const p = []; for (const s of [-1, 1]) p.push(kutu(boy, 0.075, 0.028, -boy / 2, -0.03, s * en / 2, METAL));
  for (const x of [0.2, 0.44, 0.68]) p.push(kutu(0.2, 0.03, en - 0.03, -x, 0.01, 0, TIK[Math.round(x * 5) % 5], -Math.PI / 4));
  return mergeGeometries(p);
}
const yum = (k) => { const u = Math.min(1, Math.max(0, k)); return u * u * (3 - 2 * u); };

export function pasarelKur(tekne) {
  const mlz = new THREE.MeshLambertMaterial({ vertexColors: true }), kok = new THREE.Group(); kok.name = 'pasarel';
  const ana = new THREE.Mesh(tahta(0.84, 0.5, 0.04), mlz), uc = new THREE.Mesh(tahta(0.8, 0.43, 0.026), mlz), ic = new THREE.Mesh(basamak(0.86, 0.48), mlz);
  for (const m of [ana, uc, ic]) { m.castShadow = m.receiveShadow = true; }
  ana.add(uc); kok.add(ana, ic); tekne.add(kok);
  const YATIK = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0))), acik = new THREE.Quaternion(), EKSEN = new THREE.Vector3(0, 0, 1);
  let k = null, son = 0, ses = -1;
  function koy() {
    const don = yum(k / 0.62), uza = yum((k - 0.45) / 0.35), in_ = yum((k - 0.75) / 0.25), x0 = 3.05, y0 = 0.85;
    const yer = RIHTIM - salinim.y - 3.85 * salinim.rz + Z * salinim.rx; // rıhtım teknenin eksenine göre iner çıkar: tahta sallanan teknede de rıhtımdan ayrılmaz
    acik.setFromAxisAngle(EKSEN, Math.atan2(yer + 0.02 - y0, 0.8) * in_ + 0.2 * (1 - in_));
    ana.quaternion.slerpQuaternions(YATIK, acik, don);
    ana.position.set(3.235 + (x0 - 3.235) * don, 0.5 + (y0 - 0.5) * yum(don * 1.8), Z);
    uc.position.set(0.05 + UZAMA * uza, -0.026, 0);
    const a = yum((k - 0.3) / 0.6); ic.position.set(2.95, 0.75, Z); ic.rotation.z = (Math.PI / 4) * a + (Math.PI / 2) * (1 - a); ic.scale.set(0.66 + 0.34 * a, 0.25 + 0.75 * a, 1);
    kara.gecit = k > 0.97; kara.gecitO = a;
  }
  return {
    kok, get k() { return k; },
    guncelle(t) {
      const dt = Math.min(0.1, Math.max(0, t - son)); son = t; const h = kara.acik && !kara.kapali ? 1 : 0;
      if (k === null) { k = h; koy(); return; } // oyuna bağlıyken giren onu inmiş bulur
      if (k === h && !h) return;
      if (k !== h) {
        const once = k; k = h ? Math.min(1, k + dt / SURE) : Math.max(0, k - dt / SURE);
        const n = Math.floor(k * 9); if (n !== ses) { ses = n; if (n % 4 === 0) gicirti(); else irgat(0.35, false); }
        if (h && once < 1 && k === 1) dip('kum', 0.8);
      }
      koy();
    },
  };
}
