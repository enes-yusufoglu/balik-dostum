// Yemi kıpırdatmak: durgun duran yem arada bir oynarsa balığın gözü takılır. Kamış durmadan geniş geniş
// sallanırsa balık yemi yakalayamaz, ürker. El titremesi, misina sarma, yavaş kaldırıp indirme "çok oynatma"
// sayılmaz: yalnız ucu baştan başa savuran, art arda yön değiştiren hareket sayılır. Dalga da sayılmaz.
const GENIS = 15; // derece: bundan dar gidiş geliş sayılmaz
export function oynatmaKur() {
  let durgun = 0, cazip = 0, once = null, hiz = 0, sus = 0, say = 0, yon = 0, tepe = 0;
  return {
    yurut(dt, { acik, egim, sar, yan = 0 }) {
      const s = egim + yan * 0.5, v = once == null ? 0 : Math.abs(s - once) / Math.max(dt, 0.001);
      if (once == null) tepe = s;
      once = s; hiz += (v - hiz) * Math.min(1, dt * 6);
      cazip = Math.max(0, cazip - dt); sus = Math.max(0, sus - dt); say *= Math.exp(-dt / 6);
      if (acik) { durgun = 0; yon = 0; tepe = s; return false; }
      // dönüş sayacı: uç geniş bir yay çizip geri dönünce bir artar
      if (!yon) { if (Math.abs(s - tepe) > GENIS) { yon = Math.sign(s - tepe); tepe = s; say++; } }
      else if ((s - tepe) * yon > 0) tepe = s;
      else if ((tepe - s) * yon > GENIS) { yon = -yon; tepe = s; say++; }
      say = Math.min(say, 12);
      if (hiz > 14 || sar) { if (durgun > 3 && say < 4) cazip = 7; durgun = 0; } else durgun += dt;
      if (this.fazla > 0.35 && sus <= 0) { sus = 90; return true; }
      return false;
    },
    get kimildi() { return hiz > 25; },
    get cazip() { return cazip > 0 && say < 5; },
    get fazla() { return Math.max(0, Math.min(1, (say - 6) / 4)); },
    get kat() { return this.cazip ? 1.7 : 1 - 0.85 * this.fazla; },
    get pay() { return say / 12; },
  };
}
