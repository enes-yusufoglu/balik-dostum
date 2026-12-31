// Tekne süsü: kamara, üst kat ve kıç ayrı ayrı seçilir; odadaki herkes aynı tekneyi görür.
// Haber 'sefer' kapısından gider, eski sürüm tanımadığını atlar. Yalnız görünüm değişir.
import { cizim } from './simge.js';

export const SUS_YER = [['Kamara', 'Halı, minder, perde, asılı süsler'], ['Üst kat', 'Kilim, sedir, direk ipi, saksılar'], ['Kıç', 'Küpeştenin iç yanı']], SUS_AD = ['Geleneksel', 'Denizci', 'Sade'];
const gecerli = (l) => Array.isArray(l) && l.length === 3 && l.every((x) => x === 0 || x === 1 || x === 2);

document.head.append(Object.assign(document.createElement('style'), { textContent: `#susPen{position:fixed;left:50%;transform:translateX(-50%);box-sizing:border-box;color:#fff;bottom:max(14px,env(safe-area-inset-bottom));z-index:26;width:min(480px,calc(100vw - 24px));max-height:calc(100vh - 28px);overflow:auto;padding:12px 14px 14px;border-radius:20px;background:#0f1a2ce8;font:600 14px system-ui}
#susPen[hidden]{display:none} #susPen .bas{display:flex;align-items:center;gap:10px;font-size:17px} #susPen .bas b{flex:1} #susPen small{display:block;font:500 12px system-ui;opacity:.75}
#susPen button{min-height:42px;border:0;border-radius:12px;background:#1f355c;color:#fff;font:600 14px system-ui;padding:4px 10px;cursor:pointer;touch-action:manipulation} #susPen button svg{width:22px;height:22px;vertical-align:middle}
#susPen .sira{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:5px} #susPen .sira .on{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)} #susPen h4{margin:10px 0 0;font:600 14px system-ui}
@media (max-height:420px){#susPen h4 small{display:none}}
#susPen button:focus-visible{outline:3px solid #fff;outline-offset:1px} body:has(#susPen:not([hidden])) :is(#orta,#cihaz,#tuslar){visibility:hidden}` }));

export function susKur({ uygula, oda, bildir, S }) {
  let l = [0, 0, 0], an = 0;
  try { const k = JSON.parse(localStorage.getItem('balik-sus')); if (gecerli(k)) l = k; } catch { /* kayıt okunamadı: geleneksel */ }
  const el = (t, o = {}, ...k) => { const e = Object.assign(document.createElement(t), o); e.append(...k); return e; };
  const pen = el('div', { id: 'susPen', hidden: true }); document.body.append(pen);
  const kapat = () => { pen.hidden = true; };
  const haber = () => ({ ne: 'sefer', t: 'sus', l, an: an || 1 });
  function sec(i, n) {
    S.secim(); if (l[i] === n) return;
    l = l.map((x, j) => (j === i ? n : x)); an = Math.max(Date.now(), an + 1); uygula(l); ciz();
    try { localStorage.setItem('balik-sus', JSON.stringify(l)); } catch { /* yer yok */ }
    if (oda().acik) oda().olay(haber());
  }
  function ciz() {
    const odak = pen.contains(document.activeElement) ? document.activeElement.dataset.k : '';
    const kap = el('button', { innerHTML: cizim('carpi'), title: 'Kapat', onclick: kapat }); kap.dataset.k = 'tamam';
    pen.replaceChildren(el('div', { className: 'bas' }, el('b', { innerHTML: 'Tekne süsü<small>Teknedeki herkes aynı süsü görür.</small>' }), kap), ...SUS_YER.flatMap(([ad, ne], i) => [
      el('h4', { innerHTML: `${ad}<small>${ne}</small>` }),
      el('div', { className: 'sira' }, ...SUS_AD.map((a, n) => { const b = el('button', { textContent: a, className: l[i] === n ? 'on' : '', onclick: () => sec(i, n) }); b.dataset.k = `${i}${n}`; b.setAttribute('aria-pressed', l[i] === n); return b; }))]));
    (pen.querySelector(`[data-k="${odak}"]`) ?? pen.querySelector('.on')).focus({ preventScroll: true });
  }
  addEventListener('keydown', (e) => { if (e.code === 'Escape' && !pen.hidden) kapat(); }, true);
  uygula(l);
  return {
    kapat, haber, get acik() { return !pen.hidden; }, get secili() { return l; },
    ac() { pen.hidden = false; ciz(); },
    geldi(y, ad) { // odada son seçilen geçer; yeni binen, teknedekini görür
      if (!gecerli(y.l) || !Number.isFinite(y.an) || y.an <= an) return;
      const i = l.findIndex((x, j) => x !== y.l[j]); an = y.an; if (i < 0) return;
      l = [...y.l]; uygula(l); if (!pen.hidden) ciz();
      if (y.an > 1 && Date.now() - y.an < 20000) bildir(`${ad} süsü değiştirdi: ${SUS_YER[i][0]}, ${SUS_AD[l[i]].toLocaleLowerCase('tr')}.`, 3);
    },
  };
}
