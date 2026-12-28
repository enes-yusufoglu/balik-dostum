// Kaptanla Cemil'in kendi aralarındaki konuşması: takılırlar, işler sarpa sarınca bağrışırlar, sonra gönül alırlar.
// Sözler kaptansoz.js (ax) ve micosoz.js (mx) içinde: sayı sahneyi, harf sırayı verir. Burada yalnız hangisi, ne zaman konuşulacağı durur.
// Odada konuşmayı tek kişi başlatır, sözler olay olarak gider: herkes aynısını duyar.
import { metin as kaptanMetin } from './kaptansoz.js';
import { metin as micoMetin } from './micosoz.js';

// sahne numaraları: hangi halde hangileri uygun
const KONU = { saka: [1, 2, 3, 4, 5, 6, 7, 8, 23, 24], cay: [9, 10], temizlik: [11, 12, 13], bekle: [14, 15, 16], sefer: [17], yol: [18], yildiz: [19], gece: [20], yagmur: [21], bol: [22], carpti: [31, 32, 33], dumenci: [34], firtina: [35, 36], kop: [38, 39], topla: [40], birak: [41], baris: [45, 46, 47] };
const GERGIN = new Set(['carpti', 'dumenci', 'firtina', 'kop', 'topla', 'birak']), AD = 'balik-atisma';
const sozleri = (n) => { const l = []; for (const h of 'abcde') { const k = `ax${n}${h}`, m = `mx${n}${h}`; if (kaptanMetin(k)) l.push(k); else if (micoMetin(m)) l.push(m); else break; } return l; };
export const atismaMi = (id) => /^[am]x\d/.test(id ?? '');

// kaptanDe(id), micoDe(id): söyler, yazar, odaya yollar; susuyor(): ikisi de susuyor mu; yer(): [kaptan, Cemil] konumları; ayar.kaptan: 0 hiç, 1 seyrek, 2 sık
export function atismaKur({ kaptanDe, micoDe, susuyor, yer, ayar }) {
  let t = 0, e = null, sira = null, bekle = 130, sonraki = null, bosT = 0, sakinT = 0, fir = -9999, disT = -99, disKizgin = false; const son = {};
  let gecen; try { gecen = JSON.parse(localStorage.getItem(AD)); } catch { /* ilk açılış */ } if (!Array.isArray(gecen)) gecen = [];
  // hepsi konuşulmadan aynı sahne dönmez
  function sec(konular) {
    const hepsi = konular.flatMap((k) => KONU[k]); let l = hepsi.filter((n) => !gecen.includes(n)); if (!l.length) { const s = gecen.at(-1); gecen = gecen.filter((n) => !hepsi.includes(n)); l = hepsi.filter((n) => n !== s); }
    return l.length ? l[Math.floor(Math.random() * l.length)] : hepsi[0];
  }
  const ara = () => (ayar.kaptan > 1 ? 140 + Math.random() * 100 : 300 + Math.random() * 180);
  function basla(n, kizgin) { const l = sozleri(n); if (!l.length) return false; gecen = [...gecen, n].slice(-40); try { localStorage.setItem(AD, JSON.stringify(gecen)); } catch { /* gizli pencere */ } sira = { l, i: 0, an: t, kizgin }; bekle = ara(); return true; }
  // gergin an: sesler durulunca konuşulur; geç kaldıysa vazgeçilir
  const gergin = (k, gec, aralik, olas = 1) => { if (t - (son[k] ?? -9999) < aralik || Math.random() > olas) return; son[k] = t; sonraki = { k, an: t + gec, son: t + gec + 9 }; };
  return {
    get surer() { return !!sira || t - disT < 6; }, get kizgin() { return sira ? sira.kizgin : disKizgin; }, basla,
    // başkasının başlattığı sahne: kendimizinkini bekletir
    disaridan(id) { disT = t; disKizgin = /^[am]x3|^[am]x4[01]/.test(id); bekle = Math.max(bekle, ara()); sira = sonraki = null; },
    sus() { sira = null; },
    // d: { yonetir, menu, mesgul, karada, uzakK, uzakM, hal, hasar, surucu, zincir, demirci, suruyor, yol, ruzgar, yagmur, bulut, gece, kova, kop, isK, isM, bildirim }
    guncelle(dt, d) {
      t += dt; const o = e; e = { ...d }; if (ayar.kaptan === 0) { sira = sonraki = null; return; }
      const uzak = Math.max(d.uzakK, d.uzakM);
      if (sira) {
        if (d.menu || d.karada || uzak > 17 || (d.mesgul && !sira.kizgin)) { sira = null; return; }
        if (!susuyor()) { sira.an = t + 0.35 + Math.random() * (sira.kizgin ? 0.15 : 0.5); return; }
        if (t < sira.an) return; const id = sira.l[sira.i++]; if (!id) { const k = sira.kizgin; sira = null; if (k && k !== 'hafif') sonraki = { k: 'baris', an: t + 75 + Math.random() * 40, son: t + 260 }; return; }
        sira.an = t + 0.8; (id[0] === 'a' ? kaptanDe : micoDe)(id); return;
      }
      if (!o || t < 4) return;
      // --- gergin anlar
      if (d.kop) gergin('kop', 7, 420, 0.4); // misinası kopan başlatır
      if (d.yonetir) {
        if (d.hasar < o.hasar - 2) { if (t - (son.carpti ?? -999) > 60) { son.carpti = t; sonraki = { k: d.surucu && Math.random() < 0.6 ? 'dumenci' : 'carpti', an: t + 3.4, son: t + 14 }; } }
        if (d.demirci && d.zincir !== o.zincir && d.zincir) gergin(d.zincir < 0 ? 'topla' : 'birak', 4, 900, 0.35);
        if (d.ruzgar > 0.8 || d.ruzgar > 0.6 && d.yagmur > 0.5) { if (t - fir > 1200 && uzak < 12) { fir = t; gergin('firtina', 6, 1200); } }
      }
      if (sonraki) {
        if (t > sonraki.son || d.karada) sonraki = null;
        else if (t > sonraki.an && !d.menu && susuyor() && uzak < 15 && (sonraki.k === 'carpti' || sonraki.k === 'dumenci' || !d.mesgul)) { const k = sonraki.k; sonraki = null; basla(sec([k]), GERGIN.has(k) ? (k === 'topla' || k === 'birak' || k === 'kop' ? 'hafif' : 'cok') : ''); }
        return;
      }
      // --- sakin vakit
      if (d.hal === 'bekle') bosT += dt; else if (d.mesgul) bosT = 0;
      if (d.menu || d.mesgul || d.karada || !d.yonetir || uzak > 9 || yer && Math.hypot(yer()[0].x - yer()[1].x, yer()[0].z - yer()[1].z) > 9) { sakinT = 0; return; }
      sakinT += dt; bekle -= dt; if (bekle > 0 || sakinT < 8 || !susuyor() || d.bildirim) return;
      const l = []; if (d.isK === 'cay' || d.isK === 'servis') l.push('cay'); if (['kova', 'supur', 'yika'].includes(d.isM)) l.push('temizlik'); if (bosT > 240) l.push('bekle'); if (d.suruyor) l.push('sefer'); if (d.yol) l.push('yol');
      if (d.gece) { l.push('gece'); if (d.bulut < 0.4 && d.yagmur < 0.05) l.push('yildiz'); } if (d.yagmur > 0.3) l.push('yagmur'); if (d.kova >= 8) l.push('bol');
      const taze = l.filter((k) => KONU[k].some((n) => !gecen.includes(n))); basla(sec(taze.length && Math.random() < 0.65 ? taze : ['saka']), '');
    },
  };
}
