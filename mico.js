// Cemil, kaptanın yardımcısı: demiri, halatı, iskeleyi ve güverteyi o yürütür. Burada ne zaman konuştuğu ve sorulanlara verdiği cevap durur;
// gövdesi kaptan.js'te (mico), sözleri micosoz.js'tedir. Kaptan konuşurken susar, balıkla uğraşanı lafa tutmaz.
import { metin, kacTane } from './micosoz.js';
import { oyunAn } from './saat.js';
import { cizim } from './simge.js';

const BAGIRIR = 20, DUYAR = 9, YAKIN = 5, AYNI = 900; // demir ve halat başında bağırır, iş ve sevinç sözü, kendi kendine laf (m), aynı söz (sn)
export function micoKur({ govde, konum, karada, ses, kaptanSes, ayar, bildir, gonder, mesgul, acik, kaptan, saat, kirli, uyandirGit }) {
  let t = 0, son = -99, lafSon = 0, bekleyen = null, e = null, bagT = -99; const soylendi = {}, sayac = {};
  const uzak = () => { const k = govde()?.yer; return k ? Math.hypot(k.x - konum.x, k.z - konum.z) : 99; };
  const duyulur = (m = DUYAR) => ayar.kaptan !== 0 && uzak() < (karada() ? Math.min(3.5, m) : m);
  // herkes aynı sözü duysun diye seçim ortak saatten
  const sec = (ad) => ad + (1 + Math.floor(oyunAn() / 90000) % (kacTane(ad) || 1)), sirayla = (ad) => ad + (1 + (sayac[ad] = (sayac[ad] ?? Math.floor(oyunAn() / 6e4)) + 1) % (kacTane(ad) || 1));
  function de(l, herkese = true) { l = [].concat(l).filter(metin); if (!l.length) return; son = t; soylendi[l[0]] = t; ses.soyle(l, true); if (herkese) gonder({ ne: 'mico', s: l }); if (!acik()) bildir('Cemil: ' + metin(l[0]), 4); }
  // sıradaki söz: kaptan susunca söylenir, geç kaldıysa vazgeçilir
  function olay(ad, gec = 0.2, omur = 5) { const id = metin(ad) ? ad : sec(ad); if (metin(id)) bekleyen = { id, an: t + gec, son: t + gec + omur, m: /^m(at|demir|dip|tamam|kalk|bagla)\d/.test(id) ? BAGIRIR : DUYAR }; }
  return {
    de, olay, duyulur, uzak, metin, sirayla,
    // kendi işini yaparken: seyrek
    laf(id) { if (ayar.kaptan === 0 || !duyulur(YAKIN) || mesgul() || acik() || kaptanSes.konusuyor || ses.konusuyor || karada() || t - lafSon < (ayar.kaptan > 1 ? 70 : 150) || t - son < 20 || t - (soylendi[id] ?? -1e9) < AYNI) return false; lafSon = son = t; soylendi[id] = t; ses.soyle(id); bildir('Cemil: ' + metin(id), 4); return true; },
    disaridan(y) { const l = (Array.isArray(y.s) ? y.s : []).filter((i) => typeof i === 'string' && metin(i)).slice(0, 3); if (l.length && duyulur() && !mesgul() && !acik() && !kaptanSes.konusuyor && ses.soyle(l)) { son = t; bildir('Cemil: ' + metin(l[0]), 4); } },
    // halat işi: çözülürken ve bağlandıktan sonra bir süre iskele başındadır
    get halatta() { return !!e?.kalkiyor || t - bagT < 14; },
    // d: { demirli, bagli, kalkiyor, yanasiyor, uzakta, hal, kilo, kucuk, irisi, kacti, kop, hasar, demirci }
    guncelle(dt, d) {
      t += dt;
      if (bekleyen && t > bekleyen.an) { if (t > bekleyen.son || acik()) bekleyen = null; else if (!kaptanSes.konusuyor && !ses.konusuyor && t - son > 2.5) { const { id, m } = bekleyen; bekleyen = null; if (duyulur(m) && t - (soylendi[id] ?? -1e9) > 45) { son = t; soylendi[id] = t; ses.soyle(id); bildir('Cemil: ' + metin(id), 4); } } }
      const o = e; e = { ...d }; if (!o || t < 4) return;
      if (d.demirci && d.zincir !== o.zincir) { if (d.zincir > 0) olay('mat'); else if (d.zincir < 0) olay('mdemir'); else if (!d.bagli) olay(d.demirli ? 'mdip' : 'mtamam'); }
      if (d.kalkiyor && !o.kalkiyor) olay('mkalk1', 1);
      if (d.yanasiyor && !o.yanasiyor) olay('mbagla1', 7, 12);
      if (d.bagli !== o.bagli) { bagT = t; if (d.bagli) { olay('mbagla2', 0.3); setTimeout(() => e?.bagli && olay('mbagla3', 0), 7000); } else if (t - (soylendi.mkalk1 ?? -99) > 6) olay('mkalk2', 0.6); }
      if (d.hal !== o.hal) {
        if (d.hal === 'guverte' && !d.kucuk) { if (d.irisi) olay('miri', 2.6, 6); else if (Math.random() < (d.kilo > 0.6 ? 0.55 : 0.2)) olay('mbalik', 2.6, 5); }
        else if (d.hal === 'hazir' && (o.hal === 'cekim' || o.hal === 'kaldir')) { if (d.kop && Math.random() < 0.5) olay('mkopma1', 2.6, 6); else if (d.kacti && Math.random() < 0.4) olay('mkacti', 2.6, 5); }
      }
      if (d.hasar < o.hasar - 2) olay('mcarp1', 0.8, 6); else if (d.hasar > 99.9 && o.hasar <= 99.9) olay('mtamir1', 0.5, 8);
    },
    // konuşma penceresi (diyalog.js): başlık resmi, açılış sözü, seçenekler ve söylenenden anlama
    kisi: { ad: 'Cemil', simge: cizim('capa') ?? cizim('kisi'), metin, de, ses, selam: () => sirayla('mselam'), veda: () => sirayla('mson'), hoscakal: 'Kolay gelsin Cemil',
      ana({ bilgi, cevap, ciz, kapatirken }) {
        const d = () => bilgi(), demirSoz = () => (d().sefer.bagli ? 'mbagli' : d().zincir ? 'mdemiris' : d().demirli ? 'mdemirvar' : 'mdemiryok');
        const uyandir = (b) => { const k = kaptan(); if (!k?.uyuyor) { cevap(sirayla('muyanik'), b); return; } cevap(sirayla('mgidip'), b); setTimeout(() => uyandirGit?.(), 700); kapatirken(2600); };
        const temiz = (ad, soz) => (b) => { if (kirli?.() === false) { cevap(sirayla('mtemizdi'), b); return; } is(ad, soz)(b); };
        const is = (ad, soz) => (b) => { cevap(soz ?? sirayla('mtemiz'), b); setTimeout(() => govde()?.dene(ad, saat()), 900); kapatirken(3200); };
        const ana = () => [
          ...(kaptan()?.uyuyor ? [['kisi', 'Kaptanı uyandırır mısın?', uyandir]] : []),
          ['kova', 'Güverteye su döker misin?', temiz('kova')], ['el', 'Ortalığı süpürüver', temiz('supur')],
          ['capa', d().sefer.bagli ? 'Halatlar sağlam mı?' : 'Demir ne durumda?', (b) => cevap(demirSoz(), b)], ['olta', 'Bana bir püf noktası söyle', (b) => cevap(sirayla('mipucu'), b)],
          ['cay', 'Bize çay var mı?', (b) => { cevap('mcayiste', b); kaptan()?.dene('cay', saat()); kapatirken(4200); }], ['balik', 'En büyük balığın neydi?', (b) => cevap('mbuyuk1', b)],
          ['sohbet', 'Biraz laflayalım', () => { ciz(laf); }],
        ];
        const laf = () => [
          ['sohbet', 'Nasılsın Cemil?', (b) => cevap(sirayla('mnasil'), b)], ['kisi', 'Nerelisin?', (b) => cevap(sirayla('mnereli'), b)], ['dumen', 'Kaptanla aran nasıl?', (b) => cevap(sirayla('mkaptan'), b)],
          ['tekne', 'İleride ne yapacaksın?', (b) => cevap(sirayla('mhayal'), b)], ['dalga', 'Fırtınadan korkar mısın?', (b) => cevap('mkorku1', b)], ['balik', 'Bir şaka patlat', (b) => cevap(sirayla('msaka'), b)],
          ['yukari', 'Başka bir şey soracağım', () => { cevap(sirayla('mselam')); ciz(ana); }],
        ];
        // sesli söylenen: ilk uyan geçerlidir
        const L = [[/uyandır|uyan|uyuyor|kaldır/, uyandir], [/su dök|yıka|kova|temizle/, temiz('kova')], [/süpür|pis|kırıntı/, temiz('supur')], [/halat|cıvata|kontrol|bakım/, is('kontrol')], [/demir|zincir|çapa|iskele/, demirSoz], [/çay/, () => { kaptan()?.dene('cay', saat()); return 'mcayiste'; }], [/vurmuyor|gelmiyor|öğret|nasıl tut|püf|tavsiye|ne yap/, () => sirayla('mipucu')],
          [/en büyük|kaç kilo|rekor/, () => 'mbuyuk1'], [/kaptan|osman/, () => sirayla('mkaptan')], [/nereli|memleket|baban|aile/, () => sirayla('mnereli')], [/ileride|hayal|büyüyünce|teknen/, () => sirayla('mhayal')], [/fırtına|kork/, () => 'mkorku1'], [/şaka|fıkra|güldür|komik/, () => sirayla('msaka')],
          [/teşekkür|sağ ol|eline sağlık|kolay gelsin/, () => sirayla('mkolay')], [/nasılsın|naber|ne haber|iyi misin/, () => sirayla('mnasil')], [/görüşürüz|hoşça|rastgele|eyvallah/, () => { kapatirken(2600); return sirayla('mson'); }]];
        return { ana, anla(s, ben) { for (const [r, f] of L) if (r.test(s)) { const l = f(ben); return typeof l === 'string' ? cevap(l, ben) : undefined; } cevap(sirayla('mselam'), ben); } };
      } },
  };
}
