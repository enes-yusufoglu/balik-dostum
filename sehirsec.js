// Namaz tabelasının şehri: tabelaya bakıp seçilir, hep öyle kalır. Harfe basınca o harfle başlayan ile gider.
import { SEHIR } from './namaz.js';
import { ayar, sakla } from './ayar.js';
const LISTE = [...Object.entries(SEHIR).map(([k, s]) => [k, s[0]]).sort((a, b) => a[1].localeCompare(b[1], 'tr')), [0, 'Tabelayı kapat']];
export const sehirAdi = () => LISTE.find((s) => s[0] === (ayar.namazSehir ?? 'ankara'))?.[1] ?? 'Kapalı';
const stil = document.createElement('style');
stil.textContent = `#sehirSec{position:fixed;inset:0;z-index:47;display:grid;place-items:center;background:rgba(6,10,17,.6);font:14px system-ui;color:#eef6fa;text-shadow:none}
#sehirSec>div{width:min(720px,96vw);max-height:min(520px,94vh);max-height:min(520px,94dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:9px;padding:14px 16px;border-radius:18px;background:linear-gradient(165deg,#182a49,#0e1a31);border:1px solid rgba(170,196,235,.28)}
#sehirSec header{display:flex;align-items:center;gap:8px} #sehirSec h3{margin:0;font-size:16px;flex:1}
#sehirSec button{font:500 13.500px system-ui;color:#eef6fa;border:2px solid transparent;border-radius:10px;background:#ffffff0f;min-height:40px;padding:4px 6px;cursor:pointer;touch-action:manipulation;overflow:hidden;text-overflow:ellipsis} #sehirSec header button{background:#2b4874;padding:4px 14px}
#sehirSec button.sec{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem);font-weight:700} #sehirSec button.on{border-color:#f0874f} #sehirSec button.sec.on{border-color:#fff}
#sehirSec main{min-height:0;overflow:auto;scrollbar-width:thin;display:grid;grid-template-columns:repeat(auto-fill,minmax(122px,1fr));gap:5px}`;
document.head.append(stil);
let kok = null, on = 0, bitince = null;
const dugmeler = () => [...kok.querySelectorAll('main button')];
function isaretle(i) { const l = dugmeler(); on = Math.max(0, Math.min(l.length - 1, i)); l.forEach((n, k) => n.classList.toggle('on', k === on)); l[on].scrollIntoView({ block: 'nearest' }); }
const sutun = () => { const l = dugmeler(), y = l[0].offsetTop; let n = 0; while (l[n]?.offsetTop === y) n++; return n; };
function kapat() { if (!kok) return; kok.remove(); kok = null; const b = bitince; bitince = null; b?.(); }
function sec(k) { ayar.namazSehir = k; sakla(); kapat(); }
const git = (dx, dy) => isaretle(on + dx + dy * sutun());
const YON = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
addEventListener('keydown', (e) => {
  if (!kok) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (YON[e.code]) git(...YON[e.code]); else if (e.repeat) return; else if (e.code === 'Enter' || e.code === 'Space') dugmeler()[on].click(); else if (e.code === 'Escape') kapat();
  else if (e.key?.length === 1) { const h = e.key.toLocaleUpperCase('tr'), l = LISTE.map((s, i) => (s[0] && s[1].startsWith(h) ? i : -1)).filter((i) => i >= 0); if (l.length) isaretle(l.find((i) => i > on) ?? l[0]); } // aynı harf sıradakine geçer
}, true);
export const sehirSec = {
  get acik() { return !!kok; },
  ac(sonra) {
    if (kok) return; bitince = sonra; document.exitPointerLock?.(); const simdi = ayar.namazSehir ?? 'ankara', el = (e, oz) => Object.assign(document.createElement(e), oz);
    kok = el('div', { id: 'sehirSec' }); const kutu = el('div'), bas = el('header'), ana = el('main'); bas.append(el('h3', { textContent: 'Namaz vakitleri: hangi şehir?' }), el('button', { textContent: 'Kapat', tabIndex: -1, onclick: kapat }));
    ana.append(...LISTE.map(([k, ad]) => el('button', { textContent: ad, tabIndex: -1, className: k === simdi ? 'sec' : '', onclick: () => sec(k) }))); kutu.append(bas, ana); kok.append(kutu); document.body.append(kok); isaretle(LISTE.findIndex((s) => s[0] === simdi));
  },
  gir(g) { if (!kok) return; if (g.ust) git(0, -Math.sign(g.ust)); else if (g.yan) git(Math.sign(g.yan), 0); if (g.onay) dugmeler()[on].click(); else if (g.dumen || g.menu) kapat(); },
};
