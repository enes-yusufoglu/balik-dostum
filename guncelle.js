// Yeni sürüm haberi: oyun açıkken sunucudaki sürüm numarasına bakar. Yeni sürüm varsa üstte ince bir çubuk hep durur; ne zaman güncelleneceğini oyuncu seçer.
import { SURUM } from './surum.js';
import { tusCiz } from './tus.js';

const ANAHTAR = 'balik-devam';
// sayfa yenilenince kaldığı yerden sürsün diye bu sekmede saklanan durum (10 dakikadan eskisi sayılmaz)
export const devamSakla = (v) => { try { sessionStorage.setItem(ANAHTAR, JSON.stringify({ ...v, an: Date.now() })); } catch { /* gizli pencere */ } };
export function devamAl() {
  try { const v = JSON.parse(sessionStorage.getItem(ANAHTAR)); sessionStorage.removeItem(ANAHTAR); return v && Date.now() - v.an < 6e5 ? v : null; } catch { return null; }
}

const GORULDU = 'balik-gunc-gordu', TUT = 900; // tuşa bu kadar ms basılı tutunca günceller: yanlış basış oyunu yenilemesin
const PENCERE = ['menu', 'ayarlar', 'ayar', 'kova', 'kilavuz', 'avKaydi', 'yemPanel', 'yonetim', 'saatPen', 'oylama', 'halPen', 'seferOy', 'haritaPen', 'sozPen', 'yayinPen', 'mangalPen', 'yemPen', 'susPen', 'ogrPen', 'dolapPen', 'masaPen', 'yarisPen', 'diyalog', 'oda', 'sohbet', 'ayrinti'];

export function guncelleKur({ mesgul, hazirlan, degisti = () => {}, kol = () => false }) {
  let yeni = null, sonBak = 0, bakiyor = false, gidiyor = false, gorunen = 0, bekliyor = false;
  const stil = document.createElement('style');
  stil.textContent = `#guncel{position:fixed;left:50%;top:env(safe-area-inset-top,0px);transform:translateX(-50%);z-index:47;box-sizing:border-box;color:#eef6fa;font:13px/1.4 system-ui;text-align:left;width:max-content;max-width:min(580px,96vw);border-radius:0 0 13px 13px;background:#111d32f5;border:1px solid #f0874f;border-top:0;box-shadow:0 5px 18px #0008;overflow:hidden}
#guncel[hidden]{display:none}
#guncel .cubuk{display:flex;align-items:center;gap:9px;padding:4px 5px 4px 13px;min-height:30px;white-space:nowrap;position:relative} #guncel .cubuk b{font-size:13px;color:#f0874f} #guncel .cubuk small{color:#cfe2eb;font-size:12px;display:flex;align-items:center;gap:4px}
#guncel .dolu{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#f0874f;transform:scaleX(0);transform-origin:0 0} #guncel.tut .dolu{transform:scaleX(1);transition:transform ${TUT}ms linear}
#guncel button{font:700 12.5px system-ui;padding:6px 13px;min-height:28px;border:0;border-radius:9px;background:#f0874f;color:#111c33;cursor:pointer} #guncel button.ikinci{background:#2a3e5e;color:#eef6fa}
#guncel .not{display:none;padding:4px 18px 14px;border-top:1px solid #ffffff1f} #guncel.genis{width:min(580px,96vw)} #guncel.genis .not{display:block} #guncel.genis .cubuk b{flex:1;font-size:15px} #guncel.genis .cubuk{padding:8px 9px 8px 16px}
#guncel ul{margin:9px 0 10px;padding-left:18px;max-height:min(46vh,360px);overflow:auto;font-size:14px;line-height:1.5} #guncel li{margin-bottom:4px} #guncel .not small{color:#a7b6cf;font-size:12.5px}
body.guncelVar #orta{margin-top:34px} body.guncelVar.dokun #orta{margin-top:0} @media (orientation:landscape){body.guncelVar.dokun #orta{margin-top:27px}}
body.dokun #guncel button{min-height:28px;padding:5px 12px;font-size:12px} body.dokun #guncel:not(.genis) .cubuk{padding:3px 4px 3px 11px} body.dokun #guncel:not(.genis) .cubuk b{font-size:12px} body.dokun #guncel.genis ul{max-height:44vh;font-size:13px} body.dokun #guncel .cubuk small,body.dokun #guncel:not(.genis) .ikinci{display:none} #guncel b{cursor:pointer}
@media (orientation:portrait) and (max-width:620px){#guncel{top:auto;bottom:0;border-radius:13px 13px 0 0;border-top:1px solid #f0874f;border-bottom:0}}`;
  document.head.append(stil);
  const el = (ad, oz = {}, ...c) => { const n = Object.assign(document.createElement(ad), oz); n.append(...c); return n; };
  const baslik = el('b', { textContent: 'Yeni sürüm var' }), ipucu = el('small'), notlar = el('ul');
  const simdi = el('button', { type: 'button', textContent: 'Güncelle', onclick: () => { simdi.blur(); uygula(); } });
  const ac = el('button', { type: 'button', className: 'ikinci', textContent: 'Neler var?', onclick: () => { ac.blur(); genis(!kutu.classList.contains('genis')); gorunen = 99; } });
  const kutu = el('div', { id: 'guncel', hidden: true }, el('div', { className: 'cubuk' }, baslik, ipucu, ac, simdi, el('i', { className: 'dolu' })), el('div', { className: 'not' }, notlar, el('small', { textContent: 'Güncelleyince kaldığın yerden devam edersin; balıkların ve paran durur.' })));
  document.body.append(kutu); baslik.onclick = () => ac.onclick(); // telefonda çubuk dar: yazıya dokununca notlar açılır
  function genis(v) { kutu.classList.toggle('genis', v); ac.textContent = v ? 'Küçült' : 'Neler var?'; if (yeni) try { localStorage.setItem(GORULDU, yeni.no); } catch { /* gizli pencere */ } }

  async function denetle() {
    if (bakiyor) return !!yeni;
    bakiyor = true; sonBak = Date.now();
    try {
      const v = await (await fetch('surum.json?t=' + sonBak, { cache: 'no-store' })).json();
      if (Number(v?.no) > SURUM.no && v.no !== yeni?.no) {
        yeni = v; gorunen = 0; let g = 0; try { g = Number(localStorage.getItem(GORULDU)) || 0; } catch { /* gizli pencere */ } if (g >= v.no) gorunen = 99; // notları gören bir daha açık görmez, çubuk kalır
        baslik.textContent = `Yeni sürüm var${typeof v.surum === 'string' ? ': ' + v.surum.slice(0, 12) : ''}`;
        notlar.replaceChildren(...(Array.isArray(v.notlar) ? v.notlar : []).slice(0, 12).map((n) => el('li', { textContent: String(n).slice(0, 220) })));
        degisti(); navigator.serviceWorker?.controller?.postMessage('yeni'); // değişen dosyalar oyun sürerken arkada iner, güncelleme anında açılır
      }
    } catch { /* internet yok: sonra yine bakılır */ }
    bakiyor = false;
    return !!yeni;
  }
  async function uygula() {
    if (!yeni || gidiyor) return;
    if (mesgul()) { bekliyor = true; isle(); return; } // balık varken yenilemez: balık alınınca kendisi günceller
    gidiyor = true;
    simdi.disabled = true; simdi.textContent = 'Yenileniyor…';
    try { hazirlan(); } catch { /* yenileme yine de sürsün */ }
    await new Promise((r) => setTimeout(r, 350)); // son haberler gitsin
    location.reload();
  }
  const pencereAcik = () => PENCERE.some((i) => { const n = document.getElementById(i); return n && !n.hidden; });
  let ipucuOz = '';
  // çubuk hep üstte durur. Notlar ilk seferde, el boşken 20 sn açık görünür, sonra çubuğa küçülür
  function isle() {
    if (!yeni || gidiyor) return;
    const m = mesgul(); if (bekliyor && !m) return void uygula();
    kutu.hidden = false; document.body.classList.add('guncelVar');
    const acikMi = kutu.classList.contains('genis');
    if (gorunen < 20 && !m && !pencereAcik() && !document.hidden) { if (!acikMi) kutu.classList.add('genis'), ac.textContent = 'Küçült'; if (++gorunen >= 20) genis(false); } else if (acikMi && m || acikMi && gorunen < 20) genis(false);
    const oz = bekliyor ? 'b' : m ? '' : kol() ? 'Create' : 'U'; if (oz === ipucuOz) return; ipucuOz = oz;
    if (oz === 'b') ipucu.textContent = 'balığı alınca güncellenecek'; else ipucu.innerHTML = oz ? tusCiz(oz) + ' basılı tut' : '';
  }
  // kolda Create, klavyede U: basılı tutunca günceller, kısa basış oyundaki işini görür
  let tusT = 0;
  function tut(v) { clearTimeout(tusT); const ok = !!v && !!yeni && !gidiyor && !mesgul(); kutu.classList.toggle('tut', ok); if (ok) tusT = setTimeout(() => { kutu.classList.remove('tut'); uygula(); }, TUT); }
  setInterval(() => { isle(); if (!document.hidden && Date.now() - sonBak > 60000) denetle(); }, 1000);
  addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - sonBak > 20000) denetle(); });
  addEventListener('keydown', (e) => { if (e.code === 'KeyU' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.target.closest?.('input')) tut(true); }, true);
  addEventListener('keyup', (e) => { if (e.code === 'KeyU') tut(false); }, true); addEventListener('blur', () => tut(false));
  setTimeout(denetle, 500);
  return { denetle, uygula, tut, haber() { if (Date.now() - sonBak > 15000) denetle(); }, get gorunur() { return !kutu.hidden; }, get yeni() { return yeni; } };
}
