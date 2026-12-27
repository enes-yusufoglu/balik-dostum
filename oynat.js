// Yemi kıpırdatmak: durgun duran yem arada bir oynarsa balığın gözü takılır. Durmadan oynayan yemi
// ise balık yakalayamaz, ürker. Kamışın ve makaranın hareketinden okunur, dalga sayılmaz.
export function oynatmaKur() {
  let pay = 0, durgun = 0, cazip = 0, once = null, onceYan = 0, hiz = 0, sus = 0, tur = 0;
  return {
    yurut(dt, { acik, egim, sar, yan = 0 }) {
      const v = once == null ? 0 : (Math.abs(egim - once) + Math.abs(yan - onceYan) * 0.5) / Math.max(dt, 0.001);
      once = egim; onceYan = yan; hiz += (v - hiz) * Math.min(1, dt * 6);
      cazip = Math.max(0, cazip - dt); sus = Math.max(0, sus - dt);
      if (acik) { pay *= Math.exp(-dt / 4); durgun = 0; tur = 0; return false; }
      const oynuyor = hiz > 14 || sar;
      if (oynuyor) { if (durgun > 3 && pay < 0.3) cazip = 7; if (durgun > 0.4) tur++; durgun = 0; } else durgun += dt;
      pay += ((oynuyor ? 1 : durgun < 1.2 ? 0.6 : 0) - pay) * Math.min(1, dt / 9);
      if (this.fazla > 0.35 && sus <= 0 && tur > 3) { sus = 90; return true; }
      if (durgun > 8) tur = 0;
      return false;
    },
    get cazip() { return cazip > 0 && pay < 0.4; },
    get fazla() { return Math.max(0, Math.min(1, (pay - 0.42) / 0.4)); },
    get kat() { return this.cazip ? 1.7 : 1 - 0.85 * this.fazla; },
    get pay() { return pay; },
  };
}
