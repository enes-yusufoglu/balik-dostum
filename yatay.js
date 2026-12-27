// Telefonda oyun yalnız yatay oynanır: ilk dokunuşta tam ekran + yatay kilit, kilit yoksa (iPhone) "yan çevir" ekranı
const dik = matchMedia('(orientation:portrait)'), kok = document.documentElement;
const kilitlenir = !!(kok.requestFullscreen && screen.orientation?.lock);
export async function yatayaGec() {
  try { if (!document.fullscreenElement && !matchMedia('(display-mode:fullscreen)').matches) await kok.requestFullscreen({ navigationUI: 'hide' }); await screen.orientation.lock('landscape'); return true; } catch { return false; }
}
export function yatayKur(gercek) {
  const stil = document.createElement('style');
  stil.textContent = `#yatay{position:fixed;inset:0;z-index:99;display:grid;place-content:center;justify-items:center;gap:14px;padding:24px;box-sizing:border-box;text-align:center;background:radial-gradient(circle at 50% 38%,#17465f,#071a27 70%);color:#eef6fa;font:500 15px/1.4 system-ui;touch-action:none}
  #yatay[hidden]{display:none} #yatay svg{width:116px;height:116px;animation:yancevir 2.6s ease-in-out infinite} #yatay b{font-size:22px} #yatay small{font-size:13px;color:#a9c6d3;max-width:270px}
  #yatay button{font:700 16px system-ui;padding:13px 24px;border:0;border-radius:13px;background:#ffd166;color:#10222c}
  @keyframes yancevir{0%,18%{transform:rotate(0)}55%,88%{transform:rotate(-90deg)}100%{transform:rotate(0)}}`;
  document.head.append(stil);
  const p = document.createElement('div'); p.id = 'yatay'; p.hidden = true; p.setAttribute('role', 'alertdialog');
  p.innerHTML = '<svg viewBox="0 0 116 116" fill="none" stroke="#eef6fa" stroke-width="4"><rect x="35" y="14" width="46" height="88" rx="9"/><path d="M52 93h12" stroke-linecap="round"/><path d="M42 66q8-7 16 0t16 0" stroke="#5fc3e8"/><path d="M58 28v26q0 7-6 7" stroke="#ffd166" stroke-linecap="round"/></svg><b>Telefonu yan çevir</b><small>Balık Dostum yatay ekranda oynanır. Dönmüyorsa telefonun döndürme kilidini kapat.</small>';
  if (kilitlenir) { const d = document.createElement('button'); d.type = 'button'; d.textContent = 'Yatayda aç'; d.onclick = yatayaGec; p.append(d); }
  document.body.append(p);
  const bak = () => { p.hidden = !dik.matches; if (dik.matches) document.activeElement?.blur?.(); };
  dik.addEventListener('change', bak); bak();
  // ilk dokunuş: sormadan yatay tam ekran; oyuncu sonra çıkarsa zorlanmaz
  if (gercek && kilitlenir) addEventListener('pointerup', function ilk(e) { if (e.target.closest?.('input,textarea,#yatay')) return; removeEventListener('pointerup', ilk, true); yatayaGec(); }, true);
}
