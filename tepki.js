// Kaptanın tepkileri: oyunda olanı izler, yerine göre bağırır, azarlar, över ya da kendi kendine konuşur.
// Her an söylemez: olayın önemi ile son sözün üstünden geçen süre birlikte tartılır, aynı söz üst üste gelmez.
import { oyunSaati, vakitAdi } from './saat.js';
import { metin, kayitsiz } from './kaptansoz.js';
import { boyTepki } from './kaptanboy.js';

// taze: bu söz yakında söylenmedi (kaptankural.js)
export function tepkiKur({ soyle, an = () => Date.now(), taze = () => true }) {
  let t = 0, son = -30, once = null, bekleyen = null, sakin = 150, vakit = '', bosT = 0, igneT = 0, seri = 0, kosT = 0, kosUyar = -400, elT = 0, gerT = -20, kafaT = -20, izT = -20, otur = 0;
  const sonNo = {}, gun = {};
  // n: sayı (ad1..adn), 0 (adın kendisi) ya da o ana uyan sözlerin listesi; aynı söz üst üste gelmez
  const sec = (ad, n) => { if (!n) return ad; const l = (Array.isArray(n) ? n : Array.from({ length: n }, (_, i) => ad + (i + 1))).filter((x) => metin(x) && !kayitsiz.has(x)), y = l.filter(taze), k = y.length > 1 ? y.filter((x) => x !== sonNo[ad]) : y; return k[Math.floor(Math.random() * k.length)] ?? ''; };
  // sohbet torbası: hepsi bitmeden aynı söz dönmez, oyun kapansa da hatırlanır
  const torba = (uygun) => { let s; try { s = JSON.parse(localStorage.getItem('balik-sohbet')) ?? []; } catch { s = []; } uygun = uygun.filter(metin); let l = uygun.filter((x) => !s.includes(x)); if (!l.length) { s = s.slice(-3); l = uygun.filter((x) => !s.includes(x)); } const x = l[Math.floor(Math.random() * l.length)]; return x && { x, yaz: () => { try { localStorage.setItem('balik-sohbet', JSON.stringify([...s, x])); } catch {} } }; };
  let kayip = 0, sonTur = '', sonTurT = -999, islak = 0, yagT = 0, kisiT = 0, es = -99, esk = {}, siftah = true, dokT = -99, yorgunT = -99;
  // ara: son sözden bu yana en az kaç saniye; kes: süren sözü böler; olas: söyleme olasılığı
  const de = (ad, n, { ara = 8, kes = false, olas = 1, gec = 0 } = {}) => {
    if (gec) { bekleyen = { an: t + gec, ad, n, ara, kes, olas }; return true; }
    if (t - son < ara || Math.random() > olas) return false;
    const x = sec(ad, n); if (!x || !soyle(x, kes)) return false; sonNo[ad] = x; son = t; return true;
  };
  const birKez = (k, ad, n, s) => { if (gun[k]) return; if (de(ad, n, s)) gun[k] = 1; };

  return {
    de, duydu() { son = t; },
    // d: { hal, faz, kilo, tur, buyuk, kucuk, gerilim, bos, kepce, kop, takili, yemli, elBos, kosuyor, oturuyor, kiyi, dumen, menu }
    guncelle(dt, d) {
      t += dt; const e = once ?? d; once = { ...d };
      if (bekleyen && t > bekleyen.an) { const b = bekleyen; bekleyen = null; de(b.ad, b.n, b); }
      // tekneye gelen, giden
      if (d.kisi !== e.kisi) { if (kisiT > 25 && d.kisi && e.kisi) de(d.kisi > e.kisi ? 'gelen' : 'giden', d.kisi > e.kisi ? 5 : 3, { gec: 3, ara: 8 }); if (!e.kisi) kisiT = 0; } kisiT += dt;
      // güverteye ilk basana bir hoş geldin; her girişte başka söz
      if (d.duyar && !d.menu && t > 6 && !gun.selam) birKez('selam', 'selam', [1, 2, 3, 4, 5, 6, 8, ...(vakitAdi(oyunSaati()) === 'sabah' ? [7] : [])].map((n) => 'selam' + n), { ara: 5 });
      if (d.menu || d.kiyi || !d.duyar) return;
      const savas = d.hal === 'cekim';
      if (e.hal !== d.hal) {
        if (savas) { igneT = 0; de('vur', d.kilo > 0.6 ? 7 : ['vur1', 'vur2', 'vur4', 'vur6', 'vur7', 'vur8'], { ara: 2, kes: true, olas: d.kilo > 0.6 ? 0.9 : 0.3 }); if (d.kilo > d.iriSinir) de('iri', ['iri1', 'iri2', 'iri3', 'iri5', 'agir1', 'iri6', 'iri7', 'iri8', 'agir2', 'agir3', ...(d.kilo > 1.6 && d.kilo < 2.7 ? ['iri4'] : [])], { gec: 5, ara: 3 }); }
        if (d.hal === 'guverte') {
          seri++; kayip = 0; const ayni = d.tur === sonTur && t - sonTurT < 240, boy = boyTepki(d.tur, d.kilo) ?? { basamak: 'ufak', l: ['al_ufak'] }, yasak = boy.basamak === 'yasak', iri = boy.basamak === 'iri'; sonTur = d.tur; sonTurT = t;
          const ilk = siftah && !yasak; if (ilk) siftah = false;
          if (d.rekor && !yasak && boy.basamak !== 'ufak' && d.kilo > 0.4 && de('rekor', 3, { ara: 1, kes: true })) ;
          else if (ilk && !iri && de('siftah', 4, { ara: 1, kes: true })) ;
          else if (ayni && !yasak && !iri && Math.random() < 0.5 && de('ayni', 4, { ara: 2, kes: true })) ;
          else if (yasak) de('kucuk', boy.l, { ara: 3, olas: 0.7 });
          else if (iri && d.kilo > Math.max(4, d.iriSinir * 1.6)) de('al_iri', ['al_iri', 'al_iri3', ...(d.kilo > 7 ? ['al_iri2'] : [])], { ara: 1, kes: true });
          else de(boy.l[0].replace(/\d+$/, ''), boy.l, { ara: iri ? 1 : 3, kes: true, olas: iri ? 1 : boy.basamak === 'orta' ? 0.7 : 0.4 });
          if (seri === 4) de('bol', 4, { gec: 14 });
        }
        if ((e.hal === 'cekim' || e.hal === 'kaldir') && d.hal === 'hazir') { 
          if (d.kop || d.kacti) kayip++;
          if (d.kop) de('kop', ['kop2', 'kop4', 'kop6', 'kop7', ...(d.zorlandi ? ['kop1', 'kop5', ...(d.kilo > d.iriSinir ? ['kop3'] : [])] : [])], { ara: 1, kes: true });
          else if (d.kacti) { if (kayip >= 3) { if (de('gene', ['gene1', 'gene3', 'gene4', 'gene5', ...(kayip === 3 ? ['gene2'] : [])], { ara: 1.5, kes: true })) kayip = kayip === 3 ? 3.5 : 0; } else de('kacti', ['kacti3', 'kacti4', 'kacti5', 'kacti6', 'kacti7', 'kacti8', 'kacti9', 'kacti10', ...(d.kilo > 0.4 ? ['kacti1'] : []), ...(d.zayif ? ['kacti2', 'kacti2'] : [])], { ara: 1.5, kes: true, olas: 0.9 }); }
        }
        bosT = 0;
      }
      if (savas) {
        igneT += dt; const iri = d.kilo > d.iriSinir * 0.5;
        if (d.kepce && !e.kepce) de('kepce', 5, { ara: 2, kes: true });
        else if (d.gerilim > 0.86 && t - gerT > 14) { if (de('ger', 8, { ara: 3, kes: true })) gerT = t; }
        else if (d.bos > 0.4 && t - gerT > 14) { if (de('bos', 7, { ara: 4 })) gerT = t; }
        else if (d.kos && !e.kos && iri && t - izT > 11 && d.gerilim < 0.86) { if (de('kacis', 7, { ara: 4 })) izT = t; }
        else if (d.yorgun && !e.yorgun && igneT > 8 && t - yorgunT > 40) { if (de('yuz', d.yuzde ? ['yuz1', 'yuz2', 'yuz3', 'yuz4', 'yuz6'] : ['yuz2', 'yuz5'], { ara: 4, olas: iri ? 1 : 0.4 })) yorgunT = t; }
        else if (d.kafa && t - kafaT > 13 && igneT > 3) { if (de('kafa', ['kafa2', 'kafa3', 'kafa4', 'kafa5', 'kafa6', 'kafa7', 'kafa8', 'kafa9', ...(d.tur === 'cipura' && d.kilo >= 0.5 ? ['kafa1', 'kafa1'] : [])], { ara: 5, olas: iri ? 1 : 0.25 })) kafaT = t; else kafaT = t - 9; }
        else if (iri && igneT > 12 && t - izT > 22) { if (de('izle', 8, { ara: 9 })) izT = t; }
        return;
      }
      if (d.takili && !e.takili) de('takil', 6, { ara: 5 });
      if (d.hal === 'bekle') { bosT += dt; if (d.yemli === false && e.yemli !== false) de('yemsiz', 6, { gec: 6, ara: 10, olas: 0.7 }); if (bosT > 900) { bosT = 0; seri = 0; de(Math.random() < 0.5 ? 'yarim' : 'kesat', 4, { ara: 30 }); }
        if (d.yokluyor && !e.yokluyor && t - dokT > 75 && de('dok', 7, { ara: 6, olas: 0.6 })) dokT = t; }
      if (e.hal === 'hazir' && d.hal === 'bekle') birKez('rast', 'rast', 6, { ara: 4 });
      if (d.kova >= 12 && e.kova === 11) de('kova', 4, { gec: 16 });
      if (d.yemSay === 3 && e.yemSay > 3) de('az', 4, { gec: 4, ara: 12 });
      // aynı teknedeki arkadaşın balığı
      if (d.esCek && !e.esCek) es = t; if (d.esCek && es > 0 && t - es > 9) { es = -99; if (d.hal === 'bekle' && t - (esk.es1 ?? -999) > 300 && de('es', ['es1', 'es3', 'es4'], { ara: 8 })) esk.es1 = t; }
      if (d.esAldi && !e.esAldi && d.hal === 'bekle' && t - (esk.es2 ?? -999) > 420 && de('es', ['es2', 'es5', 'es6'], { gec: 4, ara: 6 })) esk.es2 = t;
      // hava: yağmurda dışarıda kalan, dinen yağmur, sertleşen rüzgâr
      if (d.yagmur > 0.35) { yagT += dt; if (!d.icerde) islak += dt; if (islak > 50 && !gun.yag) birKez('yag', 'yag', 5, { ara: 15 }); } else if (d.yagmur < 0.06 && yagT > 40) { yagT = islak = 0; delete gun.yag; de('dindi', 3, { gec: 5, ara: 12 }); }
      if (d.ruzgar > 0.68) { if ((esk.ruz ?? -9999) < t - 1500 && de('ruz', d.dipte ? ['ruz1', 'ruz2', 'ruz3', 'ruz4', 'ruz5'] : ['ruz2', 'ruz4', 'ruz5'], { ara: 25 })) esk.ruz = t; }
      if (d.kosuyor) { kosT += dt; if (kosT > 2.2 && t - kosUyar > 240) { if (de('kos', 5, { ara: 6 })) kosUyar = t; } } else kosT = 0;
      if (d.elBos && !d.dumen && d.hal === 'hazir') { elT += dt; if (elT > 240) { elT = 0; de('elbos', 5, { ara: 40 }); } } else elT = 0;
      if (d.oturuyor && !e.oturuyor && t - otur > 600) { if (de('otur', 4, { ara: 20 })) otur = t; }
      // kendi kendine: günün vakti, mevsim, gün; seyrek
      sakin -= dt; if (sakin > 0) return;
      sakin = 170 + Math.random() * 190;
      const s = oyunSaati(), v = vakitAdi(s), ay = new Date(an()).getMonth(), hg = new Date(an()).getDay();
      if (v !== vakit) { const [ad, n] = v === 'sabah' ? ['sabah', 3] : v === 'batim' ? ['aksam', 2] : v === 'gece' ? ['gece', 2] : s > 11 && s < 14.5 ? ['ogle', 2] : ['', 0]; if (ad && de(ad, n, { ara: 25 })) { vakit = v; return; } }
      if (!gun.mevsim && Math.random() < 0.4) return birKez('mevsim', ay < 2 || ay === 11 ? 'kis' : ay < 5 ? 'bahar' : ay < 8 ? 'yaz' : 'guz', ay < 2 || ay === 11 ? 2 : 1, { ara: 25 });
      if (!gun.hafta && (hg === 0 || hg === 6) && Math.random() < 0.4) return birKez('hafta', 'hafta', 1, { ara: 25 });
      if (v === 'gece' && d.bulut < 0.35 && !gun.yildiz) return birKez('yildiz', 'yildiz', 1, { ara: 25 });
      if (!d.yayin && Math.random() < 0.12) return void de('radyo', 1, { ara: 25 });
      const sakinMi = !d.yayin && d.yagmur < 0.05 && d.ruzgar < 0.45 && !d.yol;
      const s2 = torba(['sohbet1', 'sohbet2', 'sohbet3', 'sohbet6', 'sohbet8', 'lak1', 'lak2', 'lak3', 'lak4', 'lak6', 'lak7', 'lak11', 'lak12', 'lak13', 'lak15', 'lak16', 'lak17', 'lak18', 'lak19', 'lak20', 'lak21', 'lak22', ...(d.hal === 'bekle' ? ['lak8'] : []), ...(bosT > 300 ? ['sohbet4', 'sohbet5'] : []), ...(d.bulut > 0.5 && d.yagmur < 0.05 ? ['sohbet7'] : []), ...(d.yol ? ['lak5'] : []), ...(sakinMi ? ['lak9', 'lak10'] : [])]);
      if (s2 && de('sohbet', [s2.x], { ara: 25 })) s2.yaz();
    },
  };
}
