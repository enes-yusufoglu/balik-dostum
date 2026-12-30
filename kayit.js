// Balık kaydı: kişi ve tutulan her balık bu cihazda saklanır, bulut.js buluta da gönderir.
// Kişi kullanıcı adıyla girer (uye). 108 ve öncesinin ad + PIN kayıtları da durur: sahibi girince balıkları yeni hesaba geçer.
// Her balığın kendi numarası var ve listeye yalnız eklenir: ileride sunucuya iki kez gönderilse de çift yazılmaz.
import { TURLER } from './turler.js';
import { uyeOdasi } from './onbag.js';

const kim = (location.port === '8084' && new URLSearchParams(location.search).get('kim')) || ''; // yerel denemede ayrı kişi
const AKTIF = 'balik-hesap' + (kim && '-' + kim), MISAFIR = 'misafir' + (kim && '-' + kim), HESAPLAR = 'balik-hesaplar';
const listeAdi = (id) => 'balik-av-' + id;
const ZOR = [0.8, 1, 1.25, 1.3], ILK_TUR = 25;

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
const turPuan = (id) => Math.round((TURLER[id]?.guc ?? 0.8) * 10);
const balikPuan = (tur, kg, zor) => Math.max(1, Math.round((kg * 10 + turPuan(tur)) * (ZOR[zor] ?? 1)));

// Yeni başlangıç (Enes, 26 Ara 2026 23:26): bundan önce tutulanlar sayılmaz ve görünmez. Kayıtlar silinmedi, cihazda ve bulutta durur.
export const BASLANGIC_AN = 1798316796000;
const bellek = new Map(); // depoya sığmayanlar, kişi başına: kapanana kadar bellekte, hesap değişse de kaybolmaz
const koy = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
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
const hamListe = () => [...oku(listeAdi(sahip()), []), ...(bellek.get(sahip()) ?? [])];
const sayilan = () => hamListe().filter((b) => b[3] >= BASLANGIC_AN);
function ekleHepsi(yeni) {
  const kisi = sahip(), bekleyen = [...(bellek.get(kisi) ?? []), ...yeni]; bellek.set(kisi, bekleyen);
  const depo = oku(listeAdi(sahip()), []), var_ = new Set(depo.map((b) => b[0]));
  if (yaz(listeAdi(sahip()), [...depo, ...bekleyen.filter((b) => !var_.has(b[0]))])) { bellek.delete(kisi); uyarildi = false; }
  else if (!uyarildi) { uyarildi = true; uyar('Bu cihazda kayıt yeri dolu: son balıkların saklanamadı.'); }
  degisti();
}

function ozet() {
  const gun = gunBasi();
  if (onbellek?.gun === gun) return onbellek;
  const t = {}, o = { gun, adet: 0, kg: 0, puan: 0, bugunAdet: 0, bugunKg: 0, buyuk: 0, turler: t };
  const tur = (id) => (t[id] ??= { adet: 0, kg: 0, buyuk: 0 });
  for (const [, id, kg, zaman, , , zor] of sayilan()) {
    const k = tur(id); k.adet++; k.kg += kg; k.buyuk = Math.max(k.buyuk, kg);
    o.adet++; o.kg += kg; o.buyuk = Math.max(o.buyuk, kg); o.puan += balikPuan(id, kg, zor);
    if (zaman >= gun) { o.bugunAdet++; o.bugunKg += kg; }
  }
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

// kullanıcı adı: Türkçe harf, rakam, . _ -   büyük-küçük harf ve ı/i, ş/s farkı girişte önemsizdir
export const kullaniciDuzelt = (s) => String(s ?? '').replace(/[^\p{L}\d._-]/gu, '').slice(0, 12);
export const kullaniciHatasi = (u) => (/^[\p{L}\d][\p{L}\d._-]{2,11}$/u.test(u) ? '' : 'Kullanıcı adı 3-12 karakter olmalı: harf, rakam, nokta, çizgi.');
const SADE = { ı: 'i', ş: 's', ğ: 'g', ü: 'u', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u' };
export const kullaniciKodu = (u) => kullaniciDuzelt(u).toLocaleLowerCase('tr').replace(/[ışğüöçâîû]/g, (h) => SADE[h]);
export const sifreHatasi = (s) => (/^\d{6}$/.test(s) ? '' : 'Şifre 6 rakam olmalı.');
export const kolaySifre = (s) => /^(\d)\1+$/.test(s) || '01234567890'.includes(s) || '09876543210'.includes(s);

// giriş sunucuda doğrulandıktan sonra: { k: kişi no, u, ad, uid, e, rt }
function uyeGir({ ad, ...uye }) {
  const id = 'u-' + uye.k, var_ = hesaplar()[id], eski = var_ ? var_.eski : eskiyiTopla();
  if (var_?.uye?.odaSec) uye.odaSec = var_.uye.odaSec;
  if (!hesapYaz(id, { ad, uye, ...(!var_ && { kur: Date.now(), eski }) })) return 'Kaydedilemedi: tarayıcı bu siteye veri saklatmıyor.';
  if (!var_ && Object.keys(eski).length) { if (!localStorage.getItem('balik-eski-alindi')) koy('balik-eski-alindi', id); localStorage.removeItem('balik-eski-' + MISAFIR); }
  const misafir = etkin ? [] : hamListe();
  if (!koy(AKTIF, id)) return 'Kaydedilemedi: bu cihazda kayıt yeri dolu.';
  koy('balik-ad', uye.u);
  etkin = id;
  if (misafir.length) { ekleHepsi(misafir); if (!bellek.has(id)) { localStorage.removeItem(listeAdi(MISAFIR)); bellek.delete(MISAFIR); } }
  degisti();
  return '';
}
// bu cihazda PIN'li eski kayıtlar: henüz bir kullanıcıya geçmemiş, içinde bir şey olanlar
function eskiler() {
  const h = hesaplar(), ben = hesap();
  return Object.keys(h).filter((id) => !h[id].uye && !h[id].devir && !ben?.degil?.includes(id)).map((id) => ({ id, ad: h[id].ad, pin: h[id].pin, adet: oku(listeAdi(id), []).length + (h[id].eski?.oturum?.adet ?? 0), rekor: Number(h[id].eski?.rekor) || 0, ayni: anahtar(h[id].ad) === anahtar(ben?.ad) }))
    .filter((k) => k.adet || k.rekor);
}
// eski kaydın balıkları etkin kullanıcıya kopyalanır; eskisi silinmez, yalnız işaretlenir
function devral(id) {
  if (!etkin || !kayit.birlestir(oku(listeAdi(id), []))) return false;
  kayit.eskiBirlestir(eskiBilgi(id));
  return hesapYaz(id, { devir: etkin });
}

export const kayit = {
  uyariKur: (f) => { uyar = f; },
  dinle: (f) => dinleyen.add(f),
  get var() { return !!etkin; },
  get id() { return etkin; },
  get tasan() { return bellek.has(sahip()); }, // cihaza yazılamamış balık var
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
    const gor = (Number(g.gor?.z) || 0) > (Number(e.gor?.z) || 0) ? g.gor : e.gor; // görünüş: en son değiştirilen
    // para defteri: en çok işlem görmüş olan (para.js okur)
    const sira = (p) => (Number(p?.d) || 0) * 1e10 + (Number(p?.n) || 0), para = sira(g.para) > sira(e.para) ? g.para : e.para;
    const eski = { ...g, ...e, ...(gor && { gor }), ...(para && { para }), defter, rekor: Math.max(Number(e.rekor) || 0, Number(g.rekor) || 0) };
    if (JSON.stringify(eski) !== JSON.stringify(e)) { hesapYaz(etkin, { eski }); degisti(); }
  },
  gorunumYaz(k) { if (etkin) { hesapYaz(etkin, { eski: { ...eskiBilgi(etkin), gor: { k, z: Date.now() } } }); degisti(); } },
  paraYaz(p) { if (etkin) { hesapYaz(etkin, { eski: { ...eskiBilgi(etkin), para: p } }); degisti(); } },
  get ad() { return hesap()?.ad ?? ''; },
  get uye() { return hesap()?.uye ?? null; },
  get oda() { return uyeOdasi(hesap()?.uye); }, // yöneticinin seçtiği oda
  uyeYaz(degis, ad) { const h = hesap(); if (!h?.uye) return; const u = { ...h.uye, ...degis }; if (degis.oda && degis.oda !== h.uye.oda) delete u.odaSec; /* panelden yeni oda verildiyse eski seçim düşer */ if (JSON.stringify(u) === JSON.stringify(h.uye) && (!ad || ad === h.ad)) return; hesapYaz(etkin, { uye: u, ...(ad && { ad }) }); koy('balik-ad', u.u); degisti(); },
  uyeGir, eskiler, devral,
  degil(id) { if (etkin) hesapYaz(etkin, { degil: [...(hesap().degil ?? []), id] }); },
  get kisa() { return etkin ? hesap()?.uye?.u ?? kisaAd(hesap()?.ad ?? '') : ''; },
  get pin() { return hesap()?.pin ?? ''; },
  ozet,
  cik() { localStorage.removeItem(AKTIF); localStorage.removeItem('balik-ad'); etkin = null; degisti(); },
  // birlikte çıkan balıklar tek seferde yazılır
  ekle(tur, kilolar, { mera, yem, zorluk }) {
    const o = ozet(), ilkKez = !o.turler[tur], yeniRekor = kilolar[0] > o.buyuk, turRekor = !ilkKez && kilolar[0] > o.turler[tur].buyuk, an = Math.max(Date.now(), BASLANGIC_AN); // saati geri kalmış cihazda da sayılsın
    const temiz = kilolar.map((kg) => Math.round(kg * 1000) / 1000);
    ekleHepsi(temiz.map((kg) => [rasgele(), tur, kg, an, mera, yem, zorluk]));
    return { ilkKez, yeniRekor, turRekor, puan: temiz.reduce((t, kg) => t + balikPuan(tur, kg, zorluk), 0) + (ilkKez ? ILK_TUR : 0) };
  },
  enIyi: (tur) => { let e = null; for (const b of sayilan()) if (b[1] === tur && (!e || b[2] > e[2])) e = b; return e && { kg: e[2], zaman: e[3], mera: e[4], yem: e[5] }; },
  sonAvlar: (n = 100) => sayilan().slice(-n).reverse().map(([no, tur, kg, zaman, mera, yem]) => ({ no, tur, kg, zaman, mera, yem })),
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
