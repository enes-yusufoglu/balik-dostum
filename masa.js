// Oyun masası: pişti ve okey. Dört kişiye kadar; boş yerlere bilgisayar oturur. Kalkıp dönünce oyun kaldığı yerden sürer.
// Masaya ilk oturan kurucudur: kâğıdı o dağıtır, hamleleri o onaylar, bilgisayarı o oynatır. Kalkarsa sıradaki devralır.
import * as pisti from './pisti.js';
import * as okey from './okey.js';
const KURAL = { pisti, okey }, AD = { pisti: 'Pişti', okey: 'Okey' }, BAS = { pisti: 0, okey: 10 };
const SAYI = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], RENK = ['♠', '♥', '♦', '♣'].map((x) => x + '\uFE0E');
const yazi = (s) => String(s).replace(/[<>&"]/g, '');
const tam = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, liste = (l, n, a, b) => Array.isArray(l) && l.length <= n && l.every((x) => tam(x, a, b));
// dışarıdan gelen durum oyunu bozamaz
export function gecerliDurum(d) {
  if (!d || !KURAL[d.o] || !tam(d.v, 0, 1e9) || !Array.isArray(d.k) || !(d.o === 'okey' ? d.k.length === 4 : d.k.length >= 2 && d.k.length <= 4)) return false;
  const n = d.k.length, en = d.o === 'okey' ? 105 : 51;
  if (!d.k.every((x) => x === 0 || (typeof x === 'string' && x.length < 60)) || !liste(d.p, n, -999, 9999) || d.p.length !== n || !tam(d.s, 0, n - 1) || !tam(d.bas, 0, n - 1) || !tam(d.f, 0, 1) || !tam(d.w, -1, n - 1)) return false;
  if (!liste(d.dst, 106, 0, en) || !Array.isArray(d.e) || d.e.length !== n || !d.e.every((e) => liste(e, 15, 0, en))) return false;
  let hepsi = [...d.dst, ...d.e.flat()];
  if (d.o === 'okey') { if (!tam(d.gs, 0, 103) || !tam(d.a, 0, 1) || !tam(d.bt, -1, 3) || !Array.isArray(d.at) || d.at.length !== 4 || !d.at.every((e) => liste(e, 6, 0, en))) return false; hepsi.push(d.gs, ...d.at.flat()); }
  else { if (!liste(d.y, 52, 0, en) || !tam(d.ac, 0, 3) || !tam(d.son, -1, n - 1) || ![d.al, d.pu, d.ps].every((l) => liste(l, n, 0, 999) && l.length === n)) return false; hepsi.push(...d.y); }
  if (d.ol && (typeof d.ol !== 'object' || !tam(d.ol.k, 0, n - 1))) return false;
  return new Set(hepsi).size === hepsi.length;
}

export function masaKur({ kok, S, bildir, oda, yolla, kule = null, haber = () => '', kutu = () => 'okey', baska = null }) {
  const digerleri = new Map(); let d = null, acik = false, geldim = 0, saat = 0, varT = 0, bekle = 0, sonKurucu = null, degisim = 0, son = '', raf = Array(30).fill(null), sec = null, elNo = '', surukle = null, bitir = null, ekle = null, eskiV = 0, acildi = 0;
  const ben = () => String(oda.kimlik || 'ben');
  const kisiler = () => [...(acik ? [{ id: ben(), s: geldim }] : []), ...[...digerleri].map(([id, v]) => ({ id, s: v.s }))].sort((a, b) => a.s - b.s || (a.id < b.id ? -1 : 1));
  const kurucu = () => kisiler()[0]?.id ?? ben(), kurucuMu = () => kurucu() === ben(), var_ = (id) => id === ben() ? acik : digerleri.has(id);
  const yerim = () => (d ? d.k.indexOf(ben()) : -1);
  const adi = (i) => { const id = d.k[i]; return id === ben() ? 'Sen' : id && digerleri.has(id) ? digerleri.get(id).ad : `Bilgisayar${d.k.length > 2 ? ' ' + (i + 1) : ''}`; };
  const duyur = () => { varT = 3; yolla({ t: 'var', s: geldim, ...(d && kurucuMu() ? { d } : {}) }); };
  const degisti = () => { degisim = saat; bekle = 0; son = ''; };

  function yeniEl(o, bastan) {
    const ids = kisiler().map((x) => x.id), n = o === 'okey' || ids.length > 2 ? 4 : 2, ayni = d && d.o === o && d.k.length === n && !bastan;
    const k = ayni ? d.k.map((x) => (x && ids.includes(x) ? x : 0)) : Array(n).fill(0); for (const id of ids) if (!k.includes(id)) { const i = k.indexOf(0); if (i >= 0) k[i] = id; }
    const p = ayni && d.w < 0 ? d.p : Array(n).fill(BAS[o]), v = (d?.v ?? eskiV) + 1, bas = ayni ? (d.bas + 1) % n : 0;
    d = KURAL[o].yeni(k, p, bas); d.v = v; d.ol = null; degisti(); S.secim(); duyur();
  }
  function oyna(m) { const ol = KURAL[d.o].uygula(d, m); if (!ol) return false; d.v++; d.ol = ol; degisti(); sesi(ol); return true; }
  function sesi(ol) {
    if (!acik) return; const benimki = ol.k === yerim();
    if (ol.t === 'bitti' || ol.bitti) return d.w === yerim() || ol.k === yerim() && ol.t === 'bitti' ? S.basari() : S.uyari(); if (ol.pisti) return S.basari(); S.carpma?.(d.o === 'okey' ? 0.25 : 0.12); if (!benimki && !d.f && d.s === yerim()) S.tik();
  }
  function hamle(m) {
    if (!d || d.f || d.s !== yerim()) return false; const v = d.v; if (!oyna(m)) return false;
    if (kurucuMu()) duyur(); else yolla({ t: 'h', v, m }); ciz(); return true;
  }
  function geldi(kim, y, ad) {
    if (!kim || kim === ben()) return;
    if (y.t === 'cik') { if (digerleri.delete(kim) && acik) { bildir(`${yazi(ad ?? 'Arkadaşın')} masadan kalktı.`, 2.5); son = ''; } return; }
    if (y.t === 'var') {
      const yeni = !digerleri.has(kim); if (yeni && digerleri.size >= 9) return; digerleri.set(kim, { ad: yazi(ad ?? 'Arkadaşın').slice(0, 12), s: Number.isFinite(+y.s) ? +y.s : 0, t: saat }); if (yeni) son = '';
      if (yeni && acik) { bildir(`${yazi(ad ?? 'Arkadaşın')} masaya oturdu.`, 2.5); varT = 0; }
      if (acik && y.d && kurucu() === kim && gecerliDurum(y.d) && (!d || sonKurucu !== kim || y.d.v > d.v || (y.d.v < d.v && saat - degisim > 2.5))) {
        const ilk = !d || sonKurucu !== kim || y.d.v !== d.v; sonKurucu = kim; d = y.d; if (ilk) { degisti(); if (d.ol) sesi(d.ol); }
      }
      return;
    }
    if (y.t === 'h' && acik && kurucuMu() && d && !d.f && y.v === d.v && d.k[d.s] === kim) { if (oyna(y.m)) duyur(); }
  }
  function adim(dt) {
    saat += dt; for (const [id, v] of digerleri) if (saat - v.t > 11 || !oda.acik) { digerleri.delete(id); son = ''; }
    if (!acik) return; if (!d && kutu() in KURAL && kurucuMu() && saat - acildi > 0.4) yeniEl(kutu(), true); if ((varT -= dt) <= 0) duyur();
    if (d && kurucuMu()) {
      sonKurucu = ben(); let yer = false; // kalkanın yerine bilgisayar, yeni gelen bilgisayarın yerine
      d.k.forEach((id, i) => { if (id && !var_(id)) { d.k[i] = 0; yer = true; } }); for (const { id } of kisiler()) if (!d.k.includes(id)) { const i = d.k.indexOf(0); if (i >= 0) { d.k[i] = id; yer = true; } } if (yer) { d.v++; son = ''; duyur(); }
      bekle += dt; const kim = d.k[d.s];
      if (d.f) { if (digerleri.size && bekle > 15) yeniEl(d.o); }
      else if (!kim ? bekle > (d.ol?.t === 'al' ? 1.7 : d.o === 'okey' ? 0.75 : 1) : digerleri.size && bekle > 45) { const m = KURAL[d.o].bot(d, d.s); if (oyna(m) || (d.o === 'pisti' && oyna(d.e[d.s][0]))) duyur(); else bekle = 0; }
    }
    ciz();
  }

  // ---- görünüm
  const kart = (c, ek = '', b = false) => `<${b ? 'button' : 'i'} class="kt ${c < 0 ? 'ters' : (Math.floor(c / 13) + 1) % 4 > 1 ? 'kz' : ''} ${ek}" ${b ? `data-c="${c}" aria-label="${SAYI[c % 13]} ${['maça', 'kupa', 'karo', 'sinek'][Math.floor(c / 13)]}"` : ''}>${c < 0 ? '' : `<b>${SAYI[c % 13]}</b><s>${RENK[Math.floor(c / 13)]}</s>`}</${b ? 'button' : 'i'}>`;
  const tas = (t, ek = '') => { if (t === null || t === undefined) return ''; const ok = !okey.deger(d, t); return `<i class="ts r${t >= 104 ? 4 : okey.renk(t)} ${ok ? 'ok' : ''} ${ek}">${t >= 104 ? '★' : okey.sayi(t) + 1}</i>`; };
  function mesaj() {
    const o = d.ol, h = haber(); if (h) return `<em>${yazi(h)}</em>`; const s = d.s === yerim();
    const bn = o && o.k === yerim(), ne = !o ? '' : o.pisti ? `${bn ? '' : adi(o.k) + ' '}${o.pisti === 20 ? 'vale piştisi' : 'pişti'} yaptı${bn ? 'n' : ''}!` : o.t === 'al' ? (bn ? `${o.sayi} kâğıt aldın.` : `${adi(o.k)} ${o.sayi} kâğıt aldı.`) : o.t === 'yan' && !bn ? `${adi(o.k)} yandan aldı.` : '';
    if (d.f) return ''; if (yerim() < 0) return 'Bu eli izliyorsun, sonraki elde oturursun.';
    return `${ne} ${s ? (d.o === 'pisti' ? 'Sıra sende.' : d.a ? 'Sıra sende: ortadan çek ya da yandakini al.' : bitir !== null ? 'Elin bitiyor!' : 'Bir taş at.') : `Sıra: ${adi(d.s)}.`}`;
  }
  function rafKur() {
    const y = yerim(), e = y >= 0 ? d.e[y] : [], no = d.o + d.bas + ':' + d.gs + ':' + d.p; if (elNo !== no) { elNo = no; raf = Array(30).fill(null); sec = null; }
    const bos = raf.every((x) => x === null); raf = raf.map((t) => (e.includes(t) ? t : null)); if (sec !== null && !e.includes(raf[sec])) sec = null;
    if (bos && e.length) return dizle(false); for (const t of e) if (!raf.includes(t)) { let i = raf.lastIndexOf(null); while (i > 0 && raf[i - 1] === null) i--; raf[i] = t; ekle = t; }
  }
  function dizle(cift) {
    const e = d.e[yerim()]; if (!e) return; const r = cift ? okey.ciftler(d, e) : okey.diz(d, e), gr = cift ? r.cift : r.per, art = [...(cift ? r.tek : r.acik)].sort((a, b) => okey.renk(a) - okey.renk(b) || okey.sayi(a) - okey.sayi(b));
    raf = Array(30).fill(null); sec = null; let i = 0; for (const g of gr) { const s = i % 15; if (s + g.length > 15) i += 15 - s; if (i + g.length > 30) { art.unshift(...g); continue; } for (const t of g) raf[i++] = t; if (i % 15) i++; }
    let q = 29; for (const t of [...art].reverse()) { while (raf[q] !== null) q--; raf[q--] = t; }
  }
  const bitirBak = () => { bitir = null; const y = yerim(); if (d.o !== 'okey' || d.f || d.a || d.s !== y || y < 0) return; const e = d.e[y]; if (okey.diz(d, e).sayi < 13 && okey.ciftler(d, e).sayi < 7) return; for (const t of e) if (okey.bitermi(d, e.filter((x) => x !== t))) { bitir = t; return; } };
  const kisiKart = (i, ic) => `<div class="ki ${d.s === i && !d.f ? 'sr' : ''}"><span>${adi(i)}</span>${ic}</div>`;
  function govde() {
    if (!d) return kurucuMu() && !baska ? `<div class="sec"><p>Ne oynayalım?</p><button data-o="pisti">${kart(26 + 9)}${kart(10)}<b>Pişti</b><small>51 puan, 2–4 kişi</small></button><button data-o="okey"><i class="ts r0">7</i><i class="ts r2">8</i><b>Okey</b><small>4 kişi, 10 puandan düşülür</small></button>${kule ? `<button data-k="kule"><u></u><b>Denge kulesi</b><small>${kule.kim().length ? yazi(kule.kim()[0]) + ' oynuyor' : '2 kişi, deviren kaybeder'}</small></button>` : ''}</div>` : '<div class="sec"><p>Masa hazırlanıyor…</p></div>';
    const y = yerim(), n = d.k.length, ba = Math.max(0, y);
    if (d.f) return sonuc();
    if (d.o === 'pisti') {
      const al = d.ol?.t === 'al' && saat - degisim < 1.4, ust = al ? [d.ol.u, d.ol.c].filter((x) => tam(x, 0, 51)) : d.y.slice(-3);
      const rak = Array.from({ length: n - 1 }, (_, i) => (ba + n - 1 - i) % n).map((i) => kisiKart(i, `<div class="el">${kart(-1).repeat(d.e[i].length)}</div><small>${d.al[i]} kâğıt</small>`)).join('');
      return `<div class="rk">${rak}</div><div class="or"><div class="dst">${d.dst.length ? kart(-1) : ''}<small>${d.dst.length}</small></div><div class="yg ${al ? 'al' : ''}">${ust.map((c, i) => kart(!al && d.y.length - ust.length + i < d.ac ? -1 : c, 'y' + (i + 3 - ust.length))).join('')}<small>${al ? '' : d.y.length || 'boş'}</small></div></div><div class="ms">${mesaj()}</div><div class="bn ${d.s === y ? 'sr' : ''}">${y < 0 ? '' : d.e[y].map((c) => kart(c, '', true)).join('')}</div>`;
    }
    const cek = d.s === y && d.a, at = d.s === y && !d.a, sol = (ba + 3) % 4;
    const rak = [3, 2, 1].map((q) => (ba + q) % 4).map((i) => kisiKart(i, i === sol ? `<button class="yer ${cek && d.at[i].length ? 'par' : ''}" data-h="y" aria-label="Yandakini al">${tas(d.at[i].at(-1))}</button>` : `<div class="yer">${tas(d.at[i].at(-1))}</div>`)).join('');
    return `<div class="rk">${rak}</div><div class="or"><button class="cek ${cek ? 'par' : ''}" data-h="c" aria-label="Ortadan çek"><i class="ts ters"></i><small>${d.dst.length}</small></button><div class="gs">${tas(d.gs)}<small>gösterge</small></div><button class="yer at ${at ? 'par' : ''}" data-h="t" aria-label="Taş at">${tas(d.at[ba].at(-1)) || '<small>at</small>'}</button>${bitir !== null ? '<button class="btr" data-h="b">Bitir</button>' : ''}</div><div class="ms">${mesaj()}</div>
<div class="ist">${raf.map((t, i) => `<button class="go ${sec === i ? 'se' : ''} ${t !== null && t === ekle ? 'yn' : ''}" data-r="${i}">${tas(t)}</button>`).join('')}</div><div class="al2"><button data-d="0">Diz</button><button data-d="1">Çift diz</button></div>`;
  }
  function sonuc() {
    const okm = d.o === 'okey', bas = okm ? (d.bt < 0 ? 'Taş bitti, berabere' : `${adi(d.bt)} ${d.bt === yerim() ? 'bitirdin!' : 'bitirdi.'}${d.tur === 2 ? ' Çiftten.' : ''}${d.ok ? ' Okeyle!' : ''}`) : 'El bitti';
    const el = okm && d.bt >= 0 ? (() => { const e = d.e[d.bt], g = d.tur === 2 ? okey.ciftler(d, e) : okey.diz(d, e); return `<div class="acik">${(g.cift ?? g.per).map((p) => `<span>${p.map((t) => tas(t)).join('')}</span>`).join('')}${(g.tek ?? []).length ? `<span>${g.tek.map((t) => tas(t)).join('')}</span>` : ''}</div>`; })() : '';
    return `<div class="sn"><h3>${d.w >= 0 ? (d.w === yerim() ? 'Oyunu kazandın!' : `Oyunu ${adi(d.w)} kazandı.`) : bas}</h3>${el}<table>${d.k.map((_, i) => `<tr class="${i === d.w ? 'kz' : ''}"><td>${adi(i)}</td><td>${okm ? '' : `+${d.pu[i]}${d.ps[i] ? ` (${d.ps[i]} pişti)` : ''}`}</td><td><b>${d.p[i]}</b></td></tr>`).join('')}</table>${kurucuMu() ? `<button class="yeni" data-o="${d.o}">${d.w >= 0 ? 'Yeniden oyna' : 'Yeni el'}</button>` : '<p>Yeni el dağıtılıyor…</p>'}</div>`;
  }
  function ciz() {
    if (surukle?.oynadi) return; const al = d?.ol?.t === 'al' && saat - degisim < 1.4, im = [d?.v, d?.o, d?.f, d?.k, sec, raf, kurucuMu(), al, haber(), digerleri.size, !d && kule?.kim().join()].join('|'); if (im === son) return; son = im;
    if (d?.o === 'okey') { rafKur(); bitirBak(); son = [d.v, d.o, d.f, d.k, sec, raf, kurucuMu(), al, haber(), digerleri.size].join('|'); }
    kok.className = d ? d.o + (d.f ? ' bt' : '') : '';
    kok.innerHTML = `<div class="ust"><b>${d ? AD[d.o] : 'Oyun masası'}</b>${d && !d.f ? `<div class="pn">${d.k.map((_, i) => `<span class="${i === yerim() ? 'bn_' : ''}">${adi(i)} <b>${d.p[i]}</b></span>`).join('')}</div>` : '<div class="pn"></div>'}${d && kurucuMu() ? `<button data-k="degis">${baska ? 'Başka oyun' : 'Oyun seç'}</button>` : ''}</div><div class="gv">${govde()}</div>`; ekle = null;
  }
  const tasAt = (i) => { const t = raf[i]; if (t === null || t === undefined) return; if (hamle([t === bitir ? 'b' : 't', t])) sec = null; };
  const tasi = (a, b) => { [raf[a], raf[b]] = [raf[b], raf[a]]; sec = null; S.tik(); };
  function bas(b) {
    const v = b.dataset;
    if (v.k === 'kule') return kule.ac();
    if (v.k === 'degis' && baska) return baska();
    if (v.k === 'degis') { if (kurucuMu() && d) { eskiV = d.v; d = null; son = ''; ciz(); } return; }
    if (v.o) { if (kurucuMu()) { yeniEl(v.o, d?.o !== v.o); ciz(); } return; }
    if (v.c !== undefined) { if (!hamle(+v.c)) S.tik(); return; }
    if (v.d !== undefined) { dizle(v.d === '1'); S.disli?.(0.5); son = ''; ciz(); return; }
    if (v.h === 'c' || v.h === 'y') { if (!hamle([v.h])) S.tik(); return; }
    if (v.h === 't') { if (sec !== null) tasAt(sec); else bildir('Önce atacağın taşı seç.', 2); ciz(); return; }
    if (v.h === 'b') { if (bitir !== null) hamle(['b', bitir]); return; }
    if (v.r !== undefined) { const i = +v.r; if (sec === null) { if (raf[i] !== null) { sec = i; S.tik(); } } else if (sec === i) { if (d.s === yerim() && !d.a) tasAt(i); else sec = null; } else tasi(sec, i); son = ''; ciz(); }
  }
  kok.addEventListener('click', (e) => { if (surukle?.bitti && performance.now() - surukle.bitti < 80) return; const b = e.target.closest('button'); if (b && kok.contains(b)) bas(b); });
  // taşı parmakla ya da fareyle sürükleme
  kok.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-r]'), i = b ? +b.dataset.r : -1; surukle = b && raf[i] !== null ? { i, b, x: e.clientX, y: e.clientY, id: e.pointerId } : null; });
  addEventListener('pointermove', (e) => { const s = surukle; if (!s || s.bitti || e.pointerId !== s.id) return; const x = e.clientX - s.x, y = e.clientY - s.y; if (!s.oynadi && Math.hypot(x, y) < 8) return; s.oynadi = true; const t = s.b.firstElementChild; if (t) { t.style.cssText = `transform:translate(${x}px,${y}px) scale(1.12);z-index:5;pointer-events:none;position:relative`; } });
  const birak = (e) => { const s = surukle; if (!s || s.bitti || e.pointerId !== s.id) return; if (!s.oynadi) { surukle = null; return; } s.oynadi = false; s.bitti = performance.now(); const h = e.type === 'pointerup' && document.elementFromPoint(e.clientX, e.clientY)?.closest?.('#masaPen button'); if (h?.dataset.r !== undefined) tasi(s.i, +h.dataset.r); else if (h?.dataset.h === 't' || h?.dataset.h === 'b') tasAt(s.i); son = ''; ciz(); };
  addEventListener('pointerup', birak); addEventListener('pointercancel', birak);
  kok.at = () => { if (d?.o === 'okey' && sec !== null) { tasAt(sec); ciz(); } }; // kolda ▢: seçili taşı at

  const masa = {
    get acik() { return acik; }, digerleri, geldi, adim, get d() { return d; }, set d(v) { d = v; degisti(); }, hamle, raf: () => raf,
    ac() { if (acik) return; acik = true; acildi = saat; if (d && d.o !== kutu() && kutu() in KURAL && !digerleri.size) { eskiV = d.v; d = null; } geldim = Date.now(); sonKurucu = null; varT = 0; son = ''; if (d && digerleri.size && !kurucuMu()) d = null; kok.hidden = false; S.secim(); adim(0); },
    kapat() { if (!acik) return; yolla({ t: 'cik' }); acik = false; surukle = null; kok.hidden = true; S.secim(); },
  };
  stil(); return masa;
}

function stil() {
  const s = document.createElement('style'); s.textContent = `#masaPen{position:fixed;inset:0;z-index:26;box-sizing:border-box;padding:calc(8px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left));display:flex;flex-direction:column;background:radial-gradient(circle at 50% 42%,#23684f,#123f31 75%);color:#f3f7f2;font:500 13px system-ui;user-select:none;-webkit-user-select:none;overflow:hidden;--kw:clamp(44px,min(15vw,13.5vh),84px);--tw:min(calc((100vw - 60px)/15),52px,9.6vh)}
#masaPen[hidden]{display:none} #masaPen button{font:600 13px system-ui;color:inherit;border:0;background:none;padding:0;cursor:pointer;touch-action:none} #masaPen .ust{display:flex;align-items:center;gap:10px;min-height:42px;padding-right:50px} #masaPen .ust>b{font-size:15px} #masaPen .ust button{background:#0003;border-radius:10px;padding:0 12px;height:36px;font-size:12px}
#masaPen .pn{flex:1;display:flex;gap:5px;justify-content:center;flex-wrap:wrap;font-size:11.5px} #masaPen .pn span{background:#0003;border-radius:8px;padding:3px 9px} #masaPen .pn .bn_{background:#ffffff26}
#masaPen .gv{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;gap:4px} #masaPen small{font-size:11px;opacity:.8;font-weight:500}
#masaPen .rk{display:flex;gap:min(5vw,46px);justify-content:center} #masaPen .ki{display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px 12px 5px;border-radius:12px;min-width:70px} #masaPen .sr{background:#ffffff1c;box-shadow:inset 0 0 0 1.5px #ffd98a90} #masaPen .ki .kt{width:22px;height:31px;border-radius:4px;margin-left:-9px} #masaPen .ki .kt:first-child{margin-left:0} #masaPen .el{display:flex;min-height:31px}
#masaPen .kt{display:grid;align-content:center;justify-items:center;width:var(--kw);height:calc(var(--kw)*1.42);border-radius:8px;background:#fdfcf7;color:#1c2226;font-style:normal;box-shadow:0 2px 5px #0006;box-sizing:border-box;line-height:1} #masaPen .kt.kz{color:#c5281f} #masaPen .kt b{font-size:calc(var(--kw)*.42)} #masaPen .kt s{text-decoration:none;font-size:calc(var(--kw)*.46);margin-top:2px} #masaPen .kt.ters{background:repeating-linear-gradient(45deg,#1f4f86 0 4px,#2d6bab 4px 8px);border:2.5px solid #f3f1e8}
#masaPen .or{display:flex;gap:min(7vw,54px);align-items:center;justify-content:center} #masaPen .dst,#masaPen .yg,#masaPen .gs,#masaPen .cek{display:grid;justify-items:center;gap:3px} #masaPen .yg{grid-template-columns:calc(var(--kw)*1.9);min-height:calc(var(--kw)*1.42 + 18px);align-content:end} #masaPen .yg .kt{grid-area:1/1} #masaPen .y0{transform:translateX(-26%) rotate(-9deg)} #masaPen .y1{transform:translateX(-6%) rotate(5deg)} #masaPen .y2{transform:translateX(12%) rotate(-2deg)} #masaPen .yg.al .kt{box-shadow:0 0 0 3px #ffd35c,0 4px 12px #0007}
#masaPen .ms{min-height:18px;text-align:center;font-size:12.5px} #masaPen .ms em{font-style:normal;background:#e5533d;border-radius:8px;padding:3px 10px} #masaPen .bn{display:flex;gap:8px;padding:8px 14px;border-radius:16px;min-height:calc(var(--kw)*1.42)} #masaPen .bn .kt{transition:transform .12s} @media(hover:hover){#masaPen .bn .kt:hover{transform:translateY(-6px)}}
#masaPen .ts{display:grid;place-items:center;width:var(--tw);height:calc(var(--tw)*1.36);border-radius:calc(var(--tw)*.13);background:linear-gradient(#fffdf3,#efe6cd);box-shadow:0 2px 3px #0007,inset 0 -2px 0 #d8caa4;font:700 calc(var(--tw)*.56)/1 system-ui;font-style:normal;box-sizing:border-box} #masaPen .r0{color:#cf2a20} #masaPen .r1{color:#20262b} #masaPen .r2{color:#1f62bd} #masaPen .r3{color:#c98500} #masaPen .r4{color:#3a8f57} #masaPen .ts.ok{box-shadow:0 0 0 2px #ffcf4a,0 2px 3px #0007} #masaPen .ts.ters{background:linear-gradient(#e9dfc3,#cfc19a)}
#masaPen .yer{display:grid!important;place-items:center;min-width:calc(var(--tw) + 10px);height:calc(var(--tw)*1.36 + 8px);border-radius:9px;background:#0002!important} #masaPen .par{box-shadow:0 0 0 2px #ffd98a!important;background:#ffd98a2b!important;border-radius:9px} #masaPen .cek{padding:3px 8px!important} #masaPen .btr{background:#ffcf4a!important;color:#23180a!important;border-radius:12px;padding:0 20px!important;height:46px;font-size:15px!important}
#masaPen .ist{display:grid;grid-template-columns:repeat(15,calc(var(--tw) + 1px));grid-auto-rows:calc(var(--tw)*1.36 + 6px);background:linear-gradient(#8d5a30,#6d4020 49%,#4d2b14 50%,#8a562d 51%,#6a3d1e);border-radius:10px;padding:3px 8px;box-shadow:0 4px 10px #0007} #masaPen .go{display:grid;place-items:center;border-radius:6px} #masaPen .se .ts{transform:translateY(-7px);box-shadow:0 0 0 2.5px #fff,0 6px 9px #0008} #masaPen .yn .ts{animation:masaYeni .5s} @keyframes masaYeni{from{transform:translateY(-26px)}} #masaPen .al2{display:flex;gap:8px} #masaPen .al2 button{background:#0003;border-radius:10px;height:34px;padding:0 16px;font-size:12px}
#masaPen .sec{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;max-width:680px} #masaPen .sec p{flex:0 0 100%;text-align:center;margin:0;font-size:15px} #masaPen .sec button{display:grid;grid-template-columns:auto auto;justify-content:center;justify-items:center;gap:5px 6px;width:min(200px,42vw);min-height:150px;padding:16px 8px!important;border-radius:16px;background:#0003;--kw:46px;--tw:40px} #masaPen .sec b:not(.kt b),#masaPen .sec small{grid-column:1/-1} #masaPen .sec button>b{font-size:16px}
#masaPen .sec u{grid-column:1/-1;width:44px;height:60px;background:repeating-linear-gradient(#e2bd86 0 9px,#a87a45 9px 10px);clip-path:polygon(0 0,100% 0,100% 50%,72% 50%,72% 66%,100% 66%,100% 100%,0 100%)} #masaPen .sn{display:grid;justify-items:center;gap:10px;background:#0003;border-radius:18px;padding:14px 24px;max-width:94vw} #masaPen .sn h3{margin:0;font-size:17px} #masaPen .sn table{border-collapse:collapse} #masaPen .sn td{padding:3px 12px;font-variant-numeric:tabular-nums} #masaPen .sn td:last-child{text-align:right} #masaPen tr.kz{color:#ffd98a} #masaPen .yeni{background:#ffcf4a!important;color:#23180a!important;border-radius:12px;padding:0 24px!important;height:46px} #masaPen .acik{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;--tw:26px} #masaPen .acik span{display:flex;gap:1px} #masaPen .sn p{margin:0;font-size:12px;opacity:.85}
#masaPen .kolodak{outline-offset:1px} @media(max-height:430px){#masaPen{--kw:clamp(40px,14vh,60px);--tw:min(calc((100vw - 60px)/15),11.4vh,46px);padding-block:4px} #masaPen .ust{min-height:38px} #masaPen .gv{justify-content:space-between} #masaPen.okey .al2{position:absolute;right:12px;top:56px;flex-direction:column} #masaPen.okey .rk .ts,#masaPen.okey .or .ts{--tw:30px} #masaPen.okey .rk .yer{--tw:30px} #masaPen.okey .or .yer{--tw:30px} #masaPen.okey .ki{padding-block:2px;gap:1px}}`;
  document.head.append(s);
}
