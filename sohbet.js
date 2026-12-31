// Sohbet paneli: teknedekiler, durumları, sesleri; herkese ya da tek kişiye yazı.
// Herkese yazılan aktarma sunucusundan açık geçer. Kişiye özel yazı yalnız iki cihazın bildiği anahtarla şifrelenir (ECDH + AES-GCM).
// Yazılar sunucuda durmaz; bu sekme kapanana kadar yalnız bu cihazda saklanır.
import { cizim } from './simge.js';
import { sozYazi } from './sozler.js';
import { secim as tikSesi } from './ses.js';
import { ayar, sakla } from './ayar.js';
import { kol } from './dualsense.js';
import { tusCiz, tusMarka } from './tus.js';
import { emojiKur, emojiSay, EMOJI_STIL } from './emoji.js';

// presence kaydında kısa anahtar gider; tanınmayan anahtar "müsait" sayılır
export const DURUM = {
  '': ['Müsaitim', '#59d98e', '🟢'], av: ['Avlanıyorum', '#4fb6e8', '🎣'], din: ['Yalnız dinliyorum', '#b79cf0', '🎧'], mes: ['Meşgulüm', '#ff7a70', '⛔'],
  don: ['Birazdan dönerim', '#f2b544', '⏳'], dis: ['Dışarı çıkıyorum', '#e58fc0', '🚶'], yok: ['Bilgisayar başında değilim', '#93a6b1', '💤'],
  nam: ['Namaza gidiyorum', '#6fd3b0', '🕌'], ymk: ['Yemek yiyorum', '#f0a35e', '🍽️'], cay: ['Çay koyuyorum', '#e08a5a', '☕'], tel: ['Telefondayım', '#6ab7ff', '📞'],
  kap: ['Kapıya bakıyorum', '#d9b98a', '🚪'], coc: ['Çocukla ilgileniyorum', '#f5a6c8', '👶'], isi: ['İşim çıktı', '#c3a27a', '💼'], lav: ['Lavabodayım', '#8fd6e8', '🚿'],
  yol: ['Yoldayım, telefondan oynuyorum', '#a6c96a', '🚗'], drs: ['Ders çalışıyorum', '#9db2ff', '📚'], uyk: ['Uykum geldi', '#8f9bd9', '🥱'],
  oz: ['Kendi durumum', '#ffd166', '✏️'], // yazısı ayrı alanda gider
};
// başkası için üçüncü kişi ağzı
const ONUN = { '': 'Müsait', av: 'Avlanıyor', din: 'Yalnız dinliyor', mes: 'Meşgul', don: 'Birazdan döner', dis: 'Dışarıda', yok: 'Bilgisayar başında değil',
  nam: 'Namaza gitti', ymk: 'Yemek yiyor', cay: 'Çay koyuyor', tel: 'Telefonda', kap: 'Kapıya bakıyor', coc: 'Çocukla ilgileniyor', isi: 'İşi çıktı', lav: 'Lavaboda', yol: 'Yolda, telefondan oynuyor', drs: 'Ders çalışıyor', uyk: 'Uykusu geldi' };
export const DURUM_BOY = 40; // kendi yazdığı durum en çok bu kadar harf
export const durumTemiz = (v) => (typeof v === 'string' && Object.hasOwn(DURUM, v) ? v : '');
export const durumAdi = (k, dz) => (k === 'oz' ? dz || 'Müsait' : ONUN[durumTemiz(k)]);
export const durumSimge = (k) => DURUM[durumTemiz(k)][2];
export const durumRengi = (k) => DURUM[durumTemiz(k)][1];

const HAZIR = ['rastgele', 'burada', 'bekle', 'masallah', 'eline', 'sagol']; // sesli: sozler.js
export const UZAK = ['don', 'dis', 'yok', 'nam', 'ymk', 'cay', 'tel', 'kap', 'coc', 'isi', 'lav']; // başından kalkmış: ses çalmaz, yazılar ekranda bekler
const ENCOK = 240, SAKLI = 60, YER = 'balik-sohbet', HERKES = '*';
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
const coz64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
// \u200d yalnız birleşik emojide işe yarar; tek başına kalan yazı boş sayılır
const temizle = (s) => { const y = String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b\u200c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, ENCOK).replace(/[\ud800-\udbff]$/, ''); return y.replace(/\u200d/g, '').trim() ? y : ''; };

export function sohbetKur({ kimlik, kisiler, benim, durumu, renk, konus, sesKim, odayaYolla, kisiyeYolla, durumDegis, bildir, sozSoyle }) {
  const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
  const stil = document.createElement('style');
  stil.textContent = `
  #sohbet{color-scheme:dark;position:fixed;top:0;right:0;height:100dvh;width:min(400px,100vw);z-index:29;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:12px;background:linear-gradient(165deg,rgba(22,40,67,.97),rgba(13,22,38,.97));border-left:1px solid rgba(170,196,235,.25);box-shadow:-10px 0 34px rgba(0,0,0,.35);color:#eef6fa;font:14px/1.35 system-ui;text-shadow:none}
  #sohbet[hidden]{display:none}
  #sohbet div{text-shadow:none}
  #sohbet button,#sohbet select,#sohbet input:not([type=range]){font:600 14px system-ui;border:0;border-radius:11px;padding:9px 12px;background:#223a5f;color:#eef6fa;box-sizing:border-box;min-width:0}
  #sohbet button{cursor:pointer}
  #sohbet .bas{display:flex;align-items:center;gap:6px} #sohbet .bas b{font-size:18px;flex:1}
  #sohbet .bas button{display:flex;align-items:center;justify-content:center;min-width:42px;min-height:40px;padding:0 10px} #sohbet .bas .im{position:relative;display:flex} #sohbet .cizim{width:20px;height:20px}
  #sohbet .bas .kapat,#sohbet .yaz button{background:#f0874f;color:#111c33}
  #sohbet .durum{display:flex;align-items:center;gap:8px;color:#a7b6cf} #sohbet .durum .durumlar{flex:1}
  .durumlar{display:flex;flex-direction:column;gap:6px;min-width:0} #oda .durumlar{flex:1 1 100%} #sohbet .durumlar button,#oda .durumlar button{display:flex;align-items:center;gap:8px;min-width:0;min-height:38px;padding:5px 10px;border-radius:11px;background:rgba(255,255,255,.07);color:#eef6fa;font:600 13px/1.2 system-ui,'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji';text-align:left;box-shadow:none} .durumlar button i{font:18px/1 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif;flex:none} .durumlar button span{min-width:0;overflow:hidden;text-overflow:ellipsis} .durumlar button.simdi::after{content:'▾';margin-left:auto;color:#a7b6cf} .durumlar.acik button.simdi::after{content:'▴'}
  #sohbet .durumlar button.on,#oda .durumlar button.on{background:rgba(240,135,79,.24);box-shadow:inset 0 0 0 2px #f0874f}
  .durumlar .sec{display:none;grid-template-columns:1fr 1fr;gap:5px;max-height:min(44vh,330px);overflow:auto;padding:2px;overscroll-behavior:contain} .durumlar.acik .sec{display:grid} .durumlar .kendi{display:none;gap:6px} .durumlar.acik .kendi{display:flex} #sohbet .durumlar .kendi input,#oda .durumlar .kendi input{flex:1;min-width:0;font:500 16px system-ui;padding:8px 11px;border:0;border-radius:11px;background:#eef6fa;color:#111c33;box-sizing:border-box} #sohbet .durumlar .kendi button,#oda .durumlar .kendi button{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)}
  #sohbet .kisiler{display:flex;gap:4px;overflow:auto hidden;flex:none;padding:4px;margin:-4px;scrollbar-width:none}
  #sohbet .kisiler button{position:relative;flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;width:68px;padding:6px 3px 5px;background:none;border-radius:13px} #sohbet .kisiler button:hover{background:rgba(255,255,255,.06)}
  #sohbet .yv{position:relative;flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:color-mix(in srgb,var(--r) 34%,#14243d);box-shadow:inset 0 0 0 2px var(--r);font:700 17px system-ui;transition:box-shadow .15s} #sohbet .yv .cizim{width:21px;height:21px} #sohbet .yv.konusan{box-shadow:inset 0 0 0 2px var(--r),0 0 0 3px #59d98e} #sohbet .yv.uzakta{opacity:.5}
  #sohbet .yv em{position:absolute;right:-5px;bottom:-3px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#121f35;font:normal 12px/1 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif} #sohbet .yv em:empty{display:none} #sohbet .kisiler .okunmadi{position:absolute;left:50%;top:2px;margin-left:9px}
  #sohbet .kisiler button.on{background:rgba(240,135,79,.18);box-shadow:inset 0 0 0 2px #f0874f}
  #sohbet .kisiler b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:600}

  .okunmadi{min-width:19px;height:19px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:#ff5a5f;color:#fff;font:800 11.5px/19px system-ui;text-align:center} .okunmadi:empty{display:none}
  #sohbet .kime{display:flex;align-items:center;gap:8px;min-height:32px} #sohbet .kime div{flex:1;min-width:0} #sohbet .kime b,#sohbet .kime small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #sohbet .kime small{font-size:12px;color:#a7b6cf} #sohbet .kime input{width:88px;accent-color:#f0874f} #sohbet .kime button{display:flex;padding:7px 9px} #sohbet .kime button.sus{color:#ff8a80}
  #sohbet .akis{flex:1;min-height:60px;overflow:auto;display:flex;flex-direction:column;gap:2px;overscroll-behavior:contain;padding:10px;border-radius:14px;background:rgba(0,0,0,.2)}
  #sohbet .akis>:first-child{margin-top:auto} #sohbet .bos{color:#a7b6cf;text-align:center;padding:14px;margin-bottom:auto}
  #sohbet .m{position:relative;max-width:82%;padding:6px 10px;border-radius:13px;background:#253a5c;overflow-wrap:anywhere;white-space:pre-wrap;align-self:flex-start;font-size:14.5px;line-height:1.35} #sohbet .m.ilk{margin-top:7px} #sohbet .m.ilk:not(.ben){border-top-left-radius:3px} #sohbet .m.ben{align-self:flex-end;background:#1a6a63} #sohbet .m.ben.ilk{border-top-right-radius:3px} #sohbet .m b{display:block;font-size:12.5px;color:color-mix(in srgb,var(--r) 65%,#fff)} #sohbet .m small{float:right;margin:6px 0 -2px 10px;font-size:10.5px;color:#b9d2dc;white-space:nowrap} #sohbet .m small i{font-style:normal;letter-spacing:-3px;margin:0 3px 0 4px} #sohbet .m small .ulasti{color:#7fd4ff} #sohbet .m .hata{color:#ffb0a8} #sohbet .m.buyuk{background:none;padding:2px 4px;font-size:var(--b);line-height:1.2} #sohbet .m.buyuk small{float:none;display:block;text-align:right;margin:0}
  #sohbet .asagi{position:sticky;bottom:0;align-self:center;flex:none;padding:6px 13px;border-radius:16px;background:#f0874f;color:#111c33;font-size:12.5px;box-shadow:0 3px 12px rgba(0,0,0,.4)}${EMOJI_STIL}
  #sohbet .hazir{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:none} #sohbet .hazir button{flex:none;padding:7px 11px;font-size:12.5px;background:rgba(255,255,255,.1)}
  #sohbet .yaz{display:flex;gap:7px} #sohbet .yaz input{flex:1;font-size:16px;font-weight:500;background:#eef6fa;color:#111c33;border-radius:21px;padding:9px 15px} #sohbet .yaz button{flex:none;display:grid;place-items:center;width:42px;height:42px;padding:0;border-radius:50%} #sohbet .yaz svg{width:21px;height:21px} #sohbet .yaz button.bosta{opacity:.5} #sohbet .yaz .emoAc{background:rgba(255,255,255,.12);font:23px/1 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif} #sohbet .yaz .emoAc.on{background:rgba(240,135,79,.3);box-shadow:inset 0 0 0 2px #f0874f} #sohbet.emo .hazir,#sohbet.emo .durum{display:none}
  #sohbet button:focus-visible,#sohbet select:focus-visible,#sohbet input:focus-visible{outline:3px solid #fff;outline-offset:1px}
  #balonlar{position:fixed;right:14px;top:66px;z-index:3;display:flex;flex-direction:column;gap:7px;width:min(300px,64vw);pointer-events:none} body.perde #balonlar{visibility:hidden}
  #balonlar{gap:1px;padding:7px 10px 8px;box-sizing:border-box;border-radius:14px;background:rgba(12,22,42,.78);color:#eef6fa;font:500 12.5px/1.35 system-ui;box-shadow:0 5px 18px rgba(0,0,0,.28);transition:opacity .8s} #balonlar[hidden]{display:none} #balonlar.sonuk{opacity:.68}
  #balonlar .satir.okn{opacity:1;box-shadow:inset 3px 0 #f0874f;background:rgba(240,135,79,.13);animation:satirYan 2.4s ease-in-out infinite} #balonlar .satir.okn.vur{animation:satirYan .5s ease-in-out 6} #balonlar.sus .satir.okn{animation:none} @keyframes satirYan{50%{background:rgba(240,135,79,.38)}}
  #balonlar .ipucu .yn{color:#111c33;background:#f0874f;border-radius:8px;padding:0 7px;margin-left:7px;font-weight:800}
  #balonlar .ipucu{display:flex;justify-content:space-between;font-weight:700;font-size:11px;color:#a7b6cf;padding-bottom:3px} #balonlar .ipucu span{font-weight:600}
  #balonlar{overflow:hidden} #balonlar .satir{all:unset;pointer-events:auto;cursor:pointer;touch-action:pan-y;user-select:none;-webkit-user-select:none;display:block;margin:0 -4px;padding:3px 6px 3px 8px;border-radius:7px;opacity:.72} #balonlar .ipucu{pointer-events:auto;touch-action:pan-y;user-select:none;-webkit-user-select:none;align-items:center} #balonlar .sil{all:unset;cursor:pointer;margin:-8px -8px -8px 4px;padding:8px 10px;font-size:14px;line-height:1;color:#a7b6cf} #balonlar .sil:focus-visible,#balonlar .satir:focus-visible{outline:2px solid #fff} #balonlar .birak{transition:transform .18s,opacity .18s} #balonlar .satir.yeni{animation:balonGel .25s ease-out} @keyframes balonGel{from{opacity:0;transform:translateY(-8px)}}
  #balonlar time{float:right;margin:2px 0 0 8px;font:500 10.5px system-ui;color:#9db9c6;opacity:.85} #balonlar .yz{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere} #balonlar .yz b{color:var(--r,#f0874f);color:color-mix(in srgb,var(--r,#f0874f) 55%,#fff)}
  body.dokun #balonlar{font-size:12px;padding:5px 9px 6px} body.dokun #balonlar .satir:not(.okn) .yz{-webkit-line-clamp:1}
  body.dokun #balonlar{right:auto;left:var(--sol);top:53%} @media (orientation:landscape){body.dokun #balonlar{left:auto;right:max(10px,env(safe-area-inset-right));top:calc(var(--ust) + 100px);width:min(236px,32vw)} body.dokun:has(#balonlar:not([hidden])) #bildirim{max-width:min(250px,33vw)}}
  #sohbetAc{position:relative} #sohbetAc[hidden]{display:none!important} #sohbetAc .okunmadi{position:absolute;right:-6px;top:-7px}
  body.dokun #sohbet{padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) 10px}
  @media (max-width:620px){#sohbet{width:100vw;border:0}}
  @media (max-width:620px){body.dokun #ust{gap:5px!important} body.dokun #ust>button{width:38px!important;min-width:0!important;padding:0!important}}
  @media (max-height:480px){#sohbet{width:min(620px,100vw);display:grid;grid-template:"d b" auto "l k" auto "l a" minmax(0,1fr) "l h" auto "l y" auto/190px minmax(0,1fr);gap:6px 10px;padding:8px 10px} #sohbet:has(.durumlar.acik){grid-template-columns:minmax(0,1fr) minmax(0,1fr)} #sohbet .bas{grid-area:b} #sohbet .durum{grid-area:d} #sohbet .kisiler{grid-area:l;flex-direction:column;overflow:hidden auto;padding:3px;margin:-3px} #sohbet .kisiler button{flex-direction:row;width:100%;gap:11px;padding:4px 7px;text-align:left} #sohbet .kisiler .yv{width:34px;height:34px;font-size:14px} #sohbet .kisiler b{font-size:13.5px} #sohbet .kisiler .okunmadi{left:auto;right:8px;top:12px;margin:0} #sohbet .kime{grid-area:k} #sohbet .akis{grid-area:a;min-height:0;padding:7px 9px} #sohbet .hazir{grid-area:h} #sohbet .yaz{grid-area:y}
  #sohbet.emo{grid-template:"e b" auto "e k" auto "e a" minmax(0,1fr) "e y" auto/minmax(0,1fr) minmax(0,1fr)} #sohbet.emo .kisiler{display:none} #sohbet .emoji{grid-area:e;height:auto}}`;
  document.head.append(stil);

  // ---------- veri ----------
  let kim = HERKES, sakli = {}; // kim: açık olan yazışma
  try { sakli = JSON.parse(sessionStorage.getItem(YER)) ?? {}; } catch { /* gizli pencere */ }
  if (typeof sakli.k === 'string') kim = sakli.k;
  const yazilar = new Map(Object.entries(sakli.y ?? {})); // kişi ya da '*' -> [{ id, ad, r, m, t, ben, hal }]
  const adlar = new Map(Object.entries(sakli.a ?? {}));
  const okunmadi = new Map(Object.entries(sakli.o ?? {}));
  const taslaklar = new Map(Object.entries(sakli.t ?? {}));
  const kaydet = () => { try { sessionStorage.setItem(YER, JSON.stringify({ y: Object.fromEntries(yazilar), a: Object.fromEntries(adlar), o: Object.fromEntries(okunmadi), t: Object.fromEntries(taslaklar), k: kim })); } catch { /* yer yok */ } };
  function ekle(yer, m) {
    const l = yazilar.get(yer) ?? []; l.push(m); if (l.length > SAKLI) l.shift(); yazilar.set(yer, l);
    kaydet(); if (!kok.hidden && kim === yer) akisCiz();
  }

  // ---------- şifre ----------
  let ozel = null, acikAnahtar = ''; const ortak = new Map();
  if (crypto.subtle) crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']).then(async (c) => { ozel = c.privateKey; acikAnahtar = b64(await crypto.subtle.exportKey('raw', c.publicKey)); durumDegis(); }).catch(() => {});
  function anahtar(pk) {
    if (!ortak.has(pk)) { if (ortak.size > 40) ortak.clear(); ortak.set(pk, crypto.subtle.importKey('raw', coz64(pk), { name: 'ECDH', namedCurve: 'P-256' }, false, []).then((p) => crypto.subtle.deriveKey({ name: 'ECDH', public: p }, ozel, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']))); }
    return ortak.get(pk);
  }
  async function sifrele(k, v) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), c: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await anahtar(k.pk), new TextEncoder().encode(JSON.stringify(v)))) }; }
  const coz = async (k, z) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: coz64(z.iv) }, await anahtar(k.pk), coz64(z.c))));

  // ---------- arayüz ----------
  const yaz = (n, v) => { if (n.textContent !== v) n.textContent = v; };
  const kok = el('div', { id: 'sohbet', hidden: true });
  for (const o of ['keydown', 'keyup']) kok.addEventListener(o, (e) => { if (o === 'keydown' && e.code === 'Escape') return ac(false); if (e.target.matches('input,select')) e.stopPropagation(); }); // yazılanlar oyuna gitmesin
  const rozet = el('span', { className: 'okunmadi' }), dugme = el('button', { id: 'sohbetAc', className: 'sesDugme', hidden: true, title: 'Teknedekiler ve sohbet (Y)' });
  dugme.innerHTML = `${cizim('sohbet')}<span class="mikYazi">Sohbet</span>`; dugme.setAttribute('aria-label', 'Sohbet'); dugme.append(rozet);
  dugme.onclick = () => { dugme.blur(); ac(kok.hidden); };
  const mikB = el('button', { onclick: () => { konus.mikDegistir(); sesCiz(); } }), sesB = el('button', { onclick: () => { konus.sesDegistir(); sesCiz(); } });
  const kapatB = el('button', { className: 'kapat', textContent: 'Kapat', onclick: () => ac(false) });
  let durumAcik = false, durumTaslak = ''; const durumlar = new Set(); let durumSec = null; durumSec = durumSecimi();
  const liste = el('div', { className: 'kisiler' }), kime = el('div', { className: 'kime' }), akis = el('div', { className: 'akis' });
  const hazirlar = el('div', { className: 'hazir' }, ...HAZIR.map((y) => el('button', { textContent: sozYazi(y), onclick: () => sozSoyle(y) })));
  const giris = el('input', { type: 'text', maxLength: ENCOK, autocomplete: 'off', enterKeyHint: 'send', oninput: () => degisti() });
  const gonderB = el('button', { type: 'button', title: 'Gönder', ariaLabel: 'Gönder', onclick: () => yazGonder() });
  giris.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); yazGonder(); } };
  gonderB.onpointerdown = (e) => e.preventDefault(); // telefonda klavye kapanmasın
  gonderB.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.6 21.5 12 3.4 3.4 3.3 10l11 2-11 2z"/></svg>';
  const parmak = () => matchMedia('(pointer: coarse)').matches;
  const degisti = () => { taslaklar.set(kim, giris.value); kaydet(); gonderB.classList.toggle('bosta', !giris.value.trim()); };
  const emoji = emojiKur({
    yaz(e) { const a = giris.selectionStart ?? giris.value.length, b = giris.selectionEnd ?? a; if (giris.value.length - (b - a) + e.length > ENCOK) return false; giris.setRangeText(e, a, b, 'end'); degisti(); return true; },
    sil() { const a = giris.selectionStart ?? giris.value.length, b = giris.selectionEnd ?? a; if (a !== b) giris.setRangeText('', a, b, 'end'); else if (a) { const h = globalThis.Intl?.Segmenter ? [...new Intl.Segmenter('tr').segment(giris.value.slice(0, a))].at(-1).segment.length : [...giris.value.slice(0, a)].at(-1).length; giris.setRangeText('', a - h, a, 'end'); } degisti(); },
  });
  const emojiAc = (v) => { if (emoji.acik === v) return; emoji.ac(v); kok.classList.toggle('emo', v); emoB.classList.toggle('on', v); emoB.setAttribute('aria-expanded', v); if (v && parmak()) giris.blur(); sona(); };
  const emoB = el('button', { type: 'button', className: 'emoAc', textContent: '😊', title: 'Emoji', ariaLabel: 'Emoji', onclick: () => emojiAc(!emoji.acik) }); if (!parmak()) emoB.onpointerdown = (e) => e.preventDefault();
  giris.addEventListener('focus', () => { if (parmak()) emojiAc(false); }); // telefonda ya klavye ya emoji
  kok.geri = () => { if (!emoji.acik) return false; emojiAc(false); return true; };
  kok.sekme = (y) => { if (emoji.acik) emoji.sekme(y); };
  liste.addEventListener('wheel', (e) => { if (liste.scrollWidth > liste.clientWidth) liste.scrollLeft += e.deltaY; }, { passive: true });
  kok.append(el('div', { className: 'bas' }, el('b', { textContent: 'Sohbet' }), mikB, sesB, kapatB), el('div', { className: 'durum' }, durumSec.kok), liste, kime, akis, hazirlar, emoji.kok, el('div', { className: 'yaz' }, emoB, giris, gonderB));
  document.body.append(kok);

  // aynı seçim kutusu oda penceresinde de kullanılır
  function durumSecimi() {
    const hepsi = () => { for (const s of durumlar) s.ciz(); }, ver = (k, dz) => { durumAcik = false; durumDegis(k, dz); hepsi(); };
    const si = el('i'), sy = el('span'), simdi = el('button', { type: 'button', className: 'simdi', title: 'Arkadaşların bunu adının yanında görür', onclick: () => { durumAcik = !durumAcik; hepsi(); } }, si, sy);
    const dg = Object.entries(DURUM).filter(([k]) => k !== 'oz').map(([k, [ad, , sm]]) => [k, el('button', { type: 'button', onclick: () => { ver(k); simdi.focus(); } }, el('i', { textContent: sm }), el('span', { textContent: ad }))]);
    const kutu = el('input', { type: 'text', maxLength: DURUM_BOY, autocomplete: 'off', enterKeyHint: 'done', placeholder: 'Kendi durumunu yaz', value: durumTaslak, oninput: () => { durumTaslak = kutu.value; } });
    const kendi = () => { const y = temizle(kutu.value).slice(0, DURUM_BOY); if (y) ver('oz', y); else kutu.focus(); };
    kutu.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); kendi(); } };
    const s = { kok: el('div', { className: 'durumlar' }, simdi, el('div', { className: 'kendi' }, kutu, el('button', { type: 'button', textContent: 'Yaz', onclick: kendi })), el('div', { className: 'sec' }, ...dg.map(([, b]) => b))), ciz() {
      const b0 = benim(), d = durumTemiz(b0?.dr); s.kok.classList.toggle('acik', durumAcik); simdi.setAttribute('aria-expanded', durumAcik);
      for (const [k, b] of dg) { b.classList.toggle('on', k === d); b.setAttribute('aria-pressed', k === d); }
      yaz(si, DURUM[d][2]); yaz(sy, d === 'oz' ? b0.dz || 'Kendi durumum' : DURUM[d][0]);
    } };
    for (const e of durumlar) if (e !== durumSec && !e.kok.isConnected) durumlar.delete(e); // oda penceresi her çizimde yenisini kurar
    durumlar.add(s); s.ciz(); return s;
  }
  function sesCiz() {
    const s = ayar.sesAcik !== 0;
    const h = konus.mikHal(); // yalnız hâl değişince çizilir, yoksa dalga hep baştan başlar
    if (mikB.dataset.hal !== h) { mikB.dataset.hal = h; mikB.className = 'sesDugme ' + h; mikB.innerHTML = `<span class="im">${cizim(konus.mikSimge())}</span>`; mikB.title = konus.mikAd(); mikB.setAttribute('aria-label', mikB.title); }
    sesB.className = 'sesDugme' + (s ? '' : ' kapali'); sesB.innerHTML = `<span class="im">${cizim('ses')}</span>`; sesB.title = s ? 'Ses açık' : 'Ses kapalı'; sesB.setAttribute('aria-label', sesB.title);
  }
  const satirlar = new Map();
  function satir(id, sinif, is) {
    let s = satirlar.get(id);
    if (!s) {
      s = { yv: el('span', { className: 'yv' }), harf: el('span'), i: el('em'), ad: el('b'), ok: el('span', { className: 'okunmadi' }) };
      if (id === HERKES) s.harf.innerHTML = cizim('sohbet'); s.yv.append(s.harf, s.i);
      s.b = el('button', { type: 'button', onclick: () => sec(id) }, s.yv, s.ad, s.ok);
      satirlar.set(id, s);
    }
    return s;
  }
  // kaptan odadaki biri değil: düğmesi konuşma penceresini açar (diyalog.js), yazılanlar odaya gitmez
  let kaptanla = null; const kaptanB = el('button', { type: 'button', title: 'Osman Kaptan’a yaz ya da söyle', onclick: () => kaptanla?.() }), kaptanYv = el('span', { className: 'yv' }); kaptanYv.innerHTML = cizim('dumen'); kaptanB.style.setProperty('--r', '#ffd166'); kaptanB.append(kaptanYv, el('b', { textContent: 'Kaptan' }));
  const digerleri = () => kisiler().filter((k) => k.id !== kimlik);
  // seçili kişi inse de yazışma açık kalır
  const kisiBul = (id) => digerleri().find((k) => k.id === id);
  function sesHali(k) {
    const d = durumu(k.id), s = k.id === kimlik ? null : sesKim(k), acik = k.id === kimlik ? konus.mik.acik : !!d?.mik;
    const konusan = konus.konusuyor(s);
    return { acik, konusan, yazi: k.yenile ? 'yenileniyor' : k.gizli ? 'başka pencerede' : konusan ? 'konuşuyor' : s && konus.ulasmiyor(s) ? 'sesi ulaşmıyor' : !d && s ? '' : acik ? 'mikrofon açık' : 'mikrofon kapalı' };
  }
  const bas = (ad) => (/\p{L}|\p{N}/u.exec(ad)?.[0] ?? '?').toLocaleUpperCase('tr');
  function kisilerCiz() {
    const l = kisiler(), kalan = new Set([HERKES, ...l.map((k) => k.id)]);
    const h = satir(HERKES); yaz(h.ad, 'Herkes'); h.b.style.setProperty('--r', '#ffd166'); h.b.title = `Teknede ${l.length} kişi`;
    kalan.delete(kimlik); // kendi durumun üstte yazar
    for (const k of l) {
      if (k.id === kimlik) continue;
      const s = satir(k.id), v = sesHali(k); adlar.set(k.id, k.ad);
      yaz(s.ad, k.ad); yaz(s.harf, bas(k.ad)); yaz(s.i, durumSimge(k.dr)); s.b.style.setProperty('--r', renk(k.yer));
      const t = `${k.ad}: ${[durumAdi(k.dr, k.dz), v.yazi].filter(Boolean).join(', ')}`; if (s.b.title !== t) { s.b.title = t; s.b.setAttribute('aria-label', t); } s.yv.className = 'yv' + (v.konusan ? ' konusan' : '');

    }
    // inmiş ama yazışması olanlar altta durur
    for (const id of yazilar.keys()) if (!kalan.has(id)) { const s = satir(id); yaz(s.ad, adlar.get(id) ?? 'Balıkçı'); yaz(s.harf, bas(adlar.get(id) ?? 'B')); yaz(s.i, ''); s.b.style.setProperty('--r', '#7d929f'); s.b.title = 'Teknede değil'; s.yv.className = 'yv uzakta'; kalan.add(id); }
    for (const id of satirlar.keys()) if (!kalan.has(id)) satirlar.delete(id);
    if (!kalan.has(kim)) sec(HERKES);
    for (const [id, s] of satirlar) { s.b.classList.toggle('on', id === kim); yaz(s.ok, okunmadi.get(id) ? String(okunmadi.get(id)) : ''); }
    const sirali = [HERKES, ...[...kalan].filter((i) => i !== HERKES)].map((i) => satirlar.get(i).b); if (kaptanla) sirali.splice(1, 0, kaptanB);
    if (sirali.length !== liste.children.length || sirali.some((b, i) => liste.children[i] !== b)) liste.replaceChildren(...sirali);
    durumSec.ciz();
  }
  let kimeAnahtar = ''; const kimeAlt = el('small');
  function kimeCiz() {
    const k = kisiBul(kim), a = kim + (k ? k.n + k.ad + !!k.pk : ''), alt = k ? [durumAdi(k.dr, k.dz), sesHali(k).yazi].filter(Boolean).join(' · ') : kim === HERKES ? digerleri().map((x) => x.ad).join(', ') || 'Şu an teknede tek başınasın' : 'Teknede değil';
    yaz(kimeAlt, alt); if (a === kimeAnahtar) return; kimeAnahtar = a;
    const adi = (t) => el('div', {}, el('b', { textContent: t }), kimeAlt);
    giris.placeholder = kim === HERKES ? 'Herkese yaz' : `Yalnız ${adlar.get(kim) ?? ''} görür`;
    if (kim === HERKES) return kime.replaceChildren(adi('Herkes'));
    if (!k) return kime.replaceChildren(adi(adlar.get(kim) ?? 'Balıkçı'));
    const deger = () => ayar.kisiSes?.[k.id] ?? 1, ver = (v) => { ayar.kisiSes = { ...ayar.kisiSes, [k.id]: v }; sakla(); konus.kisiSes(sesKim(k), v); susB.className = v ? '' : 'sus'; susB.title = v ? 'Sesini kapat' : 'Sesini aç'; };
    const kaydir = el('input', { type: 'range', min: 0, max: 2, step: 0.1, value: deger(), title: `${k.ad}: ses düzeyi`, oninput: () => ver(+kaydir.value) });
    const susB = el('button', { onclick: () => { ver(deger() ? 0 : 1); kaydir.value = deger(); } }); susB.innerHTML = cizim('ses'); susB.className = deger() ? '' : 'sus'; susB.title = 'Sesini kapat';
    kime.replaceChildren(adi(k.ad), kaydir, susB);
  }
  // yukarıda eski yazıyı okurken gelen yazı ekranı kaydırmaz, altta düğme çıkar
  let yeniYer = true;
  const altta = () => akis.scrollHeight - akis.scrollTop - akis.clientHeight < 60;
  const sona = () => { asagiB.remove(); akis.scrollTop = akis.scrollHeight; };
  const asagiB = el('button', { type: 'button', className: 'asagi', textContent: 'Yeni yazı ↓', onclick: () => sona() });
  akis.addEventListener('scroll', () => { if (asagiB.isConnected && altta()) asagiB.remove(); }, { passive: true });
  function akisCiz() {
    const l = yazilar.get(kim) ?? [], k = kisiBul(kim);
    if (!l.length) return akis.replaceChildren(el('div', { className: 'bos', textContent: kim === HERKES ? 'Buraya yazdığını teknedeki herkes görür.' : k && !k.pk ? `${k.ad} oyunun eski sürümünde. Güncelleyince buradan yazışabilirsiniz.` : 'Buraya yazdığını yalnız ikiniz görürsünüz.' }));
    const dipte = altta(); let onceki = null;
    akis.replaceChildren(...l.map((m) => {
      const saat = new Date(m.t).toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' });
      const ilk = !onceki || !!onceki.ben !== !!m.ben || onceki.ad !== m.ad || m.t - onceki.t > 300e3, kac = emojiSay(m.m); onceki = m;
      const n = el('div', { className: 'm' + (m.ben ? ' ben' : '') + (ilk ? ' ilk' : '') + (kac && kac < 4 ? ' buyuk' : '') }), ust = el('small');
      if (kac && kac < 4) n.style.setProperty('--b', [46, 40, 34][kac - 1] + 'px');
      if (!m.ben && ilk && kim === HERKES) n.append(el('b', { textContent: m.ad }));
      ust.append(saat); if (m.ben && kim !== HERKES) ust.append(m.hal === 2 ? el('span', { className: 'hata', textContent: ' · ulaşmadı' }) : el('i', { className: m.hal === 1 ? 'ulasti' : '', textContent: m.hal === 1 ? '✓✓' : '✓', title: m.hal === 1 ? 'Ulaştı' : 'Gidiyor' }));
      n.style.setProperty('--r', m.r ?? '#ffd166'); n.append(m.m, ust); return n;
    }));
    if (dipte || l.at(-1).ben || yeniYer) sona(); else akis.append(asagiB);
    yeniYer = false;
  }
  const toplam = () => [...okunmadi.values()].reduce((a, b) => a + b, 0);
  const rozetCiz = () => { const t = toplam(); yaz(rozet, t ? (t > 9 ? '9+' : String(t)) : ''); };
  function sec(id) {
    kim = id; okunmadi.delete(id); for (const m of yazilar.get(id) ?? []) delete m.y; giris.value = taslaklar.get(id) ?? ''; gonderB.classList.toggle('bosta', !giris.value.trim()); yeniYer = true; kaydet(); rozetCiz();
    kimeAnahtar = ''; kisilerCiz(); kimeCiz(); akisCiz();
    if (!matchMedia('(pointer: coarse)').matches && !kok.hidden && document.activeElement?.closest?.('#sohbet')) giris.focus();
  }
  function ac(v) {
    if (v && !benim()) return;
    kok.hidden = !v; if (!v) emojiAc(false);
    if (v) { akisGizle(); document.exitPointerLock?.(); sesCiz(); const y = [...okunmadi.keys()].at(-1); sec(okunmadi.get(kim) ? kim : y ?? kim); }
    else { if (kok.contains(document.activeElement)) document.activeElement.blur(); akisGoster(); }
  }
  addEventListener('keydown', (e) => { if (e.code === 'KeyY' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.target.closest?.('input') && benim()) { ac(kok.hidden); if (!kok.hidden) { e.preventDefault(); giris.focus(); } } });
  // telefon klavyesi açılınca panel kalan alana sığar
  const vv = window.visualViewport, sigdir = () => { if (kok.hidden) return; const kucuk = vv.height < innerHeight - 80; kok.style.height = kucuk ? vv.height + 'px' : ''; kok.style.top = kucuk ? vv.offsetTop + 'px' : ''; akis.scrollTop = akis.scrollHeight; };
  vv?.addEventListener('resize', sigdir); vv?.addEventListener('scroll', sigdir);

  // ---------- gönder, al ----------
  let sonGonder = 0;
  const bekleyenler = new Map(); // özel yazı no -> { m, id }
  function yazGonder() { const y = temizle(giris.value); if (!y || !gonder(y)) return; giris.value = ''; gonderB.classList.add('bosta'); taslaklar.delete(kim); kaydet(); }
  function gonder(yazi, hs) {
    const b = benim(); if (!b || Date.now() - sonGonder < 350) return false;
    if (kim !== HERKES) {
      const k = kisiBul(kim);
      if (!k) { bildir('Bu kişi şu an teknede değil.', 2.5); return false; }
      if (!k.pk || !ozel) { bildir(`${k.ad} oyunun eski sürümünde, özel yazı alamaz.`, 3); return false; }
    }
    sonGonder = Date.now();
    const m = { id: Math.random().toString(36).slice(2, 10), m: yazi, t: Date.now(), ben: 1, hal: 0, ...(hs ? { hs: 1 } : {}) };
    if (!hs) { ekle(kim, m); akisGoster(); } // hazır söz duyulur, sohbette yer kaplamaz
    if (kim === HERKES) odayaYolla(hs ? { yz: yazi, hs } : { yz: yazi });
    else { bekleyenler.set(m.id, { m, kim, kac: 0 }); ulastir(m.id); }
    return true;
  }
  // karşı cihaz "aldım" diyene kadar birkaç kez dener
  async function ulastir(no) {
    const b = bekleyenler.get(no); if (!b) return;
    const k = kisiBul(b.kim);
    if (b.kac++ >= 5) { bekleyenler.delete(no); b.m.hal = 2; kaydet(); if (kim === b.kim) akisCiz(); return; }
    if (k?.pk) try { kisiyeYolla(k, { oz: await sifrele(k, { no, m: b.m.m }) }); } catch { /* sonra yine */ }
    setTimeout(() => ulastir(no), 2500 + b.kac * 1000);
  }
  const hizlar = new Map(), alinan = new Set();
  function cokHizli(id) { const t = Date.now(), l = (hizlar.get(id) ?? []).filter((x) => t - x < 8000); l.push(t); hizlar.set(id, l); return l.length > 10; } // yazı yağmuru ekranı doldurmasın
  // köşe akışı: son yazılar saatleriyle, en yeni üstte; bir süre sonra kaybolur, dokununca o yazışma açılır
  const balonlar = el('div', { id: 'balonlar', hidden: true }); document.body.append(balonlar);
  // okunan yazı 90 saniyede gider; okunmayan açılana ya da sağa kaydırılana kadar durur. m.y: okunmadı, m.x: kutudan silindi
  let sonNo = '', akisOz = '', suruk = null; const TAZE = 90e3, SONUK = 40e3;
  const saatYaz = (t) => new Date(t).toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' });
  const onceYaz = (t) => { const d = Math.floor((Date.now() - t) / 60e3); return d < 1 ? 'şimdi' : d < 60 ? d + ' dk önce' : d < 1440 ? Math.floor(d / 60) + ' sa önce' : saatYaz(t); };
  const sonYazilar = () => [...yazilar].flatMap(([yer, l]) => l.map((m) => ({ ...m, yer, o: m }))).filter((m) => !m.x && !m.hs && (m.y || Date.now() - m.t < TAZE)).sort((a, b) => (b.y ?? 0) - (a.y ?? 0) || b.t - a.t);
  // sağa kaydırınca silinir: satır tek başına, başlık hepsini
  const sil = (l) => { for (const m of l) m.o.x = 1; kaydet(); akisGoster(); };
  function kaydir(n, silinen) {
    n.onpointerdown = (e) => { if (e.button) return; suruk = { n, x: e.clientX, d: 0 }; n.classList.remove('birak'); };
    n.onpointermove = (e) => { if (suruk?.n !== n) return; suruk.d = Math.max(0, e.clientX - suruk.x); if (suruk.d > 6) { try { n.setPointerCapture(e.pointerId); } catch { /* parmak kalktı */ } n.style.transform = `translateX(${suruk.d}px)`; n.style.opacity = Math.max(0.15, 1 - suruk.d / 200); } };
    const son = (gec) => { if (suruk?.n !== n) return; const d = suruk.d; suruk = null; if (d > 6) n.dataset.sur = 1; n.classList.add('birak'); if (gec && d > 60) { n.style.transform = 'translateX(110%)'; n.style.opacity = 0; setTimeout(() => sil(silinen()), 170); } else { n.style.transform = n.style.opacity = ''; setTimeout(() => delete n.dataset.sur, 50); } };
    n.onpointerup = () => son(true); n.onpointercancel = () => son(false);
  }
  function akisGizle() { balonlar.hidden = true; akisOz = ''; }
  // her değişince ve saniyede birkaç kez çağrılır; görünen değişmediyse dokunmaz
  function akisGoster() {
    if (suruk) return; // parmak üstündeyken yeniden çizilmez
    const hepsi = kok.hidden && benim() ? sonYazilar() : []; if (!hepsi.length) { if (!balonlar.hidden) akisGizle(); return; }
    const dokun = document.body.classList.contains('dokun'), l = hepsi.slice(0, dokun ? 2 : 4), n = hepsi.filter((m) => m.y).length;
    balonlar.classList.toggle('sonuk', !n && Date.now() - l[0].t > SONUK); balonlar.classList.toggle('sus', benim().dr === 'mes'); // meşgulken yanıp sönmez
    const oz = JSON.stringify([n, kol.bagli, tusMarka(), l.map((m) => [m.t, m.m, m.yer, m.y, onceYaz(m.t)])]); if (oz === akisOz) return; akisOz = oz;
    const no = l[0].t + l[0].m, yeni = no !== sonNo; sonNo = no;
    const bas = el('span', { textContent: 'Sohbet' }), tus = el('span'); if (n) bas.append(el('span', { className: 'yn', textContent: n > 9 ? '9+ yeni' : n + ' yeni' }));
    if (kol.bagli) tus.innerHTML = n ? tusCiz('L3') : ''; else if (matchMedia('(pointer: coarse)').matches) tus.textContent = 'dokun'; else tus.innerHTML = tusCiz('Y');
    const ust = el('div', { className: 'ipucu' }, bas, tus, el('button', { className: 'sil', textContent: '✕', title: 'Temizle', ariaLabel: 'Bildirimleri temizle', onclick: () => sil(hepsi) })); ust.style.gap = '6px'; bas.style.flex = 1; kaydir(ust, () => hepsi);
    balonlar.style.transform = ''; balonlar.replaceChildren(ust, ...l.map((m, i) => {
      const kisi = m.ben ? 'Sen' + (m.yer === HERKES ? '' : ` → ${adlar.get(m.yer) ?? ''}`) : m.ad + (m.yer === HERKES ? '' : ' (yalnız sana)');
      const b = el('button', { className: 'satir' + (m.y ? ' okn' : '') + (m.y && Date.now() - m.t < 3e3 ? ' vur' : '') + (!i && yeni ? ' yeni' : ''), onclick: () => { if (!b.dataset.sur) balonAc(m.yer); } }, el('time', { textContent: onceYaz(m.t), title: saatYaz(m.t) }), el('span', { className: 'yz' }, el('b', { textContent: kisi + ': ' }), m.m)); kaydir(b, () => [m]);
      b.style.setProperty('--r', m.ben ? '#ffd166' : m.r ?? '#8fd0ff'); return b;
    }));
    balonlar.hidden = false;
  }
  // yer verilmezse (kolda L3) okunmamış son yazışmayı açar
  function balonAc(yer) { if (yer === undefined) { if (balonlar.hidden || !okunmadi.size) return false; yer = [...okunmadi.keys()].at(-1); } ac(true); if (!kok.hidden) sec(yer); return true; }
  function geldi(yer, k, yazi, hs) {
    const m = temizle(yazi); if (!m) return;
    adlar.set(k.id, k.ad); if (hs) return; // sesli söz duyulur, sohbette yer kaplamaz
    const gor = !kok.hidden && kim === yer && !document.hidden;
    ekle(yer, { ad: k.ad, r: renk(k.yer), m, t: Date.now(), ...(gor ? {} : { y: 1 }) }); if (gor) return;
    okunmadi.set(yer, Math.min(99, (okunmadi.get(yer) ?? 0) + 1)); kaydet(); rozetCiz(); if (!kok.hidden) kisilerCiz();
    const dr = benim()?.dr; if (dr === 'mes') return; // meşgulken yalnız sayı artar
    if (!UZAK.includes(dr)) tikSesi();
    akisGoster();
  }
  async function ozelGeldi(k, z) {
    if (!ozel || !k.pk || typeof z?.iv !== 'string' || typeof z?.c !== 'string' || z.c.length > 3000) return;
    let v; try { v = await coz(k, z); } catch { return; }
    if (v.al) { const b = bekleyenler.get(v.al); if (b && b.kim === k.id) { bekleyenler.delete(v.al); b.m.hal = 1; kaydet(); if (kim === b.kim && !kok.hidden) akisCiz(); } return; }
    if (typeof v.no !== 'string') return;
    sifrele(k, { al: v.no }).then((oz) => kisiyeYolla(k, { oz })).catch(() => {});
    const a = k.id + v.no; if (alinan.has(a) || cokHizli(k.id)) return;
    alinan.add(a); if (alinan.size > 300) alinan.delete(alinan.values().next().value);
    geldi(k.id, k, v.m);
  }

  setInterval(() => { dugme.hidden = !benim(); if (!benim()) { if (!kok.hidden) ac(false); if (!balonlar.hidden) akisGizle(); return; } akisGoster(); if (!kok.hidden) { kisilerCiz(); kimeCiz(); sesCiz(); } }, 300);
  rozetCiz();
  return {
    dugme, ac, balonAc: () => balonAc(), durumSecimi: () => durumSecimi().kok, ozelGeldi, durumDegis,
    odadan(k, yazi, hs) { if (cokHizli(k.id)) return false; geldi(HERKES, k, yazi, hs); return true; },
    // sesli hazır söz her zaman tekneye söylenir
    soyle(yazi, hs) { const once = kim; kim = HERKES; const oldu = gonder(yazi, hs); kim = once; return oldu; },
    temizle() { yazilar.clear(); okunmadi.clear(); adlar.clear(); kim = HERKES; kaydet(); rozetCiz(); }, // başka odaya geçince
    kaptanla(f) { kaptanla = f; },
    get acik() { return !kok.hidden; }, get anahtar() { return acikAnahtar; }, get okunmamis() { return toplam(); },
  };
}
