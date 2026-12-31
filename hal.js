// Balık hali: tartıda satış, ilk saklama ekipmanı, kasa ve ekrandaki cüzdan şeridi
import { TEKNELER } from './kiralik.js';
import { ipAdi, halAdi, bakimAdi, halRenk, kapasite, IP_BOY, STOK_PAKET } from './ekipman.js';
import { para, URUN, ALET, YER, tl, tamAd, deger, alisKilo, kiloFiyati, saglikDuzey, SAGLIK_RENK, halAlmaz as kucuk, kucuk as yasak, yemAvuc, gunlukOran, CESITLER, YEMEK, YEMEK_KAT, TOK, DOLAP_EN } from './para.js';
import { paketCiz, ikramCiz, IKRAM, tokAd, tokRenk, tamAdi } from './yemek.js';
import { bakkalIste } from './bakkal.js';
import { MARKET } from './carsi.js';
import { TURLER, MERALAR } from './turler.js';
import { balikCiz } from './balikcizim.js';
import { cizim, simge } from './simge.js';
import { YEMLER, YEM_BOY, KOVA, KURSUNLAR, kapali } from './turler.js';
import { YEM_PAKET, YEM_TAZE, yemFiyat, tazeAd, kilit, unvan, doluluk, esik } from './ilerleme.js';
import { bulten } from './halfiyat.js';
import { RAF, BOLME, raf, parcaAdi, kunye, turu, parcaTuval } from './magaza.js';
import { karada, kiyiya } from './tekne.js';
import { tezgahta, dukkanda, patide } from './iskele.js';
import { mezatAc, mezatlik } from './mezat.js';

import { giyimKur } from './giyim.js';
import { DEFTER, isYazi, isBalik } from './gorev.js';
import { DAMGALAR, damgaCiz, soz } from './gezi.js';
import { BABALAR } from './baba.js';

const stil = document.createElement('style');
stil.textContent = `
#kasa{display:flex;flex-wrap:wrap;gap:6px;pointer-events:auto;max-width:300px}
#kasa button,#kasa span.c{display:flex;align-items:center;gap:5px;min-height:34px;padding:3px 10px 3px 7px;border:1px solid var(--cizgi);border-radius:12px;background:var(--zemin);color:#fff;font:700 14px system-ui;font-variant-numeric:tabular-nums;white-space:nowrap}
#kasa button{cursor:pointer} #kasa svg{width:20px;height:20px;color:var(--altin)} #kasa small{color:#a7b6cf;font-size:12px;font-weight:600} #kasa .ok svg{transition:transform .2s;color:#fff}
#kasa .soguk svg{color:#8fd6ff} #kasa .sicak svg{color:#ffb14a}
body.dokun #kasa .ek{display:none} body.dokun #kasa.genis .ek{display:flex} body.dokun #kasa button,body.dokun #kasa span.c{min-height:32px;font-size:13px}
.saglik{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-variant-numeric:tabular-nums} .saglik svg{width:17px;height:17px;color:var(--r)} .saglik i{display:block;width:56px;height:7px;border-radius:4px;background:#ffffff22;overflow:hidden} .saglik i:after{content:'';display:block;height:100%;width:var(--w);background:var(--r)}
#kartDeger{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 14px;align-items:center;margin-top:6px;font-size:17px} #kartDeger b{color:var(--altin);display:inline-flex;gap:5px;align-items:center} #kartDeger b svg{width:19px;height:19px} #kartDeger small{color:#a7b6cf;font-size:13px}
#halPen{color-scheme:dark;position:fixed;inset:0;z-index:32;display:flex;align-items:center;justify-content:center;background:rgba(10,18,40,.6);color:#eef6fa;font:14px system-ui;text-shadow:none}
#halPen[hidden]{display:none}
#halPen .pen{position:relative;display:flex;flex-direction:column;width:min(960px,95vw);height:min(600px,94vh);height:min(600px,94dvh);background:linear-gradient(165deg,#182a49,#0e1a31);border:1px solid rgba(170,196,235,.2);border-radius:20px;overflow:hidden;box-shadow:0 18px 60px #000a}
#halPen header,#halPen footer{display:flex;align-items:center;gap:8px;padding:11px 16px;flex-wrap:wrap} #halPen header{border-bottom:1px solid #ffffff18} #halPen footer{border-top:1px solid #ffffff18;justify-content:flex-end} #halPen footer:empty{display:none} #halPen .esnaf{display:flex;align-items:center;gap:10px;margin:10px 16px 0;flex:none} #halPen .esnaf i{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:700 15px system-ui;color:#10202c} #halPen .esnaf p{margin:0;padding:7px 13px;border-radius:4px 14px 14px 14px;background:#ffffff14;font:400 14px/1.35 system-ui;color:#eef5f8} #halPen .esnaf b{margin-right:8px;color:var(--altin);font-weight:600} @media (max-height:480px){#halPen .esnaf{margin:4px 10px 0} #halPen .esnaf i{width:24px;height:24px;font-size:12px} #halPen .esnaf p{padding:4px 10px;font-size:12.5px}}
#halPen header>svg{width:28px;height:28px;color:var(--altin)} #halPen header>b{font-size:19px;margin-right:auto} #halPen header button{white-space:nowrap} @media(min-width:900px){#halPen header{flex-wrap:nowrap} @media (min-width:900px){#halPen .pen{width:min(1080px,95vw)} #halPen header>b{white-space:nowrap}} #halPen header button{padding-left:12px;padding-right:12px;font-size:14px}} #halPen .cuzdan{display:flex;white-space:nowrap;align-items:center;gap:6px;font-size:18px;font-weight:800;color:var(--altin);margin:0 6px} #halPen .cuzdan svg{width:22px;height:22px}
#halPen button{font:700 14px system-ui;border:0;border-radius:11px;padding:10px 14px;min-height:44px;background:#223a5f;color:#eef6fa;cursor:pointer;display:inline-flex;align-items:center;gap:7px} #halPen button svg{width:20px;height:20px}
#halPen button.on{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)}#halPen .buyuk{background:var(--altin);color:#111c33} #halPen button:focus{outline:3px solid #fff;outline-offset:1px} #halPen button[aria-disabled=true]{opacity:.5}
#halPen .ic{flex:1;overflow:auto;padding:14px;display:grid;gap:10px;align-content:start;grid-auto-rows:max-content;grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}
@media (min-width:620px){#halPen.yan{background:none;justify-content:flex-end;padding-right:max(10px,env(safe-area-inset-right))} #halPen.yan .pen{width:min(740px,56vw)} #halPen.yan .ic{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}} #halPen .urun>svg.yk{width:62px;height:70px;filter:drop-shadow(0 3px 4px #0007)}
#halPen .fis{overflow:auto} #halPen .bal,#halPen .urun{display:grid;gap:5px;padding:10px 12px;background:#ffffff0f;text-align:left;justify-items:start;align-content:start;scroll-margin:14px} #halPen .bal canvas{width:100%;aspect-ratio:2.4/1}
#halPen .bal .sat{display:flex;gap:6px;justify-content:space-between;width:100%;align-items:center} #halPen .bal b{font-size:15px} #halPen .bal .tl{color:var(--altin);font-size:17px} #halPen .bal small,#halPen .urun small{color:#a7b6cf;font-weight:500} #halPen .bal.yok canvas{filter:grayscale(1) opacity(.55)} #halPen .bal .tl.kotu{color:#ff9d8f;font-size:13.5px}
#halPen .urun>svg{width:46px;height:46px;color:#8fd6ff} #halPen .urun b{font-size:16px} #halPen .urun .tl{color:var(--altin);font-size:17px;font-weight:800}
#halPen .es .cub{width:100%;height:8px;border-radius:4px;background:#ffffff22;overflow:hidden} #halPen .es .cub i{display:block;height:100%;width:var(--w);background:var(--r)} #halPen .es.yok{opacity:.55} #halPen h4{grid-column:1/-1;margin:4px 0 0;font-size:13px;color:#a7b6cf;font-weight:700}
#halPen .bos{grid-column:1/-1;text-align:center;padding:50px 10px;color:#a7b6cf;font-size:16px} #halPen .bos svg{width:60px;height:60px;display:block;margin:0 auto 10px}
#halPen .fis{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(10,18,40,.72)} #halPen .kagit{width:min(330px,88%);max-height:90%;display:flex;flex-direction:column;background:#fbf7ea;color:#2b2a26;padding:16px 18px;border-radius:4px;font:14px ui-monospace,Consolas,monospace;box-shadow:0 14px 40px #000a}
#halPen .kagit *{text-shadow:none} #halPen .kagit h3{margin:0 0 2px;text-align:center;font-size:17px} #halPen .kagit p{margin:0 0 8px;text-align:center;border-bottom:1px dashed #8a8676;padding-bottom:8px} #halPen .kagit ul{list-style:none;margin:0;padding:0;overflow:auto} #halPen .kagit li{display:flex;justify-content:space-between;gap:8px;padding:3px 0} #halPen .kagit li small{color:#6d6858} #halPen .kagit .top{border-top:1px dashed #8a8676;margin:8px 0 12px;padding-top:8px;display:flex;justify-content:space-between;font-size:18px;font-weight:800} #halPen .kagit button{justify-content:center;background:#1f5a45;color:#fff}
#halPen .sor{width:min(400px,92%);max-height:94%;overflow:auto;display:flex;flex-direction:column;gap:8px;background:linear-gradient(170deg,#182a49,#101c30);border:1px solid #ffffff2b;border-radius:18px;padding:16px;box-shadow:0 14px 40px #000a;text-align:center;align-items:center} #halPen .sor canvas{width:min(300px,100%);height:auto} #halPen .sor h3{margin:0;font-size:19px} #halPen .sor p{margin:0;color:#c4dbe5;display:flex;gap:4px 14px;flex-wrap:wrap;justify-content:center;align-items:center} #halPen .sor p b{color:var(--altin);font-size:17px} #halPen .sor .dug{display:grid;gap:8px;width:100%;margin-top:4px} #halPen .sor .dug button{justify-content:flex-start;padding:10px 16px;text-align:left} #halPen .sor .dug small{margin-left:auto;color:inherit;opacity:.75;font-weight:600} #halPen .sor .tehlike{background:#7a2f2a}
#halSoz{position:fixed;z-index:36;top:18px;left:50%;transform:translateX(-50%);max-width:88vw;box-sizing:border-box;padding:9px 18px;border-radius:12px;border-left:4px solid #f0874f;background:#0c1524f2;color:#ffe9b0;font:600 15px/1.35 system-ui;box-shadow:0 8px 26px #0008;pointer-events:none} #halSoz[hidden]{display:none}
#halPen .rozet{position:static;margin:0;display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:700;border-radius:8px;padding:2px 8px;background:#ffffff1c;color:#dfe7f3} #halPen .rozet.kk{background:#b5552f55;color:#ffc7ab} #halPen .rozet.sv{background:#2f8f5b66;color:#c9f5d9}
#halPen .yemr>.sim{font-size:38px;margin:-6px 0 -4px -6px} #halPen .kilitli{opacity:.5} #kasa .sv{padding-left:5px} #kasa .sv i.sv0{display:grid;place-items:center;width:25px;height:25px;border-radius:50%;background:conic-gradient(var(--altin) var(--w),#ffffff26 0);font:800 12px system-ui;font-style:normal} #kasa .sv i.sv0:before{content:attr(data-s);display:grid;place-items:center;width:19px;height:19px;border-radius:50%;background:#101c30;color:#fff}
#halPen .cip{grid-column:1/-1;display:flex;gap:7px;flex-wrap:wrap} #halPen .cip button{min-height:40px;padding:7px 13px} #halPen .urun.on:not(.raf):not(.giysi) small{color:#4b3a12} #halPen .urun.on:not(.raf):not(.giysi) .tl{color:#2b1f05;font-size:14px;line-height:1.25} #halPen .urun.on:not(.raf):not(.giysi)>.cizim{color:#6b4d0c} #halPen .raf.on small,#halPen .giysi.on small{color:#cfe9da} #halPen .gezi{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;padding:10px 6px;border-radius:14px;background:repeating-linear-gradient(#0000 0 27px,#8d6b3a22 27px 28px),linear-gradient(#f3e9cf,#e6d8b0)} #halPen .dam{display:grid;justify-items:center;align-content:start;gap:1px;padding:6px 2px;background:none;color:#6b5c40;border-radius:10px;text-align:center} #halPen .dam svg{width:68px;height:68px} #halPen .dam b{font:700 13px Georgia,serif;line-height:1.15} #halPen .dam small{font-size:11.5px;color:#7a6a4a} #halPen .dam.var{color:#4a2416} #halPen .sayfa{grid-column:1/-1;align-items:flex-start;text-align:left;background:linear-gradient(#f3e9cf,#e9dcb8);color:#3a2b1a} #halPen .sayfa b{font-family:Georgia,serif;font-size:17px;color:#6b2f1f} #halPen .sayfa small{color:#47382a;font-size:14px;line-height:1.45} #halPen .sayfa.yok{opacity:.55} #halPen .isk small{min-height:2.6em}
#halPen .giy{grid-column:1/-1;display:grid;grid-template-columns:minmax(150px,250px) 1fr;gap:12px;align-items:start} #halPen .kabin{position:sticky;top:0;height:min(400px,56vh);border-radius:14px;background:radial-gradient(ellipse at 50% 35%,#3a5888,#162742);overflow:hidden} #halPen .giyRaf{display:grid;gap:9px;grid-template-columns:repeat(auto-fill,minmax(128px,1fr))}
#halPen .yemSec{justify-content:space-between} #halPen .yemSec>div{display:flex;gap:5px}
#halPen .giysi>svg.gr{width:100%;height:66px} #halPen .giysi b{font-size:14.5px} #halPen .giysi .tl{font-size:15.5px} #halPen .giysi.on{background:#2f8f5b44;color:#eef6fa;box-shadow:inset 0 0 0 2px #4cc777} #halPen .giysi.den{box-shadow:inset 0 0 0 2px var(--altin)} #halPen .buyukR svg{width:120px;height:104px} #halPen .cip.alt button{min-height:36px;padding:5px 11px;background:#1d3156} #halPen .cip.alt button.on{background:#8fd6ff}
@media (max-height:480px){#halPen .kabin{height:calc(100dvh - 160px)} #halPen .giy{grid-template-columns:150px 1fr} #halPen .giysi>svg.gr{height:46px}} @media (max-width:560px){#halPen .giy{grid-template-columns:120px 1fr;gap:8px} #halPen .giyRaf{grid-template-columns:repeat(auto-fill,minmax(105px,1fr))} #halPen .kabin{height:230px}}
#halPen .raf canvas{width:100%;height:auto} #halPen .raf .kn{display:grid;grid-template-columns:auto 1fr auto;gap:3px 7px;width:100%;align-items:center;font-size:12px;font-weight:600;color:#c4dbe5} #halPen .raf .kn i{display:block;height:6px;border-radius:3px;background:#ffffff20;overflow:hidden} #halPen .raf .kn i:after{content:'';display:block;height:100%;width:var(--w);background:var(--r,#8fd6ff)} #halPen .raf.on{background:#2f8f5b44;color:#eef6fa;box-shadow:inset 0 0 0 2px #4cc777}
#halPen .ic:has(>.sira){grid-template-columns:1fr!important;gap:4px!important} #halPen .sira{display:grid!important;grid-template-columns:76px minmax(0,1fr) 72px 118px 84px 92px!important;align-items:center!important;gap:10px!important;padding:5px 12px!important;font-size:15px;font-variant-numeric:tabular-nums} #halPen .sira>span,#halPen .sira>b{justify-self:end;white-space:nowrap} #halPen .sira>:nth-child(2){justify-self:start;display:grid;min-width:0;white-space:normal} #halPen .sira.bas2{font-size:12.5px;color:#a9c6d3;padding-block:0!important} #halPen .sira .tl{font-size:16px} #halPen .sira small:empty{display:none}
@media (max-width:560px){#halPen .sira .saglik{gap:4px} #halPen .sira .saglik i{width:30px} #halPen .sira{grid-template-columns:minmax(0,1fr) 56px 96px 70px!important;gap:6px!important;padding:7px 9px!important;font-size:13.5px} #halPen .sira>:is(:nth-child(1),:nth-child(5)){display:none}}
@media (max-height:480px) and (min-width:600px){#halPen .ic:has(>.bal){gap:8px;padding:10px 12px} #halPen .bal{padding:7px 9px;gap:3px;min-width:0;grid-template-columns:minmax(0,1fr)} #halPen .bal .sat{min-width:0;gap:4px;font-size:12.5px} #halPen .bal .sat>*{min-width:0} #halPen .bal .sat i{max-width:26px} #halPen .bal .sat svg{width:15px;height:15px} #halPen .bal .tl{font-size:15px} #halPen .bal b{font-size:14px} #halPen .bal .sat small{font-size:11.5px;white-space:nowrap} #halPen .sor .dug button{white-space:nowrap;padding-left:12px;padding-right:12px}}
@media (max-height:480px){#halPen .cip{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none} #halPen .cip button{flex:none;min-height:40px} #halPen header .say{display:none} #halPen .sor{padding:10px;gap:5px} #halPen .sor canvas{width:170px} #halPen .sor .dug{grid-template-columns:repeat(2,minmax(0,1fr))} #halPen .sor .dug button{min-width:0;white-space:normal;flex-wrap:wrap;text-align:left} #halPen .sor{overflow-x:hidden} #halPen .pen{height:98dvh} #halPen header{flex-wrap:nowrap;gap:5px;overflow-x:auto;scrollbar-width:none} #halPen header>svg{display:none} #halPen header>b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0} #halPen header button{flex:none;justify-content:center;min-height:44px;padding:4px 9px;font-size:11.5px;flex-direction:column;gap:1px} #halPen header button svg{width:19px;height:19px} #halPen header .cuzdan{font-size:15px;white-space:nowrap} #halPen header,#halPen footer{padding:6px 12px} #halPen .ic{padding:8px}}
@media (max-width:560px) and (min-height:481px){#halPen .pen{height:min(860px,92dvh);max-height:92dvh} #halPen header{gap:6px 5px;padding:10px 12px} #halPen header::after{content:"";order:2;flex-basis:100%;height:0} #halPen header>b{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:18px} #halPen header .cuzdan{margin:0 4px;order:1} #halPen header button[data-k=kapat]{order:1} #halPen header button:not([data-k=kapat]){order:3;flex:1 1 0;min-width:0;flex-direction:column;justify-content:center;gap:2px;padding:6px 2px;font-size:11.5px;min-height:50px} #halPen .ic:has(>.bal),#halPen .ic:has(>.raf),#halPen .ic:has(>.cip){grid-template-columns:1fr 1fr;gap:8px;padding:10px;align-content:start} #halPen .bal,#halPen .raf{padding:8px} #halPen .raf b{font-size:14px;line-height:1.2} #halPen .bal .sat{flex-wrap:wrap;gap:2px 6px}}`;
document.head.append(stil);
const el = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
export const saglikHTML = (s) => `<span class="saglik" style="--w:${Math.round(s)}%;--r:${SAGLIK_RENK[saglikDuzey(s)]}">${cizim(s < 30 ? 'yasak' : 'kalp')}%${Math.round(s)}<i></i></span>`;
const kgYaz = (kg) => kg.toFixed(kg < 10 ? 2 : 1).replace('.', ',') + '\u00a0kg';

const CAY = '<svg class="cizim" viewBox="0 0 24 24"><path d="M8 4h8l-1.2 6 1.4 7H7.8l1.4-7zM5 20h14"/><path d="M8.6 8h6.8"/></svg>';
export function halKur({ kovaYakin = () => true, goster, posetOlur = () => '', nedenTakilmaz = () => 'Olta sudayken değişmez, önce topla.', haber, baba, esya, takimAc, konum, bakis, bildir: bildirDis, S, kol, dokun, yemYap, yemYer, yemStok, besle, birak, takili, tak, bagli, sefer, kira, hasar, gorev, gezi, esnaf }) {
  const pen = el('div', { id: 'halPen', hidden: true }), kutu = el('div', { className: 'pen' }); pen.append(kutu); document.body.append(pen);
  const serit = el('div', { id: 'kasa' }); document.getElementById('sol').prepend(serit);
  let mod = 'kasa', fis = null, sorAn = 0, rafi = 'kamis', bolme = {}, seritSon = '', sure = 0, an = 0, genis = 0;
  const yakin = () => (!bagli() || !karada(konum.x, konum.z) ? '' : tezgahta(konum.x, konum.z) ? 'sat' : dukkanda(konum.x, konum.z) || (patide(konum.x, konum.z) ? 'kedi' : ''));
  // pencere açıkken oyunun bildirimi arkada kalır: aynı söz üstte de görünür
  const soz = el('div', { id: 'halSoz', hidden: true }); document.body.append(soz); let sozSaat = 0;
  const bildir = (m, s = 2.5) => { bildirDis(m, s); if (pen.hidden) return; soz.textContent = m; soz.hidden = false; clearTimeout(sozSaat); sozSaat = setTimeout(() => { soz.hidden = true; }, s * 1000); };
  const satabilir = () => ['sat', 'al'].includes(yakin());
  // her dükkânın kendi ekranı: [başlık, simge, sekmeler, raflar]
  const DUKKAN = {
    sat: ['Balık hali', 'terazi', ['sat', 'al', 'fiyat'], ['saklama']],
    magaza: ['Yem ve av dükkânı', 'canta', ['al'], ['yem', ...Object.keys(RAF), 'kursun', 'bakim', 'alet', 'giyim']],
    market: ['Çarşı Market', 'kasa', ['al', 'ocak'], ['market']],
  };
  const yerK = () => (yakin() === 'al' ? 'sat' : yakin()), dukkan = () => { const y = DUKKAN[yerK()]; return y?.[2].includes(mod) ? y : null; };

  let kabin = null, laf = null; const lafDe = (ne, ek) => { laf = esnaf.de(yerK(), ne, ek) ?? laf; }; // tezgâhın başındaki kişinin sözü
  function kapat() { if (fis?.mezat) { fis.mezat.dur(); fis = null; ciz(); return bildir('Balığını geri aldın. Bugün bir daha mezata çıkmaz.', 3); } if (fis) { fis = null; return ciz(); } kabin?.kapat(); pen.hidden = true; soz.hidden = true; }
  // buzluk, tezgâh ve dükkân uzaktan açılmaz: I tuşu, Create ve sol üstteki şerit yanında durduğunu açar
  function yerinde() { if (satabilir()) ac('sat'); else if (['magaza', 'market'].includes(yakin())) ac('al'); else if (kovaYakin()) ac('kasa'); else bildir(`Buzluğunda ${para.liste.length} balık var, cüzdanında ${tl(para.tl)}. İçine bakmak için buzluğun yanına git.`, 3.5); }
  function ac(m = satabilir() ? 'sat' : 'kasa') { if (!pen.hidden) return; if ((m === 'al' || m === 'fiyat') && !DUKKAN[yerK()]?.[2].includes(m)) return bildir('Dükkân iskelede: kapısına gidince raflar açılır.', 3); document.activeElement?.blur?.(); mod = m; fis = null; if (m === 'al') rafi = dukkan() ? (dukkan()[3].includes(rafi) ? rafi : dukkan()[3][0]) : ['saklama', 'yem', 'giyim', 'market', 'alet'].includes(rafi) ? 'kamis' : rafi; laf = esnaf.de(yerK(), 'gel'); pen.hidden = false; if (yakin() === 'market') donBak(MARKET.x + 0.2, MARKET.on + 1.3); S.secim(); ciz(); }
  // bakkal pencerenin solunda görünsün diye bakış yavaşça ona ve biraz sağına döner
  function donBak(kx, kz) { const [x, z] = kiyiya(kx, kz); let n = 24; const h = Math.atan2(-(x - konum.x), -(z - konum.z)) - Math.atan(0.577 * innerWidth / innerHeight * Math.min(0.56, 740 / innerWidth)), don = () => { if (pen.hidden || !n--) return; bakis.yaw += Math.atan2(Math.sin(h - bakis.yaw), Math.cos(h - bakis.yaw)) * 0.2; bakis.pitch += (-0.12 - bakis.pitch) * 0.2; requestAnimationFrame(don); }; don(); }
  function sat(nolar) {
    const r = para.sat(nolar); if (r.toplam) gorev.olay('sat', { n: r.toplam }); if (!r.fis.length) { fis = null; ciz(); return bildir('Hal bunu almıyor.', 2.5); }
    fis = r; S.para(); lafDe('satti', { toplam: r.toplam }); ciz();
  }
  // mezat: tek balık, tezgâhta, balık başına günde bir kez
  function mezatSor(f) {
    const c = el('canvas', { width: 300, height: 125 }); balikCiz(c.getContext('2d'), TURLER[f.t], 162, 60, 215, {});
    sor('mezat', [c, el('h3', { textContent: tamAd(f) + ' mezata çıksın mı?' }), el('p', { textContent: 'Esnaf artırır, sen verirsin. Tezgâh fiyatını geçebilir de, altında da kalabilir.' })], [['vazgec', 'kasa', 'Vazgeç', '', kapat], ['evet', 'terazi', 'Mezata çıkar', `hal: ${tl(deger(f))}`, () => mezatBasla(f), 'buyuk']]);
  }
  function mezatBasla(f) {
    const m = mezatAc(f, { el, S, baba: Object.values(BABALAR).find((b) => b.tur === f.t && Math.abs(b.kilo - f.kg) < 0.02)?.ad, cekildi: kapat, bitti: ({ tl: ucret, kim }) => {
      const r = para.sat([f.no], ucret); if (!r.fis.length) { fis = null; ciz(); return bildir('Balık kasanda yok.', 2.5); }
      gorev.olay('sat', { n: r.toplam }); fis = { ...r, kim }; S.para(); lafDe('satti', { toplam: r.toplam }); ciz(); haber?.({ b: f.t, kg: f.kg, tl: ucret });
    } });
    fis = { mezat: m }; S.secim(); ciz();
  }
  function aletAl(k) {
    if (para.sahip('alet', k)) return bildir('Sende var. ' + ALET[k].soz, 3);
    if (!bagli()) return bildir('Dükkân iskelede: dönünce alırsın.', 2.5);
    const n = para.takimAl('alet', k); if (n) { S.carpma(0.05); return bildir(n + '.', 2.5); }
    S.para(); bildir(`${ALET[k].ad} artık senin. ${ALET[k].kutu ? `Buzlukların şimdi ${para.sigar()} kilo alıyor.` : ALET[k].soz}`, 4); ciz();
  }
  function al(u) { if (!bagli()) return bildir('Dükkân iskelede: dönünce alırsın.', 2.5); const n = para.al(u); if (n) { S.carpma(0.05); return bildir(n + '.', 2.5); } S.para(); bildir(u === 'buz' ? 'Torba buz alındı. Teknede buzluğa bakıp koyarsın.' : `${URUN[u].ad} artık senin.`, u === 'buz' ? 4 : 2.5); ciz(); }
  let yBoy = 1, yTaze = 0, yKova = 0; // yemcide seçilen boy ve tazelik
  function yemAl(k) { if (!bagli()) return bildir('Yemci iskelede: dönünce alırsın.', 2.5); const n = para.yemAl(k, yBoy, yTaze); if (n) { S.carpma(0.05); return bildir(n + '.', 2.5); } S.para(); if (yakin() === 'magaza') lafDe('aldi'); bildir(`${YEM_PAKET[k].adet} ${YEMLER[k].replace(/ \(.*/, '')} kutunda.`, 2.5); ciz(); }
  // soru penceresi: hiçbir balık tek dokunuşla gitmez. İlk düğme her zaman zararsız olan
  function sor(asama, ust, dugmeler) { fis = { sor: asama, ust, dugmeler }; sorAn = performance.now(); S.secim(); ciz(); }
  const bitti = (m) => { fis = null; ciz(); bildir(m, 3); };
  // buzluğun başında: buz ya da deniz suyu koy
  const kovaHal = () => (para.buz > 0 ? `Buzlu, ${Math.ceil(para.buz * 10)} dakika daha` : para.su > 0 ? `Deniz suyu serin, ${Math.ceil(para.su * 10)} dakika daha` : 'Kuru: balık çabuk bozulur');
  function kutuSor() {
    const s = para.buz > 0 ? 'buz' : para.su > 0 ? 'dalga' : 'kutu', koy = (is, m, ses) => () => { const n = kovaYakin() ? is() : 'Buzluğun yanına git'; if (n) { S.carpma(0.05); return bildir(n + '.', 2.5); } ses(); bitti(m); };
    sor('kutu', [el('h3', { textContent: 'Buzluk' }), el('p', { innerHTML: `<span>${cizim(s)} ${kovaHal()}</span><span>${kgYaz(para.yuk().kova ?? 0)} / ${YER.kova.kg} kg</span>` })], [['kalsin', 'kasa', 'Balıklara bak', '', () => { fis = null; ciz(); }],
      ['su', 'dalga', 'Deniz suyu doldur', 'Bedava, 30 dakika serin tutar', koy(para.suKoy, 'Buzluğa deniz suyu koydun. Balık kurudakinden uzun dayanır.', () => S.sicrama?.(0.35))],
      ['buz', 'buz', 'Torba buz koy', para.torba ? `${para.torba} torban var, 80 dakika dayanır` : 'Torban yok, halde satılır', koy(para.buzKoy, 'Buz kondu. En uzun böyle dayanır.', () => S.carpma(0.25)), para.torba && para.buz <= 0 ? 'buyuk' : '']]);
  }
  function balikSor(l) {
    if (!l.length) return; const f = l[0], tek = l.length === 1, kg = l.reduce((t, x) => t + x.kg, 0), alinir = l.filter((x) => !kucuk(x)), avuc = l.reduce((t, x) => t + yemAvuc(x), 0), no = l.map((x) => x.no), ne = tek ? tamAd(f) : `${l.length} balık`;
    const c = el('canvas', { width: 300, height: 125 }); balikCiz(c.getContext('2d'), TURLER[f.t], 162, 60, 215, {});
    const ust = [c, el('h3', { textContent: tek ? ne : `Boyu küçük ${l.length} balık` }), el('p', { innerHTML: `<span>${kgYaz(kg)}</span>${tek ? saglikHTML(f.s) : ''}${alinir.length ? `<b>${tl(alinir.reduce((t, x) => t + deger(x), 0))}</b>` : '<span class="rozet kk">Hal almaz: boyu küçük</span>'}` })];
    const d = [['kalsin', 'kasa', 'Kalsın', '', kapat]];
    if (alinir.length) d.push(['sat', 'para', 'Sat', satabilir() ? tl(alinir.reduce((t, x) => t + deger(x), 0)) : 'tezgâhta', () => (satabilir() ? sat(no) : bildir('Satış iskeledeki balık tezgâhında.', 2.5)), satabilir() ? 'buyuk' : '']);
    if (tek && satabilir() && mezatlik(f)) d.push(['mezat', 'terazi', 'Mezata çıkar', 'esnaf artırır', () => mezatSor(f)]);
    const icinde = l.every((x) => para.posette(x.no));
    d.push(['poset', 'canta', icinde ? 'Poşetten çıkar' : 'Poşete koy', icinde ? 'buzluğa döner' : 'yanında taşı', () => { const n = posetOlur(); if (n) return bildir(n, 2.5); if (icinde) { para.posettenAl(no); return bitti(`${ne} buzluğa döndü.`); } const k = para.poseteKoy(no); k ? bitti(k === l.length ? `${ne} poşete girdi.` : `${k} balık poşete girdi, poşet doldu.`) : bildir('Poşet dolu: 5 kilo alır.', 2.5); }]);
    if (avuc) d.push(['yem', 'kova', 'Yem olarak doğra', yemYer() < 1 ? 'yem kovan dolu' : `${avuc * 125} gram`, () => { if (yemYer() < 1) return bildir('Yem kovan dolu.', 2.5); para.cikar(no); yemYap(avuc); bitti(`${ne} doğrandı, yem kovasına girdi.`); }]);
    if (kg <= 0.6) { const n = Math.max(1, Math.round(kg / 0.035)); d.push(['igne', 'igne', 'İğneye yem kes', `${n} parça`, () => { para.cikar(no); para.yemEkle('sardalya', n, 1, f.s); bitti(`${ne} ${n} parça iğne yemi oldu (sardalya yerine geçer).`); }]); }
    if (bagli()) for (const [k, ad] of [['kedi', 'Kediye'], ['kopek', 'Köpeğe']]) d.push([k, 'pati', ad + ' ver', '', () => { const v = para.cikar(no); if (v.length) besle(k, v); bitti(`${ne} ${k === 'kedi' ? 'kedinin' : 'köpeğin'} oldu. Afiyet olsun!`); }]);
    if (tek) d.push(['goster', 'balik', 'Eline al, göster', 'fotoğrafı da çekilir', () => { const n = goster(f); if (n) return bildir(n, 2.5); fis = null; kapat(); }]);
    d.push(['birak', 'dalga', 'Denize bırak', '', () => sor('birak', [c, el('h3', { textContent: `${ne} denize bırakılsın mı?` }), el('p', { textContent: 'Geri alınamaz.' })], [['vazgec', 'kasa', 'Vazgeç', '', () => balikSor(l)], ['evet', 'dalga', 'Evet, bırak', '', () => { const v = para.cikar(no); if (v.length) birak(v); bitti(`${ne} denize bırakıldı.`); }, 'tehlike']])]);
    sor('sec', ust, d);
  }
  function hepsiSor() {
    const l = para.liste.filter((x) => !kucuk(x)), top = tl(para.toplamTl());
    sor('hepsi', [el('h3', { textContent: `${l.length} balık satılsın mı?` }), el('p', { innerHTML: `<span>${kgYaz(l.reduce((t, x) => t + x.kg, 0))}</span><b>${top}</b>` })], [['vazgec', 'kasa', 'Vazgeç', '', kapat], ['evet', 'para', 'Hepsini sat', top, () => sat(l.map((x) => x.no)), 'buyuk']]);
  }
  // ip metreyle satılır: 100, 200, 300 m bobin. Makineye sığmayan kısmı bobinde kalır
  function ipSor(id) {
    const ad = parcaAdi('misina', id), sende = para.sahip('misina', id), m = para.ipM(id), al = kapasite(takili('makine'), RAF.misina[2][id]), kl = kilit('misina', id);
    if (!sende && para.seviye < kl) return bildir(`${ad}: seviye ${kl} olunca satarlar.`, 3);
    const d = [['vazgec', 'kasa', 'Vazgeç', '', kapat]];
    if (sende && takili('misina') !== id) d.push(['tak', 'makara', 'Bunu tak', `${m} m sarılı, ${ipAdi(para.ipHal(id))}`, () => { if (!tak('misina', id)) return bildir(nedenTakilmaz(), 3); bitti(ad + ' takıldı.'); }, 'buyuk']);
    for (const b of IP_BOY) { const f = para.ipFiyat(id, b), yeter = para.tl >= f; d.push(['b' + b, 'para', `${b} metre`, yeter ? tl(f) : `${tl(f - para.tl)} daha gerek`, () => {
      if (!bagli()) return bildir('Dükkân iskelede: dönünce alırsın.', 3);
      if (sende && takili('misina') === id && !tak('misina', id)) return bildir(nedenTakilmaz(), 3);
      const n = para.ipAl(id, b); if (n) { S.carpma(0.05); return bildir(n + '.', 2.5); }
      lafDe('aldi', { fiyat: f }); S.para(); S.disli?.(0.5); const tk = tak('misina', id); bitti(`${b} metre alındı${tk ? `, makinene ${Math.min(b, al)} metre sarıldı` : ''}.`);
    }, b === 200 && !sende && yeter ? 'buyuk' : '']); }
    sor('parca', [parcaTuval('misina', id), el('h3', { textContent: ad }), el('p', { innerHTML: `${sende ? `<span>Makarada ${Math.min(m, al)} m</span>` : ''}<span>Takılı makinen ${al} m alır</span><span>Cüzdanın: ${tl(para.tl)}</span>` })], d);
  }
  // iğne, köstek, kurşun paketle satılır; bittikçe yenisi alınır
  function stokSor(t, id) {
    const kr = t === 'kursun', ad = kr ? `${id} g kurşun` : parcaAdi(t, id), n = para.stok(t, id), f = para.stokFiyat(t, id), kl = kr ? 0 : kilit(t, id), yeter = para.tl >= f, p = STOK_PAKET[t];
    if (!n && !kr && !para.sahip(t, id) && para.seviye < kl) return bildir(`${ad}: seviye ${kl} olunca satarlar.`, 3);
    const d = [['vazgec', 'kasa', 'Vazgeç', '', kapat]];
    if (!kr && para.sahip(t, id) && takili(t) !== id && n) d.push(['tak', 'igne', 'Bunu tak', '', () => { if (!tak(t, id)) return bildir(nedenTakilmaz(), 3); bitti(ad + ' takıldı.'); }]);
    d.push(['evet', 'para', !bagli() ? 'Dükkân iskelede' : yeter ? `${p} tane al` : `${tl(f - para.tl)} daha gerek`, yeter && bagli() ? tl(f) : '', () => {
      if (!bagli()) return bildir('Dükkân iskelede: dönünce alırsın.', 3);
      const ilk = !kr && !para.sahip(t, id), h = para.stokAl(t, id); if (h) { S.carpma(0.05); return bildir(h + '.', 2.5); }
      lafDe('aldi', { fiyat: f }); S.para(); bitti(`${p} ${kr ? 'tane ' + ad : t === 'igne' ? 'iğne' : 'köstek'} çantana girdi, ${para.stok(t, id)} oldu.${ilk && tak(t, id) ? ' Takıldı.' : ''}`);
    }, yeter && bagli() ? 'buyuk' : '']);
    sor('parca', [kr ? el('i', { className: 'krs', innerHTML: cizim('kursun') }) : parcaTuval(t, id), el('h3', { textContent: ad }), el('p', { innerHTML: `<span>Çantanda ${n} tane</span><span>${p}'${p === 5 ? 'li' : 'lu'} paket ${tl(f)}</span><span>Cüzdanın: ${tl(para.tl)}</span>` })], d);
  }
  function parcaSor(t, id) {
    if (t === 'misina') return ipSor(id); if (t === 'igne' || t === 'kostek') return stokSor(t, id);
    const ad = parcaAdi(t, id), f = para.takimFiyat(t, id);
    if (para.sahip(t, id)) { if (takili(t) === id) return bildir(ad + ' takılı.', 2); if (!tak(t, id)) return bildir(nedenTakilmaz(), 3); S.secim(); ciz(); return bildir(ad + ' takıldı.', 2.5); }
    const kl = kilit(t, id), yeter = para.tl >= f; if (para.seviye < kl) return bildir(`${ad}: seviye ${kl} olunca satarlar.`, 3);
    sor('parca', [parcaTuval(t, id), el('h3', { textContent: ad }), el('p', { innerHTML: `<b>${tl(f)}</b><span>Cüzdanın: ${tl(para.tl)}</span>` })], [['vazgec', 'kasa', 'Vazgeç', '', kapat], ['evet', 'para', !bagli() ? 'Dükkân iskelede' : yeter ? 'Satın al ve tak' : `${tl(f - para.tl)} daha gerek`, yeter && bagli() ? tl(f) : '', () => {
      if (!bagli()) return bildir('Dükkân iskelede: dönünce alırsın.', 3);
      const n = para.takimAl(t, id); if (n) { S.carpma(0.05); return bildir(n + '.', 2.5); }
      lafDe('aldi', { fiyat: f }); S.para(); bitti(ad + (tak(t, id) ? ' senin oldu, takıldı.' : ' senin oldu.'));
    }, yeter && bagli() ? 'buyuk' : '']]);
  }
  // yıpranan kamış ve makine: Nermin Abla tamir eder, yıkar, yağlar
  const bakimlar = () => ['kamis', 'makine'].flatMap((t) => Object.keys(RAF[t][2]).filter((id) => para.sahip(t, id) && !kapali(t, id)).map((id) => ({ t, id, h: para.parca(t, id), tamir: para.tamirTl(t, id), yag: t === 'makine' ? para.bakimTl(id) : 0 })));
  function bakimYap(l) { // l: [[tablo, id, ne], …]
    if (!bagli()) return bildir('Tamir iskelede: dönünce Nermin Abla yapar.', 3);
    let n = 0; for (const [t, id, ne] of l) if (para.tamir(t, id, ne)) n++;
    if (!n) { S.carpma(0.05); return bildir('Paran yetmiyor.', 2.5); }
    S.para(); S.disli?.(0.5); bitti(n < l.length ? 'Paran bir kısmına yetti, onlar yapıldı.' : l.length > 1 ? 'Hepsi elden geçti, yepyeni oldu.' : l[0][2] === 'bakim' ? 'Tuzu yıkandı, yağlandı. Kolu su gibi dönüyor.' : 'Tamir oldu, eskisi gibi sağlam.');
  }
  // takılı takımda eksik ve yorgun ne varsa: [ad, fiyat, işi yapan]. İşi yapan, olmadıysa nedenini döndürür
  function eksikler() {
    const l = []; for (const t of ['kamis', 'makine']) { const id = takili(t), h = para.parca(t, id), ad = t === 'kamis' ? 'Kamış' : 'Makine'; if (h.d < 80 && para.tamirTl(t, id)) l.push([`${ad} tamiri`, para.tamirTl(t, id), () => (para.tamir(t, id) ? '' : 'Paran yetmiyor')]); if (t === 'makine' && h.b < 70 && para.bakimTl(id)) l.push(['Makine yıkama ve yağ', para.bakimTl(id), () => (para.tamir(t, id, 'bakim') ? '' : 'Paran yetmiyor')]); }
    { const id = takili('misina'), al = kapasite(takili('makine'), RAF.misina[2][id]); if (para.ipHal(id) < 60 || para.ipM(id) < Math.min(120, al * 0.8)) { const b = al < 150 ? 100 : 200; l.push([`${b} metre yeni ip`, para.ipFiyat(id, b), () => (tak('misina', id) ? para.ipAl(id, b) || (tak('misina', id), '') : nedenTakilmaz())]); } }
    for (const [t, ad] of [['igne', 'iğne'], ['kostek', 'köstek'], ['kursun', 'kurşun']]) { const id = takili(t); if (id == null || id === '' || (t !== 'kursun' && (!RAF[t]?.[2][id] || para.seviye < kilit(t, id))) || para.stok(t, id) >= (t === 'kursun' ? 3 : 6)) continue; l.push([`${STOK_PAKET[t]} ${t === 'kursun' ? `tane ${id} g ` : ''}${ad}`, para.stokFiyat(t, id), () => para.stokAl(t, id)]); }
    return l;
  }
  function tamamla() {
    if (!bagli()) return bildir('Dükkân iskelede: dönünce tamamlarsın.', 3);
    const l = eksikler(), top = l.reduce((n, x) => n + x[1], 0); if (!l.length) return ciz();
    sor('parca', [el('h3', { textContent: 'Takımını tamamla' }), el('p', { innerHTML: l.map((x) => `<span>${x[0]} <b>${tl(x[1])}</b></span>`).join('') }), el('p', { innerHTML: `<span>Toplam ${tl(top)}</span><span>Cüzdanın: ${tl(para.tl)}</span>` })], [['vazgec', 'kasa', 'Vazgeç', '', kapat], ['evet', 'para', para.tl >= top ? 'Hepsini yap' : 'Paran yettiği kadar', tl(Math.min(top, para.tl)), () => {
      let n = 0, neden = ''; for (const x of l) { const h = x[2](); if (h) neden ||= h; else n++; }
      if (!n) { S.carpma(0.05); return bildir(neden + '.', 2.5); }
      S.para(); S.disli?.(0.5); lafDe('aldi', { fiyat: top }); bitti(n < l.length ? `${n} iş yapıldı, ${l.length - n} iş kaldı: ${neden.toLocaleLowerCase('tr')}.` : 'Takımın eksiksiz, ava hazırsın.');
    }, 'buyuk']]);
  }
  function bakimSor({ t, id, h, tamir, yag }) {
    const ad = parcaAdi(t, id), d = [['vazgec', 'kasa', 'Vazgeç', '', kapat]];
    if (!tamir && !yag) return bildir(ad + ': bir şeyi yok, sapasağlam.', 2.5);
    if (yag) d.push(['yag', 'dalga', 'Yıka ve yağla', tl(yag), () => bakimYap([[t, id, 'bakim']]), tamir ? '' : 'buyuk']);
    if (tamir) d.push(['tamir', 'makara', 'Tamir et', tl(tamir), () => bakimYap([[t, id, 'tamir']]), yag ? '' : 'buyuk']);
    if (tamir && yag) d.push(['ikisi', 'evet', 'İkisi de', tl(tamir + yag), () => bakimYap([[t, id, 'bakim'], [t, id, 'tamir']]), 'buyuk']);
    sor('bakim', [parcaTuval(t, id), el('h3', { textContent: ad }), el('p', { innerHTML: `<span>${halAdi(h.d)}, %${Math.round(h.d)}</span>${t === 'makine' ? `<span>${bakimAdi(h.b)}, %${Math.round(h.b)}</span>` : ''}<span>Cüzdanın: ${tl(para.tl)}</span>` })], d);
  }
  const tekneResmi = (u) => { const [a, b] = u.renk ?? ['#27425c', '#7e2f25'], s = u === TEKNELER.surat; return `<svg viewBox="0 0 150 74" style="width:100%;height:74px"><rect y="58" width="150" height="16" fill="#1d6f86"/><path d="M8 ${s ? 42 : 30}Q12 60 26 62H132L142 40Q90 52 8 ${s ? 42 : 30}Z" fill="${a}"/><path d="M20 57L27 63H132L134 57Z" fill="${b}"/>${s ? '<path d="M52 45L66 30H92L100 46Z" fill="#eef3f4"/><path d="M56 44L67 32H78V45Z" fill="#24404f"/><rect x="134" y="30" width="8" height="24" rx="2" fill="#22272b"/>' : '<rect x="30" y="20" width="34" height="25" rx="2" fill="#f4efe2"/><rect x="34" y="24" width="12" height="9" fill="#24404f"/><rect x="49" y="24" width="11" height="9" fill="#24404f"/><rect x="26" y="16" width="42" height="5" rx="2" fill="' + a + '"/><path d="M84 46V8M84 10L122 42M84 10L66 16" stroke="#8a5a33" stroke-width="2.5" fill="none"/>'}${u === TEKNELER.lamba ? '<circle cx="84" cy="12" r="13" fill="#ffe08a66"/><circle cx="84" cy="12" r="5" fill="#ffe08a"/>' : ''}<path d="M0 60q9 -5 19 0t19 0 19 0 19 0 19 0 19 0 19 0 19 0" stroke="#bfe6ea" stroke-width="2" fill="none"/></svg>`; };
  function tekneSor(k) {
    const u = TEKNELER[k]; if (kira.k === k) return bildir(k === 'osman' ? 'Zaten Osman Kaptan’ın teknesindeyiz.' : 'Zaten bununla çıkıyoruz.', 2.5);
    if (para.seviye < u.sev) return bildir(`${u.ad}: seviye ${u.sev} olunca verirler.`, 3);
    const yeter = para.tl >= u.tl, olur = bagli() && yeter;
    sor('tekne', [el('div', { innerHTML: tekneResmi(u) }), el('h3', { textContent: u.ad }), el('p', { innerHTML: `<span>${u.not}</span>` }), el('p', { innerHTML: `<b>${u.tl ? tl(u.tl) : 'Bedava'}</b><span>Cüzdanın: ${tl(para.tl)}</span>` })], [['vazgec', 'dumen', 'Vazgeç', '', kapat], ['evet', 'para', !bagli() ? 'Tekne iskelede değişir' : !yeter ? `${tl(u.tl - para.tl)} daha gerek` : u.tl ? 'Kirala' : 'Buna geç', olur && u.tl ? tl(u.tl) : '', () => {
      if (!bagli()) return bildir('Tekne iskelede değişir: dönünce kiralarsın.', 3); if (u.tl && !para.harca(u.tl)) { S.carpma(0.05); return bildir('Paran yetmiyor.', 2.5); }
      kira.sec(k); S.para(); bitti(u.tl ? `${u.ad} 3 saatliğine bizim. Hayırlı olsun!` : 'Osman Kaptan’ın teknesine döndük.');
    }, olur ? 'buyuk' : '']]);
  }
  function ciz() {
    if (pen.hidden) return;
    const eski = document.activeElement?.dataset?.k, kay = kutu.querySelector('.ic')?.scrollTop ?? 0, tez = satabilir(), kucukT = dokun() ? '' : kol() ? ' (○)' : ' (Esc)';
    const sek = (m, s, y) => el('button', { className: mod === m ? 'on' : '', innerHTML: cizim(s) + y, onclick: () => { mod = m; if (m === 'al' && dk && !dk[3].includes(rafi)) rafi = dk[3][0]; S.secim(); ciz(); } }), dk = dukkan();
    const kapatD = el('button', { textContent: 'Kapat' + kucukT, onclick: kapat }); kapatD.dataset.k = 'kapat';
    pen.classList.toggle('yan', (yakin() === 'market' && mod === 'al') || mod === 'ocak');
    const bas = el('header', { innerHTML: cizim(dk ? dk[1] : 'kasa') + `<b>${dk ? dk[0] : mod === 'al' ? (rafi === 'yem' ? 'Yem' : rafi === 'giyim' ? 'Giyim' : rafi === 'market' ? 'Market' : 'Av dükkânı') : mod === 'tekne' ? 'Tekne kiralama' : mod === 'kahve' ? 'İşler' : 'Buzluk'}</b>` });
    if (dk) { if (dk[2].length > 1) for (const m of dk[2]) bas.append(m === 'sat' ? sek('sat', 'terazi', 'Sat') : m === 'al' ? sek('al', dk[0] === 'Balık hali' ? 'kutu' : 'kasa', dk[0] === 'Balık hali' ? 'Buz ve kasa' : 'Raflar') : m === 'fiyat' ? sek('fiyat', 'para', 'Fiyatlar') : m === 'ocak' ? sek('ocak', 'cay', 'Çay ve tost') : m === 'tekne' ? sek('tekne', 'dumen', 'Tekne kirala') : sek('kahve', 'evet', gorev.hazir ? `İşler (${gorev.hazir})` : 'İşler')); }
    else if (mod !== 'kahve' && mod !== 'tekne') bas.append(sek(tez ? 'sat' : 'kasa', tez ? 'terazi' : 'kasa', tez ? 'Sat' : `Balıklar<span class="say"> ${para.liste.length}</span>`), sek('esya', 'kutu', 'Eşyalar'));
    bas.append(el('span', { className: 'cuzdan', innerHTML: cizim('para') + tl(para.tl) }), kapatD);
    const ic = el('div', { className: 'ic' }), alt = el('footer');
    if (mod === 'al') {
      const cip = el('div', { className: 'cip' }); if (!dk || dk[3].length > 1) ic.append(cip);
      for (const [k, s, y] of [...Object.entries(RAF).map(([k, r]) => [k, r[1], r[0]]), ['kursun', 'kursun', 'Kurşun'], ['yem', 'balik', 'Yem'], ['bakim', 'makara', 'Bakım'], ['market', 'kasa', 'Market'], ['saklama', 'kutu', 'Saklama'], ['alet', 'makara', 'Aletler'], ['giyim', 'kisi', 'Giyim']].filter(([k]) => !dk || dk[3].includes(k))) { const b = el('button', { className: rafi === k ? 'on' : '', innerHTML: cizim(s) + y, onclick: () => { rafi = k; S.secim(); ciz(); } }); b.dataset.k = 'r' + k; cip.append(b); }
      if ((RAF[rafi] || ['yem', 'kursun', 'bakim'].includes(rafi)) && bagli()) { const l = eksikler(); if (l.length) { const top = l.reduce((n, x) => n + x[1], 0), b = el('button', { className: 'urun es', innerHTML: `${cizim('evet')}<b>Takımını tamamla</b><small>${l.map((x) => x[0]).join(', ')}</small><span class="tl">${tl(top)}</span>`, onclick: tamamla }); b.style.cssText = 'grid-column:1/-1;display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:4px 14px;min-height:0;text-align:left'; b.dataset.k = 'tamamla'; ic.append(b); } }
      if (rafi === 'giyim') (kabin ??= giyimKur({ el, ciz, sor, bitti: (m) => { lafDe('aldi'); bitti(m); }, bildir, bagli, S, kapat })).ciz(ic); else kabin?.kapat();
      if (rafi === 'yem') {
        const sec = el('div', { className: 'cip alt yemSec' }), grup = (l, on, k0, f) => { const g = el('div'); l.forEach((ad, i) => { const b = el('button', { className: i === on ? 'on' : '', textContent: ad, onclick: () => { f(i); S.secim(); ciz(); } }); b.dataset.k = k0 + i; g.append(b); }); sec.append(g); };
        grup(['Olta yemi', 'Yemleme'], yKova, 'yk', (i) => (yKova = i)); if (!yKova) { grup(YEM_BOY, yBoy, 'yb', (i) => (yBoy = i)); grup(YEM_TAZE.map((t) => t[0]), yTaze, 'yt', (i) => (yTaze = i)); } ic.append(sec);
        if (yKova) for (const [k, m] of Object.entries(KOVA)) { // yemleme yemi kiloyla satılır, en az yarım kilo
          const n = Math.min(4, Math.floor(yemYer())), f = Math.round(n * 0.125 * m.tl), var_ = yemStok()[k], b = el('button', { className: 'urun yemr', innerHTML: `${cizim('kova')}<b>${m.ad}</b><span class="tl">${n ? tl(f) + `<small> · ${n * 125} gram</small>` : 'Kovan dolu'}</span><small>${m.not}</small><span class="rozet">Kilosu ${tl(m.tl)}</span>${var_ ? `<span class="rozet sv">Kovanda ${kgYaz(var_ * 0.125)}</span>` : ''}`, onclick: () => {
            if (!bagli()) return bildir('Yemci iskelede: dönünce doldurursun.', 2.5); if (!n) return bildir('Kovan dolu.', 2);
            if (!para.harca(f)) { S.carpma(0.05); return bildir(`${tl(f - para.tl)} daha gerek.`, 2.5); }
            yemYap(n, k); S.para(); bildir(`${n * 125} gram ${m.ad.toLocaleLowerCase('tr')} kovana kondu.`, 2.5); ciz();
          } });
          b.dataset.k = 'yv' + k; b.setAttribute('aria-disabled', !n || para.tl < f); ic.append(b);
        }
      }
      if (rafi === 'yem' && !yKova) for (const [k, u] of Object.entries(YEM_PAKET)) { if (kapali('yem', k)) continue;
        const fiyat = yemFiyat(k, yBoy, yTaze);
        const b = el('button', { className: 'urun yemr', innerHTML: `${simge(k)}<b>${YEMLER[k].replace(/ \(.*/, '')}</b><span class="tl">${tl(fiyat)}<small> · ${u.adet} adet${u.gr ? ` (${Math.round(u.adet * u.gr * [0.7, 1, 1.5][yBoy])} g)` : ''}</small></span><small>${u.not}</small>${para.yem(k) ? `<span class="rozet sv">Sende ${para.yem(k)}${u.sahte ? '' : ` · ${tazeAd(para.yemTaze(k))}`}</span>` : ''}`, onclick: () => yemAl(k) });
        b.dataset.k = 'y' + k; b.setAttribute('aria-disabled', para.tl < fiyat); ic.append(b);
      }
      if (rafi === 'kursun') for (const g of KURSUNLAR) {
        const n = para.stok('kursun', g), f = para.stokFiyat('kursun', g), b = el('button', { className: 'urun', innerHTML: `${cizim('kursun')}<b>${g} g</b><span class="tl">5 tane · ${tl(f)}</span><small>${g < 50 ? 'Sığ ve durgun su' : g < 110 ? 'Orta derinlik, akıntı' : 'Derin su, sert akıntı'}</small><span class="rozet${n ? ' sv' : ' kk'}">Çantanda ${n}</span>`, onclick: () => stokSor('kursun', g) });
        b.dataset.k = 'g' + g; b.setAttribute('aria-disabled', para.tl < f); ic.append(b);
      }
      if (rafi === 'bakim') {
        const l = bakimlar().sort((a, b) => (takili(b.t) === b.id) - (takili(a.t) === a.id) || a.h.d - b.h.d), is = l.flatMap((x) => [x.yag && [x.t, x.id, 'bakim'], x.tamir && [x.t, x.id, 'tamir']]).filter(Boolean), top = l.reduce((n, x) => n + x.yag + x.tamir, 0);
        ic.append(el('h4', { textContent: 'Kırılmadan tamir ettir: kırılan parça çöp olur. Makine yağsız kalırsa tutukluk yapar.' }));
        for (const x of l) {
          const c = (a, v, y) => `<span>${a}</span><i style="--w:${Math.max(4, Math.round(v))}%;--r:${halRenk(v)}"></i><span>%${Math.round(v)}</span>`, f = x.tamir + x.yag;
          const b = el('button', { className: 'urun raf bkm', onclick: () => bakimSor(x) });
          b.append(parcaTuval(x.t, x.id), el('b', { textContent: parcaAdi(x.t, x.id) }), el('small', { textContent: halAdi(x.h.d) + (x.t === 'makine' ? ' · ' + bakimAdi(x.h.b) : '') }), el('span', { className: 'kn', innerHTML: c('Sağlamlık', x.h.d) + (x.t === 'makine' ? c('Yağ', x.h.b) : '') }), el('span', { className: f ? 'tl' : 'rozet sv', textContent: f ? tl(f) : takili(x.t) === x.id ? 'Takılı, sağlam' : 'Sağlam' }));
          b.dataset.k = 'k' + x.t + x.id; ic.append(b);
        }
        if (is.length > 1) { const b = el('button', { className: 'urun', innerHTML: `${cizim('makara')}<b>Hepsini elden geçir</b><span class="tl">${tl(top)}</span><small>${is.length} iş: yıkama, yağlama, tamir</small>`, onclick: () => bakimYap(is) }); b.dataset.k = 'khepsi'; b.setAttribute('aria-disabled', para.tl < top); ic.append(b); }
      }
      if (BOLME[rafi]) { // raf içi bölmeler
        const sec = el('div', { className: 'cip alt' }), b0 = bolme[rafi] ?? -1;
        [['Hepsi'], ...BOLME[rafi]].forEach(([ad], i) => { const b = el('button', { className: i - 1 === b0 ? 'on' : '', textContent: ad, onclick: () => { bolme[rafi] = i - 1; S.secim(); ciz(); } }); b.dataset.k = 'bl' + i; sec.append(b); }); ic.append(sec);
      }
      if (RAF[rafi]) for (const id of raf(rafi).filter((id) => BOLME[rafi]?.[bolme[rafi]]?.[1](RAF[rafi][2][id]) ?? true)) {
        const var_ = para.sahip(rafi, id), on = takili(rafi) === id, f = para.takimFiyat(rafi, id), b = el('button', { className: 'urun raf' + (on ? ' on' : '') + (var_ || para.seviye >= kilit(rafi, id) ? '' : ' kilitli'), onclick: () => parcaSor(rafi, id) });
        b.append(parcaTuval(rafi, id), el('small', { textContent: turu(rafi, id) }), el('b', { textContent: parcaAdi(rafi, id) }), el('span', { className: 'kn', innerHTML: kunye(rafi, id, var_ && rafi === 'misina' ? Math.min(para.ipM(id), kapasite(takili('makine'), RAF.misina[2][id])) : 0).map(([a, o, y]) => `<span>${a}</span><i style="--w:${Math.round(Math.max(0.06, Math.min(1, o)) * 100)}%"></i><span>${y}</span>`).join('') }), el('span', { className: var_ ? 'rozet sv' : 'tl', textContent: on ? (rafi === 'misina' ? 'Takılı · yeni ip sardır' : STOK_PAKET[rafi] ? `Takılı · ${para.stok(rafi, id)} tane` : 'Takılı') : var_ && STOK_PAKET[rafi] ? `Çantanda ${para.stok(rafi, id)} tane` : var_ ? 'Sende, takmak için seç' : para.seviye < kilit(rafi, id) ? `Seviye ${kilit(rafi, id)}` : rafi === 'misina' ? `100 m · ${tl(para.ipFiyat(id, 100))}` : STOK_PAKET[rafi] ? `${STOK_PAKET[rafi]} tane · ${tl(f)}` : tl(f) }));
        b.dataset.k = 'p' + id; b.setAttribute('aria-disabled', !var_ && para.tl < f); ic.append(b);
      }
    }
    if (mod === 'al' && rafi === 'market') {
      ic.append(el('div', { className: 'cip alt', innerHTML: `<span>${tokAd(para.tok)} · %${Math.round(para.tok)} · Buzdolabında ${para.yemekSay()} / ${DOLAP_EN}</span>` }));
      { const c = el('div', { className: 'cip alt' }), b0 = bolme.market ?? 0; YEMEK_KAT.forEach(([ad], i) => { const b = el('button', { className: i === b0 ? 'on' : '', textContent: ad, onclick: () => { bolme.market = i; S.secim(); ciz(); } }); b.dataset.k = 'bl' + i; c.append(b); }); ic.append(c); }
      for (const [k, u] of Object.entries(YEMEK)) { if (u.kat !== (bolme.market ?? 0)) continue;
        const n = para.yemekVar(k), b = el('button', { className: 'urun', innerHTML: `${paketCiz(k)}<b>${tamAdi(k)}</b><span class="tl">${tl(u.tl)}</span><small>${u.not}${u.rahat ? '' : ` · +%${u.tok}`}</small>${n ? `<span class="rozet sv">Dolapta ${n}</span>` : ''}`, onclick: () => {
          if (!bagli()) return bildir('Market iskelede: dönünce alırsın.', 2.5);
          const h = para.yemekAl(k); if (h) { S.carpma(0.05); return bildir(h + '.', 2.5); } S.para(); if (yakin() === 'market') { lafDe('aldi', { ne: tamAdi(k) }); bakkalIste(k, u.kap, paketCiz(k)); } bildir(`${tamAdi(k)} alındı, teknedeki buzdolabına konacak.`, 2.5); ciz();
        } });
        b.dataset.k = 'm' + k; b.setAttribute('aria-disabled', para.tl < u.tl); ic.append(b);
      }
    }
    if (mod !== 'al') kabin?.kapat();
    if (mod === 'al') { if (rafi === 'saklama') for (const [k, u] of Object.entries(URUN)) {
      const var_ = k !== 'buz' && para[k], b = el('button', { className: 'urun', innerHTML: `${cizim(u.simge)}<b>${u.ad}</b><span class="tl">${var_ ? 'Sende var' : tl(u.tl)}</span><small>${u.not}</small>${k === 'buz' ? `<small>Elinde ${para.torba} torba${para.buz > 0 ? `, buzlukta ${Math.ceil(para.buz * 10)} dk` : ''}</small>` : ''}`, onclick: () => al(k) });
      b.setAttribute('aria-disabled', !!var_ || para.tl < u.tl); b.dataset.k = k; ic.append(b);
    } if (rafi === 'alet' || rafi === 'saklama') for (const [k, u] of Object.entries(ALET)) {
      if (!!u.kutu !== (rafi === 'saklama')) continue;
      const var_ = para.sahip('alet', k), kl = kilit('alet', k), acik = var_ || para.seviye >= kl, f = para.takimFiyat('alet', k);
      const b = el('button', { className: 'urun' + (acik ? '' : ' kilitli'), innerHTML: `${cizim(u.simge)}<b>${u.ad}</b><span class="tl">${var_ ? 'Sende var' : acik ? tl(f) : `Seviye ${kl}`}</span><small>${u.not}</small>`, onclick: () => aletAl(k) });
      b.setAttribute('aria-disabled', var_ || !acik || para.tl < f); b.dataset.k = k; ic.append(b);
    } } else if (mod === 'fiyat') {
      ic.append(el('h4', { textContent: 'Bugünkü tezgâh fiyatı · taze, orta boy, kilosu. İri balık daha çok eder, bayatı düşer.' + (bulten() ? ` Günlük oynama İzmir halinin ${bulten()} bülteninden.` : '') }));
      for (const f of [...CESITLER].sort((a, b) => kiloFiyati(b) - kiloFiyati(a))) {
        const c = el('canvas', { width: 220, height: 92 }), o = gunlukOran(f.t); balikCiz(c.getContext('2d'), TURLER[f.t], 118, 44, 158, {});
        const b = el('button', { className: 'bal', onclick: () => bildir(yasak(f) ? `${f.ad}: boyu küçük, hal almaz.` : `${f.ad}: kilosu ${tl(kiloFiyati(f))}.`, 2.5) }, c, el('b', { textContent: f.ad }), el('div', { className: 'sat', innerHTML: yasak(f) ? '<span class="rozet kk">Alınmaz: boyu küçük</span>' : `<b class="tl">${tl(kiloFiyati(f))}<small>/kg</small></b><span class="rozet${f.c ? ' kk' : ''}">${f.c ? 'Kültür' : 'Deniz'}</span><small>${o > 1.03 ? '▲' : o < 0.97 ? '▼' : ''}</small>` }));
        b.dataset.k = 'f' + f.ad; ic.append(b);
      }
    } else if (mod === 'tekne') {
      ic.append(el('h4', { textContent: 'Hangi tekneyle çıkalım? Seçim bütün oda için geçerli, kira 3 saat.' }));
      { const h = Math.round(hasar.d), b = el('button', { className: 'urun es', innerHTML: `${cizim('dumen')}<b>Teknenin durumu: %${h}</b><small>${h >= 100 ? 'Bordası sağlam, boyası temiz.' : hasar.tamirde ? 'Usta çalışıyor.' : `Bordada ${hasar.iz} iz var. Ücretini çarpan ödedi.`}</small><span class="tl">${h >= 100 ? 'Sağlam' : hasar.tamirde ? 'Tamirde' : 'Tamir ettir'}</span>`, onclick: () => { const n = hasar.tamirEt(); if (n) return bildir(n, 2.5); S.secim(); bildir('Usta işe başladı.', 2.5); ciz(); } }); b.dataset.k = 'tamirT'; b.setAttribute('aria-disabled', h >= 100 || hasar.tamirde); ic.append(b); }
      for (const [k, u] of Object.entries(TEKNELER)) {
        const on = kira.k === k, kl = para.seviye < u.sev, cub = (a, o) => `<span>${a}</span><i style="--w:${Math.round(Math.min(1, o) * 100)}%"></i><span></span>`;
        const b = el('button', { className: 'urun raf tkn' + (on ? ' on' : '') + (kl ? ' kilitli' : ''), innerHTML: `${tekneResmi(u)}<b>${u.ad}</b><span class="kn">${cub('Hız', u.hiz / 1.55)}${cub('Denge', 0.5 / u.sal)}${cub('Sessizlik', 0.7 / u.ses * 0.85)}</span><small>＋ ${u.arti}<br>－ ${u.eksi}</small><span class="${on ? 'rozet sv' : 'tl'}">${on ? (kira.kalan ? `Sende · ${Math.ceil(kira.kalan / 60000)} dk` : 'Bununla çıkıyoruz') : kl ? `Seviye ${u.sev}` : u.tl ? tl(u.tl) : 'Bedava'}</span>`, onclick: () => tekneSor(k) });
        b.dataset.k = 't' + k; b.setAttribute('aria-disabled', !on && (kl || para.tl < u.tl)); ic.append(b);
      }
    } else if (mod === 'ocak') {
      ic.append(el('h4', { textContent: `${tokAd(para.tok)} · %${Math.round(para.tok)}` }));
      { const c = el('button', { className: 'urun es' + (gorev.cay ? ' on' : ''), innerHTML: `${CAY}<b>Çay iç</b><small>Bugünkü ilk 3 balığın puanı yüzde 20 fazla</small><span class="tl">${gorev.cay ? `${gorev.cay} balık kaldı` : tl(5)}</span>`, onclick: () => { if (gorev.cay) return bildir('Çayın bitmedi daha.', 2.5); if (!para.harca(5)) return bildir('Paran yetmiyor.', 2.5); gorev.cay = 3; S.para(); S.cay?.(); lafDe('cay'); ciz(); bildir('Afiyet olsun. Elin ısındı, keyfin yerinde.', 3); } }); c.dataset.k = 'cay'; ic.append(c);
        for (const [k, u] of Object.entries(IKRAM)) { const b = el('button', { className: 'urun', innerHTML: `${ikramCiz(k)}<b>${u.ad}</b><small>${u.not}${u.rahat ? '' : ` · +%${u.tok}`}</small><span class="tl">${tl(u.tl)}</span>`, onclick: () => { if (!u.rahat && u.tok > 2 && para.tok + u.tok > TOK.en) return bildir('Karnın almıyor. Bir soda iç, biraz otur.', 2.5); if (!para.harca(u.tl)) return bildir('Paran yetmiyor.', 2.5); para.doy(u.rahat && para.tok > 100 ? -Math.min(u.rahat, para.tok - 90) : u.tok); S.para(); if (u.kap === 'tabak') S.carpma(0.03); else S.cay?.(); lafDe(u.kap === 'tabak' ? 'yemek' : 'icecek'); ciz(); bildir(`${u.ad}: afiyet olsun. ${tokAd(para.tok)}, %${Math.round(para.tok)}.`, 3); } }); b.dataset.k = 'k' + k; b.setAttribute('aria-disabled', para.tl < u.tl); ic.append(b); } }
    } else if (mod === 'kahve') {
      { const g = gorev.gunun, ad = isYazi(g)[0], b = el('button', { className: 'urun es isk' + (g.tamam ? ' on' : ''), innerHTML: `${cizim('gunes')}<b>${ad}</b><span class="cub" style="--w:${Math.round(Math.min(1, g.y / g.n) * 100)}%;--r:${g.tamam ? '#4cc777' : '#f2cf4a'}"><i></i></span><small>${g.k === 'sat' ? `${tl(g.y)} / ${tl(g.n)}` : `${g.y} / ${g.n}`} · Bugün herkese aynı iş</small><span class="tl">${g.tamam ? 'Tamam, yarın yenisi gelir' : `${tl(g.tl)} + ${g.xp} puan`}</span>`, onclick: () => bildir(g.tamam ? 'Bugünkü işi bitirdin. Yarın yenisi gelir.' : `${ad}. Bitince ödülü kendiliğinden gelir.`, 3.5) }); b.dataset.k = 'gunun'; ic.append(el('h4', { textContent: 'Günün avı' }), b); }
      ic.append(el('h4', { textContent: `Osman Kaptan'ın işleri · bitirdiğin: ${gorev.biten}` }));
      gorev.liste.forEach((g, i) => {
        const [ad, not] = isYazi(g), bitti = g.y >= g.n, t = isBalik(g), say = g.k === 'sat' ? `${tl(g.y)} / ${tl(g.n)}` : `${g.y} / ${g.n}`;
        const b = el('button', { className: 'urun es isk' + (bitti ? ' on' : ''), innerHTML: `${t ? '' : cizim({ iri: 'balik', sat: 'para', kesif: 'dumen', cesit: 'kasa', gece: 'gunes', pati: 'pati' }[g.k])}<b>${ad}</b><span class="cub" style="--w:${Math.round(Math.min(1, g.y / g.n) * 100)}%;--r:${bitti ? '#4cc777' : '#f2cf4a'}"><i></i></span><small>${say} · ${not}</small><span class="tl">${bitti ? 'Ödülü al: ' : ''}${tl(g.tl)} + ${g.xp} puan</span>`, onclick: () => {
          if (!bitti) return sor('is', [el('h3', { textContent: ad }), el('p', { textContent: not })], [['kalsin', 'evet', 'Bu iş kalsın', '', kapat], ['degis', 'carpi', 'Başka iş ver', '', () => { gorev.degis(i); fis = null; S.secim(); ciz(); }]]);
          const o = gorev.odul(i); if (!o) return; S.para(); lafDe('odul'); ciz(); bildir(`${tl(o.tl)} ve ${o.xp} puan senin.${o.seviye ? ` Seviye ${o.seviye} oldun!` : ''}`, 4);
        } });
        if (t) { const c = el('canvas', { width: 240, height: 84 }); balikCiz(c.getContext('2d'), TURLER[t], 126, 42, 180, {}); c.style.cssText = 'width:100%;height:auto;max-height:84px;object-fit:contain'; b.prepend(c); }
        b.dataset.k = 'i' + i; ic.append(b);
      });
      ic.append(el('h4', { textContent: `Gezi defteri · ${gezi.say} / ${gezi.toplam} damga` }));
      { const s = el('div', { className: 'gezi' }); for (const d of DAMGALAR) { const an = gezi.var(d), b = el('button', { className: an ? 'dam var' : 'dam', innerHTML: `${damgaCiz(d, an)}<b>${d.ad}</b><small>${an ? (d.mera && d.tur !== 'kale' && d.tur !== 'tapinak' && d.yer.split(' ')[0] !== d.ad ? d.yer.split(' ')[0] + ' · ' : '') + new Date(an).toLocaleDateString('tr', { day: 'numeric', month: 'short' }) : d.yer}</small>`, onclick: () => bildir(an ? soz(d) : d.mera ? `${d.yer} merasında yanına yanaş, damgasını al.` : `${d.ad} görünce damgası basılır. ${d.yer}.`, an ? 8 : 4) }); b.dataset.k = 'z' + d.no; s.append(b); } ic.append(s); }
      ic.append(el('h4', { textContent: `Meraların babaları · ${baba.say} / ${baba.toplam}` }));
      for (const [m, b] of Object.entries(BABALAR)) {
        const k = baba.al(m), tuttu = k?.n > 0, c = el('canvas', { width: 240, height: 84 }), mAd = MERALAR[m].ad.split(' · ')[0];
        balikCiz(c.getContext('2d'), TURLER[b.tur], 126, 42, 180, {}); c.style.cssText = 'width:100%;height:auto;max-height:84px;object-fit:contain;' + (tuttu ? '' : 'filter:brightness(0);opacity:.42');
        const d = el('button', { className: 'urun baba' + (tuttu ? ' on' : ''), innerHTML: `<b>${b.ad}</b><small>${mAd} · ${b.nokta}<br>${tuttu ? `${b.kilo.toLocaleString('tr')} kg · ${k.n} kez tuttun` : k?.kac ? `${k.kac} kez kaçtı` : TURLER[b.tur].ad + ', ' + b.ne}</small>`, onclick: () => bildir(`${b.soz} En sevdiği ${b.yem}.`, 9) });
        d.prepend(c); d.dataset.k = 'b' + m; ic.append(d);
      }
      ic.append(el('h4', { textContent: 'Kaptanın defteri' }));
      for (const [s, ad, yazi] of DEFTER) { const ac2 = para.seviye >= s, d = el('button', { className: 'urun sayfa' + (ac2 ? '' : ' yok'), innerHTML: `<b>${ac2 ? ad : 'Kapalı sayfa'}</b><small>${ac2 ? yazi : `Seviye ${s} olunca anlatır.`}</small>`, onclick: () => bildir(ac2 ? ad : `Seviye ${s} olunca anlatır.`, 2) }); d.dataset.k = 'd' + s; ic.append(d); if (!ac2) break; }
      gorev.okundu();
    } else if (mod === 'esya') {
      const yuk = para.yuk(), kart = (k, s, ad, deger, not, oran, renk, yok, is) => {
        const b = el('button', { className: 'urun es' + (yok ? ' yok' : ''), innerHTML: `${cizim(s)}<b>${ad}</b><span class="tl">${deger}</span>${oran == null ? '' : `<span class="cub" style="--w:${Math.round(Math.min(1, oran) * 100)}%;--r:${renk}"><i></i></span>`}<small>${not}</small>`, onclick: is ?? (() => bildir(yok ? 'Balık halinde satılır.' : ad + ' sende.', 2)) });
        b.dataset.k = 'e' + k; ic.append(b);
      };
      const saklama = (k, var_, not, is) => kart(k, YER[k].simge, YER[k].ad, var_ ? `${kgYaz(yuk[k] ?? 0)} / ${YER[k].kg} kg` : 'Yok', var_ ? not : `Yok`, var_ ? (yuk[k] ?? 0) / YER[k].kg : null, '#4cc777', !var_, is);
      ic.append(el('h4', { textContent: 'Balık saklama' }));
      saklama('kova', true, (para.kutular.length > 1 ? `${para.kutular.length} kutu · ` : '') + kovaHal() + (para.torba ? ` · ${para.torba} torba buzun var` : ''), kutuSor);
      saklama('sukova', true, 'Kıçta, balık masasının altında. Buzluk dolunca');
      saklama('poset', true, 'Yanında taşırsın. Balığı seç, poşete koy');
      const s = para.seviye; ic.append(el('h4', { textContent: 'Ustalık' })); kart('sv', 'kupa', `Seviye ${s} · ${unvan(s)}`, `${para.x} / ${esik(s + 1)}`, 'Balık tuttukça artar; mağazada yeni ürün açar, kaptan harçlık verir', doluluk(para.x), '#f0874f', false);
      { const t = para.tok, n = para.yemekSay(); ic.append(el('h4', { textContent: 'Karnın' })); kart('tok', 'kisi', tokAd(t), `%${Math.round(t)}`, `İyi aralık %${TOK.ac} ile %${TOK.fazla} · Buzdolabında ${n} parça, kamarada`, t / TOK.en, tokRenk(t), false, () => bildir(n ? 'Kamaradaki buzdolabına bak, oradan ye.' : 'Marketten bir şeyler al ya da mangalda balık pişir.', 3)); }
      ic.append(el('h4', { textContent: 'Yem ve takım' }));
      for (const k of para.yemVar()) { const s = para.yemTaze(k), sh = YEM_PAKET[k].sahte; kart('y' + k, 'igne', YEMLER[k].replace(/ \(.*/, ''), sh ? `${para.yem(k)} adet` : para.yemBoy(k).map(([n], i) => n && `${n} ${YEM_BOY[i].toLocaleLowerCase('tr')}`).filter(Boolean).join(', '), sh ? YEM_PAKET[k].not : `Tazelik %${Math.round(s)} · ${tazeAd(s)}`, sh ? null : s / 100, sh ? '' : SAGLIK_RENK[saglikDuzey(s)], false); }
      for (const e of esya()) kart(e.k, e.s, e.ad, e.deger, e.not, e.oran, '#f0874f', false, e.takim ? () => { kapat(); takimAc(); } : null);
    } else {
      const yer = para.yerler(), sirali = para.liste.map((f, i) => [f, yer[i]]).sort((a, b) => deger(b[0]) - deger(a[0]));
      for (const [f, y] of sirali) {
        const taze = f.s >= 30, c = el('canvas', { width: 150, height: 62 }), o = gunlukOran(f.t); balikCiz(c.getContext('2d'), TURLER[f.t], 81, 30, 107, {});
        const b = el('button', { className: 'bal sira' + (taze ? '' : ' yok'), onclick: () => balikSor([f]) });
        b.dataset.k = f.no;
        b.append(c, el('span', { innerHTML: `<b>${tamAd(f)}</b><small>${!taze ? 'Bayat: yem olur' : kucuk(f) ? (yasak(f) ? 'Boyu küçük: hal almaz' : 'Tavalık: 1 kilo olunca alınır') : tez ? '' : YER[y].ad}</small>` }), el('span', { textContent: kgYaz(f.kg) }), el('span', { innerHTML: saglikHTML(f.s) }),
          el('span', { innerHTML: kucuk(f) ? '–' : `${tl(alisKilo(f))}<small>${o > 1.03 ? '▲' : o < 0.97 ? '▼' : ''}</small>` }), el('b', { className: 'tl', textContent: kucuk(f) ? '–' : tl(deger(f)) }));
        ic.append(b);
      }
      if (sirali.length) ic.prepend(el('div', { className: 'sira bas2', innerHTML: '<span></span><span>Balık</span><span>Kilo</span><span>Tazelik</span><span>TL/kg</span><span>Tutar</span>' }));
      if (!sirali.length) ic.append(el('div', { className: 'bos', innerHTML: cizim('kasa') + (tez ? 'Satacak balığın yok' : 'Henüz balık yok') }));
      const l = para.liste, ufak = l.filter(yasak);
      if (ufak.length && mod !== 'al') { const b = el('button', { innerHTML: cizim('pati') + `Boyu küçük ${ufak.length} balık`, onclick: () => balikSor(ufak) }); b.dataset.k = 'ufak'; b.style.marginRight = 'auto'; alt.append(b); }
      if (l.length && !tez && mod !== 'al') { const disari = l.filter((x) => !para.posette(x.no)), hep = !disari.length, b = el('button', { innerHTML: cizim('canta') + (hep ? 'Poşeti boşalt' : l.length > 1 ? 'Hepsini poşete koy' : 'Poşete koy'), onclick: () => { const n = posetOlur(); if (n) return bildir(n, 2.5); if (hep) { para.posettenAl(l.map((x) => x.no)); bildir('Balıklar buzluğa döndü.', 2.5); } else { const k = para.poseteKoy(disari.map((x) => x.no)); bildir(!k ? 'Poşet dolu: 5 kilo alır.' : k < disari.length ? `${k} balık poşete girdi, gerisi buzlukta.` : 'Balıkları poşete koydun.', 3); } ciz(); } }); b.dataset.k = 'poset'; if (!ufak.length) b.style.marginRight = 'auto'; alt.append(b); }
      const mz = tez && l.filter(mezatlik).sort((a, b) => deger(b) - deger(a))[0]; if (mz) { const b = el('button', { innerHTML: cizim('terazi') + 'Mezat', onclick: () => mezatSor(mz) }); b.dataset.k = 'mezat'; alt.append(b); }
      if (tez && l.some((x) => !kucuk(x))) { const b = el('button', { className: 'buyuk', innerHTML: cizim('para') + `Hepsini sat · ${tl(para.toplamTl())}`, onclick: hepsiSor }); b.dataset.k = 'hepsi'; alt.append(b); }
      else if (l.length) alt.append(...(dokun() ? [] : [el('small', { textContent: bagli() ? 'Satmak için rıhtımdaki balık tezgâhına git.' : 'Satmak için iskeleye dön, balık tezgâhına git.' })]), el('b', { textContent: `${l.length} balık · ${kgYaz(para.toplamKg())} · ${tl(para.toplamTl())}` }));
    }
    kutu.replaceChildren(bas, ...(laf && laf.kim === yerK() ? [el('div', { className: 'esnaf' }, Object.assign(el('i', { textContent: laf.harf }), { style: `background:${laf.renk}` }), el('p', {}, el('b', { textContent: laf.ad }), laf.soz))] : []), ic, alt);
    if (fis?.mezat) { for (const b of kutu.querySelectorAll('button')) b.disabled = true; const f = el('div', { className: 'fis' }, fis.mezat.kok); f.dataset.a = 'mezat'; kutu.append(f); return kutu.querySelector('[data-k=mov]').focus(); }
    if (fis?.sor) {
      const k = el('div', { className: 'sor' }), dug = el('div', { className: 'dug' }); k.append(...fis.ust, dug);
      for (const [a, s, y, sag, is, cls] of fis.dugmeler) { const b = el('button', { className: cls ?? '', innerHTML: cizim(s) + `<span>${y}</span>${sag ? `<small>${sag}</small>` : ''}`, onclick: () => { if (performance.now() - sorAn > 280) is(); } }); b.dataset.k = 'q' + a; dug.append(b); }
      for (const b of kutu.querySelectorAll('button')) b.disabled = true;
      const f = el('div', { className: 'fis' }, k); f.dataset.a = fis.sor; kutu.append(f); return dug.firstChild.focus();
    }
    if (fis) {
      const k = el('div', { className: 'kagit', innerHTML: `<h3>BALIK HALİ</h3><p>${fis.kim ? 'Mezat fişi · ' + fis.kim : 'Satış fişi'}</p><ul>${fis.fis.map((f) => `<li><span>${f.ad}<br><small>${kgYaz(f.kg)} · %${Math.round(f.s)}</small></span><b>${tl(f.tl)}</b></li>`).join('')}</ul><div class="top"><span>TOPLAM</span><span>${tl(fis.toplam)}</span></div>` });
      const t = el('button', { textContent: 'Tamam', onclick: kapat }); t.dataset.k = 'tamam'; k.append(t);
      for (const b of kutu.querySelectorAll('button')) b.disabled = true;
      kutu.append(el('div', { className: 'fis' }, k)); return t.focus();
    }
    kutu.querySelector('.ic').scrollTop = kay;
    const cp = kutu.querySelector('.cip'), sc = cp?.querySelector('.on'); if (sc && cp.scrollWidth > cp.clientWidth) cp.scrollLeft = sc.offsetLeft - cp.offsetLeft - (cp.clientWidth - sc.offsetWidth) / 2; // seçili raf görünür kalsın
    (kutu.querySelector(`[data-k="${eski}"]`) ?? kutu.querySelector('.ic button') ?? kapatD).focus({ preventScroll: true });
  }
  pen.addEventListener('click', (e) => { if (e.target === pen) kapat(); });
  addEventListener('keydown', (e) => { if (pen.hidden) return; if (e.code === 'Escape' || (e.code === 'KeyI' && !e.repeat)) { e.preventDefault(); e.stopImmediatePropagation(); kapat(); } else if (e.code.startsWith('Arrow')) { e.preventDefault(); gez(e.code); } }, true);
  let komsu = null; import('./kolarayuz.js').then((m) => { komsu = m.komsu; });
  function gez(k) { const o = [...pen.querySelectorAll('button')].filter((b) => !b.disabled), a = o.includes(document.activeElement) ? document.activeElement : o[0]; komsu?.(o, a, k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0, k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0)?.focus(); }
  para.dinle(() => { if (!pen.hidden && !fis) ciz(); });

  // sol üstteki şerit: cüzdan, kasa, saklama yeri, buz, iskele oku
  function seritCiz() {
    const y = para.yer(), n = para.liste.length, ok = sefer().ok(), buz = para.buz > 0, D = YER[y];
    const h = `<button data-a="2" class="sv" style="--w:${Math.round(doluluk(para.x) * 100)}%"><i class="sv0" data-s="${para.seviye}"></i><small>${unvan(para.seviye)}</small></button><button data-a="1">${cizim('para')}${tl(para.tl)}</button><button data-a="1">${cizim('balik')}${n}<small>balık${n ? ' · ' + kgYaz(para.toplamKg()) : ''}</small></button>`
      + (n ? `<span class="c ek ${y === 'guverte' ? 'sicak' : 'soguk'}">${cizim(D.simge)}<small>▼ %${String(para.kayip(y)).replace('.', ',')}/sa</small></span>` : '') + (buz || para.su > 0 ? `<span class="c ek soguk">${cizim(buz ? 'buz' : 'dalga')}<small>${Math.ceil((buz ? para.buz : para.su) * 10)} dk</small></span>` : '')
      + (para.tok < TOK.ac || para.tok > TOK.fazla ? `<span class="c ek" style="color:${tokRenk(para.tok)}">${cizim('kisi')}<small>${tokAd(para.tok)}</small></span>` : '')
      + (ok ? `<span class="c ok ${ok.kiyiya && !sefer().suruyor ? 'ek' : ''}">${cizim(ok.kiyiya ? 'capa' : 'olta')}<small>${ok.m < 1000 ? Math.round(ok.m / 5) * 5 + ' m' : (ok.m / 1000).toFixed(1) + ' km'}</small><span class="yon" style="display:flex">${cizim('yukari')}</span></span>` : '');
    if (h !== seritSon) { serit.innerHTML = seritSon = h; }
    if (ok) serit.querySelector('.yon').style.transform = `rotate(${(-(ok.aci - bakis.yaw)).toFixed(2)}rad)`;
  }
  serit.addEventListener('click', (e) => { if (e.target.closest('button')) { if (dokun() && !genis) { genis = 1; serit.classList.add('genis'); setTimeout(() => { genis = 0; serit.classList.remove('genis'); }, 6000); } yerinde(); } });
  addEventListener('keydown', (e) => { if (e.code === 'KeyI' && !e.repeat && pen.hidden && !e.target.closest?.('input') && !document.body.classList.contains('perde')) yerinde(); });

  return {
    ac, yerinde, kapat, yakin, get acik() { return !pen.hidden; },
    buzluk() { ac('kasa'); if (!pen.hidden) kutuSor(); },
    guncelle(dt, yuruyor, oynuyor) {
      sure += dt; if ((an += dt) < 0.25) return; an = 0;
      if (sure >= 1) { para.guncelle(sure, yuruyor, oynuyor); sure = 0; }
      seritCiz();
    },
    // tutulan balığın kartı
    kart: (f) => `${saglikHTML(f.s)}${kucuk(f) ? `<small>${cizim('pati').replace('<svg', '<svg style="width:18px;height:18px;vertical-align:-4px"')} ${yasak(f) ? 'boyu küçük: hal almaz' : 'tavalık: 1 kilo olunca alınır'}</small>` : `<b>${cizim('para')}${tl(deger(f))}</b><small>${tl(alisKilo(f))}/kg</small>`}${f.t === 'cipura' || f.t === 'levrek' ? `<small>${f.c ? 'kafesten kaçmış' : 'doğal'}</small>` : ''}`,
  };
}
