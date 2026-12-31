// Öğretici: dersi adım adım gösterir, iş yapılınca kendi geçer. Oyunu durdurmaz. Dersler dersler.js'te.
import { DERSLER } from './dersler.js';
import { cizim, simge } from './simge.js';
import { tusla } from './tus.js';

document.head.append(Object.assign(document.createElement('style'), { textContent: `#ogrPen{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:26;box-sizing:border-box;width:min(600px,calc(100vw - 24px));max-height:calc(100vh - 28px);overflow:auto;padding:14px;border-radius:20px;background:#0f1a2cf2;color:#fff;font:600 14px system-ui}
#ogrPen[hidden],#ogrKart[hidden]{display:none} #ogrPen .bas{display:flex;align-items:center;min-height:42px;font-size:17px;padding-right:52px} #ogrPen .bas small{display:block;font:500 12.5px system-ui;opacity:.75}
#ogrPen button{border:0;border-radius:12px;background:#1f355c;color:#fff;font:600 14px system-ui;cursor:pointer;touch-action:manipulation} #ogrPen .l{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:7px;margin-top:10px}
#ogrPen .l button{display:grid;grid-template-columns:26px 1fr 20px;align-items:center;column-gap:10px;min-height:52px;padding:7px 12px;text-align:left} #ogrPen .l small{display:block;font:500 12px system-ui;opacity:.75} #ogrPen .l :is(svg,.sim){width:24px;height:24px} #ogrPen .l .ok{width:18px;height:18px;color:#7fd069}
#ogrPen .simdi{display:flex;gap:7px;margin-top:10px} #ogrPen .simdi button{flex:1;min-height:44px} #ogrPen button:focus-visible{outline:3px solid #fff;outline-offset:1px} body:has(#ogrPen:not([hidden])) :is(#orta,#cihaz,#tuslar,#ogrKart){visibility:hidden}
#ogrKart{order:-1;box-sizing:border-box;width:max-content;max-width:min(420px,100%);min-width:230px;text-align:left;text-shadow:none;padding:9px 12px 10px;border-radius:14px;background:#0f1a2ce6;border:1px solid #f0874f55;color:#fff;font:500 14px/1.4 system-ui;pointer-events:none}
#ogrKart .u{display:flex;align-items:center;gap:8px} #ogrKart b{flex:1;font-size:15px;color:var(--altin)} #ogrKart .u span{font:600 12px system-ui;opacity:.7} #ogrKart small{display:block;margin-top:4px;font:500 12.5px/1.35 system-ui;opacity:.75}
#ogrKart button{pointer-events:auto;min-height:30px;padding:0 10px;border:0;border-radius:9px;background:#2b4874;color:#fff;font:600 12.5px system-ui;cursor:pointer;touch-action:manipulation} #ogrKart button svg{width:13px;height:13px;display:block} #ogrKart .tus{height:20px;vertical-align:-5px}
#ogrKart .yon{display:inline-flex;align-items:center;gap:6px;margin-top:5px;font:700 13px system-ui;color:var(--altin)} #ogrKart .yon[hidden]{display:none} #ogrKart .yon svg{width:20px;height:20px}
#ogrKart.bitti{border-color:#7fd069} #ogrKart.bitti b{color:#9be08a} body.perde #ogrKart{visibility:hidden}
body.dokun #orta:has(#ogrKart:not([hidden])){gap:5px} body.dokun #orta:has(#ogrKart:not([hidden]):not(.bitti)) #durumKart{display:none} body.dokun #orta:has(#ogrKart:not([hidden])) #bildirim{margin-top:0}
body.dokun:not(.kiyi):has(#ogrKart:not([hidden])) #kovaHap{visibility:hidden}
body.dokun #ogrKart{max-width:min(330px,100%);min-width:200px;padding:7px 10px 8px;font-size:13px;line-height:1.3} body.dokun #ogrKart b{font-size:14px} body.dokun #ogrKart small{font-size:12px}
.ogrIsik{animation:ogrIsik 1.1s ease-in-out infinite alternate!important} @keyframes ogrIsik{from{box-shadow:0 0 0 2px #f0874f66}to{box-shadow:0 0 0 6px #f0874fcc}}` }));

export function ogreticiKur({ durum, mod, kimlik, yeniMi, hazirMi, S, engel }) {
  const el = (t, o = {}, ...k) => { const e = Object.assign(document.createElement(t), o); e.append(...k.filter(Boolean)); return e; };
  const pen = el('div', { id: 'ogrPen', hidden: true }), kart = el('div', { id: 'ogrKart', hidden: true }); document.body.append(pen); document.getElementById('orta').append(kart);
  const AD = () => 'balik-ders:' + (kimlik() ?? ''), oku = () => { try { return JSON.parse(localStorage.getItem(AD())) ?? {}; } catch { return {}; } }, yaz = (v) => { try { localStorage.setItem(AD(), JSON.stringify(v)); } catch { /* dolu */ } };
  let ders = null, no = 0, t = 0, ilk = null, tamam = 0, isik = null, sayac = 0, cizili = '';
  const metin = (a) => { const m = mod(); return (m === 'y' && a.y) || (m === 't' ? a.t : m !== 'k' && a.p) || a.k; };
  const kapat = () => { pen.hidden = true; };
  const isigiSondur = () => { isik?.classList.remove('ogrIsik'); isik = null; };
  function git(n) { no = n; t = 0; tamam = 0; ilk = null; cizili = ''; }
  function basla(id) { ders = DERSLER.find((d) => d.id === id) ?? null; git(0); kapat(); kartCiz(); }
  function birak() { ders = null; kart.hidden = true; isigiSondur(); }
  function gec() { if (!ders) return; if (no + 1 < ders.adim.length) { git(no + 1); kartCiz(); } else bitir(); }
  function bitir() { const v = oku(); v[ders.id] = 1; yaz(v); isigiSondur(); S.para?.(); const d = ders; ders = null; kart.className = 'bitti'; kart.hidden = false; kart.replaceChildren(el('div', { className: 'u' }, el('b', { textContent: `${d.ad}: tamam` })), el('div', { textContent: d.son })); const no_ = ++sayac; setTimeout(() => { if (no_ === sayac && !ders) kart.hidden = true; }, 6500); }
  let okE = null;
  function kartCiz() {
    if (!ders) return; const a = ders.adim[no], y = mod() + no + ders.id; if (cizili === y) return; cizili = y; sayac++;
    kart.className = ''; kart.hidden = false; okE = a.yer ? el('div', { className: 'yon', innerHTML: '<svg viewBox="0 0 24 24"><path d="M12 2l7 18-7-4-7 4z" fill="currentColor"/></svg><span></span>' }) : null;
    kart.replaceChildren(el('div', { className: 'u' }, el('b', { textContent: a.b }), el('span', { textContent: `${no + 1}/${ders.adim.length}` }), el('button', { textContent: 'Geç', onclick: gec }), el('button', { innerHTML: cizim('carpi') ?? '×', title: 'Dersi bitir', onclick: birak })), el('div', { innerHTML: tusla(metin(a)) }), ...[okE, a.ek && el("small", { innerHTML: tusla(a.ek) })].filter(Boolean));
    isigiSondur();
  }
  function ciz() {
    const v = oku(), bas = el('div', { className: 'bas', innerHTML: '<span>Öğretici<small>Bir ders seç. Oyun durmaz, yaptıkça ilerler.</small></span>' });
    const l = el('div', { className: 'l' }, ...DERSLER.map((d) => el('button', { innerHTML: `${simge(d.simge)}<span>${d.ad}<small>${d.soz}</small></span>${v[d.id] ? `<i class="ok">${'<svg viewBox="0 0 24 24"><path d="M4 12.5l5.5 5.5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'}</i>` : ''}`, onclick: () => { S.secim?.(); basla(d.id); } })));
    pen.replaceChildren(...[bas, ders && el('div', { className: 'simdi' }, el('button', { textContent: 'Adımı geç', onclick: () => { kapat(); gec(); } }), el('button', { textContent: 'Dersi bitir', onclick: () => { birak(); kapat(); } })), l].filter(Boolean));
    (pen.querySelector('.l button') ?? pen).focus({ preventScroll: true });
  }
  function ac() { if (engel()) return; pen.hidden = false; ciz(); }
  let oneri = false, oneriT = 0; // yeni oyuncuya ilk ders bir kez kendiliğinden açılır; kayıtlar yüklensin diye 4 sn beklenir
  function guncelle(dt) {
    if (!oneri && hazirMi() && (oneriT += dt) > 4) { oneri = true; const v = oku(); if (!v.sunuldu && yeniMi()) { v.sunuldu = 1; yaz(v); if (!ders) basla('ilk'); } }
    if (!ders) return;
    const d = durum(), a = ders.adim[no]; t += dt; ilk ??= { x: d.x, z: d.z, bak: d.bak, yemli: d.yemli }; d.ilk = ilk; d.yemliIlk = ilk.yemli; kartCiz();
    if (a.geri?.[0](d) && t > 0.6 && !tamam) { git(a.geri[1]); return kartCiz(); }
    if (tamam) { if ((tamam -= dt) <= 0) gec(); return; }
    if ((a.bitti?.(d) && t > 0.5) || (a.sn && t > a.sn)) { tamam = 0.35; if (a.bitti) S.disli?.(0.25); return; }
    const h = a.yer?.(d); if (okE) { okE.hidden = !h; if (h) { const m = Math.hypot(h[0] - d.x, h[1] - d.z), y = Math.atan2(-(h[0] - d.x), -(h[1] - d.z)) - d.bak; okE.firstChild.style.transform = `rotate(${(-y * 57.3).toFixed(0)}deg)`; okE.lastChild.textContent = m < 0.8 ? 'burada' : `${m.toFixed(0)} m`; } }
    const s = mod() === 't' && a.isik ? document.querySelector(a.isik[0] === '#' ? a.isik : '#dokun ' + a.isik) : null; if (s !== isik) { isigiSondur(); isik = s; s?.classList.add('ogrIsik'); }
  }
  return { ac, kapat, guncelle, basla, birak, gec, get acik() { return !pen.hidden; }, get durum() { return ders ? [ders.id, no] : null; } };
}
