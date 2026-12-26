// Balıklarım penceresi: türler (en büyük, adet, toplam) ve son avlar. Fare, parmak, klavye ve kolla gezilir.
import { kayit } from './kayit.js';
import { para } from './para.js';
import { bulut } from './bulut.js';
import { TURLER, MERALAR, YEMLER } from './turler.js';
import { balikCiz } from './balikcizim.js';
import { boyAdi } from './bilgi.js';
import { komsu } from './kolarayuz.js';

const stil = document.createElement('style');
stil.textContent = `
#avKaydi{color-scheme:dark;position:fixed;inset:0;z-index:33;display:flex;align-items:center;justify-content:center;background:rgba(4,16,26,.72);color:#eef6fa;font:14px system-ui;text-shadow:none}
#avKaydi[hidden]{display:none}
#avKaydi .pen{display:flex;flex-direction:column;width:min(900px,95vw);height:min(660px,94vh);height:min(660px,94dvh);background:linear-gradient(165deg,#113449,#081c2a);border:1px solid rgba(150,205,228,.2);border-radius:20px;overflow:hidden;box-shadow:0 18px 60px #000a}
#avKaydi header,#avKaydi footer{display:flex;align-items:center;gap:8px;padding:12px 16px}
#avKaydi header{border-bottom:1px solid #ffffff18;flex-wrap:wrap} #avKaydi header div{flex:1 1 200px} #avKaydi header b{font-size:18px;display:block} #avKaydi small{color:#a9c6d3} #avKaydi .bulut{display:block;color:#ffd166}
#avKaydi button{font:600 13.5px system-ui;border:0;border-radius:10px;padding:9px 13px;background:#24465a;color:#eef6fa;cursor:pointer}
#avKaydi button.on,#avKaydi .kapat{background:#ffd166;color:#10222c} #avKaydi .kapat{margin-left:auto}
#avKaydi .ic{flex:1;overflow:auto;padding:12px 14px;display:grid;gap:8px;align-content:start}
#avKaydi .ic.tur{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
#avKaydi .ic button{background:#ffffff0f;text-align:left;font-weight:500;scroll-margin:12px} #avKaydi .ic button:focus{outline:3px solid #fff;outline-offset:1px}
#avKaydi .ic.tur button{display:grid;gap:2px;padding:8px 10px} #avKaydi canvas{width:100%;aspect-ratio:2/1} #avKaydi .yok{opacity:.45} #avKaydi .yok canvas{filter:brightness(0)}
#avKaydi .ic b{font-size:14.5px} #avKaydi .avSat{display:grid;grid-template-columns:minmax(0,1.2fr) 74px minmax(0,1.6fr) auto;gap:10px;align-items:center} #avKaydi .avSat b:nth-child(2){color:#ffd166;text-align:right}
#avKaydi .bos{padding:30px;text-align:center;color:#a9c6d3;grid-column:1/-1}
@media (max-width:560px){#avKaydi .avSat{grid-template-columns:1fr auto;gap:2px 10px}#avKaydi .avSat small:last-child{text-align:right}#avKaydi .ic.tur{grid-template-columns:repeat(auto-fill,minmax(125px,1fr))}}
@media (max-height:480px){#avKaydi header,#avKaydi footer{padding:7px 12px}#avKaydi .pen{height:96vh;height:96dvh}#avKaydi header small{display:none}#avKaydi header div{flex:1 1 120px}}`;
document.head.append(stil);

const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
const kok = el('div', { id: 'avKaydi', hidden: true }), ust = el('header'), ic = el('div', { className: 'ic' });
const kapat = el('button', { className: 'kapat', textContent: matchMedia('(pointer: coarse)').matches ? 'Kapat' : 'Kapat (○ / Esc)', onclick: () => avKaydiAc(false) });
kok.append(el('div', { className: 'pen' }, ust, ic, el('footer', {}, kapat)));
document.body.append(kok);

const kg = (v) => (v < 10 ? v.toFixed(2) : v.toFixed(1)) + ' kg';
const tarih = (t) => new Date(t).toLocaleString('tr', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
let sekme = 'tur', suzgec = '';

function turKarti(id, t) {
  const c = el('canvas', { width: 240, height: 120 });
  balikCiz(c.getContext('2d'), TURLER[id], 113, 62, 200, {});
  return el('button', { className: t ? '' : 'yok', onclick: () => { if (t?.adet) { suzgec = id; sekme = 'av'; ciz(); } } }, c,
    el('b', { textContent: TURLER[id].ad }), el('span', { textContent: t ? `En büyük ${kg(t.buyuk)}` : 'Henüz tutmadın' }),
    el('small', { textContent: !t ? ' ' : t.adet ? `${t.adet} tutuldu · ${kg(t.kg)}` : 'Eski defterinden' }), ...((n) => (n ? [el('small', { className: 'kovada', textContent: `Kovanda ${n}` })] : []))(para.liste.filter((f) => f.t === id).length));
}
function avSatiri(a) {
  return el('button', { className: 'avSat' }, el('b', { textContent: TURLER[a.tur]?.ad ?? a.tur }), el('b', { textContent: kg(a.kg) }),
    el('small', { textContent: `${MERALAR[a.mera]?.ad.split(' ·')[0] ?? ''} · ${(YEMLER[a.yem] ?? '').replace(/ \(.*/, '')}` }), el('small', { textContent: tarih(a.zaman) }));
}
function ciz() {
  const o = kayit.ozet(), odakta = document.activeElement?.dataset?.s;
  const dugme = (ad, s) => el('button', { textContent: ad, className: sekme === s ? 'on' : '', onclick: () => { sekme = s; suzgec = ''; ciz(); } });
  const turler = dugme('Türler', 'tur'), avlar = dugme('Son avlar', 'av');
  turler.dataset.s = 'tur'; avlar.dataset.s = 'av';
  ust.replaceChildren(el('div', {}, el('b', { textContent: 'Balıklarım' + (kayit.ad ? ' · ' + kayit.ad : '') }),
    el('small', { textContent: `${o.adet} balık · ${o.kg.toFixed(1)} kg · ${Object.keys(o.turler).length}/${Object.keys(TURLER).length} tür · ${o.puan} puan` }), el('small', { className: 'bulut', textContent: bulut.durum })), turler, avlar);
  ic.className = 'ic ' + sekme; ic.scrollTop = 0;
  if (sekme === 'tur') ic.replaceChildren(...Object.keys(TURLER).sort((a, b) => !!o.turler[b] - !!o.turler[a]).map((id) => turKarti(id, o.turler[id])));
  else {
    const l = kayit.sonAvlar(suzgec ? 1e9 : 100).filter((a) => !suzgec || a.tur === suzgec).slice(0, 100);
    ic.replaceChildren(...(suzgec ? [el('button', { textContent: `Yalnız ${TURLER[suzgec].ad} · hepsini göster`, onclick: () => { suzgec = ''; ciz(); } })] : []), ...l.map(avSatiri));
    if (!l.length) ic.append(el('div', { className: 'bos', textContent: 'Henüz balık yok. İlk tuttuğun burada görünür.' }));
  }
  if (odakta) ust.querySelector(`[data-s=${odakta}]`).focus();
}
export function avKaydiAc(acik = true) {
  if (!acik) { kok.hidden = true; document.activeElement?.blur(); return; }
  document.exitPointerLock?.();
  sekme = 'tur'; suzgec = ''; kok.hidden = false; ciz();
}
kayit.dinle(() => { if (!kok.hidden) ciz(); });
bulut.dinle(() => { const n = ust.querySelector('.bulut'); if (n) n.textContent = bulut.durum; });
// açıkken klavye yalnız bu pencereyi yönetir
addEventListener('keydown', (e) => {
  if (kok.hidden || document.getElementById('kolTus')) return;
  e.stopImmediatePropagation();
  if (e.code === 'Escape') { e.preventDefault(); return avKaydiAc(false); }
  const y = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code];
  if (!y) return;
  e.preventDefault();
  const l = [...kok.querySelectorAll('button')], simdi = l.includes(document.activeElement) ? document.activeElement : null;
  const n = simdi ? komsu(l, simdi, ...y) : l[0];
  n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
}, true);
