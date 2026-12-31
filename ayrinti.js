// Ayrıntılar penceresi: ana ekrana sığmayan her şey burada. L1 ve R1 bölüm değiştirir, ▢ o bölümü ana ekranda gösterir ya da gizler, ○ kapatır.
import { ayar, sakla } from './ayar.js';
import { para, tamAd, deger, alisKilo, kucuk, tl, saglikDuzey, SAGLIK_RENK } from './para.js';
import { kayit } from './kayit.js';
import { TURLER } from './turler.js';
import { simge, cizim } from './simge.js';
import { tusCiz } from './tus.js';
import { kesir, yonKisa } from './denizhava.js';
import { kadranKur } from './kadran.js';
import { saatYaz, DOGUS, BATIS } from './saat.js';
import { goreli, kovaOzet } from './ekran.js';
import { araBul } from './ara.js';
import { klavyeAc } from './kolarayuz.js';

const el = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
const pen = el('div', { id: 'ayrinti', hidden: true }); document.body.append(pen);
const stil = document.createElement('style');
stil.textContent = `#ayrinti{position:fixed;inset:0;margin:auto;z-index:30;box-sizing:border-box;width:min(968px,95vw);height:min(500px,92vh);height:min(500px,92dvh);display:flex;flex-direction:column;border-radius:14px;overflow:hidden;background:#0a151df5;box-shadow:0 20px 60px #000a;color:#e6f0f4;font:500 14px/1.4 system-ui;text-shadow:none} #ayrinti[hidden]{display:none} #ayrinti *{text-shadow:none}
#ayrinti header{display:flex;align-items:center;gap:4px;padding:9px 60px 9px 12px;background:#0f1f29;flex:none} #ayrinti header .t{opacity:.8;margin:0 4px;display:flex}
#ayrinti button{all:unset;box-sizing:border-box;cursor:pointer;border-radius:8px} #ayrinti :is(button:focus-visible,.kolodak){outline:2px solid #ffd166;outline-offset:-2px}
#ayrinti header button{padding:7px 14px;font-weight:600;color:#a9c0cc} #ayrinti header button.on{background:#e9f1f4;color:#0b1a22}
#ayrinti main{flex:1;min-height:0;overflow:auto;padding:16px 18px} #ayrinti footer{display:flex;align-items:center;gap:8px;padding:9px 14px;background:#0f1f29;flex:none} #ayrinti footer button{padding:8px 14px;background:#ffffff14;font-weight:600;display:flex;align-items:center;gap:8px} #ayrinti footer .cizim{width:18px;height:18px} #ayrinti footer .bos{flex:1} #ayrinti footer .an.on{background:#1f5b3b}
#ayrinti h4{margin:0 0 8px;font:600 14px system-ui;color:#fff} #ayrinti small,#ayrinti .s{color:#93aab6;font-size:12.5px}
#ayrinti .uc{display:grid;grid-template-columns:210px 1fr 1.15fr;gap:22px} #ayrinti .iki{display:grid;grid-template-columns:1fr 1fr;gap:22px} #ayrinti .st{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid #ffffff12} #ayrinti .st b{font-weight:600;color:#fff;text-align:right} #ayrinti .st b small{font-weight:400}
#ayrinti .ek{display:grid;grid-template-columns:10px 1fr;gap:2px 9px;margin-bottom:11px} #ayrinti .ek i{width:9px;height:9px;margin-top:5px;border-radius:50%} #ayrinti .ek small{grid-column:2} #ayrinti .kagit{width:100%;display:block;border-radius:5px;margin:6px 0 8px}
#ayrinti .oz{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;margin-bottom:14px} #ayrinti .oz>div{padding:9px 12px;border-radius:9px;background:#ffffff0d} #ayrinti .oz b{display:block;font:600 19px system-ui;color:#fff} 
#ayrinti table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums} #ayrinti th{font:500 12.5px system-ui;color:#93aab6;text-align:right;padding:4px 8px 6px} #ayrinti td{padding:6px 8px;text-align:right;border-top:1px solid #ffffff12} #ayrinti :is(th,td):first-child{text-align:left;padding-left:0} #ayrinti td i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px} #ayrinti tr.top td{font-weight:700;color:#fff}
#ayrinti .ln{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px} #ayrinti .ln button{display:flex;align-items:center;gap:10px;padding:11px 13px;background:#ffffff0f;font-weight:600} #ayrinti .ln .sim{font-size:20px} #ayrinti .ln .cizim{width:20px;height:20px} #ayrinti .ln button span{margin-left:auto;color:#93aab6;font-weight:500} #ayrinti .ln button.on span{color:#7be08a} #ayrinti:has(.ara:not([hidden])){height:min(660px,92vh);height:min(660px,92dvh)} #ayrinti .mn{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:16px} #ayrinti .mn button{display:flex;align-items:center;gap:11px;min-height:58px;padding:8px 12px;background:#ffffff0f} #ayrinti .mn button:hover{background:#ffffff1f} #ayrinti .mn .sim{font-size:24px;flex:none} #ayrinti .mn .cizim{width:24px;height:24px;flex:none;color:#ffd166} #ayrinti .mn span{flex:1;min-width:0;display:grid} #ayrinti .mn b{font-weight:600;color:#fff;line-height:1.2} #ayrinti .mn small{overflow:hidden;white-space:nowrap;text-overflow:ellipsis} #ayrinti .mn .yeni small{color:#ffb35c} #ayrinti kbd{font:600 11.5px system-ui;color:#93aab6;padding:2px 6px;border-radius:5px;background:#ffffff12}
#ayrinti .uyr{display:flex;align-items:center;gap:10px;margin-bottom:8px;padding:8px 12px;border-radius:9px;background:#ffb84a1f} #ayrinti .uyr b{color:#ffd38a;white-space:nowrap} #ayrinti .uyr span{flex:1;min-width:0;color:#cfdde4;font-size:13px} #ayrinti .uyr button{padding:7px 12px;background:#ffd166;color:#1b1503;font-weight:600;white-space:nowrap}
#ayrinti .ara{flex:none;display:flex;align-items:center;gap:10px;margin:12px 18px 0;padding:0 14px;border-radius:10px;background:#ffffff14;box-shadow:inset 0 0 0 1px #ffffff1f} #ayrinti .ara[hidden]{display:none} #ayrinti .ara:focus-within{box-shadow:inset 0 0 0 2px #ffd166} #ayrinti .ara .cizim{width:20px;height:20px;color:#ffd166;flex:none} #ayrinti .ara input{all:unset;flex:1;min-width:0;height:42px;font:500 16px system-ui;color:#fff} #ayrinti .ara input::placeholder{color:#93aab6} #ayrinti .ara input.kolodak{outline:none!important;box-shadow:none} #ayrinti .ara:has(.kolodak){box-shadow:inset 0 0 0 2px #ffd166} #ayrinti .ara button{padding:6px 10px;color:#a9c0cc;font-weight:600}
#ayrinti .bl{display:grid;grid-template-columns:1fr 1fr;gap:8px} #ayrinti .bl button{display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 13px;background:#ffffff0f} #ayrinti .bl button:hover{background:#ffffff1f} #ayrinti .bl .sim{font-size:24px;flex:none} #ayrinti .bl .cizim{width:24px;height:24px;flex:none;color:#ffd166} #ayrinti .bl span{flex:1;min-width:0;display:grid} #ayrinti .bl b{color:#fff;font-weight:600} #ayrinti .bl :is(b,small){overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
body.dokun #ayrinti .ara{margin:8px 58px 0 12px} body.dokun #ayrinti.yazar header{display:none} #ayrinti .mn{margin-bottom:12px} #ayrinti .mn button{min-height:50px;padding:6px 12px}
@media (max-height:480px){body.dokun #ayrinti .kume{display:grid;grid-template-columns:78px 1fr;align-items:center;gap:6px;margin-bottom:4px} body.dokun #ayrinti .kume h4{margin:0;font-size:12.5px;color:#ffd166} body.dokun #ayrinti .kume .mn{margin:0;grid-template-columns:repeat(9,minmax(0,1fr));gap:4px} body.dokun #ayrinti .kume .mn button{min-height:51px;padding:3px 2px;gap:2px} body.dokun #ayrinti .kume .mn :is(.sim,.cizim){font-size:20px;width:20px;height:20px} body.dokun #ayrinti .ara{margin-top:4px} body.dokun #ayrinti .ara input{height:36px} body.dokun #ayrinti .kume .mn b{font-size:11px;line-height:1.1}} body.dokun #ayrinti .bl button{min-height:50px} @media (orientation:portrait){#ayrinti .bl{grid-template-columns:1fr}}
body.dokun #ayrinti{width:auto;height:auto;inset:max(6px,env(safe-area-inset-top)) max(6px,env(safe-area-inset-right)) max(6px,env(safe-area-inset-bottom)) max(6px,env(safe-area-inset-left));margin:0;font-size:13px} body.dokun #ayrinti header{overflow-x:auto;padding:6px 56px 6px 8px} body.dokun #ayrinti header .t{display:none} body.dokun #ayrinti header button{padding:8px 11px;white-space:nowrap} @media (max-width:480px){body.dokun #ayrinti header{gap:0} body.dokun #ayrinti header button{padding:8px 7px}} body.dokun #ayrinti main{padding:10px 12px} body.dokun #ayrinti footer{padding:6px 10px} body.dokun #ayrinti .uc{grid-template-columns:150px 1fr 1.2fr;gap:14px} body.dokun #ayrinti .kd{width:140px;height:140px}
body.dokun #ayrinti .mn{grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:6px;margin-bottom:10px} body.dokun #ayrinti .mn button{flex-direction:column;justify-content:center;gap:5px;min-height:68px;padding:7px 5px;text-align:center} body.dokun #ayrinti .mn span{flex:none;width:100%} body.dokun #ayrinti .mn small{display:none} body.dokun #ayrinti .mn b{font-size:12px} body.dokun #ayrinti .mn .yeni small{display:block;font-size:11px}
@media (orientation:portrait){body.dokun #ayrinti td{white-space:nowrap;padding:6px 5px;font-size:12.5px} body.dokun #ayrinti td small{display:none} body.dokun #ayrinti :is(.uc,.iki){grid-template-columns:1fr} body.dokun #ayrinti .kd{margin:auto}}`;
document.head.append(stil);

const kg = (k) => kesir(k, k < 10 ? 2 : 1) + ' kg', st = (a, b, c = '') => `<div class="st"><span>${a}</span><b>${b}${c ? ` <small>${c}</small>` : ''}</b></div>`;
const KESTANE = { K: 'kuzey', KD: 'kuzeydoğu', D: 'doğu', GD: 'güneydoğu', G: 'güney', GB: 'güneybatı', B: 'batı', KB: 'kuzeybatı' };
const RENK = { iyi: '#7be08a', orta: '#ffd166', kotu: '#ff8a80', yok: '#5e7682' }, etki = (r, a, b) => `<div class="ek"><i style="background:${RENK[r]}"></i><b>${a}</b><small>${b}</small></div>`;
function kagit(v) { // barograf kâğıdı: son 12 saat
  const W = 300, H = 92, en = Math.floor(Math.min(...v) - 2), cok = Math.ceil(Math.max(...v) + 2), y = (h) => 8 + (cok - h) / (cok - en) * (H - 26), a = Math.max(2, Math.ceil((cok - en) / 4));
  let s = `<svg class="kagit" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#f3efe2"/>`;
  for (let i = 0; i <= 12; i++) s += `<path d="M${i * W / 12} 0V${H - 14}" stroke="#c9a98f" stroke-width=".6"/>`;
  for (let h = Math.ceil(en / a) * a; h <= cok; h += a) s += `<path d="M0 ${y(h)}H${W}" stroke="#c9a98f" stroke-width=".6"/><text x="4" y="${y(h) - 2}" font-size="9" fill="#7a5c45">${h}</text>`;
  return s + `<path d="M${v.map((h, i) => `${(i * W / (v.length - 1)).toFixed(1)} ${y(h).toFixed(1)}`).join('L')}" fill="none" stroke="#23408c" stroke-width="2"/><text x="4" y="${H - 3}" font-size="9" fill="#7a5c45">12 saat önce</text><text x="${W - 4}" y="${H - 3}" font-size="9" text-anchor="end" fill="#7a5c45">şimdi</text></svg>`;
}
const SEK = ['Menü', 'Deniz', 'Takım', 'Buzluk', 'Harita', 'Ekran'], GOS = { Deniz: 'gHava', Takım: 'gTakim', Buzluk: 'gKova', Harita: 'radar' }, SEC = new Set(['gKova', 'gSkor', 'gYaris']), gorunur = (k) => (SEC.has(k) ? ayar[k] === 1 : ayar[k] !== 0); // SEC: istenirse açılanlar
// g: { dh(), oyun() → anlık değerler, ac: { menu, harita, oda, ayarlar, envanter, balik, tuslar, saat, yayin }, rozet, kol(), acildi() }
export function ayrintiKur(g) {
  let sek = 'Deniz', imza = '', zam = 0; const dial = kadranKur('ruzgar', 200, 1);
  const bas = el('header'), ana = el('main'), alt = el('footer'); 
  // arama kutusu: her çizimde yenilenmez, yoksa yazarken imleç kaybolur
  const kutu = el('input', { type: 'text', maxLength: 24, autocomplete: 'off', spellcheck: false, enterKeyHint: 'search' }), silD = el('button', { textContent: 'Temizle', hidden: true, onclick: () => { pen.geri(); if (!g.dokunda()) kutu.focus(); } });
  const ara = el('div', { className: 'ara', hidden: true, innerHTML: cizim('buyutec') }, kutu, silD); let dizin = null;
  kutu.setAttribute('aria-label', 'Menüde ara');
  kutu.oninput = () => { ana.scrollTop = 0; ciz(); };
  kutu.onchange = () => { if (g.kol()) pen.odak = ana.querySelector('.bl button'); };
  kutu.onfocus = () => pen.classList.add('yazar'); kutu.onblur = () => pen.classList.remove('yazar');
  kutu.onkeydown = (e) => { e.stopPropagation(); const l = ana.querySelector('.bl button'); if (e.key === 'Enter') { if (g.dokunda()) kutu.blur(); else l?.click(); } else if (e.key === 'ArrowDown' && l) { e.preventDefault(); l.focus(); } };
  ana.onkeydown = (e) => { // sonuçlar arasında oklarla gezilir
    const l = [...ana.querySelectorAll('.bl button')], i = l.indexOf(document.activeElement), y = { ArrowDown: 2, ArrowUp: -2, ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (i < 0 || !y) return;
    e.preventDefault(); e.stopPropagation(); if (i + y < 0) kutu.focus(); else l[Math.min(l.length - 1, i + y)].focus();
  };
  pen.geri = () => { if (sek !== 'Menü' || !kutu.value) return false; kutu.value = ''; ciz(); pen.odak = kutu; return true; };
  pen.append(bas, ara, ana, alt);
  const git = (f) => () => { kapat(); f(); };
  const dug = (ic, ad, f, c = '') => el('button', { innerHTML: ic + ad, onclick: f, className: c });
  const goster = () => { const k = GOS[sek]; if (!k) return; ayar[k] = gorunur(k) ? 0 : 1; sakla(); ciz(); };
  const G = {
    Deniz() {
      const d = g.dh(), o = g.oyun(), v = d.gecmis(), fark = d.basinc - Math.round(v[0]);
      dial.cevir({ ruzgar: goreli(d.ruzgarYon, o.h), akinti: goreli(d.akintiYon, o.h) });
      const sol = el('div', {}, dial.kok, el('div', { className: 's', style: 'text-align:center;margin-top:6px', innerHTML: 'Yukarısı teknenin başı<br><b style="color:#fff">beyaz</b> rüzgâr · <b style="color:#4cc3ff">mavi</b> akıntı' }));
      const orta = el('div', { innerHTML: st('Rüzgâr', `${d.ruzgarAd} · ${Math.round(d.ruzgar)} kn`, KESTANE[yonKisa(d.ruzgarYon + 180)] + 'dan') + st('Akıntı', kesir(d.akinti) + ' kn', KESTANE[yonKisa(d.akintiYon)] + 'ya') + st('Dalga', kesir(d.dalga) + ' m') + st('Hava', kesir(d.hava, 0) + '°') + st('Su', kesir(d.su) + '°') + (sek && `<div class="st" style="border:0"><span>Basınç</span><b>${d.basinc} hPa <small>12 saatte ${fark > 0 ? '+' : ''}${fark}</small></b></div>`) + kagit(v) + st('Teknenin durumu', '%' + Math.round(g.hasar().d), g.hasar().iz ? g.hasar().iz + ' iz' : 'sağlam') + st('Gün', `${saatYaz(DOGUS)} – ${saatYaz(BATIS)}`) + st('Ay', d.ay, '%' + d.ayOran) });
      const ist = d.istah, sag = el('div', { innerHTML: '<h4>Ava etkisi</h4>'
        + (o.kursun ? etki(o.uygun ? 'iyi' : 'orta', o.uygun ? `Akıntı: ${o.kursun} g dibi tutar` : o.kursun < o.ideal ? `Akıntı: ${o.kursun} g hafif kalır` : `Akıntı: ${o.kursun} g fazla ağır`, o.uygun ? 'Akıntı artarsa ağır kurşun tak, yoksa yem sürüklenir.' : `Bu derinlikte ${o.ideal} g civarı en iyisi.`) : etki('yok', 'Akıntı: bu takımda kurşun yok', 'Yem akıntıyla gezer.'))
        + etki(o.demir || d.ruzgar < 6 ? 'iyi' : d.ruzgar < 14 ? 'orta' : 'kotu', o.demir ? 'Rüzgâr: demir tutuyor' : d.ruzgar < 6 ? 'Rüzgâr: tekne yerinde duruyor' : 'Rüzgâr: tekne kayıyor', o.demir ? 'Demirdeyken merada kalırsın.' : 'Merada kalmak için demir at.')
        + etki(ist > 1.1 ? 'iyi' : ist < 0.85 ? 'kotu' : 'orta', ist > 1.1 ? 'Saat: balık iştahlı' : ist < 0.85 ? 'Saat: iştah düşük' : 'Saat: iştah normal', 'Balık en çok gün doğumu ve gün batımında yer.')
        + g.mevsim().map((m) => etki(...m)).join('')
        + etki('yok', { bozuyor: 'Basınç düşüyor: hava bozuyor', açıyor: 'Basınç yükseliyor: hava açıyor', sakin: 'Basınç sakin' }[d.donuyor], 'Havanın nereye gittiğini gösterir; iştahı değiştirmez.')
        + etki(d.yagmur > 0.05 ? 'iyi' : 'yok', d.yagmur > 0.05 ? 'Yağmur: vuruş biraz artar' : 'Yağmur yok', d.yagmur > 0.05 ? 'Balık yüzeye yakın gezer.' : 'Yağsaydı vuruş biraz artardı.') });
      return [el('div', { className: 'uc' }, sol, orta, sag)];
    },
    Takım() { const o = g.oyun(), l = o.takim; return [el('div', { className: 'iki' }, el('div', { innerHTML: '<h4>Elindeki takım</h4>' + l.slice(0, 5).map((x) => st(...x)).join('') }), el('div', { innerHTML: '<h4>İğnenin ucu</h4>' + l.slice(5).map((x) => st(...x)).join('') + `<p class="s">Bu merada yemini sevenler: ${o.seven || 'az'}</p>` }))]; },
    Buzluk() {
      const k = kovaOzet(), o = kayit.ozet(), kutu = (a, b, c = '') => `<div><small>${a}</small><b>${b}</b>${c ? `<small>${c}</small>` : ''}</div>`, l = [...k.l].sort((a, b) => deger(b) - deger(a));
      return [el('div', { className: 'oz', innerHTML: kutu('Elinde', k.l.length + ' balık', `${kg(k.kg)}, ${para.sigar()} kg sığar`) + kutu('Tazelik', k.l.length ? '%' + Math.round(k.taze) : '–', k.l.length ? 'ağırlıkla ortalama' : '') + kutu('Hal değeri', tl(para.toplamTl()), 'bugünkü fiyatla') + kutu('Bugün tutulan', o.bugunAdet + ' balık', kg(o.bugunKg)) + kutu('En büyük balığın', kg(Math.max(o.buyuk || 0, ...k.l.map((f) => f.kg || 0)))) + kutu('Bugüne kadar', o.adet + ' balık', kg(o.kg)) }),
        k.l.length ? el('table', { innerHTML: '<tr><th>Buzluktaki balık</th><th>Kilo</th><th>Tazelik</th><th>Hal</th><th>Tutar</th></tr>' + l.map((f) => `<tr><td>${tamAd(f)}${f === k.son ? ' <small>son tutulan</small>' : ''}</td><td>${kg(f.kg)}</td><td><i style="background:${SAGLIK_RENK[saglikDuzey(f.s)]}"></i>%${Math.round(f.s)}</td><td>${kucuk(f) ? '<small>boyu küçük</small>' : tl(alisKilo(f)) + '/kg'}</td><td>${kucuk(f) ? '–' : tl(deger(f))}</td></tr>`).join('') + `<tr class="top"><td>Toplam</td><td>${kg(k.kg)}</td><td></td><td></td><td>${tl(para.toplamTl())}</td></tr>` }) : el('p', { className: 's', textContent: 'Buzluk boş. Tuttuğun balık burada kilosu, tazeliği ve hal değeriyle listelenir.' })];
    },
    Harita() { const o = g.oyun(); return [el('div', { className: 'iki' }, el('div', { innerHTML: '<h4>Bulunduğun yer</h4>' + o.yer.map((x) => st(...x)).join('') }), el('div', { innerHTML: '<h4>Merada ne var</h4>' + o.meraBalik.map((x) => st(...x)).join('') }))]; },
    'Menü'() {
      const kol = g.kol(), tel = g.dokunda(), c = [];
      if (kutu.value.trim()) {
        dizin ??= [...g.dizin(), ...[['Deniz', 'Deniz ve hava durumu', 'ruzgar akinti dalga basinc ay barometre'], ['Takım', 'Elindeki takım', 'olta kamis misina'], ['Buzluk', 'Buzluktaki balıklar', 'kova tazelik kilo deger'], ['Ekran', 'Ekranda ne görünsün', 'gizle goster sadelestir radar skor bulucu hud']].map(([s, ad, es]) => ({ ic: 'menu', ad, yol: 'Menü', es, kal: 1, yap: () => ac(s) }))];
        const l = araBul(dizin, kutu.value);
        return l.length ? [el('div', { className: 'bl' }, ...l.map((k) => { const b = el('button', { innerHTML: simge(k.ic) + '<span><b></b><small></small></span>', onclick: () => { if (k.kal) { kutu.value = ''; return k.yap(); } kapat(); k.yap(); if (k.don) g.don(); } }); b.querySelector('b').textContent = k.ad; b.querySelector('small').textContent = [k.yol, k.not].filter(Boolean).join(' · '); return b; }))]
          : [el('p', { className: 's', textContent: 'Bulunamadı. Daha kısa yaz ya da başka bir söz dene: grafik, ses, yem, çupra, harita.' })];
      }
      for (const [baslik, l] of g.ana()) {
        const iz = el('div', { className: 'mn' });
        for (const [ic, ad, alt, yap, tus, e = {}] of l) {
          const b = el('button', { innerHTML: simge(ic) + `<span><b>${ad}</b><small></small></span>` + (tus && !kol && !tel ? `<kbd>${tus}</kbd>` : ''), onclick: () => { if (e.kal) { yap(); return ciz(); } kapat(); yap(); if (e.don) g.don(); } });
          b.querySelector('small').textContent = ad === 'Ayarlar' && g.rozet() ? 'Yenilik var' : alt; if (ad === 'Ayarlar' && g.rozet()) b.classList.add('yeni'); iz.append(b);
        }
        c.push(el('div', { className: 'kume' }, el('h4', { textContent: baslik }), iz));
      }
      return c;
    },
    Ekran() {
      const T = [['gHava', 'Hava şeridi'], ['gCihaz', 'Balık bulucu'], ['radar', 'Çevre sonarı'], ['gTakim', 'Yem ve kurşun'], ['gKova', 'Buzluk ayrıntısı', 1], ['gHal', 'Açlık ve takım uyarısı'], ['gSkor', 'Skor kutusu', 1], ['gYaris', 'Av yarışması', 1]], s2 = el('div', { className: 'ln' });
      for (const [i, a, gizli] of T) { const v = gizli ? ayar[i] === 1 : ayar[i] !== 0; s2.append(el('button', { className: v ? 'on' : '', innerHTML: `${a}<span>${v ? 'Görünür' : 'Gizli'}</span>`, onclick: () => { ayar[i] = v ? 0 : 1; sakla(); ciz(); } })); }
      return [el('h4', { textContent: 'Ana ekranda görünsün' }), s2];
    },
  };
  const ALT = { Takım: ['Takımı değiştir', 'menu', simge('canta')], Buzluk: ['Envanteri aç', 'envanter', cizim('kasa')], Harita: ['Haritayı aç', 'harita', cizim('capa')], Deniz: ['Saati değiştir', 'saat', cizim('gunes')] };
  function ciz() {
    ara.hidden = sek !== 'Menü'; silD.hidden = !kutu.value; kutu.placeholder = g.kol() ? 'Ara (▢): ayar, balık, yem, mera' : 'Ne arıyorsun? Ayar, balık, yem, mera';
    const od = [...pen.querySelectorAll('button')].indexOf(pen.querySelector('.kolodak') ?? document.activeElement), kol = g.kol();
    bas.replaceChildren(...(kol ? [el('span', { className: 't', innerHTML: tusCiz('L1') })] : []), ...SEK.map((s) => el('button', { textContent: s, className: s === sek ? 'on' : '', onclick: () => ac(s) })), ...(kol ? [el('span', { className: 't', innerHTML: tusCiz('R1') })] : []));
    const kay = ana.scrollTop; ana.replaceChildren(...(sek === 'Menü' || sek === 'Ekran' ? [] : g.uyarilar(git)), ...G[sek]()); ana.scrollTop = kay;
    const a = ALT[sek], k = GOS[sek], v = gorunur(k);
    alt.hidden = !a; alt.style.display = a ? '' : 'none';
    if (a) alt.replaceChildren(dug(a[2], a[0], git(g.ac[a[1]])), el('span', { className: 'bos' }), dug(kol ? tusCiz('▢') : cizim(v ? 'evet' : 'hayir'), v ? 'Ana ekranda görünüyor' : 'Ana ekranda gizli', goster, 'an' + (v ? ' on' : '')));
    if (od >= 0) { const b = pen.querySelectorAll('button')[od]; if (b) pen.odak = b; }
  }
  function ac(s) { const yeni = pen.hidden || s !== sek; if (yeni) { kutu.value = ''; dizin = null; } if (s) sek = s; else if (sek === 'Menü') sek = 'Deniz'; if (yeni) ana.scrollTop = 0; if (pen.hidden) { document.exitPointerLock?.(); pen.hidden = false; } ciz(); if (yeni) pen.odak = (sek === 'Menü' && ana.querySelector('.mn button')) || bas.querySelector('.on'); zam = performance.now(); }
  function kapat() { kutu.blur(); pen.hidden = true; }
  pen.sekme = (y) => ac(SEK[(SEK.indexOf(sek) + y + SEK.length) % SEK.length]); pen.goster = () => (sek === 'Menü' ? klavyeAc(kutu) : goster());
  return { ac, kapat, get acik() { return !pen.hidden; }, guncelle() { if (pen.hidden || sek === 'Ekran' || sek === 'Menü' || performance.now() - zam < 2000) return; zam = performance.now(); ciz(); } };
}
