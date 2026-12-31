// Kol bağlı ama jiroskopu kapalıysa oyunun içinde küçük bir kart çıkar: tek dokunuşla açılır.
// Ayarlar'daki "Jiroskop" satırı da aynı işi buradan yapar.
import { kol } from './dualsense.js';
import { telKol } from './telkol.js';
import { ayar } from './ayar.js';

const bekle = (ms) => new Promise((t) => setTimeout(t, ms)), DS4 = /05c4|09cc|0ba0|dualshock/i;
export const jiroEksik = () => !!kol.duz && kol.duz.marka === 'ps' && !DS4.test(kol.duz.id ?? '') && kol.yalin && ayar.jiro === 'kol';
export const jiroVar = () => (kol.aygit?.opened && kol._geldi && !kol.yalin) || telKol.acik;

let suruyor = false;
// kolun kendi jiroskopu: tarayıcının listesinden kol seçilir. Sonuç: [oldu mu, söylenecek söz]
export async function kolJiro(kolBagla) {
  if (!navigator.hid) return [false, telKol.engel()];
  if (suruyor) return [false, 'Bağlanıyor…'];
  suruyor = true;
  try {
    const s = await kolBagla(); for (let i = 0; s === true && !kol._geldi && i < 60; i++) await bekle(100);
    if (s === true && kol._geldi) return [true, 'Jiroskop açık. Kolu rahat tut, kamış kolunla birlikte kalkar.'];
    if (s === true) return [false, 'Kol açıldı ama hareket bilgisi gelmedi. Kolu PS tuşuna 10 saniye basarak kapat, yeniden aç, bir daha dene.'];
    if (s?.name === 'SecurityError') return [false, 'Bu düğmeye kolla değil, ekrana dokunarak bas.'];
    if (s?.message) return [false, 'Kol açılamadı. Kolu kullanan başka uygulama ya da sekme varsa kapat, yeniden dene. (' + s.message + ')'];
    return [false, telKol.android ? 'Kol seçilmedi. Listede kol yoksa bu telefon kolu tarayıcıya açmıyor (Android 17 gerekir).' : 'Kol seçilmedi. Listede yoksa önce Bluetooth’tan eşleştir.'];
  } finally { suruyor = false; }
}
// telefon tutucuyla kola takılıysa onun jiroskopu kolunki yerine geçer
export async function telefonJiro() {
  if (!(await telKol.sec('takili'))) return [false, 'Hareket izni verilmedi. Yeniden dokun, çıkan soruya izin ver.'];
  for (let i = 0; i < 40 && !telKol.acik; i++) await bekle(100);
  if (telKol.acik) return [true, 'Telefonun jiroskopu kolun yerine geçti. Telefon kolda takılı kalsın.'];
  return telKol.egim ? [true, 'Telefonu kola tak ve bir an kıpırdatmadan tut: jiroskop o anda açılır.'] : (telKol.sec('kol'), [false, 'Bu cihazdan hareket bilgisi gelmiyor.']);
}

export function jiroKartKur({ kolBagla, mesgul }) {
  const el = (t, o, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
  const stil = el('style', { textContent: `#jiroKart{position:fixed;text-shadow:none;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:30;box-sizing:border-box;width:min(350px,calc(100vw - 24px));padding:12px 14px;border:1px solid var(--cizgi);border-radius:14px;background:var(--panel);color:var(--krem);font:14px/1.4 system-ui;box-shadow:0 8px 26px #0007}
body:not(.dokun) #jiroKart{bottom:136px} #jiroKart[hidden]{display:none} #jiroKart *{text-shadow:none} #jiroKart b{display:block;font:700 19px/1.15 var(--baslik);padding-right:40px} #jiroKart p{margin:5px 0 10px;color:var(--soluk)} #jiroKart .d{display:flex;flex-wrap:wrap;gap:8px}
#jiroKart button{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;padding:0 16px;border-radius:10px;display:grid;place-items:center;font-weight:700;background:var(--altin);color:var(--koyu);flex:1 1 auto;text-align:center} #jiroKart button.iki{background:var(--kart);color:var(--krem);box-shadow:inset 0 0 0 1px var(--cizgi)} #jiroKart button[disabled]{opacity:.5}
#jiroKart button.x{position:absolute;right:4px;top:4px;width:44px;min-height:44px;padding:0;background:none;color:var(--soluk);font-size:22px;flex:none} #jiroKart button:focus-visible{outline:2px solid var(--krem);outline-offset:2px}` });
  const soz = el('p'), dg = el('div', { className: 'd' }), kart = el('div', { id: 'jiroKart', hidden: true }, el('b', { textContent: 'Kolun jiroskopu kapalı' }), soz, dg, el('button', { className: 'x', textContent: '×', ariaLabel: 'Kapat', onclick: () => { kapali = true; kart.hidden = true; } }));
  document.head.append(stil); document.body.append(kart);
  let kapali = false, sonu = 0, kolu = null, isde = false;
  const yap = async (is) => {
    isde = true; soz.textContent = 'Bağlanıyor…'; for (const b of dg.children) b.disabled = true;
    let s; try { s = await is(); } catch (e) { s = [false, String(e?.message ?? e)]; }
    isde = false; dugmeler(s[0]); soz.textContent = s[1]; if (s[0]) sonu = performance.now() + 5000;
  };
  function dugmeler(oldu) {
    dg.replaceChildren(); if (oldu) return;
    if (navigator.hid) dg.append(el('button', { textContent: 'Jiroskopu aç', onclick: () => yap(() => kolJiro(kolBagla)) }));
    if (telKol.var && document.body.classList.contains('dokun')) dg.append(el('button', { className: navigator.hid ? 'iki' : '', textContent: 'Telefonunkini kullan', onclick: () => yap(telefonJiro) }));
  }
  function kur() { dugmeler(false); soz.textContent = navigator.hid ? 'Dokun, çıkan listeden DualSense’i seç. Kamış bilgisayardaki gibi kolunla oynar.' : telKol.engel() + (telKol.var ? ' Telefonu tutucuyla kola takarsan onun jiroskopu kullanılır.' : ''); }
  setInterval(() => {
    if (!kol.bagli) { kolu = null; if (!isde && !sonu) kart.hidden = true; }
    if (sonu) { if (performance.now() > sonu) { sonu = 0; kart.hidden = true; } return; }
    if (isde) return;
    const gor = !kapali && jiroEksik() && !mesgul() && (!!navigator.hid || telKol.var || !telKol.engel()); if (gor && kolu !== kol.duz.id) { kolu = kol.duz.id; kur(); }
    if (kart.hidden === gor) kart.hidden = !gor;
  }, 500);
}
