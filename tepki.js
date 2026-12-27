// Kaptanın tepkileri: oyunda olanı izler, yerine göre bağırır, azarlar, över ya da kendi kendine konuşur.
// Her an söylemez: olayın önemi ile son sözün üstünden geçen süre birlikte tartılır, aynı söz üst üste gelmez.
import { oyunSaati, vakitAdi } from './saat.js';

const TUR = { cipura: 'cipura', lidaki: 'lidaki', levrek: 'levrek', ispendek: 'levrek', sinarit: 'sinarit', trança: 'sinarit', tranca: 'sinarit', mercan: 'mercan', fangri: 'mercan', akya: 'akya', kuzu: 'akya', lufer: 'lufer', kofana: 'lufer', sarikanat: 'lufer', palamut: 'palamut', torik: 'palamut', barbun: 'barbun', tekir: 'barbun', sargoz: 'sargoz', karagoz: 'sargoz' };

export function tepkiKur({ soyle, an = () => Date.now() }) {
  let t = 0, son = -30, once = null, bekleyen = null, sakin = 150, vakit = '', bosT = 0, igneT = 0, seri = 0, kosT = 0, kosUyar = -400, elT = 0, gerT = -20, kafaT = -20, izT = -20, otur = 0;
  const sonNo = {}, gun = {};
  const sec = (ad, n) => { if (!n) return ad; let i = 1 + Math.floor(Math.random() * n); if (n > 1 && sonNo[ad] === i) i = i % n + 1; sonNo[ad] = i; return ad + i; };
  // ara: son sözden bu yana en az kaç saniye; kes: süren sözü böler; olas: söyleme olasılığı
  const de = (ad, n, { ara = 8, kes = false, olas = 1, gec = 0 } = {}) => {
    if (gec) { bekleyen = { an: t + gec, ad, n, ara, kes, olas }; return true; }
    if (t - son < ara || Math.random() > olas) return false;
    if (!soyle(sec(ad, n), kes)) return false; son = t; return true;
  };
  const birKez = (k, ad, n, s) => { if (gun[k]) return; if (de(ad, n, s)) gun[k] = 1; };

  return {
    de,
    // d: { hal, faz, kilo, tur, buyuk, kucuk, gerilim, bos, kepce, kop, takili, yemli, elBos, kosuyor, oturuyor, kiyi, dumen, menu }
    guncelle(dt, d) {
      t += dt; const e = once ?? d; once = { ...d };
      if (bekleyen && t > bekleyen.an) { const b = bekleyen; bekleyen = null; de(b.ad, b.n, b); }
      if (d.menu || d.kiyi) return;
      const savas = d.hal === 'cekim';
      if (e.hal !== d.hal) {
        if (savas) { igneT = 0; de('vur', 5, { ara: 2, kes: true, olas: d.kilo > 0.25 ? 0.95 : 0.35 }); if (d.kilo > d.iriSinir) de('iri', 5, { gec: 5, ara: 3 }); }
        if (d.hal === 'guverte') {
          seri++; const ad = TUR[d.tur];
          if (d.kucuk) de('kucuk', 2, { ara: 3, kes: true });
          else if (d.kilo > d.iriSinir * 1.6) de('al_iri', 0, { ara: 1, kes: true });
          else if (ad && Math.random() < 0.65) de('al_' + ad, 0, { ara: 2, kes: true });
          else if (d.kilo < 0.2) de('al_ufak', 0, { ara: 12, olas: 0.4 });
          else de('sevin', 5, { ara: 4, kes: true, olas: 0.85 });
          if (seri === 4) de('bol', 1, { gec: 14 });
        }
        if ((e.hal === 'cekim' || e.hal === 'kaldir') && d.hal === 'hazir') { if (d.kop) de('kop', 3, { ara: 1, kes: true }); else if (d.kacti) de('kacti', 4, { ara: 1.5, kes: true, olas: 0.9 }); }
        bosT = 0;
      }
      if (savas) {
        igneT += dt; const iri = d.kilo > d.iriSinir * 0.5;
        if (d.kepce && !e.kepce) de('kepce', 3, { ara: 2, kes: true });
        else if (d.gerilim > 0.86 && t - gerT > 14) { if (de('ger', 3, { ara: 3, kes: true })) gerT = t; }
        else if (d.bos > 0.4 && t - gerT > 14) { if (de('bos', 2, { ara: 4 })) gerT = t; }
        else if (d.kafa && t - kafaT > 13 && igneT > 3) { if (de('kafa', 5, { ara: 5, olas: iri ? 1 : 0.25 })) kafaT = t; else kafaT = t - 9; }
        else if (iri && igneT > 12 && t - izT > 22) { if (de('izle', 4, { ara: 9 })) izT = t; }
        return;
      }
      if (d.takili && !e.takili) de('takil', 2, { ara: 5 });
      if (d.hal === 'bekle') { bosT += dt; if (d.yemli === false && e.yemli !== false) de('yemsiz', 2, { gec: 6, ara: 10, olas: 0.7 }); if (bosT > 900) { bosT = 0; seri = 0; de(Math.random() < 0.5 ? 'yarim' : 'kesat', 1, { ara: 30 }); } }
      if (d.kosuyor) { kosT += dt; if (kosT > 2.2 && t - kosUyar > 240) { if (de('kos', 2, { ara: 6 })) kosUyar = t; } } else kosT = 0;
      if (d.elBos && !d.dumen && d.hal === 'hazir') { elT += dt; if (elT > 240) { elT = 0; de('elbos', 2, { ara: 40 }); } } else elT = 0;
      if (d.oturuyor && !e.oturuyor && t - otur > 600) { if (de('otur', 1, { ara: 20 })) otur = t; }
      // kendi kendine: günün vakti, mevsim, gün; seyrek
      sakin -= dt; if (sakin > 0) return;
      sakin = 170 + Math.random() * 190;
      const s = oyunSaati(), v = vakitAdi(s), ay = new Date(an()).getMonth(), hg = new Date(an()).getDay();
      if (v !== vakit) { const [ad, n] = v === 'sabah' ? ['sabah', 3] : v === 'batim' ? ['aksam', 2] : v === 'gece' ? ['gece', 2] : s > 11 && s < 14.5 ? ['ogle', 2] : ['', 0]; if (ad && de(ad, n, { ara: 25 })) { vakit = v; return; } }
      if (!gun.mevsim && Math.random() < 0.4) return birKez('mevsim', ay < 2 || ay === 11 ? 'kis' : ay < 5 ? 'bahar' : ay < 8 ? 'yaz' : 'guz', ay < 2 || ay === 11 ? 2 : 1, { ara: 25 });
      if (!gun.hafta && (hg === 0 || hg === 6) && Math.random() < 0.4) return birKez('hafta', 'hafta', 1, { ara: 25 });
      if (Math.random() < 0.15) de('radyo', 1, { ara: 25 }); else de('sohbet', 8, { ara: 25 });
    },
  };
}
