// Demirdeki tekne. Tek demirde (baştan) tekne ağır ağır döner, başını akıntıya verip hafif salınır, bir iki metre geriye oturur.
// Çift demirde (biri de kıçtan) olduğu gibi durur. Hesabı odada tekneyi yöneten yapar, ötekilere tekne haberiyle gider.
import * as THREE from 'three';
import { kupeste, KIC } from './tekne.js';

const sinirla = (v, a, b) => Math.min(b, Math.max(a, v)), aci = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const BASI = Math.PI / 2; // akıntı ve rüzgâr dünyada doğuya gider: baş batıya bakınca su önden gelir
const EN_COK = 0.035; // saniyede en çok 2 derece

export function demirleKur({ tekne, model, oynat, guc, oltada }) {
  let tur = 0, cift = false, yer = null, w = 0, t = 0, dur = 0, inen = 0, halat = null;
  function halatKur() { // kıçtaki demirin halatı
    const a = new THREE.Vector3(1.9, kupeste(KIC - 0.3) - 0.05, KIC - 0.1), b = new THREE.Vector3(1.9, -1.6, KIC + 5), yol = new THREE.QuadraticBezierCurve3(a, new THREE.Vector3(1.9, 0.75, KIC + 2.2), b);
    halat = new THREE.Mesh(new THREE.TubeGeometry(yol, 10, 0.02, 5), new THREE.MeshStandardMaterial({ color: 0xcfc4a4, roughness: 0.9 })); halat.name = 'kicDemir'; model.add(halat);
  }
  return {
    get cift() { return cift; },
    ver(v) { cift = !!v; if (yer) yer.h = tekne.h; },
    haber: () => ({ ne: 'sefer', t: 'cift', c: cift ? 1 : 0 }),
    // tutuyor: demir dipte ve tekne serbest değil; yonetir: tekneyi bu oyuncu yürütüyor
    adim(dt, tutuyor, yonetir) {
      inen = tutuyor && cift ? Math.min(1, inen + dt / 4) : 0;
      if (inen > 0 && !halat) halatKur();
      if (halat) { halat.visible = inen > 0; halat.geometry.setDrawRange(0, Math.ceil(halat.geometry.index.count * inen / 3) * 3); }
      if (!tutuyor || !yonetir) { yer = null; w = 0; return; }
      t += dt; const k = guc(), sakin = oltada(); // misina sudayken tekne çok ağır döner: ipler teknenin altına girmesin
      yer ??= { x: tekne.x + (cift ? 0.4 : 1 + 2.5 * Math.min(1, k)), z: tekne.z, h: tekne.h };
      if ((dur -= dt) > 0) return;
      const salla = (0.09 * Math.sin(t * 0.09) + 0.05 * Math.sin(t * 0.041 + 1)) * Math.min(1, k * 1.4);
      const hedef = cift ? yer.h + salla * 0.12 : BASI + salla, en = (sakin ? 0.0035 : EN_COK) * sinirla(k * 1.5, 0.3, 1);
      w += (sinirla(aci(hedef - tekne.h) * 0.12, -en, en) - w) * Math.min(1, dt * 0.6);
      const hiz = (sakin ? 0.03 : 0.16) * sinirla(k * 1.5, 0.3, 1), kay = (f) => sinirla(f * 0.08, -hiz, hiz) * dt;
      if (!oynat(kay(yer.x - tekne.x), kay(yer.z - tekne.z), w * dt, ++tur % 8 !== 0)) { w = 0; dur = 8; } // kıyıya ya da başka tekneye değecekse orada durur (adımlar santimlik: sekizde bir bakmak yeter)
    },
  };
}
