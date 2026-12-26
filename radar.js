// Yön göstergesi: ortada sen, yukarısı baktığın yer. Balıklar gerçekten hangi yandaysa orada görünür.
import { TURLER } from './turler.js';
import { balikCiz } from './balikcizim.js';
import { BAS, KIC, genislik } from './tekne.js';

const T = document.createElement('canvas'), yazi = document.createElement('div'), kutu = document.createElement('div');
kutu.id = 'radar'; T.width = T.height = 400; kutu.append(T, yazi); document.body.append(kutu);
const stil = document.createElement('style');
stil.textContent = `#radar{position:fixed;right:12px;bottom:calc(var(--bulucuUst,260px) + 8px);width:190px;pointer-events:none;text-align:center;z-index:2} #radar canvas{display:block;width:100%;aspect-ratio:1;border-radius:50%;box-shadow:0 4px 16px #0006}
#radar div{display:inline-block;margin-top:4px;padding:3px 10px;border-radius:10px;background:var(--zemin);border:1px solid var(--cizgi);color:#eef6fa;font:700 12.5px system-ui;white-space:nowrap} #radar div:empty{display:none}
#radar[hidden],body.kiyi #radar,body:is([data-hal=tuttun],[data-hal=dumen]) #radar{display:none} body.perde #radar{visibility:hidden}
@media (max-height:640px){#radar{width:150px}} @media (max-height:520px){#radar{width:120px}}
body.dokun #radar{right:var(--sag);bottom:auto;top:var(--radarUst,150px);width:104px} body.dokun #radar div{font-size:11px;padding:2px 7px;position:absolute;right:100%;top:50%;transform:translateY(-50%);margin:0 4px 0 0} body.dokun:is([data-hal=cekim],[data-hal=kaldir],[data-hal=guverte]) #radar{display:none} @media (orientation:portrait){body.dokun #radar div{position:static;transform:none;margin:4px 0 0}} body.dokun:not([data-hal=dumen]) #harita{display:none}`;
document.head.append(stil);
const c = T.getContext('2d'), E = 400, O = 200, R = 178, UZAK = 24; // m
const resim = {};
const siluet = (id) => { if (!resim[id]) { const t = document.createElement('canvas'); t.width = 120; t.height = 66; const x = t.getContext('2d'); balikCiz(x, TURLER[id], 60, 33, 92, {}); resim[id] = t; } return resim[id]; };
const YON = ['ön', 'sağ ön', 'sağ', 'sağ arka', 'arka', 'sol arka', 'sol', 'sol ön'];
export const yonAdi = (x, y) => YON[(Math.round(Math.atan2(x, y) / (Math.PI / 4)) + 8) % 8]; // x: sağa, y: ileri
const uz = (m) => R * Math.min(1, m / UZAK) ** 0.8; // yakın olanlar biraz açılır
let son = 0;

export function radarCiz({ acik, konum, yaw, balik, yem, suda, yanki, fov = 1, kesit }) {
  if (kutu.hidden === acik) kutu.hidden = !acik;
  const an = performance.now(); if (!acik || an - son < 90 || !kutu.offsetWidth) return; son = an;
  const cy = Math.cos(yaw), sy = -Math.sin(yaw), bk = E / T.offsetWidth, yz = (p) => p * bk;
  const goz = (x, z) => { const a = x - konum.x, b = z - konum.z; return [a * cy + b * sy, a * sy - b * cy]; }; // [sağa, ileri]
  const nokta = ([s, i]) => { const m = Math.hypot(s, i) || 1e-6, r = uz(m) / m; return [O + s * r, O - i * r]; };
  c.clearRect(0, 0, E, E);
  c.save(); c.beginPath(); c.arc(O, O, R + 20, 0, 7); c.clip();
  const g = c.createRadialGradient(O, O, 10, O, O, R + 20); g.addColorStop(0, '#12688ae8'); g.addColorStop(1, '#04202fee'); c.fillStyle = g; c.fillRect(0, 0, E, E);
  // görüş alanı
  c.fillStyle = '#ffffff1f'; c.beginPath(); c.moveTo(O, O); c.arc(O, O, R + 20, -Math.PI / 2 - fov / 2, -Math.PI / 2 + fov / 2); c.fill();
  c.strokeStyle = '#ffffff30'; c.lineWidth = 2; for (const m of [5, 12, 24]) { c.beginPath(); c.arc(O, O, uz(m), 0, 7); c.stroke(); }
  c.beginPath(); c.moveTo(O, O - R); c.lineTo(O, O + R); c.moveTo(O - R, O); c.lineTo(O + R, O); c.strokeStyle = '#ffffff18'; c.stroke();
  // tekne
  c.beginPath(); for (const y of [1, -1]) for (let i = 0; i <= 12; i++) { const s = y > 0 ? i / 12 : 1 - i / 12, z = BAS + (KIC - BAS) * s; c.lineTo(...nokta(goz(y * genislik(z), z))); }
  c.closePath(); c.fillStyle = '#f3ead6d0'; c.fill(); c.strokeStyle = '#2c6e9b'; c.lineWidth = 4; c.stroke();
  { const [x, y] = nokta(goz(0, BAS + 1.6)); c.fillStyle = '#2c6e9b'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } // baş taraf
  if (kesit) { const [s, i] = goz(kesit.x, kesit.z); c.strokeStyle = '#8fd0ff'; c.lineWidth = 3; c.setLineDash([4, 8]); c.beginPath(); for (let k = -14; k <= 14; k += 2) c.lineTo(...nokta([s + k, i])); c.stroke(); c.setLineDash([]); } // alttaki kesitin geçtiği yer
  for (const y of balik.yemler) { const [x, z] = nokta(goz(y.x, y.z)); c.fillStyle = '#e0b56caa'; c.beginPath(); c.arc(x, z, 9, 0, 7); c.fill(); }
  let yakin = null, n = 0;
  for (const b of balik.liste) {
    const p = goz(b.x, b.z), m = Math.hypot(...p); if (m > UZAK + 3) continue; n++;
    const [x, y] = nokta(p); if (!b.mesgul && (!yakin || m < yakin.m)) yakin = { m, x, y, ad: yonAdi(...p), derin: -b.y };
    c.globalAlpha = Math.min(1, (UZAK + 3 - m) / 3);
    if (yanki) { c.fillStyle = b.mesgul ? '#ff7a4a' : '#ffd166'; c.beginPath(); c.arc(x, y, yz(3 + Math.min(4, b.uzunluk / 18)), 0, 7); c.fill(); }
    else { const w = yz(14 + Math.min(14, b.uzunluk * 0.28)), hx = Math.cos(b.aci) * cy - Math.sin(b.aci) * sy; c.save(); c.translate(x, y); c.fillStyle = b.mesgul ? '#ff7a4a66' : '#ffe9a045'; c.beginPath(); c.ellipse(0, 0, w * 0.56, w * 0.36, 0, 0, 7); c.fill(); c.scale(hx < 0 ? -1 : 1, 1); c.drawImage(siluet(b.id), -w / 2, -w * 0.275, w, w * 0.55); c.restore(); }
  }
  c.globalAlpha = 1;
  if (yakin) { c.strokeStyle = '#ffd166'; c.lineWidth = yz(1.6); c.beginPath(); c.arc(yakin.x, yakin.y, yz(11), 0, 7); c.stroke(); }
  if (suda) { const [x, y] = nokta(goz(yem.x, yem.z)); c.strokeStyle = '#fff'; c.lineWidth = yz(1.2); c.setLineDash([8, 7]); c.beginPath(); c.moveTo(O, O); c.lineTo(x, y); c.stroke(); c.setLineDash([]); c.fillStyle = '#ff4f4f'; c.beginPath(); c.arc(x, y, yz(4), 0, 7); c.fill(); c.strokeStyle = '#fff'; c.stroke(); }
  c.fillStyle = '#ffd166'; c.strokeStyle = '#10222c'; c.lineWidth = 3; c.beginPath(); c.moveTo(O, O - yz(9)); c.lineTo(O + yz(6), O + yz(6)); c.lineTo(O, O + yz(3)); c.lineTo(O - yz(6), O + yz(6)); c.closePath(); c.fill(); c.stroke();
  c.restore();
  c.strokeStyle = '#96cde4aa'; c.lineWidth = 5; c.beginPath(); c.arc(O, O, R + 18, 0, 7); c.stroke();
  c.font = `800 ${yz(10.5)}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = yz(3); c.strokeStyle = '#04202f'; c.fillStyle = '#fff';
  for (const [m, x, y] of [['ÖN', O, O - R + yz(2)], ['ARKA', O, O + R - yz(1)], ['SOL', O - R + yz(9), O], ['SAĞ', O + R - yz(9), O]]) { c.strokeText(m, x, y); c.fillText(m, x, y); }
  const m = yakin ? `${yakin.ad} · ${Math.round(yakin.m)} m${document.body.classList.contains('dokun') ? '' : ` · ${Math.round(yakin.derin)} m derinde`}` : n ? '' : 'Yakında balık yok';
  if (yazi.textContent !== m) yazi.textContent = m;
}
setInterval(() => {
  const b = document.getElementById('bulucu').getBoundingClientRect();
  document.body.style.setProperty('--ortaUst', Math.round(Math.max(document.getElementById('sol').getBoundingClientRect().bottom, kutu.getBoundingClientRect().bottom) + 8) + 'px');
  document.body.style.setProperty('--bulucuUst', b.width ? Math.round(innerHeight - b.top) + 'px' : '4px'); document.body.style.setProperty('--radarUst', (b.width ? Math.round(b.bottom + 6) : 58) + 'px');
}, 700);
