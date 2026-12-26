// Kasa, balığın sağlığı, hal fiyatı ve kişinin defteri. Para, puandan ve av kaydından ayrıdır: satmak kaydı silmez.
import { TURLER, noktaBul } from './turler.js';
import { oyunGunu } from './saat.js';
import { kayit, BASLANGIC_AN } from './kayit.js';

export const BASLANGIC = 500;
// TL/kg, hal listesinden yuvarlanmış; kültür ayrımı yalnız çupra ve levrekte
const FIYAT = { sinarit: 2200, karagoz: 410, mirmir: 410, akya: 390, zargana: 380, melanur: 330, kefal: 200, kolyoz: 200, palamut: 170, kupes: 170, istavrit: 170, isparoz: 110, sargoz: 600, migri: 230 };
const temel = (f) => {
  if (f.t === 'cipura') return f.c ? 550 : 1000;
  if (f.t === 'levrek') return f.c ? 600 : 1050;
  if (f.t === 'mercan') return f.kg < 0.5 ? 150 : 1200;
  if (f.t === 'barbun') return f.kg < 0.12 ? 1000 : 2400; // tekir / kaya barbunu
  if (f.t === 'lufer') return f.kg < 0.15 ? 570 : f.kg < 0.6 ? 820 : 1900; // çinekop / sarıkanat / lüfer
  return FIYAT[f.t] ?? 150;
};
// En küçük alınır boy (cm). TAHMİN: resmî çizelge yalnız resim olarak yayımlanıyor, sayıları doğrulanamadı.
export const ENAZ_CM = { cipura: 20, levrek: 25, sargoz: 21, karagoz: 18, melanur: 18, isparoz: 12, mirmir: 20, mercan: 20, sinarit: 35, kefal: 30, kupes: 14, barbun: 13, istavrit: 13, kolyoz: 18, lufer: 18, palamut: 25, akya: 30, migri: 50, zargana: 20 };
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
  return 0.7 + 0.9 * Math.max(0, Math.min(1, (kg - a) / (b - a))) ** 0.6;
}
// sağlık (0-100) → fiyat payı; 30'un altını hal almaz
const EGRI = [[30, 0.3], [50, 0.55], [70, 0.85], [90, 1]];
export function saglikPayi(s) {
  if (s < 30) return 0; if (s >= 90) return 1;
  const i = EGRI.findIndex(([x]) => s < x), [x0, y0] = EGRI[i - 1], [x1, y1] = EGRI[i];
  return y0 + (y1 - y0) * (s - x0) / (x1 - x0);
}
export const kiloFiyati = (f, gun) => temel(f) * boyCarpani(f.t, f.kg) * gunlukOran(f.t, gun);
export const deger = (f, gun) => Math.round(kiloFiyati(f, gun) * f.kg * saglikPayi(f.s));
// halin aldığı balık: bayat ya da boyu küçük olmayan
export const satilir = (f) => f.s >= 30 && !kucukMu(f.t, boyCm(f.t, f.kg));
export const saglikDuzey = (s) => (s >= 90 ? 4 : s >= 70 ? 3 : s >= 50 ? 2 : s >= 30 ? 1 : 0);
export const SAGLIK_RENK = ['#7d8a92', '#e2574c', '#f0913a', '#f2cf4a', '#4cc777'];
export const tl = (n) => Math.round(n).toLocaleString('tr-TR') + ' TL';
export const tamAd = (f) => (f.t === 'cipura' || f.t === 'levrek' ? (f.c ? 'Çiftlik ' : 'Deniz ') + (f.t === 'cipura' ? 'çuprası' : 'levreği') : TURLER[f.t].ad.replace(/ \(.*/, ''));

// kafesten kaçmış mı: kafes dibinde çoğu, aynı koyda beşte biri, başka merada nadiren
export function ciftlikMi(t, mera, X, Z) {
  if (t !== 'cipura' && t !== 'levrek') return 0;
  const oran = noktaBul(mera, X, Z)?.ciftlik ? 0.75 : mera.noktalar.some((n) => n.ciftlik) ? 0.2 : 0.03;
  return Math.random() < oran ? 1 : 0;
}

// saklama: kayıp yüzde / oyun saati (10 gerçek dakika), sığa kg
export const YER = {
  livar: { ad: 'File livar', simge: 'livar', kayip: 1, kg: 25 },
  buz: { ad: 'Buzlu kutu', simge: 'buz', kayip: 1.5, kg: 20 },
  kova: { ad: 'Su kovası', simge: 'kova', kayip: 5, kg: 15 },
  guverte: { ad: 'Güverte', simge: 'gunes', kayip: 12, kg: Infinity },
};
export const URUN = {
  livar: { ad: 'File livar', tl: 400, simge: 'livar', not: 'Tekne dururken balık canlı kalır' },
  kutu: { ad: 'Strafor kutu', tl: 250, simge: 'kutu', not: 'İçine buz koy: yavaş bozulur' },
  buz: { ad: 'Torba buz', tl: 60, simge: 'buz', not: '8 oyun saati dayanır (80 dakika)' },
};
const BUZ_SAAT = 8, EN_COK = 250;

const bos = () => ({ n: 0, z: 0, tl: BASLANGIC, livar: 0, kutu: 0, buz: 0, satis: 0, liste: [] });
let P = bos(), kisi, yurur = false, sayac = 0;
const dinleyen = new Set(), haber = () => dinleyen.forEach((f) => f());
const ANAHTAR = () => 'balik-para-' + kayit.id;
const sayi = (v, a, b) => (Number.isFinite(+v) ? Math.min(b, Math.max(a, +v)) : a);

// bulutta kişi kaydı en çok 5000 harf: her balık kısa bir satır (tür.köken.gram.binde sağlık.no)
const paket = () => ({ n: P.n, z: P.z, tl: P.tl, l: P.livar, k: P.kutu, b: Math.round(P.buz * 100) / 100, s: P.satis, f: P.liste.map((f) => [TUR_AD.indexOf(f.t).toString(36) + f.c, Math.round(f.kg * 1000).toString(36), Math.round(f.s * 10).toString(36), f.no].join('.')).join(';') });
function ac(v) {
  if (!v || typeof v !== 'object') return null;
  const liste = String(v.f ?? '').split(';').filter(Boolean).slice(0, EN_COK).map((y) => {
    const [a, g, s, no] = y.split('.'), t = TUR_AD[parseInt(a?.[0], 36)], kg = parseInt(g, 36) / 1000;
    return t && kg > 0 ? { t, c: a[1] === '1' ? 1 : 0, kg: Math.min(kg, TURLER[t].kg[1] * 1.3), s: sayi(parseInt(s, 36) / 10, 0, 100), no: String(no) } : null;
  }).filter(Boolean);
  return { n: Math.round(sayi(v.n, 0, 1e9)), z: sayi(v.z, 0, 1e15), tl: Math.round(sayi(v.tl, 0, 1e9)), livar: v.l ? 1 : 0, kutu: v.k ? 1 : 0, buz: sayi(v.b, 0, BUZ_SAAT), satis: Math.round(sayi(v.s, 0, 1e9)), liste };
}
const yerel = () => { try { return ac(JSON.parse(localStorage.getItem(ANAHTAR()))); } catch { return null; } };
function sakla(olay) {
  if (olay) { P.n++; P.z = Math.max(Date.now(), BASLANGIC_AN); }
  const p = paket();
  try { localStorage.setItem(ANAHTAR(), JSON.stringify(p)); } catch { /* gizli pencere: açık kaldığı sürece sürer */ }
  if (olay) { kayit.paraYaz?.(p); haber(); }
}
// kişi değişince ya da başka cihazdan yenisi gelince: en çok işlem görmüş defter geçerlidir
function yukle() {
  const ayni = kisi === kayit.id, adaylar = [ayni ? P : null, yerel(), ac(kayit.eski?.para)].filter(Boolean);
  // hesapsız oynarken kazanılan, ilk girilen yeni hesaba geçer
  if (!ayni && kisi === null && kayit.id && P.n && !adaylar.some((a) => a.n)) { adaylar.push(P); try { localStorage.removeItem('balik-para-null'); } catch { /* önemli değil */ } }
  kisi = kayit.id;
  const en = adaylar.reduce((a, b) => (b.n > a.n || (b.n === a.n && b.z > a.z) ? b : a), bos());
  if (en === P) return eskiyiAt();
  // öbür cihazda bu sırada tutulmuş, defterde görünmeyen balık boşa gitmesin
  if (ayni && P.liste.length) { const var_ = new Set(en.liste.map((f) => f.no)); en.liste.push(...P.liste.filter((f) => f.yeni && !var_.has(f.no))); }
  P = en; eskiyiAt(); haber();
}
// yeni başlangıçtan önce tutulup kasada kalanlar çıkar; para, livar, kutu ve buz kalır. Son yazılışı başlangıçtan önceyse hepsi eskidir.
function eskiyiAt() {
  if (!P.liste.length) return;
  const bayat = P.z < BASLANGIC_AN, av = kayit.hepsi(), eski = (f) => { if (bayat) return !f.yeni; const l = av.filter((b) => b[1] === f.t && Math.abs(b[2] - f.kg) < 0.0006); return l.length > 0 && l.every((b) => b[3] < BASLANGIC_AN); };
  const kalan = P.liste.filter((f) => !eski(f));
  if (kalan.length !== P.liste.length) { P.liste = kalan; sakla(true); }
}

export const para = {
  get tl() { return P.tl; }, get liste() { return P.liste; }, get livar() { return P.livar; }, get kutu() { return P.kutu; },
  get buz() { return P.buz; }, get satis() { return P.satis; },
  dinle(f) { dinleyen.add(f); },
  baslat() { yukle(); kayit.dinle(yukle); addEventListener('pagehide', () => sakla()); addEventListener('storage', (e) => { if (e.key === ANAHTAR()) yukle(); }); },
  toplamKg: () => P.liste.reduce((t, f) => t + f.kg, 0),
  toplamTl: () => P.liste.reduce((t, f) => t + (satilir(f) ? deger(f) : 0), 0),
  // balıklar sırayla en iyi yere konur; sığmayan bir sonrakine, en sonda güverteye
  yerler() {
    const sira = [P.livar && !yurur && 'livar', P.kutu && P.buz > 0 && 'buz', 'kova', 'guverte'].filter(Boolean), bos_ = sira.map((y) => YER[y].kg);
    return P.liste.map((f) => { const i = bos_.findIndex((b) => b >= f.kg); const k = i < 0 ? sira.length - 1 : i; bos_[k] -= f.kg; return sira[k]; });
  },
  yer() { const y = para.yerler(); return ['guverte', 'kova', 'buz', 'livar'].find((k) => y.includes(k)) ?? (P.livar && !yurur ? 'livar' : P.kutu && P.buz > 0 ? 'buz' : 'kova'); },
  // saniye: gerçek süre; tekne yol alırken livar suya bırakılamaz
  guncelle(saniye, yuruyor) {
    yurur = yuruyor; const saat = saniye / 600;
    if (P.liste.length) { const y = para.yerler(); P.liste.forEach((f, i) => { f.s = Math.max(0, f.s - YER[y[i]].kayip * saat); }); }
    if (P.buz > 0 && P.kutu) P.buz = Math.max(0, P.buz - saat);
    if ((sayac += saniye) > 15) { sayac = 0; if (P.n) sakla(); }
  },
  ekle(t, c, kg) { c = c ? 1 : 0;
    if (P.liste.length >= EN_COK) return null;
    const f = { t, c, kg: Math.round(kg * 1000) / 1000, s: 100, no: Math.random().toString(36).slice(2, 6), yeni: true };
    P.liste.push(f); sakla(true); return f;
  },
  // satılanların fişi: [{ ad, kg, s, tl }], toplam
  sat(nolar) {
    const fis = [], gun = oyunGunu();
    P.liste = P.liste.filter((f) => { if (!nolar.includes(f.no) || !satilir(f)) return true; fis.push({ ad: tamAd(f), kg: f.kg, s: f.s, tl: deger(f, gun) }); return false; });
    const toplam = fis.reduce((t, f) => t + f.tl, 0);
    if (fis.length) { P.tl += toplam; P.satis += toplam; sakla(true); }
    return { fis, toplam };
  },
  cikar(no) { const f = P.liste.find((x) => x.no === no); if (f) { P.liste = P.liste.filter((x) => x !== f); sakla(true); } return f; },
  al(urun) {
    const u = URUN[urun]; if (!u) return 'Yok';
    if (urun !== 'buz' && P[urun]) return 'Sende var';
    if (urun === 'buz' && !P.kutu) return 'Önce strafor kutu';
    if (urun === 'buz' && P.buz > BUZ_SAAT - 0.5) return 'Kutu dolu';
    if (P.tl < u.tl) return 'Paran yetmiyor';
    P.tl -= u.tl; P[urun] = urun === 'buz' ? BUZ_SAAT : 1; sakla(true); return '';
  },
  // yer başına yük: { livar: kg, buz: kg, kova: kg, guverte: kg }
  yuk() { const y = para.yerler(), o = {}; P.liste.forEach((f, i) => { o[y[i]] = (o[y[i]] ?? 0) + f.kg; }); return o; },
  _: { paket, ac, get P() { return P; }, set P(v) { P = v; } },
};
