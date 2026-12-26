// Yeni sürüm haberi: oyun açıkken sunucudaki sürüm numarasına bakar, kutu çıkarır. Kimseyi zorlamaz.
import { SURUM } from './surum.js';

const ANAHTAR = 'balik-devam';
// sayfa yenilenince kaldığı yerden sürsün diye bu sekmede saklanan durum (10 dakikadan eskisi sayılmaz)
export const devamSakla = (v) => { try { sessionStorage.setItem(ANAHTAR, JSON.stringify({ ...v, an: Date.now() })); } catch { /* gizli pencere */ } };
export function devamAl() {
  try { const v = JSON.parse(sessionStorage.getItem(ANAHTAR)); sessionStorage.removeItem(ANAHTAR); return v && Date.now() - v.an < 6e5 ? v : null; } catch { return null; }
}

export function guncelleKur({ mesgul, hazirlan, degisti = () => {} }) {
  let yeni = null, ertele = 0, sonBak = 0, bakiyor = false;
  const stil = document.createElement('style');
  stil.textContent = `#guncel{position:fixed;left:50%;top:max(56px,calc(env(safe-area-inset-top) + 48px));transform:translateX(-50%);z-index:45;width:min(430px,92vw);box-sizing:border-box;padding:14px 16px;border-radius:14px;background:#0d2635;border:2px solid #ffd166;box-shadow:0 10px 34px #000a;color:#eef6fa;font:14px/1.45 system-ui;text-align:left}
#guncel[hidden]{display:none}
#guncel b{font-size:16px}#guncel ul{margin:6px 0 10px;padding-left:18px}#guncel small{display:block;margin-top:8px;opacity:.8}
#guncel button{font:600 14px system-ui;padding:9px 16px;border:0;border-radius:9px;background:#ffd166;color:#10222c;cursor:pointer;margin-right:8px}
#guncel button.ikinci{background:#2a4a5e;color:#eef6fa}
@media (max-width:640px),(max-height:480px){#guncel{padding:10px 12px;display:flex;align-items:center;gap:8px;width:auto;max-width:94vw}#guncel b{font-size:14px;margin-right:4px}#guncel ul,#guncel small{display:none}#guncel button{padding:9px 12px;margin:0}}`;
  document.head.append(stil);
  const kutu = document.createElement('div'); kutu.id = 'guncel'; kutu.hidden = true;
  const baslik = document.createElement('b'), notlar = document.createElement('ul'), simdi = document.createElement('button'), sonra = document.createElement('button'), alt = document.createElement('small');
  baslik.textContent = 'Oyun güncellendi'; simdi.textContent = 'Güncelle'; sonra.textContent = 'Sonra'; sonra.className = 'ikinci';
  alt.textContent = 'Kaldığın yerden devam edersin. Kolda: Create tuşu. Klavyede: U.';
  kutu.append(baslik, notlar, simdi, sonra, alt); document.body.append(kutu);

  async function denetle() {
    if (bakiyor) return !!yeni;
    bakiyor = true; sonBak = Date.now();
    try {
      const v = await (await fetch('surum.json?t=' + sonBak, { cache: 'no-store' })).json();
      if (Number(v?.no) > SURUM.no && v.no !== yeni?.no) {
        yeni = v; ertele = 0;
        notlar.replaceChildren(...(Array.isArray(v.notlar) ? v.notlar : []).slice(0, 4).map((n) => Object.assign(document.createElement('li'), { textContent: String(n).slice(0, 120) })));
        degisti();
      }
    } catch { /* internet yok: sonra yine bakılır */ }
    bakiyor = false;
    return !!yeni;
  }
  async function uygula() {
    if (!yeni) return;
    simdi.disabled = true; simdi.textContent = 'Yenileniyor…';
    try { hazirlan(); } catch { /* yenileme yine de sürsün */ }
    await new Promise((r) => setTimeout(r, 350)); // son haberler gitsin
    location.reload();
  }
  simdi.onclick = uygula;
  sonra.onclick = () => { ertele = Date.now() + 10 * 60000; goster(); };
  // balıkla uğraşırken araya girmez
  function goster() { kutu.hidden = !yeni || Date.now() < ertele || mesgul() || !document.getElementById('ayarlar')?.hidden; }
  setInterval(() => { goster(); if (!document.hidden && Date.now() - sonBak > 120000) denetle(); }, 1000);
  addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - sonBak > 20000) denetle(); });
  addEventListener('keydown', (e) => { if (e.code === 'KeyU' && !kutu.hidden && !e.target.closest?.('input')) uygula(); });
  setTimeout(denetle, 8000);
  return { denetle, uygula, haber() { if (Date.now() - sonBak > 15000) denetle(); }, get gorunur() { return !kutu.hidden; }, get yeni() { return yeni; } };
}
