// Uzun süre hiç dokunmayan oyuncuyu bulur. Saf sayaç: an (ms) dışarıdan gelir.
export const SURE_ONERI = 9;
export const BOSTA = 5 * 60e3, BOSTA_UZAK = 20 * 60e3, UYARI = 60e3; // hiçbir şey seçmeden 5 dk; "namaza gidiyorum" gibi bir durum seçtiyse 20 dk
export function boslukSayaci(an) {
  let son = an;
  return {
    dokundu(t) { son = t; },
    // 0: oynuyor, sayı: inmesine kalan sn, -1: süre doldu
    bak(t, uzakta) { const sinir = uzakta ? BOSTA_UZAK : BOSTA, kalan = son + sinir - t; return kalan <= 0 ? -1 : kalan <= UYARI ? Math.ceil(kalan / 1000) : 0; },
  };
}

// uyarı kartı ve dinleyiciler. Tuş, fare, dokunma, kol ya da mikrofona konuşma "buradayım" sayılır
export function boslukKur({ kol, teknede, uzakta, konusan, ses, indir }) {
  const stil = document.createElement('style');
  stil.textContent = `#bosluk{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:48;box-sizing:border-box;width:min(400px,92vw);padding:18px 20px;border-radius:18px;background:#111d32f7;border:1px solid #f0874f;color:#eef6fa;text-align:center;font:500 14px/1.45 system-ui;box-shadow:0 14px 46px #000a} #bosluk[hidden]{display:none} #bosluk b{display:block;font-size:19px;margin-bottom:4px} #bosluk button{margin-top:13px;min-height:44px;padding:8px 26px;border:0;border-radius:12px;background:#f0874f;color:#111c33;font:700 15px system-ui;cursor:pointer}`;
  document.head.append(stil);
  const kart = Object.assign(document.createElement('div'), { id: 'bosluk', hidden: true }), b = document.createElement('b'), y = document.createElement('div'), d = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Buradayım' });
  b.textContent = 'Orada mısın?'; kart.append(b, y, d); document.body.append(kart);
  const say = boslukSayaci(Date.now()); let kapandi = 0, kolOz = '', sonKalan = 0;
  const dokundu = () => { say.dokundu(Date.now()); if (!kart.hidden) { kart.hidden = true; kapandi = Date.now(); } };
  for (const o of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']) addEventListener(o, (e) => { if (e.isTrusted || o === 'keydown' || o === 'pointerdown') dokundu(); }, { capture: true, passive: true });
  const ozet = (v) => [v.solX, v.solY, v.sagX, v.sagY, v.l2, v.r2].map((x) => Math.round((x || 0) * 5)).join() + [v.carpi, v.kare, v.daire, v.ucgen, v.yukariTus, v.sagTus, v.asagiTus, v.solTus, v.options, v.create, v.mik, v.pad, v.l1, v.r1, v.l3, v.r3].map((x) => (x ? 1 : 0)).join('');
  setInterval(() => { const v = kol.bagli && kol.veri; if (!v || document.hidden) return; const oz = ozet(v) + (Math.abs(v.gx) + Math.abs(v.gy) + Math.abs(v.gz) > 25 ? Date.now() : ''); if (oz !== kolOz) { kolOz = oz; dokundu(); } }, 100);
  function bak(t = Date.now()) {
    if (!teknede() || konusan()) return void dokundu();
    const k = say.bak(t, uzakta());
    if (k < 0) { kart.hidden = true; say.dokundu(t); return void indir(uzakta() ? 20 : 5); }
    if (k && kart.hidden) ses(); if (k !== sonKalan) y.textContent = `Bir süredir hiçbir şeye dokunmadın. ${k} saniye içinde bir tuşa basmazsan kaptan seni kıyıya bırakacak.`;
    sonKalan = k; kart.hidden = !k;
  }
  setInterval(() => bak(), 1000);
  return { bak, uyanik: () => !kart.hidden || Date.now() - kapandi < 300 }; // uyarıyı kapatan basış başka iş görmesin
}
