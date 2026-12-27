// Oyuncu sesleri: hazır sözler (ses/p/<ses>/<söz>.mp3) söyleyenin durduğu yerden gelir. Kalınlık ve hız kişinin görünüş kodundadır, herkes aynı duyar.
import { baglam, duzeyVer } from './ses.js';
import { ayar } from './ayar.js';
import { cizim } from './simge.js';
import { coz, ALANLAR } from './gorunum.js';

// [anahtar, yazı, simge]; anahtarlar odaya gider: silinmez, değişmez, yalnız sona eklenir
export const GRUPLAR = [
  ['Balık', 'balik', [['rastgele', 'Rastgele!'], ['burada', 'Gelin gelin, burada balık var!'], ['vurdu', 'Vurdu, vurdu!'], ['guzel', 'Çok güzel balık geliyor!'], ['iri', 'Bu iri ha, valla iri!'], ['of', 'Of! Balığa bak be!'], ['kepce', 'Kepçe! Çabuk, kepçe!'], ['kacti', 'Tüh, kaçırdım!']]],
  ['Arkadaşa', 'kisi', [['masallah', 'Maşallah, maşallah!'], ['eline', 'Eline sağlık usta!'], ['gecmis', 'Geçmiş olsun, dahaki sefere.'], ['ne', 'Ne vurdu sana?'], ['yem', 'Hangi yemi taktın?'], ['dolandi', 'Eyvah, misinalar dolandı!'], ['gul', 'Ha ha ha! O da balık mı şimdi?'], ['kolay', 'Kolay gelsin!']]],
  ['Teknede', 'tekne', [['selam', 'Selam millet!'], ['cay', 'Kaptan, bir çay ver be!'], ['yok', 'Burada bir şey yok, yer mi değiştirsek?'], ['hadi', 'Hadi, gidelim!'], ['bekle', 'Az bekleyin, geliyorum.'], ['tamam', 'Tamamdır.'], ['olmaz', 'Yok, olmaz.'], ['sagol', 'Eyvallah, sağ ol.']]],
];
const YAZI = new Map(GRUPLAR.flatMap((g) => g[2]));
export const sozYazi = (id) => (typeof id === 'string' ? YAZI.get(id) : undefined);
const KLASOR = ['', 'emre', 'cemal', 'hasan', 'defne', 'elif', 'nermin'];
// görünüş kodundan ses: seçilmemişse cinsiyete ve yaşa göre; kalınlık yarım ses, hız kat
export function sesi(kod) {
  const g = coz(kod || '0'), oto = g.cins ? [5, 4, 6][g.yas] : [2, 1, 3][g.yas], al = (k) => ALANLAR.find((a) => a.k === k).liste[g[k]] || 0;
  return { klasor: KLASOR[g.ses || oto], ton: al('sesTon') * 0.8, hiz: 1 + al('sesHiz') * 0.055 };
}

const kasa = new Map();
function getir(yol) {
  if (kasa.has(yol)) return kasa.get(yol);
  const s = fetch(`./ses/p/${yol}.mp3`).then((r) => { if (!r.ok) throw new Error('ses yok: ' + yol); return r.arrayBuffer(); }).then((b) => baglam().decodeAudioData(b));
  kasa.set(yol, s); s.catch(() => kasa.delete(yol)); if (kasa.size > 40) kasa.delete(kasa.keys().next().value); return s;
}
// süreyi değiştirir, tonu korur (WSOLA): parçalar en benzedikleri yerden üst üste eklenir
export function uzat(x, k, sr) {
  if (Math.abs(k - 1) < 0.01) return x;
  const N = Math.round(sr * 0.032), H = N >> 1, ara = Math.round(sr * 0.009), n = Math.floor(x.length * k), y = new Float32Array(n + N), kis = Math.min(H, 512);
  let once = 0;
  for (let c = 0; c + N < n + N; c += H) {
    const p = Math.round(c / k); let en = p, puan = -Infinity;
    if (c) for (let d = -ara; d <= ara; d += 2) { const q = p + d; if (q < 0 || q + N >= x.length) continue; let s = 0, e = 1e-6; for (let i = 0; i < kis; i += 3) { const v = x[q + i]; s += v * (x[once + H + i] ?? 0); e += v * v; } s /= Math.sqrt(e); if (s > puan) { puan = s; en = q; } }
    for (let i = 0; i < N; i++) y[c + i] += (x[en + i] ?? 0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N));
    once = en;
  }
  for (let i = 0; i < H; i++) y[i] = x[i] ?? 0; // ilk yarıda üst üste binen yok
  return y.subarray(0, n);
}
const hazir = new Map(); // aynı söz aynı ayarla yeniden hesaplanmaz
async function sesiHazirla(id, s) {
  const a = `${s.klasor}/${id}/${s.ton}/${s.hiz}`; if (hazir.has(a)) return hazir.get(a);
  const t = await getir(`${s.klasor}/${id}`), oran = 2 ** (s.ton / 12), y = uzat(t.getChannelData(0), oran / s.hiz, t.sampleRate);
  const b = baglam().createBuffer(1, y.length, t.sampleRate); b.copyToChannel(y, 0); const v = { b, oran }; hazir.set(a, v); if (hazir.size > 40) hazir.delete(hazir.keys().next().value); return v;
}
let sayi = 0;
// yer: konuşanın yeri, yoksa kulağın dibinde (kendi sesin, ayar denemesi)
export async function sozCal(id, kod, yer = null, kat = 1) {
  if (!YAZI.has(id) || ayar.sesAcik === 0 || !kat || ayar.sesOyuncu === 0) return 0;
  const c = baglam(); if (c.state !== 'running') return 0;
  let v; try { v = await sesiHazirla(id, sesi(kod)); } catch (e) { console.warn(e.message); return 0; }
  const s = c.createBufferSource(), g = c.createGain(); s.buffer = v.b; s.playbackRate.value = v.oran; g.gain.value = (ayar.sesGenel ?? 1) * (ayar.sesOyuncu ?? 1) * kat * (yer ? 1.3 : 0.75);
  let son = s; if (yer) { const p = c.createPanner(); p.panningModel = 'equalpower'; p.distanceModel = 'inverse'; p.refDistance = 3; p.rolloffFactor = 0.55; p.positionX.value = yer.x; p.positionY.value = 1.7; p.positionZ.value = yer.z; s.connect(p); son = p; }
  son.connect(g).connect(c.destination); s.start(); sayi++; duzeyVer({ oyuncu: true });
  s.onended = () => { g.disconnect(); if (!--sayi) duzeyVer({ oyuncu: false }); };
  return v.b.duration / v.oran;
}

const stil = document.createElement('style');
stil.textContent = `#sozPen{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:29;width:min(94vw,680px);box-sizing:border-box;padding:12px;border-radius:18px;background:#0b2230f2;border:1px solid #ffd16655;box-shadow:0 12px 40px #0009;color:#eef6fa}
#sozPen[hidden]{display:none} #sozPen .bas{display:flex;gap:7px;margin-bottom:9px} #sozPen button{min-height:46px;border:0;padding:5px 12px;font:700 15px system-ui;background:#234355;color:#eef6fa;border-radius:12px;display:flex;gap:8px;align-items:center;text-align:left;cursor:pointer;min-width:0}
#sozPen .bas button{flex:1;justify-content:center} #sozPen .bas button.on{background:var(--altin);color:var(--koyu)} #sozPen .bas .kapat{flex:0 0 46px;padding:0} #sozPen .kapat{justify-content:center} #sozPen .gz{position:absolute;opacity:0;pointer-events:none;width:1px;overflow:hidden} #sozPen svg{width:20px;height:20px;flex:none}
#sozPen .sec{display:grid;grid-template-columns:repeat(4,1fr);gap:8px} #sozPen .sec b{margin-left:auto;font-size:11px;opacity:.5}
#sozPen button:focus-visible{outline:3px solid #fff;outline-offset:1px} body:has(#sozPen:not([hidden])) :is(#orta,#bulucu,#tuslar){visibility:hidden}
@media (max-width:620px){#sozPen .sec{grid-template-columns:1fr 1fr}} @media (max-height:520px){#sozPen{padding:8px;width:min(96vw,760px)} #sozPen button{min-height:40px;font-size:13px;padding:3px 9px}}`;
document.head.append(stil);

// söyle(id): oyun odaya yollar ve çalar
export function sozPenceresi({ kol, S, soyle }) {
  const p = Object.assign(document.createElement('div'), { id: 'sozPen', hidden: true }), bas = document.createElement('div'), sec = document.createElement('div'); bas.className = 'bas'; sec.className = 'sec'; p.append(bas, sec); document.body.append(p);
  let grup = 0, dugmeler = [];
  const dugme = (ic, is, sinif = '') => { const b = document.createElement('button'); b.className = sinif; b.innerHTML = ic; b.onclick = () => { b.blur(); is(); }; return b; };
  function ciz(odak = true) {
    const sayiVar = !kol() && !document.body.classList.contains('dokun');
    bas.replaceChildren(...GRUPLAR.map(([ad, sim], i) => dugme((cizim(sim) ?? '') + `<span>${ad}</span>`, () => { grup = i; S.secim?.(); ciz(false); }, i === grup ? 'on' : '')), dugme(cizim('carpi') + '<span class="gz">Kapat</span>', kapat, 'kapat')); bas.lastChild.title = 'Kapat';
    dugmeler = GRUPLAR[grup][2].map(([id, yazi], i) => dugme(`<span>${yazi}</span>${sayiVar ? `<b>${i + 1}</b>` : ''}`, () => { kapat(); soyle(id); })); sec.replaceChildren(...dugmeler);
    p.odak = odak ? dugmeler[0] : bas.children[grup];
  }
  const ac = () => { if (!p.hidden) return kapat(); p.hidden = false; ciz(); }, kapat = () => { p.hidden = true; };
  addEventListener('keydown', (e) => {
    if (p.hidden || e.repeat || e.target.closest?.('input')) return; if (e.code === 'Escape') return kapat();
    if (e.code === 'Tab') { e.preventDefault(); e.stopPropagation(); grup = (grup + 1) % GRUPLAR.length; return ciz(); }
    const n = /^(?:Digit|Numpad)([1-8])$/.exec(e.code); if (n) { e.stopImmediatePropagation(); dugmeler[n[1] - 1]?.click(); }
  }, true);
  return { ac, kapat, get acik() { return !p.hidden; } };
}
