// Banka defteri: hesaptaki para, son hareketler, arkadaşlarla borç alacak. Yalnız bu cihazda durur.
// Toplam para para.js'tedir; buradaki 'hesap' onun bankada duran parçasıdır. Kayıt silinse bile para eksilmez, hepsi cepte sayılır.
import { kayit } from './kayit.js';
let kim = null, D = null;
const AD = () => 'balik-banka-' + kayit.id;
function defter() {
  if (D && kim === kayit.id) return D;
  kim = kayit.id; let v = null; try { v = JSON.parse(localStorage.getItem(AD())); } catch { /* bozuk ya da gizli pencere */ }
  const dost = {}; for (const [k, d] of Object.entries(v?.dost ?? {})) if (Number.isFinite(d?.n) && d.n) dost[k] = { ad: String(d.ad ?? 'Arkadaşın').slice(0, 24), n: Math.round(d.n) };
  return (D = { hesap: Math.max(0, Math.round(+v?.hesap || 0)), son: (Array.isArray(v?.son) ? v.son : []).filter((s) => Array.isArray(s) && Number.isFinite(s[2])).slice(0, 12), dost });
}
const yaz = () => { try { localStorage.setItem(AD(), JSON.stringify(D)); } catch { /* gizli pencere */ } };
export const banka = {
  get hesap() { return defter().hesap; },
  yap(n) { const d = defter(), y = Math.max(0, Math.round(n)); if (y !== d.hesap) { d.hesap = y; yaz(); } },
  get son() { return defter().son; },
  isle(soz, n) { const d = defter(); d.son.unshift([Date.now(), soz, Math.round(n)]); d.son.length = Math.min(12, d.son.length); yaz(); },
  // artı: o sana borçlu, eksi: sen ona borçlusun
  dost: (id) => defter().dost[id]?.n ?? 0,
  get dostlar() { return Object.entries(defter().dost).map(([id, d]) => ({ id, ...d })); },
  dostYaz(id, ad, n) { const d = defter(), y = (d.dost[id]?.n ?? 0) + Math.round(n); if (y) d.dost[id] = { ad, n: y }; else delete d.dost[id]; yaz(); },
};
export const BANKAMATIK = [-1.15, 24.3]; // iskelede x, z: marketle balıkhanenin arası
