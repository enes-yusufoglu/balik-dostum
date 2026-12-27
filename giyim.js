// Giyim tezgâhı: kıyafet kabini. Fiyatlar gorunum.js'te; sahiplik takımlarla aynı defterde durur (para.js, 'giysi.ust4').
import { uygun, ALANLAR, GIYIM, coz, kodla, gorunum, eskiyeUydur, TAKIMLAR } from './gorunum.js';
import { para, tl } from './para.js';
import { kilit } from './ilerleme.js';
import { onizleme, dene, dolapOku } from './karakter.js';

export const giysiVar = (k, v) => !(GIYIM[k]?.[v] > 0) || para.sahip('giysi', k + v);
// bir kılıkta sende olmayan parçalar: [[alan, değer], …]
export const eksikler = (kod) => { const g = coz(kod); return Object.keys(GIYIM).filter((k) => !giysiVar(k, g[k])).map((k) => [k, g[k]]); };
export const giysiAdi = (k, v) => { const a = ALANLAR.find((x) => x.k === k); return a.liste[v] + ({ kupe: ' küpe', bilek: ' bileklik', saat: ' saat', gozluk: ' gözlük', boyun: '' }[k] ?? ''); };
// üstünde ne varsa senindir: dükkân açılmadan giyilenler ve ilk girişte seçilen kılık hediye
function ustundekiler() { const l = [gorunum.kod, ...dolapOku()].filter(Boolean).flatMap(eksikler).map(([k, v]) => `giysi.${k}${v}`); if (l.length) para.hediye(l); }
export function giyimBaslat() { ustundekiler(); gorunum.dinle(ustundekiler); }

// kıyafetin ava küçük katkısı: hiçbiri şart değil
const ETKI = { eldiven1: 'Sarması %5 hızlı', ayak1: 'Güvertede %8 hızlı', ayak5: 'Güvertede %8 hızlı', dis2: 'Yağmurda av artar', dis3: 'Yağmurda av artar', gozluk1: 'Gündüz av %5 artar', gozluk3: 'Gündüz av %5 artar', gozluk4: 'Gündüz av %5 artar' };
let etK = null, etki = null;
export function giysiEtki() {
  const k = gorunum.kod; if (etki && k === etK) return etki; etK = k; const g = k ? coz(k) : {};
  return (etki = { sar: g.eldiven === 1 ? 1.05 : 1, yuru: g.ayak === 1 || g.ayak === 5 ? 1.08 : 1, yagmur: g.dis === 2 || g.dis === 3 ? 0.15 : 0, gunduz: [1, 3, 4].includes(g.gozluk) ? 0.05 : 0 });
}
export const BOLUM = [['ust', 'Üst'], ['dis', 'Dış'], ['alt', 'Alt'], ['ayak', 'Ayakkabı'], ['bas', 'Başlık'], ['gozluk', 'Gözlük'], ['taki', 'Takı']];
const ALAN = { taki: ['saat', 'kolye', 'kupe', 'bilek', 'eldiven'] };

const O = (d, f, s = '#0005') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="1.2" stroke-linejoin="round"/>`, C = (d, r, w = 2) => `<path d="${d}" fill="none" stroke="${r}" stroke-width="${w}" stroke-linecap="round"/>`;
const TISORT = 'M22 8Q32 15 42 8L56 16L51 26L45 23V50H19V23L13 26L8 16Z', UZUN = 'M22 8Q32 14 42 8L53 14L58 42L51 44L45 26V50H19V26L13 44L6 42L11 14Z', PANT = 'M20 6H44L47 51H36L32 22L28 51H17Z';
const RESIM = {
  ust: [O(TISORT, '#d8dde0'), O('M22 6Q24 20 32 20T42 6H46Q44 20 47 24V50H17V24Q20 20 18 6Z', '#e9e6dd'), O(UZUN, '#4c6f8e'), O(TISORT, '#f2efe6') + C('M19 27H45M19 33H45M19 39H45M19 45H45', '#27425c', 2.6), O(UZUN, '#c9b48a') + C('M24 18V48M32 18V48M40 18V48M20 47H44', '#9c875c', 1.4), O(TISORT, '#3f7f6a') + O('M24 7L32 16L40 7L43 11L35 20H29L21 11Z', '#2f6352') + C('M32 20V28', '#eee', 1.4), O(UZUN, '#a8453a') + C('M19 27H45M19 38H45M26 14V50M38 14V50', '#2d2f3a', 1.8) + C('M32 14V50', '#f0e6d0', 1.4), O(UZUN, '#7b858c') + O('M21 9Q32 -1 43 9L38 18H26Z', '#626c73') + O('M24 34H40L43 44H21Z', '#69737a') + C('M29 18V26M35 18V26', '#f1f1f1', 1.3), O('M22 8Q32 14 42 8L53 14L58 40L51 42L45 26L49 53H15L19 26L13 42L6 40L11 14Z', '#9fb7a0') + C('M32 13V28M17 48H47', '#6f8a73', 1.4)],
  dis: ['', O('M22 6L30 16V50H17V24ZM42 6L34 16V50H47V24Z', '#7a7447') + O('M19 30H28V38H19ZM36 30H45V38H36Z', '#69633b'), O('M23 6H27V18H37V6H41V20H46V34L45 53H34L32 38L30 53H19L18 34V20H23Z', '#d9692a') + O('M26 22H38V30H26Z', '#bb551c'), O('M22 9Q32 1 42 9L53 16L58 42L51 45L46 28V52H18V28L13 45L6 42L11 16Z', '#e0b02c') + C('M32 12V52', '#a37c12', 1.8) + C('M36 22H42M36 32H42', '#a37c12'), O('M22 6L30 14V50H17V22ZM42 6L34 14V50H47V22Z', '#e0641f') + C('M17 30H47M17 40H47', '#f4e9d2', 3), O('M22 9Q32 3 42 9L53 15L58 42L51 45L46 28V49H18V28L13 45L6 42L11 15Z', '#35506b') + C('M32 9V49M19 20H45M19 30H45M19 40H45', '#22384d', 1.6), O('M23 6Q32 11 41 6L50 12L54 36L48 38L44 24L49 54H15L20 24L16 38L10 36L14 12Z', '#9a8475') + C('M32 10V54M22 30H28M36 30H42', '#6d5a4d', 1.5)],
  alt: [O('M20 6H44L48 44H36L32 22L28 44H16Z', '#7d8a5a') + C('M17 41H28M36 41H47', '#5f6b41', 1.3), O(PANT, '#54606a'), O(PANT, '#31537a') + C('M19 12H45M23 12V17H28M41 12V17H36', '#c9a45c', 1.3), O(PANT, '#2b2f36') + C('M20 10L18.5 50M44 10L45.5 50', '#e8e8e8', 2), O('M20 6H44L47 40H36L32 22L28 40H17Z', '#b39c6d'), O('M23 6H41L50 51H14Z', '#1f4e5a') + C('M27 12L23 48M32 12V49M37 12L41 48M23 9H41', '#143842', 1.4)],
  ayak: [O('M8 26L22 24L36 34L54 38Q58 44 54 46H8Z', '#e8ebec') + C('M8 46H55', '#3a4650', 3) + C('M24 28L30 32M28 26L34 32', '#c0392b', 1.6), O('M18 4H34V32L50 38Q56 42 54 48H18Z', '#2f5b47') + C('M18 48H54', '#1d3a2d', 3.4) + C('M18 9H34', '#d8b13a', 2.4), '', O('M8 42Q30 36 56 40L55 47H9Z', '#8a5a33') + C('M18 40Q22 24 32 38M36 38Q42 24 48 39', '#5d3a1e', 4), O('M8 42Q30 38 56 41L55 47H9Z', '#2f73a8') + C('M34 40Q44 24 52 40', '#e9e6dd', 5), O('M16 10H34L36 28L52 34Q57 40 55 46H16Z', '#8a5f3a') + C('M16 47H55', '#3b2816', 4) + C('M30 14H36M31 20H37M33 26H39', '#e8d9b8', 1.8)],
  bas: ['', O('M14 34Q14 12 34 12T52 34Z', '#27425c') + O('M44 34Q60 34 62 39Q50 42 40 38Z', '#1b2f42'), O('M20 32Q20 12 32 12T44 32Z', '#dcbf7c') + O('M4 36Q32 24 60 36Q32 48 4 36Z', '#e3ca8e') + C('M20 31Q32 27 44 31', '#7e2f25', 3.4), O('M14 34Q14 10 32 10T50 34Z', '#a8352c') + O('M12 32H52V42H12Z', '#8c2a22') + C('M18 33V41M24 33V41M30 33V41M36 33V41M42 33V41M48 33V41', '#0003', 1.4), O('M20 14H44L48 30H16Z', '#67663f') + O('M16 30H48L58 42H6Z', '#5a5936'), O('M12 32Q14 12 32 12T52 32Z', '#b53a30') + C('M12 32H52', '#8d2a22', 4) + O('M50 30L62 38L58 42L50 34Z', '#b53a30') + '<g fill="#fff"><circle cx="24" cy="22" r="1.6"/><circle cx="34" cy="18" r="1.6"/><circle cx="42" cy="25" r="1.6"/><circle cx="32" cy="27" r="1.6"/></g>', O('M32 5Q50 6 49 27Q48 38 54 48Q32 56 10 48Q16 38 15 27Q14 6 32 5Z', '#d9c9ae') + O('M32 13Q42 14 41 26Q39 37 32 38Q25 37 23 26Q22 14 32 13Z', '#e0b293') + C('M20 42Q32 47 44 40', '#a8946f', 1.5)],
  gozluk: ['', O('M8 22H28V34Q18 40 10 33ZM36 22H56L54 33Q46 40 36 34Z', '#16202a') + C('M28 24H36M8 22L2 20M56 22L62 20', '#16202a', 2.6), C('M10 22H28V34H10ZM36 22H54V34H36ZM28 25H36', '#5b4330', 2.4), O('M8 21H28Q28 38 17 38T8 21ZM36 21H56Q58 38 47 38T36 21Z', '#4a2c16') + C('M8 20H56M28 25Q32 22 36 25', '#d8b13a', 2), O('M4 22Q32 14 60 22Q58 36 44 36Q36 36 32 29Q28 36 20 36Q6 36 4 22Z', '#2f7fc0') + C('M4 22Q32 14 60 22', '#222', 3)],
  saat: ['', ...[['#c9ced2', '#f4f4f0'], ['#22303c', '#12385a'], ['#22262b', '#0b0d10']].map(([k, y], i) => O('M26 2H38V54H26Z', k) + (i === 2 ? `<rect x="19" y="17" width="26" height="24" rx="6" fill="${y}" stroke="#555"/>` + C('M25 33L30 27L34 31L40 23', '#4be08a', 2) : `<circle cx="32" cy="28" r="14" fill="${y}" stroke="${i ? '#d8b13a' : '#8b9196'}" stroke-width="3"/>` + C('M32 28V20M32 28L38 31', i ? '#fff' : '#333', 2)))],
  kolye: ['', C('M12 8Q14 42 32 44T52 8', '#d8b13a', 3) + '<circle cx="32" cy="46" r="4" fill="#f0cf5a"/>', C('M12 8Q14 40 32 42T52 8', '#5d3a1e', 2.4) + O('M29 41H35L34 54H30Z', '#ece4cf'), [...Array(13)].map((_, i) => { const a = Math.PI * (0.02 + i / 12.5); return `<circle cx="${32 - Math.cos(a) * 21}" cy="${10 + Math.sin(a) * 34}" r="3.6" fill="${['#2f73a8', '#e9e6dd', '#c9572f'][i % 3]}"/>`; }).join('')],
  kupe: ['', '<circle cx="32" cy="28" r="6" fill="#d8b13a" stroke="#8a6a14"/>', '<circle cx="22" cy="28" r="6" fill="#d8b13a" stroke="#8a6a14"/><circle cx="42" cy="28" r="6" fill="#d8b13a" stroke="#8a6a14"/>', '<circle cx="21" cy="28" r="9" fill="none" stroke="#d8b13a" stroke-width="3"/><circle cx="43" cy="28" r="9" fill="none" stroke="#d8b13a" stroke-width="3"/>'],
  bilek: ['', '<ellipse cx="32" cy="28" rx="20" ry="12" fill="none" stroke="#c0392b" stroke-width="4"/>' + C('M14 34Q20 40 32 40', '#f0c23a', 3), [...Array(16)].map((_, i) => `<circle cx="${32 + Math.cos(i * 0.3927) * 20}" cy="${28 + Math.sin(i * 0.3927) * 12}" r="3.8" fill="${i % 2 ? '#3f7f6a' : '#e9d9a8'}"/>`).join(''), '<ellipse cx="32" cy="28" rx="20" ry="12" fill="none" stroke="#6b4426" stroke-width="7"/>'],
  eldiven: ['', O('M20 52V32L12 24Q12 18 18 20L22 24V10Q25 6 28 10V8Q31 4 34 8V9Q37 6 40 10V13Q43 11 45 15V36L42 52Z', '#3a4650') + C('M20 44H43', '#d8692a', 3)],
};
export const giysiResim = (k, v) => `<svg viewBox="0 0 64 56" class="gr" aria-hidden="true">${RESIM[k]?.[v] || O(TISORT, '#8ba')}</svg>`;

// kabin: solda sen, sağda raf. Parçaya dokununca üstünde görürsün, ikinci dokunuş satın alır ya da giydirir
export function giyimKur({ el, ciz, sor, bitti, bildir, bagli, S, kapat }) {
  let bolum = 'ust', den = null; const kabin = el('div', { className: 'kabin' }), oniz = onizleme(kabin, () => (['bas', 'gozluk'].includes(bolum) || ['kupe', 'kolye'].includes(den?.[0]) ? 0.85 : 0));
  const simdi = () => gorunum.kod || TAKIMLAR[0][1];
  const giyilmis = (k, v) => { const g = coz(simdi()); g[k] = v; if ((k === 'alt' && g.dis === 2) || (k === 'ust' && g.dis === 3)) g.dis = 0; return kodla(eskiyeUydur(g)); };
  const goster = () => { dene(den ? giyilmis(...den) : null); oniz.goster(); };
  const giy = (k, v) => { gorunum.yaz(giyilmis(k, v)); den = null; S.secim(); };
  const f = (k, v) => GIYIM[k]?.[v] ?? 0;
  function al(k, v) {
    if (!bagli()) return bildir('Tezgâh rıhtımda: dönünce alırsın.', 3);
    const n = para.takimAl('giysi', k + v); if (n) { S.carpma(0.05); return bildir(n + '.', 2.5); }
    S.para(); giy(k, v); bitti(giysiAdi(k, v) + ' senin oldu. Güle güle giy!');
  }
  function bas(k, v) {
    const ayni = den && den[0] === k && den[1] === v;
    if (giysiVar(k, v)) { const on = coz(simdi())[k] === v; giy(k, on && ALANLAR.find((x) => x.k === k).liste[0] === 'Yok' ? 0 : v); return ciz(); } // üstündekine basınca çıkarır
    if (!ayni) { den = [k, v]; S.secim(); return ciz(); }
    const kl = kilit('giysi', k + v); if (para.seviye < kl) return bildir(`${giysiAdi(k, v)}: seviye ${kl} olunca satarlar.`, 3);
    if (para.tl < f(k, v)) return bildir(`${tl(f(k, v) - para.tl)} daha gerek.`, 2.5);
    sor('giysi', [el('div', { className: 'buyukR', innerHTML: giysiResim(k, v) }), el('h3', { textContent: giysiAdi(k, v) }), el('p', { innerHTML: `<b>${tl(f(k, v))}</b><span>Cüzdanın: ${tl(para.tl)}</span>` })], [['vazgec', 'kasa', 'Vazgeç', '', kapat], ['evet', 'para', 'Satın al ve giy', tl(f(k, v)), () => al(k, v), 'buyuk']]);
  }
  return {
    ciz(ic) {
      const g = coz(simdi()), cip = el('div', { className: 'cip alt' }), raf = el('div', { className: 'giyRaf' });
      for (const [k, ad] of BOLUM) { const b = el('button', { className: bolum === k ? 'on' : '', textContent: ad, onclick: () => { bolum = k; den = null; S.secim(); ciz(); } }); b.dataset.k = 'g' + k; cip.append(b); }
      const l = (ALAN[bolum] ?? [bolum]).flatMap((k) => { const a = ALANLAR.find((x) => x.k === k); return a.liste.map((_, v) => [k, v]).filter(([, v]) => RESIM[k][v] && uygun(k, v, g.cins)); }).sort((a, b) => f(...a) - f(...b));
      for (const [k, v] of l) {
        const var_ = giysiVar(k, v), on = g[k] === v, d = den && den[0] === k && den[1] === v, kl = kilit('giysi', k + v), kap = !var_ && para.seviye < kl;
        const b = el('button', { className: 'urun giysi' + (on && !den ? ' on' : '') + (d ? ' den' : '') + (kap ? ' kilitli' : ''), innerHTML: `${giysiResim(k, v)}<b>${giysiAdi(k, v)}</b><span class="${var_ ? 'rozet sv' : 'tl'}">${on ? (ALANLAR.find((x) => x.k === k).liste[0] === 'Yok' ? 'Üstünde · çıkar' : 'Üstünde') : var_ ? 'Sende · giy' : kap ? 'Seviye ' + kl : tl(f(k, v))}</span>${d ? '<small>Üstünde deniyorsun. Almak için bir daha seç.</small>' : ETKI[k + v] ? `<small>${ETKI[k + v]}</small>` : ''}`, onclick: () => bas(k, v) });
        b.dataset.k = 'G' + k + v; b.setAttribute('aria-disabled', !var_ && para.tl < f(k, v)); raf.append(b);
      }
      ic.append(cip, el('div', { className: 'giy' }, kabin, raf)); goster();
    },
    kapat() { if (!kabin.firstChild) return; den = null; dene(null); oniz.kapat(); },
  };
}
