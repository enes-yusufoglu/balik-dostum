// Çok iğneli takımda aynı anda takılan öbür balıklar. Asıl balık dövüşürken sürüden bir iki tanesi
// boştaki iğnelere atlar; onlar da misinanın üstünde sıralanır, yükü ve uğraşı artırır.
import { igneTak, igneSok } from './inis.js';

const ARA = 0.42; // köstekler arası

export function katarKur({ balik, uc, vurdu, tak = (M, f) => igneTak(M, f.igneYer ?? 'kose') }) {
  let takili = [], bekleyen = [], sure = 0, sik = false;
  const olan = (f) => balik.liste.includes(f);
  function temizle(f) { if (f.model) { igneSok(f.model); f.model.rotation.order = 'XYZ'; f.model.rotation.set(0, 0, 0); } f.y = Math.min(f.y, -0.3); }
  return {
    // bos: hâlâ yemli iğne sayısı · sans: birinin daha atlama ihtimali
    basla(b, { bos, sans, en = 2, sira = en > 2, azal = 0, zar = Math.random }) {
      this.birak(); sure = 0; sik = sira;
      if (b.baba || !b.obek || bos < 1 || b.kilo > 3) return;
      const aday = balik.liste.filter((f) => f !== b && f.obek === b.obek && !f.mesgul && f.kilo < 2 && Math.hypot(f.x - b.x, f.z - b.z) < 14)
        .sort((p, q) => Math.hypot(p.x - b.x, p.z - b.z) - Math.hypot(q.x - b.x, q.z - b.z));
      if (b.kilo > 1.2) sans *= 0.5;
      let an = 0; const yakinlik = aday[0] && Math.hypot(aday[0].x - b.x, aday[0].z - b.z) > 7 ? 0.65 : 1; // sürü uzaktaysa az olur
      sans *= yakinlik;
      for (let i = 0; i < Math.min(en, bos, aday.length); i++) {
        if (zar() > (i ? azal || (sik ? 0.66 * yakinlik : sans * 0.45) : sans)) break;
        bekleyen.push([aday[i], an += 0.8 + zar() * 3.2]);
      }
    },
    yurut(b, hal, dt) {
      if (!takili.length && !bekleyen.length) return;
      if (hal === 'cekim') {
        sure += dt;
        while (bekleyen.length && sure > bekleyen[0][1]) {
          const [f] = bekleyen.shift(); if (!olan(f) || f.mesgul) continue;
          balik.tut(f); takili.push(f); vurdu(f, takili.length);
        }
      } else if (hal !== 'kaldir' && hal !== 'guverte') { if (hal === 'tuttun') this.al(); else this.birak(); return; }
      if (!b) return;
      takili = takili.filter(olan);
      takili.forEach((f, i) => {
        const T = uc(), a = (i + 1) * (sik ? 0.2 : ARA), y = (sik ? i % 2 : i) ? -1 : 1, t = performance.now() / 1000 + i * 2.1;
        if (hal === 'guverte') { f.x = b.x + 0.16 * y; f.z = b.z + (sik ? 0.17 : 0.24) * (i + 1); f.y = b.y; }
        else {
          const m = b.mesgul === 'elde' ? [b.x, b.y + b.olcek * 0.45, b.z] : [b.x, b.y, b.z], d = Math.max(0.3, Math.hypot(T.x - m[0], T.y - m[1], T.z - m[2])), k = Math.min(0.85, a / d);
          f.x = m[0] + (T.x - m[0]) * k + Math.sin(t * 3) * 0.05; f.z = m[2] + (T.z - m[2]) * k + Math.cos(t * 2.6) * 0.05;
          const h = m[1] + (T.y - m[1]) * k; f.y = hal === 'kaldir' ? h - f.olcek * 0.45 : Math.min(-0.1, h);
        }
        f.mesgul = b.mesgul; f.hiz = b.hiz; f.cirpinma = b.cirpinma; f.aci = b.aci + y * (0.7 + 0.25 * Math.sin(t * 4)); f.ekY = b.ekY;
        const M = balik.modelAl(f); if (!M || !b.model) return;
        if (!M.userData.igne) tak(M, f);
        M.rotation.order = 'YXZ'; M.rotation.x = b.model.rotation.x; M.rotation.z = b.model.rotation.z;
      });
    },
    // hepsi suya kaçar
    birak() { for (const f of takili) if (olan(f)) { temizle(f); balik.korkut(f, 20); balik.birak(f, f.x + 0.1, f.z); } takili = []; bekleyen = []; },
    // tekneye girdi: denizden silinir
    al() { for (const f of takili) if (olan(f)) { if (f.model) igneSok(f.model); balik.yenile(f); } takili = []; bekleyen = []; },
    // asıl balık iğneyi attıysa sıradaki onun yerine geçer
    sirada() { takili = takili.filter(olan); return takili.shift() ?? null; },
    get liste() { return takili; },
    get kilolar() { return takili.map((f) => f.kilo); },
    get kg() { let t = 0; for (const f of takili) t += f.kilo; return t; },
    get n() { return takili.length; },
    get bekleyen() { return bekleyen.length; },
  };
}
