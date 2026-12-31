// Balıklarım penceresi: türler (en büyük, adet, toplam) ve son avlar. Fare, parmak, klavye ve kolla gezilir.
import { kayit } from './kayit.js';
import { para, ENAZ_CM } from './para.js';
import { bulut } from './bulut.js';
import { TURLER, MERALAR, YEMLER, kapali } from './turler.js';
import { balikCiz } from './balikcizim.js';
import { BILGI, boyAdi, boyAdlari, aileAd } from './bilgi.js';
import { suruYazi } from './suru.js';
import { komsu } from './kolarayuz.js';
import { simge as yemSimge } from './simge.js';
import { gunlukOku } from './avgunlugu.js';
import { mevsimYazi, mevsimde } from './mevsim.js';
import { SAPAR } from './huylar.js';
import { saatYaz } from './saat.js';

const stil = document.createElement('style');
stil.textContent = `
#avKaydi{color-scheme:dark;position:fixed;inset:0;z-index:33;display:flex;align-items:center;justify-content:center;background:rgba(10,18,40,.72);color:#eef6fa;font:14px system-ui;text-shadow:none}
#avKaydi[hidden]{display:none}
#avKaydi .pen{display:flex;flex-direction:column;width:min(900px,95vw);height:min(660px,94vh);height:min(660px,94dvh);background:linear-gradient(165deg,#182a49,#0e1a31);border:1px solid rgba(170,196,235,.2);border-radius:20px;overflow:hidden;box-shadow:0 18px 60px #000a}
#avKaydi header,#avKaydi footer{display:flex;align-items:center;gap:8px;padding:12px 16px}
#avKaydi header{border-bottom:1px solid #ffffff18;flex-wrap:wrap} #avKaydi header div{flex:1 1 200px} #avKaydi header b{font-size:18px;display:block} #avKaydi small{color:#a7b6cf} #avKaydi .bulut{display:block;color:#f0874f}
#avKaydi button{font:600 13.5px system-ui;border:0;border-radius:10px;padding:9px 13px;background:#223a5f;color:#eef6fa;cursor:pointer}
#avKaydi button.on{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)}#avKaydi .kapat{background:#f0874f;color:#111c33} #avKaydi .kapat{margin-left:auto}
#avKaydi .ic{flex:1;overflow:auto;padding:12px 14px;display:grid;gap:8px;align-content:start}
#avKaydi .ic.tur{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
#avKaydi .ic button{background:#ffffff0f;text-align:left;font-weight:500;scroll-margin:12px} #avKaydi .ic button:focus{outline:3px solid #fff;outline-offset:1px}
#avKaydi .ic.tur button{display:grid;gap:2px;padding:8px 10px} #avKaydi canvas{width:100%;aspect-ratio:2/1} #avKaydi .yok{opacity:.45} #avKaydi .yok canvas{filter:brightness(0)}
#avKaydi .ic b{font-size:14.5px} #avKaydi .avSat{display:grid;grid-template-columns:minmax(0,1.2fr) 74px minmax(0,1.6fr) auto;gap:10px;align-items:center} #avKaydi .avSat b:nth-child(2){color:#f0874f;text-align:right}
#avKaydi .krt{position:relative} #avKaydi .madY{position:absolute;right:8px;top:7px} #avKaydi .mad{vertical-align:middle;flex:none} #avKaydi .altin{color:#ffcf4a} #avKaydi .gumus{color:#cfdbe2} #avKaydi .bronz{color:#d08a4e} #avKaydi .bosM{color:#ffffff2e}
#avKaydi .ilr{display:flex;align-items:center;gap:4px;margin:5px 0 1px} #avKaydi .ilr i{flex:0 1 190px;height:8px;border-radius:4px;background:#ffffff1f;overflow:hidden;margin-right:8px} #avKaydi .ilr i:after,#avKaydi .dYer i:after{content:'';display:block;height:100%;width:var(--w);background:#8fd6ff;border-radius:4px} #avKaydi .ilr b{font-size:14px;margin-right:7px}
#avKaydi .ic.detay{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:14px} #avKaydi .dUst{background:radial-gradient(ellipse at 50% 30%,#335a98,#122137);border-radius:16px;padding:10px;display:flex;flex-direction:column} #avKaydi .dUst canvas{aspect-ratio:64/30} #avKaydi .dUst.yok{opacity:1} #avKaydi .dUst.yok canvas{opacity:.6}
#avKaydi .dAd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 8px;flex-wrap:wrap} #avKaydi .dAd>b{font-size:24px} #avKaydi .dAd>span{display:flex;gap:7px;align-items:center;font-weight:700} #avKaydi .dAd small{display:block;font-weight:500}
#avKaydi .dBil{display:grid;gap:9px;align-content:start} #avKaydi .dSat{display:grid;grid-template-columns:104px 1fr;gap:10px;font-size:14.5px;line-height:1.4} #avKaydi .dSat small{padding-top:1px} #avKaydi .dSat em{color:#e6d9b4;font-family:Georgia,serif} #avKaydi .dYer{display:grid;grid-template-columns:88px 60px 1fr;gap:8px;align-items:center} #avKaydi .dYer i{height:7px;border-radius:4px;background:#ffffff1f;overflow:hidden}
#avKaydi .dYem{display:flex;flex-wrap:wrap;gap:4px 12px} #avKaydi .dYem span{display:flex;align-items:center;gap:3px} #avKaydi .dYem .sim{font-size:26px} #avKaydi .dAlt{grid-column:1/-1;display:flex;gap:8px} #avKaydi .dAlt button{background:#223a5f!important;font-weight:700!important}
@media (max-height:480px){#avKaydi .dSat{grid-template-columns:78px 1fr;font-size:13.5px} #avKaydi .dYer{grid-template-columns:86px 34px 1fr;gap:6px} #avKaydi .dAlt{order:-1}}
@media (max-width:640px){#avKaydi .ic.detay{grid-template-columns:1fr} #avKaydi .dAlt{order:-1} #avKaydi .dYer{grid-template-columns:84px 44px 1fr}}
#avKaydi .dSol{display:grid;gap:12px;align-content:start} #avKaydi .dAdlar{display:flex;flex-wrap:wrap;gap:3px 14px} #avKaydi .dAdlar span{display:flex;gap:5px;align-items:baseline}
#avKaydi .bos{padding:30px;text-align:center;color:#a7b6cf;grid-column:1/-1}
@media (max-width:560px){#avKaydi .avSat{grid-template-columns:1fr auto;gap:2px 10px}#avKaydi .avSat small:last-child{text-align:right}#avKaydi .ic.tur{grid-template-columns:repeat(auto-fill,minmax(125px,1fr))}}
@media (max-height:480px){#avKaydi header,#avKaydi footer{padding:7px 12px}#avKaydi .pen{height:96vh;height:96dvh}#avKaydi header small{display:none}#avKaydi header div{flex:1 1 120px}}`;
document.head.append(stil);

const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
const kok = el('div', { id: 'avKaydi', hidden: true }), ust = el('header'), ic = el('div', { className: 'ic' });
const kapat = el('button', { className: 'kapat', textContent: matchMedia('(pointer: coarse)').matches ? 'Kapat' : 'Kapat (○ / Esc)', onclick: () => avKaydiAc(false) });
kok.append(el('div', { className: 'pen' }, ust, ic, el('footer', {}, kapat)));
document.body.append(kok);

const kg = (v) => (v < 10 ? v.toFixed(2) : v.toFixed(1)).replace('.', ',') + ' kg';
const tarih = (t) => new Date(t).toLocaleString('tr', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
let sekme = 'tur', suzgec = '', bakilan = '', kayma = 0;
// madalya: türün ulaşabildiği en iri boya göre
const ESIK = [[0.85, 'altin', 'Altın'], [0.6, 'gumus', 'Gümüş'], [0.35, 'bronz', 'Bronz']];
const madalya = (id, t) => (t ? ESIK.findIndex(([e]) => t.buyuk >= TURLER[id].kg[1] * e) : -1);
const pul = (i, b = 26) => `<svg class="mad ${i < 0 ? 'bosM' : ESIK[i][1]}" width="${b}" height="${b}" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2l5 8 5-8" fill="none" stroke="currentColor" stroke-width="3" opacity=".55"/><circle cx="12" cy="15" r="7.5" fill="currentColor"/><path d="M12 10.8l1.3 2.7 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="#0006"/></svg>`;
// türün en bol olduğu meralar ve en sevdiği yemler
const payi = (m, id) => (m.balik[id] ?? 0) / Object.values(m.balik).reduce((a, b) => a + b, 0);
const yerleri = (id) => Object.values(MERALAR).map((m) => [m, payi(m, id)]).filter(([, p]) => p > 0).sort((a, b) => b[1] - a[1]).slice(0, 3)
  .map(([m, p]) => ({ ad: m.ad.split(' ·')[0], p, nok: [...m.noktalar].sort((a, b) => (b.carpan?.[id] ?? 1) - (a.carpan?.[id] ?? 1))[0] }));
// balığın o suda durduğu derinlik
const balikDerin = (id, d) => { const { kat, derin } = TURLER[id]; return Math.max(1, Math.round(kat ? d - (kat[0] + kat[1]) / 2 : d * derin)); };
const durdugu = (id) => { const { kat, derin } = TURLER[id]; return kat ? `Dibin ${String(kat[0]).replace('.', ',')}–${String(kat[1]).replace('.', ',')} m üstünde` : derin > 0.75 ? 'Dipte' : derin > 0.45 ? 'Dibe yakın' : derin > 0.2 ? 'Orta suda' : 'Yüzeye yakın'; };
let ekSatir = () => [];
export const avKaydiEk = (f) => { ekSatir = f; };
const yemleri = (id) => Object.entries(TURLER[id].yem).filter(([k]) => YEMLER[k] && !kapali('yem', k)).sort((a, b) => b[1] - a[1]).slice(0, 3);
const yemAd = (k) => YEMLER[k].replace(/ \(.*/, '');

function turKarti(id, t) {
  const c = el('canvas', { width: 240, height: 120 });
  balikCiz(c.getContext('2d'), TURLER[id], 113, 62, 200, {});
  return el('button', { className: 'krt' + (t ? '' : ' yok'), onclick: () => { bakilan = id; kayma = ic.scrollTop; sekme = 'detay'; ciz(); } }, c, el('i', { className: 'madY', innerHTML: t ? pul(madalya(id, t)) : '' }),
    el('b', { textContent: TURLER[id].ad }), el('span', { textContent: t ? `En büyük ${kg(t.buyuk)}` : 'Henüz tutmadın' }),
    el('small', { textContent: !t ? ' ' : t.adet ? `${t.adet} tutuldu · ${kg(t.kg)}` : 'Eski defterinden' }), ...((n) => (n ? [el('small', { className: 'kovada', textContent: `Buzlukta ${n}` })] : []))(para.liste.filter((f) => f.t === id).length));
}
// en iri balığın günlüğü: yeri, yemi, günü; bu cihazda tutulduysa saati ve havası da
function rekorYazi(id) {
  const e = kayit.enIyi(id), g = gunlukOku(id), v = g && e && Math.abs(g.kg - e.kg) < 0.01 ? g : null;
  return e ? [v && `${v.cm} cm`, MERALAR[e.mera]?.ad.split(' ·')[0], YEMLER[e.yem] && yemAd(e.yem), v ? `saat ${saatYaz(v.s)}, ${v.h}` : '', tarih(e.zaman)].filter(Boolean).join(' · ') : 'Eski defterinden';
}
function detay(id, t) {
  const T = TURLER[id], c = el('canvas', { width: 640, height: 300 }), m = madalya(id, t), y = yerleri(id), enP = y[0]?.p ?? 1; balikCiz(c.getContext('2d'), T, 305, 155, 520, {});
  const sat = (ad, ...c2) => el('div', { className: 'dSat' }, el('small', { textContent: ad }), el('div', {}, ...c2)), sonra = ESIK[(m < 0 ? 3 : m) - 1];
  const geri = el('button', { className: 'geri', textContent: '‹ Bütün türler', onclick: () => { sekme = 'tur'; ciz(); ic.scrollTop = kayma; [...ic.children].find((b) => b.dataset.t === id)?.focus({ preventScroll: true }); } });
  const B = BILGI[id], boylar = boyAdlari(id), ek = ekSatir(id);
  return [el('div', { className: 'dSol' }, el('div', { className: 'dUst' + (t ? '' : ' yok') }, c, el('div', { className: 'dAd' }, el('b', { textContent: T.ad }), el('span', { innerHTML: t ? `${pul(m, 34)}<span>${m < 0 ? 'Madalya yok' : ESIK[m][2] + ' madalya'}<small>${sonra ? `${sonra[2]} için ${kg(T.kg[1] * sonra[0])}` : 'En iri boydan!'}</small></span>` : 'Henüz tutmadın' }))),
    el('div', { className: 'dBil' },
      sat('Senin rekorun', t ? `${kg(t.buyuk)} · ${t.adet ? t.adet + ' tane, ' + kg(t.kg) : 'eski defterinden'}` : 'Yok. Aşağıdaki yerlerde ara.'),
      ...(t?.adet ? [sat('En irisi', rekorYazi(id))] : []),
      sat('Boyu', `${T.cm[0]}–${T.cm[1]} cm · ${T.kg[1] < 1 ? Math.round(T.kg[1] * 1000) + ' grama' : String(T.kg[1]).replace('.', ',') + ' kiloya'} kadar`),
      ...(boylar.length ? [sat('Boya göre adı', el('span', { className: 'dAdlar', innerHTML: boylar.map(([r, ad]) => `<span><b>${ad}</b><small>${r}</small></span>`).join('') }))] : []),
      ...(ENAZ_CM[id] ? [sat('En az boy', `${ENAZ_CM[id]} cm. Altını geri bırak, hal almaz.`)] : []),
      ...ek.filter(([, , sol]) => sol).map(([ad, y]) => sat(ad, y)),
      sat('Ailesi', aileAd(id)),
      sat('Kaptanın notu', el('em', { textContent: T.not })))),
    el('div', { className: 'dBil' },
      sat('En bol yerler', ...y.map((r) => el('span', { className: 'dYer', innerHTML: `<b>${r.ad}</b><i style="--w:${Math.round(r.p / enP * 100)}%"></i><small>${r.nok ? `${r.nok.ad}, ${balikDerin(id, r.nok.derin)} m` : ''}</small>` }))),
      sat('Nerede durur', `${durdugu(id)}. ${B.yer}${SAPAR[id] ? TURLER[id].kat || TURLER[id].derin > 0.6 ? ' Ara sıra orta suya çıkıp şaşırtır.' : ' Ara sıra aşağı kata iner.' : ''}`),
      sat('Sürüsü', suruYazi(id)),
      sat('Saati', B.saat),
      sat('Mevsimi', mevsimYazi(id) + (mevsimde(id) ? ' · şimdi tam zamanı' : '')),
      sat('En iyi yem', el('span', { className: 'dYem', innerHTML: yemleri(id).map(([k]) => `<span>${yemSimge(k)}${yemAd(k)}</span>`).join('') })),
      ...ek.filter(([, , sol]) => !sol).map(([ad, y]) => sat(ad, y)),
      sat('Nasıl tutulur', B.teknik),
      sat('Vuruşu', B.vurus)),
    el('div', { className: 'dAlt' }, geri, ...(t?.adet ? [el('button', { textContent: `Tuttuklarım (${t.adet})`, onclick: () => { suzgec = id; sekme = 'av'; ciz(); } })] : []))];
}
function avSatiri(a) {
  return el('button', { className: 'avSat' }, el('b', { textContent: TURLER[a.tur]?.ad ?? a.tur }), el('b', { textContent: kg(a.kg) }),
    el('small', { textContent: `${MERALAR[a.mera]?.ad.split(' ·')[0] ?? ''} · ${(YEMLER[a.yem] ?? '').replace(/ \(.*/, '')}` }), el('small', { textContent: tarih(a.zaman) }));
}
function ciz() {
  const o = kayit.ozet(), odakta = document.activeElement?.dataset?.s;
  const dugme = (ad, s) => el('button', { textContent: ad, className: sekme === s ? 'on' : '', onclick: () => { sekme = s; suzgec = ''; ciz(); } });
  const turler = dugme('Türler', sekme === 'detay' ? 'detay' : 'tur'), avlar = dugme('Son avlar', 'av');
  turler.onclick = () => { sekme = 'tur'; suzgec = ''; ciz(); }; turler.dataset.s = 'tur'; avlar.dataset.s = 'av';
  ust.replaceChildren(el('div', {}, el('b', { textContent: 'Balıklarım' + (kayit.ad ? ' · ' + kayit.ad : '') }),
    el('small', { textContent: `${o.adet} balık · ${o.kg.toFixed(1)} kg · ${Object.keys(o.turler).length}/${Object.keys(TURLER).length} tür · ${o.puan} puan` }), el('span', { className: 'ilr', innerHTML: `<i style="--w:${Math.round(Object.keys(o.turler).filter((k) => TURLER[k]).length / Object.keys(TURLER).length * 100)}%"></i>` + ESIK.map(([, , ad], i) => `${pul(i, 20)}<b title="${ad}">${Object.keys(o.turler).filter((k) => TURLER[k] && madalya(k, o.turler[k]) === i).length}</b>`).join('') }), el('small', { className: 'bulut', textContent: bulut.durum })), turler, avlar);
  ic.className = 'ic ' + sekme; ic.scrollTop = 0;
  if (sekme === 'tur') ic.replaceChildren(...Object.keys(TURLER).sort((a, b) => !!o.turler[b] - !!o.turler[a]).map((id) => { const b = turKarti(id, o.turler[id]); b.dataset.t = id; return b; }));
  else if (sekme === 'detay') { ic.replaceChildren(...detay(bakilan, o.turler[bakilan])); if (!odakta) ic.querySelector('.geri').focus({ preventScroll: true }); }
  else {
    const l = kayit.sonAvlar(suzgec ? 1e9 : 100).filter((a) => !suzgec || a.tur === suzgec).slice(0, 100);
    ic.replaceChildren(...(suzgec ? [el('button', { textContent: `Yalnız ${TURLER[suzgec].ad} · hepsini göster`, onclick: () => { suzgec = ''; ciz(); } })] : []), ...l.map(avSatiri));
    if (!l.length) ic.append(el('div', { className: 'bos', textContent: 'Henüz balık yok. İlk tuttuğun burada görünür.' }));
  }
  if (odakta) ust.querySelector(`[data-s=${odakta}]`).focus();
}
export function avKaydiAc(acik = true, tur = '') {
  if (!acik) { kok.hidden = true; document.activeElement?.blur(); return; }
  document.exitPointerLock?.();
  sekme = 'tur'; suzgec = ''; if (TURLER[tur]) { bakilan = tur; sekme = 'detay'; } kok.hidden = false; ciz();
}
kayit.dinle(() => { if (!kok.hidden) ciz(); });
bulut.dinle(() => { const n = ust.querySelector('.bulut'); if (n) n.textContent = bulut.durum; });
// tür sayfası uzunsa yukarı aşağı önce sayfayı kaydırır; ucuna gelince düğmelere geçer
kok.kaydir = (y) => { if (sekme !== 'detay') return false; const e = ic.scrollTop; ic.scrollTop += y * 90; return Math.abs(ic.scrollTop - e) > 1; };
// yandaki tür (L1 R1)
kok.yanTur = (y) => { if (sekme !== 'detay') return; const t = kayit.ozet().turler, l = Object.keys(TURLER).sort((a, b) => !!t[b] - !!t[a]); bakilan = l[(l.indexOf(bakilan) + y + l.length) % l.length]; ciz(); };
// açıkken klavye yalnız bu pencereyi yönetir
addEventListener('keydown', (e) => {
  if (kok.hidden || document.getElementById('kolTus')) return;
  e.stopImmediatePropagation();
  if (e.code === 'Escape') { e.preventDefault(); if (sekme === 'detay') return ic.querySelector('.geri').click(); return avKaydiAc(false); }
  const y = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code];
  if (!y) return;
  e.preventDefault();
  if (y[1] && kok.kaydir(y[1])) return;
  const l = [...kok.querySelectorAll('button')], simdi = l.includes(document.activeElement) ? document.activeElement : null;
  const n = simdi ? komsu(l, simdi, ...y) : l[0];
  n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
}, true);
