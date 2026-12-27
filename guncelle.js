// Yeni sürüm haberi: oyun açıkken sunucudaki sürüm numarasına bakar, varsa köşede hatırlatır. Kendiliğinden hiç yenilemez: ne zaman güncelleneceğini oyuncu seçer.
import { SURUM } from './surum.js';

const ANAHTAR = 'balik-devam';
// sayfa yenilenince kaldığı yerden sürsün diye bu sekmede saklanan durum (10 dakikadan eskisi sayılmaz)
export const devamSakla = (v) => { try { sessionStorage.setItem(ANAHTAR, JSON.stringify({ ...v, an: Date.now() })); } catch { /* gizli pencere */ } };
export function devamAl() {
  try { const v = JSON.parse(sessionStorage.getItem(ANAHTAR)); sessionStorage.removeItem(ANAHTAR); return v && Date.now() - v.an < 6e5 ? v : null; } catch { return null; }
}

const SONRA = 'balik-gunc-sonra', ERTELE = 30 * 60000; // "Sonra" denince yarım saat sormaz
const PENCERE = ['menu', 'ayarlar', 'ayar', 'kova', 'kilavuz', 'avKaydi', 'yemPanel', 'yonetim', 'saatPen', 'oylama', 'halPen', 'seferOy', 'haritaPen', 'sozPen', 'yayinPen', 'mangalPen', 'yarisPen', 'diyalog'];

export function guncelleKur({ mesgul, hazirlan, degisti = () => {} }) {
  let ertele = 0; try { ertele = Number(sessionStorage.getItem(SONRA)) || 0; } catch { /* gizli pencere */ }
  let yeni = null, sonBak = 0, bakiyor = false, gidiyor = false, gorunen = 0;
  const stil = document.createElement('style');
  stil.textContent = `#guncel{position:fixed;left:50%;top:max(70px,calc(env(safe-area-inset-top) + 66px));transform:translateX(-50%);z-index:45;width:min(300px,92vw);box-sizing:border-box;padding:10px 12px;border-radius:12px;background:#0d2635ee;border:1px solid #ffd16699;box-shadow:0 6px 20px #0008;color:#eef6fa;font:13px/1.4 system-ui;text-align:left}
#guncel[hidden]{display:none}
#guncel b{font-size:14px}#guncel ul{margin:4px 0 8px;padding-left:16px;max-height:72px;overflow:auto}#guncel small{display:block;margin-top:6px;opacity:.8}
#guncel button{font:600 13px system-ui;padding:8px 13px;border:0;border-radius:8px;background:#ffd166;color:#10222c;cursor:pointer;margin-right:7px}
#guncel button.ikinci{background:#2a4a5e;color:#eef6fa}
@media (max-width:640px),(max-height:480px){#guncel{padding:7px 10px;display:flex;align-items:center;gap:7px;width:auto;max-width:94vw;white-space:nowrap}#guncel ul,#guncel small{display:none}#guncel button{margin:0}}`;
  document.head.append(stil);
  const kutu = document.createElement('div'); kutu.id = 'guncel'; kutu.hidden = true;
  const baslik = document.createElement('b'), notlar = document.createElement('ul'), simdi = document.createElement('button'), sonra = document.createElement('button'), alt = document.createElement('small');
  baslik.textContent = 'Yeni sürüm var'; simdi.textContent = 'Güncelle'; sonra.textContent = 'Sonra'; sonra.className = 'ikinci';
  const sonraya = () => { ertele = Date.now() + ERTELE; try { sessionStorage.setItem(SONRA, ertele); } catch { /* gizli pencere */ } kutu.hidden = true; gorunen = 0; };
  sonra.onclick = sonraya;
  alt.textContent = 'Kaldığın yerden devam edersin. Kolda: Create tuşu. Klavyede: U.';
  kutu.append(baslik, notlar, simdi, sonra, alt); document.body.append(kutu);

  async function denetle() {
    if (bakiyor) return !!yeni;
    bakiyor = true; sonBak = Date.now();
    try {
      const v = await (await fetch('surum.json?t=' + sonBak, { cache: 'no-store' })).json();
      if (Number(v?.no) > SURUM.no && v.no !== yeni?.no) {
        yeni = v;
        notlar.replaceChildren(...(Array.isArray(v.notlar) ? v.notlar : []).slice(0, 4).map((n) => Object.assign(document.createElement('li'), { textContent: String(n).slice(0, 120) })));
        degisti();
      }
    } catch { /* internet yok: sonra yine bakılır */ }
    bakiyor = false;
    return !!yeni;
  }
  async function uygula() {
    if (!yeni || gidiyor) return;
    gidiyor = true;
    simdi.disabled = true; simdi.textContent = 'Yenileniyor…';
    try { hazirlan(); } catch { /* yenileme yine de sürsün */ }
    await new Promise((r) => setTimeout(r, 350)); // son haberler gitsin
    location.reload();
  }
  simdi.onclick = uygula;
  const yaziyor = () => { const a = document.activeElement; return a?.tagName === 'INPUT' && a.type !== 'range' && !!a.value; };
  const pencereAcik = () => PENCERE.some((i) => { const n = document.getElementById(i); return n && !n.hidden; });
  // balıkla uğraşırken, yazı yazarken ya da pencere açıkken görünmez
  // 25 sn dokunulmazsa kendiliğinden "Sonra" sayılır, ekranda durup kalmaz
  function isle() {
    if (!yeni || gidiyor) return;
    kutu.hidden = Date.now() < ertele || mesgul() || yaziyor() || pencereAcik();
    if (!kutu.hidden && !document.hidden && ++gorunen > 25) sonraya();
  }
  setInterval(() => { isle(); if (!document.hidden && Date.now() - sonBak > 60000) denetle(); }, 1000);
  addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - sonBak > 20000) denetle(); });
  addEventListener('keydown', (e) => { if (e.code === 'KeyU' && !kutu.hidden && !e.target.closest?.('input')) uygula(); });
  setTimeout(denetle, 500);
  return { denetle, uygula, haber() { if (Date.now() - sonBak > 15000) denetle(); }, get gorunur() { return !kutu.hidden; }, get yeni() { return yeni; } };
}
