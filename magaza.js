// Deniz mağazasının rafı: kamış, makine ve ipin küçük resmi ile sade künyesi
import { KAMISLAR, KAMIS_TUR, MAKINELER, MISINALAR } from './turler.js';
import { MAGAZA } from './para.js';

export const RAF = { kamis: ['Kamış', 'olta', KAMISLAR], makine: ['Makine', 'makara', MAKINELER], misina: ['İp', 'tel', MISINALAR] };
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const virgul = (n) => String(n).replace('.', ',');
// ucuzdan pahalıya; herkeste olan (0 TL) en başta
export const raf = (tablo) => Object.keys(RAF[tablo][2]).sort((a, b) => (MAGAZA[tablo][a] ?? 0) - (MAGAZA[tablo][b] ?? 0));
export const parcaAdi = (tablo, id) => RAF[tablo][2][id].ad.replace(/^(İp|Misina) · /, '').replace(/ \(senin\)/, '');
// kısa künye: [[ad, oran 0-1, yazı]]
export function kunye(tablo, id) {
  const p = RAF[tablo][2][id];
  if (tablo === 'kamis') return [['Güç', p.guc / 1.9, `~${Math.round(5.9 * p.guc ** 2)} kg`], ['Hassas', (p.hassas - 0.4) / 1.1, ''], ['Atış', p.atis / 1.45, '']];
  if (tablo === 'makine') return [['Fren', p.drag / 2.1, `~${Math.round(7 * p.drag ** 1.8)} kg`], ['Sarma', p.hiz / 1.38, ''], ['Hafiflik', 1.45 - p.boy, '']];
  return [['Çeker', p.kg / 30, `${virgul(p.kg)} kg`], ['Hassas', p.hassas / 1.32, ''], ['İncelik', 1 - p.mm / 0.55, `${virgul(p.mm.toFixed(2))} mm`]];
}
export const turu = (tablo, id) => { const p = RAF[tablo][2][id]; return tablo === 'kamis' ? KAMIS_TUR[p.tur].ad : tablo === 'makine' ? 'Olta makinesi' : p.tip === 'ip' ? 'Örgü ip' : 'Misina'; };

function kamisCiz(c, k, w, h) {
  const boy = (0.62 + (k.boy - 1.6) * 0.24) * w, x0 = (w - boy) / 2, y0 = h * 0.8, x1 = x0 + boy, y1 = h * 0.24, kal = Math.max(3, k.dipMm * 0.42);
  const n = (s) => [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s - Math.sin(s * Math.PI) * 3];
  const [mx, my] = n(1), [bx, by] = n(0.26), dx = x1 - x0, dy = y1 - y0, u = Math.hypot(dx, dy), nx = -dy / u, ny = dx / u;
  const g = c.createLinearGradient(0, y1, 0, y0); g.addColorStop(0, hex(k.blank)); g.addColorStop(1, hex(k.blank));
  c.fillStyle = g; c.beginPath(); c.moveTo(bx - nx * kal / 2, by - ny * kal / 2); c.lineTo(mx - nx * 0.7, my - ny * 0.7); c.lineTo(mx + nx * 0.7, my + ny * 0.7); c.lineTo(bx + nx * kal / 2, by + ny * kal / 2); c.fill();
  c.strokeStyle = '#ffffff55'; c.lineWidth = 1; c.beginPath(); c.moveTo(bx - nx * kal * 0.2, by - ny * kal * 0.2); c.lineTo(mx, my); c.stroke();
  c.lineCap = 'round'; c.strokeStyle = hex(k.sap === 0x151617 || k.sap < 0x303030 ? 0x33383d : k.sap); c.lineWidth = kal + 4; c.beginPath(); c.moveTo(...n(0)); c.lineTo(...n(0.13)); c.moveTo(...n(0.2)); c.lineTo(...n(0.25)); c.stroke();
  c.strokeStyle = '#b9c4ca'; c.lineWidth = kal; c.beginPath(); c.moveTo(...n(0.145)); c.lineTo(...n(0.185)); c.stroke();
  c.strokeStyle = '#d7e2e8'; c.lineWidth = 1.6; // halkalar
  for (let i = 0; i < k.halka; i++) { const s = 0.36 + 0.63 * (1 - (1 - i / (k.halka - 1)) ** 1.25), r = 6.5 * (1 - i / k.halka) + 1.6, [x, y] = n(s); c.beginPath(); c.arc(x + nx * r, y + ny * r + 1, r, 0, 7); c.stroke(); }
}
function makineCiz(c, m, w, h) {
  const r = h * 0.24 * (0.6 + m.boy * 0.4), x = w * 0.52, y = h * 0.6;
  c.lineCap = 'round'; c.strokeStyle = '#59656d'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - r * 1.5, h * 0.13); c.lineTo(x + r * 0.7, h * 0.13); c.moveTo(x - r * 0.4, h * 0.13); c.lineTo(x - r * 0.3, y - r * 0.4); c.stroke();
  const g = c.createLinearGradient(x - r, y - r, x, y + r); g.addColorStop(0, '#6d7a84'); g.addColorStop(1, '#262c31'); c.fillStyle = g; c.beginPath(); c.ellipse(x - r * 0.5, y, r * 1.05, r * 0.85, 0, 0, 7); c.fill();
  c.fillStyle = '#1b2024'; c.fillRect(x + r * 0.2, y - r * 0.95, r * 0.42, r * 1.9); // kafa
  c.fillStyle = '#d3a53c'; c.fillRect(x + r * 0.62, y - r * 0.78, r * 0.14, r * 1.56); c.fillStyle = '#3fb257'; c.fillRect(x + r * 0.76, y - r * 0.62, r * 0.7, r * 1.24); c.fillStyle = '#d3a53c'; c.fillRect(x + r * 1.46, y - r * 0.78, r * 0.14, r * 1.56);
  c.fillStyle = '#39424a'; c.fillRect(x + r * 1.6, y - r * 0.34, r * 0.3, r * 0.68);
  c.strokeStyle = '#cfd9df'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x + r * 0.42, y - r * 0.95); c.quadraticCurveTo(x + r * 1.9, y - r * 1.5, x + r * 1.15, y - r * 0.1); c.stroke(); // tel
  c.lineWidth = 4; c.strokeStyle = '#8f9aa1'; c.beginPath(); c.moveTo(x - r * 0.6, y); c.lineTo(x - r * 1.5, y + r * 0.7); c.stroke(); c.fillStyle = '#14181b'; c.beginPath(); c.arc(x - r * 1.6, y + r * 0.78, r * 0.26, 0, 7); c.fill();
}
function ipCiz(c, m, w, h) {
  const x = w / 2, y = h * 0.5, W = h * 0.36, H = h * 0.36, renk = m.renkler ?? [m.renk];
  c.fillStyle = '#20282e'; c.beginPath(); c.roundRect(x - W - 9, y - H - 6, 13, H * 2 + 12, 5); c.roundRect(x + W - 4, y - H - 6, 13, H * 2 + 12, 5); c.fill();
  c.globalAlpha = m.say ? 0.8 : 1; const adim = Math.max(1.6, m.mm * 9);
  for (let i = 0, a = x - W + 5; a < x + W - 5; a += adim, i++) { c.strokeStyle = hex(renk[Math.floor((a - x + W) / (2 * W) * renk.length) % renk.length]); c.lineWidth = adim * 0.82; c.beginPath(); c.moveTo(a, y - H); c.lineTo(a + 2, y + H); c.stroke(); }
  c.globalAlpha = 1; const g = c.createLinearGradient(0, y - H, 0, y + H); g.addColorStop(0, '#0007'); g.addColorStop(0.35, '#fff3'); g.addColorStop(1, '#0009'); c.fillStyle = g; c.fillRect(x - W + 4, y - H, 2 * W - 8, 2 * H);
}
export function parcaTuval(tablo, id) {
  const t = Object.assign(document.createElement('canvas'), { width: 260, height: 110 }), c = t.getContext('2d');
  ({ kamis: kamisCiz, makine: makineCiz, misina: ipCiz })[tablo](c, RAF[tablo][2][id], 260, 110); return t;
}
