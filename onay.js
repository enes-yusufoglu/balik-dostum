// Değişiklik onayı: ayarlar ve takım menüsü kapanırken "uygula mı, vazgeç mi" diye sorar. Fare, parmak, klavye ve kolla çalışır.
const stil = document.createElement('style');
stil.textContent = `#onaySor{position:fixed;inset:0;z-index:48;display:grid;place-items:center;background:rgba(3,12,20,.6);font:14px system-ui;color:#eef6fa;text-shadow:none}
#onaySor>div{width:min(420px,92vw);max-height:92vh;max-height:92dvh;box-sizing:border-box;display:flex;flex-direction:column;gap:11px;padding:17px 18px;border-radius:18px;background:linear-gradient(165deg,#16405a,#0b2232);border:1px solid rgba(150,205,228,.28);box-shadow:0 18px 60px #000a}
#onaySor h3{margin:0;font-size:17px;line-height:1.3}
#onaySor ul{list-style:none;margin:0;padding:0;overflow:auto;min-height:0;max-height:38vh;scrollbar-width:thin}
#onaySor li{display:flex;gap:8px;align-items:baseline;padding:6px 2px;border-bottom:1px solid #ffffff14;font-size:13.5px} #onaySor li span{flex:1;min-width:0;color:#cfe6ee} #onaySor li s{opacity:.6;text-decoration:none} #onaySor li b{color:#ffd166}
#onaySor nav{display:grid;grid-template-columns:1fr 1fr;gap:8px} #onaySor button{min-height:44px;padding:8px 10px;border:2px solid transparent;border-radius:11px;background:#27495c;color:#eef6fa;font:700 14px system-ui;cursor:pointer;touch-action:manipulation}
#onaySor button:first-child{background:#ffd166;color:#10222c} #onaySor button:last-child:nth-child(3){grid-column:1/-1;background:none;font-weight:600;min-height:38px} #onaySor button.on{border-color:#fff;box-shadow:0 0 0 2px #0008}
@media (max-height:480px){#onaySor>div{gap:7px;padding:12px 14px;width:min(520px,92vw)} #onaySor nav{grid-template-columns:1fr 1fr 1fr} #onaySor button:last-child:nth-child(3){grid-column:auto;background:#27495c;min-height:44px} #onaySor ul{max-height:46vh}}`;
document.head.append(stil);
const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
let kok = null, secili = 0, dug = [];
const isaretle = (i) => { secili = i; dug.forEach(([n], k) => n.classList.toggle('on', k === i)); };
const bitir = (is) => { kok?.remove(); kok = null; is?.(); };
// soru açıkken klavye yalnız buraya çalışır: arkadaki pencere ya da oyun tuşu görmez
addEventListener('keydown', (e) => {
  if (!kok) return;
  e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return;
  const y = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.code];
  if (y) isaretle((secili + y + dug.length) % dug.length); else if (['Enter', 'KeyX', 'NumpadEnter'].includes(e.code)) bitir(dug[secili][1]); else if (e.code === 'Escape') bitir(dug.at(-1)[1]);
}, true);
export const onay = {
  get acik() { return !!kok; },
  // satirlar: [[ad, eski, yeni], …]; secenek: [[yazı, iş], …], sonuncusu "geri" sayılır
  sor(baslik, satirlar, secenek) {
    if (kok) return;
    dug = secenek.map(([yazi, is], i) => [el('button', { textContent: yazi, tabIndex: -1, onclick: () => bitir(is), onpointerenter: (e) => { if (e.pointerType === 'mouse') isaretle(i); } }), is]);
    kok = el('div', { id: 'onaySor' }, el('div', {}, el('h3', { textContent: baslik }), ...(satirlar.length ? [el('ul', {}, ...satirlar.map(([ad, eski, yeni]) => el('li', {}, el('span', { textContent: ad }), ...(eski ? [el('s', { textContent: eski + ' →' })] : []), el('b', { textContent: yeni }))))] : []), el('nav', {}, ...dug.map(([n]) => n))));
    kok.setAttribute('role', 'alertdialog'); kok.setAttribute('aria-label', baslik);
    document.exitPointerLock?.(); document.body.append(kok); isaretle(0);
  },
  gir(g, klavye) {
    if (!kok) return;
    const y = Math.sign(g.yan || 0) - Math.sign(g.ust || 0);
    if (y) isaretle((secili + y + dug.length) % dug.length);
    if (g.onay) bitir(dug[secili][1]); else if (g.dumen || g.menu || klavye.has('bas:Escape')) bitir(dug.at(-1)[1]);
  },
};
