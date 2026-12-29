// Giriş kapısı: oyun dosyalarını beklemeden açılan ekran. Oyun arkada sessizce iner; "Tekneye bin" denince hazır değilse yüklenme çubuğu görünür.
// oda.js yüklenince ekranı devralır (arka); o ana dek basılan düğme akılda tutulur, oyun hazır olunca çalışır.
import { kayit } from './kayit.js';
import { ODALAR, odaDuzelt, sahipMi } from './onbag.js';
import { simge } from './simge.js';
import { girisKur } from './giris.js';

const stil = document.createElement('style');
stil.textContent = `
#oda{position:fixed;inset:0;z-index:30;overflow:auto;color:#eef6fa;font:14.5px system-ui;background:#1b1420;display:grid;grid-template-columns:minmax(300px,372px);grid-template-rows:auto 1fr;align-items:center;gap:22px;padding:max(16px,env(safe-area-inset-top)) max(4vw,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(4vw,env(safe-area-inset-left));box-sizing:border-box}
#oda::before,#oda::after{content:'';position:fixed;inset:0;z-index:-1} #oda::before{background:url(kapak.webp) 62% 50%/cover no-repeat;transform-origin:62% 55%;animation:kapakYaklas 26s ease-in-out infinite alternate} @keyframes kapakYaklas{to{transform:scale(1.06)}}
#oda::after{background:linear-gradient(90deg,rgba(14,10,24,.78),rgba(14,10,24,.42) 30%,transparent 56%)}
#oda.icerde{background:rgba(4,16,26,.72);grid-template-columns:minmax(0,860px);grid-template-rows:none;justify-content:center} #oda.icerde::before,#oda.icerde::after{display:none}
#oda.icerde .ad{display:none}
#oda div{text-shadow:none}
#oda .ad{padding-top:3vh;text-shadow:0 2px 18px rgba(14,8,24,.6);animation:adGel .9s ease-out both} #oda .ad svg{display:block;height:34px;color:#ffd166;margin:0 0 8px -3px} #oda .ad h1{margin:0;font:700 clamp(38px,4.6vw,62px)/.98 "Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Noto Serif",serif;letter-spacing:-.015em;white-space:nowrap} #oda .ad p{margin:12px 0 0;font-size:clamp(12.5px,1vw,15px);font-weight:600;color:#ffe2bd} @keyframes adGel{from{opacity:0;transform:translateY(10px)}}
#oda .kutu{max-height:100%;overflow:auto;background:rgba(12,20,34,.8);border:1px solid rgba(255,214,160,.2);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:10px;box-sizing:border-box;box-shadow:0 18px 50px rgba(0,0,0,.4)}
#oda.icerde .kutu{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;align-items:start;background:linear-gradient(165deg,#113449,#081c2a)}
#oda .kol{display:flex;flex-direction:column;gap:8px;min-width:0} #oda .alt{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px} #oda .alt button{flex:1 1 130px}
#oda h3{margin:0;font-size:14px;color:#a9c6d3}
#oda input:not([type=range]),#oda select,#oda button{font:inherit;padding:10px 12px;border-radius:12px;border:0;min-width:0;box-sizing:border-box}
#oda input:not([type=range]){font-size:16px;font-weight:600;background:#eef6fa;color:#10222c}
#oda select{background:#1b4357;color:#eef6fa;font-weight:600;max-width:62%;padding:8px 10px}
#oda button{background:#ffd166;color:#10222c;cursor:pointer;font-weight:700}
#oda button.buyuk{font-size:18px;font-weight:800;padding:13px}
#oda button.ikinci{background:#24465a;color:#eef6fa}
#oda button:disabled{opacity:.55;cursor:default}
#oda .sira{display:flex;gap:8px;align-items:center;justify-content:space-between}
#oda .ikili{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#oda .oyuncu{min-height:40px;padding:2px 4px 2px 10px;border-radius:12px;background:rgba(255,255,255,.055)}
#oda .oyuncu button{padding:8px;color:#8df0ab} #oda .oyuncu button.sus{color:#ff8a80}
#oda .canli{display:flex;align-items:center;gap:10px;line-height:1.35} #oda .canli .sim{font-size:26px;margin:-6px 0} #oda .canli b{display:block;font-size:16px} #oda .canli small{display:block;color:#a9c6d3}
#oda .baslik b,#oda .baslik small{display:block} #oda .baslik b{font-size:19px} #oda .baslik small{color:#a9c6d3;line-height:1.4;margin-top:4px} #oda.icerde.form{grid-template-columns:minmax(0,420px)} #oda.icerde.form .kutu{display:flex;align-items:stretch} #oda .kisi{padding:8px 8px 8px 12px;border-radius:12px;background:rgba(255,255,255,.07)} #oda .kisi b,#oda .kisi small{display:block} #oda .kisi small,#oda .aciklama{color:#a9c6d3} #oda .aciklama{font-size:12.5px;line-height:1.4}
#oda .nokta{display:inline-block;width:9px;height:9px;border-radius:50%;background:#59d98e;margin-right:6px}
#oda .nokta.yok{background:#e0a03a}
#oda .oyuncu i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:8px}
#oda .uyari{color:#ffe8ae;font-weight:600} #oda .ipucu{color:#a9c6d3;font-size:12.5px}
body.dokun #oda .ipucu{display:none}
@media (max-aspect-ratio:1/1){#oda{grid-template-columns:minmax(0,440px);justify-content:center;align-items:end} #oda::before{background-image:url(kapak-dik.webp);background-position:50% 20%} #oda::after{background:linear-gradient(rgba(14,10,24,.5),transparent 34%,transparent 58%,rgba(14,10,24,.6))} #oda .ad{padding-top:4vh;text-align:center} #oda .ad svg{margin:0 auto 6px} #oda.icerde{align-content:center} #oda.icerde .kutu{grid-template-columns:1fr}}
.girIki{display:contents} #oda .odaSec{display:flex;gap:4px;padding:4px;border-radius:12px;background:rgba(255,255,255,.08)} #oda .odaSec span{align-self:center;padding:0 8px;color:#a9c6d3} #oda .odaSec button{flex:1;padding:8px 6px;border-radius:9px;background:none;color:#cfe2eb} #oda .odaSec button.sec{background:#ffd166;color:#10222c}
@media (max-height:480px) and (min-aspect-ratio:1/1){#oda{gap:8px} #oda:not(.icerde){grid-template-columns:minmax(280px,340px) minmax(0,1fr);grid-template-rows:1fr;gap:16px} #oda:not(.icerde) .kutu{order:-1} #oda::before{left:16%} #oda::after{background:linear-gradient(90deg,#1b1420 16%,rgba(27,20,32,.55) 34%,transparent 58%)} #oda .ad{align-self:end;justify-self:end;text-align:right;padding-top:0} #oda .ad svg{display:none} #oda .ad h1{font-size:28px} #oda .ad p{margin-top:6px}} @media (max-height:480px){#oda .kutu{padding:12px;gap:8px} #oda.icerde{padding-block:8px} #oda.icerde .kutu{max-height:calc(100vh - 16px)} #oda button.buyuk{padding:11px} #oda .oyuncu{min-height:36px} #oda .girIki{display:flex;gap:8px} #oda .girIki>*{flex:1;min-width:0}}
#odaListe{background:linear-gradient(160deg,rgba(16,58,82,.86),rgba(8,28,41,.86));border:1px solid rgba(150,205,228,.25);border-radius:14px;padding:7px 10px 8px;font:12.5px/1.25 system-ui;color:#dcebf2;min-width:210px} #odaListe .cizim{width:1.35em;height:1.35em;flex:none} #odaListe .odBas b{white-space:nowrap} #odaListe .odBas{display:flex;align-items:center;gap:7px;font-size:13.5px;padding-bottom:5px;margin-bottom:3px;border-bottom:1px solid #96cde433;color:#fff} #odaListe .odBas>.cizim{color:#ffd166;font-size:15px} #odaListe .odBas span{margin-left:auto;display:flex;gap:4px;align-items:center;font-weight:700;color:#bfe3f2} #odaListe .odBas em{font-size:11px;color:#ffc46b}
#odaListe .od{display:flex;align-items:center;gap:7px;padding:3px 0;border-radius:9px} #odaListe .od.konusan{background:#8df0ab2e;box-shadow:0 0 0 3px #8df0ab2e} #odaListe .yuz{width:24px;height:24px;flex:none;border-radius:50%;border:2px solid;box-sizing:border-box;display:grid;place-items:center;font:800 11.5px system-ui;color:#fff} #odaListe .dsim{flex:none;font:17px/1 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif} #odaListe .ad{display:grid;min-width:0;max-width:130px} #odaListe .ad>*{overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #odaListe .ad small{font-size:10.5px;color:#a9c6d3} #odaListe .im{display:flex;gap:3px;color:#ffd166} #odaListe .im .kapali{all:unset;color:#ff9a90;position:relative;display:flex} #odaListe .im .kapali::after{content:'';position:absolute;left:50%;top:-1px;bottom:-1px;width:2px;background:#ff9a90;transform:rotate(45deg)} #odaListe .av{margin-left:auto;display:flex;align-items:center;gap:3px;white-space:nowrap} #odaListe .av .cizim{color:#8fd0ff} #odaListe .av b{color:#fff;font-size:13.5px} #odaListe .av small{color:#a9c6d3;font-size:11px} #odaListe{pointer-events:auto;cursor:pointer} #odaListe i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px} #oda .oyuncu small{color:#a9c6d3;font-size:12px} #oda .oyuncu>span:first-child{min-width:0}`;
document.head.append(stil);
export const perde = document.createElement('div'); perde.id = 'oda';
const tanitim = document.createElement('div'); tanitim.className = 'ad'; tanitim.innerHTML = '<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 2v18a5.500 5.500 0 0 1-11 0l3.600 3.200M12 2a1.600 1.600 0 1 0 .01 0" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" transform="translate(4 3)"/></svg><h1>Balık Dostum</h1><p>Ege açıklarında arkadaşlarla tekne avı</p>';
const kutu = document.createElement('div'); kutu.className = 'kutu'; perde.append(tanitim, kutu);
document.body.append(perde);
for (const olay of ['keydown', 'keyup']) perde.addEventListener(olay, (e) => e.stopPropagation()); // burada yazılanlar oyuna gitmesin

export const el = (etiket, ozellik = {}, ...cocuk) => { const n = Object.assign(document.createElement(etiket), ozellik); n.append(...cocuk); return n; };
export const dugme = (yazi, is, sinif = '', kapali = false) => el('button', { textContent: yazi, onclick: is, className: sinif, disabled: kapali });
export const canli = el('div', { className: 'canli' });
const uyari = el('div', { className: 'uyari', hidden: true });

let oneri = el('div', { hidden: true }); // yatay önerisi (yatay.js), gelince yerine geçer
let arka = null, istek = '', sorun = null, gec = 0;
export { kutu };
export const kapi = {
  get istek() { return istek; },
  bildir: (m, sn) => { if (arka) arka.bildir(m, sn); else { uyari.textContent = m; uyari.hidden = false; } },
  // oyun hazır: ekran oda.js'nin. Biri şifresini yazarken kutular yeniden kurulmaz, bırakınca kurulur
  devral(o) {
    arka = o; perde.hidden = false;
    if (kutu.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') { canliYaz(); document.activeElement.addEventListener('blur', () => setTimeout(() => { if (!perde.hidden) ciz(); }, 250), { once: true }); } else ciz();
  },
};
const ciz = () => (arka ? arka.ciz() : giris()), canliYaz = () => arka?.canliYaz();
export const girisi = girisKur({ el, dugme, ciz: () => { if (!perde.hidden) ciz(); }, kapat: () => arka?.kapat(), bildir: kapi.bildir });
const yap = (ne) => {
  if (arka) return arka[ne]();
  istek = ne; window.oyunKapat?.('Oyun hazırlanıyor…');
  if (sorun) return window.oyunOlmadi?.(sorun);
  clearTimeout(gec); gec = setTimeout(() => { if (!arka) window.oyunYavas?.(); }, 25000);
};
export const bin = () => yap('bin');
girisi.bin = bin; girisi.balik = () => yap('balik');

// oda seçimi yalnız teknenin sahibinde görünür; başkaları atandığı odaya girer, oda adlarını görmez
export const odaSecer = () => sahipMi(kayit.uye) && !kayit.uye.gecmez;
export function odaSecimi() {
  if (!odaSecer() || girisi.formda) return [];
  const simdi = odaDuzelt(kayit.oda);
  return [el('div', { className: 'odaSec', role: 'group', ariaLabel: 'Oda seç' }, el('span', { textContent: 'Oda' }), ...ODALAR.map(([id, ad]) => el('button', { textContent: ad, className: id === simdi ? 'sec' : '', ariaPressed: String(id === simdi), onclick: () => { if (id === odaDuzelt(kayit.oda)) return; kayit.uyeYaz({ odaSec: id }); ciz(); } })))];
}

const dokun = matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).has('dokun');
if (dokun) document.body.classList.add('dokun');
if (dokun) import('./yatay.js').then((m) => { oneri.replaceWith(m.oneri); oneri = m.oneri; }).catch(() => {});
let odak = '', sonOdak = ''; // istek sürerken kutular kapalıdır, bitince yazılan yere dönülür
export function giris(ek = {}) {
  const s = girisi.sayfa(), simdi = kutu.contains(document.activeElement) ? document.activeElement.id : ''; odak = simdi || (girisi.mesgul ? odak : ''); const odakli = simdi || sonOdak;
  sonOdak = girisi.mesgul ? odak : '';
  if (!s && ek.icerde) return ek.icerde();
  perde.classList.toggle('icerde', !!ek.icerde); perde.classList.toggle('form', !!s);
  if (s) kutu.replaceChildren(...s);
  else kutu.replaceChildren(
    canli, ...(dokun ? [oneri] : []), ...odaSecimi(), ...girisi.alan(),
    dugme(ek.bekleyen ? 'Biniliyor…' : girisi.mesgul ? 'Bakılıyor…' : 'Tekneye bin', () => girisi.iste(bin), 'buyuk', !!ek.bekleyen || girisi.mesgul),
    el('div', { className: 'ikili' }, dugme('Tek başıma oyna', () => girisi.iste(() => yap('tek')), 'ikinci', girisi.mesgul), dugme('Ayarlar', () => yap('ayar'), 'ikinci')),
    ...(ek.alt ?? [uyari]),
    el('small', { className: 'ipucu', textContent: 'Tekne hep açık: istediğin zaman biner, inersin.' }),
  );
  const ilk = kutu.querySelector('#' + (odakli || 'yok')) ?? (s && kutu.querySelector('input')); if (ilk && (simdi || !dokun)) ilk.focus();
}

// sayfa yenilendiyse ve teknedeysek giriş ekranı hiç görünmez, kaldığı yerden sürer (guncelle.js devamAl ile aynı kayıt)
const devam = (() => { try { const v = JSON.parse(sessionStorage.getItem('balik-devam')); return !!v && Date.now() - v.an < 6e5 && (!!v.bindi || (v.tek && girisi.gecer())); } catch { return false; } })();
if (devam) perde.hidden = true;
else {
  canli.innerHTML = simge('dumen'); canli.append(el('div', {}, el('b', { textContent: 'Osman Kaptan’ın teknesi' }), el('span', {}, el('i', { className: 'nokta yok' }), navigator.onLine === false ? 'İnternet yok, tek başına açılır' : 'Bağlanılıyor…')));
  giris(); if (!dokun) kutu.querySelector('#girAd')?.focus();
  window.oyunGizle?.();
}

async function yukle() {
  if (!devam) await new Promise((r) => { const t = setTimeout(r, 300); requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); setTimeout(r, 30); })); }); // önce ekran görünsün
  document.head.append(el('link', { rel: 'modulepreload', href: 'dokunmatik.js' }));
  try { await import('./oyun.js'); await import('./dokunmatik.js'); import('./pwa.js'); } catch (e) {
    console.error(e); sorun = String(e?.message ?? e); if (devam || istek) window.oyunOlmadi?.(sorun); return;
  }
  clearTimeout(gec);
  if (!istek) return;
  const ne = istek; arka[ne]();
  if (ne === 'bin' || ne === 'tek') { // bağlanana dek çubuk kalır; uzarsa ya da söylenecek bir şey varsa ekran geri gelir
    const son = Date.now() + 9000; while (!perde.hidden && Date.now() < son && !arka.uyari()) await new Promise((r) => setTimeout(r, 100));
  }
  istek = ''; if (!perde.hidden) window.oyunAcildi?.();
}
yukle();
