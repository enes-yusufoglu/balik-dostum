// Bütün pencereler tek kuralla açılıp kapanır: sağ üstte hep aynı ✕, Esc, açan tuş ve pencerenin dışına dokunmak kapatır.
// Yeni açılan pencere öncekini kapatır; yalnız UST'te yazanlar altta bekler.
import { cizim } from './simge.js';
import { onay } from './onay.js';
const $ = (id) => document.getElementById(id);
const UST = { sohbet: ['masaPen'], kilavuz: ['menu'], ayarlar: ['oda'], ayar: ['ayarlar', 'oda'], yonetim: ['ayarlar', 'oda'], avKaydi: ['oda', 'ayarlar'] };
const TUS = { menu: 'Tab', kilavuz: 'KeyK', kova: 'KeyF', oda: 'KeyO', halPen: 'KeyI', haritaPen: 'KeyP', sozPen: 'KeyU', yayinPen: 'Digit0', saatPen: 'KeyZ', sohbet: 'KeyY', ayrinti: 'Digit1' };
const KUTU = { oda: '.kutu', ayarlar: '.pen', avKaydi: '.pen', halPen: '.pen', yonetim: '.pen' };
const KENDI = ['menu', 'ayarlar', 'kova', 'kilavuz', 'ayar']; // tuşlarını oyun döngüsünden okuyanlar
const DISARI_YOK = ['ayar', 'yonetim']; // yarım kalan iş yanlış dokunuşla gitmesin
const EKLI = '#kova [data-kapat],#sohbet .bas .kapat,#halPen header>[data-k=kapat],#yayinPen .bas .kapat,#sozPen .bas .kapat,#mangalPen .bas [data-k=tamam],#yemPen .bas [data-k=tamam],#susPen .bas [data-k=tamam],#dolapPen .bas [data-k=tamam],#kilavuzKapat,#yonetim .ust>button:last-child';
const stil = document.createElement('style');
stil.textContent = `#penKapat{position:fixed;left:0;top:0;z-index:46;width:42px;height:42px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:#2b4874f2;color:#fff;cursor:pointer;touch-action:manipulation;transition:background .15s} #penKapat[hidden]{display:none} #penKapat:hover{background:#e5533d} #penKapat:active{background:#e5533d;scale:.94} #penKapat:focus-visible{outline:3px solid #fff} #penKapat svg{width:22px;height:22px}
:is(${EKLI}){visibility:hidden!important;flex:0 0 42px!important;width:42px!important;min-width:42px!important;padding:0!important;font-size:0!important;margin-left:auto}
#ayarlar footer .kapat,#avKaydi footer,#ayarKapat,#haritaPen .alt .hk,#yarisPen>button[data-k=tamam],#saatPen button.sade{display:none!important}
#avKaydi header{padding-right:62px!important} #yarisPen .bas{padding-right:42px} #haritaPen .alt span{padding-left:6px} #oda.icerde .kol:nth-child(2) h3{min-height:30px;padding-right:44px} @media (max-height:520px){#haritaPen .alt span{padding-right:44px;font-size:13.5px!important} #haritaPen .alt .git{padding-inline:8px!important}} @media (max-height:480px) and (min-width:641px){#oda.icerde .kol:nth-child(2){padding-right:46px} #ayarlar .pen:not(.krk) .liste{margin-right:46px} #kova>:first-child{min-height:38px}} @media (max-width:480px){#avKaydi header div{flex-basis:100%!important} #avKaydi header button{flex:1} #sozPen .bas button:not(.kapat){padding-inline:6px;gap:5px;font-size:13.5px;min-width:0} #sozPen .bas{gap:6px} #halPen header .say{display:none} #halPen header button:not([data-k=kapat]){font-size:11.5px!important;letter-spacing:-.2px;padding-inline:1px!important;white-space:nowrap}}
:is(#menu,#kilavuz,#kova,#ayar,#avKaydi,#oda,#yonetim,#sohbet,#halPen,#haritaPen,#diyalog,#sozPen,#yayinPen,#mangalPen,#yemPen,#susPen,#ogrPen,#dolapPen,#yarisPen,#saatPen,#ayarlar,#ayrinti),:is(#menu,#kilavuz,#kova,#avKaydi,#oda,#yonetim,#sohbet,#halPen,#yayinPen,#mangalPen,#yemPen,#susPen,#dolapPen,#yarisPen,#saatPen,#ayarlar,#sozPen,#diyalog,#ayrinti) *{overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#ffffff40 transparent}`;
document.head.append(stil);
const dugme = Object.assign(document.createElement('button'), { id: 'penKapat', hidden: true, title: 'Kapat', innerHTML: cizim('carpi') ?? '×' });
dugme.setAttribute('aria-label', 'Kapat'); document.body.append(dugme);

let kapatici = {}, kapanir = () => true;
const sira = []; // açılış sırası; sonuncusu en üstte
const ust = () => sira.at(-1);
export const pencereAcik = () => sira.length > 0;
// bu pencere açıkken tuşlar oyuna geçmez
export const tuslarPencerede = () => sira.length > 0 && !KENDI.includes(ust());
export const kapatDugmesi = (e) => e.matches(EKLI);
export function pencereKapat(id = ust()) { if (!id || !kapanir(id)) return false; kapatici[id](); bak(id); return true; }
// bir adım geri: ayrıntıdan listeye, listeden oyuna
export const geriAn = { t: -1e9 }; // son geri isteğinin anı
export function pencereGeri() {
  geriAn.t = performance.now();
  const id = ust(); if (!id) return false;
  if (id === 'sohbet' && $(id).geri?.()) return true; // önce emoji kutusu kapanır
  if (id === 'ayrinti' && $(id).geri?.()) return true; // önce arama silinir
  const g = id === 'avKaydi' && $(id).querySelector('.geri');
  if (g && g.offsetParent) { g.click(); return true; }
  return pencereKapat(id);
}
function tam(id) { for (let i = 0; i < 3 && !$(id).hidden && !onay.acik; i++) kapatici[id](); bak(id); }
const GECIS = new Set([...Object.values(TUS), 'KeyX']); // açıkken başka pencerenin tuşu: buradan oraya geçilir
function bak(id) {
  const acik = !$(id).hidden, n = sira.indexOf(id);
  if (acik === n >= 0) return;
  if (!acik) { sira.splice(n, 1); if (!sira.length) dugme.hidden = true; return; }
  for (const d of [...sira]) if (!UST[id]?.includes(d) && kapanir(d)) tam(d);
  sira.push(id);
  document.exitPointerLock?.();
  requestAnimationFrame(yerles);
}
let son = '';
function yerles() {
  const id = ust(); if (!id) return;
  requestAnimationFrame(yerles1);
  const p = $(id), k = (KUTU[id] && p.querySelector(KUTU[id])) || p, goster = kapanir(id) && !$('kolTus');
  dugme.hidden = !goster; if (!goster) return;
  const r = k.getBoundingClientRect(), x = Math.round(Math.min(innerWidth, r.right) - 50), y = Math.round(Math.max(0, r.top) + 8), t = `${x}px ${y}px`;
  if (t !== son) { son = t; dugme.style.left = x + 'px'; dugme.style.top = y + 'px'; }
}
let sonK = 0;
function yerles1(t) { if (t !== sonK) { sonK = t; yerles(); } }

export function pencereKur(liste, izin) {
  kapatici = liste; kapanir = izin;
  for (const id of Object.keys(liste)) { new MutationObserver(() => bak(id)).observe($(id), { attributes: true, attributeFilter: ['hidden'] }); bak(id); }
}
dugme.onclick = () => { dugme.blur(); pencereKapat(); };
addEventListener('keydown', (e) => {
  const id = ust(); if (!id || $('kolTus') || e.ctrlKey || e.metaKey || e.altKey) return;
  const yaziyor = e.target.closest?.('input:not([type=range]),textarea');
  if (e.code !== 'Escape' && (yaziyor || e.code !== TUS[id])) {
    if (!yaziyor && !e.repeat && !KENDI.includes(id) && !DISARI_YOK.includes(id) && GECIS.has(e.code) && !(id === 'diyalog' && /^(KeyX|Digit\d)$/.test(e.code)) && kapanir(id)) { tam(id); if (onay.acik) { e.preventDefault(); e.stopImmediatePropagation(); } }
    return;
  }
  if (e.code !== 'Escape' && id === 'kova') return; // F kovada seçimi atar
  if (e.code === 'Escape' && !yaziyor && ['menu', 'ayarlar', 'kova'].includes(id)) return; // adımlı pencere: bir geriyi oyun döngüsü verir
  if (!kapanir(id)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (!e.repeat) e.code === 'Escape' ? pencereGeri() : pencereKapat(id);
}, true);
// dışarı dokunma: yalnız deniz görüntüsü ya da pencerenin karartması sayılır
let bastigi = null;
const disari = (h) => { const id = ust(); return id && !DISARI_YOK.includes(id) && kapanir(id) && (h.tagName === 'CANVAS' && h.parentElement === document.body || h === $(id) && KUTU[id]) ? id : null; };
addEventListener('pointerdown', (e) => { bastigi = disari(e.target); if (bastigi && e.target.tagName === 'CANVAS') e.stopImmediatePropagation(); }, true);
addEventListener('mousedown', (e) => { if (bastigi && e.target.tagName === 'CANVAS') e.stopImmediatePropagation(); }, true);
addEventListener('click', (e) => { const id = bastigi; bastigi = null; if (id && disari(e.target) === id) { e.stopImmediatePropagation(); pencereGeri(); } }, true);
