// Yem paylaşma: kimde hangi yem var görülür, istenir ya da verilir. Haberler 'sefer' kapısından gider: eski sürüm tanımadığını atlar.
// Yem kaybolmaz: veren kutusundan düşer, karşıdan "aldım" gelmezse geri koyar.
import { YEMLER } from './turler.js';
import { YEM_PAKET, YEM_EN_COK, tazeAd } from './ilerleme.js';
import { cizim, simge } from './simge.js';
import { tusCiz } from './tus.js';

const ILK = location.port === '8084' ? 0 : 180; // yem paylaşmayı bilen en eski sürüm

const kartS = 'position:fixed;left:50%;transform:translateX(-50%);box-sizing:border-box;color:#fff;';
document.head.append(Object.assign(document.createElement('style'), { textContent: `#yemPen{${kartS}bottom:max(14px,env(safe-area-inset-bottom));z-index:26;width:min(560px,calc(100vw - 24px));max-height:calc(100vh - 28px);overflow:auto;padding:14px;border-radius:20px;background:#0b2230f2;font:600 14px system-ui}
#yemPen[hidden],#yemIste[hidden]{display:none} #yemPen button{min-height:42px;border:0;border-radius:12px;background:#1c3b4c;color:#fff;font:600 14px system-ui;padding:4px 12px;cursor:pointer;touch-action:manipulation} #yemPen button svg{width:22px;height:22px;vertical-align:middle}
#yemPen .bas{display:flex;align-items:center;gap:10px;font-size:17px} #yemPen .bas b{flex:1} #yemPen .bas small{display:block;font:500 12px system-ui;opacity:.75} #yemPen h4{margin:12px 0 6px;font:600 13px system-ui;opacity:.85}
#yemPen .kim{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px} #yemPen .kim .on{background:var(--altin);color:var(--koyu)}
#yemPen .l{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:6px} #yemPen .l button{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:8px;text-align:left;padding:6px 9px} #yemPen .l small{grid-column:2;font:500 12px system-ui;opacity:.75} #yemPen .l span{overflow:hidden;text-overflow:ellipsis} #yemPen .l i{grid-row:1/3} #yemPen p{margin:8px 0;font-weight:500;opacity:.85}
#yemPen button:focus-visible{outline:3px solid #fff;outline-offset:1px} #yemPen button:disabled{opacity:.45} body:has(#yemPen:not([hidden])) :is(#orta,#cihaz,#tuslar){visibility:hidden}
#yemIste{${kartS}bottom:118px;z-index:28;width:max-content;max-width:min(430px,94vw);padding:9px 12px;border-radius:14px;background:#0d2635ee;border:1px solid #ffd16699;box-shadow:0 6px 20px #0008;display:flex;align-items:center;gap:10px;font-size:14px;line-height:1.3} #yemIste button{min-height:40px;font-weight:700;white-space:nowrap} #yemIste .evet{background:var(--altin)} #yemIste .hayir{background:#2a4a5e;color:#eef6fa}
body.dokun #yemIste{bottom:auto;top:calc(var(--ust) + 52px)}` }));

const ad_ = (k) => YEMLER[k].replace(/ \(.*/, ''), kucukAd = (k) => ad_(k).toLocaleLowerCase('tr');
const paketi = (k) => (YEM_PAKET[k].sahte ? 1 : 5);

export function yemPaylasKur({ para, oda, bildir, S, bagliMi, kolVar }) {
  const el = (t, o = {}, ...k) => { const e = Object.assign(document.createElement(t), o); e.append(...k.filter(Boolean)); return e; };
  const pen = el('div', { id: 'yemPen', hidden: true }), kart = el('div', { id: 'yemIste', hidden: true }); document.body.append(pen, kart);
  let kime = null, onda = null, istek = null, no = 0, sorT = 0;
  const yolda = new Map(), alinan = new Map(); // yolda: verdiğim, onay bekleyen · alinan: numarası işlenmiş
  const yolla = (i, kim, y = {}) => { if (bagliMi()) oda().olay({ ne: 'sefer', t: 'yem', i, kime: kim, ...y }); };
  const digerleri = () => (bagliMi() ? oda().kisiler.filter((k) => k.id !== oda().kimlik) : []);
  const adi = (id) => digerleri().find((k) => k.id === id)?.ad ?? 'Arkadaşın';
  const benimki = () => para.yemVar().map((k) => [k, para.yem(k), YEM_PAKET[k].sahte ? 100 : Math.round(para.yemTaze(k))]);
  const kapat = () => { pen.hidden = true; };

  function sor() { onda = null; clearTimeout(sorT); if (!kime) return; yolla('sor', kime); const k0 = kime; sorT = setTimeout(() => { if (!onda && kime === k0 && !pen.hidden) { onda = 'yok'; ciz(); } }, 5000); }
  function ver(kim, k, n) {
    if (!digerleri().some((x) => x.id === kim)) return bildir('Arkadaşın odadan çıkmış.', 2.5);
    const al = para.yemKullan(k, n, 1); if (!al) return bildir(`Kutunda ${kucukAd(k)} kalmamış.`, 2.5);
    const id = oda().kimlik.slice(-6) + Date.now().toString(36) + ++no, y = { no: id, k, n: al.n, boy: al.boy, s: Math.round(al.s) }, isim = adi(kim);
    const geri = (soz) => { const v = yolda.get(id); if (!v) return; v.t.forEach(clearTimeout); yolda.delete(id); para.yemEkle(k, al.n, al.boy, al.s); bildir(soz, 3); if (!pen.hidden) ciz(); };
    yolda.set(id, { kim, geri, isim, k, n: al.n, t: [2, 4, 6].map((sn) => setTimeout(() => yolla('ver', kim, y), sn * 1000)).concat(setTimeout(() => geri(`${isim} yemi alamadı, kutuna geri kondu.`), 9000)) });
    yolla('ver', kim, y); S.secim(); if (!pen.hidden) ciz();
  }
  function isteKapat(cevap) { if (!istek) return; clearTimeout(istek.t); const i = istek; istek = null; kart.hidden = true; if (cevap) yolla('yok', i.kim, { k: i.k }); return i; }
  function evet() { if (!istek) return false; const i = isteKapat(); ver(i.kim, i.k, i.n); return true; }
  addEventListener('keydown', (e) => { if (e.code === 'KeyK' && istek && !e.repeat && !e.target.closest?.('input,textarea')) { e.stopImmediatePropagation(); evet(); } if (e.code === 'Escape' && !pen.hidden) kapat(); }, true);

  function dizi(l, f, pasif) { return el('div', { className: 'l' }, ...l.map(([k, n, s]) => { const b = el('button', { innerHTML: `${simge(k)}<span>${ad_(k)}</span><small>${n} adet${YEM_PAKET[k].sahte ? '' : ' · ' + tazeAd(s)}</small>`, disabled: pasif, onclick: () => f(k, n) }); b.dataset.k = f.name + k; return b; })); }
  function ciz() {
    const odak = pen.contains(document.activeElement) ? document.activeElement.dataset.k : '', d = digerleri(); if (!d.some((k) => k.id === kime)) { kime = null; onda = null; }
    const kap = el('button', { innerHTML: cizim('carpi') ?? '×', title: 'Kapat', onclick: kapat }); kap.dataset.k = 'tamam';
    const bas = el('div', { className: 'bas' }, el('b', { innerHTML: 'Yem paylaş<small>İstediğini seç, arkadaşına sorulur. Seninkini seç, ona gider.</small>' }), kap);
    if (!d.length) { pen.replaceChildren(bas, el('p', { textContent: 'Odada senden başka kimse yok.' })); return kap.focus({ preventScroll: true }); }
    const kisi = el('div', { className: 'kim' }, ...d.map((k) => { const b = el('button', { textContent: k.ad, className: k.id === kime ? 'on' : '', onclick: () => { kime = k.id; S.secim(); sor(); ciz(); } }); b.dataset.k = 'kim' + k.id; return b; }));
    const eski = !((d.find((k) => k.id === kime)?.s ?? 0) >= ILK);
    const iste = (k, n) => { yolla('iste', kime, { k, n: Math.min(n, paketi(k)) }); S.secim(); bildir(`${ad_(k)} istedin, cevabı ${adi(kime)} verecek.`, 2.5); }, verdim = (k, n) => ver(kime, k, Math.min(n, paketi(k)));
    const ben = benimki();
    pen.replaceChildren(bas, kisi, ...(eski ? [el('p', { textContent: 'Arkadaşının oyunu eski sürüm. Sayfasını yenileyince yem alıp verebilirsiniz.' })] : [
      el('h4', { textContent: `${adi(kime)} kutusunda · iste` }), Array.isArray(onda) && onda.length ? dizi(onda, iste) : el('p', { textContent: onda === 'yok' ? 'Cevap gelmedi, biraz sonra yine dene.' : onda ? 'Hiç yemi kalmamış.' : 'Bakılıyor…' }),
      el('h4', { textContent: 'Senin kutunda · ver' }), ben.length ? dizi(ben, verdim) : el('p', { textContent: 'Kutunda yem yok.' })]));
    (pen.querySelector(`[data-k="${odak}"]`) ?? pen.querySelector('.kim .on') ?? kap).focus({ preventScroll: true });
  }
  return {
    kapat, evet, get acik() { return !pen.hidden; }, get bekleyen() { return !!istek; }, _: { ver, yolda },
    ac() { kime = digerleri()[0]?.id ?? null; pen.hidden = false; sor(); ciz(); },
    geldi(kim, y, ad) {
      if (y.kime !== oda().kimlik) return;
      const k = Object.hasOwn(YEM_PAKET, y.k ?? '') ? y.k : null, isim = ad ?? 'Biri';
      if (y.i === 'sor') return yolla('var', kim, { l: benimki() });
      if (y.i === 'var') { if (kim === kime && Array.isArray(y.l)) { onda = y.l.slice(0, 20).filter((x) => Array.isArray(x) && Object.hasOwn(YEM_PAKET, x[0]) && x[1] > 0).map(([a, n, s]) => [a, Math.min(YEM_EN_COK, Math.round(+n)), +s || 0]); if (!pen.hidden) ciz(); } return; }
      if (y.i === 'aldi') { const v = yolda.get(y.no); if (v?.kim === kim) { v.t.forEach(clearTimeout); yolda.delete(y.no); bildir(`${v.isim} ${v.n} ${kucukAd(v.k)} aldı.`, 2.5); if (!pen.hidden) sor(), ciz(); } return; }
      if (y.i === 'dolu') { const v = yolda.get(y.no); if (v?.kim === kim) v.geri(`${v.isim} için yer yok: kutusu dolu. Yem sende kaldı.`); return; }
      if (y.i === 'yok') return k && bildir(`${isim} şimdi ${kucukAd(k)} veremiyor.`, 3);
      if (!k) return;
      const n = Math.max(1, Math.min(10, Math.round(+y.n || 1)));
      if (y.i === 'iste') {
        if (!para.yem(k) || istek) return yolla('yok', kim, { k });
        istek = { kim, k, n: Math.min(n, para.yem(k)), t: setTimeout(() => isteKapat(true), 20000) };
        kart.replaceChildren(el('span', { textContent: `${isim} senden ${istek.n} ${kucukAd(k)} istiyor.` }), el('button', { className: 'evet', innerHTML: (document.body.classList.contains('dokun') ? '' : tusCiz(kolVar() ? 'Create' : 'K')) + ' Ver', onclick: evet }), el('button', { className: 'hayir', textContent: 'Olmaz', onclick: () => isteKapat(true) }));
        kart.hidden = false; S.secim(); return;
      }
      if (y.i === 'ver' && typeof y.no === 'string') {
        if (!alinan.has(y.no)) { // aynı paket yeniden gelebilir: bir kez kutuya girer
          const yer = YEM_EN_COK - para.yem(k) >= n; alinan.set(y.no, yer); if (alinan.size > 60) alinan.delete(alinan.keys().next().value);
          if (yer) { para.yemEkle(k, n, [0, 1, 2].includes(y.boy) ? y.boy : 1, Math.max(0, Math.min(100, +y.s || 0))); S.secim(); bildir(`${isim} sana ${n} ${kucukAd(k)} verdi. Kutunda ${para.yem(k)} oldu.`, 3.5); if (!pen.hidden) ciz(); } else bildir(`${isim} yem veriyordu ama kutun dolu.`, 3);
        }
        yolla(alinan.get(y.no) ? 'aldi' : 'dolu', kim, { no: y.no });
      }
    },
  };
}
