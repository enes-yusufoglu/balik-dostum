// Tuş ataması: basılan tuş oyuna girmeden önce, seçilen işin tuşuna çevrilir. Oyunun geri kalanı hep özgün tuşları görür.
const YER = 'balik-tusata', DUZ = /^(?:Enter|NumpadEnter|Escape|Space|Tab|Arrow\w+)$/;
let at = { k: {}, p: {}, ad: {} };
try { const d = JSON.parse(localStorage.getItem(YER) || 'null'); if (d && typeof d === 'object') at = { k: d.k || {}, p: d.p || {}, ad: d.ad || {} }; } catch { /* bozuk kayıt: özgün tuşlar */ }
let kTers = {}, kVar = false, pVar = false;
const kur = () => { kTers = Object.fromEntries(Object.entries(at.k).map(([is, t]) => [t, is])); kVar = Object.keys(at.k).length > 0; pVar = Object.keys(at.p).length > 0; };
kur();
const sakla = () => { kur(); try { if (kVar || pVar) localStorage.setItem(YER, JSON.stringify(at)); else localStorage.removeItem(YER); } catch { /* gizli sekme */ } };
const basili = new Map();
const yazili = (e) => e.target?.closest?.('input,textarea,[contenteditable]');
const ek = (e) => (e.code.startsWith('Shift') || e.code.startsWith('Alt') ? '' : e.altKey ? 'Alt+' : e.shiftKey ? 'Shift+' : '');
export const ceviri = {
  dene: false, dinle: null, kolDinle: null, pencere: () => false,
  tus: (is) => at.k[is] ?? is, kolTus: (is) => at.p[is] ?? is,
  ozel: (kol) => (kol ? pVar : kVar),
  // tuşu işe bağlar; o tuşun eski işi, boşalan tuşa geçer
  sahibi(kol, tus, isler) { const m = kol ? at.p : at.k; return isler.find((is) => (m[is] ?? is) === tus); },
  ata(kol, is, tus, isler, yazi) {
    const m = kol ? at.p : at.k, eski = m[is] ?? is, oteki = this.sahibi(kol, tus, isler);
    if (tus === eski) return;
    m[is] = tus; if (oteki && oteki !== is) m[oteki] = eski;
    if (yazi && !kol) at.ad[tus] = yazi;
    for (const i of Object.keys(m)) if (m[i] === i) delete m[i];
    sakla();
  },
  sifirla(kol) { if (kol) at.p = {}; else { at.k = {}; at.ad = {}; } sakla(); },
  yazi: (t) => at.ad[t],
};
addEventListener('keydown', (e) => {
  if (!e.code || !(e.isTrusted || ceviri.dene)) return;
  if (ceviri.dinle) { ceviri.dinle(e, true); e.preventDefault(); e.stopImmediatePropagation(); return; }
  if (!kVar || yazili(e)) return;
  let c;
  if (e.repeat && basili.has(e.code)) c = basili.get(e.code);
  else if (e.code === 'Escape' || (DUZ.test(e.code) && ceviri.pencere())) c = e.code;
  else { const x = ek(e); c = (x && kTers[x + e.code]) || kTers[e.code] || (e.code in at.k ? null : e.code); }
  basili.set(e.code, c);
  if (c === null) { e.preventDefault(); e.stopImmediatePropagation(); } else if (c !== e.code) { e.preventDefault(); Object.defineProperty(e, 'code', { value: c }); }
}, true);
addEventListener('keyup', (e) => {
  if (!e.code || !(e.isTrusted || ceviri.dene)) return;
  if (ceviri.dinle) { ceviri.dinle(e, false); e.stopImmediatePropagation(); return; }
  if (!basili.has(e.code)) return;
  const c = basili.get(e.code); basili.delete(e.code);
  if (c === null) e.stopImmediatePropagation(); else if (c !== e.code) Object.defineProperty(e, 'code', { value: c });
}, true);
addEventListener('blur', () => basili.clear());

export const KOL_AD = { carpi: '✕', daire: '◯', kare: '▢', ucgen: '△', l1: 'L1', r1: 'R1', l3: 'L3', r3: 'R3', yukariTus: '↑', asagiTus: '↓', solTus: '←', sagTus: '→', options: 'Options', create: 'Create' };
const kopya = {};
export function kolCevir(v) {
  if (!v || !(pVar || ceviri.kolDinle)) return v;
  for (const t in kopya) kopya[t] = undefined; // eski örnekten iz kalmasın
  Object.assign(kopya, v);
  if (ceviri.kolDinle) { for (const t in KOL_AD) kopya[t] = false; ceviri.kolDinle(Object.keys(KOL_AD).find((t) => v[t])); return kopya; }
  for (const is in at.p) kopya[is] = !!v[at.p[is]];
  return kopya;
}

const OK = { '↑': 'ArrowUp', '↓': 'ArrowDown', '←': 'ArrowLeft', '→': 'ArrowRight' }, OK_T = Object.fromEntries(Object.entries(OK).map(([a, b]) => [b, a]));
const SABIT = { Enter: 'Enter', Space: 'Boşluk', Tab: 'Tab', ShiftLeft: 'Shift', ShiftRight: 'Sağ Shift', Backspace: 'Silme', Delete: 'Delete', Home: 'Home', End: 'End', PageUp: 'PgUp', PageDown: 'PgDn', Insert: 'Insert' };
const YAZI_K = { Enter: 'Enter', 'Boşluk': 'Space', Tab: 'Tab', Shift: 'ShiftLeft', ...OK };
export const tusAdi = (t) => { const i = t.lastIndexOf('+'), on = t.slice(0, i + 1), c = t.slice(i + 1); return on + (OK_T[c] ?? SABIT[c] ?? (/^Key[A-Z]$/.test(c) ? c[3] : /^Digit\d$/.test(c) ? c[5] : at.ad[t] || c.replace('Numpad', 'Num '))); };
const KOL_T = { ...Object.fromEntries(Object.entries(KOL_AD).map(([a, b]) => [b, a])), '○': 'daire', '□': 'kare' };
// yazılardaki tuş adının oyuncunun atadığı karşılığı; değişmediyse null
export function gorunenTus(t, kolda) {
  if (kolda) { const is = KOL_T[t]; return is && at.p[is] ? KOL_AD[at.p[is]] : null; }
  const is = YAZI_K[t] ?? (/^[A-Z]$/.test(t) ? 'Key' + t : /^\d$/.test(t) ? 'Digit' + t : null);
  return is && at.k[is] ? tusAdi(at.k[is]) : null;
}
export const degistiMi = (kolda) => (kolda ? pVar : kVar);
