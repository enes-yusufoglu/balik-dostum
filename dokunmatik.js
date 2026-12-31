// Telefon/tablet: her tuş klavyedeki karşılığını basar, oyun aynı yoldan okur.
// Ekranda yalnız o an işe yarayan düğmeler durur (body[data-hal]); gerisi ☰ menüsünde.
import { simge, cizim } from './simge.js';
import { avKaydiAc } from './avkaydi.js';
import { okunmaYaz } from './okunan.js';
import { yatayKur } from './yatay.js';
import { kamisKolKur, sarKol } from './kamiskol.js';
const dokunmatik = matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).has('dokun');

if (dokunmatik) {
  // iPhone ve iPad 'yaklaştırma kapalı' ayarını dinlemez: iki parmakla büyütme burada durdurulur
  addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
  addEventListener('dblclick', (e) => { if (!e.target.closest?.('input')) e.preventDefault(); }, { passive: false });
  const bas = (kod) => dispatchEvent(new KeyboardEvent('keydown', { code: kod }));
  const birak = (kod) => dispatchEvent(new KeyboardEvent('keyup', { code: kod }));
  document.body.classList.add('dokun');
  yatayKur(matchMedia('(pointer: coarse)').matches);

  const stil = document.createElement('style');
  stil.textContent = `
  body.dokun{--ust:max(8px,env(safe-area-inset-top));--sol:max(10px,env(safe-area-inset-left));--sag:max(10px,env(safe-area-inset-right));--alt:calc(26px + env(safe-area-inset-bottom));--cubuk:clamp(108px,30vmin,150px);--b:calc(clamp(46px,14vmin,68px)*var(--tusBoy,1));--sarSol:calc(var(--sol) + var(--cubuk) + 12px)}
  #dokun{position:fixed;inset:0;z-index:2;pointer-events:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
  body.perde #dokun{display:none}
  #dokun button{pointer-events:auto;touch-action:none;box-sizing:border-box;margin:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;background:rgba(14,26,49,.68);border:1.5px solid rgba(170,196,235,.32);box-shadow:0 3px 10px rgba(0,0,0,.3);font:700 11px/1.1 system-ui;-webkit-tap-highlight-color:transparent}
  #dokun .sim{pointer-events:none}
  #dokun button.basili{background:#f0874f;color:#111c33;transform:scale(.94)}
  /* iki başparmak: solda çubuk, hemen sağında SAR ve HIZLI SAR; sağ alt köşede iki yönlü kamış kolu, solunda TEL, onun üstünde KEPÇE */
  #dokun .sarma{position:absolute;left:var(--sarSol);bottom:var(--alt);display:flex;flex-direction:column-reverse;align-items:center;gap:9px}
  #dokun .sarma button{border-radius:50%;width:calc(var(--b)*1.36);height:calc(var(--b)*1.36);background:rgba(43,72,116,.88);font-size:12px}
  #dokun .sarma .hsar{width:calc(var(--b)*1.2);height:calc(var(--b)*1.2);background:rgba(36,60,98,.88);font-size:10.5px}
  #dokun .sarma .sim{font-size:calc(var(--b)*.42);margin-bottom:-2px} #dokun .sarma .hsar .sim{font-size:calc(var(--b)*.34)}
  #dokun .sarma.yelpaze{display:none} body.dokun.ates[data-hal=hazir] #dokun .yelpaze{display:flex;bottom:calc(var(--alt) + var(--b)*1.3)} #dokun .yelpaze button{background:rgba(178,74,22,.9);font-size:11px}
  #dokun .sarma button.basili{background:#fff;color:#111c33}
  #dokun .ana .tel{grid-column:1;grid-row:2;font-size:11px} #dokun .ana .tel svg{width:calc(var(--b)*.5);height:calc(var(--b)*.5);pointer-events:none;overflow:visible} #dokun .tel .yay{transform-origin:12px 9px;transition:transform .16s} #dokun .tel.acik .yay{transform:rotate(-105deg)}
  #dokun .ana .tel.acik{background:#f0874f;color:#111c33;border-color:#fff}
  #dokun .ana{position:absolute;right:var(--sag);bottom:var(--alt);display:grid;grid-template-columns:auto auto;gap:9px;align-items:end;justify-items:center}
  #dokun .ana button{border-radius:50%;width:calc(var(--b)*1.32);height:calc(var(--b)*1.32);font-size:11.5px}
  #dokun .ana .sim{font-size:calc(var(--b)*.4);margin-bottom:-2px}
  #dokun .ana .kamis{grid-column:2;grid-row:1/3;position:relative;width:calc(var(--b)*1.24);height:calc(var(--b)*2.85);border-radius:calc(var(--b)*.62);justify-content:space-between;padding:7px 0 8px;background:linear-gradient(rgba(56,96,150,.88),rgba(14,26,49,.72) 46% 54%,rgba(56,96,150,.82));font-size:10.5px}
  #dokun .ana .kamis.basili{background:linear-gradient(rgba(56,96,150,.95),rgba(14,26,49,.85) 46% 54%,rgba(56,96,150,.92));color:#fff;transform:none}
  #dokun .kamis b{pointer-events:none;font:700 10.5px/1.15 system-ui} #dokun .kamis b::before,#dokun .kamis b.a::after{content:'▲';display:block;font-size:9px} #dokun .kamis b.a::before{content:none} #dokun .kamis b.a::after{content:'▼'}
  #dokun .kamis>i{pointer-events:none;position:absolute;left:50%;top:50%;width:calc(var(--b)*.92);height:calc(var(--b)*.92);margin:calc(var(--b)*-.46);border-radius:50%;display:flex;align-items:center;justify-content:center;background:#eef6fa;color:#111c33;box-shadow:0 3px 9px rgba(0,0,0,.4)} #dokun .kamis:not(.basili)>i{transition:transform .12s} #dokun .kamis>i .sim{font-size:calc(var(--b)*.46)!important;margin:0!important}
  #dokun .kamis[data-yon=ust]>i{background:#f6efe0} #dokun .kamis[data-yon=alt]>i{background:#f6efe0}
  #dokun .ana .at{grid-column:2;grid-row:2;width:calc(var(--b)*1.6);height:calc(var(--b)*1.6);background:#f0874f;color:#111c33;border-color:#fff;font-size:12px;font-weight:800}
  #dokun .ana .nesneTus{grid-column:2;grid-row:1;width:calc(var(--b)*1.6);height:calc(var(--b)*1.6);padding:0 8px;background:#eef6fa;color:#111c33;border-color:#fff;font-size:12px;font-weight:800;line-height:1.05;text-align:center}
  body.dokun.nesnede[data-hal=hazir] #dokun .yan :is(.dumen,.demir){display:none}
  #dokun .ana .at{padding:0 9px;text-align:center;line-height:1.02}
  #dokun .ana button.basili{background:#fff;color:#111c33}
  #dokun .ana :is(.at,.tel).parla,body.dokun[data-hal=vurdu] #dokun .ana .kamis>i{animation:parla .5s ease-in-out infinite alternate}
  @keyframes parla{to{background:#fff;color:#111c33;box-shadow:0 0 0 7px rgba(240,135,79,.5)}}
  #dokun .yok{display:none!important}
  /* mücadelede TEL ve kol yerinde kalır, KEPÇE TEL'in üstünde çıkar */
  body.dokun:is([data-hal=cekim],[data-hal=kaldir]) #dokun .ana .at{grid-column:1;grid-row:1;width:calc(var(--b)*1.32);height:calc(var(--b)*1.32);font-size:11px}
  body.dokun:has(#guc:not([hidden])) #dokun .yan{display:none}
  body.dokun:is([data-hal=hazir],[data-hal=yem],[data-hal=guverte],[data-hal=nisan],[data-hal=dumen],[data-hal=ucus]) #dokun :is(.sarma,.kamis){display:none}
  body.dokun:is([data-hal=yem],[data-hal=guverte],[data-hal=nisan],[data-hal=dumen],[data-hal=ucus]) #dokun .tel{display:none}
  body.dokun:is([data-hal=nisan],[data-hal=dumen]) #dokun .at{display:none}
  /* çubuğun yanındaki küçük düğmeler */
  #dokun .yan{position:absolute;left:var(--sol);bottom:calc(var(--alt) + var(--cubuk) + 10px);display:flex;gap:8px}
  #dokun .yan button{width:calc(var(--b)*1.02);height:calc(var(--b)*1.02);border-radius:16px;font-size:10.5px} #dokun .yan .sim{font-size:calc(var(--b)*.34)}
  #dokun .yan button{display:none}
  body.dokun:is([data-hal=hazir],[data-hal=bekle],[data-hal=nisan]) #dokun .yemle,body.dokun:is(.dumende[data-hal=hazir],[data-hal=dumen]) #dokun .dumen,body.dokun[data-hal=hazir] #dokun .takimTus,body.dokun[data-hal=hazir]:not(.baskat):not(.dumende) #dokun .cantaTus,body.dokun.demirde[data-hal=hazir] #dokun .demir,body.dokun.kapida[data-hal=hazir] #dokun .kapiTus{display:flex}
  body.dokun.buyukAl[data-hal=hazir] #dokun .yan .cantaTus{display:none!important}
  body.dokun:not(.elbos) #dokun .cantaTus .al,body.dokun.elbos #dokun .cantaTus .koy{display:none} #dokun .cantaTus span{pointer-events:none}
  body.dokun:is(.egik,.alcakyer) #dokun .egilTus{display:flex} body.dokun.egik #dokun .egilTus{background:var(--secili);color:var(--krem);border-color:var(--krem)}
  body.dokun.hizlisar #dokun .hsar{background:#f0874f;color:#111c33}
  body.dokun:is([data-koltuk=otur],[data-koltuk=kalk],[data-koltuk=tut],[data-koltuk=oturk],[data-koltuk=kova],[data-koltuk=kovab],[data-koltuk=yardim],[data-koltuk^=coz]) #dokun .koltuk{display:flex}
  body.dokun:not([data-koltuk^=kova]) #dokun .kvs,body.dokun[data-koltuk^=kova] #dokun .ots{display:none} #dokun .kvs{display:contents} #dokun .kps,#dokun .czs,body.dokun[data-koltuk=yardim] #dokun .ots,body.dokun[data-koltuk^=coz] #dokun .ots{display:none} body.dokun[data-koltuk^=coz] #dokun .czs{display:contents} body.dokun[data-koltuk=yardim] #dokun .kps{display:contents}
  /* bas konuş: çubuğun yanında, yalnız bas konuş seçiliyken */
  #dokun .konus{position:absolute;left:calc(var(--sol) + var(--cubuk) + 12px);bottom:var(--alt);width:calc(var(--b)*1.1);height:calc(var(--b)*1.1);border-radius:50%} #dokun .konus .cizim{width:22px;height:22px;pointer-events:none}
  body.dokun:not(.basKonus) #dokun .konus{display:none} body.dokun.sesGidiyor #dokun .konus{background:#1f8f57;color:#fff}
  /* ayrıntılı oyunda ek düğmeler */
  #dokun .ince{display:none}
  body.dokun:not(.sade):is([data-hal=bekle],[data-hal=cekim],[data-hal=kaldir]) #dokun .ince{position:absolute;right:calc(var(--sag) + var(--b)*2.56 + 21px);bottom:var(--alt);display:grid;grid-template-columns:repeat(2,calc(var(--b)*.9));gap:7px}
  #dokun .ince button{height:calc(var(--b)*.78);border-radius:12px;font-size:12px}
  body.dokun:not([data-hal=bekle]) #dokun .ince .bk,body.dokun:not([data-hal=cekim]):not([data-hal=kaldir]) #dokun .ince .ck{display:none}
  #cubuk{position:absolute;left:var(--sol);bottom:var(--alt);width:var(--cubuk);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(14,26,49,.15),rgba(14,26,49,.5));border:1.5px solid rgba(170,196,235,.3);pointer-events:auto;touch-action:none}
  #cubuk i{position:absolute;left:29%;top:29%;width:42%;height:42%;border-radius:50%;background:rgba(238,246,250,.8);box-shadow:0 3px 8px rgba(0,0,0,.35)}


  body.dokun :is(#tusDugme,#baglan,#durum,#menuAc,#takim,#ham,#ust .mikYazi,#ayarlarAc),body.dokun:not(.kolda) #tuslar{display:none!important}
  body.kolda #dokun{display:none}
  body.dokun #ust>button:not(.sesDugme):not(#cekmeceAc),body.dokun #ust #sesAcKapa:not(.kapali){display:none}
  body.dokun #ust{top:var(--ust);right:var(--sag);gap:6px}
  body.dokun #ust button{width:42px;height:42px;min-height:0;padding:0;justify-content:center}
  body.dokun #ust #cekmeceAc{position:relative} body.dokun #cekmeceAc .rozet{position:absolute;top:-5px;right:-5px;margin:0}
  body.dokun #ust .cizim{width:21px;height:21px}
  body.dokun #sol{top:var(--ust);left:var(--sol);gap:6px;max-width:46vw}
  body.dokun #skor{padding:3px 10px 3px 4px;font-size:12px;gap:1px 9px} body.dokun #skor b{font-size:14px} body.dokun #skor .sim{font-size:15px}
  body.dokun #odaListe{font-size:10.5px;padding:4px 9px;line-height:1.45} body.dokun[data-hal=dumen] #odaListe{display:none}
  body.dokun.baskat #dokun :is(.yemle,.dumen){display:none}
  body.dokun #orta{top:max(var(--ortaUst,0px),calc(var(--ust) + 176px));width:92vw;gap:6px}
  body.dokun #odaListe{min-width:0;padding:5px 8px 6px} body.dokun #odaListe .od:nth-child(n+5),body.dokun #odaListe .av small{display:none}
  @media (orientation:landscape){body.dokun #odaListe:not([hidden]):has(.od:nth-child(3)){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px 10px;width:245px;box-sizing:border-box} body.dokun #odaListe:has(.od:nth-child(3)) .odBas{grid-column:1/-1} body.dokun #odaListe .od{gap:5px;padding:0;min-width:0} body.dokun #odaListe .od:nth-child(-n+9){display:flex} body.dokun #odaListe .ad{flex:1;max-width:none} body.dokun #odaListe .ad small{display:none} body.dokun #odaListe .im{display:none} body.dokun:is([data-hal=bekle],[data-hal=vurdu],[data-hal=cekim],[data-hal=kaldir]):not(.kolda) #odaListe .od:nth-child(n+6){display:none}
    body.dokun.kolda #odaListe:not([hidden]){position:absolute;left:calc(var(--c)*4/3 + 18px);top:36px} body.dokun.kolda #odaListe:not([hidden]):has(.od:nth-child(3)){grid-template-columns:minmax(0,1fr);width:138px}}
  body.dokun #durumKart{padding:5px 18px 6px;border-radius:14px;background:rgba(11,20,40,.66)}
  body.dokun #durumKart:is([data-dip=dipte],[data-dip=iniyor],[data-dip=takili]) #baslik::before{content:'';display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:7px;background:#4fd37a} body.dokun #durumKart[data-dip=iniyor] #baslik::before{background:#58b8f0} body.dokun #durumKart[data-dip=takili] #baslik::before{background:#ff6b5a}
  body.dokun #kovaHap [data-git]{position:relative} body.dokun #kovaHap [data-git]::after{content:'';position:absolute;inset:-9px -7px -5px} body.dokun #durumKart.dokunur{pointer-events:auto;cursor:pointer;padding:5px 22px 7px;border-radius:14px;background:rgba(11,20,40,.72);border:1px solid var(--altin)}
  body.dokun #baslik{font-size:20px}
  body.dokun #alt{font-size:13px;margin-top:1px}
  body.dokun #bildirim{font-size:13px;padding:6px 12px} @media (orientation:landscape){body.dokun #bildirim{margin-top:42px}}
  body.dokun #etiket{font-size:11px}
  body.dokun :is(#mucadele,#guc){bottom:calc(var(--alt) + var(--b2,164px) + 24px);width:min(360px,92vw);padding:8px 12px 10px;font-size:12px}
  body.dokun:not(.sade) :is(#mucadele,#guc){--b2:178px}
  body.dokun #yemPanel{bottom:calc(var(--alt) + 160px);width:94vw;padding:8px}
  body.dokun #yemListe{flex-wrap:nowrap;justify-content:safe center;overflow-x:auto;gap:3px;padding-bottom:2px}
  body.dokun .yemKart{flex:1 0 50px;width:auto;max-width:74px;font-size:9.5px;touch-action:pan-x}
  body.dokun #yemAlt{margin-top:6px} body.dokun #yemNot{font-size:11.5px}
  body.dokun #yemPanel{z-index:3}

  /* pencereler telefonda ekranı doldurur */
  body.dokun #menu{width:96vw;height:auto;inset:max(8px,env(safe-area-inset-top)) max(2vw,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(2vw,env(safe-area-inset-left));margin:0;width:auto;max-width:none}
  body.dokun #kilavuz{inset:8px 2vw}
  body.dokun #kart{padding:12px 14px;border-radius:18px;gap:8px 16px}
  body.dokun #kartAd{font-size:22px} body.dokun #kartOlcu{font-size:15px}
  body.dokun #kartBilgi{font-size:12px} body.dokun #kart #kartDugme{gap:7px} body.dokun #kart #kartDugme button{font-size:14px;padding:11px 7px;min-width:0}

  @media (orientation:portrait){
    @media (max-width:430px){body.dokun #skor{grid-template-columns:auto!important}}
    body.dokun #kova .tur{grid-column:span 10} body.dokun #kova .tur:nth-of-type(n+4):nth-of-type(-n+5){grid-column:span 15}
    body.dokun #menu{grid-template:auto auto minmax(0,1fr) auto auto/minmax(0,1fr)}
    body.dokun #menuBaslik{padding:11px 16px;font-size:17px}
    body.dokun #menuGrup{grid-row:2;flex-direction:row;gap:4px;padding:7px} body.dokun #menuGrup button{flex:1;flex-direction:column;gap:2px;padding:6px 2px;font-size:12px}
    body.dokun #menuSatirlar{padding:10px;grid-template-columns:minmax(0,1fr)}
    body.dokun #menuAlt button{flex:1;padding:11px}
    body.dokun #kart{grid-template:"resim" auto "ozet" auto "bilgi" minmax(0,1fr) "dugme" auto/minmax(0,1fr);width:auto;left:4vw;right:4vw;top:auto;bottom:calc(var(--alt,0px) + 12px);transform:none;max-height:66dvh} body.dokun #kartResim{max-height:17vh;object-fit:contain} body.dokun #kartDevam{width:100%}
  }
  @media (orientation:landscape){
    body.dokun{--alt:calc(14px + env(safe-area-inset-bottom));--cubuk:clamp(100px,31vmin,140px)}
    #dokun .yan{left:var(--sarSol);bottom:var(--alt)}
    #dokun .konus{left:var(--sol);bottom:calc(var(--alt) + var(--cubuk) + 8px)}
    body.dokun:is([data-hal=bekle],[data-hal=vurdu],[data-hal=cekim],[data-hal=kaldir]) #dokun .yan{left:var(--sol);bottom:calc(var(--alt) + var(--cubuk) + 8px);width:calc(var(--cubuk) + 4px);flex-wrap:wrap-reverse;gap:7px} body.dokun:is([data-hal=bekle],[data-hal=vurdu],[data-hal=cekim],[data-hal=kaldir]) #dokun .yan button{width:calc(var(--b)*.94);height:calc(var(--b)*.94)}
    body.dokun.basKonus:is([data-hal=bekle],[data-hal=vurdu],[data-hal=cekim],[data-hal=kaldir]) #dokun .yan{left:calc(var(--sol) + var(--b)*1.1 + 8px);width:calc(var(--b)*.95)} body.dokun.basKonus:not(.egik):is([data-hal=bekle],[data-hal=vurdu],[data-hal=cekim],[data-hal=kaldir]) #dokun .egilTus{display:none}
    body.dokun #durumKart[hidden] + #bildirim{margin-top:88px}
    body.dokun #orta{top:var(--ust);width:auto;left:calc(var(--sol) + 190px);right:calc(var(--sag) + 180px)}
    body.dokun #etiket{margin-top:0}
    body.dokun #odaListe{min-width:0;padding:4px 9px} body.dokun #odaListe .odBas:not(:has(em)){display:none} body.dokun #odaListe:not(:has(.od:nth-of-type(3),em)){display:none}
    body.dokun :is(#mucadele,#guc){transform:none;width:auto;left:calc(var(--sarSol) + var(--b)*1.36 + 10px);right:calc(var(--sag) + var(--b)*2.56 + 19px);max-width:380px;margin:0 auto;bottom:var(--alt)}
    body.dokun:not(.sade) #mucadele{right:calc(var(--sag) + var(--b)*4.36 + 38px)}
    @media (min-height:560px){body.dokun{--alt:calc(6vh + env(safe-area-inset-bottom));--cubuk:clamp(100px,20vmin,150px)}}
    body.dokun #yemPanel{transform:none;width:auto;left:calc(var(--sol) + var(--cubuk) + 12px);right:calc(var(--sag) + 112px);bottom:8px}
    body.dokun #menu{grid-template:minmax(0,1fr) auto auto/124px minmax(0,1fr)} body.dokun #menuBaslik{display:none}
    body.dokun #menuGrup{grid-row:1/4;padding:8px 6px;gap:4px;touch-action:pan-y} body.dokun #menuGrup button{font-size:13px;padding:7px 6px;gap:6px}
    body.dokun #menuSatirlar{grid-row:1;padding:10px 54px 10px 10px;grid-template-columns:repeat(auto-fill,minmax(min(46%,170px),1fr))} body.dokun #menuNot{grid-column:2;grid-row:2;max-height:52px;font-size:11.5px;padding:6px 11px} body.dokun #menuAlt{grid-column:2;grid-row:3;padding:7px 10px 9px}
    body.dokun .satir{min-height:46px}
    body.dokun #kart{width:46vw;right:calc(var(--sag,0px) + 8px)} body.dokun #kartResim{max-height:30vh;object-fit:contain} body.dokun #kartDugme button{padding:9px 10px}
    body.dokun #kova{width:min(720px,94vw);padding:10px;gap:5px} body.dokun #kova button{padding:3px 4px 5px;font-size:12px} body.dokun #kova button .sim{font-size:19px} body.dokun #kova h4{display:none} body.dokun #kova button small{font-size:10px}
  }`;
  document.head.append(stil);

  const kok = document.createElement('div'); kok.id = 'dokun';
  document.body.append(kok);

  const dugme = (kutu, resim, yazi, sinif) => {
    const d = document.createElement('button');
    d.className = sinif; d.setAttribute('aria-label', yazi);
    d.innerHTML = resim; d.append(yazi); // son düğüm yazı: oyun.js AT düğmesinin yazısını buradan değiştirir
    d.oncontextmenu = (e) => e.preventDefault();
    kutu.append(d);
    return d;
  };
  const tus = (kutu, resim, yazi, kod, sinif = '') => {
    const d = dugme(kutu, resim, yazi, sinif);
    const son = () => { if (!d.classList.contains('basili')) return; d.classList.remove('basili'); birak(kod); };
    d.onpointerdown = (e) => { e.preventDefault(); d.setPointerCapture(e.pointerId); d.classList.add('basili'); bas(kod); };
    d.onpointerup = d.onpointercancel = son;
    d.onlostpointercapture = son; // düğme basılıyken gizlenirse tuş takılı kalmasın
  };
  const kisa = (kod) => { bas(kod); setTimeout(() => birak(kod), 90); }; // dokun-bırak düğmeler
  const kutu = (ana, sinif) => { const n = document.createElement('div'); n.className = sinif; ana.append(n); return n; };

  const yan = kutu(kok, 'yan');
  tus(yan, simge('kova'), 'Yemle', 'KeyF', 'yemle');
  tus(yan, simge('dumen'), 'Dümen', 'KeyT', 'dumen');
  tus(yan, simge('canta'), 'Takım', 'Tab', 'takimTus');
  { const d = dugme(yan, simge('makara'), '', 'cantaTus'); d.insertAdjacentHTML('beforeend', '<span class="koy">Oltayı bırak</span><span class="al">Oltayı al</span>'); d.onclick = () => kisa(document.body.classList.contains('elbos') ? 'KeyR' : 'KeyV'); }
  tus(yan, simge('capa'), 'Demir', 'KeyN', 'demir'); tus(yan, simge('tekne'), 'Kapı', 'KeyN', 'kapiTus');
  tus(yan, `<i class="kvs">${simge('kutu')}</i><i class="kps">${simge('kepce')}</i><i class="czs">${simge('dugum')}</i>` + '<svg class="ots" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v10h10l1 8M7 13l-1 8M7 13V3M17 13V9"/></svg>', 'Otur', 'KeyG', 'koltuk');

  tus(yan, '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18M12 7v5M9 10l3 3 3-3M6 21l4-4h5l3 4"/></svg>', 'Eğil', 'Digit2', 'egilTus');

  tus(kok, cizim('mik'), 'Konuş', 'KeyC', 'konus');

  const ince = kutu(kok, 'ince');
  for (const [yazi, kod, sinif] of [
    ['Gevşet', 'KeyQ', ''], ['Sık', 'KeyE', ''],
    ['Derin', 'KeyV', 'bk'], ['Sığ', 'KeyR', 'bk'],
  ]) tus(ince, '', yazi, kod, sinif);
  const ana = kutu(kok, 'ana');
  const kamis = document.createElement('button'); kamis.className = 'kamis'; kamis.setAttribute('aria-label', 'Kamış: yukarı kaldır, aşağı indir'); kamis.oncontextmenu = (e) => e.preventDefault();
  kamis.innerHTML = `<b>Kaldır</b><b class="a">İndir</b><i>${simge('kaldir')}</i>`; ana.append(kamis); kamisKolKur(kamis, kamis.querySelector('i'));
  tus(ana, '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5h10M7 14h10M8.5 5c.8 3 .8 6 0 9M15.5 5c-.8 3-.8 6 0 9M12 14v6M8 20h8"/><path class="yay" d="M4 11.5C4 1 20 1 20 11.5"/></svg>', 'Teli aç', 'KeyB', 'tel');
  tus(kutu(kok, 'sarma yelpaze'), simge('yelpaze'), 'Yelpazele', 'Space', 'sar'); // yalnız yanan mangalın başında
  const sarma = kutu(kok, 'sarma');
  tus(sarma, simge('makara'), 'SAR', 'Space', 'sar');
  { // basılı tutunca hızlı sarar; kısa dokunuş kendi kendine sarmayı başlatır, bir daha dokunmak durdurur
    const d = dugme(sarma, simge('makara'), 'HIZLI SAR', 'hsar'); let t0 = 0, acikti = false;
    const son = () => { if (!sarKol.hizli) return; sarKol.hizli = false; d.classList.remove('basili'); sarKol.dur = acikti || performance.now() - t0 > 250; };
    d.onpointerdown = (e) => { e.preventDefault(); d.setPointerCapture(e.pointerId); acikti = document.body.classList.contains('hizlisar'); t0 = performance.now(); sarKol.hizli = true; sarKol.dur = false; d.classList.add('basili'); };
    d.onpointerup = d.onpointercancel = d.onlostpointercapture = son;
  }
  tus(ana, simge('igne'), 'AT', 'Enter', 'at');
  { const d = dugme(ana, '', '', 'nesneTus yok'); d.onclick = () => document.getElementById('orta').click(); } // baktığın eşyanın düğmesi: yazısını oyun.js koyar

  // ☰: ana menü (ayrinti.js); telefonda ve bilgisayarda aynı
  const ac = document.createElement('button'); ac.id = 'cekmeceAc'; ac.setAttribute('aria-label', 'Menü'); ac.innerHTML = cizim('menu') + '<span class="rozet guncRozet" hidden></span>';
  ac.onclick = () => { document.dispatchEvent(new Event('anamenu')); ac.blur(); };
  document.getElementById('ust').append(ac);
  okunmaYaz(); // okunmamış güncelleme sayısı yeni düğmelerde de görünsün

  // telefon ekranı oyun sırasında kararmasın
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
    yonler(x, y); if ((boy > 1.25) !== kos) { kos = boy > 1.25; kos && !document.body.classList.contains('dumende') ? bas('ShiftRight') : birak('ShiftRight'); } // çubuğu halkanın dışına çekince koşar
  };
  let kos = false; const kosBirak = () => { if (kos) { kos = false; birak('ShiftRight'); } };
  cubuk.onpointerdown = (e) => { e.preventDefault(); cubuk.setPointerCapture(e.pointerId); oku(e); };
  cubuk.onpointermove = (e) => { if (cubuk.hasPointerCapture(e.pointerId)) oku(e); };
  cubuk.onpointerup = cubuk.onpointercancel = cubuk.onlostpointercapture = () => { yonler(0, 0); kosBirak(); };
}
