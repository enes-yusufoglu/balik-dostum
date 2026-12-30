// Oyun saati: tam gün 6 gerçek saat sürer ve teknede ortaktır. Gün 21 Haziran'dır (en uzun gündüz); karanlık saatler ayrıca hızlı geçer.
// Saati değiştirmek oylamayla olur: görenlerin en az yarısı "Evet" derse (eşitlikte isteyenin dediği olur) gün o saate geçer. Teknede tek kişi varsa hemen geçer.
import { SURUM } from './surum.js';
import { yoneticiMi } from './yonetim.js';
import { tusCiz } from './tus.js';

// GECIS anına kadar 6 kat akıyordu; o andan sonra kesintisiz 4 kata döner, gün numarası geriye sıçramaz.
const HIZ = 4, GECIS = Date.UTC(2026, 11, 29, 3), GUN = 86400000, SURE = 30, ILK_SURUM = 122; // ILK_SURUM: oylamayı bilen en eski sürüm
export const DOGUS = 5.7, BATIS = 20.5; // yaz başı, Ege
const mod = (a, b) => ((a % b) + b) % b;
const tam = (v) => (Number.isFinite(v) ? Math.round(v) : 0);
let kay = (() => { try { const v = Number(localStorage.getItem('balik-saat')); return Math.abs(v) <= 3 * GUN ? tam(v) : 0; } catch { return 0; } })(), duzelt = 0; let tahmin = kay !== 0; const kaySakla = () => { try { localStorage.setItem('balik-saat', kay); } catch { /* gizli pencere */ } }; // son bilinen fark: açılışta gün yerinden başlar
// // kay: odanın saat farkı (oyun ms), duzelt: bu cihazın saat hatası (ms)

// herkesin bilgisayar saati tutmaz: sunucunun saatine göre düzeltilir
fetch('surum.json?s=' + Date.now(), { method: 'HEAD', cache: 'no-store' }).then((c) => {
  const fark = Date.parse(c.headers.get('date')) + 500 - Date.now();
  if (Math.abs(fark) > 3000) duzelt = fark;
}).catch(() => {});

export const SAAT_SN = 3600 / HIZ; // yem, açlık gibi sayaçların saati (saniye)
// karanlık (21.15 – 05.00) 24 birimlik günün yalnız 3 birimini alır: 6 saatlik günün 45 dakikası; gündüz de o oranda uzar. Gece yarısı yerinde kalır, gün numarası değişmez.
const GB = 5, GA = 21.25, GP = 3, GH = 24 - GA + GB, U1 = GB / GH * GP, U2 = 24 - (24 - GA) / GH * GP;
const saate = (u) => (u < U1 ? u * GB / U1 : u < U2 ? GB + (u - U1) * (GA - GB) / (U2 - U1) : GA + (u - U2) * (24 - GA) / (24 - U2));
const birime = (s) => (s < GB ? s * U1 / GB : s < GA ? U1 + (s - GB) * (U2 - U1) / (GA - GB) : U2 + (s - GA) * (24 - U2) / (24 - GA));
export const simdi = () => Date.now() + duzelt; // herkeste aynı gerçek zaman
export const oyunAn = () => oyunMs();
const oyunMs = () => { const t = Date.now() + duzelt; return (t < GECIS ? t * 6 : GECIS * 6 + (t - GECIS) * HIZ) + kay; };
const birim = () => mod(oyunMs() / 3600000 + 3, 24);
export const oyunSaati = () => saate(birim());
export const oyunGunu = () => Math.floor((oyunMs() + 3 * 3600000) / GUN);
export const saatYaz = (s = oyunSaati()) => { const d = Math.floor(mod(s, 24) * 60 + 1e-6); return `${String(Math.floor(d / 60)).padStart(2, '0')}:${String(d % 60).padStart(2, '0')}`; };
export const vakitAdi = (s = oyunSaati()) => (s < DOGUS - 0.5 || s > BATIS + 0.6 ? 'gece' : s < DOGUS + 1.6 ? 'sabah' : s > BATIS - 1.3 ? 'batim' : 'gunduz');
// gün ağarırken ve akşamüstü balık daha iştahlıdır; hiçbir saatte eskisinden az değildir
const tepe = (s, orta, en) => Math.exp(-(((s - orta) / en) ** 2));
export const saatIstahi = (s = oyunSaati()) => 1 + 0.35 * Math.max(tepe(s, 6.2, 1.5), tepe(s, 19, 1.8));

const HAZIR = [['Şafak', 5.5], ['Sabah', 8], ['Öğle', 13], ['İkindi', 17], ['Gün batımı', 19.5], ['Gece', 23]];

export function saatKur({ oda, bildir, degisti, kol }) {
  let no = 0, oylama = null, sayac = 0, sonDk = ''; // oylama: { id, saat, kim, son, benim, oylar: Map, verdim }
  const gorulen = {};
  const stil = document.createElement('style');
  stil.textContent = `#saatPen{position:fixed;inset:0;margin:auto;z-index:42;width:min(420px,94vw);height:fit-content;max-height:94dvh;overflow:auto;box-sizing:border-box;padding:16px;border-radius:18px;background:var(--panel);border:1px solid var(--cizgi);box-shadow:0 18px 50px #0009}
#saatPen h2{margin:0;font-size:30px;font-variant-numeric:tabular-nums} #saatPen p{margin:4px 0 12px;font-size:13px;line-height:1.4;color:var(--soluk)}
#saatPen .izgara{display:grid;grid-template-columns:repeat(3,1fr);gap:8px} #saatPen button{min-height:46px;background:#24465a;color:#eef6fa;font-weight:700} #saatPen button small{display:block;font-weight:500;color:var(--soluk)}
#saatPen .genis{grid-column:1/-1;background:var(--altin);color:var(--koyu)} #saatPen .sade{grid-column:1/-1}
#oylama{position:fixed;left:50%;bottom:118px;transform:translateX(-50%);z-index:28;box-sizing:border-box;width:max-content;max-width:min(430px,94vw);padding:9px 12px;border-radius:14px;background:#0d2635ee;border:1px solid #ffd16699;box-shadow:0 6px 20px #0008;display:flex;align-items:center;gap:10px;font-size:14px;line-height:1.3}
#oylama small{display:block;color:var(--soluk)} #oylama button{min-height:40px;font-weight:700;white-space:nowrap} #oylama .evet{background:var(--altin)} #oylama .hayir{background:#2a4a5e;color:#eef6fa}
body.dokun #oylama{bottom:auto;top:calc(var(--ust) + 52px)}
body.dokun:has(:is(#oylama,#seferOy):not([hidden])) #bildirim{margin-top:62px}
#saatAc{font-variant-numeric:tabular-nums} body.dokun #ust #saatAc{display:flex!important;width:auto;padding:0 9px;font-size:13px}`;
  document.head.append(stil);
  const el = (ad, ozellik = {}, ...c) => { const n = Object.assign(document.createElement(ad), ozellik); n.append(...c); return n; };
  const rozet = el('button', { id: 'saatAc', title: 'Oyun saati (Z)', onclick: () => { rozet.blur(); ac(); } });
  document.getElementById('menuAc').before(rozet);
  const pen = el('div', { id: 'saatPen', hidden: true }), kart = el('div', { id: 'oylama', hidden: true });
  document.body.append(pen, kart);
  for (const olay of ['keydown', 'keyup']) pen.addEventListener(olay, (e) => { e.stopPropagation(); if (olay === 'keydown' && (e.code === 'Escape' || e.code === 'KeyZ')) kapat(); });
  addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.target.closest?.('input')) return;
    if (e.code === 'KeyZ' && pen.hidden) ac();
    if (e.code === 'KeyK') evet();
  });

  // ---------- saat ----------
  const oyVeren = () => { const o = oda(); return o?.acik ? o.kisiler.filter((k) => k.id === o.kimlik || (!k.gizli && !k.yenile && k.s >= Math.min(ILK_SURUM, SURUM.no))) : []; };
  const gonder = (sa) => oda().saatYolla(sa);
  function kur(saat) { // en yakın yöne kaydırılır: gün sayısı boşuna atlamaz
    const fark = mod(birime(mod(saat, 24)) - birim() + 12, 24) - 12;
    kay = tam(kay + fark * 3600000); if (Math.abs(kay) > 2 * GUN) kay = tam(kay % GUN);
    tahmin = false; if (oda()?.acik) { kaySakla(); no++; oda().saatKayit({ no, kay }); }
    tazele(true);
  }
  function kayitGeldi(v, hat) {
    if (!v || !Number.isFinite(v.no) || !Number.isFinite(v.kay) || Math.abs(v.kay) > 3 * GUN) return;
    tahmin = false; gorulen[hat] = Math.max(gorulen[hat] ?? 0, v.no);
    if (v.no < no || (v.no === no && v.kay <= kay)) return;
    no = v.no; if (kay === tam(v.kay)) return;
    kay = tam(v.kay); kaySakla(); tazele(true);
  }
  function tazele(hemen) {
    const s = saatYaz(); if (s === sonDk && !hemen) return;
    sonDk = s; rozet.textContent = s; degisti(vakitAdi());
    const b = pen.querySelector('h2'); if (b) b.textContent = s;
  }

  // ---------- oylama ----------
  function iste(saat) {
    kapat();
    const tek = oyVeren().length < 2;
    if (tek || yoneticiMi()) { kur(saat); return void bildir(`Saat ${saatYaz(saat)} oldu.`, 2.5); }
    if (oylama) return bildir('Zaten bir saat oylaması sürüyor.', 2.5);
    const ben = oda().kimlik;
    oylama = { id: Math.random().toString(36).slice(2, 9), saat, kim: ben, ad: oda().ad, son: Date.now() + SURE * 1000, benim: true, oylar: new Map([[ben, 1]]), verdim: true };
    gonder({ t: 'ac', id: oylama.id, saat }); kartCiz();
  }
  function oyVer(e) {
    if (!oylama || oylama.verdim) return;
    oylama.verdim = true; oylama.oylar.set(oda().kimlik, e ? 1 : 0);
    gonder({ t: 'oy', id: oylama.id, e: e ? 1 : 0 }); kartCiz(); say();
  }
  const evet = () => { if (!oylama || oylama.verdim) return false; oyVer(true); return true; };
  function geldi(kisi, v) {
    if (v?.t === 'ac' && Number.isFinite(v.saat) && !oylama) {
      oylama = { id: String(v.id).slice(0, 12), saat: mod(v.saat, 24), kim: kisi.id, ad: kisi.ad, son: Date.now() + SURE * 1000, benim: false, oylar: new Map([[kisi.id, 1]]), verdim: false };
      return kartCiz();
    }
    if (!oylama || v?.id !== oylama.id) return;
    if (v.t === 'oy') { oylama.oylar.set(kisi.id, v.e ? 1 : 0); kartCiz(); say(); }
    if (v.t === 'son' && kisi.id === oylama.kim) bitir(!!v.ok);
  }
  // sonucu oylamayı açan söyler: iki kişi aynı anda farklı saymasın
  const durum = () => { const l = oyVeren(), gerek = Math.ceil(l.length / 2), e = l.filter((k) => oylama.oylar.get(k.id) === 1).length, h = l.filter((k) => oylama.oylar.get(k.id) === 0).length; return { gerek, e, olmaz: l.length - h < gerek }; };
  function say(sureBitti) {
    if (!oylama?.benim) return;
    const d = durum(), ok = d.e >= d.gerek;
    if (!ok && !d.olmaz && !sureBitti) return;
    gonder({ t: 'son', id: oylama.id, ok: ok ? 1 : 0 });
    if (ok) kur(oylama.saat);
    bitir(ok);
  }
  function bitir(ok) { const s = saatYaz(oylama.saat); oylama = null; kart.hidden = true; bildir(ok ? `Oylama kabul edildi: saat ${s}.` : `Oylama geçmedi, saat değişmedi.`, 3); }
  function kartCiz() {
    if (!oylama) return void (kart.hidden = true);
    const d = durum(), kalan = Math.max(0, Math.ceil((oylama.son - Date.now()) / 1000)), k = kol();
    const yazi = el('div', {}, `${oylama.benim ? 'Oyuna sundun' : oylama.ad + ' istiyor'}: saat ${saatYaz(oylama.saat)}`, el('small', { textContent: `Evet ${d.e} / ${d.gerek} · ${kalan} sn` }));
    const evetB = el('button', { className: 'evet', onclick: () => oyVer(true) }); evetB.innerHTML = 'Evet ' + (k ? tusCiz('Create') : document.body.classList.contains('dokun') ? '' : tusCiz('K'));
    if (kart.dataset.no === oylama.id + oylama.verdim + k && !kart.hidden) return void kart.firstChild.replaceWith(yazi); // düğmeler yerinde kalır, basış kaçmaz
    kart.dataset.no = oylama.id + oylama.verdim + k;
    kart.replaceChildren(yazi, ...(oylama.verdim ? [] : [evetB, el('button', { className: 'hayir', textContent: 'Hayır', onclick: () => oyVer(false) })]));
    kart.hidden = false;
  }

  // ---------- pencere ----------
  function ac() {
    document.exitPointerLock?.();
    const n = oyVeren().length, tek = n < 2 || yoneticiMi();
    let saat = Math.round(oyunSaati()) % 24;
    const secili = el('button', { className: 'genis', onclick: () => iste(saat) }), yaz = () => { secili.textContent = `${saatYaz(saat)} ${tek ? 'yap' : 'için oylama aç'}`; };
    const kaydir = (y) => () => { saat = mod(saat + y, 24); yaz(); };
    yaz();
    pen.replaceChildren(el('h2', { textContent: saatYaz() }),
      el('p', { textContent: tek ? 'Günler uzun, geceler kısa: karanlık 45 dakikada geçer. Seçtiğin saate hemen geçilir.' : `Günler uzun, geceler kısa: karanlık 45 dakikada geçer. Saat teknedeki herkes için değişir: ${n} kişiden ${Math.floor(n / 2) + 1} kişi evet derse geçilir.` }),
      el('div', { className: 'izgara' }, ...HAZIR.map(([ad, s]) => el('button', { onclick: () => iste(s) }, ad, el('small', { textContent: saatYaz(s) }))),
        el('button', { textContent: '− 1 saat', onclick: kaydir(-1) }), el('button', { textContent: 'Şimdi', onclick: () => { saat = Math.round(oyunSaati()) % 24; yaz(); } }), el('button', { textContent: '+ 1 saat', onclick: kaydir(1) }), secili, el('button', { className: 'sade', textContent: 'Kapat', onclick: kapat })));
    pen.hidden = false; if (!document.body.classList.contains('dokun')) pen.querySelector('button').focus();
  }
  function kapat() { pen.hidden = true; }

  tazele(true);
  // odada kayıtlı saat yoksa cihazda kalan fark geçersizdir: herkes aynı saati görür
  const tahminBak = () => { if (tahmin && oda()?.hazir) { tahmin = false; kay = 0; kaySakla(); tazele(true); } };
  setInterval(() => {
    tahminBak(); tazele();
    if (!oylama) return;
    if (!oda()?.acik) { oylama = null; kart.hidden = true; return; }
    if (Date.now() > oylama.son) { if (oylama.benim) return say(true); if (Date.now() > oylama.son + 3000) { oylama = null; kart.hidden = true; } return; }
    if (oylama.benim) say(); // biri inince gereken oy azalır
    if (oylama) kartCiz();
  }, 500);
  return {
    ac, kapat, evet, geldi, kayitGeldi, tahminBak,
    get oylaniyor() { return !!oylama && !oylama.verdim; },
    odaDegisti() { no = 0; for (const k of Object.keys(gorulen)) delete gorulen[k]; oylama = null; },
    baglandi(hat) { if (no && (gorulen[hat] ?? 0) < no) oda()?.saatKayit({ no, kay }, hat); }, // sunucu saati unuttuysa yeniden yazılır
    _: { iste, kur, get no() { return no; }, get kay() { return kay; }, get oylama() { return oylama; } },
  };
}
