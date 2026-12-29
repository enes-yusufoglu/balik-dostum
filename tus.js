// Yazının içindeki tuş adlarını gerçek görünüşüyle çizer: DualSense düğmesi, klavye tuşu, fare
import { gorunenTus, degistiMi } from './tusceviri.js';
const SEKIL = {
  '✕': ['#8db8ff', '<path d="M7.500 7.500l9 9M16.500 7.500l-9 9"/>'], '◯': ['#ff7f86', '<circle cx="12" cy="12" r="5"/>'],
  '▢': ['#f0a3da', '<rect x="7.500" y="7.500" width="9" height="9" rx=".6"/>'], '△': ['#5fdcb4', '<path d="M12 6.800l5.200 9H6.800z"/>'],
};
SEKIL['○'] = SEKIL['◯']; SEKIL['□'] = SEKIL['▢'];
const YON = { '↑': 'M9.500 3h5v5L12 10.500 9.500 8z', '↓': 'M9.500 21h5v-5L12 13.500 9.500 16z', '←': 'M3 9.500v5h5l2.500-2.500L8 9.500z', '→': 'M21 9.500v5h-5L13.500 12 16 9.500z' };
let kolda = false, xbox = false;
export const tusKol = (v, marka) => { kolda = v; xbox = marka === 'xbox'; };
export const tusMarka = () => (kolda ? (xbox ? 'xbox' : 'ps') : '');
const X_HARF = { '✕': ['A', '#7fd069'], '◯': ['B', '#ff7f86'], '○': ['B', '#ff7f86'], '▢': ['X', '#8db8ff'], '□': ['X', '#8db8ff'], '△': ['Y', '#ffd166'] };
const X_AD = { L1: 'LB', R1: 'RB', L2: 'LT', R2: 'RT', L3: 'LS', R3: 'RS', Create: 'View', Options: 'Menu' };
const ad = (t) => ` class="tus" role="img" aria-label="${t}"`;
const kap = (t) => `<kbd class="tus kap">${t}</kbd>`;
const fare = (yan) => `<svg${ad(yan === 'orta' ? 'Fare tekerleği' : yan + ' tık')} viewBox="0 0 18 24"><rect x="2" y="1.500" width="14" height="21" rx="7" fill="#1b2a35" stroke="#dcebf2" stroke-width="1.600"/>${yan === 'Sol' ? '<path d="M9 2.300a6.200 6.200 0 0 0-6.200 6.200V10H9z" fill="#ffd166"/>' : yan === 'Sağ' ? '<path d="M9 2.300a6.200 6.200 0 0 1 6.200 6.200V10H9z" fill="#ffd166"/>' : ''}<path d="M2 10h14M9 2v8" stroke="#dcebf2" stroke-width="1.200"/><rect x="7.600" y="4.500" width="2.800" height="4.500" rx="1.400" fill="${yan === 'orta' ? '#ffd166' : '#dcebf2'}"/></svg>`;
const yaz = (t) => (xbox && X_AD[t]) || t;
export function tusCiz(t) {
  if (!degistiMi(kolda)) return tusHam(t);
  if (/^[↑↓←→][ ↑↓←→]*$/.test(t)) { const l = [...t].filter((x) => YON[x]); return l.some((x) => gorunenTus(x, kolda)) ? l.map((x) => tusHam(gorunenTus(x, kolda) ?? x)).join('') : tusHam(t); }
  if (t === 'WASD' && !kolda) return [...t].map((x) => kap(gorunenTus(x, false) ?? x)).join('');
  return tusHam(gorunenTus(t, kolda) ?? t);
}
// atama uygulanmadan, verilen tuşun kendisi
export function tusHam(t, kolGibi = kolda) {
  if (xbox && X_HARF[t]) return `<svg${ad(X_HARF[t][0])} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#15191f" stroke="#ffffff40"/><text x="12" y="17" font-size="14" font-weight="800" font-family="system-ui" text-anchor="middle" fill="${X_HARF[t][1]}">${X_HARF[t][0]}</text></svg>`;
  if (SEKIL[t]) return `<svg${ad(t)} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#15191f" stroke="#ffffff40"/><g fill="none" stroke="${SEKIL[t][0]}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SEKIL[t][1]}</g></svg>`;
  if (/^[RL]2$/.test(t)) return `<span class="tus tetik ${t[0] === 'L' ? 'sola' : ''}">${yaz(t)}</span>`;
  if (/^[RL]1$/.test(t)) return `<span class="tus omuz">${yaz(t)}</span>`;
  if (/^[RL]3$/.test(t)) return `<span class="tus cubuk">${yaz(t)}</span>`;
  if (t === 'LS' || t === 'RS') return `<svg${ad(t === 'LS' ? 'Sol çubuk' : 'Sağ çubuk')} viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.500" fill="#15191f" stroke="#ffffff80"/><path d="M12 0l3 3H9zM12 24l3-3H9zM0 12l3-3v6zM24 12l-3-3v6z" fill="#fff"/><text x="12" y="15" font="700 8px system-ui" font-size="8" font-weight="800" text-anchor="middle" fill="#fff">${t[0]}</text></svg>`;
  if (t === 'Kol') return `<svg${ad('Kolu kaldır')} viewBox="0 0 34 24"><path d="M8 9h18c4 0 6 8 6.500 12 .4 3-3.500 3-5 0l-2-4h-17l-2 4c-1.500 3-5.400 3-5 0C2 17 4 9 8 9z" fill="#eef3f6" stroke="#15191f"/><path d="M17 0l4 4.500h-2.500V8h-3V4.500H13z" fill="#ffd166"/></svg>`;
  if (t === 'Pad') return xbox ? '' : `<svg${ad('Dokunmatik yüzey')} viewBox="0 0 34 24"><rect x="2" y="4" width="30" height="16" rx="4" fill="#15191f" stroke="#ffffff90" stroke-width="1.500"/><circle cx="17" cy="12" r="3.500" fill="#ffd166"/></svg>`;
  if (t === 'Create' || t === 'Options' || t === 'Mik tuşu' || t === 'Yüzey') return `<span class="tus omuz">${t === 'Mik tuşu' ? 'Mik' : yaz(t)}</span>`;
  if (t === 'Sol tık' || t === 'Sağ tık') return fare(t.slice(0, 3));
  if (t === 'Tekerlek') return fare('orta');
  if (/^[↑↓←→]/.test(t)) {
    const l = [...t].filter((x) => YON[x]);
    return kolGibi ? `<svg${ad('Yön tuşu ' + l.join(''))} viewBox="0 0 24 24">${Object.entries(YON).map(([k, d]) => `<path d="${d}" fill="${l.includes(k) ? '#fff' : '#ffffff38'}" stroke="#0006" stroke-width=".6"/>`).join('')}</svg>` : l.map(kap).join('');
  }
  return kap(t);
}
const DUZEN = /Sol tık|Sağ tık|Mik tuşu|Tekerlek|(?<![\p{L}\d])(?:[RL][123]|Create|Options|Enter|Esc|Shift|Boşluk|Tab|WASD)(?![\p{L}\d])|[✕◯○▢□△]|[↑↓←→](?: ?[↑↓←→])*|(?<![\p{L}\d.])[A-Z](?=(?:[/·] ?[A-Z])*(?::| ?\))|(?: [A-Z])+\)|\/[A-Z]:)/gu;
const kac = (m) => m.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// düz yazı → güvenli HTML; "R2: sar" → [R2] sar
export const tusla = (m) => { let son = 0, h = ''; for (const e of String(m).matchAll(DUZEN)) { h += kac(m.slice(son, e.index)) + tusCiz(e[0]); son = e.index + e[0].length; if (m[son] === ':' && m[son + 1] === ' ') son++; } return h + kac(String(m).slice(son)); };
export const tusDizi = (m) => m.split('|').map(tusCiz).join('');

const stil = document.createElement('style');
stil.textContent = `
.tus{display:inline-flex;align-items:center;justify-content:center;vertical-align:-.32em;margin:0 .12em;text-shadow:none;flex:none} svg.tus{height:1.55em;width:auto}
.tus.kap{font:700 .82em/1 system-ui;min-width:1.75em;height:1.7em;padding:0 .45em;border-radius:.36em;color:#14212b;background:linear-gradient(#fff,#d5dfe5);border:1px solid #8fa3af;border-bottom-width:3px;box-sizing:border-box}
.tus.tetik,.tus.omuz,.tus.cubuk{font:800 .76em/1 system-ui;color:#fff;background:linear-gradient(#3a424c,#15191f);border:1px solid #ffffff55;box-sizing:border-box}
.tus.tetik{width:2.3em;height:2.1em;border-radius:1.1em .5em .45em .45em;padding-top:.15em} .tus.tetik.sola{border-radius:.5em 1.1em .45em .45em}
.tus.omuz{min-width:2.5em;height:1.6em;padding:0 .5em;border-radius:.8em} .tus.cubuk{width:2.1em;height:2.1em;border-radius:50%;box-shadow:inset 0 0 0 .22em #15191f,inset 0 0 0 .3em #ffffff35;font-size:.7em}`;
document.head.append(stil);
