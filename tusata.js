// Tuşlarını ata: işi seç, yeni tuşa bas, onayla. Kol, klavye ve fareyle gezilir.
import { ceviri, KOL_AD, tusAdi } from './tusceviri.js';
import { onay } from './onay.js';
import { tusHam } from './tus.js';
const KLAVYE = [
  ['Olta', [['Enter', 'Oltayı at · hızlı sar'], ['Space', 'Sar'], ['ArrowUp', 'Kamışı kaldır · tasmala'], ['ArrowDown', 'Kamışı indir'], ['KeyB', 'Teli aç, kapat'], ['KeyE', 'Kalamayı artır'], ['KeyQ', 'Kalamayı azalt'], ['KeyR', 'Oltayı çıkar · kurşunu kaldır'], ['KeyV', 'Oltayı koy · kurşunu indir']]],
  ['Hareket', [['KeyW', 'İleri yürü'], ['KeyS', 'Geri yürü'], ['KeyA', 'Sola yürü'], ['KeyD', 'Sağa yürü'], ['ShiftLeft', 'Koş'], ['Digit2', 'Eğil, doğrul']]],
  ['Tekne', [['KeyX', 'Baktığın şeyi kullan'], ['KeyF', 'Kova · tut: yem at · kepçe'], ['KeyG', 'Sandalye çek, buzluğu al'], ['KeyN', 'Demiri bırak, çek'], ['KeyT', 'Dümen'], ['Digit0', 'Radyo ve televizyon'], ['KeyK', 'Gelen soruya evet']]],
  ['Ekranlar', [['Tab', 'Takım ve yem'], ['KeyP', 'Harita'], ['KeyI', 'Buzluk, dükkân'], ['Digit1', 'Deniz ve hava'], ['KeyO', 'Oda'], ['KeyZ', 'Saat'], ['KeyJ', 'Skor sırası'], ['KeyH', 'Tuş listesi']]],
  ['Konuşma', [['KeyC', 'Bas konuş'], ['KeyM', 'Mikrofonu aç, kapat'], ['KeyL', 'Sesleri aç, kapat'], ['KeyU', 'Hazır söz'], ['KeyY', 'Sohbet']]],
];
const KOL = [
  ['Düğmeler', [['carpi', 'Baktığın şeyi kullan · hızlı sar'], ['daire', 'Bırak, geri'], ['kare', 'Kova · yem at · kepçe'], ['ucgen', 'Takım ve yem']]],
  ['Yön tuşları', [['yukariTus', 'Oltayı çıkar · kurşunu kaldır'], ['asagiTus', 'Oltayı koy · kurşunu indir'], ['sagTus', 'Kalamayı artır'], ['solTus', 'Kalamayı azalt']]],
  ['Öbürleri', [['l1', 'Konuş, mikrofon'], ['r1', 'Karşıya bak · dümende arkaya'], ['l3', 'Koş · hazır söz'], ['r3', 'Sandalye çek, buzluğu al'], ['create', 'Buzluk, dükkân'], ['options', 'Menü ve ayarlar']]],
];
const YASAK = /^(?:Escape|F\d+|Meta\w*|Control\w*|Alt\w*|CapsLock|PrintScreen|ContextMenu|ScrollLock|NumLock|Pause)$/;
const stil = document.createElement('style');
stil.textContent = `#tusAta{position:fixed;inset:0;z-index:47;display:grid;place-items:center;background:rgba(6,10,17,.72);font:14px system-ui;color:#eef6fa;text-shadow:none}
#tusAta>div{width:min(760px,96vw);height:min(560px,95vh);height:min(560px,95dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:9px;padding:14px 16px;border-radius:18px;background:linear-gradient(165deg,#182a49,#0e1a31);border:1px solid rgba(170,196,235,.28)}
#tusAta header{display:flex;align-items:center;gap:8px} #tusAta h3{margin:0;font-size:16px;flex:1}
#tusAta button{font:600 13.500px system-ui;color:#eef6fa;border:2px solid transparent;border-radius:10px;background:#2b4874;min-height:38px;padding:5px 12px;cursor:pointer;touch-action:manipulation} #tusAta header button.sec,#tusAta footer button:last-child{background:#f0874f;color:#111c33}
#tusAta button.on{border-color:#f0874f;box-shadow:0 0 0 1px #0008} #tusAta header button.sec.on,#tusAta footer button:last-child.on{border-color:#fff}
#tusAta main{flex:1;min-height:0;overflow:auto;scrollbar-width:thin} #tusAta h4{margin:9px 2px 5px;font-size:12px;font-weight:600;color:#a9cbd9} #tusAta h4:first-child{margin-top:0}
#tusAta main>div{display:grid;grid-template-columns:1fr 1fr;gap:5px} #tusAta main button{display:flex;align-items:center;gap:8px;text-align:left;background:#ffffff0f;font-weight:500} #tusAta main button span:first-child{flex:1;min-width:0} #tusAta main button.oz span:first-child{color:#f0874f} #tusAta main button.bek{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem);font-weight:700} #tusAta main button.bek span:first-child{color:inherit}
#tusAta footer{display:flex;align-items:center;gap:8px} #tusAta footer p{flex:1;margin:0;font-size:12.500px;line-height:1.35;color:#d3ddec}
@media (max-width:560px){#tusAta main>div{grid-template-columns:1fr} #tusAta footer{flex-wrap:wrap} #tusAta footer p{flex-basis:100%}}`;
document.head.append(stil);
const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
let kok = null, kolda = false, secili = 0, not = null, kolVar = () => false, kapaninca = null, zaman = 0;
const gruplar = () => (kolda ? KOL : KLAVYE), hepsi = () => gruplar().flatMap((g) => g[1]), isler = () => hepsi().map((x) => x[0]);
const simdiki = (is) => (kolda ? ceviri.kolTus(is) : ceviri.tus(is)), yaz = (t) => (kolda ? KOL_AD[t] : tusAdi(t)), adi = (is) => hepsi().find((x) => x[0] === is)?.[1];
const tuslar = () => [...kok.querySelectorAll('button')];
const isaretle = (i, kay = true) => { const l = tuslar(); secili = Math.max(0, Math.min(l.length - 1, i)); l.forEach((n, k) => n.classList.toggle('on', k === secili)); if (kay) l[secili].scrollIntoView({ block: 'nearest' }); };
const IPUCU = () => (kolda ? 'Tetikler, çubuklar ve kolun hareketi oltanın kendisidir, onlar değişmez.' : 'Shift ya da Alt ile birlikte de basabilirsin. Esc her zaman geri tuşudur. Fare değişmez.');
function ciz() {
  const eskiKay = kok.querySelector('main')?.scrollTop ?? 0, dug = (yazi, is, sinif = '') => el('button', { textContent: yazi, tabIndex: -1, className: sinif, onclick: is });
  const sat = ([is, ad]) => { const t = simdiki(is), n = el('button', { tabIndex: -1, className: t === is ? '' : 'oz', onclick: () => bekle(is, n) }, el('span', { textContent: ad }), el('span', { innerHTML: tusHam(yaz(t), kolda) })); return n; };
  kok.firstChild.replaceChildren(
    el('header', {}, el('h3', { textContent: 'Tuşlarını ata' }), ...(kolVar() ? [dug('Klavye', () => sekme(false), kolda ? '' : 'sec'), dug('Kol', () => sekme(true), kolda ? 'sec' : '')] : [])),
    el('main', {}, ...gruplar().flatMap(([b, l]) => [el('h4', { textContent: b }), el('div', {}, ...l.map(sat))])),
    el('footer', {}, not = el('p', { textContent: IPUCU() }), ...(ceviri.ozel(kolda) ? [dug('Özgün tuşlara dön', sifirla)] : []), dug('Kapat', kapat)));
  kok.querySelector('main').scrollTop = eskiKay; isaretle(secili, false);
}
const sekme = (v) => { kolda = v; secili = v ? 1 : 0; ciz(); };
const sifirla = () => onay.sor('Bütün tuşlar özgün hâline dönsün mü?', [], [['Geri dön', () => { ceviri.sifirla(kolda); ciz(); }], ['Vazgeç', null]]);
const birak = () => { ceviri.dinle = ceviri.kolDinle = null; clearTimeout(zaman); };
function bekle(is, dugme) {
  if (ceviri.dinle || ceviri.kolDinle) { birak(); ciz(); return; }
  isaretle(tuslar().indexOf(dugme)); dugme.classList.add('bek'); dugme.lastChild.textContent = 'Yeni tuşa bas'; not.textContent = `${adi(is)}: yeni tuşa bas. Vazgeçmek için ${kolda ? 'bekle' : 'Esc'}.`;
  const cik = () => { birak(); if (kok) ciz(); };
  const sec = (t, yazi) => { birak(); if (t === simdiki(is)) return ciz(); sorgula(is, t, yazi, dugme); };
  zaman = setTimeout(cik, 8000);
  if (kolda) { let bos = false, bulunan = null; ceviri.kolDinle = (t) => { if (bulunan) { if (!t) sec(bulunan); } else if (!t) bos = true; else if (bos) bulunan = t; }; ceviri.dinle = (e, bas) => { if (bas && e.code === 'Escape') cik(); }; return; }
  let ek = null;
  ceviri.dinle = (e, bas) => {
    if (e.repeat) return;
    if (!bas) { if (ek === e.code) sec(e.code); return; } // Shift tek başına da atanabilir
    if (e.code === 'Escape') return cik();
    if (e.code.startsWith('Shift')) { ek = e.code; return; }
    ek = null; if (e.code.startsWith('Alt')) return;
    if (YASAK.test(e.code) || e.ctrlKey || e.metaKey) { not.textContent = 'Bu tuş tarayıcının ya da bilgisayarın işi. Başka bir tuşa bas.'; return; }
    const h = e.key?.length === 1 ? e.key.toLocaleUpperCase('tr') : '', on = e.altKey ? 'Alt+' : e.shiftKey ? 'Shift+' : '';
    sec(on + e.code, /^(?:Key[A-Z]|Digit\d)$/.test(e.code) ? '' : h);
  };
}
function sorgula(is, t, yazi, dugme) {
  const oteki = ceviri.sahibi(kolda, t, isler()), eski = simdiki(is), yeniAd = kolda ? KOL_AD[t] : yazi || tusAdi(t);
  onay.sor(oteki ? 'Bu tuşun bir işi var. Yer değiştirsinler mi?' : 'Yeni tuş uygun mu?', [[adi(is), yaz(eski), yeniAd], ...(oteki ? [[adi(oteki), yaz(t), yaz(eski)]] : [])],
    [['Uygula', () => { ceviri.ata(kolda, is, t, isler(), yazi); ciz(); not.textContent = `${adi(is)}: ${yeniAd}`; }], ['Vazgeç', () => ciz()], ['Başka tuş', () => { ciz(); bekle(is, tuslar()[secili]); }]]);
}
function kapat() { if (!kok) return; birak(); kok.remove(); kok = null; const k = kapaninca; kapaninca = null; k?.(); }
function git(dx, dy) { // en yakın düğmeye, bakılan yönde
  const l = tuslar(), a = l[secili].getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let en = 1e9, bul = -1;
  l.forEach((n, i) => { if (i === secili) return; const b = n.getBoundingClientRect(), x = b.left + b.width / 2 - ax, y = b.top + b.height / 2 - ay, ileri = x * dx + y * dy, yan = Math.abs(x * dy) + Math.abs(y * dx); if (ileri < 6 || (dx && yan > 24)) return; const p = ileri + yan * (dx ? 6 : 0.4); if (p < en) { en = p; bul = i; } });
  if (bul >= 0) isaretle(bul);
}
const YON = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
addEventListener('keydown', (e) => {
  if (!kok || onay.acik) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (YON[e.code]) git(...YON[e.code]); else if (e.repeat) return; else if (e.code === 'Enter' || e.code === 'Space') tuslar()[secili].click(); else if (e.code === 'Escape') kapat();
}, true);
export const tusAta = {
  get acik() { return !!kok; },
  kur(varMi) { kolVar = varMi; },
  ac(sonra) { if (kok) return; kolda = !!kolVar(); secili = kolda ? 2 : 0; kapaninca = sonra; document.exitPointerLock?.(); kok = el('div', { id: 'tusAta' }, el('div')); document.body.append(kok); ciz(); },
  gir(g) {
    if (!kok || ceviri.dinle || ceviri.kolDinle) return;
    if (g.ust) git(0, -Math.sign(g.ust)); else if (g.yan) git(Math.sign(g.yan), 0);
    if (g.onay) tuslar()[secili].click(); else if (g.dumen || g.menu) kapat();
  },
};
