// Telefonda ekran yönü: yatay önerilir, isteyen dik oynar. Seçim saklanır; giriş ekranında öneri, oyunda düğme ve menü satırı vardır.
import { cizim } from './simge.js';
const AD = 'balik-yon', dik = matchMedia('(orientation:portrait)'), kok = document.documentElement;
const kilitlenir = !!(kok.requestFullscreen && screen.orientation?.lock);
const oku = () => { try { return localStorage.getItem(AD) ?? ''; } catch { return ''; } };
const yaz = (v) => { try { localStorage.setItem(AD, v); } catch { /* gizli sekme */ } };
export const dikMi = () => dik.matches;
export const dikSecili = () => oku() === 'dik';
const tamEkran = async () => { if (!document.fullscreenElement && !matchMedia('(display-mode:fullscreen)').matches) await kok.requestFullscreen({ navigationUI: 'hide' }); };
async function kilitle() { try { await tamEkran(); await screen.orientation.lock('landscape'); return true; } catch { return false; } }
let not = null, notSn = 0;
function soyle(m) { if (!not) { not = document.createElement('div'); not.id = 'yonNot'; not.setAttribute('role', 'status'); document.body.append(not); } not.textContent = m; not.hidden = false; clearTimeout(notSn); notSn = setTimeout(() => { not.hidden = true; }, 3500); }
export async function yonSec(yon) {
  yaz(yon);
  if (yon === 'yatay') { if (dik.matches && !(kilitlenir && await kilitle())) soyle('Telefonu yan çevir. Dönmüyorsa döndürme kilidini kapat.'); }
  else {
    try { screen.orientation.unlock?.(); } catch { /* desteklemiyor */ }
    if (!dik.matches) { // tam ekrandaysa dik çevir ve bırak; değilse telefonu çevirmesi yeter
      let oldu = false; if (kilitlenir) try { await tamEkran(); await screen.orientation.lock('portrait'); oldu = true; } catch { /* izin yok */ }
      if (!oldu) soyle('Telefonu dik tut. Dönmüyorsa döndürme kilidini kapat.');
    }
  }
  yenile();
}
export const yonDegis = () => yonSec(dik.matches ? 'yatay' : 'dik');

const stil = document.createElement('style');
stil.textContent = `#yonNot{position:fixed;left:50%;top:38%;transform:translateX(-50%);z-index:99;max-width:80vw;padding:12px 18px;border-radius:14px;background:rgba(9,30,45,.94);color:#eef6fa;font:600 15px/1.35 system-ui;text-align:center;box-shadow:0 6px 24px #000a} #yonNot[hidden]{display:none}
.yonOneri{display:grid;grid-template-columns:auto 1fr;gap:9px 11px;align-items:center;padding:10px 12px;border-radius:12px;background:rgba(255,209,102,.12);border:1px solid rgba(255,209,102,.4);line-height:1.3} .yonOneri[hidden]{display:none!important} .yonOneri svg{width:30px;height:30px;color:#ffd166} .yonOneri b{display:block;font-size:14.5px} .yonOneri small{color:#cfe0e8;font-size:12.5px} .yonOneri div{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px} #oda .yonOneri button{padding:9px 6px;font-size:14px} #oda .yonOneri button.sade{background:#24465a;color:#eef6fa}
#yonCevir{display:none} @media (orientation:portrait){body.dokun #ust>#yonCevir{display:flex!important;align-items:center}}`;
document.head.append(stil);

// giriş ekranındaki öneri: telefon dikse ve daha önce "dik" seçilmediyse görünür
export const oneri = document.createElement('div'); oneri.className = 'yonOneri';
oneri.innerHTML = `${cizim('cevir')}<span><b>Yatay oynamanı öneririz</b><small>Deniz geniş görünür, tuşlar rahat durur.</small></span><div><button type="button">Yatay oyna</button><button type="button" class="sade">Dik oyna</button></div>`;
{ const [a, b] = oneri.querySelectorAll('button'); a.onclick = () => yonSec('yatay'); b.onclick = () => yonSec('dik'); }
const yenile = () => { oneri.hidden = !dik.matches || dikSecili(); };
dik.addEventListener('change', () => { yenile(); if (dik.matches) document.activeElement?.blur?.(); }); yenile();

export function yatayKur(gercek) {
  const d = document.createElement('button'); d.id = 'yonCevir'; d.type = 'button'; d.setAttribute('aria-label', 'Yatay oyna'); d.innerHTML = cizim('cevir'); d.onclick = () => { d.blur(); yonDegis(); };
  document.getElementById('ust')?.append(d);
  // binince (ya da oyundayken ilk dokunuşta) yatay tam ekran; dik seçen ya da sonradan çıkan zorlanmaz
  if (gercek && kilitlenir) addEventListener('pointerup', function ilk(e) {
    if (dikSecili()) return removeEventListener('pointerup', ilk, true);
    const t = e.target, oda = document.getElementById('oda');
    if (t.closest?.('input,textarea,#yonCevir') || (oda && !oda.hidden && !t.closest?.('#oda .buyuk,#oda .ikili button:first-child'))) return;
    removeEventListener('pointerup', ilk, true); kilitle();
  }, true);
}
