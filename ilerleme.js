// Ustalık: seviye, unvan, açılan ürünler; yem dolabı. Saf veri ve hesap.
export const UNVAN = ['Acemi', 'Miço', 'Çırak', 'Tayfa', 'Oltacı', 'Kıyı balıkçısı', 'Balıkçı', 'Usta balıkçı', 'Reis yardımcısı', 'Reis', 'Mera kurdu', 'Koca reis', 'Ege kurdu', 'Derya reisi', 'Deniz efsanesi'];
export const EN_SEVIYE = 30;
// seviyeye gereken toplam ustalık: 2 → 60, 3 → 190, 5 → 610, 10 → 2300
export const esik = (s) => (s <= 1 ? 0 : Math.round(60 * (s - 1) ** 1.66 / 10) * 10);
export function seviye(x) { let s = 1; while (s < EN_SEVIYE && x >= esik(s + 1)) s++; return s; }
export const unvan = (s) => UNVAN[Math.min(UNVAN.length - 1, Math.floor((s - 1) * 0.75))];
export const doluluk = (x) => { const s = seviye(x); return s >= EN_SEVIYE ? 1 : (x - esik(s)) / (esik(s + 1) - esik(s)); };
export const odul = (s) => 100 + s * 50; // seviye atlayınca kaptanın verdiği harçlık

// Aralık 2026 canlı yem dükkânları: boru kurdu 8'li 125, sülünez 10'lu 100-150, mamun 10'lu 100, karides küçük paket 100 TL · gr: bir parça (orta boy)
// Yemci: bir pakette kaç adet, kaç TL · dayanım: harami ve balık karşısında iğnede kalışı (1 orta)
export const YEM_PAKET = {
  hamur: { adet: 20, tl: 20, gr: 5, dayan: 0.6, not: 'Ucuz. Kefal, kupes, sarpa sever; iğnede çabuk dağılır.' },
  midye: { adet: 12, tl: 45, gr: 6, dayan: 0.7, not: 'Çupra ve sargozun sevdiği. Yumuşaktır, iple sarılır.' },
  karides: { adet: 12, tl: 90, gr: 8, dayan: 0.9, not: 'Her balığa gider. Haramiler de sever.' },
  sardalya: { adet: 10, tl: 40, gr: 12, dayan: 0.8, not: 'Yağlıdır, kokusu uzağa gider. Yırtıcı balığa.' },
  kurt: { adet: 8, tl: 120, gr: 3, dayan: 1, not: 'Mırmır, karagöz, lidaki. Suda kıpırdar.' },
  sulunez: { adet: 10, tl: 120, gr: 8, dayan: 1.2, not: 'Çupranın gözdesi, sert ve temiz yem.' },
  yengec: { adet: 6, tl: 90, gr: 15, dayan: 2.4, not: 'Ufak balık yiyemez, iri çupra kırar. Uzun durur.' },
  kalamar: { adet: 8, tl: 60, gr: 10, dayan: 2, not: 'Serttir, iğneden kolay çıkmaz. Derin su ve iri balık.' },
  mamun: { adet: 10, tl: 100, gr: 5, dayan: 0.9, not: 'Çamurdan çıkar, canlı ve yumuşaktır. Çupra, karagöz, mırmır.' },
  cimcim: { adet: 15, tl: 60, gr: 2, dayan: 0.7, not: 'Ufak canlı karides. Mercan, sargoz, karagöz, kırma.' },
  hamsi: { adet: 12, tl: 35, gr: 9, dayan: 0.7, not: 'Bütün takılır. Kolyoz, istavrit, levrek, lüfer.' },
  ahtapot: { adet: 8, tl: 100, gr: 12, dayan: 2.8, not: 'Çok serttir, ufak balık koparamaz. Sinarit, fangri, iri mercan.' },
  tuy: { adet: 2, tl: 60, sahte: 1, not: 'Çapari takımı. Sürüye denk gelince üçer beşer.' },
  silikon: { adet: 4, tl: 110, sahte: 1, not: 'Hafif silikon: levrek, iskorpit, istavrit.' },
  kasik: { adet: 1, tl: 140, sahte: 1, not: 'Parlar, döner. Lüfer, palamut, levrek.' },
  zoka: { adet: 1, tl: 170, sahte: 1, not: 'Karanlıkta ışıldayan sahte karides, ucu taç iğneli. Gece kalamarı için at-çek takımına.' },
  jig: { adet: 1, tl: 190, sahte: 1, not: 'Metal balık. Derinde akya, avcı, sinarit.' },
  rapala: { adet: 1, tl: 260, sahte: 1, not: 'Sahte balık. Levrek ve lüferin peşine düştüğü.' },
};
// boy: küçük, orta, iri · tazelik: yemcinin tezgâhı. Fiyat ikisine göre değişir (sahte yemde ikisi de yok)
export const YEM_BOY_TL = [0.7, 1, 1.5];
export const YEM_TAZE = [['Bu sabahki', 100, 1], ['Dünkü', 70, 0.65], ['Bayat', 45, 0.4]];
export const yemFiyat = (k, boy = 1, taze = 0) => { const p = YEM_PAKET[k]; return p.sahte ? p.tl : Math.max(5, Math.round(p.tl * YEM_BOY_TL[boy] * YEM_TAZE[taze][2] / 5) * 5); };
// tazelik kaybı: yüzde / oyun saati (15 gerçek dakika). Canlı kurt ve yengeç ağır, sardalya çabuk bozulur; buzlu kutuda üçte bire iner
export const YEM_KAYIP = { kurt: 3, mamun: 4, cimcim: 5, hamsi: 8, ahtapot: 3, karides: 6, midye: 4, sulunez: 4, yengec: 3, hamur: 2, sardalya: 8, kalamar: 5 };
// tazelik → balığın iştahı
export const tazeEtki = (s) => (s >= 80 ? 1 : s >= 50 ? 0.75 + (s - 50) / 30 * 0.25 : s >= 20 ? 0.45 + (s - 20) / 30 * 0.3 : 0.3 + s / 20 * 0.15);
export const tazeAd = (s) => (s >= 80 ? 'taze' : s >= 50 ? 'dünkü' : s >= 25 ? 'bayat' : 'kokmuş');
export const YEM_BASLA = { karides: 12, hamur: 20 };
export const YEM_EN_COK = 200;
// mağazada seviye ister: az bulunan, güçlü ürünler
export const KILIT = { 'kamis.jig': 4, 'kamis.sam30': 5, 'kamis.dipkarbon': 5, 'kamis.agir': 5, 'kamis.diputun': 6, 'kamis.spinust': 7, 'kamis.lrfust': 7, 'kamis.jigyavas': 8, 'makine.buyuk': 3, 'makine.m8000': 6, 'makine.m10000': 8, 'misina.kalin': 3, 'misina.jig': 5, 'kamis.spectra': 4, 'kamis.catbot': 3, 'makine.ninja40': 3, 'makine.battle60': 4, 'makine.battle80': 5, 'misina.jb18': 2, 'misina.jb24': 4, 'takim.atcek': 3, 'kostek.kalin60': 4, 'kostek.kalin80': 6, 'giysi.dis2': 3, 'giysi.ayak5': 3, 'giysi.gozluk4': 3, 'giysi.saat1': 2, 'giysi.saat2': 4, 'giysi.saat3': 6 };
KILIT['alet.sukam'] = 4;
export const kilit = (tablo, id) => KILIT[tablo + '.' + id] ?? 1;
