// Balık kaydı: kişi, PIN ve tutulan her balık bu cihazda saklanır.
// Tam ad ile PIN cihazdan çıkmaz; tekneye yalnız kısa ad ("Enes Y.") gider.
// Her balığın kendi numarası var ve listeye yalnız eklenir: ileride sunucuya iki kez gönderilse de çift yazılmaz.
import { TURLER } from './turler.js';

const kim = (location.port === '8084' && new URLSearchParams(location.search).get('kim')) || ''; // yerel denemede ayrı kişi
const AKTIF = 'balik-hesap' + (kim && '-' + kim), MISAFIR = 'misafir' + (kim && '-' + kim), HESAPLAR = 'balik-hesaplar';
const listeAdi = (id) => 'balik-av-' + id;
const ZOR = [0.8, 1, 1.25], ILK_TUR = 25;

const oku = (k, bos) => {
  const ham = localStorage.getItem(k);
  if (ham == null) return bos;
  try { const v = JSON.parse(ham); if (v && typeof v === 'object' && Array.isArray(v) === Array.isArray(bos)) return v; } catch { /* aşağıda */ }
  try { localStorage.setItem(k + '-bozuk', ham); } catch { /* yer yok */ }
  return bos;
};
const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const rasgele = () => Date.now().toString(36) + Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => (b % 36).toString(36)).join('');
const duzelt = (s) => String(s ?? '').replace(/[^\p{L}\p{M}' .-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40);
export const adDuzelt = (s) => buyut(s), adAnahtari = (s) => anahtar(s);
const buyut = (s) => duzelt(s).replace(/(^|[ -])(\p{L})/gu, (_, a, h) => a + h.toLocaleUpperCase('tr'));
const anahtar = (s) => duzelt(s).toLocaleLowerCase('tr');
const gunBasi = () => new Date().setHours(0, 0, 0, 0);

export const kisaAd = (tam) => {
  const p = duzelt(tam).split(' ');
  return p[0].slice(0, 9) + (p.length > 1 ? ` ${p.at(-1)[0].toLocaleUpperCase('tr')}.` : '');
};
export const adHatasi = (ad) => (duzelt(ad).split(' ').filter((p) => /\p{L}{2}/u.test(p)).length < 2 ? 'Adını ve soyadını yaz.' : '');
export const pinHatasi = (pin) => (/^\d{4}$/.test(pin) ? '' : 'PIN 4 rakam olmalı.');
const turPuan = (id) => Math.round((TURLER[id]?.guc ?? 0.8) * 10);
const balikPuan = (tur, kg, zor) => Math.max(1, Math.round((kg * 10 + turPuan(tur)) * (ZOR[zor] ?? 1)));

let bekleyen = []; // depoya sığmayanlar: kapanana kadar bellekte
let onbellek = null, uyarildi = false, uyar = () => {};
const dinleyen = new Set();
const degisti = () => { onbellek = null; dinleyen.forEach((f) => f()); };

const hesaplar = () => oku(HESAPLAR, {});
const aktifId = () => { const id = localStorage.getItem(AKTIF); return id && hesaplar()[id] ? id : null; };
let etkin = aktifId();
const sahip = () => etkin ?? MISAFIR;
const hesap = () => (etkin ? hesaplar()[etkin] : null);
const eskiBilgi = (id) => (id === MISAFIR ? oku('balik-eski-' + MISAFIR, {}) : hesaplar()[id]?.eski) ?? {};
const hesapYaz = (id, degis) => { const h = hesaplar(); h[id] = { ...h[id], ...degis }; return yaz(HESAPLAR, h); };

// kayıt: [no, tür, kilo, zaman, mera, yem, zorluk]
const hamListe = () => [...oku(listeAdi(sahip()), []), ...bekleyen];
function ekleHepsi(yeni) {
  bekleyen.push(...yeni);
  const depo = oku(listeAdi(sahip()), []), var_ = new Set(depo.map((b) => b[0]));
  if (yaz(listeAdi(sahip()), [...depo, ...bekleyen.filter((b) => !var_.has(b[0]))])) bekleyen = [];
  else if (!uyarildi) { uyarildi = true; uyar('Bu cihazda kayıt yeri dolu: son balıkların saklanamadı.'); }
  degisti();
}

function ozet() {
  const gun = gunBasi();
  if (onbellek?.gun === gun) return onbellek;
  const e = eskiBilgi(sahip()), t = {}, o = { gun, adet: 0, kg: 0, puan: 0, bugunAdet: 0, bugunKg: 0, buyuk: Number(e.rekor) || 0, turler: t };
  const tur = (id) => (t[id] ??= { adet: 0, kg: 0, buyuk: 0 });
  for (const [id, kg] of Object.entries(e.defter ?? {})) if (TURLER[id]) tur(id).buyuk = Number(kg) || 0;
  for (const [, id, kg, zaman, , , zor] of hamListe()) {
    const k = tur(id); k.adet++; k.kg += kg; k.buyuk = Math.max(k.buyuk, kg);
    o.adet++; o.kg += kg; o.buyuk = Math.max(o.buyuk, kg); o.puan += balikPuan(id, kg, zor);
    if (zaman >= gun) { o.bugunAdet++; o.bugunKg += kg; }
  }
  if (e.oturum) { o.adet += e.oturum.adet; o.kg += e.oturum.kg; if (e.oturum.gun === gun) { o.bugunAdet += e.oturum.adet; o.bugunKg += e.oturum.kg; } }
  o.puan += Object.keys(t).length * ILK_TUR;
  return (onbellek = o);
}

// kayıt öncesi tutulanlar (eski defter ve rekor) ilk giren kişiye bir kez geçer
function eskiyiTopla() {
  const m = eskiBilgi(MISAFIR), e = { ...m };
  if (!localStorage.getItem('balik-eski-alindi')) {
    const rekor = Number(localStorage.getItem('balik-rekor')) || 0, defter = oku('balik-defter', {});
    if (rekor || Object.keys(defter).length) { e.rekor = Math.max(rekor, m.rekor ?? 0); e.defter = { ...defter, ...m.defter }; }
  }
  return e;
}

// onay: yöneticinin listesindeki kişiyle eşleştiyse { i, d }; o zaman listenin PIN'i geçerlidir
function gir(ad, pin, onay = null) {
  ad = buyut(ad);
  const hata = adHatasi(ad) || pinHatasi(pin);
  if (hata) return hata;
  const h = hesaplar(), eslesen = Object.keys(h).find((k) => anahtar(h[k].ad) === anahtar(ad));
  if (eslesen && h[eslesen].pin !== pin && !onay) return 'Bu isim bu cihazda kayıtlı ama PIN tutmadı.';
  const id = eslesen ?? rasgele();
  if (!eslesen) {
    const eski = eskiyiTopla();
    if (!hesapYaz(id, { ad, pin, kur: Date.now(), eski })) return 'Kaydedilemedi: tarayıcı bu siteye veri saklatmıyor.';
    if (Object.keys(eski).length) { if (!localStorage.getItem('balik-eski-alindi')) localStorage.setItem('balik-eski-alindi', id); localStorage.removeItem('balik-eski-' + MISAFIR); }
  }
  if (onay) hesapYaz(id, { pin, onay });
  const misafir = etkin ? [] : hamListe();
  localStorage.setItem(AKTIF, id); localStorage.setItem('balik-ad', kisaAd(ad));
  etkin = id; bekleyen = [];
  if (misafir.length) { ekleHepsi(misafir); if (!bekleyen.length) localStorage.removeItem(listeAdi(MISAFIR)); }
  degisti();
  return '';
}

export const kayit = {
  uyariKur: (f) => { uyar = f; },
  dinle: (f) => dinleyen.add(f),
  get var() { return !!etkin; },
  get id() { return etkin; },
  // buluttan: hepsi ve yalnız eksik olanların eklenmesi
  hepsi: () => hamListe(),
  birlestir(gelen) {
    const depo = oku(listeAdi(sahip()), []), var_ = new Set(hamListe().map((b) => b[0])), yeni = gelen.filter((b) => !var_.has(b[0]));
    if (!yeni.length) return true;
    const oldu = yaz(listeAdi(sahip()), [...depo, ...yeni].sort((a, b) => a[3] - b[3]));
    if (oldu) degisti();
    return oldu;
  },
  get eski() { return eskiBilgi(sahip()); },
  eskiBirlestir(g) {
    if (!etkin || !g || typeof g !== 'object') return;
    const e = eskiBilgi(etkin), defter = { ...e.defter };
    for (const [k, v] of Object.entries(g.defter ?? {})) defter[k] = Math.max(Number(defter[k]) || 0, Number(v) || 0);
    const eski = { ...g, ...e, defter, rekor: Math.max(Number(e.rekor) || 0, Number(g.rekor) || 0) };
    if (JSON.stringify(eski) !== JSON.stringify(e)) { hesapYaz(etkin, { eski }); degisti(); }
  },
  get ad() { return hesap()?.ad ?? ''; },
  get kisa() { return etkin ? kisaAd(hesap()?.ad ?? '') : ''; },
  get pin() { return hesap()?.pin ?? ''; },
  get onay() { return hesap()?.onay ?? null; },
  onayla(onay) { if (etkin) hesapYaz(etkin, { onay }); },
  kilit: () => false, // liste zorunluysa ad ve PIN'i yönetici değiştirir
  gir, ozet,
  cik() { localStorage.removeItem(AKTIF); localStorage.removeItem('balik-ad'); etkin = null; bekleyen = []; degisti(); },
  adDegis(ad) {
    if (kayit.kilit()) return 'Adını yönetici değiştirir.';
    ad = buyut(ad);
    const h = hesaplar(), hata = adHatasi(ad) || (Object.keys(h).some((k) => k !== etkin && anahtar(h[k].ad) === anahtar(ad)) ? 'Bu isim bu cihazda başka bir kayıtta var.' : '');
    if (hata || !etkin) return hata;
    if (!hesapYaz(etkin, { ad })) return 'Kaydedilemedi.';
    localStorage.setItem('balik-ad', kisaAd(ad)); degisti();
    return '';
  },
  pinDegis: (pin) => (kayit.kilit() ? 'PIN’ini yönetici değiştirir.' : '') || pinHatasi(pin) || (etkin && !hesapYaz(etkin, { pin }) ? 'Kaydedilemedi.' : (degisti(), '')),
  sil() {
    if (!etkin) return;
    const h = hesaplar(); delete h[etkin]; yaz(HESAPLAR, h);
    localStorage.removeItem(listeAdi(etkin)); localStorage.removeItem('balik-bulut-' + etkin);
    if (localStorage.getItem('balik-eski-alindi') === etkin) { localStorage.removeItem('balik-rekor'); localStorage.removeItem('balik-defter'); }
    kayit.cik();
  },
  // birlikte çıkan balıklar tek seferde yazılır
  ekle(tur, kilolar, { mera, yem, zorluk }) {
    const o = ozet(), ilkKez = !o.turler[tur], yeniRekor = kilolar[0] > o.buyuk, an = Date.now();
    const temiz = kilolar.map((kg) => Math.round(kg * 1000) / 1000);
    ekleHepsi(temiz.map((kg) => [rasgele(), tur, kg, an, mera, yem, zorluk]));
    return { ilkKez, yeniRekor, puan: temiz.reduce((t, kg) => t + balikPuan(tur, kg, zorluk), 0) + (ilkKez ? ILK_TUR : 0) };
  },
  sonAvlar: (n = 100) => hamListe().slice(-n).reverse().map(([no, tur, kg, zaman, mera, yem]) => ({ no, tur, kg, zaman, mera, yem })),
  // kayıt özelliği gelmeden önceki oturumun toplamı (güncelleme sırasında bir kez)
  oturumDevral(adet, kg) {
    if (!(adet > 0)) return;
    const oturum = { gun: gunBasi(), adet, kg };
    if (etkin) hesapYaz(etkin, { eski: { ...eskiBilgi(etkin), oturum } }); else yaz('balik-eski-' + MISAFIR, { ...eskiyiTopla(), oturum });
    degisti();
  },
};
// öbür sekmede tutulan ya da silinen burada da görünsün
addEventListener('storage', (e) => { if (e.key === null || e.key === HESAPLAR || e.key === AKTIF || e.key === listeAdi(sahip())) { etkin = aktifId(); degisti(); } });
