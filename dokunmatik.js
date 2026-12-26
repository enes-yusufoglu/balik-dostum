// Telefon/tablet tuşları: her tuş klavyedeki karşılığını basar, oyun aynı yoldan okur.
const dokunmatik = matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).has('dokun');

if (dokunmatik) {
  const bas = (kod) => dispatchEvent(new KeyboardEvent('keydown', { code: kod }));
  const birak = (kod) => dispatchEvent(new KeyboardEvent('keyup', { code: kod }));
  document.body.classList.add('dokun');

  const stil = document.createElement('style');
  stil.textContent = `
  body.dokun{--ust:max(8px,env(safe-area-inset-top));--sol:max(10px,env(safe-area-inset-left));--sag:max(10px,env(safe-area-inset-right));--alt:calc(52px + env(safe-area-inset-bottom));--b:clamp(46px,12.5vmin,58px)}
  #dokun{position:fixed;inset:0;z-index:2;pointer-events:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
  #dokun button{pointer-events:auto;touch-action:none;box-sizing:border-box;margin:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;color:#fff;background:rgba(9,30,45,.6);border:1.5px solid rgba(255,255,255,.28);box-shadow:0 3px 10px rgba(0,0,0,.3);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font:600 11px/1.15 system-ui;-webkit-tap-highlight-color:transparent}
  #dokun button b{font-size:18px;line-height:1.1;font-weight:700}
  #dokun button.basili{background:#ffd166;color:#10222c;transform:scale(.94)}
  #dokun .sag{position:absolute;right:var(--sag);bottom:var(--alt);display:flex;flex-direction:column;align-items:flex-end;gap:10px}
  #dokun .ana{display:grid;grid-template-columns:auto auto;gap:10px;align-items:end;justify-items:center}
  #dokun .ana button{border-radius:50%;width:calc(var(--b)*1.28);height:calc(var(--b)*1.28);font-size:12px}
  #dokun{--b:calc(clamp(46px,14vmin,62px)*var(--tusBoy,1))}
  #dokun .ana .at{width:calc(var(--b)*1.55);height:calc(var(--b)*1.55);background:rgba(255,209,102,.92);color:#10222c;border-color:#fff}
  #dokun .ana .at b{font-size:24px}
  #dokun .ana .at.parla{animation:parla .8s ease-in-out infinite alternate}
  @keyframes parla{to{background:#fff;box-shadow:0 0 0 6px rgba(255,209,102,.45)}}
  #dokun .ana .kaldir{grid-column:2;background:rgba(56,176,0,.82)}
  #dokun .ana .sar{grid-column:1;grid-row:2;background:rgba(36,124,190,.85)}
  #dokun .ana .at{grid-column:2;grid-row:2}
  #dokun .ana button.basili{background:#fff;color:#10222c}
  #dokun .ince{display:grid;grid-template-columns:repeat(3,var(--b));gap:7px}
  #dokun .ince button{width:var(--b);height:calc(var(--b)*.86);border-radius:12px}
  #dokun .yan{position:absolute;right:var(--sag);top:calc(var(--ust) + 40px);display:flex;gap:6px}
  #dokun .yan button{min-width:52px;height:44px;padding:0 6px;border-radius:12px;font-size:10px}
  #dokun .yan button b{font-size:15px}
  body.sade #dokun .ince,body.sade #dokun .detay{display:none}
  #cubuk{position:absolute;left:var(--sol);bottom:var(--alt);width:clamp(104px,30vmin,140px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(9,30,45,.25),rgba(9,30,45,.55));border:1.5px solid rgba(255,255,255,.3);pointer-events:auto;touch-action:none}
  #cubuk i{position:absolute;left:29%;top:29%;width:42%;height:42%;border-radius:50%;background:rgba(255,255,255,.82);box-shadow:0 3px 8px rgba(0,0,0,.35)}

  body.dokun #baglan,body.dokun #durum,body.dokun #menuAc,body.dokun #takim,body.dokun #ham{display:none}
  body.dokun #ust{top:var(--ust);right:var(--sag)}
  body.dokun #ust button{padding:6px 12px;border-radius:12px;font:700 12px system-ui}
  body.dokun #skor{top:calc(var(--ust) + 6px);left:var(--sol);font-size:12px;max-width:calc(100vw - 170px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  body.dokun #harita{left:var(--sol);top:calc(var(--ust) + 30px);width:74px;height:74px}
  body.dokun #harita.buyuk{width:130px;height:130px}
  body.dokun #odaListe{left:var(--sol);top:calc(var(--ust) + 110px);z-index:1;font-size:11px;padding:5px 8px;max-width:44vw}
  body.dokun #bulucu{right:var(--sag);left:auto;bottom:auto;top:calc(var(--ust) + 92px);width:clamp(120px,38vw,170px);opacity:.88;border-width:1px}
  body.dokun #orta{top:calc(var(--ust) + 196px);padding:0 14px}
  body.dokun #baslik{font-size:21px}
  body.dokun #alt{font-size:12.5px;margin-top:2px;text-shadow:0 1px 3px #000}
  body.dokun #bildirim{top:42%;font-size:14px;padding:0 24px}
  body.dokun #etiket{font-size:11px}
  body.dokun #mucadele,body.dokun #guc{bottom:auto;top:calc(var(--ust) + 250px);width:min(320px,82vw);font-size:12px}
  body.dokun #yemPanel{bottom:auto;top:calc(var(--ust) + 240px);width:min(440px,90vw);box-sizing:border-box;padding:8px}
  body.dokun #menu{width:min(880px,96vw);max-height:92vh;padding:12px;z-index:6}
  body.dokun #menuSatirlar{columns:1}
  body.dokun .satir span{flex-basis:96px}
  body.dokun .satir button{width:34px;height:34px}
  body.dokun #kart{bottom:auto;top:50%;transform:translate(-50%,-50%);padding:12px 14px;z-index:4}

  @media (orientation:landscape){
    body.dokun{--alt:calc(30px + env(safe-area-inset-bottom));--b:clamp(44px,12vmin,56px)}
    body.dokun #dokun .sag{flex-direction:row;align-items:flex-end}
    body.dokun #dokun .yan{top:var(--ust);right:calc(var(--sag) + 130px)}
    body.dokun #bulucu{top:calc(var(--ust) + 46px);width:clamp(130px,20vw,190px)}
    body.dokun #skor{max-width:calc(100vw - 420px)}
    body.dokun #orta{top:calc(var(--ust) + 50px);padding:0 190px 0 130px}
    body.dokun #mucadele,body.dokun #guc{top:calc(var(--ust) + 104px);width:min(300px,38vw)}
    body.dokun #yemPanel{top:calc(var(--ust) + 100px);width:min(440px,56vw)}
    body.dokun #menuSatirlar{columns:2 300px}
  }`;
  document.head.append(stil);

  const kok = document.createElement('div'); kok.id = 'dokun';
  document.body.append(kok);

  const dugme = (kutu, simge, yazi, sinif) => {
    const d = document.createElement('button');
    d.className = sinif; d.setAttribute('aria-label', yazi);
    const b = document.createElement('b'); b.textContent = simge;
    d.append(b, yazi);
    d.oncontextmenu = (e) => e.preventDefault();
    kutu.append(d);
    return d;
  };
  const tus = (kutu, simge, yazi, kod, sinif = '') => {
    const d = dugme(kutu, simge, yazi, sinif);
    const son = () => { if (!d.classList.contains('basili')) return; d.classList.remove('basili'); birak(kod); };
    d.onpointerdown = (e) => { e.preventDefault(); d.setPointerCapture(e.pointerId); d.classList.add('basili'); bas(kod); };
    d.onpointerup = d.onpointercancel = son;
  };
  const kutu = (ana, sinif) => { const n = document.createElement('div'); n.className = sinif; ana.append(n); return n; };

  const ust = kutu(kok, 'yan');
  tus(ust, '⚙', 'Ayarlar', 'Tab');
  tus(ust, '☸', 'Dümen', 'KeyT');
  tus(ust, '✺', 'Yemle', 'KeyF');
  tus(ust, '⚓', 'Demir', 'KeyN', 'detay');
  if (document.documentElement.requestFullscreen) {
    dugme(ust, '⛶', 'Ekran', '').onclick = () => { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}); };
  }

  const sag = kutu(kok, 'sag'), ince = kutu(sag, 'ince'), ana = kutu(sag, 'ana');
  for (const [simge, yazi, kod] of [
    ['−', 'Gevşet', 'KeyQ'], ['+', 'Sık', 'KeyE'], ['◎', 'Tel aç', 'KeyB'],
    ['⤓', 'Derin', 'KeyV'], ['⤒', 'Sığ', 'KeyR'], ['↓', 'İndir', 'ArrowDown'],
    ['◀', 'Sola', 'ArrowLeft'], ['▶', 'Sağa', 'ArrowRight'],
  ]) tus(ince, simge, yazi, kod);
  tus(ana, '↑', 'Kaldır', 'ArrowUp', 'kaldir');
  tus(ana, '↻', 'SAR', 'Space', 'sar');
  tus(ana, '➶', 'AT · Seç', 'Enter', 'at');

  // yöneticinin ekranı kapanırsa oda kopar
  let kilit = null;
  addEventListener('pointerup', async () => { if (!kilit || kilit.released) kilit = await navigator.wakeLock?.request('screen').catch(() => null); });

  // yürüme çubuğu (dümendeyken tekneyi sürer)
  const cubuk = document.createElement('div'); cubuk.id = 'cubuk';
  const top = document.createElement('i'); cubuk.append(top); kok.append(cubuk);
  const acik = new Set();
  const yonler = (x, y) => {
    const yeni = new Set([y < -0.35 && 'KeyW', y > 0.35 && 'KeyS', x < -0.35 && 'KeyA', x > 0.35 && 'KeyD'].filter(Boolean));
    for (const k of acik) if (!yeni.has(k)) { acik.delete(k); birak(k); }
    for (const k of yeni) if (!acik.has(k)) { acik.add(k); bas(k); }
    top.style.transform = `translate(${x * 66}%, ${y * 66}%)`;
  };
  const oku = (e) => {
    const r = cubuk.getBoundingClientRect(), yari = r.width / 2;
    let x = (e.clientX - r.left - yari) / yari, y = (e.clientY - r.top - yari) / yari;
    const boy = Math.hypot(x, y);
    if (boy > 1) { x /= boy; y /= boy; }
    yonler(x, y);
  };
  cubuk.onpointerdown = (e) => { e.preventDefault(); cubuk.setPointerCapture(e.pointerId); oku(e); };
  cubuk.onpointermove = (e) => { if (cubuk.hasPointerCapture(e.pointerId)) oku(e); };
  cubuk.onpointerup = cubuk.onpointercancel = () => yonler(0, 0);
}
