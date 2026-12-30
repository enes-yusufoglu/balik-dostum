// Oyun türü: 0 Keyif (bugünkü oyun, hiçbir hesabı değişmez) · 1 Gerçek (Enes, 29 Ara, mesaj 238-240).
// Gerçek moda ait bütün sayılar buradadır; öbür dosyalar yalnız gercek() ise buraya sorar.
export const TUR_AD = ['Keyif', 'Gerçek'];
let tur = 0;
export const turVer = (v) => { const y = Number(v) === 1 ? 1 : 0, d = y !== tur; tur = y; return d; };
export const gercek = () => tur === 1;
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));

// ---------- boy ----------
// oltaya gelen balığın orta boyu ve yayılımı (cm). Kıyı ve tekne amatör avı ölçümleri: isparoz 13, kırma 15, karagöz 17, mırmır 21, çupra 26 cm.
// Dip takımının iğnesi en ufakları eler: sayılar o yüzden sürü ortalamasının bir iki santim üstündedir.
const BOY = {
  isparoz: [14.5, 1.9], kirma: [17, 2.4], karagoz: [19, 3.2], sargoz: [22, 4], cipura: [27, 4.5], mirmir: [22, 3.2], mercan: [22, 4.5], kupes: [21, 3.4], izmarit: [15, 1.8], melanur: [19, 3],
  istavrit: [16, 2.4], kolyoz: [22, 3], levrek: [36, 8], kefal: [34, 6], barbun: [16, 2.2], tekir: [16.5, 2.4], sarpa: [24, 4], sivriburun: [24, 4], sarigoz: [24, 4.5], lufer: [22, 5], palamut: [38, 6],
};
export function gercekOran(id, cm, zar) { // boyun türün en küçüğü ile en irisi arasındaki yeri (0-1)
  const [a, b] = cm, [ort, s] = BOY[id] ?? [a + (b - a) * 0.3, (b - a) * 0.13];
  const n = Math.sqrt(-2 * Math.log(1 - zar() * 0.9999)) * Math.cos(2 * Math.PI * zar()); // çan eğrisi; irisi seyrek ama vardır
  return sinirla((ort + s * (n > 0 ? n * (1 + 0.22 * n) : n) - a) / (b - a), 0.005, 1);
}

// ---------- derinlik ----------
// dipten yükseklik (m). Bir makara turu 60-90 cm: kupes "beş on tur yukarıda" vurur, mırmır ve barbun kumun içindedir.
export const KATLAR = {
  mirmir: [0, 0.2], barbun: [0, 0.15], tekir: [0, 0.2], cipura: [0.05, 0.6], sargoz: [0.2, 1.8], karagoz: [0.3, 2.2], kirma: [0.2, 1.6], isparoz: [0.3, 3], mercan: [0.2, 1.6], sivriburun: [0.3, 2],
  sarigoz: [0.8, 4], sinarit: [0.8, 5], izmarit: [1, 6], kupes: [3, 13], istavrit: [4, 18], kolyoz: [5, 20], levrek: [0.5, 5], sarpa: [0.4, 3], lahoz: [0.1, 0.8], lipsoz: [0, 0.1], iskorpit: [0, 0.1], hani: [0.1, 0.8], trakonya: [0, 0.05],
};

// ---------- makara ----------
// kolun saniyede dönüşü: rahat sarış 1,3 tur, boş takımı seri toplarken 2,3 tur. Metre = tur × makaranın bir turda topladığı misina (turCm)
export const TUR_SN = 1.3, TUR_HIZLI = 2.3;
export const turMetre = (tps) => tps * 0.82; // makine().hiz ile çarpılınca gerçek cm/tur çıkar
// Künyedeki tur başına sarım dolu makara içindir. Misina dışarı çıktıkça göbek incelir, bir tur daha az toplar: kalın misinada ve derinde belirgindir.
// r² = R² − boşalan ip × çap² ÷ (π × sarım eni). Altındaki dolgu ip sayılır: takılan bobin tamken makara doludur.
export function gobek(turCm, oran, mm, bosalan) {
  const R = turCm * 10 / (2 * Math.PI * (oran || 5.2)), en = 0.76 * R;
  return Math.sqrt(Math.max(0.3, 1 - Math.max(0, bosalan) * 1000 * mm * mm / (Math.PI * en * R * R)));
}
// kola binen yük (N) kolu yavaşlatır: takımın sudaki ağırlığı + suda yürürken gördüğü direnç
export const kolYavas = (N, drag) => 1 / (1 + 0.179 * N / Math.sqrt(drag));
export const takimYuku = (kg, CA, v, metre, mm) => kg * 8.93 + 0.5 * 1025 * v * v * (CA + 0.02 * Math.PI * mm / 1000 * Math.max(0, metre));

// ---------- kurşun ve yem ----------
// [direnç katsayısı, kesit ÷ hacim^(2/3), 1 ölçekteki gramı]. Kesit ve gram kendi çizimimizin hacminden; katsayılar benzer cisimlerden seçildi, denizde ölçülmedi.
const KURSUN = { armut: [0.3, 0.996, 371], uzun: [0.42, 0.507, 239], zeytin: [0.4, 0.937, 199] };
export const kursunBicim = (takim) => (takim === 'daldirma' ? 'uzun' : takim === 'surgulu' ? 'zeytin' : takim.startsWith('yayli') ? 'yay' : 'armut');
export const kursunOlcek = (ad, gram) => Math.cbrt(Math.max(8, gram) / KURSUN[ad][2]);
export function kursunCA(takim, gram, hamur = 0) { // direnç katsayısı × kesit (m²)
  const b = kursunBicim(takim);
  if (b === 'yay') { const k = 0.75 + 0.25 * Math.cbrt(gram / 45); return (0.55 + 0.35 * Math.min(1, hamur)) * Math.PI * (0.022 * k) ** 2; } // sarmal tel suyu tutar, hamur dolunca daha çok
  const [cd, a] = KURSUN[b]; return cd * a * Math.pow(gram / 1000 / 11340, 2 / 3);
}
// iğnelerdeki yem: küçük, orta, iri. Yem inerken akışa uzanır: kesiti 1, 1,5 ve 2 cm çaplı daire sayılır. ig: her iğnede kalan pay (0 boş, eksi kopuk)
export const yemCA = (takim, ig, boy) => 0.3e-4 + ig.reduce((t, x) => t + (x < 0 ? 0 : takim === 'capari' ? 1e-4 : 0.3e-4 + [0.7e-4, 1.6e-4, 2.8e-4][boy ?? 1] * Math.max(0, x)), 0);

// balık varken kol ancak balığın bıraktığı kadar döner: 250 g balık saniyede ~0,75 m, 1 kg ~0,5, 5 kg ~0,2 m kazandırır (kaçışlar ayrıca süre ekler)
export const balikliSarma = (kg) => 0.78 / (1 + 0.62 * Math.pow(kg, 0.85));
// yorulma: gerçekte dövüş kiloyla uzar (200 g ~yarım dakika, 1 kg ~2 dk, 5 kg ~8 dk)
export const yorulma = (kg) => 1.35 / (0.75 + 1.05 * Math.pow(kg, 0.7));

// ---------- ağız ----------
// girer: iğne ucunun dokuya batma kolaylığı · tut: battıktan sonra yırtılmadan dayanması · pay: iğnenin sık oturduğu yer [damak, köşe, dudak, yutmuş] · en: ağız açıklığı / boy
const AGIZLAR = {
  sert: { girer: 0.72, tut: 1, pay: [0.14, 0.58, 0.24, 0.04], ad: 'sert damaklı' }, // çupra, sinarit: taş gibi damak, iğne köşeye oturmalı
  etli: { girer: 0.9, tut: 0.95, pay: [0.26, 0.5, 0.18, 0.06], ad: 'etli ağızlı' }, // sargoz, karagöz, mercan
  genis: { girer: 0.95, tut: 0.85, pay: [0.32, 0.4, 0.16, 0.12], ad: 'geniş ağızlı' }, // levrek, lahoz, hani: yanağı ince zar, iğne deliği büyür
  yirtik: { girer: 0.97, tut: 0.55, pay: [0.14, 0.34, 0.5, 0.02], ad: 'yumuşak dudaklı' }, // kefal, istavrit, kolyoz, kupes: dudağı yırtılır
  disli: { girer: 0.78, tut: 0.88, pay: [0.2, 0.5, 0.22, 0.08], ad: 'dişli' },
};
const AGIZ = {
  cipura: ['sert', 0.085], sinarit: ['sert', 0.12], tranca: ['sert', 0.11], sarigoz: ['etli', 0.07], mercan: ['etli', 0.09], sargoz: ['etli', 0.075], karagoz: ['etli', 0.075], kirma: ['etli', 0.075], isparoz: ['etli', 0.065], sivriburun: ['etli', 0.065],
  mirmir: ['etli', 0.065], barbun: ['yirtik', 0.065], tekir: ['yirtik', 0.065], izmarit: ['yirtik', 0.08], melanur: ['etli', 0.065], sarpa: ['etli', 0.05], kupes: ['yirtik', 0.065], istavrit: ['yirtik', 0.11], kolyoz: ['yirtik', 0.11],
  kefal: ['yirtik', 0.055], levrek: ['genis', 0.15], lahoz: ['genis', 0.16], orfoz: ['genis', 0.16], hani: ['genis', 0.13], yazili: ['genis', 0.12], benekli: ['genis', 0.13], lipsoz: ['genis', 0.17], iskorpit: ['genis', 0.17], eskina: ['genis', 0.12], minekop: ['genis', 0.1],
  lufer: ['disli', 0.13], palamut: ['disli', 0.12], migri: ['disli', 0.09], akya: ['etli', 0.12], avci: ['etli', 0.12], iskarmoz: ['disli', 0.12], balon: ['disli', 0.05], zargana: ['disli', 0.06],
};
export const agizi = (id) => { const [k, en] = AGIZ[id] ?? ['etli', 0.09]; return { ...AGIZLAR[k], en }; };
// iğnenin ağza göre büyüklüğü: 1 tam oturur; 1,4 üstü ağza girmez, 0,35 altı iri ağızda tutunacak yer bulamaz
const ACIKLIK = { 16: 5, 10: 6.5, 6: 8.5, 4: 10, 1: 13, '1/0': 14.5, '2/0': 16, '3/0': 18, '5/0': 23 }; // uç ile sap arası (mm)
export const igneAcik = (c) => (ACIKLIK[c?.no] ?? 10) / 1000; // iğnenin ağız açıklığı, metre
export const igneOran = (id, cm, c) => { const g = ACIKLIK[c?.no] ?? 10; return g / (cm * 10 * agizi(id).en * 0.62); };
export const igneGirer = (oran) => sinirla((1.95 - oran) / 0.7, 0.03, 1); // yemi alıp iğneyi ağzına sokabilme payı

// ---------- tasma ----------
// vuruş pencereleri (sn): balık yemi ağzında bu kadar tutar. İnsan eli titreşime 0,25-0,35 sn'de karşılık verir.
export const PENCERE_G = 1.35;
// an: kesin vuruştan sonra geçen süre, pencere: balığın yemi tutacağı süre. 0-1: iğnenin ne iyi yerde olduğu
export const tasmaAni = (t, pencere) => { const k = t / pencere; return t < 0.12 ? 0.45 : k < 0.5 ? 1 : k < 0.75 ? 0.82 : k < 1 ? 0.6 : 0.3; };
// iğnenin tutma olasılığı. sivri 0-1, guc: elin sertliği (1 iyi), oran: igneOran, uzak: misina esnemesi, sans: art arda kaçırana küçük destek
export function tutmaOlasi(id, { an, guc, sivri = 1, oran = 1, esneme = 1, kendi = false, sans = 0 }) {
  const a = agizi(id), sertlik = guc < 0.75 ? 0.6 + 0.4 * guc / 0.75 : guc > 1.3 && a.tut < 0.7 ? 0.82 : 1; // yumuşak ağıza sert vurmak yırtar
  const boy = oran > 1.05 ? Math.sqrt(igneGirer(oran)) : oran < 0.4 ? 0.6 + oran : 1;
  return sinirla(a.girer * (kendi ? 0.86 : an) * sertlik * boy * esneme * (0.5 + 0.5 * sivri) + sans, 0.03, 0.96);
}
// iğnenin oturduğu yer: erken vurulursa dudak ucu, zamanında köşe ve damak, geç kalınırsa yutmuş
export function yerSec(id, { t, pencere, an, daire = false, r = Math.random() }) {
  let [d, k, u, y] = agizi(id).pay;
  if (daire) { k += d + y * 0.8 + u * 0.5; d = 0; y *= 0.2; u *= 0.5; } // daire iğne ağız köşesine döner
  if (t < 0.18) { u += 0.45; d *= 0.5; y = 0; } else if (t > pencere * 0.7) { y *= 3; u += 0.12; } else if (an > 0.9) u *= 0.6;
  let x = r * (d + k + u + y); return (x -= d) < 0 ? 'damak' : (x -= k) < 0 ? 'kose' : (x -= u) < 0 ? 'dudak' : 'yutmus';
}
const YER_TUT = { damak: 1, kose: 0.95, dudak: 0.42, yutmus: 1.1 };
export const yerTutma = (id, yer) => sinirla(YER_TUT[yer] * (yer === 'dudak' ? agizi(id).tut : 0.6 + 0.4 * agizi(id).tut), 0.12, 1);
// dövüşte iğnenin çıkma olasılığı (saniyede). Gergin ipte seyrektir; boşlukta ve kafa atarken artar, yük fazlaysa yumuşak ağız yırtılır.
export function atma(id, yer, { bos = 0, gerilim = 0.5, faz = '', damakli = false }) {
  const tut = yerTutma(id, yer), a = agizi(id);
  const hal = 0.0035 + (bos > 0.35 ? 0.075 : 0) + (faz === 'salla' ? 0.006 : faz === 'zipla' ? 0.09 : 0) + Math.max(0, gerilim - 0.75) * 0.13 * (1.15 - a.tut);
  return hal * (1.15 - tut) * 1.5 * (damakli ? 0.75 : 1);
}

// ---------- çoklu balık ----------
// iki iğneye birden: dağınık çuprada binde birkaç on, sıkı sürüde (kupes, istavrit, isparoz) beşte bir. Üçlü ve dörtlü her adımda seyrekleşir
const SURU = { istavrit: 0.3, kolyoz: 0.26, kupes: 0.24, izmarit: 0.2, isparoz: 0.16, kirma: 0.1, melanur: 0.1, karagoz: 0.08, mirmir: 0.06, barbun: 0.09, tekir: 0.08, sargoz: 0.05, mercan: 0.05, cipura: 0.03, palamut: 0.08 };
export const cokluSans = (id, { bos, capari = false, kaynama = 0 }) => (bos < 1 ? 0 : sinirla((SURU[id] ?? 0.02) * (capari ? 2 : 1) * (0.75 + 0.25 * Math.min(4, bos)) * (1 + 0.6 * kaynama), 0, 0.7));
export const COK_AZALMA = 0.3; // ikiliden üçlüye geçme payı

// ---------- vuruş ----------
// yoklama: küçük ağızlılar yemi parça parça koparır, yemi bitirir. [ek yoklama payı, en çok ek, her yoklamada giden yem katı, aralık katı]
const YOKLA = { isparoz: [0.75, 5, 1.7, 1.15], kupes: [0.6, 4, 1.8, 0.9], izmarit: [0.7, 4, 1.6, 1], melanur: [0.5, 3, 1.3, 1.2], sarpa: [0.4, 3, 1.4, 1.2], hani: [0.4, 2, 1.4, 1.1], yazili: [0.55, 3, 1.5, 1], kirma: [0.6, 3, 1.5, 1.2], barbun: [0.5, 3, 1.2, 1.3], tekir: [0.5, 3, 1.2, 1.3], mirmir: [0.45, 2, 1.1, 1.4], karagoz: [0.4, 2, 1.3, 1.3], sargoz: [0.35, 2, 1.3, 1.3], cipura: [0.45, 2, 1.5, 1.5], kefal: [0.5, 3, 1.2, 1.4], mercan: [0.3, 2, 1.2, 1.15], istavrit: [0.1, 1, 1, 0.9], kolyoz: [0.1, 1, 1, 0.9], balon: [0.8, 5, 2.4, 0.9] };
export function yoklamaUzat(id, dizi, zar = Math.random) {
  const [pay, cok, , ara] = YOKLA[id] ?? [0.2, 1, 1, 1.15], l = dizi.map((d) => [d[0], d[1], d[2] * ara * (0.8 + zar() * 0.6)]);
  const ek = []; while (l.length && ek.length < cok && zar() < pay) { const d = l[Math.floor(zar() * Math.max(1, l.length - 1))]; ek.push([d[0], d[1] * (0.6 + zar() * 0.35), Math.max(0.12, d[2] * (0.7 + zar() * 1.4))]); }
  return [...ek, ...l];
}
export const yemKopar = (id) => YOKLA[id]?.[2] ?? 1;

// ---------- av temposu ----------
export const TEMPO = 0.8; // balığın yemi bulup vurması Keyif'ten bu kadar seyrek: ortalama iki üç dakikada bir vuruş
// uzun süre balık alamayana: 7 dakikadan sonra vuruş sıklaşır, iğne biraz daha iyi tutar. Balıksız gün olmasın
export const sansEk = (dk) => sinirla((dk - 7) / 10, 0, 1);

// ---------- hal ----------
// ufak balık halde tek tek satılmaz: aynı türden bir kilo toplanınca tava balığı diye alınır
export const HAL_ENAZ_KG = 0.15, HAL_TAVA_KG = 1;

// ---------- salma ----------
// geri bırakılan balığın yaşama payı: iğnenin yeri, su dışında geçen süre (sn), yük
export const yasar = (yer, sn, kg) => sinirla(({ damak: 0.93, kose: 0.97, dudak: 0.98, yutmus: 0.5 }[yer] ?? 0.93) - Math.max(0, sn - 20) * 0.006 - (kg > 3 ? 0.04 : 0), 0.05, 0.99);
