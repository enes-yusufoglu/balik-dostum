// Oyun ekranının sade düzeni: üstte hava şeridi, solda tek cihaz, sağda takım ve kova. Ayrıntısı Ayrıntılar penceresinde (ayrinti.js).
import { ayar } from './ayar.js';
import { para, tl, tamAd, saglikDuzey, SAGLIK_RENK } from './para.js';
import { kayit } from './kayit.js';
import { simge, cizim } from './simge.js';
import { tusCiz, tusMarka } from './tus.js';
import { kesir, havaSimge, havaResim, okResim } from './denizhava.js';
import { saatYaz } from './saat.js';
import { kadranKur, baroAci } from './kadran.js';
import { gostergeKur } from './gosterge.js';

const $ = (id) => document.getElementById(id), yap = (id, tag = 'div') => Object.assign(document.createElement(tag), { id });
const stil = document.createElement('style');
stil.textContent = `:root{--c:clamp(112px,23vh,250px);--hap:#0b1530c4}
#havaSerit,#kovaHap{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;height:36px;padding:0 12px;border-radius:9px;background:var(--hap);color:#fff;font:600 15px system-ui;white-space:nowrap;pointer-events:auto;cursor:pointer;font-variant-numeric:tabular-nums;text-shadow:none}
#havaSerit{order:-2} #havaSerit[hidden],#kovaHap[hidden]{display:none} #havaSerit>span,#kovaHap .s1>span{display:flex;align-items:center;gap:6px} #havaSerit em,#kovaHap em{font-style:normal;font-weight:500;color:#b9cbd4}
#havaSerit hr,#kovaHap hr{all:unset;width:1px;height:16px;background:#ffffff3d} :is(#havaSerit,#kovaHap):focus-visible{outline:2px solid #f0874f}
#kovaHap{position:fixed;right:12px;bottom:40px;display:grid;height:auto;gap:5px;padding:8px 13px 8px 11px} #kovaHap .s1{display:flex;align-items:center;gap:11px} #kovaHap .sim{font-size:19px;margin:-3px -1px} #kovaHap .cizim{width:19px;height:19px}
#kovaHap .s2{display:flex;gap:6px 14px;font:500 12.5px system-ui;color:#b9cbd4} #kovaHap .s2[hidden]{display:none} #kovaHap .s3{display:flex;gap:12px;justify-content:flex-end;font:600 12.5px system-ui} #kovaHap .s3 span{display:flex;align-items:center;gap:5px;white-space:nowrap} #kovaHap .s3 i{width:7px;height:7px;border-radius:50%;background:currentColor} body.dokun #kovaHap .s3{gap:9px;font-size:11px} #kovaHap .s2 b{font-weight:600;color:#fff} #kovaHap .s2 i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;vertical-align:1px}
#kovaHap .s4{display:grid;gap:3px;font:500 12.5px system-ui} #kovaHap .s4 .sim{font-size:15px;margin:0 6px 0 0;vertical-align:-3px} body.dokun #kovaHap .s4{font-size:11px;justify-items:end} body.dokun #kovaHap .s4 em{display:none}
:is(#havaSerit,#kovaHap) [data-git]{cursor:pointer;border-radius:5px} body:not(.dokun) :is(#havaSerit,#kovaHap) [data-git]:hover{outline:1px solid #ffffff55;outline-offset:4px} body.dokun #havaSerit [data-git]{position:relative} body.dokun #havaSerit [data-git]::after{content:'';position:absolute;inset:-9px -5px} body.dokun #kovaHap .s1 em{display:none} .gosIk{width:14px;height:14px;flex:none;margin-right:-2px}
#kovaHap .iyi{color:#8df0ab} #kovaHap .az{color:#ffc46b}
#ayrintiIp{all:unset;position:fixed;right:14px;bottom:12px;display:flex;align-items:center;gap:7px;font:600 12.5px system-ui;color:#dbe7ec;text-shadow:0 1px 3px #000;cursor:pointer} #tusDugme{display:none!important}
#cihaz{position:fixed;left:12px;bottom:12px;display:flex;flex-direction:column;gap:7px;pointer-events:none;z-index:1} #cihaz[hidden]{display:none}
#cihazIc{position:relative;display:flex;flex-direction:column;gap:6px;width:max-content;padding:6px;border:1px solid var(--cizgi);border-radius:14px;background:var(--panel);box-shadow:0 6px 18px #0007}
#bulucu{display:block;width:calc(var(--c)*4/3);height:var(--c);background:#030e20;border-radius:9px} #radar{border-radius:9px;overflow:hidden;display:grid;justify-content:center} #radar[hidden]{display:none} body:not(.dokun) #odaListe{max-height:max(110px,calc(100vh - var(--c)*2 - 118px));overflow:hidden;box-sizing:border-box}
body.bulucusuz #bulucu{display:none} body.bulucusuz:not([data-hal=cekim]):not([data-hal=kaldir]) #cihaz:has(#radar[hidden]),body.bulucusuz:is([data-hal=cekim],[data-hal=kaldir]) #cihaz{display:none}
#dVeri{display:none;gap:1px;border-radius:8px;overflow:hidden;background:#ffffff14;width:max-content} body[data-hal=dumen]:not(.kiyi) #dVeri{display:flex} #dVeri>span{display:grid;gap:1px;min-width:66px;padding:5px 11px 6px;background:#0b1530e6} #dVeri small{font:600 10px system-ui;color:#8fb2c4} #dVeri b{font:600 19px Bahnschrift,"DIN Alternate","Roboto Condensed",system-ui;color:#fff;white-space:nowrap}
#kadranlar{position:fixed;right:12px;bottom:12px;display:none;gap:8px;pointer-events:none} #kadranlar svg{width:clamp(76px,15vh,132px);height:auto} body[data-hal=dumen]:not(.kiyi):not(.dokun) #kadranlar{display:flex}
body[data-hal=dumen]:not(.dokun){--c:clamp(120px,24vh,260px)}
body:is([data-hal=dumen],[data-hal=yem],[data-hal=nisan],[data-hal=vurdu],[data-hal=cekim],[data-hal=kaldir],[data-hal=guverte],[data-hal=tuttun]) :is(#kovaHap,#ayrintiIp){display:none}
body:is([data-hal=cekim],[data-hal=kaldir],[data-hal=guverte],[data-hal=tuttun]) #havaSerit{display:none}
body:not(.dokun)[data-hal=yem] #cihaz{display:none} body.kiyi :is(#cihaz,#kadranlar,#ayrintiIp){display:none!important} body.kiyi #kovaHap{bottom:12px} body:not(.kiyi) #kasa{display:none!important}
body.perde :is(#cihaz,#kovaHap,#ayrintiIp,#kadranlar){visibility:hidden} body:has(:is(#yayinPen,#mangalPen,#yemPen,#susPen,#dolapPen):not([hidden])) :is(#cihaz,#kovaHap,#ayrintiIp){visibility:hidden}
#takim,#durum{display:none!important} body.skorsuz #skor{display:none} body.yarissiz #yarisPul{display:none!important} #kasa>button:nth-child(3){display:none}
/* sağ üst: yalnız simge */
body:not(.dokun) #ust{gap:7px;font-size:0} body:not(.dokun) #ust>button{position:relative;width:38px;height:38px;min-height:0;padding:0;justify-content:center;font-size:0;gap:0;border-radius:9px;border-color:#ffffff24;background:var(--hap)} body:not(.dokun) #ust .cizim{width:20px;height:20px} body:not(.dokun) #ust .sim{font-size:19px;margin:0}
body:not(.dokun) #ust>button:is(#menuAc,#ayarlarAc,#saatAc,.odaDugme){display:none} #ust>#ayrintiAc .rozet{position:absolute;top:-6px;right:-6px;margin:0;font-size:11px} html body.dokun #ust #saatAc{display:none!important} body.dokun #ayrintiAc{display:none!important} #ust .mikYazi{display:none}
body:not(.dokun) #ust>#baglan:not([hidden]){width:auto;padding:0 12px;font-size:13px}
/* üst orta: kutusuz görev satırı */
#orta{top:16px} #durumKart{padding:0 10px;background:none} #baslik,#alt{text-shadow:0 2px 7px #000c,0 0 2px #000a} #baslik{display:flex;align-items:center;justify-content:center;gap:12px;font-size:29px} #baslik .yonOk{width:32px;height:38px;flex:none;filter:drop-shadow(0 2px 4px #000a)} #baslik .yonOk.asagi{transform:scaleY(-1)} #alt{font-size:15px;color:#fff}
/* balıkla mücadele: iki çubuk */
#mucadele{bottom:24px;padding:0;border:0;background:none;width:min(430px,40vw)} #mucadele .gBas{margin:0 0 7px;justify-content:center} #mucadele .gBas b{font:600 13px system-ui;text-shadow:0 1px 4px #000} #gerilimYazi,#mucadele .gSat .sim{display:none} .gSat[data-ad]::before{content:attr(data-ad);width:50px;font:600 13px system-ui;text-align:right;text-shadow:0 1px 4px #000}
#mucadele #gerilimCubuk{height:11px;border-radius:6px;background:linear-gradient(90deg,#3a64a8 0 19%,#3c9b52 19% 67%,#d99a2b 67% 86%,#c93a33 86%);box-shadow:0 0 0 1px #0009,0 2px 6px #0008} #gerilimCubuk::before{display:none} #ibre{top:-5px;width:4px;height:21px;margin-left:-2px;border-radius:2px;box-shadow:0 0 0 1.5px #000c}
#mucadele .cubuk{height:7px;background:#0009} #dinc{background:#e8eef0}
/* yakalanan balık */
#kart{width:min(350px,40vw);padding:16px;border-radius:14px;gap:12px 16px;grid-template:"ozet" auto "dugme" auto/minmax(0,1fr)!important} #kartResim,#kartBilgi{display:none} #kartAd{font-size:26px} #kartOlcu{display:grid;grid-auto-flow:column;justify-content:space-between;gap:10px;margin-top:10px;color:#fff;font-size:18px;white-space:nowrap;font-weight:700} #kartOlcu small{display:block;font:500 12px system-ui;color:#a7b6cf} #kart #kartDeger{display:block;margin-top:10px;font-size:13px;color:#c9dbe4} #kart #kartDeger:empty{display:none} #kart #kartDeger b{display:inline;margin:0;font-size:14px;color:#fff}
#kart .rz{display:block;margin:0 0 10px;padding:8px 10px;border-radius:9px;font-size:14px;font-weight:700} #kart .rz i{display:block;font:500 12px system-ui;opacity:.85} #kart .rz.kotu{background:#5a1f1d;color:#ffd9d2} #kart .rz.iyi{background:#123f35;color:#b9f2d2} #kart .kvd{display:block;height:5px;margin:0 0 6px;border-radius:3px;background:#ffffff1f;overflow:hidden} #kart .kvd i{display:block;height:100%;background:#7fd8a6} #kart .kvd.tas i{background:#ff7a5c}
#kart #kartFoto{flex:0 0 auto}
/* telefon */
body.dokun{--c:clamp(92px,29vmin,170px)} body.dokun #cihaz{position:static;order:-1} body.dokun #cihazIc{padding:4px;gap:4px;border-radius:12px} body.dokun #dVeri>span{min-width:0;padding:3px 8px 4px} body.dokun #dVeri b{font-size:15px} body.dokun #dVeri>.gen{display:none}
body.dokun #havaSerit{height:30px;padding:0 9px;gap:8px;font-size:12.5px} body.dokun #havaSerit em{display:none} body.dokun #havaSerit hr{height:13px}
body.dokun #kovaHap{top:calc(var(--ust) + 50px);right:var(--sag);bottom:auto;padding:5px 9px;font-size:12.5px;gap:2px;border-radius:9px} body.dokun #kovaHap{max-width:138px;justify-items:end} body.dokun #kovaHap .s1{flex-direction:column;align-items:flex-end;gap:3px} body.dokun #kovaHap .s1 hr{display:none} body.dokun #kovaHap .s1>span{flex-wrap:wrap;justify-content:flex-end;gap:2px 6px} body.dokun #kovaHap .s3{flex-direction:column;align-items:flex-end;gap:2px!important} body.dokun #kovaHap .s4{white-space:normal;text-align:right} body.dokun #kovaHap .s2{font-size:11px;justify-content:flex-end} body.dokun #kovaHap :is(.ad,.gen){display:none!important} body.dokun #kovaHap .sim{font-size:16px} body.dokun #kovaHap .cizim{width:16px;height:16px} body.dokun #ayrintiIp{display:none}
body.dokun #baslik{font-size:21px;gap:8px} body.dokun #baslik .yonOk{width:24px;height:28px} body.dokun #alt{font-size:13px} body.dokun #durumKart:not(.dokunur){padding:4px 16px 6px} body.dokun #kart{padding:12px 14px}
@media (orientation:landscape){body.dokun{--c:clamp(80px,23vmin,170px)} body.dokun:not(.kolda) #cihazIc{flex-direction:row} body.dokun.kolda{--c:clamp(110px,35vmin,230px)} body.dokun:not(.kiyi) #kovaHap .s2{display:none} body.dokun[data-hal=bekle] #kovaHap .s1>:last-child{display:none} body.dokun #baslik{font-size:18px} html body.dokun #orta{left:calc(var(--solEn,190px) + 10px);right:calc(var(--sag) + 190px)}}
@media (orientation:portrait){body.dokun #kovaHap .s1>:not(:last-child){display:none} html body.dokun[data-hal=hazir] #kovaHap .s1>[data-git=kursun]{display:flex} html body.dokun #sol{padding-top:42px} body.dokun #sol>#havaSerit{position:absolute;top:0;left:0;gap:6px;padding:0 8px;height:34px} html body.dokun #ust #sesAcKapa.kapali{display:none} body.dokun #kovaHap{top:calc(var(--ust) + 50px);max-width:calc(98vw - 256px)} body.dokun #kovaHap .s1>:last-child{display:block;text-align:right} body.dokun #kovaHap .s1>:last-child .sim{display:none} body.dokun #kovaHap .s1>:last-child b{display:block;width:max-content;margin-left:auto} body.dokun #orta #baslik{font-size:18px} body.dokun #havaSerit .akn,body.dokun #havaSerit .akn+hr{display:none} body.dokun #orta{top:max(var(--ortaUst,0px),calc(var(--ust) + 120px))}}
@media (max-width:1100px){body:not(.dokun) #orta{top:58px;width:44vw}}`;
document.head.append(stil);

const yonOk = (yukari) => `<svg class="yonOk dik${yukari ? '' : ' asagi'}" viewBox="0 0 44 52"><path d="M3 24L22 4l19 20H29v24H15V24z" fill="#f0874f" stroke="#2a1206" stroke-width="2.500" stroke-linejoin="round"/></svg>`;
export const kamisOk = (yukari) => `${yonOk(yukari)}Kamışı ${yukari ? 'kaldır' : 'indir'}`;
export const DERECE = (r) => r * 180 / Math.PI;
// sayfadaki yön: dünyadaki yönü teknenin (ya da bakışın) önüne göre çevirir
export const goreli = (dunya, h) => dunya + DERECE(h);
export const kovaOzet = () => { const l = para.liste, kg = para.toplamKg(), taze = l.length ? l.reduce((t, f) => t + f.s * f.kg, 0) / kg : 0; return { l, kg, taze, renk: SAGLIK_RENK[saglikDuzey(taze)] ?? '#8df0ab', buyuk: l.reduce((a, f) => (!a || f.kg > a.kg ? f : a), null), son: l.at(-1) }; };
const kgy = (k) => kesir(k, k < 10 ? 2 : 1) + ' kg';

const RUZ = '<svg class="gosIk" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"><path d="M2 7h10a2.500 2.500 0 1 0-2.500-2.500M2 11h13a2.500 2.500 0 1 1-2.500 2.500M2 15h6"/></svg>', SUY = '<svg class="gosIk" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="#4cc3ff" stroke-width="1.800" stroke-linecap="round"><path d="M1 7q3-3 6 0t6 0 6 0M1 13q3-3 6 0t6 0 6 0"/></svg>'; // telefonda yazının yerine
export function ekranKur({ ayrinti, gos }) {
  const G = gostergeKur(gos);
  const serit = yap('havaSerit', 'button'), hap = yap('kovaHap', 'button'), ip = yap('ayrintiIp', 'button'), ac = yap('ayrintiAc', 'button'), veri = yap('dVeri'), kad = yap('kadranlar'), cihaz = $('cihaz');
  $('sol').prepend(serit); document.body.append(hap, ip, kad); cihaz.prepend(veri);
  ac.title = 'Menü'; ac.setAttribute('aria-label', 'Menü'); ac.innerHTML = cizim('menu') + '<span class="rozet guncRozet" hidden></span>'; $('ust').append(ac);
  for (const [e, s] of [[serit, 'Deniz'], [hap, 'Buzluk'], [ip, ''], [ac, 'Menü']]) e.onclick = (o) => { e.blur(); const p = o.target.closest?.('[data-git]'); if (!p || !gos.hazir() || !G.anlat(p.dataset.git, p)) ayrinti(s); }; // parçaya basınca ne olduğu ve ne yapılacağı açılır
  serit.title = 'Deniz ve hava'; hap.title = 'Takım ve buzluk';
  $('gerilimCubuk').parentElement.dataset.ad = 'Misina'; $('dinc').parentElement.parentElement.dataset.ad = 'Balık';
  const K = { pusula: kadranKur('pusula', 100), ruzgar: kadranKur('ruzgar', 100), baro: kadranKur('baro', 100) }; kad.append(K.pusula.kok, K.ruzgar.kok, K.baro.kok);
  const son = {}; const koy = (e, h) => { if (son[e.id] !== h) e.innerHTML = son[e.id] = h; };
  let an = 0, tel = null, kolSon;
  function yerlestir() { // telefonda cihaz sol sütuna girer, orta yazı onun yanına ya da altına düşer
    const t = document.body.classList.contains('dokun');
    if (t !== tel) { tel = t; if (t) $('sol').append(cihaz); else document.body.append(cihaz); }
    if (!t) return;
    const r = $('sol').getBoundingClientRect(), l = $('odaListe')?.getBoundingClientRect(), s = document.documentElement.style, e = Math.round(Math.max(r.right, l?.width ? l.right : 0)) + 'px', u = Math.round(r.bottom + 6) + 'px';
    if (son.en !== e) s.setProperty('--solEn', son.en = e); if (son.ust !== u) s.setProperty('--ortaUst', son.ust = u);
  }
  // d: { dh, h: teknenin yönü, bak: bakış, dumen, kiyi, yem, yemAd, yemSay, bos, kursun, uygun, hiz, derin, hedef, kol }
  return { yol: G, guncelle(d) {
    G.guncelle();
    if (performance.now() - an < 250) return; an = performance.now();
    const { dh } = d; yerlestir(); G.veri(d);
    document.body.classList.toggle('bulucusuz', ayar.gCihaz === 0);  document.body.classList.toggle('skorsuz', ayar.gSkor !== 1); document.body.classList.toggle('yarissiz', ayar.gYaris !== 1);
    serit.hidden = ayar.gHava === 0;
    if (!serit.hidden) koy(serit, `<span data-git="saat">${saatYaz(dh.saat)}</span><span data-git="hava">${havaResim(havaSimge(dh), 18)}${Math.round(dh.hava)}°</span><hr><span data-git="ruzgar">${tel ? RUZ : ''}${okResim(Math.round(goreli(dh.ruzgarYon, d.bak) / 5) * 5)}<em>rüzgâr</em>${Math.round(dh.ruzgar)} kn</span>` + (d.kiyi ? '' : `<hr><span class="akn" data-git="akinti">${tel ? SUY : ''}${okResim(Math.round(goreli(dh.akintiYon, d.bak) / 5) * 5, '#4cc3ff')}<em>akıntı</em>${kesir(dh.akinti)}${tel ? '' : ' kn'}</span>`));
    if (d.dumen) {
      const y = ((Math.round(-DERECE(d.h)) % 360) + 360) % 360, v = (a, b, c = '') => `<span class="${c}"><small>${a}</small><b>${b}</b></span>`;
      koy(veri, v('Hız', kesir(d.hiz) + ' kn') + v('Rota', String(y).padStart(3, '0') + '°') + v('Derinlik', Math.round(d.derin) + ' m') + v('Su', kesir(dh.su) + '°', 'gen') + (d.hedef != null ? v('Hedefe', d.hedef < 1000 ? Math.round(d.hedef / 5) * 5 + ' m' : kesir(d.hedef / 1000) + ' km') : ''));
      if (!tel) { K.pusula.cevir({ gul: -y }); K.ruzgar.cevir({ ruzgar: goreli(dh.ruzgarYon, d.h), akinti: goreli(dh.akintiYon, d.h) }); K.baro.cevir({ simdi: baroAci(dh.basinc), eski: baroAci(dh.basinc - dh.egim * 3) }); }
    }
    const kv = kovaOzet(), ort = '<hr>', yemK = d.bos ? `${simge('igne')}${G.dikkat('yem', 'İğne boş')}` : `${simge(d.yem)}<span class="ad">${d.yemAd}</span>${d.yemSay ? `<em>${d.yemSay}</em>` : ''}`;
    koy(hap, `<div class="s1">${d.kiyi || ayar.gTakim === 0 ? '' : `<span data-git="yem">${yemK}</span>${ort}${d.kursun && !(tel && d.uygun) ? `<span data-git="kursun">${simge('kursun')}<em>kurşun</em>${d.kursun} g${d.uygun ? '' : G.dikkat('kursun', d.kursun < d.ideal ? 'hafif' : 'ağır')}</span>${ort}` : ''}`}<span data-git="kova">${simge('kutu')}${kv.l.length ? `${tel ? kv.l.length : kv.l.length + ' balık'} · ${kesir(kv.kg)} kg${kv.kg > para.sigar() ? ` ${G.dikkat('kova', tel ? 'dolu' : 'dolu, sat')}` : ''}` : 'boş'}</span></div>`
      + (ayar.gKova !== 1 && !(d.kiyi && ayar.gKova !== 0) ? '' : `<div class="s2"${kv.l.length ? '' : ' hidden'}>${kv.l.length ? `<span><i style="background:${kv.renk}"></i>taze <b>%${Math.round(kv.taze)}</b></span><span class="gen">en büyük <b>${tamAd(kv.buyuk)} ${kgy(kv.buyuk.kg)}</b></span>` : ''}${kv.l.length ? `<span>hal <b>${tl(para.toplamTl())}</b></span>` : ''}</div>`)
      + (d.suYem?.length ? `<div class="s4" data-git="su">${d.suYem.map(([k, ad, m]) => `<span>${simge(k)}<em>${ad}</em> ${m}</span>`).join('')}</div>` : '')
      + (ayar.gHal === 0 || !d.hal?.length ? '' : `<div class="s3">${d.hal.map(([ad, r, , k]) => `<span data-git="${k}" style="color:${r}">${G.dikkat(k, '!')}${ad}</span>`).join('')}</div>`)
      + (d.enerji ? `<div class="s5" data-git="enerji">Enerji${d.enerji.yazi()}</div>` : ''));
    const uy = G.dikkatVar, mk = d.kol + tusMarka() + uy; if (kolSon !== mk) { kolSon = mk; ip.innerHTML = (uy ? '<b class="dikkat">!</b>' : '') + tusCiz(d.kol ? 'Pad' : '1') + 'Deniz ve hava'; }
  } };
}
