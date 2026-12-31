// Cepteki telefon ve iskeledeki bankamatik: hesap, ceza ve borç ödeme, arkadaşa QR ile para. Banka ve telefon uydurma addır.
// Tek pencere: ok tuşları, kolun yönleri, fare ve dokunuş hep aynı satırlarda gezer; geri tuşu bir ekran geri gider.
import { banka } from './banka.js';
import { para, tl } from './para.js';
const el = (t, o = {}, ...k) => { const e = Object.assign(document.createElement(t), o); e.append(...k.filter(Boolean)); return e; };
const stil = document.createElement('style');
stil.textContent = `#telefon{position:fixed;inset:0;z-index:47;display:grid;place-items:center;background:rgba(6,10,17,.55);font:500 14px/1.35 system-ui;color:#eef6fa;text-shadow:none}
#telefon>div{width:min(330px,94vw);height:min(590px,96vh);height:min(590px,96dvh);box-sizing:border-box;display:flex;flex-direction:column;border-radius:34px;border:7px solid #11151b;outline:1.5px solid #5b6b77;background:linear-gradient(170deg,#103a34,#0d1727 60%);overflow:hidden;box-shadow:0 18px 50px #000a}
#telefon.atm>div{border-radius:14px;border-color:#3d4a52;height:min(440px,96dvh)}
#telefon .ust{display:flex;justify-content:space-between;padding:7px 20px 3px;font-size:12px;opacity:.8} #telefon header{display:flex;align-items:center;gap:8px;padding:4px 14px 8px} #telefon h3{margin:0;flex:1;font-size:16px;font-weight:700}
#telefon header svg{width:22px;height:22px;flex:none} #telefon main{flex:1;min-height:0;overflow:auto;scrollbar-width:none;padding:0 12px 12px;display:flex;flex-direction:column;gap:7px}
#telefon .hsp{border-radius:16px;padding:11px 14px;background:linear-gradient(130deg,#1f7a5a,#17594a);display:grid;grid-template-columns:1fr auto;gap:2px 10px} #telefon .hsp b{font-size:22px;grid-column:1/3} #telefon .hsp i{font-style:normal;font-weight:700;text-align:right} #telefon .hsp .k{color:#ffc2b0}
#telefon p{margin:2px 4px;opacity:.85} #telefon p.uy{color:#f0874f;opacity:1}
#telefon button{font:600 14px system-ui;color:#eef6fa;border:2px solid transparent;border-radius:13px;background:#ffffff14;min-height:44px;flex:none;padding:6px 12px;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left} #telefon button small{font:500 12.5px system-ui;opacity:.8;text-align:right}
#telefon button.ana{background:#f0874f;color:#111c33} #telefon button.on{border-color:#f0874f} #telefon button.ana.on{border-color:#fff} #telefon button:disabled{opacity:.4;cursor:default}
#telefon .har{display:flex;justify-content:space-between;gap:10px;padding:7px 4px;border-bottom:1px solid #ffffff18;font-size:13px} #telefon .har b{white-space:nowrap}
#telefon .qr{position:relative;align-self:center;width:168px;height:168px;margin:6px;padding:9px;box-sizing:border-box;border-radius:12px;background:#fff;overflow:hidden} #telefon .qr canvas{width:100%;height:100%;image-rendering:pixelated;display:block} #telefon .qr i{position:absolute;left:0;right:0;height:3px;background:#28c98b;box-shadow:0 0 12px #28c98b;animation:qrTara 1.1s ease-in-out infinite alternate} @keyframes qrTara{from{top:8px}to{top:156px}}
@media (max-height:460px){#telefon>div{width:min(430px,94vw);border-radius:22px;border-width:5px} #telefon .ust{display:none} #telefon header{padding-top:8px} #telefon .qr{width:132px;height:132px} #telefon button{min-height:40px}}`;
document.head.append(stil);
const BASAK = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffd166" stroke-width="1.8" stroke-linecap="round"><path d="M12 21V8M12 8c-2-1-2-3.5 0-5 2 1.5 2 4 0 5zM12 13c-3 0-4.5-1.5-4.5-4M12 13c3 0 4.5-1.5 4.5-4M12 18c-3 0-4.5-1.5-4.5-4M12 18c3 0 4.5-1.5 4.5-4"/></svg>';
// görüntüsü QR'a benzeyen süs karesi: içinde bilgi yok
function qr(ad) {
  const N = 25, c = el('canvas', { width: N, height: N }), x = c.getContext('2d'); let h = 7; for (const k of ad) h = (h * 31 + k.charCodeAt(0)) >>> 0;
  x.fillStyle = '#fff'; x.fillRect(0, 0, N, N); x.fillStyle = '#10222c';
  for (let i = 0; i < N * N; i++) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; if ((h >>> 16) & 1) x.fillRect(i % N, i / N | 0, 1, 1); }
  for (const [a, b] of [[0, 0], [N - 7, 0], [0, N - 7]]) { x.fillStyle = '#fff'; x.fillRect(a - 1, b - 1, 9, 9); x.fillStyle = '#10222c'; x.fillRect(a, b, 7, 7); x.fillStyle = '#fff'; x.fillRect(a + 1, b + 1, 5, 5); x.fillStyle = '#10222c'; x.fillRect(a + 2, b + 2, 3, 3); }
  return el('div', { className: 'qr' }, c, el('i'));
}
export const INDIRIM = 0.75, INDIRIM_SURE = 15 * 60e3; // hemen ödenen ceza dörtte bir eksik
const MIKTAR = [50, 100, 250, 500];

// g: { S, bildir, arkadas() → [{id, ad, yeni}], gonder(id, n, borc, bitti) }
export function telefonKur({ S, bildir, arkadas, gonder }) {
  let kok = null, ana = null, sonTus = 0, on = 0, yigin = [], sira = 0, atm = false;
  const ceza = () => { const c = para.cezaYeni; return c && Date.now() - c.an < INDIRIM_SURE && para.borc >= c.n ? c : null; };
  const git = (e, ...a) => { yigin.push([e, a]); on = 0; S.secim(); ciz(); };
  const geri = () => { S.tik?.(); if (yigin.length < 2) return kapat(); yigin.pop(); on = 0; ciz(); };
  const basa = (soz) => { yigin.length = 1; on = 0; if (soz) bildir(soz, 3); ciz(); };
  const dug = (ad, sag, is, o = {}) => el('button', { tabIndex: -1, className: o.ana ? 'ana' : '', disabled: !!o.pasif, onclick: is }, el('span', { textContent: ad }), sag ? el('small', { textContent: sag }) : null);
  const kart = () => { const b = para.borc, c = el('div', { className: 'hsp' }, el('span', { textContent: 'Hesabın' }), el('b', { textContent: tl(para.banka) }), el('span', { textContent: 'Cebinde' }), el('i', { textContent: tl(para.nakit) })); if (b) c.append(el('span', { className: 'k', textContent: 'Ceza borcun' }), el('i', { className: 'k', textContent: tl(b) })); return c; };
  function oku(kim, sonra) { // karekod okunuyor: bir saniye sonra sıradaki ekran
    const s = sira; setTimeout(() => { if (!kok || s !== sira) return; S.secim(); yigin.pop(); git(...sonra); }, 1300);
    return [qr(kim), el('p', { textContent: 'Karekod okunuyor…', style: 'text-align:center' })];
  }
  function yatir(n) { const y = para.bankaya(n); if (!y) return S.carpma(0.05); S.para(); banka.isle(y > 0 ? 'Bankamatik, yatırma' : 'Bankamatik, çekme', y); ciz(); }
  function ode(n, dusen) { const v = para.oder(n); if (!v) return S.carpma(0.05); para.borclan(-dusen); para.cezaYeni = null; banka.isle('Sahil güvenlik cezası', -v); S.para(); basa(para.borc ? `${tl(v)} ödedin, ${tl(para.borc)} kaldı.` : 'Cezan ödendi, borcun kalmadı.'); }
  const EKRAN = {
    ana: () => { const b = para.borc, al = banka.dostlar; return ['Harman Bankası', kart(),
      ...al.map((d) => el('p', { textContent: d.n > 0 ? `${d.ad} sana ${tl(d.n)} borçlu.` : `${d.ad} arkadaşına ${tl(-d.n)} borcun var.` })),
      b ? dug('Cezayı öde', 'karekodla', () => git('cezaQr'), { ana: 1 }) : null,
      dug('Arkadaşa gönder', 'karekodla', () => git('kime')), dug('Hesap hareketleri', '', () => git('hareket')), el('p', { textContent: 'Hesaba para, iskeledeki bankamatikten yatar.' }), dug('Telefonu kapat', '', kapat)]; },
    atm: () => { const c = para.nakit, h = para.banka; return ['Harman Bankası · bankamatik', kart(), dug('Hepsini yatır', tl(c), () => yatir(c), { ana: 1, pasif: c < 1 }), dug('500 TL yatır', '', () => yatir(500), { pasif: c < 500 }), dug('500 TL çek', '', () => yatir(-500), { pasif: h < 500 }), dug('Hepsini çek', tl(h), () => yatir(-h), { pasif: h < 1 }), para.borc ? dug('Cezayı öde', tl(para.borc), () => git('ceza')) : null, dug('Kartını al', '', kapat)]; },
    cezaQr: () => ['Ceza tutanağı', ...oku('ceza' + para.borc, ['ceza'])],
    ceza: () => { const b = para.borc, c = ceza(), ind = c ? b - c.n + Math.ceil(c.n * INDIRIM) : b, var_ = Math.floor(para.tl), eldeki = Math.min(b, var_); return ['Ceza öde', kart(),
      c ? el('p', { className: 'uy', textContent: `Hemen öde, dörtte bir indirimli: ${tl(b)} yerine ${tl(ind)}.` }) : null,
      var_ >= ind ? dug('Öde', tl(ind), () => ode(ind, b), { ana: 1 }) : var_ > 0 ? dug('Elindekini öde', tl(eldeki), () => ode(eldeki, eldeki), { ana: 1 }) : el('p', { textContent: 'Şimdi paran yok. Balık satınca yarısı borcuna gider; arkadaşından da borç isteyebilirsin.' }),
      dug('Sonra öde', '', geri), el('p', { textContent: 'Ödeyecek paran yokken aklın borçta kalır: vuruşa geç kalırsın, çabuk yorulursun.' })]; },
    kime: () => { const l = arkadas(); return ['Kime?', ...(l.length ? l.map((k) => dug(k.ad, banka.dost(k.id) < 0 ? `${tl(-banka.dost(k.id))} borcun var` : '', () => git('dostQr', k))) : [el('p', { textContent: 'Teknede senden başka kimse yok.' })]), dug('Geri', '', geri)]; },
    dostQr: (k) => [`${k.ad}: karekodu`, ...oku('dost' + k.ad, ['tutar', k])],
    tutar: (k) => { const b = -banka.dost(k.id), l = [...new Set([...(b > 0 ? [Math.min(500, b)] : []), ...MIKTAR])]; return [`${k.ad}: tutar`, kart(), ...l.map((n) => dug(tl(n), b === n || (n === 500 && b > 500) ? 'borcun için' : '', () => git('onay', k, n), { pasif: para.banka < n })), para.banka < Math.min(...l) ? el('p', { className: 'uy', textContent: 'Hesabın yetmiyor. Bankamatikten yatır ya da menüde Paylaş ile elden ver.' }) : null, dug('Geri', '', geri)]; },
    onay: (k, n) => { const b = -banka.dost(k.id), yolla = (borc) => { gonder(k.id, n, borc); basa(`${tl(n)} ${k.ad} hesabına yola çıktı.`); }; return [`${k.ad}: ${tl(n)}`,
      b > 0 ? dug('Borcumdan düş', `kalan ${tl(Math.max(0, b - n))}`, () => yolla(true), { ana: 1, pasif: n > b }) : dug('Borç ver', 'geri öder', () => yolla(true), { ana: 1, pasif: !k.yeni }), dug('Hediye et', 'geri istemem', () => yolla(false)),
      b <= 0 && !k.yeni ? el('p', { textContent: 'Arkadaşının oyunu eski sürüm: sayfasını yenileyince borç da yazılır.' }) : null, dug('Vazgeç', '', geri)]; },
    hareket: () => ['Hesap hareketleri', ...(banka.son.length ? banka.son.map(([an, s, n]) => el('div', { className: 'har' }, el('span', { textContent: `${new Date(an).toLocaleDateString('tr', { day: 'numeric', month: 'short' })} · ${s}` }), el('b', { textContent: (n > 0 ? '+' : '−') + tl(Math.abs(n)) }))) : [el('p', { textContent: 'Henüz hareket yok.' })]), dug('Geri', '', geri)],
  };
  const dugmeler = () => [...ana.querySelectorAll('button:not(:disabled)')];
  function isaretle(i) { const l = dugmeler(); on = l.length ? (i + l.length) % l.length : 0; l.forEach((n, k) => n.classList.toggle('on', k === on)); l[on]?.scrollIntoView({ block: 'nearest' }); }
  function ciz() {
    if (!kok) return; sira++; const [e, a] = yigin.at(-1), [bas, ...k] = EKRAN[e](...a); atm = yigin[0][0] === 'atm'; kok.className = atm ? 'atm' : '';
    ana = el('main', {}, ...k); kok.firstChild.replaceChildren(el('div', { className: 'ust' }, el('span', { textContent: new Date().toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' }) }), el('span', { textContent: atm ? '' : 'TURNA 5G' })), el('header', { innerHTML: BASAK }, el('h3', { textContent: bas })), ana);
    isaretle(on);
  }
  function kapat() { if (!kok) return; sira++; kok.remove(); kok = null; yigin = []; }
  addEventListener('keydown', (e) => {
    if (!kok) return; e.preventDefault(); e.stopImmediatePropagation(); sonTus = performance.now();
    if (e.code === 'ArrowUp' || e.code === 'ArrowLeft') isaretle(on - 1); else if (e.code === 'ArrowDown' || e.code === 'ArrowRight') isaretle(on + 1); else if (e.repeat) return; else if (e.code === 'Enter' || e.code === 'Space') dugmeler()[on]?.click(); else if (e.code === 'Escape' || e.code === 'Backspace') geri();
  }, true);
  para.kesildi = (n) => { banka.isle('Satıştan borca', -n); setTimeout(() => bildir(para.borc ? `Satışın yarısı borcuna gitti: ${tl(n)}. ${tl(para.borc)} kaldı.` : `${tl(n)} ile borcun bitti.`, 4), 1800); };
  return {
    get acik() { return !!kok; }, kapat, ciz,
    ac(e = 'ana') {
      if (kok) return; document.exitPointerLock?.(); kok = el('div', { id: 'telefon' }, el('div')); kok.addEventListener('pointerdown', (o) => { if (o.target === kok) kapat(); }); document.body.append(kok);
      yigin = e === 'atm' ? [['atm', []]] : [['ana', []]]; on = 0; if (e === 'ceza' && para.borc) yigin.push(['cezaQr', []]); S.secim(); ciz();
    },
    gir(g) { if (!kok || performance.now() - sonTus < 200) return; /* klavye yukarıda işlendi */ if (g.ust) isaretle(on - Math.sign(g.ust)); else if (g.yan) isaretle(on + Math.sign(g.yan)); if (g.onay) dugmeler()[on]?.click(); else if (g.dumen || g.menu) geri(); },
  };
}
