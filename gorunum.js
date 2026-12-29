// Oyuncunun görünüşü: beden, ten, saç, bıyık, sakal ve kıyafet. Kısa bir kod olarak saklanır ve odaya gönderilir.
// Kod: her alan için bir hane (36'lık). Yeni alan ve seçenek yalnız SONA eklenir; tanınmayan hane 0 sayılır, eski sürümler bozulmaz.
import { kayit } from './kayit.js';

const R = (ad, renk) => [ad, renk];
const KUMAS = [R('Lacivert', 0x1d2f4a), R('Beyaz', 0xe9e6dd), R('Gri', 0x6f777c), R('Siyah', 0x1d2023), R('Kırmızı', 0xa8352c), R('Yeşil', 0x3f6b46), R('Mavi', 0x2f73a8), R('Sarı', 0xd9a02e), R('Turuncu', 0xd96a24), R('Haki', 0x67663f), R('Bej', 0xb59b6a), R('Bordo', 0x5f1f28), R('Kot mavisi', 0x3c5878), R('Turkuaz', 0x2a9aa0), R('Pembe', 0xd58a9c), R('Mor', 0x5b4478), R('Kahve', 0x5a3d28), R('Zeytin', 0x4a5236), R('Açık mavi', 0x9cc3dc), R('Koyu gri', 0x3a4046), R('Neon sarı', 0xd2e23a), R('Mercan', 0xe0694f), R('Krem', 0xddd0b4), R('Petrol', 0x1c4b55), R('Lila', 0xa896c4), R('Nane', 0x9fcfb8), R('Hardal', 0xb8862b), R('Kiremit', 0xa4573a), R('Gül kurusu', 0xb17a7a), R('Buz mavisi', 0xb9d3e0), R('Adaçayı', 0x8a9a7c), R('Vişne', 0x7a1f3a), R('Krem', 0xe6d9c3), R('Vizon', 0x9a8475), R('Petrol', 0x1f4e5a), R('Somon', 0xdb957c)];
const sirali = (n, f) => ['', ...Array.from({ length: n }, (_, i) => f(i))]; // ilk hane boş: eski kayıtlarda yok demektir
export const ALANLAR = [
  { k: 'yapi', ad: 'Yapı', liste: ['İnce', 'Orta', 'Yapılı', 'İri'] },
  { k: 'boy', ad: 'Boy', liste: ['Kısa', 'Orta', 'Uzun'] },
  { k: 'ten', ad: 'Ten', renk: 1, liste: [R('Açık', 0xe0b293), R('Buğday', 0xcf9b77), R('Esmer', 0xb98262), R('Yanık', 0xa06a48), R('Koyu', 0x7d4f35), R('Çok koyu', 0x55331f), R('Porselen', 0xf0cdb4), R('Pembemsi', 0xe3a98f), R('Zeytin', 0xb8936a), R('Bronz', 0x8f5a36)] },
  { k: 'sac', ad: 'Saç', liste: ['Kısa', 'Sıfır', 'Kazınmış', 'Tepesi açık', 'Uzun', 'Atkuyruğu', 'Topuz', 'Kıvırcık', 'Dalgalı', 'Küt', 'Örgü', 'Yanlar kısa', 'Dağınık'] },
  { k: 'sacRenk', ad: 'Saç rengi', renk: 1, liste: [R('Siyah', 0x17120f), R('Koyu kahve', 0x2f1d12), R('Kahve', 0x54341f), R('Kumral', 0x8a6238), R('Sarı', 0xb88f4e), R('Kızıl', 0x7d3417), R('Kır', 0x77736d), R('Ak', 0xd8d5cd), R('Küllü', 0x9b8a72), R('Bakır', 0xa4522a), R('Platin', 0xe2d3ac), R('Mavi', 0x2b5f9e), R('Pembe', 0xc8608a)] },
  { k: 'biyik', ad: 'Bıyık', liste: ['Yok', 'İnce', 'Normal', 'Pala'], var_: (g) => !g.cins },
  { k: 'sakal', ad: 'Sakal', liste: ['Yok', 'Kirli', 'Keçi', 'Kısa', 'Gür'], var_: (g) => !g.cins },
  { k: 'bas', ad: 'Başlık', liste: ['Yok', 'Kep', 'Hasır', 'Bere', 'Kova', 'Bandana', 'Başörtüsü'] },
  { k: 'basRenk', ad: 'Başlık rengi', renk: 1, liste: KUMAS, var_: (g) => ![0, 2].includes(g.bas) },
  { k: 'gozluk', ad: 'Gözlük', liste: ['Yok', 'Güneş', 'Numaralı', 'Pilot', 'Spor'] },
  { k: 'ust', ad: 'Üst', liste: ['Tişört', 'Atlet', 'Uzun kol', 'Denizci', 'Kazak', 'Polo', 'Gömlek', 'Kapüşonlu', 'Tunik'] },
  { k: 'ustRenk', ad: 'Üst rengi', renk: 1, liste: KUMAS },
  { k: 'dis', ad: 'Üstüne', liste: ['Yok', 'Yelek', 'Tulum', 'Yağmurluk', 'Can yeleği', 'Mont', 'Pardösü'] },
  { k: 'disRenk', ad: 'Üstünün rengi', renk: 1, liste: KUMAS, var_: (g) => g.dis > 0 },
  { k: 'boyun', ad: 'Boyunluk', liste: ['Yok', 'Var'] },
  { k: 'alt', ad: 'Alt', liste: ['Diz altı şort', 'Pantolon', 'Kot', 'Eşofman', 'Kapri', 'Uzun etek'], var_: (g) => g.dis !== 2 },
  { k: 'altRenk', ad: 'Alt rengi', renk: 1, liste: KUMAS, var_: (g) => g.dis !== 2 },
  { k: 'ayak', ad: 'Ayak', liste: ['Spor', 'Çizme', 'Yalınayak', 'Sandalet', 'Terlik', 'Bot'] },
  { k: 'ayakRenk', ad: 'Ayakkabı rengi', renk: 1, liste: KUMAS, var_: (g) => g.ayak !== 2 },
  // 27 Ara: ayrıntılı beden, yüz ve aksesuar. 0 hep "eskisi gibi" demektir
  { k: 'cins', ad: 'Cinsiyet', liste: ['Erkek', 'Kadın'] },
  { k: 'kilo', ad: 'Kilo', kay: [45, 126, 3, 'kg'], liste: sirali(35, (i) => 45 + i * 3) },
  { k: 'cm', ad: 'Boy', kay: [152, 190, 2, 'cm'], liste: sirali(26, (i) => 150 + i * 2) },
  { k: 'kasli', ad: 'Kas', liste: ['Normal', 'Az', 'Sporcu', 'Çok kaslı'] },
  { k: 'yas', ad: 'Yaş', liste: ['Orta yaş', 'Genç', 'Yaşlı'] },
  { k: 'yuz', ad: 'Yüz', liste: ['1', '2', '3', '4', '5', '6'] },
  { k: 'goz', ad: 'Göz rengi', renk: 1, liste: [R('Kahve', 0x3a2113), R('Ela', 0x6e5a2c), R('Yeşil', 0x4c7048), R('Mavi', 0x4a7ba6), R('Gri', 0x7a878d), R('Siyah', 0x140d09)] },
  { k: 'kas', ad: 'Kaş', liste: ['Normal', 'İnce', 'Kalın'] },
  { k: 'desen', ad: 'Desen', liste: ['Düz', 'Çizgili', 'Kareli', 'Boydan çizgi', 'Puanlı', 'Kamuflaj', 'Kalın çizgi', 'Ekose', 'Dalga', 'Kilim', 'Çiçekli'], var_: (g) => ![3, 4].includes(g.ust) },
  { k: 'desenRenk', ad: 'Desen rengi', renk: 1, liste: KUMAS, var_: (g) => g.desen > 0 && ![3, 4].includes(g.ust) },
  { k: 'kupe', ad: 'Küpe', liste: ['Yok', 'Tek', 'Çift', 'Halka'] },
  { k: 'kolye', ad: 'Kolye', liste: ['Yok', 'Zincir', 'Deri ip', 'Boncuk'] },
  { k: 'saat', ad: 'Saat', liste: ['Yok', 'Metal', 'Dalgıç', 'Akıllı'] },
  { k: 'bilek', ad: 'Bileklik', liste: ['Yok', 'İp', 'Boncuk', 'Deri'] },
  { k: 'eldiven', ad: 'Eldiven', liste: ['Yok', 'Var'] },
  { k: 'eldivenRenk', ad: 'Eldiven rengi', renk: 1, liste: KUMAS, var_: (g) => g.eldiven > 0 },
  { k: 'camRenk', ad: 'Cam rengi', renk: 1, liste: [R('Siyah', 0x101820), R('Kahve', 0x4a2c16), R('Mavi ayna', 0x2f7fc0), R('Kızıl ayna', 0xc0502a), R('Yeşil', 0x2c5a3c)], var_: (g) => g.gozluk > 0 && g.gozluk !== 2 },
  // hazır sözleri söyleyen ses: sozler.js
  { k: 'ses', ad: 'Ses', liste: ['Bana uygun', 'Emre · genç', 'Cemal · tok', 'Hasan · yaşlı', 'Defne · genç', 'Elif · sıcak', 'Nermin · yaşlı'] },
  { k: 'sesTon', ad: 'Kalınlık, incelik', kay: [-6, 6, 1, ''], liste: sirali(13, (i) => i - 6) },
  { k: 'sesHiz', ad: 'Konuşma hızı', kay: [-6, 6, 1, ''], liste: sirali(13, (i) => i - 6) },
];
// ekrandaki bölümler: her birinde birkaç satır görünür
export const BOLUMLER = [
  ['Vücut', ['cins', 'kilo', 'cm', 'kasli', 'yas', 'ten']],
  ['Yüz', ['yuz', 'goz', 'kas', 'sac', 'sacRenk', 'biyik', 'sakal']],
  ['Kıyafet', ['ust', 'ustRenk', 'desen', 'desenRenk', 'dis', 'disRenk', 'alt', 'altRenk', 'ayak', 'ayakRenk']],
  ['Aksesuar', ['bas', 'basRenk', 'gozluk', 'camRenk', 'boyun', 'kupe', 'kolye', 'saat', 'bilek', 'eldiven', 'eldivenRenk']],
  ['Ses', ['ses', 'sesTon', 'sesHiz']],
];
// giyim tezgâhında satılanlar (TL); burada olmayan seçenek herkeste vardır. alan: { değer: fiyat }
export const GIYIM = {
  ust: { 4: 420, 5: 260, 6: 380, 7: 560, 8: 340 }, dis: { 1: 480, 2: 1400, 3: 850, 5: 980, 6: 1250 }, alt: { 2: 450, 3: 290, 4: 240 }, ayak: { 1: 520, 3: 180, 5: 1100 },
  bas: { 2: 160, 3: 120, 4: 190, 5: 70 }, gozluk: { 1: 240, 3: 680, 4: 950 },
  saat: { 1: 1600, 2: 3200, 3: 5800 }, kolye: { 1: 900, 2: 110, 3: 90 }, kupe: { 1: 250, 2: 420, 3: 520 }, bilek: { 1: 40, 2: 80, 3: 210 }, eldiven: { 1: 220 },
};
export const KISISEL = [...BOLUMLER[0][1], ...BOLUMLER[1][1], ...BOLUMLER[4][1], 'yapi', 'boy']; // kombin değişince aynı kalanlar
const BOYLAR = { 0: [168, 176, 184], 1: [158, 165, 172] }, YAPI_VKE = [19.5, 23.5, 26.5, 31];
// Sınırlar: boy 152-190 cm, kilo boya göre (beden ölçüsü 17-35). Eski kayıttaki aşırı değer çizerken sınıra çekilir, kod değişmez.
export const boyu = (g) => { const v = ALANLAR.find((a) => a.k === 'cm').liste[g.cm]; return v ? Math.max(152, Math.min(190, v)) : BOYLAR[g.cins][g.boy]; };
export const kilosu = (g) => { const v = ALANLAR.find((a) => a.k === 'kilo').liste[g.kilo], m2 = (boyu(g) / 100) ** 2; return v ? Math.round(Math.max(17 * m2, Math.min(35 * m2, v))) : Math.round(YAPI_VKE[g.yapi] * m2); };
export const vke = (g) => kilosu(g) / (boyu(g) / 100) ** 2;
// eski sürümdeki arkadaş yeni haneleri okuyamaz: ona en yakın yapı ve boy da yazılır
export function eskiyeUydur(g) {
  const v = vke(g), cm = boyu(g);
  return { ...g, yapi: v < 21.5 ? 0 : v < 25 ? 1 : v < 28.5 ? 2 : 3, boy: cm < 172 ? 0 : cm < 181 ? 1 : 2 };
}
export const gecerliKod = (s) => (typeof s === 'string' && /^[0-9a-z]{1,40}$/.test(s) ? s : '');
// herkese açık yerde giyilecek kılık: kadın kıyafeti kapalıdır, etek ve örtü yalnız kadına
export const uygun = (k, v, cins) => (cins ? !((k === 'ust' && v === 1) || (k === 'alt' && v === 0)) : !((k === 'ust' && v === 8) || (k === 'alt' && v === 5) || (k === 'dis' && v === 6) || (k === 'bas' && v === 6)));
const YERINE = { ust: 2, alt: 1, dis: 0, bas: 0 };
const uydur = (g) => { for (const k in YERINE) if (!uygun(k, g[k], g.cins)) g[k] = YERINE[k]; return g; };
export const coz = (kod) => uydur(Object.fromEntries(ALANLAR.map((a, i) => { const n = parseInt(kod[i] ?? '0', 36); return [a.k, n < a.liste.length ? n : 0]; })));
export const kodla = (g) => ALANLAR.map((a) => (g[a.k] ?? 0).toString(36)).join('');
const T = (g) => kodla({ yapi: 1, boy: 1, ten: 2, ...g }), K = (g) => T({ cins: 1, ten: 1, yapi: 0, boy: 0, ...g });

// hazır takımlar: teknede en çok görülen kılıklar
export const TAKIMLAR = [
  ['Tayfa', T({ sakal: 3, ust: 1, ustRenk: 1, altRenk: 0, ayak: 2 })],
  ['Kaptan', T({ yapi: 3, sacRenk: 7, biyik: 3, bas: 1, basRenk: 1, ust: 2, ustRenk: 0, alt: 1, altRenk: 2, ayakRenk: 3 })],
  ['Amatör', T({ sacRenk: 2, sakal: 1, bas: 1, basRenk: 9, gozluk: 1, ust: 0, ustRenk: 6, dis: 1, disRenk: 9, altRenk: 10, ayakRenk: 1 })],
  ['Fırtına', T({ yapi: 2, sacRenk: 1, sakal: 4, biyik: 2, bas: 3, basRenk: 0, ust: 4, ustRenk: 2, dis: 2, disRenk: 8, ayak: 1, ayakRenk: 3 })],
  ['Yağmur', T({ sacRenk: 2, sakal: 3, ust: 2, ustRenk: 3, dis: 3, disRenk: 7, alt: 1, altRenk: 3, ayak: 1, ayakRenk: 5 })],
  ['Denizci', T({ yapi: 0, ten: 1, sac: 5, sacRenk: 2, ust: 3, ustRenk: 0, alt: 1, altRenk: 0, ayakRenk: 1 })],
  ['Emekli', T({ ten: 1, sac: 3, sacRenk: 6, biyik: 2, bas: 2, ust: 0, ustRenk: 10, dis: 1, disRenk: 10, altRenk: 9, ayakRenk: 11 })],
  ['Reis', T({ sakal: 3, ust: 6, desen: 2, ustRenk: 4, desenRenk: 0, alt: 2, altRenk: 12, ayak: 5, ayakRenk: 16, bas: 3, basRenk: 3, saat: 2 })],
  ['Sahil', T({ sac: 12, sacRenk: 3, ust: 5, ustRenk: 18, altRenk: 22, ayak: 4, ayakRenk: 16, gozluk: 3, camRenk: 1, kolye: 2, bilek: 1 })],
  ['Sporcu', T({ sac: 11, ust: 0, ustRenk: 3, alt: 3, altRenk: 19, ayakRenk: 20, gozluk: 4, camRenk: 2, saat: 3, eldiven: 1, eldivenRenk: 3 })],
  ['Kampçı', T({ sac: 7, sakal: 2, ust: 7, ustRenk: 17, alt: 2, altRenk: 12, ayak: 5, ayakRenk: 16, bas: 4, basRenk: 9 })],
  ['Deniz', K({ sac: 8, sacRenk: 2, ust: 8, ustRenk: 29, desen: 8, desenRenk: 1, alt: 1, altRenk: 0, ayakRenk: 1, bas: 2, gozluk: 1, kupe: 2 })],
  ['Elif', K({ ust: 8, ustRenk: 25, alt: 5, altRenk: 34, ayakRenk: 1, bas: 6, basRenk: 32 })],
  ['Zeynep', K({ ust: 2, ustRenk: 32, dis: 6, disRenk: 33, alt: 1, altRenk: 0, ayakRenk: 16, bas: 6, basRenk: 28 })],
  ['Ayşe teyze', K({ yas: 2, ust: 8, ustRenk: 11, desen: 10, desenRenk: 28, alt: 5, altRenk: 3, ayakRenk: 3, bas: 6, basRenk: 1 })],
  ['Poyraz', T({ sac: 0, sakal: 3, ust: 4, ustRenk: 32, dis: 5, disRenk: 34, alt: 2, altRenk: 12, ayak: 5, ayakRenk: 16, bas: 3, basRenk: 27 })],
  ['Oduncu', T({ sac: 12, sakal: 4, ust: 6, ustRenk: 11, desen: 7, desenRenk: 3, alt: 2, altRenk: 12, ayak: 5, ayakRenk: 16 })],
  ['Ada', T({ sac: 8, sacRenk: 3, ust: 5, ustRenk: 29, desen: 6, desenRenk: 1, altRenk: 10, ayak: 3, ayakRenk: 16, gozluk: 3 })],
  ['Rüzgâr', K({ sac: 5, sacRenk: 1, ust: 7, ustRenk: 23, alt: 4, altRenk: 10, ayakRenk: 1, bas: 1, basRenk: 1, saat: 3 })],
  ['Kaptan hanım', K({ sac: 9, ust: 6, ustRenk: 1, alt: 1, altRenk: 0, ayakRenk: 16, dis: 1, disRenk: 0, kupe: 2, gozluk: 3, saat: 1 })],
];

// İlk giren: erkek, tıraşlı, düz tişört, pantolon, spor ayakkabı. Kılığını kendi seçince (kod dolunca) bu hiç kullanılmaz.
// Aynı odadaki yeniler karışmasın diye tişört rengi oturduğu yere göre değişir.
const ILK_RENK = [2, 6, 5, 0, 1, 12, 9, 3, 4, 7];
export const ilkKod = (yer = 0) => T({ ten: 1, sacRenk: 1, ust: 0, ustRenk: ILK_RENK[yer % ILK_RENK.length], alt: 1, altRenk: 3, ayak: 0, ayakRenk: 1 });
// insan.js'in anladığı kılık
export function gorunumTipi(kod) {
  const g = coz(kod), kisit = (x) => Math.max(0, Math.min(1, x)), v = vke(g), renk = (k) => { const a = ALANLAR.find((x) => x.k === k); return a.liste[g[k]][1]; };
  const kapali = g.bas > 0, giyim = [];
  if (g.ust === 8) giyim.push('tunik');
  if (g.ust >= 2 && g.ust !== 5) giyim.push('uzunkol'); if (g.ust === 5) giyim.push('polo'); if (g.ust === 6) giyim.push('gomlek'); if (g.ust === 7) giyim.push('kapusonlu'); if (g.ust === 1) giyim.push('atlet'); if (g.ust === 3) giyim.push('cizgili'); if (g.ust === 4) giyim.push('kazak');
  if (g.dis) giyim.push(['', 'yelek', 'tulum', 'yagmurluk', 'canyelegi', 'mont', 'pardosu'][g.dis]);
  if (g.alt && g.dis !== 2) giyim.push('pantolon'); if (g.ayak === 1) giyim.push('cizme'); if (g.ayak > 2) giyim.push(['sandalet', 'terlik', 'bot'][g.ayak - 3]); if (g.alt > 1 && g.dis !== 2) giyim.push(['kot', 'esofman', 'kapri', 'etek'][g.alt - 2]); if (g.eldiven) giyim.push('eldiven'); if (g.gozluk) giyim.push('gozluk'); if (g.boyun) giyim.push('boyunluk');
  if (g.bas === 3) giyim.push('bere'); if (g.bas === 4) giyim.push('kova'); if (g.bas === 5) giyim.push('bandana'); if (g.bas === 6) giyim.push('basortu');
  const bas = [g.bas === 1 && 'sapka', g.bas === 2 && 'hasir', [4, 8, 9, 10].includes(g.sac) ? 'uzunsac' : g.sac === 1 || g.sac === 2 ? null : 'sac'].filter(Boolean), dis = renk('disRenk');
  return {
    ten: renk('ten'), sac: renk('sacRenk'), tisort: renk('ustRenk'), sort: renk('altRenk'), ayakkabi: g.ayak === 2 ? renk('ten') : renk('ayakRenk'), cizmeRenk: renk('ayakRenk'),
    sapka: renk('basRenk'), bereRenk: renk('basRenk'), basortuRenk: renk('basRenk'), mont: dis, pardosu: dis, kovaRenk: renk('basRenk'), yelek: dis, tulum: dis, yagmurluk: dis, canyelegi: dis,
    bas, basKapali: kapali, sacTur: ['kisa', 'sifir', 'kazinmis', 'tepe', 'uzun', 'kuyruk', 'topuz', 'kivircik', 'dalgali', 'kut', 'orgu', 'yanlar', 'daginik'][g.sac],
    biyik: !g.cins && g.biyik > 0, biyikTur: g.cins ? 0 : g.biyik, sakal: !g.cins && g.sakal > 1, sakalTur: g.cins ? 0 : g.sakal, giyim,
    kadin: g.cins, sisman: kisit((v - 23) / 17), zayif: kisit((22 - v) / 5.5), kasli: [0.35, 0, 0.7, 1][g.kasli], genc: g.yas === 1 ? 1 : 0, yasli: g.yas === 2 ? 1 : 0, yuz: g.yuz, goz: renk('goz'), kasTur: g.kas,
    desen: [3, 4].includes(g.ust) ? 0 : g.desen, desenRenk: renk('desenRenk'), kupe: g.bas === 6 ? 0 : g.kupe, kolye: g.kolye, saat: g.saat, bilek: g.bilek, eldivenRenk: renk('eldivenRenk'), gozluk: g.gozluk, camRenk: renk('camRenk'),
    en: Math.max(0.84, Math.min(1.42, 1 + (v - 23.5) * 0.028)), boy: boyu(g) / 176,
  };
}

// saklama: hesabı olanın görünüşü eski kayıtla birlikte buluta gider; misafirinki cihazda kalır
const YEREL = 'balik-gorunum' + (location.port === '8084' ? '-' + (new URLSearchParams(location.search).get('kim') ?? '') : '');
const dinleyen = new Set(); let kodT = 0, kodV = ''; kayit.dinle(() => { kodT = 0; });
export const gorunum = {
  yer: 0, // odada oturduğun yer: ilk kılığın rengi (oda.js yazar)
  get simdi() { return gorunum.kod || ilkKod(gorunum.yer); },
  get kod() { const t = performance.now(); if (t < kodT) return kodV; kodT = t + 400; return (kodV = gecerliKod(kayit.eski.gor?.k) || (kayit.var ? '' : gecerliKod(localStorage.getItem(YEREL)))); }, // her karede birkaç kez sorulur: depo saniyede iki üç kez okunur
  yaz(kod) {
    kodT = 0;
    if (kayit.var) kayit.gorunumYaz(kod); else try { localStorage.setItem(YEREL, kod); } catch { /* yer yok */ }
    kodT = 0; dinleyen.forEach((f) => f());
  },
  dinle: (f) => { dinleyen.add(f); kayit.dinle(f); },
};
