// Kaptan sana nasıl seslenir: Ayarlar > Profil > Hitap şekli. Boşsa adınla seslenir. Yalnız bu cihazda, kişinin kendi profilinde durur.
// Sözler o anki duruma göre seçilir: iğnedeki yem, yem kutusu, kova, hava, kılık, yorgunluk, saat.
import { kayit } from './kayit.js';
import { YEMLER } from './turler.js';
import { SOZ, kayitsiz } from './kaptansoz.js';
import { gorunum, coz } from './gorunum.js';

const AD = () => 'balikdostum.hitap.' + (kayit.id ?? '');
const duzelt = (s) => String(s ?? '').normalize('NFC').replace(/[^\p{L} ]/gu, '').replace(/ +/g, ' ').trim().slice(0, 16).trim();
export const hitapAl = () => { try { return duzelt(localStorage.getItem(AD())); } catch { return ''; } };
export const hitapYaz = (s) => { const v = duzelt(s); try { if (v) localStorage.setItem(AD(), v); else localStorage.removeItem(AD()); } catch { return 'Bu cihazda saklanamadı.'; } return ''; };
const ilkAd = () => { const a = duzelt(kayit.ad).split(' ')[0] || duzelt(kayit.kisa); return a ? a.charAt(0).toLocaleUpperCase('tr') + a.slice(1).toLocaleLowerCase('tr') : ''; };
export const hitap = () => hitapAl() || ilkAd() || 'evlat';

// {h}: hitap, {y}: yemin adı. Ek almadan geçerler, her ada uyar
const S = {
  bitti: ['{h}, yem kutusu boşaldı haberin olsun. Boş iğneyle balık değil laf tutarız.', 'Kutuda yem kalmadı {h}. Balığa rica mı edecen şimdi?', 'Yem bitti {h}. İskeleye bi uğrayalım, yoksa balık bize darılır.'],
  azaldi: ['{h}, {y} azaldı. İdareli tak, akşama kalsın.', 'Bak {h}, kutunun dibi göründü. Büyük balığa sakla iyisini.', 'Yem suyunu çekiyo {h}. Her vurana vermeyelim gari.'],
  bayat: ['{h}, o yemin rengi gitmiş. Tazesini tak, balık da insan gibi, tazeyi sever.', 'İğnedeki yem yorulmuş {h}. Bi değiştir de gör farkı.', 'O yemi ben olsam yemem {h}. Balık hiç yemez.'],
  bol: ['Kutu dolu maşallah {h}. Bununla akşamı ederiz.', '{h}, yem bol. Üç beş tanesini suya at, dostlarımız kokuyu alsın.'],
  bekliyor: ['Sabır {h}. Deniz acele edeni sevmez.', '{h}, kıpırdatma bi süre. Aşağıda bakıyolardır şimdi.', 'Vurmuyo mu {h}? Yemi bi tazele, bi de öyle bak.', 'Ses yok ha {h}. Bulucuya bi göz at, sürü orta suda gezer bazen.', '{h}, ben bi keresinde üç saat bekledim. Dördüncüde de bekledim.'],
  ilk: ['Kova daha boş {h}. Siftah senden, bereketi denizden.', '{h}, ilk balık nazlı olur. Alışınca susturamazsın.'],
  dolu: ['Kova ağırlaşmış {h}. Eve elin boş dönmüyon bugün.', 'Maşallah {h}, kova doluyo. Komşulara da düşer.', '{h}, bu gidişle tekne batacak. Şaka şaka, tut sen.'],
  yagmurlu: ['{h}, ıslanıyon öyle. Yağmurluğun yoksa altına gel tentenin.', 'Yağmurda tişörtle durulur mu {h}? Balıktan çok sen ıslanıyon.'],
  yagmurluk: ['Yağmurluğu giymişin {h}, akıllı işi bu.', '{h}, yağmurluk yakışmış. Şimdi yağsın da boşa gitmesin.'],
  gunes: ['Tepede güneş var {h}. Başına bi şey tak, beynin pişmesin.', '{h}, şapkasız durma. Benimkini isteme ama, o uğurlu.'],
  hasir: ['Hasır şapka yakışmış {h}. Balık da serinler gölgende.', '{h}, o hasırı nerden aldın? Benimki yirmi yıllık, hâlâ gözüm seninkinde.'],
  gozluk: ['Gözlük havalı {h}. Balık seni artist sanacak.', 'O gözlükle suyun altını görüyon mu {h}? Görürsen bana da söyle.'],
  yalin: ['Yalınayak mısın {h}? Yere iğne düşerse ikimiz de zıplarız.', '{h}, terlik de olsa giy. Güverte ıslakken kaydırır.'],
  gece: ['Gece denizi başkadır {h}. Az konuş, çok dinle.', '{h}, geceyi sevdin sen. Ben de severim, karışan olmaz.'],
  sabah: ['Günaydın {h}. Çayı koydum, oltayı sen koy.', 'Erken kalkan yol alır {h}, biz balık alalım.'],
  aksam: ['{h}, şu renge bak hele. Bunu görmeye bile değer.', 'Güneş iniyo {h}. Balığın sofraya oturduğu vakit bu.'],
  yorgun: ['Omuzların düştü {h}. Otur bi soluklan, balık kaçmıyo.', '{h}, bi şeyler ye de gel. Aç kolla kamış kalkmaz.'],
  ruzgarli: ['{h}, rüzgâr misinayı alıp gidiyo. Kurşunu bi boy büyüt istersen.', 'Tutun {h}, tekne oynuyo. Dans etmiyoz, düşme yeter.'],
  hal: ['Nasıl gidiyo {h}?', 'İyi misin {h}? Bi ihtiyacın olursa burdayım.', '{h}, sen varken tekne şenleniyo. Lafımı şımarma diye geç söylüyom.', 'Bi fıkra vardı {h}, balıkla ilgili. Unuttum, o da kaçtı.', '{h}, sana bi sır: balık en çok bakmadığın an vurur.', 'Biliyon mu {h}, dün bi balık bana bakıp başını salladı. Haklıydı.'],
};
export const hitapSozleri = S;
const buyuk = (s) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
const yemAdi = (k) => (YEMLER[k] ?? 'yem').replace(/ \(.*|^Ayıklanmış | fileto$/g, '').toLocaleLowerCase('tr');
function soz(konu, i, yem) { const id = 'hit_' + konu + i; SOZ[id] = buyuk(S[konu][i].replaceAll('{h}', hitap()).replaceAll('{y}', yemAdi(yem))); kayitsiz.add(id); return id; }

export function hitapKur({ soyle }) {
  let sure = 70 + Math.random() * 60, bekle = 0; const son = new Map(); let an = 0;
  // d: { hal, yem, yemSay, taze, takili, kova, yagmur, ruzgar, bulut, enerji, vakit, icerde, uygun }
  const adaylar = (d) => {
    const g = coz(gorunum.kod || ''), l = [], ek = (k, w) => { if (an - (son.get(k) ?? -1e9) > 1500) l.push([k, w]); };
    if (d.yemSay === 0 && !d.takili) ek('bitti', 9); else if (d.yemSay > 0 && d.yemSay <= 4) ek('azaldi', 5); else if (d.yemSay > 40) ek('bol', 1);
    if (d.takili && d.taze < 45) ek('bayat', 6);
    if (bekle > 90) ek('bekliyor', 4);
    if (d.kova === 0) ek('ilk', 1.5); else if (d.kova >= 12) ek('dolu', 2);
    const yagmurluk = g.dis === 3 || g.dis === 2;
    if (d.yagmur > 0.25 && !d.icerde) ek(yagmurluk ? 'yagmurluk' : 'yagmurlu', 4);
    if (d.vakit === 'gunduz' && d.bulut < 0.4 && !d.yagmur && !d.icerde) { if (!g.bas) ek('gunes', 1.5); if (g.bas === 2) ek('hasir', 1.5); }
    if (d.vakit !== 'gece' && [1, 3, 4].includes(g.gozluk)) ek('gozluk', 1.2);
    if (g.ayak === 2) ek('yalin', 1.5);
    if (d.vakit === 'gece') ek('gece', 1.2); else if (d.vakit === 'sabah') ek('sabah', 1.5); else if (d.vakit === 'batim') ek('aksam', 1.8);
    if (d.enerji < 25) ek('yorgun', 5);
    if (d.ruzgar > 0.7) ek('ruzgarli', 2);
    ek('hal', 1.5);
    return l;
  };
  return { get bekle() { return bekle; }, guncelle(dt, d) {
    an += dt; bekle = d.hal === 'bekle' ? bekle + dt : 0;
    if ((sure -= dt) > 0) return; sure = 9; if (!d.uygun || !['hazir', 'bekle'].includes(d.hal)) return;
    const l = adaylar(d); let r = Math.random() * l.reduce((t, x) => t + x[1], 0); const k = l.find((x) => (r -= x[1]) <= 0)?.[0]; if (!k) return;
    const n = S[k].length, i0 = Math.floor(Math.random() * n); for (let j = 0; j < n; j++) if (soyle(soz(k, (i0 + j) % n, d.yem))) { son.set(k, an); sure = 200 + Math.random() * 200; return; }
  } };
}
