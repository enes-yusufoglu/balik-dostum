// Ana menü: beş sekme (Av, Deniz, Tekne, Arkadaşlar, Oyun). Solda yapılacaklar, sağda o konunun bilgisi. L1 ve R1 sekme değiştirir, ▢ arama açar, ○ kapatır.
// Balıkların ve malzemenin tam dökümü burada değil, buzluğun ve dükkânın başındadır (hal.js).
import { ayar, sakla } from './ayar.js';
import { simge, cizim } from './simge.js';
import { tusCiz } from './tus.js';
import { kesir, yonKisa } from './denizhava.js';
import { kadranKur } from './kadran.js';
import { saatYaz, DOGUS, BATIS } from './saat.js';
import { goreli } from './ekran.js';
import { araBul } from './ara.js';
import { klavyeAc } from './kolarayuz.js';

const el = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
const pen = el('div', { id: 'ayrinti', hidden: true }); document.body.append(pen);
const stil = document.createElement('style');
stil.textContent = `#ayrinti{position:fixed;inset:0;margin:auto;z-index:30;box-sizing:border-box;width:min(1040px,95vw);height:min(600px,92vh);height:min(600px,92dvh);display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:var(--panel);box-shadow:0 0 0 100vmax var(--perde),0 20px 60px #0008;color:#e4eaf5;font:500 14px/1.4 system-ui;text-shadow:none} #ayrinti[hidden]{display:none} #ayrinti *{text-shadow:none}
#ayrinti button{all:unset;box-sizing:border-box;cursor:pointer;border-radius:10px} #ayrinti :is(button:focus-visible,.kolodak){outline:2px solid var(--krem);outline-offset:-2px}
#ayrinti header{display:flex;align-items:stretch;gap:4px;padding:0 60px 0 14px;height:62px;flex:none;border-bottom:1px solid var(--cizgi)} #ayrinti header .t{align-self:center;opacity:.85;margin:0 4px;display:flex} #ayrinti header .bos{flex:1}
#ayrinti header button{display:grid;justify-items:center;align-content:center;gap:3px;padding:0 16px;border-radius:0;font:600 12.5px system-ui;color:var(--soluk);border-bottom:3px solid transparent;margin-bottom:-1px;position:relative} #ayrinti header .cizim{width:22px;height:22px} #ayrinti header button:hover{color:var(--krem)} #ayrinti header button.on{color:var(--altin);border-color:var(--altin)} #ayrinti header .noktali::after{content:'';position:absolute;top:9px;right:18px;width:8px;height:8px;border-radius:50%;background:var(--altin)}
#ayrinti main{flex:1;min-height:0;display:flex;flex-direction:column;padding:16px 18px;gap:12px;overflow:hidden} #ayrinti main.tek{display:block;overflow:auto}
#ayrinti .govde{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:18px} #ayrinti .govde>*{min-height:0;overflow:auto;scrollbar-width:thin}
#ayrinti h4{margin:0 0 6px;font:700 17px/1.15 var(--baslik);font-stretch:condensed;letter-spacing:.02em;color:var(--krem)} #ayrinti small,#ayrinti .s{color:var(--soluk);font-size:12.5px}
#ayrinti .mn{display:grid;align-content:start;gap:4px} #ayrinti .mn button{display:flex;align-items:center;gap:13px;min-height:50px;padding:5px 14px} #ayrinti .mn button:hover{background:var(--kart)} #ayrinti .mn button.kolodak{background:var(--secili)} #ayrinti :is(.mn,.bl) .sim{font-size:24px;flex:none} #ayrinti :is(.mn,.bl) .cizim{width:24px;height:24px;flex:none;color:var(--krem)} #ayrinti .mn span{flex:1;min-width:0;display:grid} #ayrinti .mn b{font-weight:600;color:var(--krem);line-height:1.2;font-size:15px} #ayrinti .mn small{overflow:hidden;white-space:nowrap;text-overflow:ellipsis} #ayrinti .mn .yeni small{color:var(--altin)} #ayrinti kbd{font:600 11.5px system-ui;color:var(--soluk);padding:2px 7px;border-radius:5px;background:var(--kart)}
#ayrinti .bilgi{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;align-content:start} #ayrinti .kart{padding:12px 14px;border-radius:12px;background:var(--kart)} #ayrinti .kart.gen{grid-column:1/-1} #ayrinti .kart p{margin:6px 0 0}
#ayrinti .st{display:flex;justify-content:space-between;gap:12px;padding:5px 0;border-bottom:1px solid #ffffff12} #ayrinti .st:last-child{border:0} #ayrinti .st span{color:var(--soluk)} #ayrinti .st b{font-weight:600;color:#fff;text-align:right} #ayrinti .st b small{font-weight:400}
#ayrinti .uc{display:grid;grid-template-columns:210px 1fr 1.15fr;gap:22px} #ayrinti .ek{display:grid;grid-template-columns:10px 1fr;gap:2px 9px;margin-bottom:11px} #ayrinti .ek i{width:9px;height:9px;margin-top:5px;border-radius:50%} #ayrinti .ek small{grid-column:2} #ayrinti .kagit{width:100%;display:block;border-radius:5px;margin:6px 0 8px} #ayrinti .saat{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:42px;margin-top:12px;background:var(--kart);font-weight:600;color:var(--krem)} #ayrinti .saat .cizim{width:19px;height:19px}
#ayrinti .ln{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:0 18px} #ayrinti .ln button{display:flex;align-items:center;gap:10px;min-height:42px;border-radius:0;border-bottom:1px solid #ffffff12} #ayrinti .ln i{margin-left:auto;flex:none;width:36px;height:20px;border-radius:10px;background:#ffffff26;position:relative} #ayrinti .ln i::after{content:'';position:absolute;left:3px;top:3px;width:14px;height:14px;border-radius:50%;background:var(--soluk)} #ayrinti .ln .on i{background:var(--altin)} #ayrinti .ln .on i::after{left:19px;background:#fff}
#ayrinti .uyr{display:flex;align-items:center;gap:10px;flex:none;padding:7px 8px 7px 14px;border-radius:12px;background:#f0874f26} #ayrinti .uyr b{color:#ffc3a0;white-space:nowrap} #ayrinti .uyr span{flex:1;min-width:0;color:#dfe6f2;font-size:13px} #ayrinti .uyr button{padding:7px 14px;background:var(--altin);color:var(--koyu);font-weight:700;white-space:nowrap}
#ayrinti .ara{flex:none;display:flex;align-items:center;gap:10px;margin:12px 18px 0;padding:0 14px;border-radius:12px;background:var(--kart);box-shadow:inset 0 0 0 1px var(--cizgi)} #ayrinti .ara[hidden]{display:none} #ayrinti .ara:is(:focus-within,:has(.kolodak)){box-shadow:inset 0 0 0 2px var(--krem)} #ayrinti .ara .cizim{width:20px;height:20px;color:var(--krem);flex:none} #ayrinti .ara input{all:unset;flex:1;min-width:0;height:42px;font:500 16px system-ui;color:#fff} #ayrinti .ara input::placeholder{color:var(--soluk)} #ayrinti .ara input.kolodak{outline:none!important;box-shadow:none} #ayrinti .ara button{padding:6px 10px;color:var(--krem);font-weight:600}
#ayrinti .bl{display:grid;grid-template-columns:1fr 1fr;gap:8px} #ayrinti .bl button{display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 13px;background:var(--kart)} #ayrinti .bl button:hover{background:#ffffff24} #ayrinti .bl span{flex:1;min-width:0;display:grid} #ayrinti .bl b{color:var(--krem);font-weight:600} #ayrinti .bl :is(b,small){overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
body.dokun #ayrinti{width:auto;height:auto;inset:max(6px,env(safe-area-inset-top)) max(6px,env(safe-area-inset-right)) max(6px,env(safe-area-inset-bottom)) max(6px,env(safe-area-inset-left));margin:0;font-size:13px} body.dokun #ayrinti header{height:50px;padding:0 56px 0 8px;gap:0} body.dokun #ayrinti header button{padding:0 13px;font-size:11.5px;gap:1px} body.dokun #ayrinti header .noktali::after{top:5px;right:10px} body.dokun #ayrinti main{padding:10px 12px;gap:8px} body.dokun #ayrinti .ara{margin:8px 12px 0} body.dokun #ayrinti.yazar header{display:none} body.dokun #ayrinti.yazar .ara{margin-right:58px}
body.dokun #ayrinti .mn button{min-height:44px;padding:4px 10px} body.dokun #ayrinti .mn small{display:none} body.dokun #ayrinti .mn .yeni small{display:block} body.dokun #ayrinti .uc{grid-template-columns:150px 1fr 1.2fr;gap:14px} body.dokun #ayrinti .kd{width:140px;height:140px} body.dokun #ayrinti .bl button{min-height:50px} body.dokun #ayrinti .kart{padding:9px 12px} body.dokun #ayrinti .bilgi{grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px}
@media (max-height:480px) and (orientation:landscape){#ayrinti .uyr~.uyr{display:none}}
@media (orientation:portrait){#ayrinti .bl{grid-template-columns:1fr} #ayrinti .govde{display:block;overflow:auto} #ayrinti .govde>*{overflow:visible} #ayrinti .mn{grid-template-columns:1fr 1fr;margin-bottom:12px} body.dokun #ayrinti .mn button{background:var(--kart);min-height:48px;gap:9px} body.dokun #ayrinti .mn b{font-size:14px} body.dokun #ayrinti header button{flex:1;padding:0 2px} body.dokun #ayrinti header .bos{display:none} body.dokun #ayrinti header .buy{flex:none;width:38px} body.dokun #ayrinti .uc{grid-template-columns:1fr} body.dokun #ayrinti .kd{margin:auto} body.dokun #ayrinti .uyr{flex-wrap:wrap}}`;
document.head.append(stil);

const kg = (k) => kesir(k, k < 10 ? 2 : 1) + ' kg', st = (a, b, c = '') => `<div class="st"><span>${a}</span><b>${b}${c ? ` <small>${c}</small>` : ''}</b></div>`;
const KESTANE = { K: 'kuzey', KD: 'kuzeydoğu', D: 'doğu', GD: 'güneydoğu', G: 'güney', GB: 'güneybatı', B: 'batı', KB: 'kuzeybatı' };
const RENK = { iyi: '#7be08a', orta: '#f5c451', kotu: '#ff8a80', yok: '#5e7682' }, etki = (r, a, b) => `<div class="ek"><i style="background:${RENK[r]}"></i><b>${a}</b><small>${b}</small></div>`;
function kagit(v) { // barograf kâğıdı: son 12 saat
  const W = 300, H = 92, en = Math.floor(Math.min(...v) - 2), cok = Math.ceil(Math.max(...v) + 2), y = (h) => 8 + (cok - h) / (cok - en) * (H - 26), a = Math.max(2, Math.ceil((cok - en) / 4));
  let s = `<svg class="kagit" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#f3efe2"/>`;
  for (let i = 0; i <= 12; i++) s += `<path d="M${i * W / 12} 0V${H - 14}" stroke="#c9a98f" stroke-width=".6"/>`;
  for (let h = Math.ceil(en / a) * a; h <= cok; h += a) s += `<path d="M0 ${y(h)}H${W}" stroke="#c9a98f" stroke-width=".6"/><text x="4" y="${y(h) - 2}" font-size="9" fill="#7a5c45">${h}</text>`;
  return s + `<path d="M${v.map((h, i) => `${(i * W / (v.length - 1)).toFixed(1)} ${y(h).toFixed(1)}`).join('L')}" fill="none" stroke="#23408c" stroke-width="2"/><text x="4" y="${H - 3}" font-size="9" fill="#7a5c45">12 saat önce</text><text x="${W - 4}" y="${H - 3}" font-size="9" text-anchor="end" fill="#7a5c45">şimdi</text></svg>`;
}
const SEK = [['Av', 'olta'], ['Deniz', 'dalga'], ['Tekne', 'dumen'], ['Arkadaşlar', 'kisi'], ['Oyun', 'oyun']], ADLAR = SEK.map(([s]) => s);
const ESKI = { Menü: 'Av', Takım: 'Av', Buzluk: 'Av', Harita: 'Av', Ekran: 'Oyun' }; // oyunun başka yerlerinden gelen eski sekme adları
// g: { dh(), oyun() → anlık değerler, ana() → sekmelerin satırları, dizin(), kisiler(), ac: { saat }, rozet, kol(), dokunda(), uyarilar(git), hasar(), mevsim(), don() }
export function ayrintiKur(g) {
  let sek = 'Av', araAcik = false, zam = 0; const dial = kadranKur('ruzgar', 200, 1);
  const bas = el('header'), ana = el('main');
  // arama kutusu: her çizimde yenilenmez, yoksa yazarken imleç kaybolur
  const kutu = el('input', { type: 'text', maxLength: 24, autocomplete: 'off', spellcheck: false, enterKeyHint: 'search' });
  const ara = el('div', { className: 'ara', hidden: true, innerHTML: cizim('buyutec') }, kutu, el('button', { textContent: 'Vazgeç', onclick: () => pen.geri() })); let dizin = null;
  kutu.setAttribute('aria-label', 'Menüde ara'); kutu.placeholder = 'Ne arıyorsun? Ayar, balık, yem, mera';
  kutu.oninput = () => { araAcik = true; ana.scrollTop = 0; ciz(); };
  kutu.onchange = () => { if (g.kol()) pen.odak = ana.querySelector('.bl button'); };
  kutu.onfocus = () => pen.classList.add('yazar'); kutu.onblur = () => pen.classList.remove('yazar');
  kutu.onkeydown = (e) => { e.stopPropagation(); const l = ana.querySelector('.bl button'); if (e.key === 'Enter') { if (g.dokunda()) kutu.blur(); else l?.click(); } else if (e.key === 'Escape') pen.geri(); else if (e.key === 'ArrowDown' && l) { e.preventDefault(); l.focus(); } };
  ana.onkeydown = (e) => { // satırlar ve sonuçlar arasında oklarla gezilir
    const bl = !!ana.querySelector('.bl'), l = [...ana.querySelectorAll(bl ? '.bl button' : '.mn button')], i = l.indexOf(document.activeElement), y = (bl ? { ArrowDown: 2, ArrowUp: -2, ArrowRight: 1, ArrowLeft: -1 } : { ArrowDown: 1, ArrowUp: -1 })[e.key]; if (i < 0 || !y) return;
    e.preventDefault(); e.stopPropagation(); if (i + y < 0) { if (bl) kutu.focus(); } else l[Math.min(l.length - 1, i + y)].focus();
  };
  pen.geri = () => { if (!araAcik) return false; araAcik = false; kutu.value = ''; kutu.blur(); ciz(); pen.odak = ana.querySelector('.mn button'); return true; };
  pen.append(bas, ara, ana);
  const git = (f) => () => { kapat(); f(); };
  const kart = (ad, l, not = '') => el('div', { className: 'kart', innerHTML: `<h4>${ad}</h4>` + l.map((x) => st(...x)).join('') + (not && `<p class="s">${not}</p>`) });

  const G = {
    Av() { const o = g.oyun(); return [kart('Elindeki takım', o.takim), kart('Bu merada', o.meraBalik, `Yemini sevenler: ${o.seven || 'az'}`)]; },
    Deniz() {
      const d = g.dh(), o = g.oyun(), v = d.gecmis(), fark = d.basinc - Math.round(v[0]);
      dial.cevir({ ruzgar: goreli(d.ruzgarYon, o.h), akinti: goreli(d.akintiYon, o.h) });
      const sol = el('div', {}, dial.kok, el('div', { className: 's', style: 'text-align:center;margin-top:6px', innerHTML: 'Yukarısı teknenin başı<br><b style="color:#fff">beyaz</b> rüzgâr · <b style="color:#4cc3ff">mavi</b> akıntı' }), el('button', { className: 'saat', innerHTML: cizim('gunes') + 'Saati değiştir', onclick: git(g.ac.saat) }));
      const orta = el('div', { innerHTML: st('Rüzgâr', `${d.ruzgarAd} · ${Math.round(d.ruzgar)} kn`, KESTANE[yonKisa(d.ruzgarYon + 180)] + 'dan') + st('Akıntı', kesir(d.akinti) + ' kn', KESTANE[yonKisa(d.akintiYon)] + 'ya') + st('Dalga', kesir(d.dalga) + ' m') + st('Hava', kesir(d.hava, 0) + '°') + st('Su', kesir(d.su) + '°') + `<div class="st" style="border:0"><span>Basınç</span><b>${d.basinc} hPa <small>12 saatte ${fark > 0 ? '+' : ''}${fark}</small></b></div>` + kagit(v) + st('Teknenin durumu', '%' + Math.round(g.hasar().d), g.hasar().iz ? g.hasar().iz + ' iz' : 'sağlam') + st('Gün', `${saatYaz(DOGUS)} – ${saatYaz(BATIS)}`) + st('Ay', d.ay, '%' + d.ayOran) });
      const ist = d.istah, sag = el('div', { innerHTML: '<h4>Ava etkisi</h4>'
        + (o.kursun ? etki(o.uygun ? 'iyi' : 'orta', o.uygun ? `Akıntı: ${o.kursun} g dibi tutar` : o.kursun < o.ideal ? `Akıntı: ${o.kursun} g hafif kalır` : `Akıntı: ${o.kursun} g fazla ağır`, o.uygun ? 'Akıntı artarsa ağır kurşun tak, yoksa yem sürüklenir.' : `Bu derinlikte ${o.ideal} g civarı en iyisi.`) : etki('yok', 'Akıntı: bu takımda kurşun yok', 'Yem akıntıyla gezer.'))
        + etki(o.demir || d.ruzgar < 6 ? 'iyi' : d.ruzgar < 14 ? 'orta' : 'kotu', o.demir ? 'Rüzgâr: demir tutuyor' : d.ruzgar < 6 ? 'Rüzgâr: tekne yerinde duruyor' : 'Rüzgâr: tekne kayıyor', o.demir ? 'Demirdeyken merada kalırsın.' : 'Merada kalmak için demir at.')
        + etki(ist > 1.1 ? 'iyi' : ist < 0.85 ? 'kotu' : 'orta', ist > 1.1 ? 'Saat: balık iştahlı' : ist < 0.85 ? 'Saat: iştah düşük' : 'Saat: iştah normal', 'Balık en çok gün doğumu ve gün batımında yer.')
        + g.mevsim().map((m) => etki(...m)).join('')
        + etki('yok', { bozuyor: 'Basınç düşüyor: hava bozuyor', açıyor: 'Basınç yükseliyor: hava açıyor', sakin: 'Basınç sakin' }[d.donuyor], 'Havanın nereye gittiğini gösterir; iştahı değiştirmez.')
        + etki(d.yagmur > 0.05 ? 'iyi' : 'yok', d.yagmur > 0.05 ? 'Yağmur: vuruş biraz artar' : 'Yağmur yok', d.yagmur > 0.05 ? 'Balık yüzeye yakın gezer.' : 'Yağsaydı vuruş biraz artardı.') });
      return [el('div', { className: 'uc' }, sol, orta, sag)];
    },
    Tekne() { const o = g.oyun(), h = g.hasar(); return [kart('Bulunduğun yer', o.yer), kart('Teknenin durumu', [['Gövde', '%' + Math.round(h.d)], ['Çarpma izi', h.iz ? h.iz + ' yer' : 'yok']])]; },
    Arkadaşlar() {
      const l = g.kisiler(), k = el('div', { className: 'kart gen', innerHTML: `<h4>${l.length > 1 ? `Teknede ${l.length} kişi` : 'Teknede yalnızsın'}</h4>` });
      if (l.length > 1) for (const x of l) k.append(el('div', { className: 'st' }, el('b', { textContent: x.ad }))); else k.append(el('p', { className: 's', textContent: 'Oda satırından arkadaşını çağırabilirsin.' }));
      return [k];
    },
    Oyun() {
      const T = [['gHava', 'Hava şeridi'], ['gCihaz', 'Balık bulucu'], ['radar', 'Çevre sonarı'], ['gTakim', 'Yem ve kurşun'], ['gHal', 'Açlık ve takım uyarısı'], ['gKova', 'Buzluk ayrıntısı', 1], ['gSkor', 'Skor kutusu', 1], ['gYaris', 'Av yarışması', 1]], l = el('div', { className: 'ln' });
      for (const [i, a, gizli] of T) { const v = gizli ? ayar[i] === 1 : ayar[i] !== 0, b = el('button', { className: v ? 'on' : '', innerHTML: `${a}<i></i>`, onclick: () => { ayar[i] = v ? 0 : 1; sakla(); ciz(); } }); b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', v); l.append(b); }
      const k = el('div', { className: 'kart gen', innerHTML: '<h4>Ekranda görünsün</h4>' }, l); return [k];
    },
  };
  function sonuclar() {
    dizin ??= [...g.dizin(), ...[['Deniz', 'Deniz ve hava durumu', 'ruzgar akinti dalga basinc ay barometre'], ['Oyun', 'Ekranda ne görünsün', 'gizle goster sadelestir radar skor bulucu hud']].map(([s, ad, es]) => ({ ic: 'menu', ad, yol: s, es, kal: 1, yap: () => ac(s) })), { ic: 'gunes', ad: 'Saati değiştir', yol: 'Deniz', es: 'gece gunduz sabah aksam zaman', yap: g.ac.saat, don: 1 }];
    const l = araBul(dizin, kutu.value);
    return l.length ? el('div', { className: 'bl' }, ...l.map((k) => { const b = el('button', { innerHTML: simge(k.ic) + '<span><b></b><small></small></span>', onclick: () => { if (k.kal) return k.yap(); kapat(); k.yap(); if (k.don) g.don(); } }); b.querySelector('b').textContent = k.ad; b.querySelector('small').textContent = [k.yol, k.not].filter(Boolean).join(' · '); return b; }))
      : el('p', { className: 's', textContent: 'Bulunamadı. Daha kısa yaz ya da başka bir söz dene: grafik, ses, yem, çupra, harita.' });
  }
  function satirlar() {
    const kol = g.kol(), tel = g.dokunda(), iz = el('nav', { className: 'mn' }), rozet = g.rozet();
    for (const [ic, ad, alt, yap, tus, e = {}] of g.ana().find(([a]) => a === sek)?.[1] ?? []) {
      const b = el('button', { innerHTML: simge(ic) + `<span><b>${ad}</b><small></small></span>` + (tus && !kol && !tel ? `<kbd>${tus}</kbd>` : ''), onclick: () => { if (e.kal) { yap(); return ciz(); } kapat(); yap(); if (e.don) g.don(); } }), yeni = ad === 'Ayarlar' && rozet;
      b.querySelector('small').textContent = yeni ? 'Yenilik var' : alt; if (yeni) b.classList.add('yeni'); iz.append(b);
    }
    return iz;
  }
  function ciz() {
    ara.hidden = !araAcik; const kol = g.kol(), rozet = g.rozet();
    const od = [...pen.querySelectorAll('button')].indexOf(pen.querySelector('.kolodak') ?? document.activeElement), kaySol = ana.querySelector('.mn')?.scrollTop ?? 0, kay = ana.querySelector('.bilgi')?.scrollTop ?? 0, kayAna = ana.scrollTop;
    const tus = (t) => (kol ? [el('span', { className: 't', innerHTML: tusCiz(t) })] : []), buy = el('button', { className: 'buy', innerHTML: cizim('buyutec') + (g.dokunda() ? '' : 'Ara'), onclick: araAc }); buy.setAttribute('aria-label', 'Menüde ara');
    bas.replaceChildren(...tus('L1'), ...SEK.map(([s, ic]) => el('button', { innerHTML: cizim(ic) + s, className: (s === sek && !araAcik ? 'on' : '') + (s === 'Oyun' && rozet ? ' noktali' : ''), onclick: () => ac(s) })), ...tus('R1'), el('span', { className: 'bos' }), ...tus('▢'), buy);
    const bul = araAcik && kutu.value.trim(); ana.className = bul || sek === 'Deniz' ? 'tek' : '';
    if (bul) ana.replaceChildren(sonuclar());
    else if (sek === 'Deniz') { ana.replaceChildren(...G.Deniz()); ana.scrollTop = kayAna; }
    else {
      const sol = satirlar(), sag = el('div', { className: 'bilgi' }, ...G[sek]());
      ana.replaceChildren(...(sek === 'Av' ? g.uyarilar(git) : []), el('div', { className: 'govde' }, sol, sag)); sol.scrollTop = kaySol; sag.scrollTop = kay;
    }
    if (od >= 0) { const b = pen.querySelectorAll('button')[od]; if (b) pen.odak = b; }
  }
  function araAc() { if (araAcik) return void pen.geri(); araAcik = true; ciz(); if (g.kol()) klavyeAc(kutu); else kutu.focus(); }
  // s boşsa deniz ve hava, 'Son' ise en son bakılan sekme
  function ac(s) { s = !s ? 'Deniz' : s === 'Son' ? sek : ESKI[s] ?? s; const yeni = pen.hidden || s !== sek || araAcik; if (yeni) { kutu.value = ''; dizin = null; araAcik = false; } sek = s; if (pen.hidden) { document.exitPointerLock?.(); pen.hidden = false; } ciz(); if (yeni) { ana.scrollTop = 0; pen.odak = ana.querySelector('.mn button') || bas.querySelector('.on'); } zam = performance.now(); }
  function kapat() { kutu.blur(); araAcik = false; pen.hidden = true; }
  pen.sekme = (y) => ac(ADLAR[(ADLAR.indexOf(sek) + y + ADLAR.length) % ADLAR.length]); pen.goster = araAc;
  return { ac, kapat, get acik() { return !pen.hidden; }, guncelle() { if (pen.hidden || sek !== 'Deniz' || araAcik || performance.now() - zam < 2000) return; zam = performance.now(); ciz(); } };
}
