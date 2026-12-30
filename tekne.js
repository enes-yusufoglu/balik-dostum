// Tur teknesinin ortak ölçüleri (dunya.js, oyun.js, oda.js): baş -z, kıç +z.
export const BAS = -9, KIC = 9, EN = 3.2; // 18 × 6,4 m (204'e kadar 16 × 5,2)
export const YAN = 2.9, KAPI = 2.3; // YAN: bundan ötesi iskele; KAPI: geçit basamağının başladığı yer

const kicYuv = (s) => { const r = Math.min(1, Math.max(0, (s - 0.93) / 0.07)); return 0.38 * (1 - Math.sqrt(1 - r * r)); }; // kıç köşeleri yuvarlak
export const genislikS = (s) => (s < 0.35 ? EN * Math.sin((s / 0.35) * Math.PI / 2) ** 0.8 + 0.02 : EN + 0.02 - (s - 0.35) * 0.35 - kicYuv(s));
export const KIC_BOMBE = 0.16; // ayna ortada bu kadar dışa taşar
// su altındaki derinlik (artı sayı) ve y kotundaki dış yarı genişlik: blender/tekne.py dip() ve kesit() ile aynı
export const dipS = (s) => { const t = Math.min(1, s / 0.4), k = Math.max(0, (s - 0.6) / 0.4); return 0.68 + 1.25 * t * t * (3 - 2 * t) - 0.35 * k * k; };
export const kupesteS = (s) => 0.8 + Math.max(0, 0.3 - s) ** 2 * 8 + Math.max(0, s - 0.8) ** 2 * 4;
export const kesitS = (s, y) => { const t = kupesteS(s), dolu = Math.min(1, s / 0.1), u = t * (1 - dolu) + 0.14 * dolu, d = dipS(s), k = Math.max(0, Math.min(1, (y + d) / (u + d))); return genislikS(s) * k ** (1 / (1.7 + Math.min(1, s / 0.4) * 2.3)); };
export const kesitZ = (s, y) => BAS + s * (KIC - BAS) + Math.max(0, 0.1 - s) / 0.1 * (kupesteS(s) - y) * 0.45;
export const genislik = (z) => genislikS((z - BAS) / (KIC - BAS));
export const tekneIci = (x, z) => z >= BAS && z <= KIC && Math.abs(x) < genislik(z);

// yem masası: güvertenin ortasında, herkes buradan yem alır
// küpeşte üst kotu: burna doğru yükselir (blender/tekne.py ust() ile aynı)
export const kupeste = (z) => kupesteS((z - BAS) / (KIC - BAS));
export const MASA = { z: 2.75, en: 0.58, boy: 2, dar: 0.58, acik: 1, sira: 0 }; // avda kanatları inik av tezgâhı, sofrada açık masa (tezgah.js)
export const MASA_AC = (v) => { MASA.en = v ? MASA.acik : MASA.dar; };
export const HAMUR_KOVASI = [1.45, -2.86]; // yem dolabının yanında, sehpa üstünde
export const YEM_DOLABI = [0.95, -2.95]; // ortak strafor yem kutusu: kamara duvarının gölgesinde
// kişinin yem kutusu: kendi olta yerinin yanında, küpeşteye bağlı küçük rafta. yon: kutunun önü hangi yana bakar (içeri)
export const KUTU_YERI = (no) => { const sol = no % 10 > 4; return { x: sol ? -0.29 : 0.095, z: MASA.z + 0.72 - (no % 5) * 0.34, y: 0.852, yon: sol ? -1 : 1 }; }; // orta masa: ilk beş kutu sancak yarısında, altıncıdan sonrası açılan kanatta
// malzeme çantası ve kova: küpeşte dibinde, durulan yerlerin arasında (iskele kapısı z 2,1-2,9 boş kalır)
const DIP = (z, no, pay) => (no % 2 ? 1 : -1) * (genislik(z) - pay);
export const CANTA_YERI = (no) => { const z = [-0.6, 1.35, 3.7, 4.7, 6.8][Math.floor(no / 2) % 5]; return { x: DIP(z, no, 0.235), z }; };
export const KOVA_YERI = (no) => { const z = [-0.1, 1.84, 4.2, 5.75, 7.95][Math.floor(no / 2) % 5]; return { x: DIP(z, no, 0.285), z }; };
export const BALIK_MASASI = [1.93, KIC - 0.55, 0.25, 0.21]; // x, z, yarı en, yarı boy
// kıçta aynanın ortası açık (kapi: yarı en); geçitten güverteyle aynı kottaki platforma çıkılır (model: blender/tekne.py)
export const PLAT = { kapi: 0.62, en: 2.3, bas: KIC + 0.2, son: KIC + 1.1 };
export const platformda = (x, z, r = 0.2) => z >= KIC - 0.31 && ((Math.abs(x) < PLAT.kapi - r && z < PLAT.son - r) || (z > PLAT.bas + r - 0.04 && z < PLAT.son - r + 0.06 && Math.abs(x) < PLAT.en - r));
export const DUMEN = { z: -5.75, goz: -5.05 };
// kapalı kamara: önde dümen, iskelede mutfak, sancakta oturma; kapısı kıça bakar
export const GOZ = 1.88; // güverte 0,22 + göz 1,66 m
// dar ve önü kavisli: iki yanında 0,75-1 m yürüyüş yolu kalır (model: blender/tekne.py)
// kamara tavanı 14 cm yukarı alındı: cam hizasından başlayarak esner, gövde ve yürünen yer aynı kalır (eski sürümle ortak)
export const YUKSEK = 0.14;
export const yukari = (y) => YUKSEK * Math.max(0, Math.min(1, (y - 1.42) / 0.72));
export function kamaraKaldir(p, atla) { for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y > 1.42 && z > -6.96 && z < -2.4 && Math.abs(x) < 1.6 && !atla?.(x, y, z)) p.setY(i, y + yukari(y)); } p.needsUpdate = true; }
export const KAMARA = { on: -6.5, arka: -3.2, en: 1.25, burun: 1, kapi: 0.5 };
export const kamaraYari = (z) => KAMARA.en * Math.max(0, 1 - (1 - Math.max(0, Math.min(1, (z - KAMARA.on) / KAMARA.burun))) ** 2.4) ** (1 / 2.4);
export const kamarada = (x, z) => z > KAMARA.on && z < KAMARA.arka && Math.abs(x) < kamaraYari(z);
// 4 plastik sandalye (Enes, 27 Ara: 10'u yolu kapatıyordu): oturulur, sürüklenir; yerleri odada ortaktır. y: yüzünün döndüğü yön (0 = baş, -π/2 = sancak)
// ikisi masanın iki yanında, ikisi kıçta: orta güverte ve küpeşteler boş. Kıçtakiler (2 ve 3) içeri bakar: yalnızken misafirler oturur
// son ikisi (4, 5) kıç platformuna sabit av oturağıdır: çekilmez, denize bakar. Eski sürüm bunları bilmez, numaraları en sonda kalsın
export const TASINAN = 4;
export const SANDALYE_YER = [...[0.75, 6.3].flatMap((z, i) => [-1, 1].map((yon) => {
  const ic = i === 1;
  return { x: yon * (genislik(z) - (ic ? 0.45 : 0.95)), z, y: ic ? yon * Math.PI / 2 : -yon * Math.PI / 2 };
})), ...[-1.12, 1.12].map((x) => ({ x, z: KIC + 0.5, y: Math.PI, sabit: true }))];
export const sandalyeler = SANDALYE_YER.map((s) => ({ ...s }));
// tekneye binenlerin durduğu yerler: sandalyelerin arasında, küpeşte dibi
export const YERLER = [-1.2, 0.95, 3.1, 5.25, 7.4].flatMap((z) => [-1, 1].map((yon) => [yon * (genislik(z) - 0.45), z]));

// ---- üst kat: kamaranın üstünde güverte, iskele yanından merdivenle çıkılır (model: blender/tekne.py, eşya: ustkat.js)
export const UST = { y: 2.76, ek: 2.56, en: 2.6, on: -6.3, arka: -1.7, burun: 1.4, dar: 1.75, son: 4.7, cati: 4.97 }; // arka: geniş bölümün sonu; oradan son'a kadar yarı eni dar olan üstü yarı kapalı sofa; cati: sofanın tavanı
export const MERDIVEN = { x0: -2.3, x1: -1.75, alt: -1, ust: -3.1, sahan: -3.7, orta: -2.025 };
export const merdiven = { acik: true, istek: false, egik: false, alcak: false }; // acik: elde kova ya da sandalye yokken çıkılır (oyun.js); istek: kapalıyken çıkmaya kalkıldı
const cik = (z) => Math.max(0, Math.min(1, (MERDIVEN.alt - z) / (MERDIVEN.alt - MERDIVEN.ust)));
// merdivenin üst yarısının altı boştur: güvertedeki (kat 0) kişi oradan geçer, basamakta sayılmaz. alcak: başın değdiği aralık, eğilerek geçilir
const ALTI = -2.2, ALCAK = -2.55;
export const merdivende = (x, z, kat) => x > MERDIVEN.x0 - 0.1 && x < MERDIVEN.x1 && z > (kat === 1 ? MERDIVEN.sahan : ALTI) && z < MERDIVEN.alt;
export const alcak = (x, z, kat) => !kat && x > -2.5 && x < -1.55 && z > ALCAK && z < ALTI;
export const ustYari = (z) => z > UST.arka ? UST.dar : UST.en * Math.max(0, 1 - (1 - Math.max(0, Math.min(1, (z - UST.on) / UST.burun))) ** 2.4) ** (1 / 2.4);
const merdivenYolu = (x, z) => x > -2.13 && x < -1.9 && z > MERDIVEN.sahan + 0.1 && z < -0.75;
const ustAlan = (x, z) => z > UST.on + 0.25 && z < UST.son - 0.25 && x < (z > UST.arka - 0.25 ? UST.dar : ustYari(z)) - 0.25 && x > (z < MERDIVEN.ust - 0.28 ? 0.25 - ustYari(z) : -1.5); // iskelede merdiven ağzı oyuktur
// üst katta olta atılan yer: yan korkulukların önü; arkası ve ortası alttaki güverteye bakar
export const ustKenar = (x, z) => z > UST.on + 0.3 && z < UST.arka - 0.2 && Math.abs(x) > ustYari(z) - 0.8 && (x > 0 || z < MERDIVEN.ust - 0.28);
// merdivenin güvertede kapladığı yer: kimse altına girmez, eşya konmaz
export const merdivenAlti = (x, z, r = 0) => x > -2.5 - r && x < -1.4 + r && z > MERDIVEN.sahan - 0.2 - r && z < -0.8 + r;
// merdivendeyken ayağın bastığı basamak: kişinin yerine göre bir işlev döner -> [güverteden yükseklik, basamağın ortasına kayma]; model: blender/tekne.py ve altkat.js
const UST_BAS = (z) => { const i = Math.max(0, Math.min(10, Math.round((MERDIVEN.alt - 0.02 - z) / 0.21))); return [UST.ek * i / 10, i > 0 && i < 10 ? MERDIVEN.alt - 0.02 - i * 0.21 - z : 0]; };
const ALT_BAS = (z) => { const i = Math.max(0, Math.min(9, Math.round((z - INIS.ust + 0.02) / 0.2))); return [ALT.ek * i / 9, i > 0 && i < 9 ? INIS.ust - 0.02 + i * 0.2 - z : 0]; };
export const basamaklar = (x, z, kat = 0) => (kat !== -1 && x > MERDIVEN.x0 && x < MERDIVEN.x1 && z > (kat === 1 ? MERDIVEN.sahan : ALTI) && z < MERDIVEN.alt + 0.35 ? UST_BAS : kat !== 1 && x > INIS.x0 && x < INIS.x1 && z > INIS.ust - 0.35 && z < INIS.son + 0.3 ? ALT_BAS : null);
// merdivenin ağzı da açık kalır: sandalye ve kova buraya konmaz
export const merdivenOnu = (x, z, r = 0) => merdivenAlti(x, z, r) || inisAgzi(x, z, r) || (x > INIS.x0 - r && x < INIS.x1 + r && z > -3.1 && z < INIS.ust) || (x > -2.65 - r && x < -1.35 + r && z < 0.1 + r && z > -1);
export const katta = (x, z, kat = 1) => (kat === -1 ? altAlan(x, z) || inisYolu(x, z) : ustAlan(x, z) || merdivenYolu(x, z));
// üst kattaki eşya, ESYA ile aynı biçimde
export const UST_ESYA = [[1.38, 0.1, 0.24, 1.35], [0.59, 0.1, 0.31], [-0.01, 0.65, 0.17], [-0.05, -0.45, 0.17], [0, -5.5, 0.56, 0.3], [-0.95, -5.3, 0.17], [-1.4, 4.42, 0.12], [1.4, 4.42, 0.12], [1.38, 3.3, 0.24, 0.95], [-1.38, 3.3, 0.24, 0.95], [0, 3.3, 0.3]];

// ---- alt kat: iskelede, çıkış merdiveninin yanındaki ambar ağzından inilir; başta ranza kamarası, ortada tuvalet ve oyun salonu, kıçta mescit (model: altkat.js, delik: blender/tekne.py)
export const ALT = { y: -1.73, ek: -1.95, tavan: 0.12 };
export const MESCIT_EK = 0.08; // mescit eşikten sonra bir parmak yüksektir: gövdenin kıçta yükselen dibi altında kalır
export const INIS = { x0: -1.4, x1: -0.5, ust: -2.1, alt: -0.3, son: -0.15, orta: -0.95 };
const in_ = (z) => Math.max(0, Math.min(1, (z - INIS.ust) / (INIS.alt - INIS.ust)));
export const iniste = (x, z, kat = 0) => kat !== 1 && x > INIS.x0 && x < INIS.x1 && z > INIS.ust && z < INIS.alt;
const inisYolu = (x, z) => x > INIS.x0 + 0.25 && x < INIS.x1 - 0.25 && z > INIS.ust - 0.2 && z < INIS.son + 0.1;
// ambar ağzının güvertede kapladığı yer: kimse içine düşmez, eşya konmaz
export const inisAgzi = (x, z, r = 0) => x > INIS.x0 - 0.18 - r && x < INIS.x1 + 0.18 + r && z > INIS.ust - 0.12 - r && z < INIS.son + 0.18 + r;
// yürünen yerler [x0, x1, z0, z1]: hol, tuvalet kapısı, tuvalet, salonun önü, masa yanı, dart köşesi, kamara kapısı, kamara, mescit kapısı, mescit
export const SALON = { arka: 5.2, kapi: [-0.46, 0.46], bilardo: [-0.4, 3.6], dart: [1.02, -0.33], langirt: [-0.46, 1.4], kule: [1, 1.97] }; // salonun kıç perdesi, kamara kapısı, masanın ortası, tahtanın göbeği (x, y)
const ALT_YER = [
  [-0.3, 1.3, -0.32, -0.04], [-1.32, 1.3, -0.1, 0.7], [-1.32, -1.02, -0.1, 4.24], [-1.12, -1.02, 4.1, 4.95], [0.1, 0.5, -0.1, 2.62], [0.4, 1.3, 0.6, 1.06], // salonun önü, langırtın iki yanı, oyun masasının önü
  [0.1, 1.3, 2.44, 2.62], [-1.32, 1.3, 2.2, 2.52], [0.28, 1.3, 2.3, 4.24], [0.28, 1.1, 4.1, 4.95], [-1.12, 1.1, 4.68, 4.95], // bilardonun çevresi
  [-1.05, -0.85, -0.25, -0.05], [0.92, 1.32, -1.01, -0.2], [0.86, 1.24, -1.86, -0.91], [-0.26, 0.38, -2.46, -0.2], [-0.18, 0.3, -2.95, -2.3], [-0.5, 0.36, -3.33, -2.8], // merdivenin dibi, tuvalet, koridor, kamara
  [-0.26, 0.26, 4.85, 5.7], [-0.9, 0.9, 5.56, 6.5]]; // mescit
// uyunan ranza: ortası, baş ve ayak ucu, iki yatağın üst yüzü
export const YATAK = { x: 0.98, bas: -2.78, ayak: -4.42, y: [ALT.y + 0.5, ALT.y + 1.26] };
const altAlan = (x, z) => ALT_YER.some(([a, b, c, d]) => x > a && x < b && z > c && z < d);
// kişi güvertenin dışında, alt katta ya da merdivenlerden birinde mi
export const kattaMi = (k) => !!k.kat || merdivende(k.x, k.z, k.kat) || iniste(k.x, k.z);

// kamaranın iki yanındaki dar geçit ve baş güvertesi
export const basUstu = (z) => z < KAMARA.on;
export const geciste = (x, z) => z < KAMARA.arka && !kamarada(x, z);
// ayakta durulabilir mi: açık güverte, kapı, kamaranın içi, yan geçitler, baş (masa, tezgâh, sedir, dümen, ırgat engel)
// kara: tekne iskeleye bağlıyken yürünen yer (iskele.js doldurur). Ölçüler bağlı teknenin eksenindedir.
export const kara = { acik: false, kapali: false, ters: false, gecit: true, gecitO: 1, alan: () => false, engel: [] };
// Tekne iskeleye burnuyla girince (kara.ters) güverte ile kıyının ekseni ayrılır: aradaki tek çevirme burasıdır, iki yöne de aynı işler.
export const TERS = [8.9, 3];
export const kiyiya = (x, z) => (kara.ters ? [TERS[0] - x, TERS[1] - z] : [x, z]);
export const karada = (x, z) => (x > YAN && z < KIC + 0.2) || z > PLAT.son + 0.2 || x > 3.4 || (kara.ters && z < BAS - 1.5);
const rampa = (x) => { const u = Math.max(0, Math.min(1, (x - KAPI) / 0.62)); return u * 0.64 * kara.gecitO; }; // basamak ve geçit tahtası
// ayağın bastığı yer güverteden ne kadar yüksek ve teknenin sallantısı ne kadar geçiyor
export const zemin = (x, z, kat = 0) => (merdivende(x, z, kat) ? [cik(z) * UST.ek, 1] : kat === -1 || iniste(x, z, kat) ? [(kat === -1 && !iniste(x, z, kat) ? 1 : in_(z)) * ALT.ek + (kat === -1 && z > 5.23 ? MESCIT_EK : 0), 1] : kat === 1 && !karada(x, z) ? [UST.ek, 1] : !kara.acik ? [0, 1] : z > PLAT.son + 0.2 || x > KAPI + 1.5 || (kara.ters && z < BAS - 1.5) ? [0.6, 0] : x > KAPI && Math.abs(z - 2.5) < 0.42 ? [x > KAPI + 0.62 ? 0.64 - Math.max(0, x - KAPI - 0.62) * 0.033 : rampa(x), Math.max(0, Math.min(1, (KAPI + 1.5 - x) / 0.9))] : [0, 1]);
// kat verilmezse merdiven de kapalıdır (kaptan, sandalye)
export const basilir = (x, z, kat) => {
  if (kat === 1 || kat === -1) return katta(x, z, kat);
  if (inisAgzi(x, z)) return kat === 0 && inisYolu(x, z);
  if (merdivenAlti(x, z) && (kat !== 0 || (z > ALTI && x < -1.55))) return kat === 0 && merdivenYolu(x, z);
  if (kara.acik && kara.alan(x, z)) return true;
  const ax = Math.abs(x);
  if (ax > YAN - 0.02) return false; // ötesi iskele sayılır (karada)
  if (z > KIC - 0.31) return platformda(x, z);
  if (z > KAMARA.arka + 0.2) return z < KIC - 0.3 && ax < genislik(z) - 0.3 && !(ax < MASA.en / 2 + 0.2 && Math.abs(z - MASA.z) < MASA.boy / 2 + 0.2);
  if (z < KAMARA.on - 0.15) return z > -8.3 && ax < genislik(z) - 0.22 && !(ax < 0.42 && z < -7.95);
  if (ax > kamaraYari(z + 0.2) + 0.2) return ax < genislik(z) - 0.2; // yan geçit
  if (z > KAMARA.arka - 0.3) return ax < KAMARA.kapi - 0.1;
  return z > DUMEN.z + 0.45 && ax < kamaraYari(z) - (z < -3.3 && z > -5.3 ? 0.75 : 0.25);
};

// güvertedeki insanlar [x, z, yarıçap]: içlerinden geçilmez, ama yanlarından her zaman uzaklaşılır
export const engeller = [];
export const oyuncular = []; // odadaki öbür oyuncular; dar yan geçitte engel sayılmazlar ki iki kişi birbirini kilitlemesin
// yerinden oynamayan eşya: [x, z, yarı en, yarı boy] kutu ya da [x, z, yarıçap] yuvarlak
export const ESYA = [BALIK_MASASI, [0, -7.12, 0.2], [-1, -7.98, 0.1], [1, -7.98, 0.1], [-1.56, -1.85, 0.05], [0.95, -1.85, 0.05], [...YEM_DOLABI, 0.27, 0.18], [...HAMUR_KOVASI, 0.17], [-1.6, 1.72, 0.05], [1.6, 1.72, 0.05], [-1.6, 4.5, 0.05], [1.6, 4.5, 0.05]]; // son altısı üst katın direkleri
// küpeşte dibindeki çantalar ve kovalar (malzeme.js doldurur): üstlerine sandalye konmaz, içlerinden geçilmez (ayak payı dar, yanlarından sıkışmadan geçilir). [x, z, yarı en, yarı boy, bizim mi, buzluk mu]
// buzluk: 58 x 40 santim kutu. Bakışına göre yarı eni ve yarı boyu
export const buzlukYari = (r) => { const s = Math.abs(Math.sin(r)), c = Math.abs(Math.cos(r)); return [0.29 * c + 0.2 * s, 0.29 * s + 0.2 * c]; };
export const kosede = [];
const GOVDE = 0.2;
const gomulu = ([a, b, w, h], x, z, pay) => (h ? Math.min(w + pay - Math.abs(x - a), h + pay - Math.abs(z - b)) : w + pay - Math.hypot(x - a, z - b));
export const tutulan = { no: -1 }; // sürüklenen sandalye taşıyana engel olmaz
const dolu = (x, z, ex, ez, kat) => {
  const girer = (e, pay) => { const y = gomulu(e, x, z, pay); return y > 0 && y > gomulu(e, ex, ez, pay) + 1e-9; };
  if (kat) return (kat === 1 && UST_ESYA.some((e) => girer(e, GOVDE))) || oyuncular.some((e) => girer(e, 0));
  if (kara.acik && (x > YAN - 0.3 || karada(x, z))) { const a = kiyiya(x, z), b = kiyiya(ex, ez); if (kara.engel.some((e) => { const y = gomulu(e, ...a, GOVDE); return y > 0 && y > gomulu(e, ...b, GOVDE) + 1e-9; })) return true; }
  return engeller.some((e) => girer(e, 0)) || ESYA.some((e) => girer(e, GOVDE)) || kosede.some((e) => girer(e, 0.13)) || (z > KAMARA.arka + 0.3 && oyuncular.some((e) => girer(e, 0)))
    || sandalyeler.some((s, i) => i !== tutulan.no && girer([s.x, s.z, 0.24], GOVDE));
};
// (x, z) noktasında r yarıçaplı bir şeye yer var mı: borda, masa, kamara, eşya, öbür sandalyeler, insanlar
export const ustunde = (no) => kosede.some((e) => e[4] && gomulu(e, sandalyeler[no].x, sandalyeler[no].z, 0.24) > 0.01);
// iskelede ve kıyıda eşya konacak düz yer; geçit tahtasının ucu açık kalır
export const kiyidaYer = (x, z, r) => { if (!kara.acik || !karada(x, z) || zemin(x, z)[1] || !kara.alan(x, z) || (x < KAPI + 2.2 && Math.abs(z - 2.5) < 0.75)) return false; const a = kiyiya(x, z); return !kara.engel.some((e) => gomulu(e, ...a, r) > 0) && !oyuncular.some(([p, q]) => Math.hypot(x - p, z - q) < r + 0.16); };
export const kosesiz = (x, z) => !kosede.some((e) => gomulu(e, x, z, 0.24) > 0);
export function yerVar(x, z, r, haric = -1) {
  if (r >= 0.2 && kosede.some((e) => { const y = gomulu(e, x, z, r), s = sandalyeler[haric]; return y > 0 && !(s && gomulu(e, s.x, s.z, r) > y); })) return false; // üstünde kalmış sandalye uzağa çekilebilir
  if (z > KIC - 0.12 - r) { if (!platformda(x, z, r)) return false; }
  else if (z < -7.6 || Math.abs(x) > Math.min(genislik(z - r), genislik(z + r)) - 0.13 - r) return false;
  if (merdivenOnu(x, z, r)) return false;
  if (Math.abs(x) < MASA.en / 2 + r && Math.abs(z - MASA.z) < MASA.boy / 2 + r) return false;
  if (z > KAMARA.on - r && z < KAMARA.arka + r + 0.05 && Math.abs(x) < kamaraYari(Math.min(z + r, KAMARA.arka)) + r + 0.05) return false;
  if (ESYA.some((e) => gomulu(e, x, z, r) > 0) || engeller.some(([a, b]) => Math.hypot(x - a, z - b) < r + 0.2) || oyuncular.some(([a, b]) => Math.hypot(x - a, z - b) < r + 0.16)) return false;
  return !sandalyeler.some((s, i) => i !== haric && Math.hypot(s.x - x, s.z - z) < r + 0.24);
}
// sandalyeye oturunca dizlere de yer gerekir: sığmıyorsa sandalye biraz geri çekilir; hiç sığmıyorsa null
export function oturusYeri(no, yaw) {
  const s = sandalyeler[no], fx = -Math.sin(yaw), fz = -Math.cos(yaw);
  if (s.sabit) return Math.cos(yaw) < -0.25 ? { x: s.x, z: s.z } : null; // yerinde döner; arkasındaki aynaya dönmez
  for (const geri of [0, 0.08, 0.16, 0.24, 0.32, 0.4, 0.5, 0.6]) {
    const x = s.x - fx * geri, z = s.z - fz * geri;
    if (yerVar(x, z, 0.24, no) && yerVar(x + fx * 0.48, z + fz * 0.48, 0.1, no)) return { x, z };
  }
  return null;
}

// itilince varılacak yer boş mu (temas.js)
export const bosMu = (x, z, ex, ez) => basilir(x, z, 0) && !dolu(x, z, ex, ez, 0);

// bakış yönüne göre yürüyüş; bakış tekne eksenine yakınsa düz gider, çapraz kaymaz
let dolanan = 0, dolanYon = 1;
export function adim(konum, yaw, sag, ileri, yol) {
  if (Math.abs(sag) < Math.abs(ileri) * 0.5) sag = 0;
  else if (Math.abs(ileri) < Math.abs(sag) * 0.5) ileri = 0;
  const boy = Math.hypot(sag, ileri);
  if (!boy) return;
  const k = yol / Math.max(1, boy);
  const eksen = Math.round(yaw / (Math.PI / 2)) * (Math.PI / 2), y = Math.abs(yaw - eksen) < 0.3 ? eksen : yaw;
  const s = Math.sin(y), c = Math.cos(y);
  let dx = (c * sag - s * ileri) * k, dz = (-s * sag - c * ileri) * k;
  if (Math.abs(dx) < 1e-9) dx = 0;
  if (Math.abs(dz) < 1e-9) dz = 0;
  const ilk = [konum.x, konum.z], kat = konum.kat ?? 0, basamak = (x, z) => merdivenYolu(x, z) && (kat === 1 || z > ALTI), yolda = basamak(konum.x, konum.z) || inisYolu(konum.x, konum.z), icte = alcak(konum.x, konum.z, kat), olur = (x, z) => {
    if (!merdiven.egik && !icte && alcak(x, z, kat)) { merdiven.alcak = true; return false; }
    if (kat === 0 && merdivenYolu(x, z) && z > ALTI && konum.z <= ALTI) return false; // alttan basamağa geçilmez
    if (!yolda && kat === 0 && inisYolu(x, z) && z > INIS.ust + 0.5) return false; // ambara yalnız merdivenin başından girilir
    if (!yolda && kat === 0 && !merdiven.acik && (basamak(x, z) || inisYolu(x, z))) { merdiven.istek = true; return false; }
    return basilir(x, z, kat) && !dolu(x, z, konum.x, konum.z, kat);
  };
  const orta = MERDIVEN.orta;
  // köşeye, direğe ya da kapı pervazına denk gelen, 30 cm içinde yol varsa kenarından dolanır; başladığı yana birkaç adım sadık kalır
  const boyuna = Math.abs(dz) > Math.abs(dx), dolan = (tek) => {
    const y = 0.2 * Math.sign(boyuna ? dz : dx), once = [merdiven.istek, merdiven.alcak], ilkYon = Math.sign(boyuna ? dx : dz) || 1; let oldu = false;
    const yer = (n, i) => (boyuna ? olur(konum.x + n, konum.z + i) : olur(konum.x + i, konum.z + n));
    ara: for (const f of [0.08, 0.16, 0.24, 0.32]) for (const s of tek ? [dolanYon] : [ilkYon, -ilkYon]) {
      if (!yer(f * s, y) || !yer(f * s, 0) || !yer(f * s / 2, 0)) continue;
      const n = Math.min(f, k * 0.6) * s; if (yer(n, 0)) { if (boyuna) konum.x += n; else konum.z += n; dolanYon = s; oldu = true; } break ara;
    }
    [merdiven.istek, merdiven.alcak] = once; return oldu;
  };
  try {
  if (olur(konum.x + dx, konum.z + dz)) { konum.x += dx; konum.z += dz; }
  else if (dolanan > 0 && dolan(-1)) dolanan--;
  else for (const a of [0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.35]) for (const yon of [1, -1]) { // eğik duvar boyunca kayar
    const ca = Math.cos(a) * Math.cos(a * yon), sa = Math.cos(a) * Math.sin(a * yon), x = konum.x + dx * ca - dz * sa, z = konum.z + dx * sa + dz * ca;
    if (olur(x, z)) { konum.x = x; konum.z = z; return; }
  }
  // merdiven ağzı: altta ve sahanlıkta basamakların ortasına kaydırır
  if (konum.x === ilk[0] && konum.z === ilk[1] && Math.abs(dz) > Math.abs(dx) && Math.abs(konum.x - orta) < 0.62 && ((kat === 0 && dz < 0 && merdiven.acik && konum.x > -2.4 && konum.z < -0.4 && konum.z > -0.9) || (kat === 1 && dz > 0 && konum.z < MERDIVEN.ust + 0.1))) {
    const x = konum.x + Math.max(-k, Math.min(k, orta - konum.x)); if (olur(x, konum.z)) { konum.x = x; return; }
  }
  if (konum.x === ilk[0] && konum.z === ilk[1] && Math.abs(dz) > Math.abs(dx) && Math.abs(konum.x - INIS.orta) < 0.6 && ((kat === 0 && dz > 0 && merdiven.acik && konum.z > -3.05 && konum.z < INIS.ust) || (kat === -1 && dz < 0 && konum.z < INIS.son + 0.3))) {
    const x = konum.x + Math.max(-k, Math.min(k, INIS.orta - konum.x)); if (olur(x, konum.z)) { konum.x = x; return; }
  }
  // alt katta kapı pervazına takılan kapının ortasına kayar
  if (kat === -1 && konum.x === ilk[0] && konum.z === ilk[1] && Math.abs(dz) > Math.abs(dx) && (konum.z > -1.3 && konum.z < -0.1 && konum.x > 0.6 || konum.z < -0.1 && Math.abs(konum.x) < 0.75 || konum.z > 4.6)) {
    const o = konum.z > 4.6 ? 0 : konum.x > 0.6 ? 1.12 : 0.06; if (Math.abs(konum.x - o) < 0.62) { const x = konum.x + Math.max(-k, Math.min(k, o - konum.x)); if (olur(x, konum.z)) { konum.x = x; return; } }
  }
  if (konum.x === ilk[0] && konum.z === ilk[1] && Math.abs(dz) > Math.abs(dx) && konum.z < KAMARA.arka + 1 && !karada(konum.x, konum.z) && kat === 0 && !yolda && Math.abs(konum.x) > (konum.z < KAMARA.on ? 0.05 : 0.6)) { // geçit ağzı: ortasına doğru kaydır
    const z = Math.max(KAMARA.on, Math.min(KAMARA.arka, konum.z + Math.sign(dz) * 0.3)), h = Math.sign(konum.x) * (dz < 0 && konum.z < KAMARA.on + 0.4 ? 0.6 : ((konum.x < 0 && konum.z > MERDIVEN.sahan - 0.6 ? 2.3 : kamaraYari(z)) + genislik(z)) / 2), x = konum.x + Math.max(-k, Math.min(k, h - konum.x)) * 0.7;
    if (olur(x, konum.z)) konum.x = x;
  }
  if (konum.x === ilk[0] && konum.z === ilk[1] && dolan()) dolanan = 12;
  } finally { if (konum.x !== ilk[0] || konum.z !== ilk[1]) merdiven.alcak = false; if (merdivende(konum.x, konum.z, kat)) konum.kat = cik(konum.z) > 0.5 ? 1 : 0; else if (kat !== 1 && inisYolu(konum.x, konum.z)) konum.kat = in_(konum.z) > 0.5 ? -1 : 0; }
}
