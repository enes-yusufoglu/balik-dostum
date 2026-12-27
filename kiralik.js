// Kiralık tekneler: hangi tekneyle çıkılacağı bütün oda için ortaktır, son kiralanan geçerlidir. Süre dolunca Osman Kaptan'ın kendi teknesine dönülür.
export const TEKNELER = {
  osman: { ad: 'Osman Kaptan', yazi: 'OSMAN KAPTAN', tl: 0, sev: 1, hiz: 1, sal: 1, ses: 1, bereket: 1, not: 'Kaptanın emektarı. Kirası yok.', arti: 'Bedava, dengeli', eksi: 'Özel bir üstünlüğü yok', renk: null },
  taka: { ad: 'Karadeniz takası', yazi: 'HAMSİ KIZI', tl: 200, sev: 2, hiz: 0.75, sal: 0.5, ses: 0.8, bereket: 1, not: 'Ağır ahşap gövde, deniz bozunca bile oturaklı.', arti: 'Az sallanır, balığı ürkütmez', eksi: 'Yavaş', renk: ['#1f6fa8', '#b3322a'] },
  surat: { ad: 'Fiber sürat teknesi', yazi: 'POYRAZ', tl: 450, sev: 4, hiz: 1.55, sal: 1.3, ses: 1.6, bereket: 1, not: 'Uzak meraya en çabuk bununla varılır.', arti: 'Çok hızlı', eksi: 'Çok sallanır, sesi balığı kaçırır', renk: ['#d9552b', '#22303c'] },
  lamba: { ad: 'Lüks lambalı', yazi: 'YAKAMOZ', tl: 700, sev: 7, hiz: 0.9, sal: 0.85, ses: 0.9, bereket: 1.5, not: 'Gece lambası yemi, yem de balığı toplar.', arti: 'Gece daha çok balık gelir', eksi: 'Kirası yüksek, biraz ağır', renk: ['#1f7a5a', '#3a2417'] },
};
export const SURE = 3 * 3600e3; // gerçek saatle 3 saat
const AD = 'balikdostum.kira';
export function kiraKur({ gonder, bildir, uygula, benimAd }) {
  let k = 'osman', bas = 0, saat = 0;
  const gecerli = (v) => v && Object.hasOwn(TEKNELER, v.k) && Number.isFinite(v.b) && v.b <= Date.now() + 60e3 && Date.now() - v.b < SURE;
  try { const v = JSON.parse(localStorage.getItem(AD)); if (gecerli(v)) { k = v.k; bas = v.b; } } catch { /* ilk açılış */ }
  const yaz = () => { try { localStorage.setItem(AD, JSON.stringify({ k, b: bas })); } catch { /* gizli pencere */ } uygula(TEKNELER[k]); };
  return {
    get k() { return k; }, get t() { return TEKNELER[k]; }, get kalan() { return k === 'osman' ? 0 : Math.max(0, bas + SURE - Date.now()); },
    sec(y) { k = y; bas = Date.now(); yaz(); gonder({ ne: 'sefer', t: 'kira', k, b: bas }); },
    haber: () => ({ ne: 'sefer', t: 'kira', k, b: bas }),
    geldi(v, ad) { if (!gecerli(v) || v.b <= bas) return; const e = k; k = v.k; bas = v.b; yaz(); if (e !== k) bildir(`${ad ?? 'Biri'} ${TEKNELER[k].ad} kiraladı: bütün tekne onunla çıkıyor.`, 4); },
    guncelle(dt) { if ((saat -= dt) > 0) return; saat = 5; if (k !== 'osman' && Date.now() - bas > SURE) { k = 'osman'; bas = Date.now() - 1; yaz(); bildir('Kiralık teknenin süresi doldu, Osman Kaptan’ın teknesine döndük.', 4); } },
    baslat: () => uygula(TEKNELER[k]),
  };
}
