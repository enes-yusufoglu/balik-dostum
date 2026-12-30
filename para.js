// Kasa, balığın sağlığı, hal fiyatı ve kişinin defteri. Para, puandan ve av kaydından ayrıdır: satmak kaydı silmez.
import { TURLER, noktaBul, KAMISLAR, MAKINELER, MISINALAR, KOSTEKLER, IGNELER, KURSUNLAR, TAKIMLAR, kapali } from './turler.js';
import { canliFiyat, fiyatGetir, fiyatDinle } from './halfiyat.js';
import { seviye, odul, YEM_PAKET, YEM_BASLA, YEM_EN_COK, YEM_KAYIP, YEM_TAZE, yemFiyat, kilit } from './ilerleme.js';
import { boyAdi } from './bilgi.js';
import { gercek, HAL_ENAZ_KG, HAL_TAVA_KG } from './tur.js';
import { oyunGunu, SAAT_SN } from './saat.js';
import { GIYIM } from './gorunum.js';
import { kayit, BASLANGIC_AN } from './kayit.js';
import { banka } from './banka.js';
import { KUTU, kutuOku, kutuKg } from './kutu.js';
import { yeni as yeniParca, STOK_BASLA, STOK_PAKET, STOK_EN, yaz as ekipYaz, oku as ekipOku, DEDE, tamirTl, bakimTl } from './ekipman.js';

export const BASLANGIC = 250;
// Yeni dönem (Enes, 27 Ara 2026): para, takım, kasa ve yem herkeste sıfırdan. Av kaydı durur. Eski dönemin defteri okunmaz.
const DONEM = 2, TABAN = 1e6; // işlem sayısı tabandan başlar: açık kalmış eski sekmenin defteri yenisini geçemez
// Pazar tezgâhında deniz balığının kilosu, TL (Aralık 2026). Halin toptan fiyatı değil: Enes, 27 Ara, "pazarda satılan fiyatlar".
// Levrek, çupra ve istavrit tezgâh haberlerinden; ötekiler hal fiyatının üstüne perakende payı konarak tahmin.
// Aynı türün boyları ve kökeni ayrı satılır: çiftlik/deniz, lidaki/çupra, çinekop/sarıkanat/lüfer, kraça/istavrit…
const FIYAT = {
  sarigoz: (kg) => (kg < 0.2 ? 350 : 550), sivriburun: (kg) => (kg < 0.25 ? 400 : 650), yabani: (kg) => (kg < 0.12 ? 350 : 600), tekir: (kg) => (kg < 0.08 ? 700 : 1300), yazili: 230, benekli: 120, trakonya: 350, balon: 0, ahtapotb: 750,
  loligo: (kg) => (kg < 0.15 ? 700 : kg < 0.5 ? 950 : 900),
  cipura: (kg, cm, c) => (c ? (kg < 0.25 ? 380 : 500) : kg < 0.25 ? 500 : kg < 0.5 ? 850 : 1150),
  levrek: (kg, cm, c) => (cm < 40 ? (c ? 420 : 650) : c ? 550 : kg < 2.5 ? 1050 : 1400),
  mercan: (kg) => (kg < 0.25 ? 380 : kg < 0.5 ? 500 : kg < 1.2 ? 1150 : 1400), barbun: (kg) => (kg < 0.12 ? 950 : 1900),
  lufer: (kg, cm) => (cm < 13 ? 250 : cm < 16 ? 400 : cm < 20 ? 600 : cm < 35 ? 1500 : 1350),
  palamut: (kg, cm) => (cm < 30 ? 400 : cm < 50 ? 480 : 600), kupes: (kg) => (kg < 0.1 ? 150 : kg < 0.3 ? 190 : 250), kirma: (kg) => (kg < 0.12 ? 350 : kg < 0.35 ? 600 : 800), sargoz: (kg) => (kg < 0.25 ? 450 : 750), isparoz: (kg) => (kg < 0.06 ? 150 : 240), hani: (kg) => (kg < 0.08 ? 160 : 230), istavrit: (kg, cm) => (cm < 14 ? 160 : cm < 22 ? 220 : 380),
  karagoz: (kg, cm) => (cm < 18 ? 300 : 480), kirlangic: (kg) => (kg < 0.4 ? 400 : 750),
  sinarit: 1700, lahoz: 1600, tranca: 1500, iskorpit: 950, lipsoz: 1100, eskina: 650, minekop: 600, mirmir: 450,
  akya: 600, avci: 600, lambuka: 500, melanur: 350, zargana: 420, iskarmoz: 300, sarpa: 220, izmarit: 200, migri: 260, kolyoz: 230, kefal: 260, tombik: 200,
};
const temel = (f) => { const v = FIYAT[f.t]; return typeof v === 'function' ? v(f.kg, boyCm(f.t, f.kg), f.c) : v ?? 150; };
// Asgari av boyu (cm), amatör av tablosu; tabloda olmayanlar 0. Hal bundan küçüğünü almaz: bırakılır, yem olur ya da iskeledeki kediye gider.
export const ENAZ_CM = { tekir: 12, sivriburun: 18, ahtapotb: 58, cipura: 20, levrek: 25, sargoz: 21, karagoz: 18, mercan: 15, sinarit: 35, kefal: 30, barbun: 12, istavrit: 12, kolyoz: 18, lufer: 18, palamut: 25, akya: 40, avci: 30, lahoz: 50, lambuka: 50, eskina: 35, minekop: 45, lipsoz: 15, kirlangic: 18 };
export function boyCm(t, kg) {
  const { kg: [k0, k1], cm: [l0, l1] } = TURLER[t];
  return Math.round(Math.cbrt(Math.max(1, l0 ** 3 + (kg - k0) / (k1 - k0) * (l1 ** 3 - l0 ** 3))));
}
export const kucukMu = (t, cm) => cm < Math.round((ENAZ_CM[t] ?? 0) * 0.95); // yüzde 5 pay var

const karma = (n) => { const x = Math.sin(n * 91.7 + 47.3) * 24634.6345; return x - Math.floor(x); };
const TUR_AD = Object.keys(TURLER);
// oyun günü odada ortak olduğundan herkes aynı fiyatı görür
export const gunlukOran = (t, gun = oyunGunu()) => Math.round((0.85 + karma(gun * 19 + TUR_AD.indexOf(t)) * 0.3) * 100) / 100;
export function boyCarpani(t, kg) {
  const { kg: [a, b] } = TURLER[t];
  return 0.8 + 0.45 * Math.max(0, Math.min(1, (kg - a) / (b - a))) ** 0.6;
}
// tazelik (0-100) → fiyat payı; bayatı hal yemlik diye çok ucuza alır
const EGRI = [[0, 0.08], [30, 0.25], [50, 0.55], [70, 0.85], [90, 1]];
export function saglikPayi(s) {
  if (s >= 90) return 1; if (!(s > 0)) return EGRI[0][1];
  const i = EGRI.findIndex(([x]) => s < x), [x0, y0] = EGRI[i - 1], [x1, y1] = EGRI[i];
  return y0 + (y1 - y0) * (s - x0) / (x1 - x0);
}
export const kucuk = (f) => kucukMu(f.t, boyCm(f.t, f.kg));
// Gerçek türde ufak balık tek tek satılmaz: aynı türden bir kilo birikince hal hepsini alır
export const tavaKg = (f) => P.liste.reduce((t, x) => t + (x.t === f.t && !kucuk(x) ? x.kg : 0), 0);
export const halAlmaz = (f) => kucuk(f) || (gercek() && f.kg < HAL_ENAZ_KG && tavaKg(f) < HAL_TAVA_KG);
// tür, köken, boy ve güne göre taze balığın kilosu
// İzmir halinin son bülteni tezgâhı en çok yüzde 15 yukarı ya da aşağı oynatır (tezgâh, halin 1,5 katı sayılır)
export function kiloFiyati(f, gun) {
  if (kucuk(f)) return 0;
  const [a, b] = TURLER[f.t].kg, c = canliFiyat(f.t, f.kg, boyCm(f.t, f.kg), f.c, Math.max(0, Math.min(1, (f.kg - a) / (b - a))) ** 0.6);
  const v = temel(f) * boyCarpani(f.t, f.kg);
  return c ? v * Math.max(0.85, Math.min(1.15, c * 1.5 / v)) * (1 + (gunlukOran(f.t, gun) - 1) * 0.5) : v * gunlukOran(f.t, gun);
}
// bu balığa bugün verilen kilo fiyatı: tazelik de içinde
export const alisKilo = (f, gun) => kiloFiyati(f, gun) * saglikPayi(f.s);
export const deger = (f, gun) => (halAlmaz(f) ? 0 : Math.max(1, Math.round(alisKilo(f, gun) * f.kg)));
// doğranınca kaç avuç yem çıkar (0: yemlik değil). Ufak balık ya da bayatlamış olan yem olur
export const yemAvuc = (f) => (f.kg <= 0.4 || f.s < 30 ? Math.min(24, Math.max(1, Math.round(f.kg / 0.125))) : 0);
export const saglikDuzey = (s) => (s >= 90 ? 4 : s >= 70 ? 3 : s >= 50 ? 2 : s >= 30 ? 1 : 0);
export const SAGLIK_RENK = ['#7d8a92', '#e2574c', '#f0913a', '#f2cf4a', '#4cc777'];
export const tl = (n) => Math.round(n).toLocaleString('tr-TR') + ' TL';
// balığın hal adı: boyuna ve kökenine göre. Kılavuz, kart, kasa, fiş ve tahta aynı adı kullanır
export function tamAd(f) {
  const ad = boyAdi(f.t, { kilo: f.kg, uzunluk: boyCm(f.t, f.kg) }, TURLER[f.t].ad.replace(/ \(.*/, ''));
  if (ad === 'Alyanak') return f.c ? 'Çiftlik çuprası' : ad;
  return f.t === 'cipura' || f.t === 'levrek' ? `${f.c ? 'Çiftlik' : 'Deniz'} ${ad.toLocaleLowerCase('tr')}`.replace('çupra', 'çuprası').replace('levrek', 'levreği') : ad;
}
// halin fiyat listesi: her tür, her çeşidiyle; örnek balık o basamağın ortası
export const CESITLER = Object.keys(TURLER).flatMap((t) => {
  const [a, b] = TURLER[t].kg, l = [], adlar = new Set();
  for (const c of t === 'cipura' || t === 'levrek' ? [0, 1] : [0]) {
    const grup = new Map();
    for (let i = 0; i <= 200; i++) { const f = { t, c, kg: a + (b - a) * (i / 200) ** 2, s: 100 }, ad = tamAd(f); (grup.get(ad) ?? grup.set(ad, []).get(ad)).push(f); }
    for (const [ad, g] of grup) if (!adlar.has(ad)) { adlar.add(ad); const yasal = g.filter((f) => !kucuk(f)), o = yasal.length ? yasal : g; l.push({ ...o[o.length >> 1], ad }); }
  }
  return l;
});

// kafesten kaçmış mı: kafes dibinde çoğu, aynı koyda beşte biri, başka merada nadiren
export function ciftlikMi(t, mera, X, Z) {
  if (t !== 'cipura' && t !== 'levrek') return 0;
  const oran = noktaBul(mera, X, Z)?.ciftlik ? 0.75 : mera.noktalar.some((n) => n.ciftlik) ? 0.2 : 0.03;
  return Math.random() < oran ? 1 : 0;
}

// saklama: kayıp yüzde / oyun saati (15 gerçek dakika), sığa kg
export const YER = {
  kova: { ad: 'Buzluk', simge: 'kutu', kayip: 4, get kg() { return kutuKg(kutularim()); } }, // mavi kapaklı kutular; içinde buz olunca BUZLU kadar bozulur
  sukova: { ad: 'Su kovası', simge: 'kova', kayip: 6, kg: 5 }, // içi deniz suyu: buzluk dolunca taşan ilk balıklar
  poset: { ad: 'Poşet', simge: 'canta', kayip: 8, kg: 5 },
  guverte: { ad: 'Güverte', simge: 'gunes', kayip: 12, kg: Infinity },
};
const BUZLU = 1.3, SULU = 2.5; // buz en uzun tutar, deniz suyu biraz daha kısa, kuru kutu en az
export const TORBA_EN = 4;
export const URUN = {
  buz: { ad: 'Torba buz', tl: 60, simge: 'buz', not: 'Buzluğa konunca 80 dakika dayanır' },
};
// tek seferlik aletler: takım gibi saklanır, eski sürüm silmesin
export const ALET = {
  poset: { ad: 'Kilitli yem poşeti', simge: 'canta', not: 'Kutundaki yem hava almaz: dörtte bir daha uzun taze kalır', soz: 'Kutundaki yem artık daha uzun taze kalır.' },
  buzluk1: { ad: 'Orta buzluk · 45 litre', simge: 'kutu', kutu: 1, not: '20 kilo balık alır', soz: 'Teknede öbür kutunun altına kondu.' },
  buzluk2: { ad: 'Büyük buzluk · 70 litre', simge: 'kutu', kutu: 2, not: '35 kilo balık alır', soz: 'Teknede öbür kutunun altına kondu.' },
  buzluk3: { ad: 'Dev buzluk · 100 litre', simge: 'kutu', kutu: 3, not: '55 kilo balık alır', soz: 'Teknede öbür kutunun altına kondu.' } };
// kutularımız, büyükten küçüğe. Küçük kutu yeni başlayanındır; eskiden oynayanın 35 kiloluk kutusu büyük buzluk oldu
const YENI_K = 'iade.kutu', ESKI_K = 'iade.eskikutu';
let kutuT = null, kutuN = 0, kutuL = [0];
const kutularim = () => { const t = P.takim; if (t !== kutuT || t.length !== kutuN) { kutuT = t; kutuN = t.length; kutuL = kutuOku([...KUTU.keys()].filter((n) => (n ? t.includes('alet.' + KUTU[n].id) : !t.includes(ESKI_K)))); } return kutuL; };
function kutuEt() { const t = P.takim; if (t.includes(YENI_K) || t.includes(ESKI_K)) return; t.push(ESKI_K, ...(t.includes('alet.buzluk2') ? [] : ['alet.buzluk2'])); sakla(true); }
// kaptanın çuval yemi: ucuz ama dünkü. Borç yazılmaz; parası yetmeyen arkadaşından ister
export const CUVAL = { adet: 10, tl: 45, taze: 50 };
const BUZ_SAAT = 8, SU_SAAT = 3, EN_COK = 250;
// market: buzdolabına girer. tok: doyurduğu yüzde, rahat: fazla tokluğu indirir. renk: zemin, etiket, yazı
export const YEMEK_KAT = [['İçecek', 'cam'], ['Bisküvi, kraker', 'paket'], ['Çikolata, kek', 'paket'], ['Cips, çerez', 'cips'], ['Doyurucu', 'simit']];
export const YEMEK = {
  su: { kat: 0, marka: '', ad: 'Su', kisa: 'su', tl: 10, tok: 2, kap: 'sise', renk: ['#9fd3ea', '#2f7fc0', '#ffffff'], not: 'Serin serin' },
  kula: { kat: 0, marka: 'Kula', ad: 'soda', kisa: 'soda', tl: 15, tok: 1, rahat: 30, kap: 'cam', renk: ['#2f7d4b', '#f3f0e2', '#1c5a33'], not: 'Fazla doyunca rahatlatır' },
  beypazari: { kat: 0, marka: 'Beypazarı', ad: 'soda', kisa: 'soda', tl: 15, tok: 1, rahat: 30, kap: 'cam', renk: ['#3a8f5c', '#ffffff', '#1f4f9a'], not: 'Fazla doyunca rahatlatır' },
  kizilay: { kat: 0, marka: 'Kızılay', ad: 'soda', kisa: 'soda', tl: 15, tok: 1, rahat: 30, kap: 'cam', renk: ['#2c6f48', '#ffffff', '#c8242b'], not: 'Fazla doyunca rahatlatır' },
  sariyer: { kat: 0, marka: 'Sarıyer', ad: 'kola', kisa: 'kola', tl: 35, tok: 6, kap: 'teneke', renk: ['#8f1420', '#f6ecd2', '#8f1420'], not: 'Soğuk kutu' },
  kristal: { kat: 0, marka: 'Kristal', ad: 'kola', kisa: 'kola', tl: 30, tok: 6, kap: 'teneke', renk: ['#c22030', '#1d2b52', '#ffffff'], not: 'Soğuk kutu' },
  tarim: { kat: 0, marka: 'Tarım Kredi', ad: 'kola', kisa: 'kola', tl: 25, tok: 6, kap: 'sise', renk: ['#4a2217', '#2f8f4b', '#ffffff'], not: 'Kooperatif marketinden' },
  burcak: { kat: 1, sekil: 'biskuvi', marka: 'Eti', ad: 'Burçak', kisa: 'Burçak', tl: 30, tok: 16, kap: 'paket', renk: ['#d9a13a', '#8a5a1f', '#5b2a10'], not: 'Kepekli bisküvi' },
  crax: { kat: 1, sekil: 'cubuk', marka: 'Eti', ad: 'Crax', kisa: 'Crax', tl: 20, tok: 11, kap: 'paket', renk: ['#e8c02f', '#c8342b', '#a01e1e'], not: 'Tuzlu çubuk kraker' },
  browni: { kat: 2, sekil: 'kek', marka: 'Eti', ad: 'Browni', kisa: 'Browni', tl: 25, tok: 14, kap: 'paket', renk: ['#4b2413', '#7d4322', '#f7dfae'], not: 'Çikolatalı kek' },
  tcikolata: { kat: 2, sekil: 'cikolata', marka: 'Torku', ad: 'çikolata', kisa: 'çikolata', tl: 40, tok: 15, kap: 'paket', renk: ['#6a2a1a', '#c98a4a', '#fff1d6'], not: 'Sütlü' },
  tkurabiye: { kat: 1, sekil: 'biskuvi', marka: 'Torku', ad: 'kurabiye', kisa: 'kurabiye', tl: 30, tok: 18, kap: 'paket', renk: ['#2d6fb0', '#e2b25f', '#ffffff'], not: 'Çayın yanına' },
  tsut: { kat: 4, marka: 'Torku', ad: 'süt', kisa: 'süt', tl: 30, tok: 12, kap: 'karton', renk: ['#eef4f8', '#2466a8', '#ffffff'], not: 'Kutu süt' },
  uludag: { kat: 0, marka: 'Uludağ', ad: 'gazoz', kisa: 'gazoz', tl: 25, tok: 5, kap: 'cam', renk: ['#3f8f5a', '#ffffff', '#1f6b3a'], not: 'Cam şişede' },
  nigde: { kat: 0, marka: 'Niğde', ad: 'gazozu', kisa: 'gazoz', tl: 25, tok: 5, kap: 'cam', renk: ['#dfeef2', '#1f4f9a', '#ffffff'], not: 'Eski usul gazoz' },
  limonata: { kat: 0, marka: '', ad: 'Limonata', kisa: 'limonata', tl: 30, tok: 5, kap: 'sise', renk: ['#f2d648', '#3f8f3a', '#ffffff'], not: 'Ev yapımı' },
  visne: { kat: 0, marka: '', ad: 'Vişne suyu', kisa: 'vişne', tl: 30, tok: 6, kap: 'karton', renk: ['#f7eef0', '#9c1f3a', '#ffffff'], not: 'Kutu meyve suyu' },
  kayisi: { kat: 0, marka: '', ad: 'Kayısı suyu', kisa: 'kayısı', tl: 30, tok: 7, kap: 'karton', renk: ['#fdf3e2', '#e08a2a', '#ffffff'], not: 'Koyu kıvamlı' },
  salgam: { kat: 0, marka: '', ad: 'Şalgam suyu', kisa: 'şalgam', tl: 25, tok: 3, kap: 'sise', renk: ['#5a1431', '#f3ead8', '#7a1c3c'], not: 'Acısız' },
  tayran: { kat: 0, marka: 'Torku', ad: 'ayran', kisa: 'ayran', tl: 15, tok: 7, kap: 'bardak', renk: ['#f4f8fb', '#2466a8', '#ffffff'], not: 'Soğuk bardak' },
  bayran: { kat: 0, marka: 'Binvezir', ad: 'ayran', kisa: 'ayran', tl: 14, tok: 7, kap: 'bardak', renk: ['#f4f8fb', '#2f8f5b', '#ffffff'], not: 'Ekşi, köpüklü' },
  cin: { kat: 1, marka: 'Eti', ad: 'Cin', kisa: 'Cin', tl: 15, tok: 9, sekil: 'biskuvi', kap: 'paket', renk: ['#f08a1f', '#fff1d6', '#ffffff'], not: 'Portakallı bisküvi' },
  tutku: { kat: 1, marka: 'Eti', ad: 'Tutku', kisa: 'Tutku', tl: 30, tok: 15, sekil: 'biskuvi', kap: 'paket', renk: ['#7a1f3a', '#d9a13a', '#ffe9b8'], not: 'Kremalı bisküvi' },
  craxb: { kat: 1, marka: 'Eti', ad: 'Crax baharatlı', kisa: 'Crax', tl: 20, tok: 11, sekil: 'cubuk', kap: 'paket', renk: ['#c8342b', '#f0c22f', '#ffffff'], not: 'Baharatlı çubuk kraker' },
  favorimo: { kat: 1, marka: 'Torku', ad: 'Favorimo', kisa: 'Favorimo', tl: 35, tok: 17, sekil: 'biskuvi', kap: 'paket', renk: ['#5b2a16', '#f0d9a8', '#ffffff'], not: 'Çikolata kremalı bisküvi' },
  tkeyif: { kat: 1, marka: 'Torku', ad: 'Tam Keyfim', kisa: 'Keyfim', tl: 30, tok: 16, sekil: 'biskuvi', kap: 'paket', renk: ['#b5342c', '#f3d9a0', '#ffffff'], not: 'Kremalı bisküvi' },
  petito: { kat: 2, marka: 'Eti', ad: 'Petito', kisa: 'Petito', tl: 15, tok: 8, sekil: 'cikolata', kap: 'paket', renk: ['#f4c430', '#7a4422', '#8a2f1a'], not: 'Ayıcıklı sütlü çikolata' },
  karam: { kat: 2, marka: 'Eti', ad: 'Karam', kisa: 'Karam', tl: 45, tok: 13, sekil: 'cikolata', kap: 'paket', renk: ['#2c1a14', '#b8863a', '#f3dca0'], not: 'Bitter çikolata' },
  hosbes: { kat: 2, marka: 'Eti', ad: 'Hoşbeş', kisa: 'Hoşbeş', tl: 20, tok: 12, sekil: 'gofret', kap: 'paket', renk: ['#1f7a8c', '#f0d9a8', '#ffffff'], not: 'Kremalı gofret' },
  tno1: { kat: 2, marka: 'Torku', ad: 'No:1', kisa: 'No:1', tl: 15, tok: 10, sekil: 'gofret', kap: 'paket', renk: ['#8a1f24', '#e2b25f', '#ffffff'], not: 'Fındıklı gofret' },
  popkek: { kat: 2, marka: 'Eti', ad: 'Popkek', kisa: 'Popkek', tl: 15, tok: 13, sekil: 'kek', kap: 'paket', renk: ['#f7e9cf', '#b0203a', '#b0203a'], not: 'Vişneli kek' },
  cips: { kat: 3, marka: '', ad: 'Patates cipsi', kisa: 'patates', tl: 35, tok: 14, kap: 'cips', renk: ['#e8b52a', '#c8342b', '#ffffff'], not: 'Tuzlu, ince dilim' },
  misir: { kat: 3, marka: '', ad: 'Mısır cipsi', kisa: 'mısır', tl: 35, tok: 14, kap: 'cips', renk: ['#d9601f', '#ffd23f', '#ffffff'], not: 'Baharatlı üçgen' },
  leblebi: { kat: 3, marka: '', ad: 'Çorum leblebisi', kisa: 'leblebi', tl: 30, tok: 15, kap: 'kese', renk: ['#c79a5b', '#f3e6c8', '#6b3a16'], not: 'Sarı leblebi' },
  findik: { kat: 3, marka: '', ad: 'Giresun fındığı', kisa: 'fındık', tl: 60, tok: 20, kap: 'kese', renk: ['#a8713a', '#f3e6c8', '#5b2a10'], not: 'Kavrulmuş' },
  cekirdek: { kat: 3, marka: '', ad: 'Ay çekirdeği', kisa: 'çekirdek', tl: 25, tok: 8, kap: 'kese', renk: ['#3a3a3a', '#f3e6c8', '#2b2b2b'], not: 'Kaptan güverteye atma der' },
  simit: { kat: 4, marka: '', ad: 'Simit', kisa: 'simit', tl: 15, tok: 20, kap: 'simit', renk: ['#c07a2f', '#f0dcae', '#ffffff'], not: 'Sabah fırından' },
  sandvic: { kat: 4, marka: '', ad: 'Kaşarlı sandviç', kisa: 'sandviç', tl: 55, tok: 35, kap: 'sandvic', renk: ['#d9a45c', '#f4d64a', '#ffffff'], not: 'Domatesli, doyurur' },
  banada: { kat: 4, marka: 'Torku', ad: 'Banada', kisa: 'Banada', tl: 45, tok: 18, kap: 'kavanoz', renk: ['#5b2a16', '#c8342b', '#ffffff'], not: 'Kakaolu fındık kreması' },
  helva: { kat: 4, marka: 'Torku', ad: 'kakaolu helva', kisa: 'helva', tl: 50, tok: 24, kap: 'kutu', renk: ['#d9c08a', '#7a3a1a', '#ffffff'], not: 'Tahinli, tok tutar' },
};
// tokluk yüzdesi: ac altında karın acıkır, cokAc altında ve fazla üstünde av zorlaşır. dk: bir dakikada azalan
export const TOK = { basla: 85, cokAc: 15, ac: 35, fazla: 110, en: 150, dk: 1.1 }, DOLAP_EN = 24;
// Deniz mağazası (TL). Listede olmayan parça herkeste vardır: dededen kalma kamış, eski makine, 0.20 misina, ince köstek, dip takımları
export const MAGAZA = {
  kamis: { dipcam: 700, sparrow: 1500, sam27: 1100, spingiris: 1200, lrfgiris: 1300, dip: 1800, spin: 2900, lrf: 3400, jig: 4200, sam30: 4800, dipkarbon: 5200, agir: 5500, diputun: 6500, spinust: 7200, lrfust: 7800, jigyavas: 9500, alivio: 1250, vengbot: 2600, catbot: 3300, matrix: 1900, rockfish: 3100, catspin: 1700, vengspin: 2700, strobe: 2400, spectra: 3900 },
  makine: { kucuk: 800, ares: 1700, buyuk: 3200, m8000: 6800, m10000: 11500, sienna25: 2400, sienna40: 2800, ninja25: 4300, ninja40: 4900, battle60: 10900, battle80: 12500 },
  misina: { mono25: 120, mono: 150, mono45: 220, ince: 350, winx: 480, kalin: 750, jig: 1200, jb13: 1480, jb18: 1600, jb24: 1800, invizi: 190 },
  kostek: { orta: 90, kalin: 160, kalin60: 280, kalin80: 420 },
  igne: { cinu4u: 15, sode10: 25, aber6: 30, beak1: 60, cinu4c: 80, daire30: 100, oshau50: 140, maruto16: 60, mustad1: 135, owner10: 160, mustad30: 120, mutu10: 130, beak20: 90 }, // paketi
  alet: { poset: 40, buzluk1: 1100, buzluk2: 1750, buzluk3: 3200 },
  takim: { uclu: 90, capari: 90, surgulu: 120, samandira: 130, yayli: 140, spin: 260, atcek: 320 },
};
MAGAZA.giysi = Object.fromEntries(Object.entries(GIYIM).flatMap(([k, o]) => Object.entries(o).map(([v, f]) => [k + v, f])));
const PARCALAR = { alet: ALET, giysi: MAGAZA.giysi, kamis: KAMISLAR, makine: MAKINELER, misina: MISINALAR, kostek: KOSTEKLER, igne: IGNELER, takim: TAKIMLAR }, parcaVar = (x) => { const [k, id] = String(x).split('.'); return MAGAZA[k]?.[id] > 0; };

// doğal yem boy boy durur: tz[yem] = [[adet, tazelik], ×3 boy]. Toplamı yem[k] söyler: eski sürüm yalnız onu bilir, fark burada kapanır
const dogal = (k) => YEM_PAKET[k] && !YEM_PAKET[k].sahte;
const kat = (g, n, s) => { if (n > 0) { g[1] = (g[0] * g[1] + n * s) / (g[0] + n); g[0] += n; } };
function esitle(p) {
  p.tz ??= {};
  for (const k of Object.keys(p.tz)) if (!(p.yem[k] > 0)) delete p.tz[k];
  for (const k of Object.keys(p.yem)) if (dogal(k) && p.yem[k] > 0) {
    const t = p.tz[k] ??= [[0, 0], [0, 0], [0, 0]]; let fark = p.yem[k] - t.reduce((a, g) => a + g[0], 0);
    if (fark > 0) kat(t[1], fark, 95);
    else for (const g of [...t].sort((a, b) => a[1] - b[1])) { const n = Math.min(g[0], -fark); g[0] -= n; fark += n; }
  }
  return p;
}
const tzYaz = (z) => Object.entries(z).map(([k, t]) => k + ':' + t.map(([n, s]) => (n ? n.toString(36) + '.' + Math.round(s * 10).toString(36) : '')).join('/')).join(',');
const tzAc = (m) => { const z = {}; for (const p of String(m ?? '').split(',')) { const [k, v] = p.split(':'); if (dogal(k) && v) z[k] = [0, 1, 2].map((i) => { const [n, s] = (v.split('/')[i] ?? '').split('.'); return [Math.round(sayi(parseInt(n, 36), 0, YEM_EN_COK)), sayi(parseInt(s, 36) / 10, 0, 100)]; }); } return z; };
// yemleme kovası da defterde durur (avuç): yengec:8,hamur:4… Alanı olmayan eski deftere dolu kova verilir
export const KOVA_DOLU = 24, KOVA_BAS = { yengec: 8, hamur: 4, karides: 4, sardalya: 4, ekmek: 4 };
const kovaAc = (m) => { if (m == null) return { ...KOVA_BAS }; const z = {}; let yer = KOVA_DOLU; const e = Object.fromEntries(String(m).split(',').map((p) => p.split(':'))); for (const k in KOVA_BAS) yer -= z[k] = Math.round(sayi(e[k], 0, yer) * 4) / 4; return z; };
const bos = () => esitle({ kova: { ...KOVA_BAS }, n: TABAN, z: 0, tl: BASLANGIC, x: 0, yem: { ...YEM_BASLA }, buz: 0, su: 0, bt: 0, satis: 0, takim: [YENI_K], liste: [] });
const yemAc = (m) => { const y = {}; for (const p of String(m ?? '').split(',')) { const [k, n] = p.split(':'); if (YEM_PAKET[k] && +n > 0) y[k] = Math.min(YEM_EN_COK, Math.round(+n)); } return y; };
const sayi = (v, a, b) => (Number.isFinite(+v) ? Math.min(b, Math.max(a, +v)) : a);
// yemek defterde de cihazda da durur: eski sürüm defteri yazınca bilmediğini siler, buradan geri gelir
const YEMEK_ANAHTAR = () => 'balik-yemek-' + kayit.id;
const yemekYaz = (y) => Math.round(y.tok * 10) / 10 + ';' + Object.entries(y.v).filter(([, n]) => n > 0).map(([k, n]) => k + ':' + n).join(',');
const yemekAc = (m) => { if (typeof m !== 'string' || !m.includes(';')) return null; const [t, l] = m.split(';'), v = {}; for (const p of l.split(',')) { const [k, n] = p.split(':'); if (Object.hasOwn(YEMEK, k) && +n > 0) v[k] = Math.round(sayi(n, 0, DOLAP_EN)); } return { tok: sayi(t, 0, TOK.en), v }; };
const yemekYerel = () => { try { return yemekAc(localStorage.getItem(YEMEK_ANAHTAR())); } catch { return null; } };
// kamış ve makinenin yıpranması: yemek gibi hem defterde hem cihazda durur
const EKIP_ANAHTAR = () => 'balik-ekip-' + kayit.id, ekipVar = (k) => { const [t, id] = String(k).split('.'); return (t === 'kamis' && Object.hasOwn(KAMISLAR, id)) || (t === 'makine' && Object.hasOwn(MAKINELER, id)) || (t === 'misina' && Object.hasOwn(MISINALAR, id)) || (t === 'igne' && Object.hasOwn(IGNELER, id)) || (t === 'kostek' && Object.hasOwn(KOSTEKLER, id)) || (t === 'kursun' && KURSUNLAR.includes(+id)) || (t === 'pala' && Object.hasOwn(TAKIMLAR, id)); };
const ekipYerel = () => { try { return ekipOku(localStorage.getItem(EKIP_ANAHTAR()), ekipVar); } catch { return null; } };
const E = () => (P.ek ??= ekipYerel() ?? {});
const kirik = (tablo, id) => (tablo === 'kamis' || tablo === 'makine') && id !== DEDE && E()[tablo + '.' + id]?.d <= 0;
let ekipAn = 0; // yıpranma her karede değişir, deftere on saniyede bir yazılır
const Y = () => (P.ye ??= yemekYerel() ?? { tok: TOK.basla, v: {} });
let P = bos(), kisi, yurur = false, sayac = 0;
const dinleyen = new Set(), haber = () => dinleyen.forEach((f) => f());
const ANAHTAR = () => 'balik-para2-' + kayit.id;
// poşetteki balıkların numaraları: yalnız bu cihazda durur, balığın kendisi defterdedir
let posKim = null, pos = new Set();
const posetSet = () => { if (posKim !== kayit.id) { posKim = kayit.id; try { pos = new Set((localStorage.getItem('balik-poset-' + kayit.id) ?? '').split(',').filter(Boolean)); } catch { pos = new Set(); } } return pos; };
const posetYaz = () => { try { pos.size ? localStorage.setItem('balik-poset-' + kayit.id, [...pos].join()) : localStorage.removeItem('balik-poset-' + kayit.id); } catch { /* yer yok */ } };

// bulutta kişi kaydı en çok 5000 harf: her balık kısa bir satır (tür.köken.gram.binde sağlık.no)
// h: yazan sürümün bildiği tür sayısı. Eski sürüm tanımadığı türü atıp defteri onsuz yazar; o balıklar cihazdaki yedekten geri konur (h yoksa 34 tür biliyordu).
const satir = (f) => [TUR_AD.indexOf(f.t).toString(36) + f.c, Math.round(f.kg * 1000).toString(36), Math.round(f.s * 10).toString(36), f.no].join('.');
const ILK_TUR = 34, YENITUR_ANAHTAR = () => 'balik-yenitur-' + kayit.id, turNo = (y) => parseInt(y.split('.')[0].slice(0, -1), 36);
const yeniTurler = () => { try { return (localStorage.getItem(YENITUR_ANAHTAR()) ?? '').split(';').filter(Boolean); } catch { return []; } };
// 351'de gelen yemler: eski sürüm defteri yazınca siler (yv alanı da düşer), cihazdaki yedekten geri konur
const YENI_YEM = ['cimcim', 'hamsi', 'ahtapot'], YENIYEM_ANAHTAR = () => 'balik-yeniyem-' + kayit.id;
const yeniYem = () => { try { return Object.fromEntries(Object.entries(yemAc(localStorage.getItem(YENIYEM_ANAHTAR()))).filter(([k]) => YENI_YEM.includes(k))); } catch { return {}; } };
const paket = () => ({ d: DONEM, yv: 1, h: TUR_AD.length, x: P.x, y: Object.entries(P.yem).filter(([, n]) => n > 0).map(([k, n]) => k + ':' + n).join(','), t: tzYaz(P.tz), v: Object.entries(P.kova).filter(([, n]) => n > 0).map(([k, n]) => k + ':' + n).join(','), n: P.n, z: P.z, tl: P.tl, l: 0, k: 1, b: Math.round(P.buz * 100) / 100, bs: Math.round(P.su * 100) / 100, bt: P.bt, s: P.satis, m: P.takim.join(','), a: yemekYaz(Y()), e: ekipYaz(E()), f: [...P.liste.map(satir), ...(P.yabanci ?? [])].join(';') });
function ac(v) {
  if (!v || typeof v !== 'object' || v.d !== DONEM) return null;
  const ham = String(v.f ?? '').split(';').filter(Boolean), bilen = Math.round(sayi(v.h ?? ILK_TUR, 1, 1e4));
  if (bilen < TUR_AD.length) for (const y of yeniTurler()) if (turNo(y) >= bilen && !ham.some((q) => q.split('.')[3] === y.split('.')[3] && turNo(q) === turNo(y))) ham.push(y);
  // daha yeni sürümün balığı: burada görünmez ama defterde aynen durur
  const yabanci = ham.filter((y) => /^[0-9a-z]{2,3}(\.[0-9a-z]+){3}$/.test(y) && turNo(y) >= TUR_AD.length).slice(0, 60);
  const liste = ham.slice(0, EN_COK).map((y) => {
    const [a, g, s, no] = y.split('.'), t = TUR_AD[turNo(y)], kg = parseInt(g, 36) / 1000;
    return t && kg > 0 ? { t, c: a.at(-1) === '1' ? 1 : 0, kg: Math.min(kg, TURLER[t].kg[1] * 1.3), s: sayi(parseInt(s, 36) / 10, 0, 100), no: String(no) } : null;
  }).filter(Boolean);
  return esitle({ x: Math.round(sayi(v.x, 0, 1e9)), yem: { ...(v.yv ? {} : yeniYem()), ...yemAc(v.y) }, tz: tzAc(v.t), kova: kovaAc(v.v), n: Math.round(sayi(v.n, 0, 1e9)), z: sayi(v.z, 0, 1e15), tl: Math.round(sayi(v.tl, 0, 1e9)) + (v.l ? 400 : 0), buz: sayi(v.b, 0, BUZ_SAAT), su: sayi(v.bs ?? 0, 0, SU_SAAT), bt: Math.round(sayi(v.bt ?? 0, 0, TORBA_EN)), satis: Math.round(sayi(v.s, 0, 1e9)), takim: String(v.m ?? '').split(',').filter((x) => parcaVar(x) || x === IADE || x === YENI_K || x === ESKI_K), ye: yemekAc(v.a), ek: ekipOku(v.e, ekipVar), liste, yabanci });
}
// kapanan parçaların (kaşık, spin…) alış parası bir kez geri verilir; parça defterde durur, yeniden açılırsa sahibinindir
const IADE = 'iade.sahte', IADE_K = 'iade.sukam'; let iadeTl = 0, iadeNe = '';
function iadeEt() {
  kutuEt();
  if (P.takim.includes('alet.sukam') && !P.takim.includes(IADE_K)) { P.takim.push(IADE_K); P.tl += 3800; iadeTl = 3800; iadeNe = 'Su altı kamerası kalktı, balığın ne olduğu yine sürpriz'; sakla(true); }
  if (P.takim.includes(IADE)) return;
  let tl = 0;
  for (const x of P.takim) { const [k, id] = x.split('.'); if (kapali(k, id) && !kirik(k, id)) tl += MAGAZA[k]?.[id] ?? 0; }
  for (const k of Object.keys(P.yem)) if (kapali('yem', k) && P.yem[k] > 0) { tl += Math.round(P.yem[k] / YEM_PAKET[k].adet * YEM_PAKET[k].tl); delete P.yem[k]; }
  if (!tl) return;
  P.takim.push(IADE); P.tl += tl; iadeTl += tl; iadeNe = 'Atıp çekilen sahte yem ve kamışlar şimdilik kalktı'; sakla(true);
}
const yerel = () => { try { return ac(JSON.parse(localStorage.getItem(ANAHTAR()))); } catch { return null; } };
// alınan takım ayrıca cihazda da durur: eski sürümle açılan sekme defteri yazarken onu bilmez, silinmesin
const TAKIM_ANAHTAR = () => 'balik-takimim2-' + kayit.id;
const takimYerel = () => { try { return (localStorage.getItem(TAKIM_ANAHTAR()) ?? '').split(',').filter(parcaVar); } catch { return []; } };
function takimBirlestir(...l) {
  const t = [...new Set([...P.takim, ...takimYerel(), ...l.flat().filter(parcaVar)])]; if (t.length === P.takim.length) return false;
  P.takim = t; try { localStorage.setItem(TAKIM_ANAHTAR(), t.join(',')); } catch { /* defterde de var */ } return true;
}
function sakla(olay) {
  if (banka.hesap > P.tl) banka.yap(P.tl);
  if (olay) { P.n++; P.z = Math.max(Date.now(), BASLANGIC_AN); }
  const p = paket();
  try { localStorage.setItem(YENITUR_ANAHTAR(), P.liste.filter((f) => TUR_AD.indexOf(f.t) >= ILK_TUR).map(satir).join(';')); localStorage.setItem(YEMEK_ANAHTAR(), p.a); localStorage.setItem(YENIYEM_ANAHTAR(), YENI_YEM.filter((k) => P.yem[k] > 0).map((k) => k + ':' + P.yem[k]).join(',')); localStorage.setItem(EKIP_ANAHTAR(), p.e); localStorage.setItem(ANAHTAR(), JSON.stringify(p)); } catch { /* gizli pencere: açık kaldığı sürece sürer */ }
  if (olay) { kayit.paraYaz?.(p); haber(); }
}
// kişi değişince ya da başka cihazdan yenisi gelince: en çok işlem görmüş defter geçerlidir
function yukle() {
  const ayni = kisi === kayit.id, adaylar = [ayni ? P : null, yerel(), ac(kayit.eski?.para)].filter(Boolean);
  // hesapsız oynarken kazanılan, ilk girilen yeni hesaba geçer
  if (!ayni && kisi === null && kayit.id && P.n > TABAN && !adaylar.some((a) => a.n > TABAN)) { adaylar.push(P); try { localStorage.removeItem('balik-para2-null'); } catch { /* önemli değil */ } }
  kisi = kayit.id;
  const en = adaylar.reduce((a, b) => (b.n > a.n || (b.n === a.n && b.z > a.z) ? b : a), bos());
  const takimlar = adaylar.map((a) => a.takim);
  if (en === P) { if (takimBirlestir(...takimlar)) { sakla(); haber(); } iadeEt(); return eskiyiAt(); }
  // öbür cihazda bu sırada tutulmuş, defterde görünmeyen balık boşa gitmesin
  if (ayni && P.liste.length) { const var_ = new Set(en.liste.map((f) => f.no)); en.liste.push(...P.liste.filter((f) => f.yeni && !var_.has(f.no))); }
  P = en; takimBirlestir(...takimlar); iadeEt(); eskiyiAt(); haber();
}
// yeni başlangıçtan önce tutulup kasada kalanlar çıkar; para, livar, kutu ve buz kalır. Son yazılışı başlangıçtan önceyse hepsi eskidir.
function eskiyiAt() {
  if (!P.liste.length) return;
  const bayat = P.z < BASLANGIC_AN, av = kayit.hepsi(), eski = (f) => { if (bayat) return !f.yeni; const l = av.filter((b) => b[1] === f.t && Math.abs(b[2] - f.kg) < 0.0006); return l.length > 0 && l.every((b) => b[3] < BASLANGIC_AN); };
  const kalan = P.liste.filter((f) => !eski(f));
  if (kalan.length !== P.liste.length) { P.liste = kalan; sakla(true); }
}

export const para = {
  get tl() { return P.tl; }, get liste() { return P.liste; }, 
  // toplam para cepte ve bankada durur; harcama önce cepten, telefonla ödeme önce hesaptan
  get banka() { return Math.max(0, Math.min(banka.hesap, Math.floor(P.tl))); }, get nakit() { return Math.max(0, Math.floor(P.tl) - para.banka); },
  bankaya(n) { const h = para.banka, y = Math.max(-h, Math.min(para.nakit, Math.round(n))); if (y) { banka.yap(h + y); haber(); } return y; },
  bankadan(n) { const h = para.banka; if (h < n) return false; banka.yap(h - n); P.tl -= Math.round(n); sakla(true); return true; },
  oder(n) { const v = Math.min(Math.floor(P.tl), Math.round(n)); if (v <= 0) return 0; banka.yap(Math.max(0, para.banka - v)); P.tl -= v; sakla(true); return v; },
  cezaYeni: null, kesildi: null,
  get borc() { try { return Math.max(0, +localStorage.getItem('balik-borc-' + kayit.id) || 0); } catch { return 0; } }, borclan(n) { try { localStorage.setItem('balik-borc-' + kayit.id, Math.max(0, Math.round(para.borc + n))); } catch { /* gizli pencere */ } haber(); },
  get buz() { return P.buz; }, get su() { return P.buz > 0 ? 0 : P.su; }, get torba() { return P.bt; },
  // buzluğun başında: '' ya da neden olmadığı
  buzKoy() { if (!P.bt) return 'Torba buzun yok, balık halinde satılır'; if (P.buz > BUZ_SAAT - 0.5) return 'Buzluk zaten buz dolu'; P.bt--; P.buz = BUZ_SAAT; P.su = 0; sakla(true); return ''; },
  suKoy() { if (P.buz > 0) return 'İçinde buz var, suya gerek yok'; if (P.su > SU_SAAT - 0.2) return 'Suyu daha yeni koydun'; P.su = SU_SAAT; sakla(true); return ''; }, get satis() { return P.satis; }, get x() { return P.x; }, get seviye() { return seviye(P.x); },
  // eski dönemden gelen oyuncu ilk kez açınca bir kez haber verilir
  eskidenMi() { const a = 'balik-donem2-' + kayit.id; try { if (localStorage.getItem(a)) return false; localStorage.setItem(a, '1'); } catch { return false; } return kayit.hepsi().length > 0; },
  // ustalık: iri ve zor balık çok öğretir. Atlanan seviyeyi döndürür (yoksa 0), harçlığı kasaya ekler
  ogren(puan) { const o = seviye(P.x); P.x += Math.max(0, Math.round(puan)); const y = seviye(P.x); if (y > o) for (let s = o + 1; s <= y; s++) P.tl += odul(s); sakla(true); return y > o ? y : 0; },
  kayip: (y) => (y !== 'kova' ? YER[y].kayip : P.buz > 0 ? BUZLU : P.su > 0 ? SULU : YER.kova.kayip),
  get kova() { return P.kova; }, kovaDegis(k, n) { P.kova[k] = Math.max(0, P.kova[k] + n); sakla(); },
  // karın: tokluk yüzdesi ve buzdolabı
  get tok() { return Y().tok; }, yemekVar: (k) => Y().v[k] ?? 0, yemekSay: () => Object.values(Y().v).reduce((a, n) => a + n, 0),
  doy(n) { const y = Y(); y.tok = Math.max(0, Math.min(TOK.en, y.tok + n)); sakla(true); },
  yemekAl(k) { const u = YEMEK[k], y = Y(); if (!u) return 'Yok'; if (para.yemekSay() >= DOLAP_EN) return 'Buzdolabı dolu'; if (P.tl < u.tl) return `${tl(u.tl - P.tl)} daha gerek`; P.tl -= u.tl; y.v[k] = (y.v[k] ?? 0) + 1; sakla(true); return ''; },
  // '' ya da neden yenmediği
  // paylaşma: verilen adet döner, 0 yoksa; konan adet dolaba sığdığı kadardır
  yemekVer(k, n) { const y = Y(), m = Math.min(n, y.v[k] ?? 0); if (m > 0) { y.v[k] -= m; sakla(true); } return m; },
  yemekKoy(k, n) { if (!Object.hasOwn(YEMEK, k)) return; const y = Y(); y.v[k] = (y.v[k] ?? 0) + n; sakla(true); },
  yemekYe(k) {
    const u = YEMEK[k], y = Y(); if (!u || !(y.v[k] > 0)) return 'Kalmadı.';
    if (!u.rahat && u.tok > 2 && y.tok + u.tok > TOK.en) return 'Karnın almıyor. Soda iç, biraz bekle.';
    y.v[k]--; para.doy(u.rahat && y.tok > 100 ? -Math.min(u.rahat, y.tok - 90) : u.tok); return '';
  },
  // yem dolabı
  yem: (k) => P.yem[k] ?? 0,
  yemVar: () => Object.keys(P.yem).filter((k) => P.yem[k] > 0 && !kapali('yem', k)), get iadeNe() { return iadeNe; }, iadeAl() { const n = iadeTl; iadeTl = 0; return n; },
  yemBoy: (k) => P.tz[k] ?? [[0, 0], [0, 0], [0, 0]], // [[adet, tazelik], küçük orta iri]
  yemTaze(k) { const t = P.tz[k]; let n = 0, s = 0; for (const g of t ?? []) { n += g[0]; s += g[0] * g[1]; } return n ? s / n : 0; },
  // önce istenen boydan, yetmezse komşu boydan alır; alınanı döndürür
  // istenen boy kutuda yoksa verilecek en yakın boy
  yemBoyu: (k, boy) => (P.tz[k] ? [0, 1, 2].filter((i) => P.tz[k][i][0] > 0).sort((a, b) => Math.abs(a - boy) - Math.abs(b - boy))[0] : undefined) ?? boy,
  yemKullan(k, n = 1, boy = 1) {
    if (!(P.yem[k] > 0)) return false;
    n = Math.min(n, P.yem[k]); const al = { k, n, boy, s: 100 };
    if (P.tz[k]) {
      const sira = [0, 1, 2].filter((i) => P.tz[k][i][0] > 0).sort((a, b) => Math.abs(a - boy) - Math.abs(b - boy)); let kalan = n, t = 0; al.boy = sira[0] ?? boy;
      for (const i of sira) { const g = P.tz[k][i], x = Math.min(g[0], kalan); g[0] -= x; kalan -= x; t += x * g[1]; }
      al.s = t / n;
    }
    P.yem[k] -= n; esitle(P); sakla(true); return al;
  },
  yemEkle(k, n, boy = 1, s = 95) {
    if (!YEM_PAKET[k]) return; n = Math.min(n, YEM_EN_COK - (P.yem[k] ?? 0)); if (n <= 0) return;
    if (dogal(k)) kat((P.tz[k] ??= [[0, 0], [0, 0], [0, 0]])[boy], n, s);
    P.yem[k] = (P.yem[k] ?? 0) + n; esitle(P); sakla(true);
  },
  yemAl(k, boy = 1, taze = 0) { const f = YEM_PAKET[k] && yemFiyat(k, boy, taze), p = YEM_PAKET[k]; if (!p) return 'Yok'; if ((P.yem[k] ?? 0) + p.adet > YEM_EN_COK) return 'Yem kutun dolu'; if (P.tl < f) return `${tl(f - P.tl)} daha gerek`; P.tl -= f; para.yemEkle(k, p.adet, boy, YEM_TAZE[taze][1]); return ''; },
  // kaptandan çuval yem: '' ya da neden olmadığı
  cuval(k) {
    if ((P.yem[k] ?? 0) + CUVAL.adet > YEM_EN_COK) return 'Yem kutun dolu';
    if (P.tl < CUVAL.tl) return 'Paran yetmiyor. Menüde Paylaş ile arkadaşından yem ya da para iste';
    P.tl -= CUVAL.tl;
    para.yemEkle(k, CUVAL.adet, 1, CUVAL.taze); return '';
  },
  harca(n) { if (P.tl < n) return false; P.tl -= Math.round(n); sakla(true); return true; },
  kazan(n) { P.tl += Math.round(n); sakla(true); },
  dinle(f) { dinleyen.add(f); },
  baslat() { fiyatDinle(haber); setTimeout(fiyatGetir, 6000); setInterval(fiyatGetir, 1800e3); yukle(); kayit.dinle(yukle); addEventListener('pagehide', () => sakla()); addEventListener('storage', (e) => { if (e.key === ANAHTAR()) yukle(); }); },
  toplamKg: () => P.liste.reduce((t, f) => t + f.kg, 0),
  // güverteye taşmadan sığan toplam kilo
  sigar: () => YER.kova.kg,
  toplamTl: () => P.liste.reduce((t, f) => t + deger(f), 0),
  // balıklar sırayla en iyi yere konur; sığmayan bir sonrakine, en sonda güverteye
  yerler() {
    const sira = ['kova', 'sukova', 'guverte'], bos_ = sira.map((y) => YER[y].kg);
    const s = posetSet(); return P.liste.map((f) => { if (s.has(f.no)) return 'poset'; const i = bos_.findIndex((b) => b >= f.kg); const k = i < 0 ? sira.length - 1 : i; bos_[k] -= f.kg; return sira[k]; });
  },
  posette: (no) => posetSet().has(no), posetteki: () => { const s = posetSet(); return s.size ? P.liste.filter((f) => s.has(f.no)) : []; },
  // sığanı poşete koyar, kaçını koyduğunu söyler. Tek iri balık boş poşete her zaman girer
  poseteKoy(nolar) {
    const s = posetSet(); for (const n of [...s]) if (!P.liste.some((f) => f.no === n)) s.delete(n);
    let kg = para.posetteki().reduce((t, f) => t + f.kg, 0), k = 0;
    for (const f of P.liste) if (nolar.includes(f.no) && !s.has(f.no) && (kg + f.kg <= YER.poset.kg || !s.size)) { s.add(f.no); kg += f.kg; k++; }
    if (k) { posetYaz(); haber(); } return k;
  },
  posettenAl(nolar) { const s = posetSet(); for (const n of nolar) s.delete(n); posetYaz(); haber(); },
  yer() { const y = para.yerler(); return y.includes('guverte') ? 'guverte' : y.includes('sukova') ? 'sukova' : 'kova'; }, get kutular() { return kutularim(); },
  // saniye: gerçek süre; tekne yol alırken livar suya bırakılamaz
  // oynuyor: oyuncu gerçekten başında mı; değilse karnı acıkmaz
  guncelle(saniye, yuruyor, oynuyor = true) {
    yurur = yuruyor; const saat = saniye / SAAT_SN; if (oynuyor) { const y = Y(); y.tok = Math.max(0, y.tok - TOK.dk * (y.tok > 100 ? 2 : 1) * saniye / 60); }
    if (P.liste.length) { const y = para.yerler(); P.liste.forEach((f, i) => { f.s = Math.max(0, f.s - para.kayip(y[i]) * saat); }); }
    { const c = (P.buz > 0 ? 0.35 : 1) * (P.takim.includes('alet.poset') ? 0.75 : 1); for (const k in P.tz) for (const g of P.tz[k]) if (g[0]) g[1] = Math.max(0, g[1] - YEM_KAYIP[k] * saat * c); }
    if (P.buz > 0) { if (!(P.buz = Math.max(0, P.buz - saat))) P.su = 1; } else if (P.su > 0) P.su = Math.max(0, P.su - saat); // eriyen buzun suyu bir süre daha soğuk tutar
    if ((sayac += saniye) > 15) { sayac = 0; if (P.n > TABAN) sakla(); }
  },
  ekle(t, c, kg) { c = c ? 1 : 0;
    if (P.liste.length >= EN_COK) return null;
    const f = { t, c, kg: Math.round(kg * 1000) / 1000, s: 100, no: Math.random().toString(36).slice(2, 6), yeni: true };
    P.liste.push(f); sakla(true); return f;
  },
  // satılanların fişi: [{ ad, kg, s, tl }], toplam
  sat(nolar, ucret) { // ucret: mezatta anlaşılan para
    const fis = [], gun = oyunGunu(); // boyu küçüğü hal almaz, kasada kalır
    P.liste = P.liste.filter((f) => { if (!nolar.includes(f.no) || halAlmaz(f)) return true; fis.push({ ad: tamAd(f), kg: f.kg, s: f.s, tl: ucret ?? deger(f, gun) }); return false; });
    const toplam = fis.reduce((t, f) => t + f.tl, 0);
    const kes = Math.min(para.borc, Math.floor(toplam / 2)); // ceza borcu varken satışın yarısı ona gider
    if (fis.length) { P.tl += toplam - kes; P.satis += toplam; sakla(true); if (kes > 0) { para.borclan(-kes); para.kesildi?.(kes); } }
    return { fis, toplam, kes };
  },
  // yem olan, bırakılan, kediye verilen: tek numara ya da liste; çıkanları döndürür
  cikar(nolar) { const l = [].concat(nolar), c = P.liste.filter((x) => l.includes(x.no)); if (c.length) { P.liste = P.liste.filter((x) => !c.includes(x)); sakla(true); } return c; },
  // takım: tablo 'kamis' | 'makine' | 'misina' | 'kostek' | 'takim'
  sahip: (tablo, id) => !(MAGAZA[tablo]?.[id] > 0) || (P.takim.includes(tablo + '.' + id) && !kirik(tablo, id)),
  // yıpranma: { d: sağlamlık, b: bakım }
  parca: (tablo, id) => E()[tablo + '.' + id] ?? yeniParca(),
  yipran(tablo, id, d, b = 0) {
    const h = (E()[tablo + '.' + id] ??= yeniParca()), onceki = h.d; h.d = Math.max(0, h.d - d); h.b = Math.max(0, h.b - b);
    const bitti = h.d <= 0 && onceki > 0; if (bitti || performance.now() - ekipAn > 1e4) { ekipAn = performance.now(); sakla(bitti); }
    return bitti;
  },
  kirik,
  tamirTl: (tablo, id) => tamirTl(MAGAZA[tablo]?.[id], para.parca(tablo, id).d), bakimTl: (id) => bakimTl(MAGAZA.makine[id], para.parca('makine', id).b),
  tamir(tablo, id, ne) { const f = ne === 'bakim' ? para.bakimTl(id) : para.tamirTl(tablo, id); if (!f || P.tl < f) return false; P.tl -= f; const h = (E()[tablo + '.' + id] ??= yeniParca()); if (ne === 'bakim') h.b = 100; else h.d = 100; sakla(true); return true; },
  // çantadaki yedek iğne, köstek, kurşun
  stok: (t, id) => { const h = E()[t + '.' + id]; return h ? Math.round(h.d) : t === 'kursun' || para.sahip(t, id) ? STOK_BASLA[t] : 0; },
  stokYaz(t, id, n) { E()[t + '.' + id] = { d: Math.max(0, Math.min(STOK_EN, Math.round(n))), b: 100 }; sakla(true); },
  stokKullan(t, id, n = 1) { const v = Math.min(n, para.stok(t, id)); if (v > 0) para.stokYaz(t, id, para.stok(t, id) - v); return v; },
  stokFiyat: (t, id) => (t === 'kursun' ? Math.round((10 + id * 0.35) / 5) * 5 : MAGAZA[t]?.[id] ?? (t === 'igne' ? 35 : 40)),
  stokAl(t, id) {
    const f = para.stokFiyat(t, id), n = para.stok(t, id); if (n + STOK_PAKET[t] > STOK_EN) return 'Çantanda yeterince var';
    if (t !== 'kursun' && para.seviye < kilit(t, id)) return `Seviye ${kilit(t, id)} olunca açılır`;
    if (P.tl < f) return `${tl(f - P.tl)} daha gerek`;
    P.tl -= f; if (MAGAZA[t]?.[id]) takimBirlestir([t + '.' + id]); para.stokYaz(t, id, n + STOK_PAKET[t]); return '';
  },
  // takımda eksik pala sayısı (takım başına)
  eksik: (takim) => Math.round(E()['pala.' + takim]?.d ?? 0), eksikYaz(takim, n) { para.palaYaz(takim, n, para.sivri(takim)); },
  palaYaz(takim, n, b) { const k = 'pala.' + takim; if (n > 0 || b < 100) E()[k] = { d: n, b }; else delete E()[k]; sakla(true); },
  sivri: (takim) => E()['pala.' + takim]?.b ?? 100, // iğnelerin ucu: 100 yeni, 0 küt
  sivriDus(takim, n) { const v = Math.max(0, para.sivri(takim) - n); para.palaYaz(takim, para.eksik(takim), v); return v; },
  // makarada sarılı ip: kopunca kısalır, yeni bobin alınca tazelenir. Kayıtta onda biri durur (0-100)
  ipM: (id) => { const h = E()['misina.' + id]; return h ? Math.round(h.d * 10) : MISINALAR[id]?.boy ?? 150; },
  ipKes(id, m) { const y = Math.max(id === 'mono20' ? 50 : 5, Math.round(para.ipM(id) - m)); E()['misina.' + id] = { d: y / 10, b: Math.min(100, para.ipHal(id) + 12) }; /* yıpranan uç gitti */ sakla(true); return y; }, // dededen kalma misina 50 metrenin altına inmez: parasız kalan da avlanır
  ipHal: (id) => E()['misina.' + id]?.b ?? 100,
  ipYor(id, n) { const v = Math.max(id === 'mono20' ? 30 : 0, para.ipHal(id) - n); E()['misina.' + id] = { d: Math.min(100, para.ipM(id) / 10), b: v }; if (performance.now() - ekipAn > 1e4) { ekipAn = performance.now(); sakla(); } return v; },
  ipFiyat: (id, m) => Math.max(20, Math.round((MAGAZA.misina[id] ?? 70) * (m / MISINALAR[id].boy) ** 0.9 / 5) * 5),
  ipAl(id, m) {
    const f = para.ipFiyat(id, m); if (!MISINALAR[id]) return 'Yok';
    if (para.seviye < kilit('misina', id)) return `Seviye ${kilit('misina', id)} olunca açılır`;
    if (P.tl < f) return `${tl(f - P.tl)} daha gerek`;
    P.tl -= f; if (MAGAZA.misina[id]) takimBirlestir(['misina.' + id]); E()['misina.' + id] = { d: m / 10, b: 100 }; sakla(true); return '';
  },
  takimFiyat: (tablo, id) => MAGAZA[tablo]?.[id] ?? 0,
  // para istemeden eline geçenler: ['giysi.ust4', …]
  hediye(l) { if (takimBirlestir(l.filter(parcaVar))) { sakla(); haber(); } },
  takimAl(tablo, id) {
    const f = MAGAZA[tablo]?.[id]; if (!f || !PARCALAR[tablo][id]) return 'Yok';
    if (para.sahip(tablo, id)) return 'Sende var';
    if (para.seviye < kilit(tablo, id)) return `Seviye ${kilit(tablo, id)} olunca açılır`;
    if (P.tl < f) return `${tl(f - P.tl)} daha gerek`;
    P.tl -= f; takimBirlestir([tablo + '.' + id]); if (tablo === 'kamis' || tablo === 'makine') E()[tablo + '.' + id] = yeniParca(); sakla(true); return '';
  },
  al(urun) {
    const u = URUN[urun]; if (!u) return 'Yok';
    if (urun !== 'buz' && P[urun]) return 'Sende var';
    if (urun === 'buz' && P.bt >= TORBA_EN) return `Elinde ${TORBA_EN} torba buz var, yeter`;
    if (P.tl < u.tl) return 'Paran yetmiyor';
    P.tl -= u.tl; if (urun === 'buz') P.bt++; else P[urun] = 1; sakla(true); return '';
  },
  // yer başına yük: { kova: kg, guverte: kg }
  yuk() { const y = para.yerler(), o = {}; P.liste.forEach((f, i) => { o[y[i]] = (o[y[i]] ?? 0) + f.kg; }); return o; },
  _: { paket, ac, get P() { return P; }, set P(v) { P = v; } },
};
