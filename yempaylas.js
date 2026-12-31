// Paylaşma: yem, yiyecek ve para istenir ya da verilir. Haberler 'sefer' kapısından gider: eski sürüm tanımadığını atlar.
// Hiçbir şey kaybolmaz: verenden düşer, karşıdan "aldım" gelmezse geri konur.
import { YEMLER } from './turler.js';
import { YEM_PAKET, YEM_EN_COK, tazeAd } from './ilerleme.js';
import { cizim, simge } from './simge.js';
import { YEMEK, DOLAP_EN, tl } from './para.js';
import { paketCiz, tamAdi } from './yemek.js';
import { tusCiz } from './tus.js';
import { banka } from './banka.js';

const ILK = location.port === '8084' ? 0 : 180, ILK2 = ILK && 271, ILK3 = ILK && 422; // yem paylaşmayı, yiyecek ve parayı, ödünçle selamlaşmayı bilen en eski sürümler

const kartS = 'position:fixed;left:50%;transform:translateX(-50%);box-sizing:border-box;color:#fff;';
document.head.append(Object.assign(document.createElement('style'), { textContent: `#yemPen{${kartS}bottom:max(14px,env(safe-area-inset-bottom));z-index:26;width:min(560px,calc(100vw - 24px));max-height:calc(100vh - 28px);overflow:auto;padding:14px;border-radius:20px;background:#0f1a2cf2;font:600 14px system-ui}
#yemPen[hidden],#yemIste[hidden]{display:none} #yemPen button{min-height:42px;border:0;border-radius:12px;background:#1f355c;color:#fff;font:600 14px system-ui;padding:4px 12px;cursor:pointer;touch-action:manipulation} #yemPen button svg{width:22px;height:22px;vertical-align:middle}
#yemPen .bas{display:flex;align-items:center;gap:10px;font-size:17px} #yemPen .bas b{flex:1} #yemPen .bas small{display:block;font:500 12px system-ui;opacity:.75} #yemPen h4{margin:12px 0 6px;font:600 13px system-ui;opacity:.85}
#yemPen .kim{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px} #yemPen .kim .on,#yemPen .sek .on{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)} #yemPen .sek{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px} #yemPen .l svg.yk{width:30px;height:34px}
#yemPen .l{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:6px} #yemPen .l button{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:8px;text-align:left;padding:6px 9px} #yemPen .l.yap{grid-template-columns:repeat(3,1fr)} #yemPen .l.yap i{grid-row:1;display:flex} #yemPen .l small{grid-column:2;font:500 12px system-ui;opacity:.75} #yemPen .l span{overflow:hidden;text-overflow:ellipsis} #yemPen .l i{grid-row:1/3} #yemPen p{margin:8px 0;font-weight:500;opacity:.85}
#yemPen button:focus-visible{outline:3px solid #fff;outline-offset:1px} #yemPen button:disabled{opacity:.45} body:has(#yemPen:not([hidden])) :is(#orta,#cihaz,#tuslar){visibility:hidden}
#yemIste{${kartS}bottom:118px;z-index:28;width:max-content;max-width:min(430px,94vw);padding:9px 12px;border-radius:14px;background:#101c36ee;border:1px solid #f0874f99;box-shadow:0 6px 20px #0008;display:flex;align-items:center;gap:10px;font-size:14px;line-height:1.3} #yemIste button{min-height:40px;font-weight:700;white-space:nowrap} #yemIste .evet{background:var(--altin)} #yemIste .hayir{background:#2a3e5e;color:#eef6fa}
body.dokun #yemIste{bottom:auto;top:calc(var(--ust) + 52px)}` }));

const ad_ = (k) => YEMLER[k].replace(/ \(.*/, ''), kucukAd = (k) => ad_(k).toLocaleLowerCase('tr');
const paketi = (k) => (YEM_PAKET[k].sahte ? 1 : 5);
// mal: yemin adı ('karides'), yiyecek ('ye:su') ya da para ('tl')
const PARA = [50, 100, 250, 500], yiyecek = (k) => (k.startsWith('ye:') ? k.slice(3) : null);
const gecerliMal = (k) => typeof k === 'string' && (k === 'tl' || Object.hasOwn(YEM_PAKET, k) || (k.startsWith('ye:') && Object.hasOwn(YEMEK, k.slice(3))));
const enCok = (k) => (k === 'tl' ? 500 : yiyecek(k) ? 3 : 10);
const yad = (k) => { const y = yiyecek(k); return YEMEK[y].marka ? tamAdi(y) : tamAdi(y).toLocaleLowerCase('tr'); };
const soz = (k, n) => (k === 'tl' ? tl(n) : `${n} ${yiyecek(k) ? yad(k) : kucukAd(k)}`), adsiz = (k) => (k === 'tl' ? 'para' : yiyecek(k) ? yad(k) : kucukAd(k));

// yanındakiyle yapılacaklar: [im, ad, karşıya giden haber]
const YAP = [['selam', 'El salla', 'el', 'sana el salladı'], ['cak', 'Beşlik çak', 'el', ''], ['tebrik', 'Tebrik et', 'kupa', 'seni tebrik etti: helal olsun!'], ['gel', 'Yanına çağır', 'kisi', 'seni yanına çağırıyor'], ['kalp', 'Teşekkür et', 'kalp', 'sana teşekkür etti'], ['cay', 'Çay söyle', 'cay', 'ikinize çay söyledi, kaptan koyuyor']];
const YAP_EL = { selam: 'selam', cak: 'selam', tebrik: 'tamam', gel: 'gel', kalp: 'kalp', cay: 'tamam' };

export function yemPaylasKur({ para, oda, bildir, S, bagliMi, kolVar, elYap, caySoyle }) {
  const el = (t, o = {}, ...k) => { const e = Object.assign(document.createElement(t), o); e.append(...k.filter(Boolean)); return e; };
  const pen = el('div', { id: 'yemPen', hidden: true }), kart = el('div', { id: 'yemIste', hidden: true }); document.body.append(pen, kart);
  let kime = null, onda = null, ondaYe = null, sekme = 'yem', istek = null, no = 0, sorT = 0, yuz = false, odunc = false, yapAn = 0; // yuz: arkadaşa bakıp açıldı
  const yolda = new Map(), alinan = new Map(); // yolda: verdiğim, onay bekleyen · alinan: numarası işlenmiş
  const yolla = (i, kim, y = {}) => { if (bagliMi()) oda().olay({ ne: 'sefer', t: 'yem', i, kime: kim, ...y }); };
  const digerleri = () => (bagliMi() ? oda().kisiler.filter((k) => k.id !== oda().kimlik) : []);
  const adi = (id) => digerleri().find((k) => k.id === id)?.ad ?? 'Arkadaşın';
  const benimki = () => para.yemVar().map((k) => [k, para.yem(k), YEM_PAKET[k].sahte ? 100 : Math.round(para.yemTaze(k))]);
  const say = (k) => (k === 'tl' ? para.tl : yiyecek(k) ? para.yemekVar(yiyecek(k)) : para.yem(k)), yemekler = () => Object.keys(YEMEK).filter((k) => para.yemekVar(k) > 0).map((k) => ['ye:' + k, para.yemekVar(k)]);
  const cikar = (k, n, ek) => { if (k === 'tl') return (ek ? para.bankadan(n) : para.harca(n)) ? { n } : null; if (yiyecek(k)) { const a = para.yemekVer(yiyecek(k), n); return a ? { n: a } : null; } return para.yemKullan(k, n, 1); };
  const yerVar = (k, n) => (k === 'tl' ? true : yiyecek(k) ? DOLAP_EN - para.yemekSay() >= n : YEM_EN_COK - para.yem(k) >= n);
  const koy = (k, n, boy, s) => { if (k === 'tl') para.kazan(n); else if (yiyecek(k)) para.yemekKoy(yiyecek(k), n); else para.yemEkle(k, n, boy, s); };
  const kapat = () => { pen.hidden = true; };
  // ödünç defteri: kişi başına { mal: adet }, artı onun bana, eksi benim ona borcum. Karşılıksız verilen önce borcu kapatır
  const DEFTER = () => 'balik-odunc-' + oda().kimlik, defter = () => { try { return JSON.parse(localStorage.getItem(DEFTER())) ?? {}; } catch { return {}; } };
  const borclar = (id) => Object.entries(defter()[id] ?? {}).filter(([k, n]) => gecerliMal(k) && Number.isFinite(n) && n);
  function isle(id, k, n, yon, od) {
    if (k === 'tl') return; const d = defter(), b = d[id] ?? {}, e = b[k] || 0; if (!od && e * yon >= 0) return;
    const y = od ? e + yon * n : yon > 0 ? Math.min(0, e + n) : Math.max(0, e - n); if (y) b[k] = y; else delete b[k];
    if (Object.keys(b).length) d[id] = b; else delete d[id]; try { localStorage.setItem(DEFTER(), JSON.stringify(d)); } catch { /* gizli pencere */ }
  }
  function cakis(kim) { elYap('selam'); S.omuz(0.9); bildir(`${adi(kim)} ile beşlik çaktınız!`, 2.5); }
  function yap(i) {
    if (Date.now() - yapAn < 1600) return; yapAn = Date.now(); const [, , , haber] = YAP.find((y) => y[0] === i), isim = adi(kime);
    kapat(); if (i === 'cay') caySoyle(); elYap(YAP_EL[i]); yolla('yap', kime, { y: i }); S.secim();
    bildir(i === 'cak' ? `${isim} için elini kaldırdın.` : i === 'cay' ? 'Kaptandan iki çay istedin.' : `${isim}: ${{ selam: 'el salladın', tebrik: 'tebrik ettin', gel: 'yanına çağırdın', kalp: 'teşekkür ettin' }[i]}.`, 2.5);
    return haber;
  }

  function sor() { onda = ondaYe = null; clearTimeout(sorT); if (!kime) return; yolla('sor', kime); const k0 = kime; sorT = setTimeout(() => { if (!onda && kime === k0 && !pen.hidden) { onda = 'yok'; ciz(); } }, 5000); }
  // ek: telefonla gönderilen para { borc, bitti }: hesaptan çıkar, karşının hesabına yatar
  function ver(kim, k, n, ek, od) {
    if (!digerleri().some((x) => x.id === kim)) return bildir('Arkadaşın odadan çıkmış.', 2.5);
    const al = cikar(k, n, ek); if (!al) { S.carpma(0.05); return bildir(k === 'tl' ? 'O kadar paran yok.' : `Sende ${adsiz(k)} kalmamış.`, 2.5); }
    const id = oda().kimlik.slice(-6) + Date.now().toString(36) + ++no, y = { no: id, k, n: al.n, ...(al.boy === undefined ? {} : { boy: al.boy, s: Math.round(al.s) }), ...(ek ? { b: 1 } : {}), ...(ek?.borc || od ? { o: 1 } : {}) }, isim = adi(kim);
    const geri = (neden) => { const v = yolda.get(id); if (!v) return; v.t.forEach(clearTimeout); yolda.delete(id); koy(k, al.n, al.boy, al.s); if (ek) para.bankaya(al.n); ek?.bitti?.(); bildir(neden, 3); if (!pen.hidden) ciz(); };
    yolda.set(id, { kim, geri, isim, k, ek, od, n: al.n, t: [2, 4, 6].map((sn) => setTimeout(() => yolla('ver', kim, y), sn * 1000)).concat(setTimeout(() => geri(`${isim} alamadı, ${soz(k, al.n)} sana geri kondu.`), 9000)) });
    yolla('ver', kim, y); S.secim(); if (!pen.hidden) ciz();
  }
  function isteKapat(cevap) { if (!istek) return; clearTimeout(istek.t); const i = istek; istek = null; kart.hidden = true; if (cevap) yolla('yok', i.kim, { k: i.k }); return i; }
  function evet() { if (!istek) return false; const i = isteKapat(); if (i.cak) { yolla('cakti', i.kim); cakis(i.kim); } else ver(i.kim, i.k, i.n, null, i.o); return true; }
  addEventListener('keydown', (e) => { if (e.code === 'KeyK' && istek && !e.repeat && !e.target.closest?.('input,textarea')) { e.stopImmediatePropagation(); evet(); } if (e.code === 'Escape' && !pen.hidden) kapat(); }, true);

  function dizi(l, f, pasif) { return el('div', { className: 'l' }, ...l.map(([k, n, s]) => { const b = el('button', { innerHTML: `${simge(k)}<span>${ad_(k)}</span><small>${n} adet${YEM_PAKET[k].sahte ? '' : ' · ' + tazeAd(s)}</small>`, disabled: pasif, onclick: () => f(k, n) }); b.dataset.k = f.name + k; return b; })); }
  // yiyecek ve para satırları
  const yemekDizi = (l, f) => el('div', { className: 'l' }, ...l.map(([k, n]) => { const b = el('button', { innerHTML: `<i>${paketCiz(yiyecek(k))}</i><span>${tamAdi(yiyecek(k))}</span><small>${n} tane</small>`, onclick: () => f(k, 1) }); b.dataset.k = f.name + k; return b; }));
  const paraDizi = (f, sinir) => el('div', { className: 'l' }, ...PARA.map((n) => { const b = el('button', { innerHTML: `<i>${cizim('para') ?? cizim('kasa') ?? ''}</i><span>${tl(n)}</span>`, disabled: n > sinir, onclick: () => f('tl', n) }); b.dataset.k = f.name + n; return b; }));
  function ciz() {
    const odak = pen.contains(document.activeElement) ? document.activeElement.dataset.k : '', d = digerleri(); if (!d.some((k) => k.id === kime)) { kime = null; onda = null; }
    const kap = el('button', { innerHTML: cizim('carpi') ?? '×', title: 'Kapat', onclick: kapat }); kap.dataset.k = 'tamam';
    const bas = el('div', { className: 'bas' }, yuz && kime ? el('b', { textContent: adi(kime) }) : el('b', { innerHTML: 'Paylaş<small>İstediğini seç, arkadaşına sorulur. Seninkini seç, ona gider.</small>' }), kap);
    if (!d.length) { pen.replaceChildren(bas, el('p', { textContent: 'Odada senden başka kimse yok.' })); return kap.focus({ preventScroll: true }); }
    const kisi = el('div', { className: 'kim' }, ...d.map((k) => { const b = el('button', { textContent: k.ad, className: k.id === kime ? 'on' : '', onclick: () => { kime = k.id; S.secim(); sor(); ciz(); } }); b.dataset.k = 'kim' + k.id; return b; }));
    const sekler = el('div', { className: 'sek' }, ...[...(yuz ? [['yap', 'Selamlaş']] : []), ['yem', 'Yem'], ['ye', 'Yiyecek'], ['tl', 'Para']].map(([k, ad]) => { const b = el('button', { textContent: ad, className: k === sekme ? 'on' : '', onclick: () => { sekme = k; S.secim(); ciz(); } }); b.dataset.k = 'sek' + k; return b; }));
    sekler.style.gridTemplateColumns = `repeat(${sekler.childElementCount},1fr)`;
    const sur = d.find((k) => k.id === kime)?.s ?? 0, eski = !(sur >= (sekme === 'yap' ? ILK3 : sekme === 'yem' ? ILK : ILK2)), od = odunc && sekme !== 'tl' && sur >= ILK3;
    const iste = (k, n) => { const m = sekme === 'yem' ? Math.min(n, paketi(k)) : n; yolla('iste', kime, { k, n: m, ...(od ? { o: 1 } : {}) }); S.secim(); bildir(`${od ? 'Ödünç ' : ''}${soz(k, m)} istedin, cevabı ${adi(kime)} verecek.`, 2.5); }, verdim = (k, n) => ver(kime, k, sekme === 'yem' ? Math.min(n, paketi(k)) : n, null, od);
    const yapDizi = () => el('div', { className: 'l yap' }, ...YAP.map(([i, ad, im]) => { const b = el('button', { innerHTML: `<i>${cizim(im) ?? ''}</i><span>${ad}</span>`, onclick: () => yap(i) }); b.dataset.k = 'yap' + i; return b; }));
    // hediye mi ödünç mü, altında kalan borçlar
    const od2 = eski || sekme === 'tl' || sekme === 'yap' || sur < ILK3 ? null : el('div', { className: 'sek', style: 'grid-template-columns:1fr 1fr' }, ...[[false, 'Karşılıksız'], [true, 'Ödünç']].map(([v, ad]) => { const b = el('button', { textContent: ad, className: v === odunc ? 'on' : '', onclick: () => { odunc = v; S.secim(); ciz(); } }); b.dataset.k = 'od' + v; return b; }));
    const borc = eski || sekme === 'tl' || sekme === 'yap' ? [] : borclar(kime).filter(([k]) => !!yiyecek(k) === (sekme === 'ye')).map(([k, n]) => { const m = Math.min(-n, say(k), enCok(k)), b = n < 0 && el('button', { textContent: 'Geri ver', disabled: m < 1, onclick: () => ver(kime, k, m) }); if (b) b.dataset.k = 'geri' + k; return el('p', { style: 'display:flex;align-items:center;gap:10px' }, el('span', { textContent: n < 0 ? `Ona ${soz(k, -n)} borcun var.` : `Sana ${soz(k, n)} borcu var.` }), b); });
    const ben = benimki();
    const yk = yemekler(), bak = onda === 'yok' ? 'Cevap gelmedi, biraz sonra yine dene.' : 'Bakılıyor…';
    pen.replaceChildren(bas, ...(yuz ? [] : [kisi]), sekler, ...(od2 ? [od2] : []), ...borc, ...(eski ? [el('p', { textContent: 'Arkadaşının oyunu eski sürüm. Sayfasını yenileyince olur.' })] : sekme === 'yap' ? [el('div', { style: 'height:10px' }), yapDizi()] : sekme === 'tl' ? [
      el('h4', { textContent: `${adi(kime)} · para iste` }), paraDizi(iste, Infinity), el('h4', { textContent: `Sende ${tl(para.tl)} var · ver` }), paraDizi(verdim, para.tl)] : sekme === 'ye' ? [
      el('h4', { textContent: `${adi(kime)} dolabında · iste` }), ondaYe?.length ? yemekDizi(ondaYe, iste) : el('p', { textContent: ondaYe ? 'Dolabı boş.' : bak }),
      el('h4', { textContent: 'Senin dolabında · ver' }), yk.length ? yemekDizi(yk, verdim) : el('p', { textContent: 'Dolabın boş. Market ile doldurabilirsin.' })] : [
      el('h4', { textContent: `${adi(kime)} kutusunda · iste` }), Array.isArray(onda) && onda.length ? dizi(onda, iste) : el('p', { textContent: onda === 'yok' ? 'Cevap gelmedi, biraz sonra yine dene.' : onda ? 'Hiç yemi kalmamış.' : 'Bakılıyor…' }),
      el('h4', { textContent: 'Senin kutunda · ver' }), ben.length ? dizi(ben, verdim) : el('p', { textContent: 'Kutunda yem yok.' })]));
    (pen.querySelector(`[data-k="${odak}"]`) ?? (sekme === 'yap' && !eski ? pen.querySelector('.l button') : null) ?? pen.querySelector('.sek .on') ?? kap).focus({ preventScroll: true });
  }
  return {
    arkadaslar: () => digerleri().map((k) => ({ id: k.id, ad: k.ad, yeni: (k.s ?? 0) >= (ILK ? 372 : 0) })), gonder: (kim, n, borc, bitti) => ver(kim, 'tl', n, { borc, bitti }),
    kapat, evet, get acik() { return !pen.hidden; }, get bekleyen() { return !!istek; }, _: { ver, yolda, yap, borclar },
    ac(s, kim) { yuz = !!kim; if (kim) { if (kime !== kim) onda = null; kime = kim; sekme = 'yap'; } else if (sekme === 'yap') sekme = 'yem'; if (s) sekme = s; if (!digerleri().some((k) => k.id === kime)) kime = digerleri()[0]?.id ?? null; pen.hidden = false; sor(); ciz(); },
    geldi(kim, y, ad) {
      if (y.kime !== oda().kimlik) return;
      const k = gecerliMal(y.k) ? y.k : null, isim = ad ?? 'Biri';
      if (y.i === 'sor') return yolla('var', kim, { l: benimki(), ye: yemekler() });
      if (y.i === 'var') { if (kim === kime && Array.isArray(y.l)) { onda = y.l.slice(0, 20).filter((x) => Array.isArray(x) && Object.hasOwn(YEM_PAKET, x[0]) && x[1] > 0).map(([a, n, s]) => [a, Math.min(YEM_EN_COK, Math.round(+n)), +s || 0]); ondaYe = (Array.isArray(y.ye) ? y.ye : []).slice(0, 40).filter((x) => Array.isArray(x) && gecerliMal(x[0]) && yiyecek(x[0]) && x[1] > 0).map(([a, n]) => [a, Math.min(DOLAP_EN, Math.round(+n))]); if (!pen.hidden) ciz(); } return; }
      if (y.i === 'aldi') { const v = yolda.get(y.no); if (v?.kim === kim) { v.t.forEach(clearTimeout); yolda.delete(y.no); if (!v.ek) isle(kim, v.k, v.n, 1, v.od); if (v.ek) { banka.isle(`${v.isim}${v.ek.borc ? ', borç' : ''}`, -v.n); if (v.ek.borc) banka.dostYaz(kim, v.isim, v.n); v.ek.bitti?.(); } bildir(`${v.isim} aldı: ${soz(v.k, v.n)}.`, 2.5); if (!pen.hidden) sor(), ciz(); } return; }
      if (y.i === 'dolu') { const v = yolda.get(y.no); if (v?.kim === kim) v.geri(`${v.isim} için yer yok, ${yiyecek(v.k) ? 'dolabı' : 'kutusu'} dolu. Sende kaldı.`); return; }
      if (y.i === 'cakti') return cakis(kim);
      if (y.i === 'yap') {
        const e = Object.hasOwn(YAP_EL, y.y) && YAP.find((q) => q[0] === y.y); if (!e) return; if (y.y !== 'cak') { S.secim(); return bildir(`${isim} ${e[3]}.`, 3.5); }
        if (istek) return; istek = { kim, cak: 1, t: setTimeout(() => isteKapat(), 12000) };
        kart.replaceChildren(el('span', { textContent: `${isim} beşlik için elini kaldırdı.` }), el('button', { className: 'evet', innerHTML: (document.body.classList.contains('dokun') ? '' : tusCiz(kolVar() ? 'Create' : 'K')) + ' Çak', onclick: evet })); kart.hidden = false; S.secim(); return;
      }
      if (y.i === 'yok') return k && bildir(`${isim} şimdi ${adsiz(k)} veremiyor.`, 3);
      if (!k) return;
      const n = Math.max(1, Math.min(enCok(k), Math.round(+y.n || 1)));
      if (y.i === 'iste') {
        if (say(k) < (k === 'tl' ? n : 1) || istek) return yolla('yok', kim, { k });
        istek = { kim, k, n: Math.min(n, say(k)), o: y.o ? 1 : 0, t: setTimeout(() => isteKapat(true), 20000) };
        kart.replaceChildren(el('span', { textContent: `${isim} senden ${istek.o ? 'ödünç ' : ''}${soz(k, istek.n)} istiyor.` }), el('button', { className: 'evet', innerHTML: (document.body.classList.contains('dokun') ? '' : tusCiz(kolVar() ? 'Create' : 'K')) + ' Ver', onclick: evet }), el('button', { className: 'hayir', textContent: 'Olmaz', onclick: () => isteKapat(true) }));
        kart.hidden = false; S.secim(); return;
      }
      if (y.i === 'ver' && typeof y.no === 'string') {
        if (!alinan.has(y.no)) { // aynı paket yeniden gelebilir: bir kez kutuya girer
          const yer = yerVar(k, n); alinan.set(y.no, yer); if (alinan.size > 60) alinan.delete(alinan.keys().next().value);
          if (yer) { if (!y.b) isle(kim, k, n, -1, y.o); koy(k, n, [0, 1, 2].includes(y.boy) ? y.boy : 1, Math.max(0, Math.min(100, +y.s || 0))); if (k === 'tl' && y.b) { para.bankaya(n); banka.isle(`${isim}${y.o ? ', borç' : ''}`, n); if (y.o) banka.dostYaz(kim, isim, -n); } if (k === 'tl') S.para(); else S.secim(); bildir(k === 'tl' && y.b ? `${isim} hesabına ${tl(n)} gönderdi${y.o ? (banka.dost(kim) < 0 ? `: ona ${tl(-banka.dost(kim))} borcun var` : banka.dost(kim) > 0 ? `: sana ${tl(banka.dost(kim))} borcu kaldı` : ': borç kapandı') : ''}.` : `${isim} sana ${y.o ? 'ödünç ' : ''}${soz(k, n)} verdi. ${k === 'tl' ? `Paran ${tl(para.tl)}` : `Sende ${say(k)} tane`} oldu.`, 3.5); if (!pen.hidden) ciz(); } else bildir(`${isim} ${adsiz(k)} veriyordu ama ${yiyecek(k) ? 'dolabın' : 'kutun'} dolu.`, 3);
        }
        yolla(alinan.get(y.no) ? 'aldi' : 'dolu', kim, { no: y.no });
      }
    },
  };
}
