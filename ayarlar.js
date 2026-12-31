// Ayarlar penceresi: solda bölümler, sağda satırlar. Fare, parmak, klavye ve kolla aynı çalışır.
// Hiçbir ayar odadaki başkalarını etkilemez; hepsi bu cihazda saklanır.
import { VARSAYILAN } from './grafik.js';
import { ayar, sakla } from './ayar.js';
import { SURUM } from './surum.js';
import { kol } from './dualsense.js';
import { telKol } from './telkol.js';
import { jiroVar, kolJiro, telefonJiro } from './jirokart.js';
import { kolTanit } from './koltanit.js';
import { yoneticiMi } from './yonetim.js';
import { bildirimIzni } from './davet.js';
import { saatYaz } from './saat.js';
import { GECMIS } from './gecmis.js';
import { okundu, okunmayan, isaretle, hepsiOkundu, tarih, okunmaDinle } from './okunan.js';
import { kayit, adHatasi, adDuzelt } from './kayit.js';
import { hitap, hitapAl, hitapYaz } from './hitap.js';
import { bulut } from './bulut.js';
import { canli } from './canlikaptan.js';
import { yukleme } from './pwa.js';
import { avKaydiAc } from './avkaydi.js';
import { karakterSatirlari, onizleme } from './karakter.js';
import { sozCal } from './sozler.js';
import { gorunum as kilik } from './gorunum.js';
import { SATIRLAR, GORUNUM, gorunum as skorGorunum, gorunumSec, satirAcik, satirSec, skorYerlestir } from './skor.js';
import { sehirAdi } from './sehirsec.js';
import { cizim } from './simge.js';
import { onay } from './onay.js';

const yuzde = (v) => '%' + Math.round(v * 100);
const kirp = (v, a, b) => Math.max(a, Math.min(b, v));
const HAREKET = {
  kol: 'Kamışı DualSense’in kendi jiroskopu oynatır. Telefonun hareketi hiç karışmaz.',
  tel: 'Kol gerekmez. Telefonla dön: görüş döner. Olta sudayken telefonu kaldır, indir, yatır: kamış izler. Sertçe kaldır: tasmala. AT basılıyken aşağı savur: at.',
  takili: 'Yalnız telefon kola tutucuyla takılıysa: kolun yerine telefonun jiroskopu okunur.',
  yok: 'Kamış tuşla, çubukla ya da parmakla oynar.',
};
const VAR = { 0: 'Kapalı', 1: 'Açık' };

const BOLUM_SIMGE = { Karakterim: 'kisi', 'Görüntü': 'tv', Ses: 'ses', 'Kol ve kontrol': 'dumen', 'Oynanış': 'olta', 'Profil ve oda': 'sohbet', 'Güncellemeler': 'yukari' };
// iki sütunlu karolarda yön tuşuyla gidilecek karo: yanda aynı sıradaki, dikeyde en yakın sıradaki; dikeyde sondan başa döner. Yoksa -1
export function komsu(l, i, dx, dy) {
  const k = l.map((e) => e.getBoundingClientRect()), b = k[i]; if (!b) return l.length ? 0 : -1;
  const orta = (r) => r.left + r.width / 2, sec = (aday, puan) => aday.reduce((e, n) => (e < 0 || puan(n) < puan(e) ? n : e), -1), hepsi = l.map((_, n) => n).filter((n) => n !== i);
  if (dx) return sec(hepsi.filter((n) => Math.abs(k[n].top - b.top) < 12 && (k[n].left - b.left) * dx > 4), (n) => Math.abs(k[n].left - b.left));
  const yan = (n) => Math.abs(orta(k[n]) - orta(b)), ileri = hepsi.filter((n) => (k[n].top - b.top) * dy > 12);
  return ileri.length ? sec(ileri, (n) => Math.abs(k[n].top - b.top) * 100 + yan(n)) : sec(hepsi.filter((n) => Math.abs(k[n].top - b.top) > 12), (n) => k[n].top * dy * 100 + yan(n));
}
export function ayarlarKur(o) {
  const { grafik, EN_COK, kaliteAdi, S, titret } = o;
  const oda = () => o.oda(), konus = () => oda().konus, mik = () => konus().mik;
  // --- satır türleri ---
  const kay = (ad, k, enaz, encok, adim, vars, not, { goster = yuzde, sonra = () => {}, ne = ayar } = {}) => ({ ad, tur: 'kay', enaz, encok, adim, vars, not, goster, al: () => ne[k] ?? vars, ver: (v) => { ne[k] = v; sakla(); sonra(v); } });
  const sec = (ad, liste, al, ver, vars, not) => ({ ad, tur: 'sec', liste, al, ver, vars, not }); // liste: [[değer, ad], …]
  const acik = (ad, k, vars, not, sonra = () => {}) => sec(ad, [[1, 'Açık'], [0, 'Kapalı']], () => ayar[k] ?? vars, (v) => { ayar[k] = v; sakla(); sonra(v); }, vars, not);
  const is = (ad, yazi, yap, not) => ({ ad, tur: 'is', yazi, yap, not });
  const ses = (ad, k, not, sonra) => kay(ad, k, 0, 1.5, 0.05, 1, not, { sonra: () => { konus().duzeyler(); sonra?.(); } });
  const yakini = (liste, d) => (typeof d === 'number' && d ? liste.filter(([v]) => v).reduce((a, b) => (Math.abs(b[0] - d) < Math.abs(a[0] - d) ? b : a))[0] : d); // seviyenin ara değeri listede yoksa en yakını işaretli görünür
  // tek tek grafik ayarı: 1–100 sürgü. var0: 0'da tümden kapanır. ters: büyük değer daha az ayrıntı demektir (uzak eşiği)
  const surgu = (ad, k, a, b, { yuvar = 0.01, var0 = false, ters = false } = {}, not) => {
    const oku = () => { const d = grafik.d[k]; if (var0 && !d) return 0; const t = ters ? Math.log(b / Math.max(a, d)) / Math.log(b / a) : (d - a) / (b - a); return kirp(Math.round(1 + t * 99), 1, 100); };
    return { ...kay(ad, k, var0 ? 0 : 1, 100, 1, undefined, not, { goster: (v) => (v ? String(v) : 'Yok') }), al: oku, ver: (v) => { const t = (v - 1) / 99, n = !v ? 0 : ters ? b * (a / b) ** t : a + (b - a) * t; grafik.ozel[k] = v ? Math.round(n / yuvar) * yuvar : 0; grafik.yenile(); grafik.sakla(); o.grafikUygula(grafik.seviye); } };
  };
  const ozel = (ad, k, liste, not) => sec(ad, liste, () => yakini(liste, grafik.d[k]), (v) => { grafik.ozel[k] = v; grafik.sakla(); o.grafikUygula(grafik.seviye); }, undefined, not);

  let guncN = 20; // liste parça parça açılır: 300 sürümü birden çizmek telefonu yorar
  const BOLUM = {
    'Güncellemeler': () => [
      is(`Sürüm: ${SURUM.ad}`, () => (o.guncel().yeni ? 'Güncelle' : bakti || 'Yeni sürüm var mı?'), async () => { sonTik = sonTik.filter((t) => Date.now() - t < 4000).concat(Date.now()); if (sonTik.length >= 5) { sonTik = []; return yonetici(); } if (o.guncel().yeni) return o.guncel().uygula(); bakti = 'Bakılıyor…'; ciz(); bakti = (await o.guncel().denetle()) ? '' : 'Güncel ✓'; ciz(); setTimeout(() => { bakti = ''; }, 4000); }, 'Yeni sürüm çıkınca ekranda hatırlatılır, ne zaman güncelleyeceğini sen seçersin. Oyunu kapatıp açınca da yeni sürüm gelir.'),
      ...(okunmayan() ? [is(`${okunmayan()} okunmamış güncelleme`, () => 'Hepsini okudum', hepsiOkundu, 'Okuduğunun üstüne dokun (kolda X): işareti kalkar. En yenisi üstte.')] : []),
      ...GECMIS.slice(0, guncN).map((g) => ({ ad: g.surum ?? String(g.no), tur: 'gunc', g, not: okundu(g.no) ? 'Okudun.' : 'Okuyunca üstüne dokun (kolda X, klavyede Enter): işareti kalkar.' })),
      ...(GECMIS.length > guncN ? [is('Daha eski sürümler', () => `${GECMIS.length - guncN} tane daha`, () => { guncN += 20; ciz(); })] : []),
    ],
    Karakterim: () => karakterSatirlari(() => onizle.goster()),
    'Görüntü': () => [
      { ...kay('Grafik kalitesi', 'kalite', 1, EN_COK, 1, undefined, '', { goster: (v) => `${v} · ${kaliteAdi(v)}` }), al: () => grafik.seviye, ver: (n) => o.kaliteSec(n), notAl: () =>
        `1 en akıcısı, ${EN_COK} en güzeli. Çözünürlük, gölge, su, ada ve ayrıntı birlikte değişir. ${grafik.ozelMi ? 'Aşağıda kendin değiştirdiklerin var. ' : !grafik.secili && grafik.oto ? 'Cihazına göre otomatik seçildi. ' : ''}Uygulayınca aşağıdaki ayrıntılar o seviyeye döner. Kol, misina ve balık her seviyede aynıdır. Ekran kartın: ${grafik.gpu || 'bilinmiyor'}.` },
      is('Bana uygun olanı bul', () => (o.olcuyor() ? 'Ölçülüyor…' : 'Ölç'), () => { taslak.delete('Görüntü|Grafik kalitesi'); o.grafikOlc().then(ciz); }, 'Birkaç saniye ölçer, bu bilgisayarın rahat kaldırdığı kaliteyi seçer. Başka ağır program açıksa düşük bulur.'),
      { ...kay('Çözünürlük', 'coz', 20, 100, 1, undefined, '', { goster: (v) => '%' + v }), al: () => grafik.coz || kirp(Math.round(o.olcek() / devicePixelRatio * 100), 20, 100), ver: (c) => { grafik.coz = c; grafik.sakla(); o.boyutla(); }, notAl: () => `Şu an ${o.boyut()}. Yükseldikçe görüntü keskinleşir, ekran kartı daha çok yorulur.` },
      acik('Kasınca çözünürlüğü düşür', 'otoCoz', 1, 'Oyun takılınca görüntü geçici olarak biraz yumuşar, düzelince geri gelir.', () => { grafik.kis = 1; o.boyutla(); }),
      ozel('Kare sınırı', 'sinir', [[30, '30'], [40, '40'], [60, '60'], [0, 'Yok']], 'Saniyede en çok kaç görüntü çizilsin. Düşük sınır bilgisayarı serinletir, kolun hissi değişmez.'),
      sec('Pil koruma', [[2, 'Otomatik'], [1, 'Hep açık'], [0, 'Kapalı']], () => ayar.pil ?? 2, (v) => { ayar.pil = v; sakla(); }, 2, 'Otomatikte telefon ya da fişsiz bilgisayar 10 saniye kıpırdamazsan daha az çizer; balık vurunca hemen tam hıza döner. Hep açıkta en çok 30 kare çizilir.'),
      sec('Kare sayısını göster', [[1, 'Açık'], [0, 'Kapalı']], () => (grafik.kare ? 1 : 0), (v) => { grafik.kare = !!v; grafik.sakla(); document.getElementById('kareSay').hidden = true; }, 0),
      kay('Parlaklık', 'parlaklik', 0.6, 1.5, 0.05, 1, 'Ekran karanlık ya da çok parlak geliyorsa.', { sonra: o.isikVer }),
      is('Oyun saati', () => saatYaz(), () => { ac(false); o.saat().ac(); }, 'Günler uzun, geceler kısadır; karanlık 45 dakikada geçer. Saat teknede herkes için aynıdır. Değiştirmek için oylama açılır. Kısayol: Z.'),
      kay('Görüş açısı', 'gorus', 55, 95, 1, 75, 'Büyüdükçe çevreyi daha çok görürsün, kamış küçülür.', { goster: (v) => v + '°', sonra: o.boyutla }),
      kay('Dalga sallantısı', 'sallanti', 0, 1.5, 0.1, 1, 'Miden bulanırsa azalt.'),
      acik('Bulut ve yağmur', 'hava', 1, 'Hava oyun saatine göre değişir. Kapatırsan sende hep açık olur, balığa etkisi çok azdır.'),
      surgu('Uzak ayrıntı', 'uzak', grafik.telefon ? 0.6 : 0.3, grafik.telefon ? 6 : 4, { ters: true }, 'Uzaktaki küçük parçalar çizilsin mi. Oyun kasıyorsa azalt: yakındaki hiçbir şey değişmez.'),
      surgu('Gölge', 'golge', 256, grafik.telefon ? 1536 : 2048, { yuvar: 64, var0: true }, '0 gölgeyi kapatır. Büyüdükçe gölgenin kenarı netleşir.'),
      surgu('Su yansıması', 'yansima', 96, grafik.telefon ? 512 : 768, { yuvar: 32, var0: true }, '0 yansımayı kapatır. Büyüdükçe suda tekne ve adalar netleşir.'),
      surgu('Su ayrıntısı', 'suSik', 0.4, 1, {}, 'Uzaktaki dalgaların sıklığı. Teknenin çevresi hep aynıdır.'),
      surgu('Ada ayrıntısı', 'ada', 0.3, 1, { yuvar: 0.05 }, 'Uzaktaki adaların ağacı, kayası ve evi.'),
      ozel('İnsan ayrıntısı', 'hafifInsan', [[true, 'Hafif'], [false, 'Ayrıntılı']], 'Oda kalabalıksa hafif seç.'),
      ozel('Yüzey parlaklığı', 'sadeMalzeme', [[true, 'Sade'], [false, 'Gerçekçi']]),
      { ...kay('Martı', 'marti', 0, 16, 1, undefined, 'Gökte kaç martı uçsun.', { goster: (v) => (v ? String(v) : 'Yok') }), al: () => grafik.d.marti, ver: (v) => { grafik.ozel.marti = v; grafik.yenile(); grafik.sakla(); o.grafikUygula(grafik.seviye); } },
      surgu('Su zerreleri', 'zerre', 4, 420, { yuvar: 1, var0: true }, 'Havada uçuşan serpinti.'),
      { ...kay('Misina kalınlığı', 'ipKalin', 0.8, 2, 0.05, 1, 'Misinayı seçemiyorsan artır. Yalnız görüntüdür.', { ne: grafik.ozel }), al: () => grafik.d.ipKalin, ver: (v) => { grafik.ozel.ipKalin = v; grafik.yenile(); grafik.sakla(); }, vars: undefined },
    ],
    Ses: () => [
      sec('Ses', [[1, 'Açık'], [0, 'Kapalı']], () => (ayar.sesAcik === 0 ? 0 : 1), (v) => { if ((ayar.sesAcik === 0 ? 0 : 1) !== v) konus().sesDegistir(); }, 1, 'Bütün sesler. Mikrofonunu etkilemez. Kısayol: L.'),
      ses('Genel ses', 'sesGenel'),
      ses('Arkadaşların sesi', 'sesKonusma', 'Kişi kişi ayarı Profil ve oda bölümünde.'),
      ses('Hazır sözler', 'sesOyuncu', 'Oyuncuların sesli sözleri. Kendi sesini Karakterim, Ses bölümünden seçersin.', () => sozCal('rastgele', kilik.kod)),
      acik('Söz önerisi', 'sesOto', 1, 'İri balık vurunca, kaçınca ve kepçe gerekince bir söz önerir. Kabul edersen kendi sesinle söylenir, etmezsen kimse konuşmaz.'),
      ses('Kaptanın sesi', 'sesKaptan', 'Osman Kaptan’ın konuşması. 0 yaparsan yalnız yazısı kalır.'),
      ses('Radyo ve televizyon', 'sesYayin', 'Yalnız sende değişir. Radyoyu radyodan, televizyonu ve YouTube’u televizyondan aç.'),
      sec('Televizyon görüntüsü', [[2, 'Otomatik'], [1, 'Az veri'], [0, 'Kapalı']], () => ayar.gVideo ?? 2, (v) => { ayar.gVideo = v; sakla(); }, 2, 'Otomatikte mobil veride düşük kalite iner. Televizyondan uzaklaşınca video durur. Kapalıda video hiç inmez, radyo çalışır.'),
      ses('Oyun sesleri', 'sesOyun', 'Olta, balık vuruşu, savurma, zil.', () => S.savurma(0.4)),
      ses('Makara ve kalama', 'sesMakara', 'Kendi makineni sararken ve balık misina alırken çıkan ses.', () => S.makara()),
      ses('Başkalarının makarası', 'sesUzakMakara', 'Teknedeki öbür oltaların uzaktan gelen sesi.', () => S.uzakDeneme()),
      ses('Balık ve su sıçraması', 'sesSu', '', () => S.sicrama(0.25)),
      ses('Dalga', 'sesDeniz', 'Dalga ve tekneye vuran su.'),
      ses('Rüzgâr', 'sesRuzgar'),
      ses('Martı', 'sesMarti'),
      ses('Motor', 'sesMotor'),
      kay('Konuşunca oyunu kıs', 'sesKisma', 0, 1, 0.05, 0.7, 'Biri konuşurken deniz ve oyun sesi ne kadar çekilsin.', { sonra: () => konus().duzeyler() }),
    ],
    Mikrofon: () => [
      sec('Mikrofon', [[1, 'Açık'], [0, 'Kapalı']], () => (mik().istek ? 1 : 0), (v) => mik().sec(v === 1), 1, 'Tekneye binince açılır. Kısayol: M, kolda L1 ya da mikrofon tuşu.'),
      sec('Konuşma şekli', [[0, 'Sürekli açık'], [1, 'Bas konuş']], () => ayar.basKonus ?? 0, (v) => { ayar.basKonus = v; sakla(); if (v && !mik().istek) mik().sec(true); mik().ayarla(); konus().yaz(); }, 0, 'Bas konuşta tuşu basılı tuttukça sesin gider: klavyede C, telefonda Konuş düğmesi, kolda aşağıda seçtiğin tuş. Bırakınca 1 saniye sonra kapanır.'),
      sec('Kolda konuşma tuşu', [[0, 'L1 / LB'], [1, 'Dokunmatik yüzey']], () => ayar.konusTusu ?? 0, (v) => { ayar.konusTusu = v; sakla(); }, 0, 'Bas konuşta kullanılır. Dokunmatik yüzeyi seçersen ayrıntılar L1 tuşuna geçer. Koldaki mikrofon tuşu ikisinde de konuşturur.'),
      { ad: 'Mikrofon düzeyi', tur: 'cubuk', al: () => mik().ham, not: 'Konuşurken yeşile çıkmalı. Hep kırmızıdaysa kazancı düşür.' },
      sec('Kendini dinle', [[1, 'Açık'], [0, 'Kapalı']], () => (mik().sinama === 'dinle' ? 1 : 0), (v) => mik().sina(v ? 'dinle' : olcMu()), 0, 'Sesin 0,2 saniye sonra sana geri gelir. Kulaklıkla dene, hoparlörde çınlar. Pencere kapanınca kapanır.'),
      sec('Mikrofon cihazı', null, () => mik().cihazAd, (y) => mik().cihazSec(y), undefined, 'Yanlış mikrofon seçiliyse buradan değiştir.'),
      kay('Mikrofon kazancı', 'mikGuc', 0, 2, 0.1, 1, 'Arkadaşların seni az duyuyorsa artır.', { sonra: () => mik().ayarla() }),
      kay('Gürültü kapısı', 'mikKapi', 0, 1, 0.05, 0.5, 'Konuşmadığın anlarda sesi kısar. Sözlerinin başı yutuluyorsa düşür, klavye sesi gidiyorsa artır.', { sonra: () => mik().ayarla() }),
      acik('Gürültü azaltma', 'mikGurultu', 1, 'Vantilatör, uğultu gibi sürekli sesleri siler.', () => mik().yenidenAl()),
      acik('Yankı engelleme', 'mikYanki', 1, 'Hoparlör kullanıyorsan açık kalsın.', () => mik().yenidenAl()),
      acik('Otomatik ses seviyesi', 'mikOto', 1, 'Alçak ve yüksek konuşmayı dengeler.', () => mik().yenidenAl()),
    ],
    'Kol ve kontrol': () => [
      { ad: 'Kol', tur: 'bilgi', al: () => telKol.durum(), not: 'Telefonda önce kolu telefonun Bluetooth ayarından eşleştir: Create ile PS tuşunu birlikte basılı tut. Sonra bir tuşa bas.' },
      jiroVar() ? { ad: 'Jiroskop', tur: 'bilgi', al: () => (telKol.acik ? 'Açık · telefondan' : 'Açık · koldan'), not: 'Kamış kolunla birlikte kalkar, tasmalar ve yatar.' }
        : is('Jiroskop', () => (navigator.hid ? 'Jiroskopu aç' : 'Neden kapalı?'), async () => {
          if (!navigator.hid) { not.textContent = telKol.engel(); return; }
          not.textContent = 'Bağlanıyor…'; const [, soz] = await kolJiro(o.kolBagla); if (ayar.jiro !== 'takili' && kol.aygit?.opened) { ayar.jiro = 'kol'; sakla(); } ciz(); not.textContent = soz;
        }, telKol.engel() || 'Bluetooth eşleşmesi tuşlara yeter, jiroskop ayrıca izin ister. Dokun, çıkan listeden DualSense’i seç.'),
      ...(!jiroVar() && kol.duz && telKol.var ? [is('Telefonun jiroskopu', () => 'Telefonunkini kullan', async () => { not.textContent = 'Ölçülüyor…'; const [, soz] = await telefonJiro(); ciz(); not.textContent = soz; }, 'Telefon tutucuyla kola takılıysa onun hareketi kolunki yerine geçer.')] : []),
      sec('Hareketle oynama', [['kol', telKol.var ? 'DualSense' : 'Açık'], ...(telKol.var ? [['tel', 'Telefon'], ['takili', 'Kola takılı telefon']] : []), ['yok', 'Kapalı']], () => ayar.jiro, async (v) => {
        const t = await telKol.sec(v); ciz(); if (!t) { not.textContent = 'Hareket izni verilmedi. Düğmeye ekrandan dokun, çıkan soruya izin ver.'; return; }
        if (v === 'tel' && kol.bagli) not.textContent = 'Kol bağlıyken kol geçerli. Kolu kapatınca telefon kamış olur.';
        else if (v === 'tel' || v === 'takili') setTimeout(() => { if (acikMi && bolum === 'Kol ve kontrol') { ciz(); if (v === 'tel' && !telKol.egim) not.textContent = 'Telefondan hareket gelmiyor. Bu telefonda jiroskop olmayabilir.'; } }, 1500);
      }, 'kol', HAREKET[ayar.jiro]),
      ...(telKol.canli() || ((ayar.jiro === 'tel' || ayar.jiro === 'takili') && telKol.var) ? [
        { ad: 'Dene', tur: 'hareket', not: 'Kaldırınca nokta yukarı, yana yatırınca yana gider. Sertçe kaldırınca “Tasma” yanar. Kaymışsa kalibre et.' },
        is('Kalibrasyon', () => 'Kalibre et', async () => {
          not.textContent = 'Rahat ettiğin gibi tut, iki saniye kıpırdatma…'; const s = await telKol.kalibre(); ciz(); if (s === 'tamam') titret([0.5, 0.5, 0.15]);
          not.textContent = s === 'tamam' ? 'Tamam. Bu tutuş artık kamışın düz hali.' : s === 'kipir' ? 'Ölçerken kıpırdadı. Sabit tutup yeniden bas.' : 'Hareket verisi gelmiyor.';
        }, 'Rahat tutuşunu ve jiroskopun kaymasını ölçer. Kamış yamuk duruyorsa ya da görüş kendi kendine dönüyorsa bas.'),
      ] : []),
      ...(ayar.jiro === 'tel' && telKol.var ? [
        kay('Telefonla bakış hızı', 'telDon', 0, 3, 0.1, 1.2, 'Telefonla dönünce görüş ne kadar dönsün. 0: yalnız parmakla bak.'),
        kay('Tasmalama hassasiyeti', 'telTasma', 0.5, 2, 0.1, 1, 'Artırınca daha hafif bir kaldırış tasmalar.'),
      ] : []),
      ...(kol.yalin ? [sec('Sağ çubuk kamışta', [['suda', 'Olta sudayken'], ['cek', 'Balık çekerken'], ['yok', 'Hiç']], () => ayar.sagCubuk ?? 'suda', (v) => { ayar.sagCubuk = v; sakla(); }, 'suda', 'Çubuğu yukarı itince kamış kalkar, hızlı itince tasmalar. R1 de aynı işi yapar.')] : []),
      ...(kol.duz ? [is('Tuşlar', () => 'Tuşları tanıt', () => { kolTanit.baslat((t) => { ciz(); not.textContent = t ? 'Tuşlar kaydedildi.' : 'Değişiklik yapılmadı.'; }); }, 'Bir tuş yanlış iş yapıyorsa ya da kolun tanınmadıysa: sırayla sorulan tuşlara bas, bu kol için saklanır.'),
        ...(kolTanit.tanimli(kol.duz.id) ? [is('Tuş düzeni', () => 'Eskiye dön', () => kolTanit.sil(kol.duz.id), 'Senin tanıttığın düzeni siler.')] : [])] : []),
      ...(navigator.vibrate && navigator.maxTouchPoints > 0 && !kol.aygit?.opened ? [sec('Titreşim nerede', [['oto', 'Oto'], ['kol', 'Kol'], ['telefon', 'Telefon'], ['ikisi', 'İkisi']], () => ayar.titYer ?? 'oto', (v) => { ayar.titYer = v; sakla(); o.titret([0.7, 0.7, 0.4]); }, 'oto', 'Kol titremiyorsa Telefon seç. Seçince kısa bir deneme yapar.')] : []),
      ...(kol.bagli && !kol.yalin ? [is('Kol ayarı', () => 'Başlat', o.kolAyari, 'Kolun yönlerini ve atış gücünü senin hareketinden adım adım ölçer.')] : []),
      ...(matchMedia('(hover:hover)').matches || kol.bagli ? [is('Tuşlarını ata', () => 'Aç', () => o.tusAta(), 'Hangi iş hangi tuşta olsun, sen seç: klavye ve kol ayrı saklanır. Tuş çakışırsa iki iş yer değiştirir, uygulamadan önce sana gösterir.')] : []),
      sec('Kalama adımı', [[1, '%1'], [5, '%5'], [10, '10 kademe']], () => ayar.kalAdim ?? 1, (v) => { ayar.kalAdim = v; sakla(); }, 1, 'Bir basışta kalama ne kadar değişsin. Basılı tutunca hızlanır.'),
      kay('Tetik sertliği', 'tetik', 0, 1.4, 0.05, 1, 'DualSense’in tetik direnci. Buradayken R2 ile deneyebilirsin.'),
      kay('Titreşim gücü', 'titresim', 0, 1.8, 0.05, 1, '', { sonra: () => titret([0.7, 0.7, 0.2]) }),
      sec('Boşluk hassasiyeti', [[0, 'Az'], [1, 'Orta'], [2, 'Çok']], () => ayar.boslukHassas ?? 1, (v) => { ayar.boslukHassas = v; sakla(); }, 1, 'Misina boşluğunun vuruşu ne kadar zayıflattığı.'),
      kay('Kamış hassasiyeti', 'hassas', 0.5, 2, 0.05, 1, 'Kolu ne kadar oynatınca kamış ne kadar gitsin.'),
      kay('Çubukla bakış hızı', 'bakHiz', 0.4, 2, 0.1, 1),
      kay('Teknenin gaz hassasiyeti', 'gazHas', 0.5, 2, 0.1, 1, 'Artırınca tekne gaza daha çabuk uyar. Kademe yok: çubuğu ne kadar itersen tekne o hıza ağır ağır çıkar.'),
      kay('Jiroskopla bakış', 'jiroGuc', 0, 2, 0.1, 1, 'Kolu çevirdikçe görüş döner. Olta elinde değilken (iskelede, teknede, dümende) yukarı aşağı da bakarsın. 0: kapalı.'),
      sec('Sağ-sol yönü', [[1, 'Düz'], [-1, 'Ters']], () => ayar.gyIsaret, (v) => { ayar.gyIsaret = v; sakla(); }, 1, 'Kolu çevirince görüş ters dönüyorsa değiştir.'),
      sec('Yukarı-aşağı bakış', [[0, 'Düz'], [1, 'Ters']], () => ayar.bakTers ?? 0, (v) => { ayar.bakTers = v; sakla(); }, 0),
      kay('Fare hızı', 'fareHiz', 0.3, 2.5, 0.1, 1),
      kay('Telefon tuşlarının boyu', 'tusBoy', 0.7, 1.4, 0.05, 1, '', { sonra: gorunum }),
    ],
    'Oynanış': () => { const oy = o.oynanis(); return [
      ...oy.filter((s) => s.herkes), ...(oy.some((s) => s.sev && s.al() !== s.vars) ? [is('Seviyeleri normale al', () => 'Hepsi Normal', () => { for (const s of tumSatir().map(sar)) if (s.sev && !ayni(s.al(), s.vars)) s.ver(s.vars); }, 'Bu türün bütün seviyelerini oyunun kendi hâline döndürür. Uygula deyince geçerli olur.')] : []).map((s) => ({ ...s, grup: 'Zorluk seviyeleri' })),
      ...[...oy.filter((s) => !s.herkes),
      acik('Olta çarpması', 'oltaCarp', 1, 'Açıkken kamış direğe, tavana, küpeşteye değince yaslanır, sert vurursan yıpranır. Kapalıyken hiçbir yere takılmaz.'),
      sec('Balık bulucu', [[1, 'Gerçek yankı'], [3, 'Kolay, balık resimli']], () => (ayar.bulucu === 3 ? 3 : 1), (v) => { ayar.bulucu = v; sakla(); }, 1, 'Gerçek yankı: ince yeşil iz ufak balık, kalın kırmızı yay iri balık; izler sıklaşınca altında sürü var. Kolay: balıklar resimle çizilir.'),
      acik('Yön göstergesi', 'radar', 1, 'Balıklar hangi yanda: ön, arka, sağ, sol. Yukarısı baktığın yerdir.'),
      kay('Bulucu boyu', 'bulucuBoy', 0.6, 1.5, 0.05, 1, '', { sonra: gorunum }),
      kay('Yazı boyu', 'yaziBoy', 0.8, 1.4, 0.05, 1, 'Oyun içi yazılar ve haberler.', { sonra: gorunum }),
      sec('Tuş yardımı', [[1, 'Açık'], [0, 'Kapalı']], () => (o.tusYardimi() ? 1 : 0), (v) => o.tusYardimi(!!v), 0, 'Sol alttaki tuş listesi açık dursun. Kol bağlıyken kolun tuşlarını gösterir. Kısayol: H ya da dokunmatik yüzeye basmak.'),
      is('Sandalyeler', () => 'Yerine diz', o.sandalyeDiz, 'Çekilen sandalyeleri ilk yerlerine koyar. Oturulan sandalyeye dokunmaz.'),
      is('Namaz vakti', sehirAdi, () => o.sehirSec(ciz), 'İlini seç: ışıklı tabela oranın bugünkü vakitlerini gösterir, mescidin kıblesi de ona göre döner. Teknedeki tabelaya bakıp da seçebilirsin.'),
      acik('Vakit girince haber ver', 'ezan', 1, 'İmsak, öğle, ikindi, akşam ve yatsıda bir kez yazar.'),
      sec('Kaptan ne kadar konuşsun', [[1, 'Gerektiğinde'], [2, 'Sohbeti bol'], [0, 'Yalnız sorunca']], () => ayar.kaptan ?? 1, (v) => { ayar.kaptan = v; sakla(); }, 1, 'Uzaktayken ve sen iskeledeyken susar. Aynı sözü üst üste söylemez.'),
      ...(canli.kurulu ? [sec('Kaptana soru yaz', [[0, 'Kapalı'], [1, 'Açık']], () => ayar.canli ?? 0, (v) => { ayar.canli = v; sakla(); if (v) canli.yokla().then(() => ciz()); }, 0, (ayar.canli && canli.hazir === false ? 'Şu an bağlanamıyor, kaptan hazır sözleriyle cevap verir. ' : '') + 'Cevabı yapay zekâ (Claude) yazar. Sorun ve o anki deniz durumu internete gider; adın gitmez, oyun konuşmayı saklamaz. Günde 20 soru. Adını, telefonunu, adresini yazma.')] : []),
      ...(yukleme.kurulu ? [] : [is('Uygulama olarak yükle', () => (yukleme.sonuc || (yukleme.hazir ? 'Yükle' : yukleme.ios ? 'Bağlantıyı kopyala' : 'Nasıl?')), async () => { await yukleme.yap(); ciz(); }, yukleme.not)]),
      ...(yoneticiMi() ? [is('Yönetici paneli', () => 'Aç', yonetici, 'Kişiler, odaları (Aile, İş, Yedek), kullanıcı adları ve ilk şifreler. Şifreyle açılır.')] : []),
      ].map((s) => ({ ...s, grup: 'Yalnız sende' })),
    ]; },
    'Skor ve kayıt': () => [
      sec('Skor görünümü', Object.keys(GORUNUM).map((g) => [g, g]), skorGorunum, gorunumSec, 'Sade', 'Aşağıdan satır satır da seçebilirsin. Skora tıklayınca katlanır. Kısayol: J.'),
      sec('Skorun yeri', [['sol', 'Sol üst'], ['sag', 'Sağ üst']], () => ayar.skorYer ?? 'sol', (v) => { ayar.skorYer = v; sakla(); skorYerlestir(); }, 'sol', 'Telefonda hep sol üstte durur.'),
      ...Object.entries(SATIRLAR).map(([k, s]) => sec(s.ad, [[1, 'Göster'], [0, 'Gizle']], () => (satirAcik(k) ? 1 : 0), (v) => satirSec(k, !!v), undefined, s.not)),
    ],
    Profil: () => {
      const u = kayit.uye, oz = kayit.ozet();
      if (!kayit.var) return [is('Giriş yapmadın', () => 'Giriş yap', o.kisiDegis, 'Kullanıcı adını ve ilk şifreni teknenin yöneticisi verir.')];
      const seslen = { ad: 'Hitap şekli', tur: 'yazi', maks: 16, al: () => hitapAl(), bitti: (v) => hitapYaz(v), not: `Kaptan sana böyle seslenir: abi, reis, hocam ya da ne istersen. Boş kalırsa adınla. Şimdi: ${hitap()}` };
      return [
        ...(u ? [
          { ad: 'Kullanıcı adın', tur: 'bilgi', al: () => u.u, not: 'Teknede bu ad görünür. Değiştirmek için yöneticiye söyle.' },
          { ad: 'Adın soyadın', tur: 'yazi', maks: 40, al: () => kayit.ad, bitti: (v) => (v === kayit.ad ? '' : adHatasi(v) || bulut.adDegis(adDuzelt(v))), not: 'Yalnız sen ve yönetici görür.' }, seslen,
          is('Şifren', () => 'Değiştir', () => { ac(false); oda().formAc('sifre'); }, '6 rakam. Unutursan yönetici yenisini verir, balıkların yerinde kalır.'),
        ] : [
          { ad: 'Eski kayıt', tur: 'bilgi', al: () => kayit.ad, not: `Ad ve PIN’le açılmış. Teknede ${kayit.kisa} olarak görünürsün.` }, seslen,
          is('Kullanıcı adın var mı?', () => 'Onunla gir', () => { ac(false); oda().formAc('giris'); }, 'Yönetici verdiyse gir: bu cihazdaki balıkların yeni hesabına eklenir.'),
        ]),
        { ad: 'Avın', tur: 'bilgi', al: () => `${oz.adet} balık · ${oz.kg.toFixed(1)} kg · ${oz.puan} puan`, not: 'Ayrıntısı Balıklarım ekranında.' },
        is('Balıklarım', () => 'Aç', () => avKaydiAc(), 'Tuttuğun türler, en büyükleri ve son avların.'),
        ...(bulut.acik ? [is('Balık yedeği', () => bulut.durum, () => { bulut.calis(); setTimeout(ciz, 2500); }, 'Her balık önce bu cihaza, sonra buluta yazılır. İnternet yoksa sırada bekler.')] : []),
        ...(u ? [{ ad: 'Oyun kaydı', tur: 'bilgi', al: () => 'Açık', not: 'Teknenin yöneticisi ne zaman oynadığını, hangi merada kaldığını, ne tuttuğunu, oyun paranı ve hangi düğmeye kaç kez bastığını görür. Konuşma ve yazışma kaydedilmez. 90 gün sonra silinir.' }] : []),
        ...(u ? [is('Eski kaydımı getir', () => 'Getir', () => { ac(false); oda().formAc('getir'); }, 'Eskiden ad soyad ve PIN’le girdiysen o balıkları hesabına ekler.')] : []),
        ...(u ? [is('Çıkış yap', () => 'Çıkış', o.kisiDegis, 'Bu cihazda başkası oynayacaksa. Balıkların silinmez, kullanıcı adınla geri gelirsin.')] : []),
      ];
    },
    Oda: () => [
      ...(oda().acik ? [is('Arkadaşlarını çağır', () => 'Çağır', () => { not.textContent = oda().davet.cagir(); }, 'Oyunu açık olup teknede olmayanlara “seni oyuna bekliyor” haberi gider.'),
        is('Mesajla davet et', () => 'Gönder', async () => { not.textContent = await oda().davet.paylas(); }, 'Oyunu kapalı olanlara WhatsApp gibi bir uygulamadan bağlantıyla davet gönderir.')] : []),
      acik('Davetleri göster', 'davet', 1, 'Arkadaşın çağırınca haber gelsin. Kapatırsan hiçbiri görünmez.'),
      ...(bildirimIzni() === 'yok' ? [] : [is('Cihaz bildirimi', () => ({ granted: 'Açık', denied: 'Tarayıcı engelliyor' })[bildirimIzni()] ?? 'İzin ver', async () => { if (bildirimIzni() === 'default') await oda().davet.izinAl(); ciz(); }, 'Oyun arka plandayken davet ekranına bildirim olarak düşer. Oyun tümden kapalıyken gelmez. Engelliyse tarayıcının site ayarından aç.')]),
      ...oda().kisiler.filter((k) => k.id !== oda().kimlik).map((k) => ({ ad: `${k.ad} · sesi`, tur: 'kay', enaz: 0, encok: 2, adim: 0.1, vars: 1, goster: (v) => (v ? yuzde(v) : 'Susturuldu'), al: () => ayar.kisiSes?.[k.id] ?? 1, ver: (v) => { ayar.kisiSes = { ...ayar.kisiSes, [k.id]: v }; sakla(); }, not: 'Yalnız sende değişir.' })),
      is(oda().acik ? `Teknedesin · ${oda().kisiler.length} kişi` : `Teknede ${oda().kisiler.length} kişi var`, () => (oda().acik ? 'Tekneden in' : 'Tekneye bin'), () => { if (oda().acik) oda().in(); else { ac(false); oda().bin(); } }, 'Tekne hep açık: istediğin zaman biner, istediğin zaman inersin.'),
    ],
  };
  let sonTik = [];
  const yonetici = () => { ac(false); oda().uyelik.panel(); };
  yukleme.dinle(() => { if (acikMi) ciz(); });
  const ADLAR = Object.keys(BOLUM_SIMGE);
  // on bölüm yediye indi: birbirine yakın olanlar tek sayfada, başlık altında durur. Eski adla açan da doğru sayfaya düşer
  const ESKI_AD = { Mikrofon: 'Ses', Profil: 'Profil ve oda', Oda: 'Profil ve oda', 'Skor ve kayıt': 'Oynanış' };
  { const B = { ...BOLUM }, gr = (grup, ad) => B[ad]().map((x) => (x.grup ? x : { ...x, grup }));
    BOLUM.Ses = () => [...gr('Ses düzeyi', 'Ses'), ...gr('Mikrofon', 'Mikrofon')];
    BOLUM['Oynanış'] = () => [...B['Oynanış'](), ...gr('Skor', 'Skor ve kayıt')];
    BOLUM['Profil ve oda'] = () => [...gr('Tekne ve arkadaşlar', 'Oda'), ...gr('Hesabın', 'Profil')]; }
  // seyrek açılan satırlar katlı durur; arama onları da bulur
  const INCE = {
    'Görüntü': ['Kasınca çözünürlüğü düşür', 'Kare sınırı', 'Pil koruma', 'Kare sayısını göster', 'Uzak ayrıntı', 'Gölge', 'Su yansıması', 'Su ayrıntısı', 'Ada ayrıntısı', 'İnsan ayrıntısı', 'Yüzey parlaklığı', 'Martı', 'Su zerreleri', 'Misina kalınlığı'],
    'Oynanış': Object.values(SATIRLAR).map((x) => x.ad),
    Ses: ['Söz önerisi', 'Makara ve kalama', 'Başkalarının makarası', 'Balık ve su sıçraması', 'Dalga', 'Rüzgâr', 'Martı', 'Motor', 'Konuşunca oyunu kıs', 'Kolda konuşma tuşu', 'Mikrofon kazancı', 'Gürültü kapısı', 'Gürültü azaltma', 'Yankı engelleme', 'Otomatik ses seviyesi'],
    'Kol ve kontrol': ['Sağ çubuk kamışta', 'Kalama adımı', 'Boşluk hassasiyeti', 'Tuşlar', 'Tuş düzeni', 'Çubukla bakış hızı', 'Teknenin gaz hassasiyeti', 'Sağ-sol yönü', 'Yukarı-aşağı bakış', 'Fare hızı'],
  };
  let ince = false;
  const tumSatir = () => BOLUM[bolum]();
  function gorunen() {
    const l = tumSatir(), k = INCE[bolum]; if (!k) return l;
    const i = l.filter((s) => k.includes(s.ad)); if (!i.length) return l;
    const n = i.filter((s) => taslak.has(bolum + '|' + s.ad)).length;
    return [...l.filter((s) => !i.includes(s)), is('Ayrıntılı ayarlar', () => (ince ? 'Gizle' : `Göster (${i.length})`), () => { ince = !ince; }, n && !ince ? `${n} değişikliğin burada, Uygula deyince geçerli olur.` : 'Çoğu kişinin dokunması gerekmez.'), ...(ince ? i : [])];
  }
  let tanitti = false; // okunmamış varsa Ayarlar ilk açılışta o sayfadan başlar
  okunmaDinle(() => { for (const d of document.querySelectorAll('.guncRozet')) { d.textContent = okunmayan() > 9 ? '9+' : okunmayan(); d.hidden = !okunmayan(); } });
  // --- taslak: değişiklik "Uygula" denince geçerli olur ---
  // canlı satırlar (ses, parlaklık, boy) hemen duyulur ya da görülür, vazgeçilince eski hâline döner
  const taslak = new Map(); let kilikIlk = '', acikAd = '';
  const CANLI = new Set(['Parlaklık', 'Görüş açısı', 'Bulucu boyu', 'Yazı boyu', 'Telefon tuşlarının boyu', 'Titreşim gücü', 'Tetik sertliği']);
  const HEMEN = new Set(['Oyun türü', 'Kendini dinle', 'Mikrofon cihazı', 'Hareketle oynama']); // denemesi ya da izni o anda gerekir
  const ICERIDE = new Set(['Seviyeleri normale al', 'Ayrıntılı ayarlar', 'Tuşlarını ata', 'Namaz vakti', 'Bana uygun olanı bul', 'Jiroskop', 'Telefonun jiroskopu', 'Kalibrasyon', 'Sandalyeler', 'Uygulama olarak yükle', 'Balık yedeği', 'Tuş düzeni', 'Şansına', 'Sesini dinle', 'Arkadaşlarını çağır', 'Mesajla davet et', 'Cihaz bildirimi']); // pencereden çıkmayan işler
  const ONCE = ['Grafik kalitesi', 'Skor görünümü']; // altındaki satırları değiştirenler önce uygulanır
  const ayni = (a, b) => (typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 1e-6 : a === b);
  const degerAd = (s, v) => (s.goster ? s.goster(v) : s.liste.find(([x]) => ayni(x, v))?.[1] ?? 'Özel');
  const kilikDegisti = () => acikMi && kilik.simdi !== kilikIlk;
  const bekleyen = () => taslak.size + (kilikDegisti() ? 1 : 0);
  function sar(s) {
    if (s.tur === 'is' && !ICERIDE.has(s.ad) && !/okunmamış/.test(s.ad)) return { ...s, yap: () => (bekleyen() ? sorBitir(s.yap) : s.yap()) };
    if (s.herkes && HEMEN.has(s.ad)) return { ...s, ver: (v) => { s.ver(v); o.oynanisYay(); } };
    if (bolum === 'Karakterim' || HEMEN.has(s.ad) || (s.tur !== 'kay' && !(s.tur === 'sec' && s.liste))) return s;
    const ad = bolum + '|' + s.ad + (s.ek ? '|' + s.ek : ''), canli = CANLI.has(s.ad) || (s.tur === 'kay' && ['Ses', 'Profil ve oda'].includes(bolum));
    return { ...s, get degisti() { return taslak.has(ad); }, al: () => (taslak.has(ad) ? taslak.get(ad).yeni : s.al()),
      ver: (v) => { const eski = taslak.has(ad) ? taslak.get(ad).eski : s.al(); if (canli) s.ver(v); if (ayni(v, eski)) taslak.delete(ad); else taslak.set(ad, { s, eski, yeni: v, canli }); altYaz(); } };
  }
  const uygula = () => { const l = [...taslak.values()].sort((a, b) => ONCE.includes(b.s.ad) - ONCE.includes(a.s.ad)); taslak.clear(); for (const t of l) if (!t.canli) t.s.ver(t.yeni); if (l.some((t) => t.s.herkes)) o.oynanisYay(); kilikIlk = kilik.simdi; ciz(); };
  const vazgec = () => { const l = [...taslak.values()]; taslak.clear(); for (const t of l) if (t.canli) t.s.ver(t.eski); if (kilikDegisti()) kilik.yaz(kilikIlk); ciz(); };
  const sorBitir = (sonra) => onay.sor('Değişiklikler uygulansın mı?', [...[...taslak.values()].map((t) => [t.s.ad, degerAd(t.s, t.eski), degerAd(t.s, t.yeni)]), ...(kilikDegisti() ? [['Karakterim', '', 'Yeni görünüm']] : [])],
    [['Uygula', () => { uygula(); sonra(); }], ['Vazgeç', () => { vazgec(); sonra(); }], ['Düzenlemeye dön', null]]);
  let bolum = 'Görüntü', sira = 0, satirlar = [], acikMi = false, tutma = 0, sonTut = 0, bakti = '';

  // --- pencere ---
  const stil = document.createElement('style');
  stil.textContent = `
#ayarlar{color-scheme:dark;position:fixed;inset:0;z-index:31;display:flex;align-items:center;justify-content:center;background:rgba(10,18,40,.62);color:#eef6fa;font:14px system-ui;text-shadow:none}
#ayarlar[hidden]{display:none}
#ayarlar .pen{display:grid;grid-template:auto 1fr auto auto/176px 1fr;width:min(880px,95vw);height:min(640px,94vh);background:linear-gradient(165deg,#182a49,#0e1a31);border:1px solid rgba(170,196,235,.2);border-radius:20px;overflow:hidden;box-shadow:0 18px 60px #000a}
#ayarlar .onizle{display:none;position:relative;min-width:0;min-height:0;overflow:hidden;background:radial-gradient(circle at 50% 35%,#345d97,#13233f 75%)}#ayarlar .onizle canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#ayarlar .pen.krk{grid-template-columns:176px minmax(0,1fr) 270px;width:min(1080px,95vw)}#ayarlar .pen.krk .onizle{display:block;grid-column:3;grid-row:2}#ayarlar .pen.krk .not,#ayarlar .pen.krk footer{grid-column:2/-1}
#ayarlar .grup.cok{flex-wrap:wrap}#ayarlar .grup.cok button{flex:1 0 auto;min-width:22%}#ayarlar .grup.renk{flex-wrap:wrap;gap:7px}#ayarlar .grup.renk button{flex:none;width:28px;height:28px;padding:0;border-radius:50%;border:2px solid #ffffff30}#ayarlar .grup.renk button.on{border-color:#f0874f;box-shadow:0 0 0 2px #f0874f}
#ayarlar header{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;padding:13px 18px;border-bottom:1px solid #ffffff18}
#ayarlar header b{font-size:19px}
#ayarlar button{font:600 13.5px system-ui;border:0;border-radius:9px;padding:8px 12px;background:#223a5f;color:#eef6fa;cursor:pointer}
#ayarlar nav{grid-row:2/5;display:flex;flex-direction:column;gap:5px;padding:12px 10px;background:#00000026;overflow:auto}
#ayarlar nav button{display:flex;align-items:center;gap:10px;text-align:left;background:none;padding:10px 12px;white-space:nowrap}#ayarlar nav .cizim{width:18px;height:18px;flex:none;opacity:.85}#ayarlar nav button{position:relative}#ayarlar nav .rozet{position:absolute;left:6px;top:2px;margin:0}
#ayarlar nav button.on{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)}
#ayarlar .liste{overflow:auto;padding:10px 14px}
#ayarlar .sat{display:grid;grid-template-columns:minmax(120px,1fr) minmax(0,1.5fr);align-items:center;gap:12px;min-height:44px;padding:5px 10px;border-radius:10px;border:2px solid transparent}
#ayarlar .liste.dos{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,190px),1fr));gap:6px;align-content:start}
#ayarlar .dos h4{grid-column:1/-1;margin:8px 4px 0;font-size:13px;color:#f0874f}#ayarlar .dos h4:first-child{margin-top:0}#ayarlar .dos h4 small{margin-left:8px;font-weight:500;font-size:11.5px;color:#a7b6cf}
#ayarlar .dos .sat:not(.karo){grid-column:1/-1}#ayarlar .liste .sat.karo{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;min-height:46px;padding:4px 10px;background:#ffffff0d;cursor:pointer}#ayarlar .sat.karo.blg{cursor:default}
#ayarlar .sat.karo>span{font-size:12px;color:#b8c5da;line-height:1.25}#ayarlar .sat.karo>b{font-size:13.5px;line-height:1.25;overflow-wrap:anywhere}#ayarlar .sat.karo>b.kapali{color:#ffffff80}#ayarlar .liste .sat.karo.on{background:var(--secili)}
#ayarlar .pen{position:relative}#ayarlar .kutu{position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(10,18,40,.72)}#ayarlar .kutu[hidden]{display:none}
#ayarlar .kutu .ic{display:grid;gap:12px;width:min(420px,100%);max-height:100%;box-sizing:border-box;overflow:auto;padding:16px;border-radius:16px;background:linear-gradient(165deg,#203660,#121f3a);border:1px solid #aac4eb33;box-shadow:0 16px 50px #000a}#ayarlar .kutu .ic>b{font-size:16px}
#ayarlar .kutu p{margin:0;font-size:12.5px;line-height:1.45;color:#d3ddec}#ayarlar .kutu p:empty{display:none}#ayarlar .kutu .grup{flex-wrap:wrap}#ayarlar .kutu .grup button{flex:1 0 auto;padding:10px 9px;font-size:13px}#ayarlar .kutu .tamam{background:#223a5f}body.dokun #ayarlar .kutu input[type=range]{pointer-events:auto;opacity:1}
#ayarlar .sat.on{background:var(--secili);border-color:var(--krem)}#ayarlar.ust .sat.on{background:none;border-color:transparent}#ayarlar.ust .liste{opacity:.6}#ayarlar.ust nav button.on{box-shadow:0 0 0 3px #fff}
#ayarlar .sat.ac{background:#f0874f2b;border-color:#fff;box-shadow:0 0 0 2px #f0874f}#ayarlar .sat.tas>span::after{content:'';display:inline-block;width:8px;height:8px;margin-left:8px;border-radius:50%;background:#f0874f}
#ayarlar footer .uy{background:#f0874f;color:#111c33}body.dokun #ayarlar .sat:not(.ac) input[type=range]{pointer-events:none;opacity:.55}
#ayarlar .deg{display:flex;align-items:center;gap:10px;justify-content:flex-end;min-width:0}
#ayarlar input[type=range]{flex:1;min-width:0;height:30px}
#ayarlar select{flex:1;min-width:0;min-height:40px;font:600 14px system-ui;padding:6px 10px;border:0;border-radius:9px;background:#223a5f;color:#eef6fa}
#ayarlar input[type=text]{flex:1;min-width:0;font:inherit;padding:8px 10px;border:0;border-radius:8px}
#ayarlar output{min-width:62px;text-align:right;font-variant-numeric:tabular-nums}
#ayarlar .grup{display:flex;flex:1;gap:4px;min-width:0}
#ayarlar .grup button{flex:1;padding:8px 4px;min-width:0;font-size:12.5px;background:#ffffff1c}
#ayarlar .grup button.on{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)}
#ayarlar .sat.gunc{display:block;padding:10px 12px;margin-bottom:6px;background:#ffffff0a}
#ayarlar .sat.gunc.on{border-color:#f0874f88}
#ayarlar .sat.gunc.yeni{background:#f0874f1c;border-left:4px solid #f0874f;cursor:pointer}
#ayarlar .gunc .bas{display:flex;align-items:center;gap:9px}#ayarlar .gunc .bas time{opacity:.7;font-size:12.5px;margin-right:auto}
#ayarlar .gunc .bas em{font:700 11px system-ui;padding:3px 8px;border-radius:99px;background:#f0874f;color:#111c33}#ayarlar .gunc.eski .bas em{background:none;color:#8fd6a8}
#ayarlar .gunc ul{margin:6px 0 0;padding-left:18px;line-height:1.5}
.rozet{display:inline-block;min-width:18px;box-sizing:border-box;padding:2px 5px;margin-left:6px;border-radius:99px;background:#e5533d;color:#fff;font:700 11px/14px system-ui;text-align:center}
#ayarlar .cub{flex:1;height:14px;border-radius:7px;background:#ffffff1c;overflow:hidden}
#ayarlar .hrk{position:relative;flex:1;height:64px;border-radius:9px;background:linear-gradient(#ffffff30,#ffffff30) 50% 50%/100% 1px no-repeat,linear-gradient(#ffffff30,#ffffff30) 50% 50%/1px 100% no-repeat,#ffffff12;overflow:hidden}
#ayarlar .hrk i{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:#59d98e}
#ayarlar .hrk b{position:absolute;right:8px;top:6px;font-size:12px;opacity:.25} #ayarlar .hrk b.on{opacity:1;color:#f0874f}
#ayarlar .sat.ince{margin-top:8px;border-top:1px solid #ffffff1f}#ayarlar .sat.ince>span{color:#f0874f;font-weight:600}
#ayarlar .cub i{display:block;height:100%;width:0;background:#59d98e}
#ayarlar .not{padding:9px 18px;min-height:38px;font-size:13px;line-height:1.4;color:#d3ddec;background:#f0874f12}
#ayarlar footer{display:flex;gap:8px;justify-content:flex-end;padding:11px 16px}
#ayarlar footer .kapat{background:#f0874f;color:#111c33}
#ayarlar .ipucu{margin-right:auto;align-self:center;font-size:12px;opacity:.65}
body.dokun #ayarlar .ipucu{display:none}
@media (max-width:640px){#ayarlar .pen.krk{grid-template:auto auto 32vh 1fr auto auto/1fr!important}#ayarlar .pen.krk .onizle{grid-column:1!important;grid-row:3!important}#ayarlar .pen.krk .not,#ayarlar .pen.krk footer{grid-column:1!important}#ayarlar .pen{grid-template:auto auto 1fr auto auto/1fr;height:94vh;height:94dvh}#ayarlar nav{grid-row:2;flex-direction:row;padding:7px;overflow-x:auto}#ayarlar nav button{white-space:nowrap;padding:8px 11px}#ayarlar .liste{padding:6px}#ayarlar .sat{grid-template-columns:1fr;gap:3px;min-height:0;padding:6px 10px;font-size:13px}#ayarlar .grup button{padding:9px 4px}#ayarlar .ipucu{display:none}#ayarlar header{padding:9px 14px}}
@media (max-height:480px) and (min-width:641px){#ayarlar .pen.krk .sat{grid-template-columns:minmax(84px,.4fr) minmax(0,1.5fr)}#ayarlar .pen.krk{grid-template-columns:128px minmax(0,1fr) 190px!important}#ayarlar .pen.krk .onizle{grid-row:1!important}#ayarlar .pen.krk .liste{grid-column:2!important}#ayarlar .pen.krk .not,#ayarlar .pen.krk footer{grid-column:auto!important}#ayarlar{font-size:13px}#ayarlar .pen{width:96vw;height:96vh;height:96dvh;grid-template:1fr auto/148px minmax(0,1fr) auto}#ayarlar header,#ayarlar .ipucu{display:none}#ayarlar nav{grid-row:1/3;padding:8px 6px;gap:3px;overflow-x:hidden}#ayarlar nav button{padding:9px 10px;font-size:13px}#ayarlar .liste{grid-column:2/4;padding:6px 10px}#ayarlar .sat{min-height:42px;padding:3px 8px}#ayarlar .not{grid-column:2;min-height:0;padding:6px 12px;font-size:11.5px;line-height:1.3;display:flex;align-items:center}#ayarlar footer{grid-column:3;padding:6px 10px}#ayarlar footer button{padding:8px 10px;font-size:12.5px}}
`;
  document.head.append(stil);
  const gor = document.createElement('style'); document.head.append(gor);
  // bulucu, yazı ve telefon tuşu boyları
  function gorunum() {
    const b = ayar.bulucuBoy ?? 1, y = ayar.yaziBoy ?? 1, t = ayar.tusBoy ?? 1;
    document.body.style.setProperty('--tusBoy', t);
    gor.textContent = (b !== 1 ? `#cihaz{zoom:${b}}` : '') + (y !== 1 ? `#orta,#skor,#havaSerit,#kovaHap,#etiket,#odaListe,#tuslar,#yemPanel{zoom:${y}}` : '');
  }
  gorunum();
  const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
  const kok = el('div', { id: 'ayarlar', hidden: true }), nav = el('nav'), liste = el('div', { className: 'liste' }), not = el('div', { className: 'not' }), oniz = el('div', { className: 'onizle' }), onizle = onizleme(oniz);
  kilik.dinle(() => { if (acikMi && bolum === 'Karakterim') { onizle.goster(); if (!liste.querySelector('input[type=range]:active')) ciz(); } }); // sürgü tutulurken satırlar yeniden kurulmaz
  const kapat = el('button', { className: 'kapat', textContent: document.body.classList.contains('dokun') || matchMedia('(pointer: coarse)').matches ? 'Kapat' : 'Kapat (○ / Esc)', onclick: () => ac(false) });
  const sifir = el('button', { textContent: 'Varsayılana dön', onclick: () => {
    for (const s of tumSatir().map(sar)) if (s.vars !== undefined && !ayni(s.al(), s.vars)) s.ver(s.vars);
    if (bolum === 'Görüntü') { for (const k of [...taslak.keys()]) if (k.startsWith('Görüntü|') && taslak.get(k).s.vars === undefined) taslak.delete(k); const n = grafik.oto || VARSAYILAN, s = BOLUM[bolum]()[0]; if (n !== grafik.seviye || grafik.ozelMi || grafik.coz) taslak.set('Görüntü|' + s.ad, { s, eski: grafik.seviye, yeni: n }); }
    ciz();
  } });
  const uyD = el('button', { className: 'uy', hidden: true, onclick: () => { uygula(); S.secim(); } }), vazD = el('button', { textContent: 'Vazgeç', hidden: true, onclick: () => { vazgec(); S.secim(); } });
  const ipucu = el('span', { className: 'ipucu' });
  // satırların karosu ve basınca önde açılan küçük kutu
  const satEl = () => [...liste.querySelectorAll('.sat')], kutu = el('div', { className: 'kutu', hidden: true, onclick: (e) => { if (e.target === kutu) kutuKapa(); } });
  const karoMu = (s) => bolum !== 'Karakterim' && ['sec', 'kay', 'is', 'bilgi'].includes(s.tur);
  const degerYaz = (s) => String((s.tur === 'is' ? s.yazi() : s.tur === 'bilgi' || (s.tur === 'sec' && !s.liste) ? s.al() : degerAd(s, s.al())) ?? '');
  const kutuKapa = () => { acikAd = ''; altYaz(); };
  function kutuKur() {
    const i = satirlar.findIndex((s) => s.ad === acikAd), s = satirlar[i]; if (!s || !karoMu(s)) { kutu.hidden = true; return; }
    kutu.replaceChildren(el('div', { className: 'ic' }, el('b', { textContent: s.ad }), el('div', { className: 'deg' }, ...kontrol(s, i)), el('p', { textContent: s.notAl?.() || s.not || '' }), el('button', { className: 'tamam', tabIndex: -1, textContent: 'Tamam', onclick: kutuKapa })));
    kutu.hidden = false;
  }
  function bas(i) { // satıra basmak: iki seçenek yer değiştirir, iş yapılır, ötekiler kutuda açılır
    const s = satirlar[i]; if (!s) return;
    if (s.tur === 'is') { s.yap(); if (acikMi) ciz(); } else if (s.tur === 'sec' && s.liste?.length < 3) { const n = s.liste.findIndex(([v]) => v === s.al()); s.ver(s.liste[(n + 1) % s.liste.length][0]); S.secim(); ciz(); } else if (s.tur === 'sec' || s.tur === 'kay') { acikAd = s.ad; S.secim(); altYaz(); kutuKur(); }
  }
  function altYaz() { const n = bekleyen(), k = bolum === 'Karakterim'; uyD.hidden = vazD.hidden = !n; uyD.textContent = 'Uygula (' + n + ')'; sifir.hidden = !!n || k; ipucu.textContent = !icte ? '✕ / Enter: bölüme gir · ○ / Esc: kapat' : acikAd ? 'sağ sol: değiştir · ✕ / Enter: tamam' : '✕ / Enter: aç, değiştir · ○ / Esc: geri'; satEl().forEach((x, i) => { const s = satirlar[i], d = x.querySelector(':scope>b.dgr'); x.classList.toggle('tas', !!s?.degisti); x.classList.toggle('ac', !!acikAd && s?.ad === acikAd); if (d && s) { d.textContent = degerYaz(s); d.classList.toggle('kapali', d.textContent === 'Kapalı'); } }); if (!acikAd) kutu.hidden = true; }
  kok.append(el('div', { className: 'pen' }, el('header', {}, el('b', { textContent: 'Ayarlar' })), nav, liste, oniz, not, el('footer', {}, ipucu, sifir, vazD, uyD, kapat), kutu));
  document.body.append(kok);
  for (const olay of ['keydown', 'keyup']) kok.addEventListener(olay, (e) => { if (e.target.type === 'text') e.stopPropagation(); });

  let icte = false; const icteVer = (v) => { icte = v; if (!v) acikAd = ''; kok.classList.toggle('ust', !v); altYaz(); };
  const notYaz = () => { const s = satirlar[sira]; not.textContent = s?.notAl?.() || s?.not || 'Bu ayar yalnız bu cihazda saklanır, odadaki arkadaşlarını etkilemez.'; };
  const isaret = (i, kaydir) => { sira = i; if (acikAd && satirlar[i]?.ad !== acikAd) acikAd = ''; altYaz(); const l = satEl(); l.forEach((n, k) => n.classList.toggle('on', k === i)); if (kaydir) l[i]?.scrollIntoView({ block: 'nearest' }); notYaz(); };
  const yuvarla = (s, v) => kirp(Math.round(v / s.adim) * s.adim, s.enaz, s.encok);
  const ver = (s, v) => { s.ver(Math.round(v * 1000) / 1000); };
  function degistir(i, y) { // bir adım sağa/sola
    const s = satirlar[i]; if (!s) return;
    if (s.tur === 'kay') { ver(s, yuvarla(s, s.al() + y * s.adim)); tazele(i); return; }
    if (s.tur === 'sec') {
      if (!s.liste) s.ver(y);
      else { const n = s.liste.findIndex(([v]) => v === s.al()), m = n < 0 ? (s.ad === 'Grafik kalitesi' ? grafik.seviye - 1 : 0) : kirp(n + y, 0, s.liste.length - 1); if (m !== n) s.ver(s.liste[m][0]); }
      S.secim(); ciz();
    }
  }
  // kaydırırken satırı baştan kurmaz
  function tazele(i) { const s = satirlar[i], n = kutu.hidden ? satEl()[i] : kutu; if (!n?.querySelector('input') || s.tur !== 'kay') return; const v = s.al(); n.querySelector('input').value = v; n.querySelector('output').textContent = s.goster(v); }
  function kontrol(s, i) {
    if (s.tur === 'kay') {
      const v = s.al(), cikti = el('output', { textContent: s.goster(v) });
      const r = el('input', { type: 'range', min: s.enaz, max: s.encok, step: s.adim, value: v, tabIndex: -1, oninput: () => { ver(s, +r.value); cikti.textContent = s.goster(+r.value); }, onpointerup: () => r.blur() });
      return [r, cikti];
    }
    if (s.acilir) { const k = el('select', { tabIndex: -1, onpointerdown: () => { sira = i; }, onchange: () => { s.ver(s.liste[k.selectedIndex][0]); S.secim(); k.blur(); } }, ...s.liste.map(([, ad]) => el('option', { textContent: ad }))); k.selectedIndex = Math.max(0, s.liste.findIndex(([v]) => v === s.al())); return [k]; }
    if (s.tur === 'sec' && s.liste) return [el('div', { className: 'grup' + (s.renk ? ' renk' : s.liste.length > 5 ? ' cok' : '') }, ...s.liste.map(([v, ad], j) => el('button', { ...(s.renk ? { title: ad, ariaLabel: ad, style: `background:#${s.renk[j].toString(16).padStart(6, '0')}` } : { textContent: ad }), tabIndex: -1, className: v === s.al() ? 'on' : '', onclick: () => { s.ver(v); S.secim(); sira = i; acikAd = ''; ciz(); } })))];
    if (s.tur === 'sec') return [el('button', { textContent: '‹', onclick: () => { sira = i; degistir(i, -1); } }), el('span', { textContent: s.al(), style: 'flex:1;text-align:center' }), el('button', { textContent: '›', onclick: () => { sira = i; degistir(i, 1); } })];
    if (s.tur === 'is') return [el('button', { textContent: s.yazi(), tabIndex: -1, onclick: () => { sira = i; s.yap(); if (acikMi) ciz(); } })];
    if (s.tur === 'bilgi') return [el('b', { textContent: s.al() })];
    if (s.tur === 'yazi') { const k = el('input', { type: 'text', maxLength: s.maks, inputMode: s.sayi ? 'numeric' : 'text', placeholder: s.sayi ? '••••' : '', value: s.al(), onchange: async () => { not.textContent = 'Kaydediliyor…'; const m = await s.bitti(k.value.trim()); k.value = s.al(); not.textContent = m || 'Kaydedildi ✓'; }, onkeydown: (e) => { if (['Enter', 'Escape'].includes(e.key)) k.blur(); } }); return [k]; }
    if (s.tur === 'hareket') return [el('div', { className: 'hrk' }, el('i'), el('b', { textContent: 'Tasma' }))];
    return [el('div', { className: 'cub' }, el('i'))];
  }
  // bir güncellemenin notları; dokununca okundu sayılır
  const oku = (s) => { if (okundu(s.g.no)) return; isaretle(s.g.no); S.secim(); ciz(); };
  function notKarti(s, i) {
    const { no, an, notlar } = s.g, y = !okundu(no);
    return el('div', { className: `sat gunc ${y ? 'yeni' : 'eski'}${i === sira ? ' on' : ''}`, onclick: () => { isaret(i); oku(s); }, onpointerenter: (e) => { if (e.pointerType === 'mouse' && !e.buttons) isaret(i); } },
      el('div', { className: 'bas' }, el('b', { textContent: 'Sürüm ' + no }), el('time', { textContent: tarih(an) }), el('em', { textContent: y ? 'YENİ' : 'Okundu ✓' })),
      el('ul', {}, ...notlar.map((n) => el('li', { textContent: n }))));
  }
  function ciz() {
    if (!acikMi || document.activeElement?.type === 'text' && kok.contains(document.activeElement)) return;
    const y = liste.scrollTop;
    nav.replaceChildren(...ADLAR.map((a) => el('button', { innerHTML: cizim(BOLUM_SIMGE[a]) + a, tabIndex: -1, className: a === bolum ? 'on' : '', onclick: () => gec(a) }, ...(a === 'Güncellemeler' && okunmayan() ? [el('span', { className: 'rozet', textContent: okunmayan() > 9 ? '9+' : okunmayan() })] : []))));
    satirlar = gorunen().map(sar); sira = kirp(sira, 0, satirlar.length - 1);
    const grupAd = (s, i) => (s.grup && s.grup !== satirlar[i - 1]?.grup ? [el('h4', {}, s.grup, el('small', { textContent: s.herkes ? 'teknedeki herkeste geçerli' : s.grup === 'Yalnız sende' ? 'bu cihazda' : '' }))] : []);
    liste.classList.toggle('dos', bolum !== 'Karakterim' && bolum !== 'Güncellemeler');
    liste.replaceChildren(...satirlar.flatMap((s, i) => [...grupAd(s, i), s.tur === 'gunc' ? notKarti(s, i) : karoMu(s) ? el('div', { className: 'sat karo' + (s.tur === 'bilgi' ? ' blg' : '') + (s.ad === 'Ayrıntılı ayarlar' ? ' ince' : '') + (i === sira ? ' on' : ''), onclick: () => { isaret(i); bas(i); }, onpointerenter: (e) => { if (e.pointerType === 'mouse' && !e.buttons && !acikAd) isaret(i); } }, el('span', { textContent: s.ad }), el('b', { className: 'dgr', textContent: degerYaz(s) })) : el('div', { className: 'sat' + (s.ad === 'Ayrıntılı ayarlar' ? ' ince' : '') + (i === sira ? ' on' : ''), onpointerdown: () => isaret(i), onclick: () => { if (s.tur === 'kay' && acikAd !== s.ad) { acikAd = s.ad; altYaz(); } }, onpointerenter: (e) => { if (e.pointerType === 'mouse' && !e.buttons && !acikAd) isaret(i); } }, el('span', { textContent: s.ad }), el('div', { className: 'deg' }, ...kontrol(s, i)))]));
    liste.scrollTop = y; notYaz(); altYaz(); if (acikAd) kutuKur();
  }
  const olcMu = () => (acikMi && bolum === 'Ses' && mik().istek && mik().izin === 'granted' ? 'ses' : false);
  function karakterMi() { const k = acikMi && bolum === 'Karakterim'; kok.firstChild.classList.toggle('krk', k); altYaz(); if (k) onizle.goster(); else onizle.kapat(); }
  liste.addEventListener('pointerdown', () => icteVer(true), true); nav.addEventListener('click', () => icteVer(true));
  function gec(a) { if (a !== bolum) { ince = false; guncN = 20; } bolum = a; acikAd = ''; karakterMi(); sira = 0; liste.scrollTop = 0; document.activeElement?.blur(); ciz(); nav.querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (mik().sinama || olcMu()) mik().sina(olcMu()); }
  const DIZIN_YOK = new Set(['gunc', 'cubuk', 'hareket', 'bilgi']);
  // menüdeki arama için: her bölümün satır adları
  const dizin = () => ADLAR.filter((a) => a !== 'Güncellemeler').flatMap((a) => { try { return BOLUM[a]().filter((s) => !DIZIN_YOK.has(s.tur)).map((s) => ({ bolum: a, ad: s.ad, not: typeof s.not === 'string' ? s.not : '' })); } catch { return []; } });
  function ac(v, yer, ad) {
    if (v === acikMi) return;
    if (!v && bekleyen()) return sorBitir(() => ac(false));
    if (v) kilikIlk = kilik.simdi;
    acikMi = v; kok.hidden = !v;
    if (v) { icteVer(!!yer); document.exitPointerLock?.(); if (yer) bolum = ESKI_AD[yer] ?? yer; else if (!tanitti && okunmayan()) { tanitti = true; bolum = 'Güncellemeler'; } ince = false; if (ad && INCE[bolum]?.includes(ad)) ince = true; gec(bolum); const n = ad ? satirlar.findIndex((s) => s.ad === ad) : -1; if (n >= 0) isaret(n, true); } else { document.activeElement?.blur(); mik().sina(false); karakterMi(); o.kapandi(); }
  }
  // kol ve klavye; g: oyun.js girdisi
  function gir(g, dt, klavye, yatayTut) {
    if (document.activeElement?.type === 'text' && kok.contains(document.activeElement)) return;
    const s = satirlar[sira], c = liste.querySelector('.cub i');
    if (c) { const cu = satirlar.find((x) => x.tur === 'cubuk'), v = s && cu ? cu.al() : 0; c.style.width = v * 100 + '%'; c.style.background = v > 0.85 && cu.ad !== 'Hareket' ? '#e5533d' : '#59d98e'; }
    const hk = liste.querySelector('.hrk');
    if (hk) { const h = telKol.canli(); hk.firstChild.style.transform = h ? `translate(${kirp(h.yatis / 45, -1, 1) * (hk.clientWidth / 2 - 10)}px,${-kirp(h.egim / 45, -1, 1) * 24}px)` : ''; if (h && h.hiz > ayar.cekEsik * 0.7) hk.an = performance.now(); hk.lastChild.classList.toggle('on', performance.now() - (hk.an ?? -9999) < 500); }
    const kayma = (g.r1 || klavye.has('bas:KeyE') ? 1 : 0) - (g.l1 || klavye.has('bas:KeyQ') ? 1 : 0);
    if (kayma) { gec(ADLAR[(ADLAR.indexOf(bolum) + kayma + ADLAR.length) % ADLAR.length]); S.secim(); return; }
    if (!icte) { // bölümler: yukarı aşağı gezilir, ✕ ile içine girilir
      if (g.ust) { gec(ADLAR[(ADLAR.indexOf(bolum) - Math.sign(g.ust) + ADLAR.length) % ADLAR.length]); S.secim(); }
      if (g.onay) { icteVer(true); S.secim(); } else if (g.dumen || g.menu || klavye.has('bas:Escape')) ac(false);
      return;
    }
    if (!acikAd) { // satır kapalı: yukarı aşağı gezilir, sağ sol değer değiştirmez
      if (g.yan && !g.ust) { const n = komsu(satEl(), sira, Math.sign(g.yan), 0); if (n >= 0) { isaret(n, true); S.secim(); } else if (g.yan < 0) { icteVer(false); S.secim(); return; } }
      g.yan = 0; yatayTut = 0;
    } else if (g.ust) g.ust = 0; // satır açık: yanlışlıkla öbür satıra kaymaz
    if (acikAd && (g.onay || g.dumen || klavye.has('bas:Escape'))) { acikAd = ''; S.secim(); altYaz(); return; }
    if (g.ust) { const n = komsu(satEl(), sira, 0, -Math.sign(g.ust)); if (n >= 0) isaret(n, true); }
    if (g.yan) degistir(sira, Math.sign(g.yan));
    // basılı tutunca kaydırma hızlanır
    if (yatayTut && (s?.tur === 'kay' || s?.acilir)) { tutma += dt; if (tutma > 0.4 && (sonTut -= dt) < 0) { sonTut = 0.06; degistir(sira, yatayTut); } } else tutma = 0;
    if (g.onay && s) {
      if (s.tur === 'gunc') { const k = sira; oku(s); const n = satirlar.findIndex((x, j) => j >= Math.min(k, 1) && x.tur === 'gunc' && !okundu(x.g.no)); if (n >= 0) isaret(n, true); }
      else if (s.tur === 'yazi') { const k = satEl()[sira].querySelector('input'); if (klavye.has('bas:Enter')) k.focus(); else o.klavyeAc(k); }
      else bas(sira);
    } else if (g.menu) ac(false); else if (g.dumen || klavye.has('bas:Escape')) { S.secim(); if (bekleyen()) sorBitir(() => icteVer(false)); else icteVer(false); }
  }
  return { ac, gir, ciz, dizin, bolumler: ADLAR, get acik() { return acikMi; }, get bolum() { return bolum; }, gec };
}
