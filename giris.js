// Giriş ekranının formları: kullanıcı adı ve şifre, ilk girişte kendi şifresini seçme, cihazdaki eski kaydı alma.
// 108 ve öncesinden kalan kayıt (ad + PIN) yönetici "herkes kullanıcı adıyla girsin" diyene kadar oynamayı sürdürür.
import { kayit, kullaniciDuzelt, kullaniciHatasi, sifreHatasi, kolaySifre, adHatasi, adDuzelt } from './kayit.js';
import { bulut } from './bulut.js';

const ZORUNLU = 'balik-zorunlu' + (location.port === '8084' ? '-d' : '');

export function girisKur({ el, dugme, ciz, kapat, bildir }) {
  let form = '', hata = '', mesgul = false, yarim = null, sonra = null; // yarim: girdi ama kendi şifresini seçmedi
  let t = {};
  let zorunlu = localStorage.getItem(ZORUNLU) === '1';
  const zorunluBak = async () => { const z = await bulut.zorunlu(); if (z === undefined || z === zorunlu) return; zorunlu = z; try { localStorage.setItem(ZORUNLU, z ? '1' : ''); } catch { /* yer yok */ } if (!form) ciz(); };
  zorunluBak();
  // hesap durdurulunca ya da şifre sıfırlanınca haber verilir; teknedeki atılmaz, balıkları cihazda bekler
  let gecmez = kayit.uye?.gecmez ?? '';
  kayit.dinle(() => {
    const g = kayit.uye?.gecmez ?? ''; if (g === gecmez) return;
    gecmez = g;
    if (g) bildir(g === 'cikis' ? 'Şifren değişmiş: bir sonraki binişte yeniden giriş isteyecek. Balıkların bu cihazda bekliyor.' : 'Hesabın durdurulmuş. Balıkların bu cihazda bekliyor.', 6);
    if (!form && !mesgul) ciz();
  });

  const gecer = () => kayit.var && (kayit.uye ? !kayit.uye.gecmez : !zorunlu);
  const git = (f) => { form = f; hata = ''; t = {}; ciz(); };
  const bitir = () => { form = ''; hata = ''; t = {}; yarim = null; const s = sonra; sonra = null; ciz(); s?.(); };
  // aynı adlı eski kayıt kendiliğinden geçer, başka adlısı sorulur
  function eskiyeBak() {
    for (const e of kayit.eskiler()) if (e.ayni) al(e);
    if (kayit.eskiler().length) git('eski'); else bitir();
  }
  function al(e) {
    if (!kayit.devral(e.id)) return void bildir('Eski balıkların alınamadı: bu cihazda kayıt yeri dolu.', 5);
    if (e.adet) bildir(`${e.adet} eski balığın hesabına eklendi.`, 4);
    bulut.eskiGetir(e.ad, e.pin); // başka cihazda tutup buluta gönderdikleri varsa onlar da
  }
  async function calistir(is) {
    if (mesgul) return;
    mesgul = true; hata = ''; ciz();
    let h; try { h = await is(); } catch (e) { console.error(e); h = 'Olmadı, yeniden dene.'; }
    mesgul = false;
    if (h) { hata = h; ciz(); }
  }
  const gir = () => calistir(async () => {
    const u = kullaniciDuzelt(t.u), h = !u ? 'Kullanıcı adını yaz.' : kullaniciHatasi(u) || sifreHatasi(t.s ?? '');
    if (h) return h;
    const k = await bulut.gir(u, t.s);
    if (k.hata) return k.hata;
    if (k.ilk) { yarim = { ...k, eskisi: t.s }; mesgul = false; git('yeni'); return ''; }
    const y = kayit.uyeGir({ k: k.k, u: k.u, ad: k.ad, uid: k.uid, e: k.e, rt: k.rt, oda: k.oda });
    if (y) return y;
    mesgul = false; bulut.calis(); eskiyeBak();
  });
  const yeniHatasi = (eskisi) => sifreHatasi(t.y1 ?? '') || (kolaySifre(t.y1) ? 'Bu şifre çok kolay tahmin edilir, başka seç.' : t.y1 === eskisi ? 'Şimdikinden farklı bir şifre seç.' : t.y1 !== t.y2 ? 'İki şifre aynı değil.' : '');
  const yeniKaydet = () => calistir(async () => {
    const h = yeniHatasi(yarim.eskisi); if (h) return h;
    const s = await bulut.sifreDegis(yarim, yarim.eskisi, t.y1); if (s.hata) return s.hata;
    const y = kayit.uyeGir({ k: yarim.k, u: yarim.u, ad: yarim.ad, uid: yarim.uid, e: yarim.e, rt: s.rt, oda: yarim.oda }); if (y) return y;
    mesgul = false; bulut.calis(); eskiyeBak();
  });
  const sifreKaydet = () => calistir(async () => {
    const h = sifreHatasi(t.s ?? '') ? 'Şimdiki şifreni yaz.' : yeniHatasi(t.s); if (h) return h;
    const s = await bulut.sifreDegis(kayit.uye, t.s, t.y1); if (s.hata) return s.hata;
    kayit.uyeYaz({ rt: s.rt, gecmez: '' }); bulut.calis(); mesgul = false; kapatForm(); bildir('Şifren değişti.', 3);
  });
  const getir = () => calistir(async () => {
    const h = adHatasi(t.ad ?? '') || (/^\d{4}$/.test(t.p ?? '') ? '' : 'PIN 4 rakam olmalı.'); if (h) return h;
    const s = await bulut.eskiGetir(adDuzelt(t.ad), t.p); if (s.hata) return s.hata;
    mesgul = false; kapatForm(); bildir(s.adet ? `${s.adet} eski balığın hesabına eklendi.` : 'O kayıttaki balıkların hepsi zaten hesabında.', 4);
  });
  const bitince = () => { const a = ayardan; ayardan = false; if (a) kapat(); };
  let ayardan = false; // oyunun içinden açıldıysa iş bitince ekran kapanır
  function kapatForm() { const a = ayardan; ayardan = false; git(''); if (a) kapat(); }

  const kutu = (ad, id, yer, oz = {}) => { const k = el('input', { id, placeholder: yer, value: t[ad] ?? '', disabled: mesgul, oninput: () => { if (oz.inputMode) k.value = k.value.replace(/\D/g, '').slice(0, oz.hane); t[ad] = k.value; }, ...oz }); return k; };
  const sifreKutu = (ad, id, yer, tur) => kutu(ad, id, yer, { type: 'password', inputMode: 'numeric', hane: 6, autocomplete: tur });
  const enter = (kutular, is) => { kutular.forEach((k, i) => { k.onkeydown = (e) => { if (e.key !== 'Enter') return; e.preventDefault(); if (kutular[i + 1]) kutular[i + 1].focus(); else is(); }; }); return kutular; };
  const uyariSatiri = () => el('div', { className: 'uyari', textContent: hata, hidden: !hata });
  const not = (y) => el('small', { className: 'aciklama', textContent: y });
  const baslik = (y, alt) => el('div', { className: 'baslik' }, el('b', { textContent: y }), el('small', { textContent: alt }));

  // özel form açıksa ekranın tamamını o kaplar
  function sayfa() {
    if (form === 'yeni') return [baslik(`Hoş geldin, ${yarim.u}`, 'Bundan sonra kullanacağın kendi şifreni seç. Yöneticinin verdiği şifre artık geçmez.'),
      ...enter([sifreKutu('y1', 'yeni1', 'Yeni şifre (6 rakam)', 'new-password'), sifreKutu('y2', 'yeni2', 'Yeni şifre, bir daha', 'new-password')], yeniKaydet), uyariSatiri(),
      dugme(mesgul ? 'Kaydediliyor…' : 'Kaydet ve devam et', yeniKaydet, 'buyuk', mesgul), dugme('Vazgeç', () => { yarim = null; sonra = null; kapatForm(); }, 'ikinci', mesgul), not('Banka şifreni yazma. Unutursan yönetici yenisini verir, balıkların yerinde kalır.')];
    if (form === 'eski') {
      const e = kayit.eskiler()[0]; if (!e) return null;
      const devam = () => { if (kayit.eskiler().length) ciz(); else bitir(); };
      return [baslik('Bu cihazda eski bir kayıt var', `${e.ad}${e.adet ? ` · ${e.adet} balık` : ''}. Senin mi?`),
        dugme('Evet, balıklarımı ekle', () => { al(e); if (kayit.eskiler().some((x) => x.id === e.id)) kayit.degil(e.id); devam(); }, 'buyuk'), dugme('Hayır, başkasının', () => { kayit.degil(e.id); devam(); }, 'ikinci'), not('Hayır dersen o kayıt silinmez, sahibi girince alır.')];
    }
    if (form === 'giris' && ayardan) return [baslik('Kullanıcı adınla gir', 'Bu cihazdaki balıkların hesabına eklenir.'), ...alan().slice(0, -1), dugme(mesgul ? 'Bakılıyor…' : 'Gir', () => girisi.iste(bitince), 'buyuk', mesgul), dugme('Vazgeç', kapatForm, 'ikinci', mesgul)];
    if (form === 'sifre') return [baslik('Şifreni değiştir', kayit.kisa),
      ...enter([sifreKutu('s', 'eskiSifre', 'Şimdiki şifren', 'current-password'), sifreKutu('y1', 'yeni1', 'Yeni şifre (6 rakam)', 'new-password'), sifreKutu('y2', 'yeni2', 'Yeni şifre, bir daha', 'new-password')], sifreKaydet), uyariSatiri(),
      dugme(mesgul ? 'Kaydediliyor…' : 'Kaydet', sifreKaydet, 'buyuk', mesgul), dugme('Vazgeç', kapatForm, 'ikinci', mesgul), not('Öbür cihazlarında yeniden giriş yapman istenir.')];
    if (form === 'getir') return [baslik('Eski kaydımı getir', 'Eskiden ad soyad ve PIN’le girdiğin kaydın balıkları hesabına eklenir.'),
      ...enter([kutu('ad', 'eskiAd', 'Adın Soyadın', { maxLength: 40, autocomplete: 'off' }), kutu('p', 'eskiPin', 'Eski PIN (4 rakam)', { type: 'password', inputMode: 'numeric', hane: 4, autocomplete: 'off' })], getir), uyariSatiri(),
      dugme(mesgul ? 'Getiriliyor…' : 'Getir', getir, 'buyuk', mesgul), dugme('Vazgeç', kapatForm, 'ikinci', mesgul)];
    return null;
  }
  // giriş ekranının kişi bölümü
  function alan() {
    if (gecer() && form !== 'giris') {
      const o = kayit.ozet();
      return [el('div', { className: 'sira kisi' }, el('span', {}, el('b', { textContent: kayit.uye ? kayit.kisa : kayit.ad }), el('small', { textContent: `${o.adet} balık · ${o.kg.toFixed(1)} kg · ${o.puan} puan` })), dugme('Balıklarım', () => girisi.balik(), 'ikinci')),
        ...(kayit.uye ? [] : [dugme('Kullanıcı adım var, onunla gir', () => git('giris'), 'ikinci')])];
    }
    if (kayit.uye?.gecmez && t.u === undefined) t.u = kayit.kisa;
    const neden = kayit.uye?.gecmez === 'cikis' ? 'Şifren değişmiş. Yeni şifrenle yeniden gir, balıkların yerinde.' : kayit.uye?.gecmez === 'kapali' ? 'Hesabın durdurulmuş. Yöneticiye sor.' : kayit.var && !kayit.uye && zorunlu ? 'Artık herkes kullanıcı adıyla giriyor. Bu cihazdaki balıkların durur, girince hesabına eklenir.' : '';
    return [el('div', { className: 'girIki' }, ...enter([kutu('u', 'girAd', 'Kullanıcı adın', { maxLength: 30, autocomplete: 'username', autocapitalize: 'none', spellcheck: false }), sifreKutu('s', 'girSifre', '6 haneli şifren', 'current-password')], () => girisi.iste(ayardan ? bitince : sonra ?? girisi.bin))),
      el('div', { className: 'uyari', textContent: hata || neden, hidden: !(hata || neden) }),
      not('Kullanıcı adını ve ilk şifreni teknenin yöneticisi verir. İlk girişte kendi şifreni seçersin, bu cihazda bir daha sorulmaz.'),
      ...(form === 'giris' && kayit.var && gecer() ? [dugme('Vazgeç', () => git(''), 'ikinci', mesgul)] : [])];
  }
  const girisi = {
    sayfa, alan, gecer, bin: null, balik: null,
    get mesgul() { return mesgul; }, get formda() { return !!form; },
    // is: giriş tamamsa hemen, değilse bütün adımlar bitince çalışır
    iste(is) { if (mesgul) return; if (gecer() && form !== 'giris') return is(); sonra = is; return gir(); },
    ac(f) { ayardan = true; git(f); },
    unut() { ayardan = false; form = ''; hata = ''; t = {}; yarim = null; sonra = null; },
    zorunluBak,
  };
  return girisi;
}
