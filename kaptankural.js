// Kaptan ne zaman konuşur: bütün sözleri bu kapıdan geçer.
// Üç şeye bakılır: duyulacak kadar yakın mı, söz o anda gerekli mi, aynı şeyi yakında söyledi mi. Uygun söz yoksa susar.
const ACIL = 3, IS = 2, LAF = 1;
// konu: [sınıf, son sözden beri en az, aynı konudan beri en az] saniye
const KONU = {
  ger: [ACIL, 4, 60], bos: [ACIL, 4, 60], kepce: [ACIL, 3, 60], kop: [ACIL, 2, 40], iri: [ACIL, 3, 90], agir: [ACIL, 3, 90], vur: [ACIL, 6, 150], kacis: [ACIL, 6, 90], takil: [ACIL, 5, 60], vardi: [ACIL, 0, 20], yol: [ACIL, 0, 120], rekor: [ACIL, 1, 240], al_iri: [ACIL, 1, 240], fakir: [ACIL, 1, 60],
  lb: [ACIL, 0, 0], ls: [IS, 0, 0], pis: [IS, 30, 600], ezan: [IS, 8, 1800], hat: [IS, 20, 200], hatk: [IS, 3, 60], hit: [IS, 12, 150], // kişinin hatırası
  kafa: [IS, 9, 150], izle: [IS, 14, 90], yuz: [IS, 8, 90], kacti: [IS, 5, 60], gene: [IS, 3, 300], kucuk: [IS, 6, 420], sevin: [IS, 6, 120], siftah: [IS, 2, 600], ayni: [IS, 6, 900], bol: [IS, 40, 1800], al: [IS, 6, 120], sal: [IS, 8, 600],
  erken: [IS, 10, 90], gec: [IS, 10, 90], dok: [IS, 20, 240], rast: [IS, 5, 900], yemsiz: [IS, 15, 180], yarim: [IS, 40, 900], kesat: [IS, 40, 1800], kova: [IS, 30, 1800], az: [IS, 25, 900], ipucu: [IS, 45, 120],
  sgor: [ACIL, 0, 20], shaber: [ACIL, 0, 20], skurt: [ACIL, 0, 20], syaka: [ACIL, 0, 20], sdiger: [ACIL, 0, 20], sotek: [IS, 10, 600], selam: [IS, 3, 600],
  gkolyoz: [IS, 12, 300], gistavrit: [IS, 12, 300], gpalamut: [IS, 12, 300], glufer: [IS, 12, 300], // altımızdan geçen sürü
  uyku: [IS, 20, 600], uyken: [IS, 5, 600],
  yag: [IS, 40, 1500], dindi: [IS, 40, 1500], ruz: [IS, 40, 1500], lodos: [IS, 60, 1800], dumen: [IS, 6, 900], birak: [IS, 6, 900], servis: [IS, 20, 300], cay: [IS, 20, 300], gelen: [IS, 8, 90], giden: [IS, 8, 90], liman: [IS, 5, 600], seviye: [IS, 4, 60], kos: [IS, 20, 1500], elbos: [IS, 90, 2400], yunus: [IS, 15, 900], radyo2: [IS, 10, 1200], m_yemek: [IS, 8, 300], es: [IS, 20, 420],
};
const DUYAR = { [ACIL]: 17, [IS]: 9, [LAF]: 4.5 }, AYNI = { [ACIL]: 1200, [IS]: 2400, [LAF]: 6 * 3600 };
const PENCERE = 900, HAK = { 1: { [LAF]: 2, [IS]: 12 }, 2: { [LAF]: 5, [IS]: 22 } }; // on beş dakikada en çok
// teknenin ortak sözü: kaptanı yürüten söyler, öbürleri ondan duyar (herkes ayrı ayrı söyletmesin)
const ORTAK = new Set(['gelen', 'giden', 'yag', 'dindi', 'ruz', 'lodos', 'bak', 'sohbet', 'lak', 'sabah', 'aksam', 'gece', 'ogle', 'kis', 'bahar', 'yaz', 'guz', 'hafta', 'yildiz', 'yunus', 'liman', 'ezan', 'gkolyoz', 'gistavrit', 'gpalamut', 'glufer', 'yelken', 'korna', 'tekne', 'm_yemek', 'sevin']);
const SAVAS = new Set(['ger', 'bos', 'kepce', 'kacis', 'kafa', 'izle', 'yuz', 'vur', 'iri', 'agir', 'kop', 'kacti', 'gene']); // balıkla uğraşana verilen akıl
export const ortakSoz = (id) => ORTAK.has(konuBul(id)), savasSozu = (id) => SAVAS.has(konuBul(id));
export const konuBul = (id) => { if (id.startsWith('ipucu:')) return 'ipucu'; if (id.startsWith('hit_')) return 'hit'; if (id.startsWith('hat_')) return id.startsWith('hat_kapandi') ? 'hatk' : 'hat'; if (KONU[id]) return id; const k = id.replace(/\d+$/, ''); return KONU[k] ? k : id.startsWith('al_') ? 'al' : k; };
const tanim = (konu) => KONU[konu] ?? [LAF, 210, 1200];
const AD = 'balik-kaptan-son';

// durum(): { uzak: kaptana metre, karada, mesgul: balıkla uğraşıyor, konuskan: 0 | 1 | 2 }
export function kuralKur({ durum, an = () => Date.now() / 1000, depo = globalThis.localStorage }) {
  let son = -1e9, soz = {}, sonSinif = 0; const konular = {}, gecmis = [];
  try { soz = JSON.parse(depo?.getItem(AD)) ?? {}; if (typeof soz !== 'object') soz = {}; } catch { soz = {}; }
  const sakla = () => { const t = an(); for (const k in soz) if (!(t - soz[k] < AYNI[LAF] && t >= soz[k] - 5)) delete soz[k]; try { depo?.setItem(AD, JSON.stringify(soz)); } catch { /* gizli pencere */ } };
  const taze = (id) => !(an() - (soz[id] ?? -1e9) < AYNI[tanim(konuBul(id))[0]]);
  // karadayken kaptan teknede kalır: bağırmaz, yalnız dibindeyse duyulur
  const duyulur = (sinif, d = durum()) => d.uzak <= (d.karada ? Math.min(3.5, DUYAR[sinif]) : DUYAR[sinif]);
  function sor(id) {
    const d = durum(), k = konuBul(id), [sinif, sus, ara] = tanim(k), t = an(), kat = d.konuskan > 1 ? 0.5 : 1;
    if (!d.konuskan || !duyulur(sinif, d) || (sinif === LAF && (d.mesgul || d.karada)) || !taze(id)) return false;
    if (t - son < (sinif === ACIL ? sus : sus * kat) || t - (konular[k] ?? -1e9) < ara * kat) return false;
    if (sinif !== ACIL) { while (gecmis.length && t - gecmis[0][0] > PENCERE) gecmis.shift(); if (gecmis.filter((g) => g[1] === sinif).length >= HAK[d.konuskan > 1 ? 2 : 1][sinif]) return false; }
    return true;
  }
  return {
    sor, taze, duyulur, duyar: (id) => duyulur(Math.max(IS, tanim(konuBul(id))[0])),
    soylendi(id) { const t = an(), k = konuBul(id), [sinif] = tanim(k); son = t; konular[k] = t; soz[id] = t; sonSinif = sinif; if (sinif !== ACIL) gecmis.push([t, sinif]); sakla(); },
    // sorulunca verilen cevap: süre kuralına girmez ama ardından hemen laf atmaz
    cevap(id) { son = an(); sonSinif = IS; if (id) { soz[id] = son; sakla(); } },
    // söz sürerken uzaklaşınca ya da karaya çıkınca kesilir
    kesilsin() { const d = durum(); return d.uzak > (d.karada ? 5 : DUYAR[sonSinif || ACIL] + 3); },
  };
}
