// Makinelerin biçimi ve huyu: kolu, topuzu, rotoru, kafası, sesi ve freninin ilk kalkışı. Sayılar oyun için yaklaşıktır.
// kol: tek | cift · topuz: yuvarlak | t | kulp | ahsap | iri · boyK: kol boyu · etek: dolu | delik | kalin · delik: makara kafasındaki delik sayısı · dugme: fren düğmesinin iriliği · sirt: kasa iriliği · kanat: kasada kaburga
// kalk: duran frenin yapışıklığı (yük, ayarı ne kadar aşınca kayar) · dis: kalama cırıltısının tizliği · ton: kol sesinin tizliği · puruz: kolu çevirirken ele gelen pürüz · savur: makara dudağından misinanın akışı
const TEMEL = { kol: 'tek', topuz: 'yuvarlak', boyK: 1, etek: 'dolu', delik: 6, dugme: 1, sirt: 1, kanat: 0, kalk: 0.05, dis: 1, ton: 1, puruz: 1, savur: 1 };
export const BICIM = Object.fromEntries(Object.entries({
  eski: { topuz: 'ahsap', boyK: 0.94, delik: 0, dugme: 1.3, sirt: 1.14, kalk: 0.13, dis: 0.78, ton: 0.86, puruz: 1.7, savur: 0.94 },
  kucuk: { kol: 'cift', topuz: 'kulp', boyK: 0.8, etek: 'delik', delik: 8, dugme: 0.9, sirt: 0.92, kalk: 0.07, dis: 1.2, ton: 1.12, puruz: 0.75 },
  ares: {},
  buyuk: { topuz: 't', boyK: 1.06, etek: 'kalin', dugme: 1.12, sirt: 1.05, kanat: 2, kalk: 0.055, dis: 0.93, ton: 0.95, puruz: 1.1, savur: 1.02 },
  m8000: { topuz: 'iri', boyK: 1.1, etek: 'kalin', delik: 8, dugme: 1.2, sirt: 1.08, kanat: 3, kalk: 0.04, dis: 0.88, ton: 0.9, savur: 1.03 },
  m10000: { topuz: 'iri', boyK: 1.16, etek: 'kalin', delik: 10, dugme: 1.35, sirt: 1.12, kanat: 4, kalk: 0.032, dis: 0.82, ton: 0.84, puruz: 0.9, savur: 1.03 },
  sienna25: { topuz: 't', boyK: 0.9, etek: 'delik', dugme: 0.95, sirt: 0.94, kalk: 0.065, dis: 1.14, ton: 1.08, puruz: 0.9 },
  sienna40: { topuz: 't', boyK: 1, etek: 'delik', kalk: 0.058, dis: 1.05, ton: 1.02, puruz: 0.95 },
  ninja25: { topuz: 'kulp', boyK: 0.9, etek: 'delik', delik: 10, dugme: 0.92, sirt: 0.88, kalk: 0.04, dis: 1.22, ton: 1.12, puruz: 0.6, savur: 1.04 },
  ninja40: { topuz: 't', boyK: 1, etek: 'delik', delik: 10, sirt: 0.94, kalk: 0.038, dis: 1.1, ton: 1.05, puruz: 0.65, savur: 1.04 },
  battle60: { topuz: 'iri', boyK: 1.06, etek: 'kalin', delik: 8, dugme: 1.15, sirt: 1.06, kanat: 3, kalk: 0.035, dis: 0.95, ton: 0.96, puruz: 0.85, savur: 1.02 },
  battle80: { topuz: 'iri', boyK: 1.14, etek: 'kalin', delik: 8, dugme: 1.25, sirt: 1.1, kanat: 4, kalk: 0.03, dis: 0.86, ton: 0.88, puruz: 0.9, savur: 1.02 },
}).map(([k, v]) => [k, { ...TEMEL, ...v }]));
export const bicim = (id) => BICIM[id] ?? BICIM.ares;
export const frenAdi = (b) => (b.kalk >= 0.1 ? 'ilk anda yapışır' : b.kalk >= 0.055 ? 'biraz sert kalkar' : b.kalk > 0.04 ? 'düzgün kalkar' : 'yumuşak kalkar');
export const kolAdi = (b) => (b.kol === 'cift' ? 'çift kol' : { yuvarlak: 'yuvarlak topuz', t: 'T topuz', kulp: 'yassı topuz', ahsap: 'ahşap topuz', iri: 'iri güç topuzu' }[b.topuz]);
export const donusAdi = (b) => (b.puruz >= 1.4 ? 'pürüzlü döner' : b.puruz >= 0.95 ? 'olağan döner' : b.puruz >= 0.8 ? 'düzgün döner' : 'çok akıcı döner');
