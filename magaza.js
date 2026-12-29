// Deniz mağazasının rafı: kamış, makine ve ipin küçük resmi ile sade künyesi
import { bicim, kolAdi, frenAdi, donusAdi } from './makinebicim.js';
import { kamisBicim } from './kamisbicim.js';
import { turCm, KAMISLAR, KAMIS_TUR, MAKINELER, MISINALAR, KOSTEKLER, IGNELER, TAKIMLAR, YEMLER, kapali } from './turler.js';
import { MAGAZA } from './para.js';

export const RAF = { kamis: ['Kamış', 'olta', KAMISLAR], makine: ['Makine', 'makara', MAKINELER], misina: ['İp', 'tel', MISINALAR], kostek: ['Köstek', 'igne', KOSTEKLER], igne: ['İğne', 'igne', IGNELER], takim: ['Takım', 'kursun', TAKIMLAR] };
// raf içi bölmeler: [ad, süzgeç]
export const BOLME = {
  kamis: Object.entries({ dip: 'Dip', sam: 'Şamandıra', jig: 'Ağır tekne' }).map(([t, a]) => [a, (p) => p.tur === t]),
  makine: [['Küçük', (p) => p.boy < 0.9], ['Orta', (p) => p.boy >= 0.9 && p.boy < 1.1], ['Büyük', (p) => p.boy >= 1.1]],
  misina: [['Örgü ip', (p) => p.tip === 'ip'], ['Misina', (p) => p.tip !== 'ip']],
  igne: [['Kısa pala', (p) => p.sap <= 0.9 && !p.daire], ['Uzun pala', (p) => p.sap > 0.9 && !p.daire], ['Daire', (p) => p.daire]],
};
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const virgul = (n) => String(n).replace('.', ',');
// ucuzdan pahalıya; herkeste olan (0 TL) en başta
export const raf = (tablo) => Object.keys(RAF[tablo][2]).filter((id) => !kapali(tablo, id)).sort((a, b) => (MAGAZA[tablo][a] ?? 0) - (MAGAZA[tablo][b] ?? 0));
export const parcaAdi = (tablo, id) => RAF[tablo][2][id].ad.replace(/^(İp|Misina) · /, '').replace(/ \(senin\)/, '');
// kısa künye: [[ad, oran 0-1, yazı]]
import { RAHAT, KALITE, MAKINE_KALITE, IGNE_KALITE, kapasite } from './ekipman.js';
export function kunye(tablo, id, sarili) {
  const p = RAF[tablo][2][id];
  if (tablo === 'takim') return [['Yem', p.yem.length / 12, p.yem.length > 2 ? 'doğal' : p.yem.map((y) => YEMLER[y].replace(/ \(.*/, '')).join(', ')]];
  if (tablo === 'kostek') return [['Çeker', p.kg / 36, `${virgul(p.kg)} kg`], ['Görünmez', 1 - p.urkme, '']];
  if (tablo === 'igne') return [['Çeker', p.kg / 40, `${virgul(p.kg)} kg`], ['Balık', Math.min(1, p.az / 1.5), p.az < 0.03 ? 'en ufağı' : p.az < 1 ? `${Math.round(p.az * 1000)} g üstü` : `${virgul(p.az)} kg üstü`], ['Kalite', p.k / 3, IGNE_KALITE[p.k]]];
  if (tablo === 'kamis') return [['Dayanım', RAHAT[p.kalite - 1] / 1.1, KALITE[p.kalite - 1]], ['Güç', p.guc / 1.9, `~${Math.round(5.9 * p.guc ** 2)} kg`], ['Hassas', (p.hassas - 0.4) / 1.1, ''], ['Atış', p.atis / 1.45, '']];
  if (tablo === 'makine') return [['Dayanım', RAHAT[MAKINE_KALITE[id] - 1] / 1.1, KALITE[MAKINE_KALITE[id] - 1]], ['Fren', p.drag / 2.1, `~${Math.round(7 * p.drag ** 1.8)} kg`], ['Sarma', p.hiz / 1.38, `${turCm(p)} cm / tur`], ['İp alır', kapasite(id, { mm: 0.3 }) / 600, `${kapasite(id, { mm: 0.3 })} m 0.30`]];
  return [['Çeker', p.kg / 30, `${virgul(p.kg)} kg`], ...(sarili ? [['Sarılı', sarili / 300, sarili + ' m']] : []), ['Hassas', p.hassas / 1.32, ''], ['İncelik', 1 - p.mm / 0.55, `${virgul(p.mm.toFixed(2))} mm`]];
}
export const turu = (tablo, id) => { const p = RAF[tablo][2][id]; return tablo === 'takim' ? 'Olta takımı' : tablo === 'kostek' ? 'Köstek' : tablo === 'igne' ? 'İğne · ' + p.not : tablo === 'kamis' ? `${KAMIS_TUR[p.tur].ad} · ${{ hizli: 'uçtan', orta: 'yarıdan', yavas: 'dibe kadar' }[p.aksiyon]} bükülür · ${kamisBicim(p, id).ad}` : tablo === 'makine' ? `${kolAdi(bicim(id))[0].toLocaleUpperCase('tr')}${kolAdi(bicim(id)).slice(1)} · ${donusAdi(bicim(id))} · fren ${frenAdi(bicim(id))}` : p.tip === 'ip' ? 'Örgü ip' : 'Misina'; };

function kamisCiz(c, k, w, h, id) {
  const boy = (0.62 + (k.boy - 1.6) * 0.24) * w, x0 = (w - boy) / 2, y0 = h * 0.8, x1 = x0 + boy, y1 = h * 0.24, kal = Math.max(3, k.dipMm * 0.42);
  const n = (s) => [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s - Math.sin(s * Math.PI) * 3];
  const [mx, my] = n(1), [bx, by] = n(0.26), dx = x1 - x0, dy = y1 - y0, u = Math.hypot(dx, dy), nx = -dy / u, ny = dx / u;
  const g = c.createLinearGradient(0, y1, 0, y0); g.addColorStop(0, hex(k.blank)); g.addColorStop(1, hex(k.blank));
  c.fillStyle = g; c.beginPath(); c.moveTo(bx - nx * kal / 2, by - ny * kal / 2); c.lineTo(mx - nx * 0.7, my - ny * 0.7); c.lineTo(mx + nx * 0.7, my + ny * 0.7); c.lineTo(bx + nx * kal / 2, by + ny * kal / 2); c.fill();
  c.strokeStyle = '#ffffff55'; c.lineWidth = 1; c.beginPath(); c.moveTo(bx - nx * kal * 0.2, by - ny * kal * 0.2); c.lineTo(mx, my); c.stroke();
  c.lineCap = 'round'; c.strokeStyle = hex(k.sap === 0x151617 || k.sap < 0x303030 ? 0x33383d : k.sap); c.lineWidth = kal + 4;
  const B = kamisBicim(k, id), y = (m) => 0.03 + (m + 0.12) * 0.42; // dipten metre, resimdeki yere
  c.save(); c.strokeStyle = B.alt.length > 1 ? hex(k.blank) : '#22272b'; c.lineWidth = kal * 0.8; c.beginPath(); c.moveTo(...n(y(B.alt[0][0]))); c.lineTo(...n(0.27)); c.stroke(); c.restore();
  c.lineCap = 'butt'; c.beginPath(); for (const [a, b] of B.alt) { c.moveTo(...n(y(a))); c.lineTo(...n(Math.min(0.145, y(b)))); } c.moveTo(...n(0.185)); c.lineTo(...n(y(B.on[0] + B.on[1]) + 0.01)); c.stroke();
  c.save(); c.strokeStyle = B.tapa === 'yuva' ? '#b9c4ca' : B.tapa === 'pirinc' ? '#b08a3c' : '#14181b'; c.lineWidth = kal + (B.tapa === 'iri' ? 9 : 5); c.beginPath(); c.moveTo(...n(y(B.alt[0][0]) - 0.015)); c.lineTo(...n(y(B.alt[0][0]))); c.stroke(); c.restore();
  if (B.ek === 'cek') { c.save(); c.strokeStyle = '#ffffff90'; c.lineWidth = kal * 0.9; for (const s of [0.4, 0.6, 0.8]) { c.beginPath(); c.moveTo(...n(s)); c.lineTo(...n(s + 0.008)); c.stroke(); } c.restore(); }
  c.strokeStyle = '#b9c4ca'; c.lineWidth = kal; c.beginPath(); c.moveTo(...n(0.145)); c.lineTo(...n(0.185)); c.stroke();
  c.strokeStyle = '#d7e2e8'; c.lineWidth = 1.6; // halkalar
  for (let i = 0; i < k.halka; i++) { const s = 0.36 + 0.63 * (1 - (1 - i / (k.halka - 1)) ** 1.25), r = 6.5 * (1 - i / k.halka) + 1.6, [x, y] = n(s); c.beginPath(); c.arc(x + nx * r, y + ny * r + 1, r, 0, 7); c.stroke(); }
}
const acik = (n, k) => '#' + [16, 8, 0].map((b) => { const v = (n >> b) & 255; return Math.round(v + (255 - v) * k).toString(16).padStart(2, '0'); }).join('');
function makineCiz(c, m, w, h, id) {
  const B = bicim(id);
  const r = h * 0.24 * (0.6 + m.boy * 0.4), x = w * 0.52, y = h * 0.6;
  c.lineCap = 'round'; c.strokeStyle = '#59656d'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - r * 1.5, h * 0.13); c.lineTo(x + r * 0.7, h * 0.13); c.moveTo(x - r * 0.4, h * 0.13); c.lineTo(x - r * 0.3, y - r * 0.4); c.stroke();
  const g = c.createLinearGradient(x - r, y - r, x, y + r); g.addColorStop(0, acik(m.govde ?? 0x262c31, 0.42)); g.addColorStop(0.45, acik(m.govde ?? 0x262c31, 0.12)); g.addColorStop(1, acik(m.govde ?? 0x262c31, 0)); c.fillStyle = g; c.beginPath(); c.ellipse(x - r * 0.5, y, r * 1.05, r * 0.85, 0, 0, 7); c.fill();
  c.strokeStyle = '#ffffff30'; c.lineWidth = 1.2; c.stroke(); c.fillStyle = hex(m.sus ?? 0xd3a53c); c.beginPath(); c.arc(x - r * 0.62, y, r * 0.3, 0, 7); c.fill();
  c.fillStyle = acik(m.govde ?? 0x262c31, 0.08); c.fillRect(x + r * 0.2, y - r * 0.95, r * 0.42, r * 1.9); // kafa
  c.fillStyle = hex(m.sus ?? 0xd3a53c); c.fillRect(x + r * 0.62, y - r * 0.78, r * 0.14, r * 1.56); c.fillStyle = '#3fb257'; c.fillRect(x + r * 0.76, y - r * 0.62, r * 0.7, r * 1.24); c.fillStyle = hex(m.sus ?? 0xd3a53c); c.fillRect(x + r * 1.46, y - r * 0.78, r * 0.14, r * 1.56);
  c.fillStyle = '#39424a'; c.fillRect(x + r * 1.6, y - r * 0.34, r * 0.3, r * 0.68);
  c.strokeStyle = '#cfd9df'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x + r * 0.42, y - r * 0.95); c.quadraticCurveTo(x + r * 1.9, y - r * 1.5, x + r * 1.15, y - r * 0.1); c.stroke(); // tel
  for (const s of B.kol === 'cift' ? [1, -1] : [1]) { // kol ve topuz
    const kx = x - r * (0.6 + s * 0.95 * B.boyK), ky = y + s * r * 0.74 * B.boyK;
    c.lineWidth = B.topuz === 'iri' ? 5 : 4; c.strokeStyle = '#8f9aa1'; c.beginPath(); c.moveTo(x - r * 0.6, y); c.lineTo(kx, ky); c.stroke();
    c.fillStyle = B.topuz === 'ahsap' ? '#9a6638' : B.topuz === 'yuvarlak' ? hex(m.sus ?? 0xd3a53c) : '#14181b'; c.strokeStyle = '#ffffff40'; c.lineWidth = 1; c.beginPath();
    if (B.topuz === 't') c.roundRect(kx - r * 0.16, ky - r * 0.4, r * 0.32, r * 0.8, r * 0.15); else if (B.topuz === 'kulp') c.roundRect(kx - r * 0.34, ky - r * 0.15, r * 0.6, r * 0.3, r * 0.14); else if (B.topuz === 'ahsap') c.ellipse(kx, ky, r * 0.36, r * 0.2, 0, 0, 7); else c.arc(kx, ky, r * (B.topuz === 'iri' ? 0.36 : 0.26), 0, 7);
    c.fill(); c.stroke();
  }
  if (m.yazi) { c.fillStyle = m.yaziRenk ?? '#e8eef2'; c.font = '700 11px system-ui'; c.textAlign = 'left'; c.fillText(m.yazi.split(' ')[0], 8, h - 8); }
}
function ipCiz(c, m, w, h) {
  const x = w / 2, y = h * 0.5, W = h * 0.36, H = h * 0.36, renk = m.renkler ?? [m.renk];
  c.fillStyle = '#20282e'; c.beginPath(); c.roundRect(x - W - 9, y - H - 6, 13, H * 2 + 12, 5); c.roundRect(x + W - 4, y - H - 6, 13, H * 2 + 12, 5); c.fill();
  c.globalAlpha = m.say ? 0.8 : 1; const adim = Math.max(1.6, m.mm * 9);
  for (let i = 0, a = x - W + 5; a < x + W - 5; a += adim, i++) { c.strokeStyle = hex(renk[Math.floor((a - x + W) / (2 * W) * renk.length) % renk.length]); c.lineWidth = adim * 0.82; c.beginPath(); c.moveTo(a, y - H); c.lineTo(a + 2, y + H); c.stroke(); }
  c.globalAlpha = 1; const g = c.createLinearGradient(0, y - H, 0, y + H); g.addColorStop(0, '#0007'); g.addColorStop(0.35, '#fff3'); g.addColorStop(1, '#0009'); c.fillStyle = g; c.fillRect(x - W + 4, y - H, 2 * W - 8, 2 * H);
}
// köstek: karton makara üstünde sarılı ince tel · takım: kurşun, fırdöndü ve iğnelerin dizilişi
function kostekCiz(c, k, w, h) {
  const x = w / 2, y = h / 2; c.fillStyle = '#e9e2cc'; c.beginPath(); c.roundRect(x - 48, y - 36, 96, 72, 10); c.fill(); c.fillStyle = '#1f6fa8'; c.fillRect(x - 48, y + 16, 96, 12);
  c.strokeStyle = '#7fb8c9'; c.lineWidth = 0.8 + k.kg * 0.06; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(x, y - 8, 34 - i * 1.6, 17 - i * 1.4, 0, 0, 7); c.stroke(); }
  c.fillStyle = '#10222c'; c.font = 'bold 12px system-ui'; c.textAlign = 'center'; c.fillText(virgul(k.kg) + ' kg', x, y + 26.500);
}
// iğne yandan: halka, sap, bükülme, sivri uç ve damak. Hepsi aynı ölçekte: büyüğü rafta da büyük
function igneCiz(c, k, w, h) {
  const b = 0.42 + k.boy * 0.36, L = 44 * k.sap * b, r = 13 * k.agiz * b + 3, x = w / 2 - r, y = h * 0.5 - (L + r) / 2 + 2, kal = 1.4 + k.tel * 2.4;
  const yol = () => { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + L); c.arc(x + r, y + L, r, Math.PI, k.daire ? -0.35 : 0.05, true); if (k.daire) c.lineTo(x + r * 1.05, y + L - r * 1.05); else c.lineTo(x + 2 * r - 1, y + L - r * 1.25); };
  c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#0006'; c.lineWidth = kal + 2; yol(); c.stroke();
  const g = c.createLinearGradient(x - 4, 0, x + 2 * r, 0); g.addColorStop(0, '#f2f6f8'); g.addColorStop(1, k.tel > 1.1 ? '#9aa6ad' : '#c3ced4'); c.strokeStyle = g; c.lineWidth = kal; yol(); c.stroke();
  c.lineWidth = Math.max(1.2, kal * 0.6); c.beginPath(); c.arc(x, y - 4, 3 + kal * 0.4, 0, 7); c.stroke(); // halka
  if (k.damak) for (const s of [0.3, 0.5]) { c.beginPath(); c.moveTo(x, y + L * s); c.lineTo(x - 5, y + L * s - 5); c.stroke(); }
  const [ux, uy] = k.daire ? [x + r * 1.05, y + L - r * 1.05] : [x + 2 * r - 1, y + L - r * 1.25]; c.beginPath(); c.moveTo(ux + (k.daire ? 5 : 0), uy + (k.daire ? 1 : 6)); c.lineTo(ux - (k.daire ? -4 : 5), uy + (k.daire ? 7 : 9)); c.stroke();
  c.fillStyle = '#d8e6ec'; c.font = 'bold 15px system-ui'; c.textAlign = 'left'; c.fillText(k.no, w - 46, 24);
}
const TAKIM_SEMA = { samandira: [['s', 60], ['k', 120], ['i', 210]], dip: [['f', 70], ['i', 150], ['k', 215]], daldirma: [['f', 60], ['i', 130], ['k', 205]], uclu: [['i', 70], ['i', 115], ['i', 160], ['k', 215]], yayli: [['i', 60], ['i', 110], ['i', 160], ['y', 205]], yaylitek: [['i', 130], ['y', 195]], surgulu: [['k', 90], ['f', 135], ['i', 215]], capari: [['t', 50], ['t', 84], ['t', 118], ['t', 152], ['t', 186], ['k', 224]], spin: [['f', 80], ['r', 185]], atcek: [['f', 80], ['j', 185]] };
function takimCiz(c, _, w, h, id, sema = TAKIM_SEMA[id]) {
  const y = h * 0.42; c.strokeStyle = '#cfe6ee'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(14, y); c.lineTo(sema.at(-1)[1], y); c.stroke();
  const igne = (x, y0) => { c.strokeStyle = '#e9eef0'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + 20); c.arc(x - 7, y0 + 20, 7, 0, Math.PI * 0.95); c.stroke(); };
  for (const [t, x, kol = 14] of sema) {
    if (t === 'i' || t === 'm') { const u = kol > 30 ? kol * 0.9 : 6, q = Math.min(kol, 30); c.strokeStyle = '#9fd3e4'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + u, y + q); c.stroke(); igne(x + u, y + q); if (t === 'm') { c.fillStyle = '#f2c230'; c.beginPath(); c.ellipse(x + u, y + q - 5, 6, 8, 0, 0, 7); c.fill(); } }
    else if (t === 'c') { c.strokeStyle = '#8f9aa1'; c.lineWidth = 3.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + kol, y); c.stroke(); c.fillStyle = '#d3a53c'; for (const a of [x, x + kol]) c.fillRect(a - 4, y - 4, 8, 8); }
    else if (t === 't') { igne(x, y + 6); c.fillStyle = ['#f4f1e8', '#e8c33a', '#d2503a', '#8fd6ff'][(x / 40 | 0) % 4]; c.beginPath(); c.ellipse(x - 1, y + 17, 4, 11, 0.2, 0, 7); c.fill(); }
    else if (t === 'k') { const g = c.createLinearGradient(x - 10, 0, x + 12, 0); g.addColorStop(0, '#c9d3d9'); g.addColorStop(1, '#5b666d'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 14, 9, 0, 0, 7); c.fill(); }
    else if (t === 'f') { c.fillStyle = '#d3a53c'; c.beginPath(); c.arc(x - 6, y, 4, 0, 7); c.arc(x + 6, y, 4, 0, 7); c.fill(); c.fillRect(x - 6, y - 2, 12, 4); }
    else if (t === 's') { c.fillStyle = '#e8452f'; c.beginPath(); c.ellipse(x, y, 16, 11, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillRect(x - 3, y - 11, 6, 22); }
    else if (t === 'y') { c.strokeStyle = '#c9d3d9'; c.lineWidth = 3; c.beginPath(); for (let a = 0; a < 26; a++) c.lineTo(x - 26 + a * 2, y + Math.sin(a * 1.5) * 13); c.stroke(); c.fillStyle = '#8a959c'; c.beginPath(); c.ellipse(x, y, 20, 6, 0, 0, 7); c.fill(); }
    else { const g = c.createLinearGradient(0, y - 12, 0, y + 12); g.addColorStop(0, t === 'r' ? '#2a6f8f' : '#e9f2f6'); g.addColorStop(1, t === 'r' ? '#eef4f6' : '#6f828d'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 34, t === 'r' ? 11 : 8, 0, 0, 7); c.fill(); c.fillStyle = '#10222c'; c.beginPath(); c.arc(x - 22, y - 2, 2.6, 0, 7); c.fill(); igne(x + 10, y + 8); igne(x + 32, y + 4); }
  }
}
// bağlanış çizimi: [parça, yer, köstek boyu]
const CESIT_SEMA = { 'uclu.iki': [['i', 85], ['i', 145], ['k', 215]], 'uclu.dort': [['i', 50], ['i', 92], ['i', 134], ['i', 176], ['k', 225]], 'uclu.bes': [['i', 38], ['i', 74], ['i', 110], ['i', 146], ['i', 182], ['k', 228]], 'yayli.iki': [['i', 85], ['i', 145], ['y', 205]], 'yayli.dort': [['i', 40], ['i', 80], ['i', 120], ['i', 160], ['y', 212]], 'dip.uzun': [['f', 70], ['i', 130, 46], ['k', 225]], 'dip.ikili': [['f', 60], ['i', 110], ['i', 165], ['k', 225]], 'dip.mantar': [['f', 70], ['m', 150, 26], ['k', 215]], 'daldirma.ikili': [['f', 55], ['i', 105], ['i', 160], ['k', 225]], 'daldirma.uzun': [['f', 60], ['i', 125, 46], ['k', 225]], 'samandira.uzun': [['s', 50], ['k', 95], ['i', 235]], 'surgulu.uzun': [['k', 60], ['f', 95], ['i', 235]], 'uclu.uzun': [['i', 60, 36], ['i', 112, 36], ['i', 164, 36], ['k', 225]], 'yaylitek.mantar': [['m', 125, 26], ['y', 195]], 'capari.uc': [40, 66, 92, 118, 144, 170, 196].map((y) => ['t', y]).concat([['k', 228]]), 'capari.sekiz': [30, 49, 68, 87, 106, 125, 144, 163, 182, 201].map((y) => ['t', y]).concat([['k', 230]]), 'spin.celik': [['f', 60], ['c', 80, 60], ['r', 190]], 'atcek.celik': [['f', 60], ['c', 80, 60], ['j', 190]] };
export function semaTuval(takim, cesit) {
  const t = Object.assign(document.createElement('canvas'), { width: 260, height: 110 }); takimCiz(t.getContext('2d'), null, 260, 110, takim, CESIT_SEMA[takim + '.' + cesit]); return t;
}
export function parcaTuval(tablo, id) {
  const t = Object.assign(document.createElement('canvas'), { width: 260, height: 110 }), c = t.getContext('2d');
  ({ kamis: kamisCiz, makine: makineCiz, misina: ipCiz, kostek: kostekCiz, igne: igneCiz, takim: takimCiz })[tablo](c, RAF[tablo][2][id], 260, 110, id); return t;
}
