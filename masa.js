// Oyun masası: pişti ve okey. Dört kişiye kadar; boş yerlere bilgisayar oturur. Kalkıp dönünce oyun kaldığı yerden sürer.
// Masaya ilk oturan kurucudur: kâğıdı o dağıtır, hamleleri o onaylar, bilgisayarı o oynatır. Kalkarsa sıradaki devralır.
import * as pisti from './pisti.js';
import * as okey from './okey.js';
import * as tavla from './tavla.js';
const KURAL = { pisti, okey, tavla }, AD = { pisti: 'Pişti', okey: 'Okey', tavla: 'Tavla' }, BAS = { pisti: 0, okey: 10, tavla: 0 };
const ZAR = { 11: 'Hep yek', 22: 'Dubara', 33: 'Dü se', 44: 'Dört cihar', 55: 'Dü beş', 66: 'Düşeş', 21: 'İki bir', 31: 'Se yek', 32: 'Seba-i dü', 41: 'Cihar-ı yek', 42: 'Cihar-ı dü', 43: 'Cihar-ı se', 51: 'Penc-ü yek', 52: 'Penc-i dü', 53: 'Penc-ü se', 54: 'Beş dört', 61: 'Şeş yek', 62: 'Şeş-i dü', 63: 'Şeş-ü se', 64: 'Şeş-i cihar', 65: 'Şeş beş' };
const zarAdi = ([a, b]) => ZAR[Math.max(a, b) * 10 + Math.min(a, b)] ?? '';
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
  if (d.o === 'tavla') { if (!tavla.gecerliDurum(d, tam) || (d.f && !tam(d.kz, 0, 1))) return false; }
  else if (d.o === 'okey') { if (!tam(d.gs, 0, 103) || !tam(d.a, 0, 1) || !tam(d.bt, -1, 3) || !Array.isArray(d.at) || d.at.length !== 4 || !d.at.every((e) => liste(e, 6, 0, en))) return false; hepsi.push(d.gs, ...d.at.flat()); }
  else { if (!liste(d.y, 52, 0, en) || !tam(d.ac, 0, 3) || !tam(d.son, -1, n - 1) || ![d.al, d.pu, d.ps].every((l) => liste(l, n, 0, 999) && l.length === n)) return false; hepsi.push(...d.y); }
  if (d.ol && (typeof d.ol !== 'object' || !tam(d.ol.k, 0, n - 1))) return false;
  return new Set(hepsi).size === hepsi.length;
}

export function masaKur({ kok, S, bildir, oda, yolla, kule = null, haber = () => '', kutu = () => 'okey', baska = null }) {
  const digerleri = new Map(); let d = null, acik = false, geldim = 0, saat = 0, varT = 0, bekle = 0, sonKurucu = null, degisim = 0, son = '', raf = Array(30).fill(null), sec = null, elNo = '', surukle = null, bitir = null, ekle = null, eskiV = 0, acildi = 0, atildi = '', gecT = 0, tsec = null, gosV = -1;
  const zarNo = () => `${d.n}:${d.p}:${d.z}`; // zarlar atılana dek kapalı durur
  const ben = () => String(oda.kimlik || 'ben');
  const kisiler = () => [...(acik ? [{ id: ben(), s: geldim }] : []), ...[...digerleri].map(([id, v]) => ({ id, s: v.s }))].sort((a, b) => a.s - b.s || (a.id < b.id ? -1 : 1));
  const kurucu = () => kisiler()[0]?.id ?? ben(), kurucuMu = () => kurucu() === ben(), var_ = (id) => id === ben() ? acik : digerleri.has(id);
  const yerim = () => (d ? d.k.indexOf(ben()) : -1);
  const adi = (i) => { const id = d.k[i]; return id === ben() ? 'Sen' : id && digerleri.has(id) ? digerleri.get(id).ad : `Bilgisayar${d.k.length > 2 ? ' ' + (i + 1) : ''}`; };
  const duyur = () => { varT = 3; yolla({ t: 'var', s: geldim, ...(d && kurucuMu() ? { d } : {}) }); };
  const degisti = () => { degisim = saat; bekle = 0; son = ''; };

  function yeniEl(o, bastan) {
    const ids = kisiler().map((x) => x.id), n = o === 'okey' || (ids.length > 2 && o !== 'tavla') ? 4 : 2, ayni = d && d.o === o && d.k.length === n && !bastan;
    const k = ayni ? d.k.map((x) => (x && ids.includes(x) ? x : 0)) : Array(n).fill(0); for (const id of ids) if (!k.includes(id)) { const i = k.indexOf(0); if (i >= 0) k[i] = id; }
    const p = ayni && d.w < 0 ? d.p : Array(n).fill(BAS[o]), v = (d?.v ?? eskiV) + 1, bas = ayni ? (o === 'tavla' && tam(d.kz, 0, 1) ? d.kz : (d.bas + 1) % n) : 0;
    d = KURAL[o].yeni(k, p, bas); d.v = v; d.ol = null; degisti(); S.secim(); duyur();
  }
  function oyna(m) { const ol = KURAL[d.o].uygula(d, m); if (!ol) return false; d.v++; d.ol = ol; degisti(); sesi(ol); return true; }
  function sesi(ol) {
    if (!acik) return; const benimki = ol.k === yerim();
    if (ol.t === 'bitti' || ol.bitti) return d.w === yerim() || ol.k === yerim() && ol.t === 'bitti' ? S.basari() : S.uyari(); if (ol.pisti) return S.basari(); if (d.o === 'tavla') { S.carpma?.(ol.t === 'kir' ? 0.4 : 0.2); if (!d.f && !benimki && d.s === yerim()) S.tik(); return; } S.carpma?.(d.o === 'okey' ? 0.25 : 0.12); if (!benimki && !d.f && d.s === yerim()) S.tik();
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
      else if (!kim ? bekle > (d.ol?.t === 'al' ? 1.7 : d.o === 'okey' ? 0.75 : d.o === 'tavla' && d.kl.length === (d.zr[0] === d.zr[1] ? 4 : 2) ? 1.5 : d.o === 'tavla' ? 0.8 : 1) : digerleri.size && bekle > 45) { const m = KURAL[d.o].bot(d, d.s); if (oyna(m) || (d.o === 'pisti' && oyna(d.e[d.s][0]))) duyur(); else bekle = 0; }
    }
    if (d?.o === 'tavla' && !d.f && d.s === yerim() && attimMi()) { if (!tavla.gecerliler(d).length) { if ((gecT += dt) > 1.8) { gecT = 0; hamle(['g']); } } else gecT = 0; }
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
  // ---- tavla tahtası: herkes kendi evini sağ altta görür
  const yuz = (g) => (yerim() === 1 ? 23 - g : g), attimMi = () => d.s !== yerim() || atildi === zarNo() || d.kl.length < (d.zr[0] === d.zr[1] ? 4 : 2);
  const zar = (n, k, ek) => `<i class="zr z${n} ${k ? 'kul' : ''} ${ek}">${'<u></u>'.repeat(n)}</i>`;
  const pullar = (n, s, en = 5) => Array.from({ length: n }, (_, i) => `<i class="pu p${s}"${n > en && i ? ` style="margin-top:calc(var(--pw) * ${((en - 1) / (n - 1) - 1).toFixed(3)})"` : ''}></i>`).join('');
  function tavlaGovde() {
    const y = yerim(), ben_ = y === 1 ? 1 : 0, sira = d.s === y, at = attimMi(), l = sira && at ? tavla.gecerliler(d) : [];
    if (tsec !== null && !l.some((x) => x[0] === tsec)) tsec = null; if (tsec === null && l.length && d.kr[ben_]) tsec = -1;
    const kay = new Set(l.map((x) => x[0])), hed = new Set(tsec === null ? [] : l.filter((x) => x[0] === tsec).map((x) => x[2]));
    const hane = (g) => { const i = yuz(g), n = d.h[i], u = Math.abs(n); return `<button class="hn ${g > 11 ? 'us' : ''} ${g % 2 ? 'k' : ''} ${tsec === i ? 'se' : ''} ${hed.has(i) ? 'hd' : ''}" data-n="${i}" ${kay.has(i) || hed.has(i) ? '' : 'disabled'} aria-label="${g + 1}. hane, ${u} pul">${pullar(u, n < 0 ? 1 : 0)}</button>`; };
    const sr = (a, b) => { let s = ''; for (let g = a; a < b ? g <= b : g >= b; g += a < b ? 1 : -1) s += hane(g); return s; };
    const kirik = (s) => pullar(d.kr[s], s, 3), top = (s) => `<b>${d.tp[s] || ''}</b>${'<u></u>'.repeat(d.tp[s])}`;
    const kl = d.kl.slice(), cift = d.zr[0] === d.zr[1], taze = d.kl.length === (cift ? 4 : 2) && saat - degisim < 0.6 ? 'at' : '', zl = (cift ? Array(4).fill(d.zr[0]) : d.zr).map((n) => { const i = kl.indexOf(n); if (i >= 0) kl.splice(i, 1); return zar(n, i < 0, taze); }).join('');
    const orta = y >= 0 && sira && !at ? '<button class="zat" data-z="1">Zar at</button>' : `<div class="zl">${zl}</div>`;
    return `<div class="tv t${ben_}"><div class="ya">${sr(12, 17)}</div><div class="kb">${kirik(1 - ben_)}</div><div class="ya">${sr(18, 23)}</div><div class="tp p${1 - ben_}">${top(1 - ben_)}</div>
<div class="or_"><span class="${sira ? '' : 'sr'}">${adi(1 - ben_)}</span></div><div class="kb"></div><div class="or_">${orta}</div><div class="tp"></div>
<div class="ya">${sr(11, 6)}</div><button class="kb al_ ${tsec === -1 ? 'se' : ''}" data-n="-1" ${kay.has(-1) ? '' : 'disabled'} aria-label="Kırık pul">${kirik(ben_)}</button><div class="ya">${sr(5, 0)}</div><button class="tp p${ben_} al_ ${hed.has(24) ? 'hd' : ''}" data-n="24" ${hed.has(24) ? '' : 'disabled'} aria-label="Pulu topla">${top(ben_)}</button></div><div class="ms">${tavlaMesaj(l, at)}</div>`;
  }
  function tavlaMesaj(l, at) {
    const h = haber(); if (h) return `<em>${yazi(h)}</em>`; const y = yerim(), o = d.ol, kir = o?.t === 'kir' ? (o.k === y ? 'Pulu kırdın! ' : o.k === 1 - y ? 'Pulun kırıldı! ' : '') : o?.t === 'gec' && d.kl.length > 1 ? `${o.k === y ? 'Oynayamadın' : adi(o.k) + ' oynayamadı'}, sıra geçti. ` : '';
    if (y < 0) return `${zarAdi(d.zr)}. Bu eli izliyorsun.`; if (d.s !== y) return `${kir}${adi(d.s)}: ${zarAdi(d.zr)}`; if (!at) return `${kir}Sıra sende.`;
    if (!l.length) return `${zarAdi(d.zr)}. Oynayacak yerin yok.`; return `${kir}${zarAdi(d.zr)}. ${d.kr[y] ? 'Önce kırık pulunu sok.' : tsec === null ? 'Oynatacağın pulu seç.' : 'Nereye gitsin?'}`;
  }
  const pulOyna = (a, b) => { const l = tavla.gecerliler(d).filter((x) => x[0] === a && x[2] === b).sort((p, q) => p[1] - q[1]); if (!l.length) return false; tsec = null; return hamle([l[0][0], l[0][1]]); };
  function pulBas(i) {
    if (d.f || d.s !== yerim() || !attimMi()) return; if (tsec !== null && tsec !== i && pulOyna(tsec, i)) return;
    const l = tavla.gecerliler(d).filter((x) => x[0] === i); if (tsec === i) { tsec = null; if (l.length) pulOyna(i, l.sort((p, q) => q[1] - p[1])[0][2]); } else if (l.length) { tsec = i; S.tik(); } son = ''; ciz();
  }
  function pulKay() { // oynanan pul eski yerinden kayarak gelir
    const o = d.ol; if (gosV === d.v || !o || !tam(o.a, -1, 23) || !tam(o.b, 0, 24)) { gosV = d.v; return; } gosV = d.v; if (surukle?.oynadi || surukBit === d.v) return;
    const a = o.a === -1 ? kok.querySelectorAll('.tv .kb')[o.k === (yerim() === 1 ? 1 : 0) ? 2 : 0] : kok.querySelector(`.tv [data-n="${o.a}"]`), b = o.b === 24 ? null : kok.querySelector(`.tv [data-n="${o.b}"]`), e = b?.lastElementChild; if (!a || !e?.animate) return;
    const p = a.getBoundingClientRect(), r = e.getBoundingClientRect(); e.animate([{ transform: `translate(${p.x + p.width / 2 - r.x - r.width / 2}px,${p.y + p.height / 2 - r.y - r.height / 2}px) scale(1.15)`, zIndex: 9 }, { transform: 'none', zIndex: 9 }], { duration: 300, easing: 'ease-out' });
  }
  let surukBit = -1;
  const kisiKart = (i, ic) => `<div class="ki ${d.s === i && !d.f ? 'sr' : ''}"><span>${adi(i)}</span>${ic}</div>`;
  function govde() {
    if (!d) return kurucuMu() && !baska ? `<div class="sec"><p>Ne oynayalım?</p><button data-o="pisti">${kart(26 + 9)}${kart(10)}<b>Pişti</b><small>51 puan, 2–4 kişi</small></button><button data-o="okey"><i class="ts r0">7</i><i class="ts r2">8</i><b>Okey</b><small>4 kişi, 10 puandan düşülür</small></button>${kule ? `<button data-k="kule"><u></u><b>Denge kulesi</b><small>${kule.kim().length ? yazi(kule.kim()[0]) + ' oynuyor' : '2 kişi, deviren kaybeder'}</small></button>` : ''}</div>` : '<div class="sec"><p>Masa hazırlanıyor…</p></div>';
    const y = yerim(), n = d.k.length, ba = Math.max(0, y);
    if (d.f) return sonuc();
    if (d.o === 'tavla') return tavlaGovde();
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
    const okm = d.o === 'okey', bas = d.o === 'tavla' ? `${d.kz === yerim() ? (d.mars ? 'Mars ettin!' : 'Eli aldın!') : `${adi(d.kz)} ${d.mars ? 'mars etti.' : 'eli aldı.'}`}` : okm ? (d.bt < 0 ? 'Taş bitti, berabere' : `${adi(d.bt)} ${d.bt === yerim() ? 'bitirdin!' : 'bitirdi.'}${d.tur === 2 ? ' Çiftten.' : ''}${d.ok ? ' Okeyle!' : ''}`) : 'El bitti';
    const el = okm && d.bt >= 0 ? (() => { const e = d.e[d.bt], g = d.tur === 2 ? okey.ciftler(d, e) : okey.diz(d, e); return `<div class="acik">${(g.cift ?? g.per).map((p) => `<span>${p.map((t) => tas(t)).join('')}</span>`).join('')}${(g.tek ?? []).length ? `<span>${g.tek.map((t) => tas(t)).join('')}</span>` : ''}</div>`; })() : '';
    return `<div class="sn"><h3>${d.w >= 0 ? (d.w === yerim() ? 'Oyunu kazandın!' : `Oyunu ${adi(d.w)} kazandı.`) : bas}</h3>${el}<table>${d.k.map((_, i) => `<tr class="${i === d.w ? 'kz' : ''}"><td>${adi(i)}</td><td>${okm ? '' : d.o === 'tavla' ? (i === d.kz ? `+${d.mars ? 2 : 1}` : `${tam(d.tp[i], 0, 15) ? d.tp[i] : 0} pul topladı`) : `+${d.pu[i]}${d.ps[i] ? ` (${d.ps[i]} pişti)` : ''}`}</td><td><b>${d.p[i]}</b></td></tr>`).join('')}</table>${kurucuMu() ? `<button class="yeni" data-o="${d.o}">${d.w >= 0 ? 'Yeniden oyna' : 'Yeni el'}</button>` : '<p>Yeni el dağıtılıyor…</p>'}</div>`;
  }
  function ciz() {
    if (surukle?.oynadi) return; const al = d?.ol?.t === 'al' && saat - degisim < 1.4, im = [d?.v, d?.o, d?.f, d?.k, sec, tsec, atildi, raf, kurucuMu(), al, haber(), digerleri.size, !d && kule?.kim().join()].join('|'); if (im === son) return; son = im;
    if (d?.o === 'okey') { rafKur(); bitirBak(); son = [d.v, d.o, d.f, d.k, sec, raf, kurucuMu(), al, haber(), digerleri.size].join('|'); }
    kok.className = d ? d.o + (d.f ? ' bt' : '') : '';
    kok.innerHTML = `<div class="ust"><b>${d ? AD[d.o] : 'Oyun masası'}</b>${d && !d.f ? `<div class="pn">${d.k.map((_, i) => `<span class="${i === yerim() ? 'bn_' : ''}">${adi(i)} <b>${d.p[i]}</b></span>`).join('')}</div>` : '<div class="pn"></div>'}${d && kurucuMu() ? `<button data-k="degis">${baska ? 'Başka oyun' : 'Oyun seç'}</button>` : ''}</div><div class="gv">${govde()}</div>`; ekle = null; if (d?.o === 'tavla') { if (!d.f) pulKay(); son = [d.v, d.o, d.f, d.k, sec, tsec, atildi, raf, kurucuMu(), al, haber(), digerleri.size, false].join('|'); }
  }
  const tasAt = (i) => { const t = raf[i]; if (t === null || t === undefined) return; if (hamle([t === bitir ? 'b' : 't', t])) sec = null; };
  const tasi = (a, b) => { [raf[a], raf[b]] = [raf[b], raf[a]]; sec = null; S.tik(); };
  function bas(b) {
    const v = b.dataset;
    if (v.k === 'kule') return kule.ac();
    if (v.k === 'degis' && baska) return baska();
    if (v.k === 'degis') { if (kurucuMu() && d) { eskiV = d.v; d = null; son = ''; ciz(); } return; }
    if (v.o) { if (kurucuMu()) { yeniEl(v.o, d?.o !== v.o); ciz(); } return; }
    if (v.z) { atildi = zarNo(); degisim = saat; S.carpma?.(0.35); setTimeout(() => S.carpma?.(0.2), 110); son = ''; ciz(); return; }
    if (v.n !== undefined) return pulBas(+v.n);
    if (v.c !== undefined) { if (!hamle(+v.c)) S.tik(); return; }
    if (v.d !== undefined) { dizle(v.d === '1'); S.disli?.(0.5); son = ''; ciz(); return; }
    if (v.h === 'c' || v.h === 'y') { if (!hamle([v.h])) S.tik(); return; }
    if (v.h === 't') { if (sec !== null) tasAt(sec); else bildir('Önce atacağın taşı seç.', 2); ciz(); return; }
    if (v.h === 'b') { if (bitir !== null) hamle(['b', bitir]); return; }
    if (v.r !== undefined) { const i = +v.r; if (sec === null) { if (raf[i] !== null) { sec = i; S.tik(); } } else if (sec === i) { if (d.s === yerim() && !d.a) tasAt(i); else sec = null; } else tasi(sec, i); son = ''; ciz(); }
  }
  kok.addEventListener('click', (e) => { if (surukle?.bitti && performance.now() - surukle.bitti < 80) return; const b = e.target.closest('button'); if (b && kok.contains(b)) bas(b); });
  // taşı parmakla ya da fareyle sürükleme
  kok.addEventListener('pointerdown', (e) => { const n = d?.o === 'tavla' && e.target.closest('[data-n]'); if (n) { const i = +n.dataset.n; surukle = !n.disabled && n.lastElementChild && i < 24 && tavla.gecerliler(d).some((x) => x[0] === i) && attimMi() && d.s === yerim() ? { i, b: n, x: e.clientX, y: e.clientY, id: e.pointerId, pul: true } : null; return; } const b = e.target.closest('[data-r]'), i = b ? +b.dataset.r : -1; surukle = b && raf[i] !== null ? { i, b, x: e.clientX, y: e.clientY, id: e.pointerId } : null; });
  addEventListener('pointermove', (e) => { const s = surukle; if (!s || s.bitti || e.pointerId !== s.id) return; const x = e.clientX - s.x, y = e.clientY - s.y; if (!s.oynadi && Math.hypot(x, y) < 8) return; if (s.pul && !s.oynadi) { tsec = s.i; son = ''; ciz(); s.b = kok.querySelector(`.tv [data-n="${s.i}"]`) ?? s.b; } s.oynadi = true; const t = s.pul ? s.b.lastElementChild : s.b.firstElementChild; if (t) { t.style.cssText = `transform:translate(${x}px,${y}px) scale(1.12);z-index:5;pointer-events:none;position:relative`; } });
  const birak = (e) => { const s = surukle; if (!s || s.bitti || e.pointerId !== s.id) return; if (!s.oynadi) { surukle = null; return; } s.oynadi = false; s.bitti = performance.now(); const h = e.type === 'pointerup' && document.elementFromPoint(e.clientX, e.clientY)?.closest?.('#masaPen button'); if (s.pul) { if (d?.o === 'tavla' && h?.dataset.n !== undefined && +h.dataset.n !== s.i) { surukBit = d.v + 1; pulOyna(s.i, +h.dataset.n); } son = ''; ciz(); return; } if (h?.dataset.r !== undefined) tasi(s.i, +h.dataset.r); else if (h?.dataset.h === 't' || h?.dataset.h === 'b') tasAt(s.i); son = ''; ciz(); };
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
#masaPen.tavla{--pw:min(calc((100vw - 44px)/14.6),calc((100dvh - 118px)/12.4),56px)} #masaPen .tv{display:grid;grid-template-columns:auto calc(var(--pw)*1.1) auto calc(var(--pw)*1.05);grid-template-rows:calc(var(--pw)*5.2) calc(var(--pw)*1.6) calc(var(--pw)*5.2);background:#2f6a57;border:calc(var(--pw)*.22) solid #6b3c1c;border-radius:calc(var(--pw)*.2);box-shadow:0 6px 16px #0008,inset 0 0 0 2px #c9973f80} #masaPen .ya{display:grid;grid-template-columns:repeat(6,var(--pw))}
#masaPen .hn{position:relative;display:flex!important;flex-direction:column-reverse;align-items:center;justify-content:flex-start;height:100%;width:var(--pw)} #masaPen .hn.us{flex-direction:column} #masaPen .hn::before{content:'';position:absolute;inset:6% 6% 0;background:#d9b27a;clip-path:polygon(50% 0,100% 100%,0 100%)} #masaPen .hn.k::before{background:#8a3a24} #masaPen .hn.us::before{inset:0 6% 6%;clip-path:polygon(0 0,100% 0,50% 100%)} #masaPen .hn:not(.us) .pu,#masaPen .kb.al_ .pu{order:0}
#masaPen .pu{position:relative;flex:none;width:calc(var(--pw)*.94);height:calc(var(--pw)*.94);margin-bottom:calc(var(--pw)*.02);border-radius:50%;box-sizing:border-box;box-shadow:0 1px 3px #0008} #masaPen .p0.pu{background:radial-gradient(circle,#efe3c4 0 38%,#cdb98c 40% 44%,#fbf4e0 46%)} #masaPen .p1.pu{background:radial-gradient(circle,#3a2a22 0 38%,#6b5344 40% 44%,#241812 46%)} #masaPen .hn:not([disabled]) .pu:last-child,#masaPen .kb.al_:not([disabled]) .pu:last-child{box-shadow:0 0 0 2px #ffd98a,0 1px 3px #0008} #masaPen .tv .se .pu:last-child{box-shadow:0 0 0 3px #fff,0 4px 8px #0009!important}
#masaPen .tv .hd::after{content:'';position:absolute;left:50%;bottom:calc(var(--pw)*.1);width:calc(var(--pw)*.5);height:calc(var(--pw)*.5);transform:translateX(-50%);border-radius:50%;background:#8df0b5;box-shadow:0 0 0 3px #0d3a2a90;z-index:2} #masaPen .tv .hd.us::after{bottom:auto;top:calc(var(--pw)*.1)} #masaPen .kb{position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:center;background:#6b3c1c!important;box-shadow:inset 0 0 0 1px #0003} #masaPen .tp{position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:1px;background:#4b2912!important;padding:3px 0!important;overflow:hidden} #masaPen .tp.al_{flex-direction:column-reverse} #masaPen .tp u{width:80%;height:calc(var(--pw)*.23);border-radius:2px;background:#fbf4e0} #masaPen .tp.p1 u{background:#1d130e;box-shadow:inset 0 0 0 1px #6b5344} #masaPen .tp b{font-size:11px}
#masaPen .or_{display:flex;align-items:center;justify-content:center;min-width:0} #masaPen .or_ span{font-size:12px;opacity:.85;border-radius:8px;padding:3px 10px} #masaPen .tv button{border-radius:0} #masaPen .zl{position:relative;z-index:4;display:flex;gap:calc(var(--pw)*.22)} #masaPen .zat{background:#ffcf4a!important;color:#23180a!important;border-radius:12px;height:min(44px,calc(var(--pw)*1.5));padding:0 22px!important;font-size:14px!important}
#masaPen .zr{display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);place-items:center;width:calc(var(--pw)*1.05);height:calc(var(--pw)*1.05);padding:calc(var(--pw)*.12);box-sizing:border-box;border-radius:calc(var(--pw)*.2);background:linear-gradient(#fffdf6,#e9dfc6);box-shadow:0 2px 4px #0008} #masaPen .zr.kul{opacity:.35} #masaPen .zr.at{animation:zarAt .5s ease-out} #masaPen .zr.at:nth-child(2n){animation-duration:.62s} @keyframes zarAt{0%{transform:translate(120px,40px) rotate(520deg) scale(1.3)}70%{transform:translate(-6px,0) rotate(-20deg)}} #masaPen .zr u{width:70%;aspect-ratio:1;border-radius:50%;background:#1d1d1f} #masaPen .z1 u{grid-area:2/2;background:#c5281f}
#masaPen :is(.z2,.z3,.z4,.z5,.z6) u:nth-child(1){grid-area:1/1} #masaPen :is(.z2,.z3,.z4,.z5,.z6) u:nth-child(2){grid-area:3/3} #masaPen :is(.z3,.z5) u:last-child{grid-area:2/2} #masaPen :is(.z4,.z5,.z6) u:nth-child(3){grid-area:1/3} #masaPen :is(.z4,.z5,.z6) u:nth-child(4){grid-area:3/1} #masaPen .z6 u:nth-child(5){grid-area:2/1} #masaPen .z6 u:nth-child(6){grid-area:2/3}
#masaPen .kolodak{outline-offset:1px} @media(max-height:430px){#masaPen{--kw:clamp(40px,14vh,60px);--tw:min(calc((100vw - 60px)/15),11.4vh,46px);padding-block:4px} #masaPen .ust{min-height:38px} #masaPen .gv{justify-content:space-between} #masaPen.okey .al2{position:absolute;right:12px;top:56px;flex-direction:column} #masaPen.okey .rk .ts,#masaPen.okey .or .ts{--tw:30px} #masaPen.okey .rk .yer{--tw:30px} #masaPen.okey .or .yer{--tw:30px} #masaPen.okey .ki{padding-block:2px;gap:1px}}`;
  document.head.append(s);
}
