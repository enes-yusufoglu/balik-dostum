// Kaptan seni hatırlar: kaçırdığın iri balık, rekorun, son gelişin, yarışman, elinin gittiği yem, yanındaki arkadaşın. Yalnız bu cihazda, kişinin kendi profilinde durur.
import { kayit } from './kayit.js';
import { TURLER, YEMLER } from './turler.js';
import { SOZ, kayitsiz } from './kaptansoz.js';

const AD = () => 'balikdostum.hatira.' + (kayit.id ?? ''), GUN = 864e5, gunNo = (t) => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / GUN);
// {b}: balığın ya da yemin adı. Ek almadan geçer, böylece her ada uyar; her cümlenin değişmez bir kimliği vardır, sonradan seslendirilebilir
const S = {
  dun: ['Dün de burdaydın, bugün de. Deniz seni bağladı gari.', 'Gene geldin ha? İyi ettin, iki kişi olunca çay daha tatlı.'],
  ayni: ['Gittin gittin geri geldin. Karada duramıyon sen de benim gibi.', 'Hah, geldin gene. Yerin soğumadıydı daha.'],
  ozledi: ['Nerelerdeydin sen? Kaç gündür yolunu gözleyip duruyom.', 'Oo, sen buraları bilir miydin? Unuttun sandım bizi.', 'Kaç gündür yoktun. Balık da sordu seni, ben de sordum.'],
  uzun: ['Vay vay vay! Seni gören gözlere bayram. Aylar oldu len!', 'Ben seni karaya yerleşti sandıydım. Hoş geldin evlat, hoş geldin.'],
  kacan: ['Geçen kaçırdığın o {b} va ya, hâlâ aklımda benim.', 'Şu senin kaçan {b} nerdedir şimdi? Bizi anlatıp gülüyodur.', 'O {b} gitti diye üzülme. Deniz borcunu öder, bekle hele.'],
  yer: ['Hatırladın mı burayı? Kocaman {b} burda gittiydi elinden.', 'Tam burdaydı o {b}. Bu sefer acele etme, bırak iyice yutsun.'],
  kapandi: ['{b} dediğin böyle alınır! Geçen kaçanın hesabı kapandı gari.', 'Bak, gelip teslim oldu. Kaçan {b} aklımızda kalmaz artık.'],
  rekor: ['Senin o koca {b} va ya, kahvede hâlâ onu anlatıyom.', 'O {b} gibisi zor gelir. Gelirse de gene sana gelir.'],
  yar1: ['Geçen yarışmada birinci oldun, havandan geçilmiyo.', 'Birinci çıktın diye yem kutusunu bana taşıtma ha!'],
  yar2: ['Geçen yarışmada kıl payı kaçırdın birinciliği. Bu sefer senin.', 'Kürsüye çıktın ya, az şey mi? Bi basamak kaldı.'],
  yarson: ['Geçen yarışmayı dert etme. Ben ilkinde çizme tuttuydum.', 'Yarışmada olmadı ama elin düzeliyo, görüyom ben.'],
  yem: ['Senin elin hep {b} kutusuna gidiyo. Bildiğin var belli.', 'Gene mi {b}? Tutan yem değişmez derler, haklısın.'],
  ark: ['Geçen sefer arkadaşın da vardı. Nerde o, küstünüz mü yoksa?', 'Bugün yalnızsın. Olsun, denizde yalnızlık da güzeldir.'],
  bitkin: ['Geçen sefer yorgunluktan kolun kalkmadıydı. Otur da tut, acele yok.', 'Kendini harap etme gene. Balık kaçmıyo, sen dinlen.'],
};
const kisa = (t) => (TURLER[t]?.ad ?? YEMLER[t] ?? '').replace(/ \(.*|^Ayıklanmış | fileto$/g, '').replace(/^k/, 'K'), kucuk = (s) => s.toLocaleLowerCase('tr'), buyuk = (s) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
// kimlik: hat_<konu><sıra>[_<tür>]
function soz(konu, i, tur) { const id = 'hat_' + konu + i + (tur ? '_' + tur : ''); if (!SOZ[id]) { const ad = tur && kisa(tur); if (tur && !ad) return null; SOZ[id] = buyuk(S[konu][i].replaceAll('{b}', kucuk(ad || ''))); kayitsiz.add(id); } return id; }
export const hatiraSozleri = S;

let kim = null, h = null, simdi = () => Date.now();
const oku = () => { if (kim === kayit.id && h) return h; kim = kayit.id; try { h = JSON.parse(localStorage.getItem(AD())); } catch { h = null; } if (!h || typeof h !== 'object' || Array.isArray(h)) h = {}; for (const k of ['yem', 'dendi']) if (!h[k] || typeof h[k] !== 'object') h[k] = {}; return h; };
const yaz = () => { try { localStorage.setItem(AD(), JSON.stringify(h)); } catch { /* yer yok: hatıra şart değil */ } };
let kapanan = null;
export const hatirla = {
  kacan(b, mera) { if (!b || !(b.kilo >= 0.8) || !TURLER[b.id]) return; const v = oku(); if (v.kacan && !v.kacan.k && v.kacan.kg > b.kilo && simdi() - v.kacan.t < 7 * GUN) return; v.kacan = { b: b.id, kg: Math.round(b.kilo * 100) / 100, m: mera, t: simdi() }; yaz(); },
  tutulan(b, yem, rekor) {
    if (!b || !TURLER[b.id]) return; const v = oku();
    if (yem && YEMLER[yem]) { v.yem[yem] = (v.yem[yem] ?? 0) + 1; if (v.yem[yem] > 60) for (const k in v.yem) v.yem[k] = v.yem[k] >> 1; }
    if (v.kacan && !v.kacan.k && v.kacan.b === b.id && b.kilo >= v.kacan.kg * 0.6) { v.kacan.k = 1; kapanan = b.id; }
    if (b.kilo >= 0.8 && (rekor || !v.rekor) && !(v.rekor?.kg > b.kilo)) v.rekor = { b: b.id, kg: Math.round(b.kilo * 100) / 100, t: simdi() };
    yaz();
  },
  yarisma(sira) { oku().yar = { s: sira, t: simdi() }; yaz(); },
};

export function hatiraKur({ soyle }) {
  let sure = 25, basla = null, gelis = null, geldi = null, arkVar = false, yazSn = 60, kapanT = 0;
  // aynı hatıra üç günde bir açılır
  const dene = (konu, tur, ara = 3) => { const v = oku(), t = simdi(); if (t - (v.dendi[konu] ?? 0) < ara * GUN) return false; const n = S[konu].length, i0 = Math.floor(Math.random() * n); for (let j = 0; j < n; j++) { const id = soz(konu, (i0 + j) % n, tur); if (id && soyle(id)) { v.dendi[konu] = t; yaz(); return true; } } return false; };
  const adaylar = (d) => {
    const v = oku(), t = simdi(), l = [], eski = (x, g = 60) => x && x.t < basla && t - x.t < g * GUN;
    if (eski(v.kacan) && !v.kacan.k) l.push(d.mera === v.kacan.m ? ['yer', v.kacan.b] : ['kacan', v.kacan.b]);
    if (eski(v.rekor)) l.push(['rekor', v.rekor.b, 7]);
    if (eski(v.yar, 10)) l.push([v.yar.s === 1 ? 'yar1' : v.yar.s <= 3 ? 'yar2' : 'yarson', null, 5]);
    const top = Object.values(v.yem).reduce((a, b) => a + b, 0), en = Object.entries(v.yem).sort((a, b) => b[1] - a[1])[0]; if (en && top >= 15 && en[1] > top * 0.6 && d.yem === en[0]) l.push(['yem', en[0], 10]);
    if (gelis?.ark && !d.kisi) l.push(['ark', null, 5]);
    if (gelis?.bitkin && d.enerji < 60) l.push(['bitkin', null, 5]);
    return l;
  };
  return {
    // d: { hal, mera, yem, kisi: başka oyuncu sayısı, enerji: 0-100, uygun }
    guncelle(dt, d) {
      if (basla == null || kim !== kayit.id) { const v = oku(); basla = simdi(); gelis = v.gelis ?? null; geldi = null; arkVar = false; sure = 25; if (gelis) { const g = gunNo(basla) - gunNo(gelis.t); geldi = g >= 45 ? 'uzun' : g >= 3 ? 'ozledi' : g === 1 ? 'dun' : g === 0 && basla - gelis.t > 36e5 ? 'ayni' : null; } }
      if (d.kisi) arkVar = true;
      if ((yazSn -= dt) < 0) { yazSn = 60; const v = oku(); v.gelis = { t: simdi(), ark: arkVar ? 1 : 0, bitkin: d.enerji < 12 || v.gelis?.t > basla && v.gelis.bitkin ? 1 : 0 }; yaz(); }
      if (kapanan) { kapanT += dt; if (kapanT > 5 && (kapanT % 2) < dt && d.uygun && dene('kapandi', kapanan, 0) || kapanT > 60) { kapanan = null; kapanT = 0; } } // kaptan meşgulse bir dakika kollar
      if ((sure -= dt) > 0) return; sure = 12; if (!d.uygun || !['hazir', 'bekle'].includes(d.hal)) return;
      if (geldi) { if (simdi() - basla > 4 * 6e4) geldi = null; else if (dene(geldi, null, 0.5)) { geldi = null; sure = 240; } return; }
      const l = adaylar(d); if (!l.length) return; const [k, b, g] = l[Math.floor(Math.random() * l.length)]; if (dene(k, b, g)) sure = 300 + Math.random() * 300;
    },
  };
}
