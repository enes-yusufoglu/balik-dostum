// Balık mezatı: iri balık tablaya konur, dört esnaf artırır. Oyuncu ne zaman vereceğine karar verir; bekleyen kazanabilir de kaybedebilir de.
import { TURLER } from './turler.js';
import { balikCiz } from './balikcizim.js';
import { cizim } from './simge.js';
import { deger, halAlmaz as kucuk, tamAd, tl } from './para.js';
import { oyunGunu } from './saat.js';
import { kayit } from './kayit.js';

export const MEZAT_KG = 0.8;
// bugün mezata çıkanlar cihazda durur: sayfa yenilense de aynı balık yeniden çıkmaz
const DEFTER = () => 'balikdostum.mezat.' + (kayit.id ?? '');
const bugun = () => { try { const v = JSON.parse(localStorage.getItem(DEFTER())); return v?.g === oyunGunu() ? v.l : []; } catch { return []; } };
export const mezatlik = (f) => !kucuk(f) && f.kg >= MEZAT_KG && f.s >= 50 && !bugun().includes(f.no);
// huy: neye fazla para verir. ten, sac, ust: yüz çizimi
const ESNAF = [
  { ad: 'Lokantacı Nuri', huy: 'iri', ten: '#d9a27c', sac: '#3a2b22', ust: '#f4f1ea', sapka: 'asci', biyik: 1, ovgu: 'Bunu fırına verir, masaya bütün koyarım.' },
  { ad: 'Balıkçı Sevim', huy: 'taze', ten: '#e2b08c', sac: '#6b3f2a', ust: '#2f7f86', sapka: 'yazma', biyik: 0, ovgu: 'Gözü cam gibi, bugünün malı bu.' },
  { ad: 'Pazarcı Kadir', huy: 'ucuz', ten: '#b97f58', sac: '#22201e', ust: '#b2552f', sapka: 'kasket', biyik: 1, ovgu: 'Pazarda bunu ben kime satayım be abi.' },
  { ad: 'Otelci Haluk', huy: 'iri', ten: '#dcae8d', sac: '#8d8a85', ust: '#22364d', sapka: '', biyik: 0, ovgu: 'Akşama misafirim var, bana lazım.' },
  { ad: 'Lokantacı Cemal', huy: 'taze', ten: '#cf9670', sac: '#4b4642', ust: '#6d2b36', sapka: '', biyik: 1, ovgu: 'Bunun yanına bir de roka, tamamdır.' },
  { ad: 'Toptancı Rıza', huy: 'ucuz', ten: '#c58d66', sac: '#1d1b1a', ust: '#4d5a3a', sapka: 'kasket', biyik: 0, ovgu: 'Ben kasayla alırım, tek balığa bu para çok.' },
];
const rast = (a, b) => a + Math.random() * (b - a), biri = (l) => l[Math.floor(Math.random() * l.length)];
const ARTIR = ['Benden {}!', '{} veriyorum.', '{} olsun.', 'Yaz bana, {}.', '{}, helal olsun.'], CEKIL = ['Benden bu kadar.', 'Yok, çıkmam daha.', 'Hayrını görsün alan.'], VAZGEC = ['Dur dur, ben vazgeçtim.', 'Yok ya, fazla verdim. Çekiliyorum.'];
const yuz = (e) => `<svg viewBox="0 0 64 64"><path d="M8 64c1-13 10-18 24-18s23 5 24 18z" fill="${e.ust}"/><path d="M25 40h14v9a7 7 0 0 1-14 0z" fill="${e.ten}"/><path d="M17 27c0-13 6-19 15-19s15 6 15 19v3H17z" fill="${e.sac}"/><ellipse cx="32" cy="29" rx="12.500" ry="15" fill="${e.ten}"/><path d="M20 23c2-8 22-8 24 0-7-3-17-3-24 0z" fill="${e.sac}"/><circle cx="27.500" cy="28" r="1.600" fill="#1c1512"/><circle cx="36.500" cy="28" r="1.600" fill="#1c1512"/><path d="M24.500 24.500h5.500M34 24.500h5.500" stroke="${e.sac}" stroke-width="1.700" stroke-linecap="round"/><path d="M32 29v4.500" stroke="#0003" stroke-width="2" stroke-linecap="round"/>${e.biyik ? `<path d="M25 37c3-3.500 11-3.500 14 0-4 .8-10 .8-14 0z" fill="${e.sac}"/>` : '<path d="M28 38c2.500 1.600 5.500 1.600 8 0" stroke="#8a4a3a" stroke-width="1.600" fill="none" stroke-linecap="round"/>'}${{ asci: '<path d="M19 19h26v-4c5-2 4-11-4-10-3-5-15-5-18 0-8-1-9 8-4 10z" fill="#fbfbf8" stroke="#0002"/>', kasket: '<path d="M18 21c0-12 28-12 28 0z" fill="#4b4f52"/><path d="M17 21.500c8-3 22-3 30 0 1 2-1 3-3 2.500-8-1.600-16-1.600-24 0-2 .5-4-.5-3-2.500z" fill="#33373a"/>', yazma: '<path d="M16 40c-3-22 4-34 16-34s19 12 16 34c-2-3-3-8-3.500-14C40 17 24 17 19.500 26 19 32 18 37 16 40z" fill="#c43d4b"/><path d="M20 20c5-7 19-7 24 0" stroke="#f3d27a" stroke-width="1.600" fill="none" stroke-dasharray="1.500 3"/>' }[e.sapka] ?? ''}</svg>`;

document.head.append(Object.assign(document.createElement('style'), { textContent: `
.mezat{width:min(560px,94vw);max-height:92%;overflow:auto;box-sizing:border-box;padding:14px;border-radius:18px;background:#0f2a38;border:1px solid #ffffff24;display:grid;gap:10px}
.mezat .tabla{position:relative;border-radius:12px;background:linear-gradient(#e8f3f6,#bcd3da);box-shadow:inset 0 0 0 5px #7a5230,inset 0 6px 14px #0005;padding:12px 14px 8px;text-align:center;color:#12303d;text-shadow:none} .mezat .tabla canvas{width:min(280px,64%);height:auto;display:block;margin:0 auto;filter:drop-shadow(0 4px 3px #0004)} .mezat .tabla b{font-size:16px} .mezat .tabla small{color:#33525f}
.mezat .fiyat{display:flex;align-items:baseline;justify-content:center;gap:10px;font-size:34px;font-weight:800;color:var(--altin);line-height:1} .mezat .fiyat small{font-size:14px;font-weight:600;color:#a9c6d3} .mezat .fiyat.at{animation:mzAt .35s}
.mezat .soz{min-height:22px;text-align:center;font-weight:700;font-size:16px;color:#fff} .mezat .soz[data-n="1"]{color:#ffd166} .mezat .soz[data-n="2"]{color:#ff8a5c}
.mezat .esn{display:grid;grid-template-columns:repeat(4,1fr);gap:8px} .mezat .esn>div{position:relative;border-radius:12px;background:#17384a;padding:6px 4px;text-align:center;font-size:12px;line-height:1.2;transition:opacity .4s,background .2s;min-width:0} .mezat .esn svg{width:min(62px,70%);height:auto;display:block;margin:0 auto 3px} .mezat .esn .on{background:#2f6b4c;box-shadow:0 0 0 2px #6be3a0} .mezat .esn .yok{opacity:.35} .mezat .esn b{display:block;color:#ffd166;font-size:13px;min-height:16px} .mezat .esn .on svg{animation:mzEl .4s}
.mezat .dug{display:grid!important;grid-template-columns:1.4fr 1fr 1fr;gap:8px} .mezat .dug button{min-height:52px;justify-content:center} .mezat .dug button[aria-disabled=true]{opacity:.4} .mezat .dug [data-k=msat]{order:-1}
@keyframes mzAt{40%{transform:scale(1.14)}} @keyframes mzEl{40%{transform:translateY(-5px)}}
@media (max-width:480px){.mezat .dug{grid-template-columns:1fr 1fr} .mezat .dug [data-k=msat]{grid-column:1/-1} .mezat .fiyat{font-size:29px}}
@media (max-height:520px){.mezat{padding:8px;gap:6px;width:min(640px,94vw)} .mezat .tabla{padding:7px 12px 5px;display:flex;align-items:center;justify-content:center;gap:12px} .mezat .tabla canvas{width:120px;margin:0} .mezat .esn svg{width:34px} .mezat .dug button{min-height:42px} .mezat .fiyat{font-size:25px}}` }));

// kok: pencereye konacak öğe. bitti({ tl, kim }) satışta, cekildi() geri alınca çağrılır
export function mezatAc(f, { el, S, bitti, cekildi, baba, hiz = 1 }) {
  try { localStorage.setItem(DEFTER(), JSON.stringify({ g: oyunGunu(), l: [...bugun(), f.no] })); } catch { /* yer yok */ }
  const taban = deger(f), adim = Math.max(5, Math.round(taban * 0.045 / 5) * 5), yuvarla = (x) => Math.max(5, Math.round(x / 5) * 5);
  const liste = [...ESNAF].sort(() => Math.random() - 0.5).slice(0, 4).map((e) => ({ ...e, son: 0, var_: true, pay: taban * (rast(0.74, 1.2) + (e.huy === 'iri' ? Math.min(0.2, f.kg * 0.035) : e.huy === 'taze' ? (f.s >= 85 ? 0.12 : -0.08) : -0.08) + (baba ? 0.15 : 0)) }));
  let fiyat = yuvarla(taban * 0.55), once = fiyat, lider = null, sayac = 0, ov = 2, bekle = 1.5, saat = 0, kapali = false;
  const c = el('canvas', { width: 420, height: 150 }); balikCiz(c.getContext('2d'), TURLER[f.t], 222, 74, 300, {});
  const yaz = el('div', { className: 'soz', textContent: (baba ? `${baba} bu, meranın babası! ` : '') + `Var mı ${tl(fiyat)} veren?` }), fy = el('div', { className: 'fiyat' }), es = el('div', { className: 'esn' });
  for (const e of liste) { e.el = el('div', { innerHTML: yuz(e) }); e.f = el('b'); e.el.append(el('span', { textContent: e.ad }), e.f); es.append(e.el); }
  const dug = (k, s, y, is, cls = '') => { const b = el('button', { className: cls, onclick: is }); b.dataset.k = 'm' + k; b.yaz = (m) => { b.innerHTML = cizim(s) + `<span>${m}</span>`; }; b.yaz(y); return b; };
  const satD = dug('sat', 'para', 'Sat', () => lider && ver(), 'buyuk'), ovD = dug('ov', 'sohbet', 'Balığı öv (2)', () => ovgu()), cekD = dug('cek', 'kasa', 'Geri çek', () => { dur(); cekildi(); });
  const kok = el('div', { className: 'mezat' }, el('div', { className: 'tabla' }, c, el('div', {}, el('b', { textContent: tamAd(f) }), el('br'), el('small', { textContent: `${f.kg.toFixed(2).replace('.', ',')} kg · %${Math.round(f.s)} taze` }))), fy, yaz, es, el('div', { className: 'dug' }, ovD, satD, cekD));
  const soyle = (m, n = 0) => { yaz.textContent = m; yaz.dataset.n = n; };
  function tazele() {
    fy.innerHTML = `${tl(fiyat)}<small>tezgâh fiyatı ${tl(taban)}</small>`; fy.classList.remove('at'); void fy.offsetWidth; fy.classList.add('at');
    for (const e of liste) { e.el.className = e === lider ? 'on' : e.var_ ? '' : 'yok'; e.f.textContent = e.son ? tl(e.son) : ''; }
    satD.setAttribute('aria-disabled', !lider); satD.yaz(lider ? `Sat · ${tl(fiyat)}` : 'Teklif bekleniyor'); ovD.setAttribute('aria-disabled', !ov); ovD.yaz(ov ? `Balığı öv (${ov})` : 'Övdün');
  }
  function dur() { kapali = true; clearInterval(saat); }
  function ver() { if (kapali) return; dur(); bitti({ tl: fiyat, kim: lider.ad }); }
  function ovgu() {
    if (!ov || kapali) return; ov--; sayac = 0; bekle = 1.3;
    const kizan = liste.filter((e) => e.var_ && e !== lider);
    if (Math.random() < 0.28 && kizan.length) { const e = biri(kizan); e.var_ = false; soyle(`${e.ad}: Abartma be, o kadar da değil!`); }
    else { for (const e of liste) e.pay += taban * rast(0.02, 0.11); soyle(biri(['Şuna bak, parmak gibi et! Bir daha bulamazsınız.', 'Sabah denizdeydi bu, sabah! Kokla istersen.', 'Bunu tutana kadar kolum koptu, acıyın biraz!'])); }
    S.secim(); tazele();
  }
  function adimAt() {
    const l = liste.filter((e) => e.var_ && e !== lider), g = l.filter((e) => e.pay >= fiyat + adim);
    if (g.length) {
      const e = biri(g), sicra = e.pay > fiyat + adim * 4 && Math.random() < 0.3 ? 2 : 1; once = fiyat; fiyat = lider ? yuvarla(fiyat + adim * sicra) : fiyat; lider = e; e.son = fiyat; sayac = 0; bekle = rast(1.1, 2.1);
      soyle(`${e.ad}: ${Math.random() < 0.16 ? e.ovgu + ' ' + tl(fiyat) + '.' : biri(ARTIR).replace('{}', tl(fiyat))}`); S.carpma(0.05); return tazele();
    }
    if (!lider) { fiyat = yuvarla(fiyat * 0.88); bekle = 1.6; soyle(`Çıt yok… ${tl(fiyat)} diyelim, var mı?`); return tazele(); }
    const cik = l.find((e) => !e.gitti); if (cik && !sayac) { cik.gitti = true; cik.var_ = cik.pay >= fiyat + adim; bekle = 1; soyle(`${cik.ad}: ${biri(CEKIL)}`); return tazele(); }
    sayac++; bekle = 1.9; S.tik?.();
    if (sayac === 1) return soyle(`${tl(fiyat)}, ${lider.ad}. Satıyorum…`, 1);
    if (sayac === 2) {
      if (Math.random() < 0.22 && once < fiyat && liste.some((e) => e !== lider && e.son)) { // son veren cayar, bir önceki teklife dönülür
        const e = lider; e.var_ = false; e.son = 0; lider = liste.filter((x) => x.son && x !== e).sort((a, b) => b.son - a.son)[0]; lider.var_ = true; fiyat = lider.son; once = fiyat; sayac = 0; soyle(`${e.ad}: ${biri(VAZGEC)}`); return tazele();
      }
      return soyle(`${tl(fiyat)}, ${lider.ad}. Satıyorum, satıyorum…`, 2);
    }
    ver();
  }
  let son = performance.now();
  saat = setInterval(() => { if (!kok.isConnected) return dur(); const n = performance.now(), dt = Math.min(0.5, (n - son) / 1000); son = n; bekle -= dt * hiz; if (bekle <= 0) adimAt(); }, 120);
  tazele();
  return { kok, dur, odak: satD, get durum() { return { fiyat, lider: lider?.ad, sayac, taban, kapali }; } };
}
