// Skor paneli: hangi satırların görüneceği ve yeri Ayarlar'dan seçilir; tıklayınca katlanır.
import { ayar, sakla } from './ayar.js';
import { kayit } from './kayit.js';
import { simge } from './simge.js';

export const SATIRLAR = { // v(o, d): o kayıt özeti, d oyunun anlık değerleri; boş dönerse satır çizilmez
  adet: { ad: 'Bugünkü adet', s: 'balik', not: 'Gece yarısı sıfırlanır.', v: (o) => `<b>${o.bugunAdet}</b><small>bugün</small>` },
  kilo: { ad: 'Bugünkü kilo', s: 'kepce', v: (o) => `<b>${o.bugunKg.toFixed(1)}</b><small>kg</small>` },
  buyuk: { ad: 'En büyük balık', s: 'kupa', v: (o) => `<b>${o.buyuk.toFixed(1)}</b><small>kg en büyük</small>` },
  puan: { ad: 'Puan', s: 'makara', not: 'Kilo ve türün zorluğu; ilk kez tuttuğun tür +25. Zorluk ayarı arttıkça puan da artar.', v: (o) => `<b>${o.puan}</b><small>puan</small>` },
  toplam: { ad: 'Toplam', s: 'kitap', not: 'Başladığından beri tuttukların.', v: (o) => `<b>${o.adet}</b><small>balık · ${o.kg.toFixed(1)} kg toplam</small>` },
  sira: { ad: 'Teknedeki sıram', s: 'dumen', not: 'Bugünkü kiloya göre. Yalnızken görünmez.', v: (o, d) => { const s = d.siram(o.bugunKg); return s && `<b>${s.no}.</b><small>/ ${s.kisi} kişi</small>`; } },
  kova: { ad: 'Yemleme kovası', s: 'kova', not: 'Kalan yemleme hakkın ve suya astığın torba.', v: (o, d) => `<b>${(d.kova * 0.125).toFixed(1).replace('.', ',')}</b><small>kg yem${d.torba ? ` · torba %${d.torba}` : ''}</small>` },
};
export const GORUNUM = { Sade: ['adet', 'kilo'], Tam: Object.keys(SATIRLAR), Gizli: [] };

const acikSatir = () => (Array.isArray(ayar.skor) ? ayar.skor : GORUNUM.Sade);
export const satirAcik = (k) => acikSatir().includes(k);
export const gorunum = () => Object.keys(GORUNUM).find((g) => GORUNUM[g].join() === Object.keys(SATIRLAR).filter(satirAcik).join()) ?? 'Özel';
export const gorunumSec = (g) => { ayar.skor = [...GORUNUM[g]]; ayar.skorKat = 0; sakla(); };
export const satirSec = (k, v) => { ayar.skor = Object.keys(SATIRLAR).filter((x) => (x === k ? v : satirAcik(x))); sakla(); };
export function skorSirala() { const l = Object.keys(GORUNUM), g = l[(l.indexOf(gorunum()) + 1) % l.length]; gorunumSec(g); return g; }

const kok = document.getElementById('skor'), sol = document.getElementById('sol');
export function skorYerlestir() {
  const sag = ayar.skorYer === 'sag' && !document.body.classList.contains('dokun');
  kok.classList.toggle('sag', sag);
  if (sag) document.body.append(kok); else sol.prepend(kok);
}
skorYerlestir();
kok.title = 'Katla / aç';
kok.onclick = () => { ayar.skorKat = ayar.skorKat ? 0 : 1; sakla(); };

const TEL_ENCOK = 4; // telefonda dörtten çok satır kişi listesini çubuğun üstüne iter
let onceki = null, telMi = null;
export function skorCiz(d) {
  const tel = document.body.classList.contains('dokun');
  if (tel !== telMi) { telMi = tel; skorYerlestir(); }
  const o = kayit.ozet(), l = [];
  for (const k of acikSatir()) { const s = SATIRLAR[k], h = s?.v(o, d); if (h) l.push(`<span>${simge(s.s)}${h}</span>`); if (l.length >= (ayar.skorKat ? 1 : tel ? TEL_ENCOK : 9)) break; }
  const html = l.join('');
  if (html === onceki) return;
  onceki = html; kok.hidden = !l.length; kok.innerHTML = html;
  kok.style.setProperty('--s', l.length <= 2 ? l.length || 1 : l.length === 3 ? 3 : 2);
}
