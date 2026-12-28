// Dümen kaptandan istenir: anahtar kaptandadır, anahtarsız motor çalışmaz. İzin verince yardımcısı demiri çeker, kaptan anahtarı takıp motoru çalıştırır, dümeni bırakır.
// Kullanılmazsa söylenir, sonra anahtarı alıp demiri yine atar. Durumu isteyen (o gittiyse odayı yöneten) yürütür, öbürleri aynı işi izler.
const ISTER = ['izin2'], ANAHTAR = ['izin3', 'izin4'], ACILDI = ['acildi1', 'acildi2'], GERI = ['geri2'], SAKA = ['saka1', 'saka2', 'saka3'], KIZDI = ['kizdi1', 'kizdi2'], OYALA = ['oyala1', 'oyala2'];
const BOS = 45, DURUR = 75, UYAR = 25, UNUTUR = 240; // dümen boş kalırsa, dümende yol almadan durulursa, önceden söylenir (sn), kızgınlığı geçer

// demir(v): atar ya da çeker · demirde(): zincir dipte mi · yukarida(): zincir toplandı mı · kaptan(): { is, isT }
export function izinKur({ oda, bagli, yolda, demir, demirli, yukarida, kaptan, mico, dumende, hiz, birak, de, bildir, mars, sustur }) {
  let d = '', kim = '', t = 0, bos = 0, yol = 0, uyardi = false, demirAt = true, cek = false, kiz = 0, kizT = -1e9, an = 0, no = 0, dedi = false, takili = false;
  const sec = (l) => l[no++ % l.length];
  const gonder = () => { if (oda().acik) oda().olay({ ne: 'sefer', t: 'izin', d, kim, c: cek ? 1 : 0, a: demirAt ? 1 : 0 }); };
  const gec = (y) => { d = y; t = 0; dedi = false; gonder(); };
  const benim = () => !oda().acik || kim === oda().kimlik || (!oda().kisiler.some((k) => k.id === kim && !k.gizli && !k.yenile) && oda().yonetir);
  function sifirla(haber = true) { if (!d) return; d = ''; cek = false; t = 0; takili = false; if (haber) gonder(); }

  // dümen istenir. true: izin zaten var, geçebilir
  function iste(sozlu = true) {
    if (d === 'hazir') return true;
    if (yolda()) { kim = oda().kimlik; demirAt = true; bos = yol = 0; uyardi = false; takili = true; cek = false; gec('hazir'); return true; } // kaptan sürüyor, motor zaten çalışıyor: yerini verir
    if (d === 'demir' || d === 'anahtar') { bildir(d === 'demir' ? 'Cemil demiri çekiyor, az bekle.' : 'Kaptan anahtarı takıyor, az bekle.', 2.5); return false; }
    const kizgin = kiz > 0 && an - kizT < UNUTUR; if (!kizgin) kiz = 0;
    demirAt = d === 'geri' ? demirAt : bagli() || demirli(); kim = oda().kimlik; bos = yol = 0; uyardi = false; cek = false;
    const cekilir = !bagli() && demirli(), l = kizgin ? SAKA[Math.min(SAKA.length, kiz) - 1] : sec(cekilir ? ISTER : ANAHTAR);
    gec(cekilir ? 'demir' : 'anahtar'); if (sozlu) de(l);
    return sozlu ? false : l;
  }
  // kaptan işe vardı mı; yolu kapalıysa oyuncuyu bekletmez
  const vardi = (is, sn, enCok) => { const k = is === 'demir' ? mico() : kaptan(); return (k.is === is && k.isT > sn) || t > enCok; };
  function geri(kizgin) { if (kizgin) { kiz = an - kizT < UNUTUR ? kiz + 1 : 1; kizT = an; } birak(); cek = false; gec('geri'); de(kizgin ? sec(KIZDI) : demirAt && !bagli() ? sec(GERI) : 'geri3'); }

  function guncelle(dt) {
    an += dt; if (!d) return; t += dt; takili = d === 'hazir' || ((d === 'anahtar' || d === 'demir') && kaptan().is === 'anahtar' && kaptan().isT > 1.1) || (d === 'geri' && takili && !(kaptan().is === 'anahtar' && kaptan().isT > 1));
    if (yolda() && !dumende() && !oda().surucu) return sifirla(benim()); // kaptan kendi yola çıktı
    if (dumende() && d !== 'hazir') { kim = oda().kimlik; cek = false; return gec('hazir'); } // dümeni tutan varsa anahtar yerindedir
    if (!benim()) { if (t > 150 && d !== 'hazir') sifirla(false); return; }
    if (d === 'demir') {
      if (demirli() && vardi('demir', 0.7, 16)) demir(false);
      if (!demirli() && yukarida()) gec('anahtar');
    } else if (d === 'anahtar') {
      if (vardi('anahtar', 2, 14)) { mars(); bos = yol = 0; uyardi = false; gec('hazir'); de(sec(ACILDI)); }
    } else if (d === 'hazir') {
      if (oda().surucu) { bos = 0; return; } // süren kendi hesabını tutar
      const biri = dumende();
      if (cek) { if (demirli() && vardi('demir', 0.7, 16)) demir(false); if (!demirli() && yukarida()) { cek = false; gonder(); } bos = 0; return; } // dümendeyken demir atılmışsa
      if (Math.abs(hiz()) > 0.4) { bos = 0; uyardi = false; if (biri) { yol += dt; } return; }
      bos += dt; const son = biri ? DURUR : yol > 4 ? 7 : BOS; // gezip bırakınca hemen demirler
      if (!uyardi && yol <= 4 && bos > son - UYAR) { uyardi = true; de(sec(OYALA)); }
      if (bos > son) geri(yol <= 4);
    } else if (d === 'geri') {
      if (!dedi && vardi('anahtar', 1, 12)) { dedi = true; sustur(); if (!demirAt || bagli() || demirli()) return sifirla(); t = 0; cek = true; gonder(); }
      if (dedi && cek && vardi('demir', 0.7, 16)) { demir(true); sifirla(); }
    }
  }
  return {
    iste, guncelle, sifirla,
    get durum() { return d; }, get motor() { return d === 'hazir'; }, get takili() { return takili; }, get kizgin() { return kiz; },
    // kaptanın o anki işi (kaptan.js)
    get gorev() { return !cek && (d === 'demir' || d === 'anahtar' || d === 'geri') ? 'anahtar' : ''; },
    // yardımcının işi
    get demirIsi() { return d === 'demir' || cek; },
    // dümene geçen kişi işi üstlenir
    gecti() { kim = oda().kimlik; bos = 0; uyardi = false; if (d !== 'hazir') { d = 'hazir'; } gonder(); },
    // dümendeyken demir dipteyse yardımcı gidip çeker
    demirCek() { if (d !== 'hazir' || cek) return; cek = true; t = 0; kim = oda().kimlik; gonder(); de(sec(ISTER)); },
    haber: () => ({ ne: 'sefer', t: 'izin', d, kim, c: cek ? 1 : 0, a: demirAt ? 1 : 0 }),
    geldi(y, ad) {
      if (!['', 'demir', 'anahtar', 'hazir', 'geri'].includes(y.d)) return; const once = d; d = y.d; kim = String(y.kim ?? ''); cek = !!y.c; demirAt = !!y.a; if (once !== d) { t = 0; dedi = false; bos = yol = 0; uyardi = false; }
      if (once === d) return; if (d === 'hazir' && once === 'anahtar') mars(); if (!once && (d === 'demir' || d === 'anahtar') && ad) bildir(`${ad} kaptandan dümeni istedi.`, 3);
    },
  };
}
