// Adım adım kol ayarı: yönleri ve eşikleri tahmin etmek yerine oyuncunun hareketinden ölçer.
import { kol, tetik } from './dualsense.js';

const VARSAYILAN = {
  gxIsaret: 1, gyIsaret: 1, gzIsaret: 1, yonEgim: 1, yonYatis: 1, sifirEgim: 0, sifirYatis: 0,
  atisEsik: 200, atisTam: 700, cekEsik: 200, titresim: 1, hassas: 1, tetik: 1, zorluk: 1,
};
function oku() {
  try { return { ...VARSAYILAN, ...JSON.parse(localStorage.getItem('balik-ayar')) }; } catch { return { ...VARSAYILAN }; }
}
export const ayar = oku();
export const sakla = () => { try { localStorage.setItem('balik-ayar', JSON.stringify(ayar)); } catch { /* yer yok: bu oturumda geçerli kalır */ } };

export const ivmeEgim = (v) => Math.atan2(-v.az, v.ay) * 180 / Math.PI;
export const ivmeYatis = (v) => Math.atan2(-v.ax, v.ay) * 180 / Math.PI;

const $ = (id) => document.getElementById(id);
const ADIMLAR = [
  { baslik: '1/6 · Sabit tut', metin: 'Kolu iki elle, düz ve ışık çubuğu ekrana bakacak şekilde tut. Kıpırdatma.' },
  { baslik: '2/6 · Sağa yatır', metin: 'Kolu direksiyon gibi SAĞA yatır, öyle tutarken ✕ tuşuna bas.' },
  { baslik: '3/6 · Ucunu kaldır', metin: 'Kolu düzelt, sonra ışık çubuklu ucu YUKARI kaldır, öyle tutarken ✕ tuşuna bas.' },
  { baslik: '4/6 · Olta at (3 kez)', metin: 'Olta atar gibi geriye kaldırıp ileri savur. Rahat ettiğin güçte yap.' },
  { baslik: '5/6 · Yemi vurduğunda çek (3 kez)', metin: 'Balık vurmuş gibi kolu hızla yukarı çek.' },
  { baslik: '6/6 · Titreşim ve hassasiyet', metin: 'R2: titreşimi dene. ✕: kaydet ve oyuna dön.' },
];

let adim = -1, t = 0, onceki = 0, toplam = 0, taslak, sapma, ornekler, vuruslar, tepe, carpiydi = true, r2ydi = false, not = '';
export const ayarAcik = () => adim >= 0;

export function ayarBaslat() {
  adim = 0; taslak = { ...ayar }; sapma = { gx: 0, gz: 0 }; carpiydi = true; not = '';
  adimaGec(0);
  $('ayar').hidden = false;
}
export function ayarKapat() {
  adim = -1;
  $('ayar').hidden = true;
  kol.sustur();
}
function adimaGec(n) {
  adim = n; t = 0; toplam = 0; ornekler = []; vuruslar = []; tepe = 0; not = '';
  $('ayarBaslik').textContent = ADIMLAR[n].baslik;
  $('ayarMetin').textContent = ADIMLAR[n].metin;
  $('ayarSon').hidden = n !== 5;
  if (n === 5) { $('titresim').value = taslak.titresim; $('hassas').value = taslak.hassas; }
}
function kaydet() {
  taslak.titresim = Number($('titresim').value);
  taslak.hassas = Number($('hassas').value);
  Object.assign(ayar, taslak);
  sakla();
  ayarKapat();
}
function dene() { // kısa titreşim + tetik denemesi
  const g = Number($('titresim').value);
  Object.assign(kol.cikis, { solMotor: Math.min(1, 0.7 * g), sagMotor: Math.min(1, 0.7 * g), sag: tetik.direnc(20, Math.min(255, 180 * g)) });
  kol.gonder();
  setTimeout(() => { kol.sustur(); }, 400);
}
$('ayarKapat').onclick = ayarKapat;
$('ayarKaydet').onclick = kaydet;
$('ayarDene').onclick = dene;
$('ayarSifirla').onclick = () => { taslak = { ...VARSAYILAN }; kaydet(); };
addEventListener('keydown', (e) => { if (ayarAcik() && e.code === 'Escape') ayarKapat(); });

export function ayarGuncelle(dt) {
  if (!ayarAcik()) return;
  const v = kol.bagli ? kol.veri : null;
  if (kol.yalin) { $('ayarDurum').textContent = 'Bu kolda hareket algılayıcı yok, ayar gerekmez. R2: tut, bırak: at. R1 ya da sağ çubuk: kamış. (○: kapat)'; return; }
  if (!v) { $('ayarDurum').textContent = 'Kol bağlı değil. Önce "Kolu bağla"ya bas. (Esc: kapat)'; return; }
  const sure = onceki ? Math.min((v.zaman - onceki) / 1000, 0.05) : dt;
  onceki = v.zaman;
  const carpi = v.carpi && !carpiydi;
  carpiydi = v.carpi;
  t += dt;
  const gx = v.gx - sapma.gx, gz = v.gz - sapma.gz;
  // yukarı hareket her zaman artı olsun
  const hiz = gx * taslak.gxIsaret * taslak.yonEgim;
  let durum = '';

  if (adim === 0) {
    const sakin = Math.hypot(v.gx, v.gy, v.gz) < 8 && Math.abs(Math.hypot(v.ax, v.ay, v.az) - 1) < 0.1;
    if (!sakin) { t = 0; ornekler = []; durum = 'Hareket var, sabit tut…'; }
    else { ornekler.push([v.gx, v.gz, ivmeEgim(v), ivmeYatis(v)]); durum = `Ölçüyorum… ${Math.max(0, 2 - t).toFixed(1)} sn`; }
    if (t >= 2) {
      const ort = (i) => ornekler.reduce((a, o) => a + o[i], 0) / ornekler.length;
      sapma = { gx: ort(0), gz: ort(1) };
      taslak.sifirEgim = ort(2); taslak.sifirYatis = ort(3);
      adimaGec(1);
    }
  } else if (adim === 1 || adim === 2) {
    const yatis = adim === 1;
    toplam += (yatis ? gz : gx) * sure;
    const fark = yatis ? ivmeYatis(v) - taslak.sifirYatis : ivmeEgim(v) - taslak.sifirEgim;
    durum = `Açı: ${Math.abs(fark).toFixed(0)}°  ${not}`;
    if (carpi) {
      if (Math.abs(fark) < 15) not = 'Az oldu, biraz daha çevirip tekrar ✕.';
      else {
        const tutarli = Math.abs(toplam) > 5 ? Math.sign(toplam) * Math.sign(fark) : 0;
        if (yatis) { taslak.yonYatis = Math.sign(fark); if (tutarli) taslak.gzIsaret = -tutarli; }
        else { taslak.yonEgim = Math.sign(fark); if (tutarli) taslak.gxIsaret = tutarli; }
        adimaGec(adim + 1);
      }
    }
  } else if (adim === 3 || adim === 4) {
    const h = adim === 3 ? -hiz : hiz;
    if (h > 120) tepe = Math.max(tepe, h);
    else if (tepe && h < 50) {
      vuruslar.push(tepe); tepe = 0; t = 0;
      Object.assign(kol.cikis, { solMotor: 0.5, sagMotor: 0.5 }); kol.gonder();
      setTimeout(() => kol.sustur(), 120);
    }
    durum = `Algılanan: ${vuruslar.length}/3  ${vuruslar.map((x) => x.toFixed(0)).join(' · ')}`;
    if (vuruslar.length >= 3 && t > 0.4) {
      const az = Math.min(...vuruslar), cok = Math.max(...vuruslar);
      if (adim === 3) {
        taslak.atisEsik = Math.max(110, Math.min(350, az * 0.55));
        taslak.atisTam = Math.max(taslak.atisEsik + 200, cok * 1.15);
      } else taslak.cekEsik = Math.max(100, Math.min(350, az * 0.6));
      adimaGec(adim + 1);
    }
  } else {
    const r2 = v.r2 > 0.6;
    if (r2 && !r2ydi) dene();
    r2ydi = r2;
  }
  $('ayarDurum').textContent = durum;
}
