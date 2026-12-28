// Demirdeki tekne: ağır ağır döner, başını akıntıya verip hafif salınır, bir iki metre geriye oturur.
// Hesabı odada tekneyi yöneten yapar, ötekilere tekne haberiyle gider.
const sinirla = (v, a, b) => Math.min(b, Math.max(a, v)), aci = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const BASI = Math.PI / 2; // akıntı ve rüzgâr dünyada doğuya gider: baş batıya bakınca su önden gelir
const EN_COK = 0.035; // saniyede en çok 2 derece

export function demirleKur({ tekne, oynat, guc, oltada }) {
  let tur = 0, yer = null, w = 0, t = 0, dur = 0;
  return {
    // tutuyor: demir dipte ve tekne serbest değil; yonetir: tekneyi bu oyuncu yürütüyor
    adim(dt, tutuyor, yonetir) {
      if (!tutuyor || !yonetir) { yer = null; w = 0; return; }
      t += dt; const k = guc(), sakin = oltada(); // misina sudayken tekne çok ağır döner: ipler teknenin altına girmesin
      yer ??= { x: tekne.x + (1 + 2.5 * Math.min(1, k)), z: tekne.z };
      if ((dur -= dt) > 0) return;
      const salla = (0.09 * Math.sin(t * 0.09) + 0.05 * Math.sin(t * 0.041 + 1)) * Math.min(1, k * 1.4);
      const hedef = BASI + salla, en = (sakin ? 0.0035 : EN_COK) * sinirla(k * 1.5, 0.3, 1);
      w += (sinirla(aci(hedef - tekne.h) * 0.12, -en, en) - w) * Math.min(1, dt * 0.6);
      const hiz = (sakin ? 0.03 : 0.16) * sinirla(k * 1.5, 0.3, 1), kay = (f) => sinirla(f * 0.08, -hiz, hiz) * dt;
      if (!oynat(kay(yer.x - tekne.x), kay(yer.z - tekne.z), w * dt, ++tur % 8 !== 0)) { w = 0; dur = 8; } // kıyıya ya da başka tekneye değecekse orada durur (adımlar santimlik: sekizde bir bakmak yeter)
    },
  };
}
