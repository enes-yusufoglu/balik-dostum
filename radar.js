// Sonar: harita ile balık radarı tek yuvarlakta. Ortada sen, yukarısı baktığın yer.
// Teknenin geçtiği yerlerin dibi taranır ve haritada kalır; kırmızı kalemle çizilenler kaptanın eski işaretleri.
import { TURLER, derinlikAl, noktaBul } from './turler.js';
import { balikCiz } from './balikcizim.js';
import { BAS, KIC, genislik } from './tekne.js';
import { dunyaya } from './yon.js';
import { gizli } from './kesif.js';
import { MENZIL, sonarTara, sonarResim } from './sonar.js';

const T = document.createElement('canvas'), kutu = document.createElement('div'), yuvarlak = document.createElement('button');
kutu.id = 'radar'; T.width = T.height = 400; yuvarlak.append(T); yuvarlak.title = 'Haritayı aç (P)'; kutu.append(yuvarlak); document.getElementById('cihazIc').prepend(kutu);
export const sonarTikla = (f) => { yuvarlak.onclick = () => { yuvarlak.blur(); f(); }; };
const stil = document.createElement('style');
stil.textContent = `#radar{pointer-events:none;flex:none;box-sizing:border-box;background:#050d18;border-right:1px solid #2b3c49} #radar button{all:unset;display:block;width:var(--c);height:var(--c);pointer-events:auto;cursor:pointer} #radar canvas{display:block;width:100%;height:100%}
#radar button:focus-visible{outline:2px solid #ffd166;outline-offset:-2px} #radar[hidden]{display:none}`;
document.head.append(stil);

// ---------- taranan dip: 1 piksel = 1 metre, orta = mera ortası ----------
const YARIM = 360, HUCRE = 8, N = YARIM * 2 / HUCRE, TARA = 24;
const tuval = () => { const t = document.createElement('canvas'); t.width = t.height = YARIM * 2; return t; };
let dip = null, iz = null, iz2 = null, izMera = '', bit = null, boyali = null, kayitAn = 0, kirli = false;
let depo = {}; try { depo = JSON.parse(localStorage.getItem('balik-iz')) ?? {}; } catch { /* bozuk kayıt: boş harita */ }
const PALET = [[4, 126, 240, 200], [10, 70, 200, 176], [20, 38, 152, 158], [35, 22, 108, 134], [50, 14, 74, 108], [75, 8, 44, 78]];
function renk(d) { let i = 1; while (i < PALET.length - 1 && d > PALET[i][0]) i++; const a = PALET[i - 1], b = PALET[i], u = Math.max(0, Math.min(1, (d - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * u); }
function hucreBoya(mera, i, j) { // hücrenin dibi: derinlik rengi, 10 metrede bir çizgi, kaya ve ot dokusu
  const k = j * N + i; if (i < 0 || j < 0 || i >= N || j >= N || boyali[k]) return; boyali[k] = 1;
  const r = new ImageData(HUCRE, HUCRE), x0 = i * HUCRE - YARIM, z0 = j * HUCRE - YARIM, D = [];
  for (let b = 0; b <= HUCRE; b++) for (let a = 0; a <= HUCRE; a++) D.push(derinlikAl(mera, x0 + a, z0 + b));
  for (let b = 0; b < HUCRE; b++) for (let a = 0; a < HUCRE; a++) {
    const d = D[b * (HUCRE + 1) + a], e = Math.floor(d / 10), cizgi = e !== Math.floor(D[b * (HUCRE + 1) + a + 1] / 10) || e !== Math.floor(D[(b + 1) * (HUCRE + 1) + a] / 10), tur = noktaBul(mera, x0 + a, z0 + b)?.dip, s = Math.sin((x0 + a) * 12.9898 + (z0 + b) * 78.233) * 43758.5453, rst = s - Math.floor(s);
    let [R, G, B] = renk(d); const p = 0.84 + rst * 0.26; R *= p; G *= p; B *= p;
    if (tur === 'kaya' && rst > 0.62) { R += 74; G += 40; } else if (tur === 'ot' && rst > 0.6) { G += 52; B -= 30; }
    if (cizgi) { R += 60; G += 78; B += 72; }
    r.data.set([R, G, B, 255], (b * HUCRE + a) * 4);
  }
  dip.getContext('2d').putImageData(r, i * HUCRE, j * HUCRE);
}
function hucreAc(mera, i, j) {
  const k = j * N + i; if (i < 0 || j < 0 || i >= N || j >= N || bit[k >> 3] & (1 << (k & 7))) return false;
  bit[k >> 3] |= 1 << (k & 7); for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) hucreBoya(mera, i + a, j + b);
  const c = iz.getContext('2d'), x = (i + 0.5) * HUCRE, y = (j + 0.5) * HUCRE, g = c.createRadialGradient(x, y, 3, x, y, 14); g.addColorStop(0, '#fff'); g.addColorStop(0.5, '#fffc'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.fillRect(x - 14, y - 14, 28, 28);
  return true;
}
function birlestir(x, y, w, h) { const c = iz2.getContext('2d'); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.clearRect(x, y, w, h); c.drawImage(dip, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(iz, 0, 0); c.restore(); }
function sakla() { if (!kirli) return; kirli = false; depo[izMera] = btoa(String.fromCharCode(...bit)); try { localStorage.setItem('balik-iz', JSON.stringify(depo)); } catch { /* yer yok: bu oturumda kalır */ } }
addEventListener('pagehide', sakla);
function izKur(id, mera) {
  sakla(); izMera = id; dip = tuval(); iz = tuval(); iz2 = tuval(); boyali = new Uint8Array(N * N); bit = new Uint8Array(N * N / 8 + 1);
  let eski = ''; try { eski = atob(depo[id] ?? ''); } catch { /* bozuk */ }
  for (let k = 0; k < N * N; k++) if (eski.charCodeAt(k >> 3) & (1 << (k & 7))) hucreAc(mera, k % N, (k / N) | 0);
  birlestir(0, 0, YARIM * 2, YARIM * 2);
}
let taraX = 1e9, taraZ = 1e9;
function tara(id, mera, x, z) {
  if (id !== izMera) { izKur(id, mera); taraX = 1e9; }
  if (Math.hypot(x - taraX, z - taraZ) < 2) return; taraX = x; taraZ = z;
  const i0 = Math.floor((x + YARIM) / HUCRE), j0 = Math.floor((z + YARIM) / HUCRE), n = Math.ceil(TARA / HUCRE); let yeni = false;
  for (let j = j0 - n; j <= j0 + n; j++) for (let i = i0 - n; i <= i0 + n; i++) if (Math.hypot((i + 0.5) * HUCRE - YARIM - x, (j + 0.5) * HUCRE - YARIM - z) < TARA) yeni = hucreAc(mera, i, j) || yeni;
  if (!yeni) return; kirli = true; birlestir(x + YARIM - 48, z + YARIM - 48, 96, 96);
  const an = performance.now(); if (an - kayitAn > 10000) { kayitAn = an; sakla(); }
}
export const tarananDip = () => ({ resim: iz2, yarim: YARIM });

// ---------- çizim ----------
const c = T.getContext('2d'), E = 400, O = 200, R = 178;
const resim = {};
const siluet = (id) => { if (!resim[id]) { const t = document.createElement('canvas'); t.width = 120; t.height = 66; const x = t.getContext('2d'); balikCiz(x, TURLER[id], 60, 33, 92, {}); resim[id] = t; } return resim[id]; };
const YON = ['ön', 'sağ ön', 'sağ', 'sağ arka', 'arka', 'sol arka', 'sol', 'sol ön'];
export const yonAdi = (x, y) => YON[(Math.round(Math.atan2(x, y) / (Math.PI / 4)) + 8) % 8]; // x: sağa, y: ileri
// kaptanın kırmızı kalemle attığı çarpı: elle çizilmiş gibi, her nokta biraz farklı
export function kaptanIsareti(c, x, y, b, no = 0) {
  const e = (no % 3 - 1) * 0.14; c.save(); c.translate(x, y); c.rotate(e); c.lineCap = 'round';
  for (const [kalin, r] of [[0.62, '#fff4dccc'], [0.3, '#d8362a']]) { c.strokeStyle = r; c.lineWidth = b * kalin; c.beginPath(); c.moveTo(-b * 0.62, -b * 0.6); c.quadraticCurveTo(b * 0.08, -b * 0.02, b * 0.66, b * 0.58); c.moveTo(b * 0.6, -b * 0.66); c.quadraticCurveTo(-b * 0.06, b * 0.06, -b * 0.58, b * 0.66); c.stroke(); }
  c.restore();
}
export function hedefBayragi(c, x, y, b, t) {
  const n = (t % 1400) / 1400; c.strokeStyle = `rgba(255,209,102,${1 - n})`; c.lineWidth = b * 0.22; c.beginPath(); c.arc(x, y, b * (0.4 + n * 1.5), 0, 7); c.stroke();
  c.strokeStyle = '#fff'; c.lineWidth = b * 0.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - b * 2); c.stroke(); c.fillStyle = '#ffd166'; c.beginPath(); c.moveTo(x, y - b * 2); c.lineTo(x + b * 1.4, y - b * 1.5); c.lineTo(x, y - b); c.fill(); c.beginPath(); c.arc(x, y, b * 0.28, 0, 7); c.fill();
}
let son = 0, menzil = 115, sonAn = 0; const SURU = 60; // sürülerin seçildiği uzaklık, metre

export function radarCiz({ acik, konum, yaw, balik, yem, suda, resimli, fov = 1, meraId, mera, dumen, yolda, hedef, iskele, filo }) {
  if (kutu.hidden === acik) kutu.hidden = !acik;
  const an = performance.now(), tk = balik.tekne; if (an - son < (yolda ? 50 : 80)) return; son = an;
  tara(meraId, mera, tk.x, tk.z); if (!acik || !kutu.offsetWidth) return;
  if (!(dumen || yolda)) return cevreCiz({ konum, yaw, balik, yem, suda, resimli, fov, mera, tk, an });
  menzil = 115; sonAn = an;
  const genis = menzil > 60, k = R / menzil, w = yaw + tk.h, bk = E / T.offsetWidth, yz = (p) => p * bk, kisi = dumen ? { x: 0, z: 0 } : konum;
  const cy = Math.cos(yaw), sy = -Math.sin(yaw), cw = Math.cos(w), sw = -Math.sin(w), [PX, PZ] = dunyaya(tk, kisi.x, kisi.z);
  const goz = (x, z) => { const a = x - kisi.x, b = z - kisi.z; return [a * cy + b * sy, a * sy - b * cy]; }; // tekne içi -> [sağa, ileri]
  const dun = (X, Z) => { const a = X - PX, b = Z - PZ; return [a * cw + b * sw, a * sw - b * cw]; }; // dünya -> [sağa, ileri]
  const nokta = ([s, i]) => [O + s * k, O - i * k];
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, E, E);
  c.save();
  const g = c.createRadialGradient(O, O, 10, O, O, R + 20); g.addColorStop(0, '#0a3442f2'); g.addColorStop(1, '#03161ff5'); c.fillStyle = g; c.fillRect(0, 0, E, E);
  // taranan dip
  c.save(); c.transform(cw * k, -sw * k, sw * k, cw * k, O - (cw * PX + sw * PZ) * k, O - (cw * PZ - sw * PX) * k); c.imageSmoothingEnabled = true; c.globalAlpha = genis ? 0.95 : 0.62; c.drawImage(iz2, -YARIM, -YARIM); c.restore();
  // görüş alanı, halkalar
  c.fillStyle = '#ffffff17'; c.beginPath(); c.moveTo(O, O); c.arc(O, O, R + 110, -Math.PI / 2 - fov / 2, -Math.PI / 2 + fov / 2); c.fill();
  c.strokeStyle = '#7dffdc33'; c.lineWidth = 2; for (const m of [1 / 3, 2 / 3, 1]) { c.beginPath(); c.arc(O, O, R * m, 0, 7); c.stroke(); }
  c.beginPath(); c.moveTo(O, O - R); c.lineTo(O, O + R); c.moveTo(O - R, O); c.lineTo(O + R, O); c.strokeStyle = '#7dffdc22'; c.stroke();
  // teknenin sonarı bu halkanın içini görür: her sürü büyüklüğü kadar leke, sıklığı kadar sıcak renk
  c.strokeStyle = '#ffd16655'; c.lineWidth = yz(1); c.setLineDash([yz(2), yz(4)]); c.beginPath(); c.arc(O, O, SURU * k, 0, 7); c.stroke(); c.setLineDash([]);
  const suru = []; for (const o of balik.obekler) { const m = Math.hypot(o.X - tk.x, o.Z - tk.z), n = o.canli.length || o.sayi; if (m > SURU || !n) continue; suru.push([m, n, ...nokta(dun(o.X, o.Z)), o]); }
  for (const [m, n, x, y] of suru) { const r = yz(6 + Math.min(8, Math.sqrt(n) * 1.4)), s = n > 18 ? '255,96,60' : n > 6 ? '255,214,90' : '110,240,170', g = c.createRadialGradient(x, y, 0, x, y, r); c.globalAlpha = Math.min(1, (SURU - m) / 8); g.addColorStop(0, `rgba(${s},.95)`); g.addColorStop(0.6, `rgba(${s},.8)`); g.addColorStop(1, `rgba(${s},0)`); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  c.globalAlpha = 1;
  // tekne
  c.beginPath(); for (const y of [1, -1]) for (let i = 0; i <= 12; i++) { const s = y > 0 ? i / 12 : 1 - i / 12, z = BAS + (KIC - BAS) * s; c.lineTo(...nokta(goz(y * genislik(z), z))); }
  c.closePath(); c.fillStyle = '#f3ead6d0'; c.fill(); c.strokeStyle = '#2c6e9b'; c.lineWidth = genis ? 2 : 4; c.stroke();
  if (!genis) { const [x, y] = nokta(goz(0, BAS + 1.6)); c.fillStyle = '#2c6e9b'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } // baş taraf

  // kaptanın işaretleri: görüntü dışındakiler kenarda yön ve uzaklık verir
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const yaz = (m, x, y, b, r = '#fff') => { c.font = `800 ${yz(b)}px system-ui`; c.lineWidth = yz(3); c.strokeStyle = '#04202f'; c.strokeText(m, x, y); c.fillStyle = r; c.fillText(m, x, y); };
  const kenar = (p, pay) => { const m = Math.hypot(...p), u = m * k; return u < R - 14 ? [...nokta(p), false, m] : [O + p[0] / m * (R - pay), O - p[1] / m * (R - pay), true, m]; };
  for (const b of filo ?? []) { const [x, y, dis] = kenar(dun(b.x, b.z), yz(13)); if (dis || !b.g.visible) continue; c.save(); c.translate(x, y); c.rotate(w - b.h); c.fillStyle = '#ffe9b0'; c.beginPath(); c.moveTo(0, -yz(6)); c.lineTo(yz(3), yz(4)); c.lineTo(-yz(3), yz(4)); c.fill(); c.restore(); }
  const dt = document.body.classList.contains('dokun'), dolu = [[O - R, O], [O + R, O], [O, O - R], [O, O + R]]; // üst üste binen uzaklık yazılmaz
  const bos = (x, y) => !dolu.some(([a, b]) => Math.abs(a - x) < yz(30) && Math.abs(b - y) < yz(12)) && dolu.push([x, y]);
  mera.noktalar.forEach((q, i) => { const [x, y, dis, m] = kenar(dun(q.x, q.z), yz(13)); if (q.uzak && m > 140) return; c.globalAlpha = dis ? 0.85 : 1; kaptanIsareti(c, x, y, yz(dis ? 5 : genis ? 7 : 9), i); if (!dis || bos(x, y + yz(10))) { if (!dis) dolu.push([x, y + yz(14)]); yaz(dis ? Math.round(m) + ' m' : gizli(meraId, q) ? '?' : q.derin + ' m', x, y + yz(dis ? 10 : 14), dis ? 9 : 10.5, dis ? '#ffd9c9' : '#fff'); } });
  c.globalAlpha = 1;
  { let kac = 0; for (const [m, n, x, y] of suru.sort((a, b) => b[1] - a[1])) if (kac < 4 && m > 9 && n > 2 && !dolu.some(([a, b]) => Math.abs(a - x) < yz(20) && Math.abs(b - y) < yz(11))) { dolu.push([x, y]); kac++; yaz(String(n), x, y, 9.5); } } // sürüde kaç balık var
  if (iskele && genis) { const [x, y, , m] = kenar(dun(iskele.x, iskele.z), yz(14)); yaz('⚓', x, y - yz(3), 14, '#9ddcff'); yaz(Math.round(m) + ' m', x, y + yz(9), 9, '#9ddcff'); }
  if (hedef) { const [x, y] = kenar(dun(hedef[0], hedef[1]), yz(16)); c.strokeStyle = '#ffd166'; c.lineWidth = yz(1.5); c.setLineDash([9, 8]); c.beginPath(); c.moveTo(O, O); c.lineTo(x, y); c.stroke(); c.setLineDash([]); hedefBayragi(c, x, y, yz(7), an); }
  c.fillStyle = '#ffd166'; c.strokeStyle = '#10222c'; c.lineWidth = 3; c.beginPath(); c.moveTo(O, O - yz(9)); c.lineTo(O + yz(6), O + yz(6)); c.lineTo(O, O + yz(3)); c.lineTo(O - yz(6), O + yz(6)); c.closePath(); c.fill(); c.stroke();
  c.restore();

  const yb = dt ? 9 : 10; for (const [m, x, y, h] of [['ÖN', O, O - R + yz(dt ? 5 : 2), 'center'], ['ARKA', O, O + R - yz(dt ? 5 : 1), 'center'], ['SOL', O - R - 8 + yz(3), O, 'left'], ['SAĞ', O + R + 8 - yz(3), O, 'right']]) { c.textAlign = h; yaz(m, x, y, yb, '#d7fff3'); }


}

// ---------- çevre sonarı ----------
const F = 'Bahnschrift,"Segoe UI",system-ui,sans-serif';
export function cihazYazi(c, m, x, y, b, { hiza = 'left', kalin = 600, renk = '#eaf4f8' } = {}) { c.font = `${kalin} ${b}px ${F}`; c.textAlign = hiza; c.lineJoin = 'round'; c.lineWidth = b * 0.26; c.strokeStyle = '#020a16'; c.strokeText(m, x, y); c.fillStyle = renk; c.fillText(m, x, y); }
export function hedefKose(c, x, y, g, b, k) { c.strokeStyle = '#fff'; c.lineWidth = k; for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(x + i * g, y + j * (b - b * 0.6)); c.lineTo(x + i * g, y + j * b); c.lineTo(x + i * (g - b * 0.6), y + j * b); c.stroke(); } }
let sonCevre = 0;
function cevreCiz({ konum, yaw, balik, yem, suda, resimli, fov, mera, tk, an }) {
  const RR = 197, k = RR / MENZIL, bk = E / (T.offsetWidth || 150), yz = (p) => p * bk, cy = Math.cos(yaw), sy = -Math.sin(yaw);
  const goz = (x, z) => { const a = x - konum.x, b = z - konum.z; return [a * cy + b * sy, a * sy - b * cy]; }, nokta = ([s, i]) => [O + s * k, O - i * k];
  const hedefler = []; let yakin = null;
  for (const b of balik.liste) { const a = b.x - konum.x, d = b.z - konum.z, m = Math.hypot(a, d); if (m > MENZIL + 2) continue; hedefler.push([Math.atan2(a, -d), m, Math.min(1.02, 0.6 + b.olcek * 0.5), 0.55 + Math.min(1.2, b.uzunluk / 70)]); if (!b.mesgul && b.id && (!yakin || m < yakin.m) && m > 1.5) yakin = { m, b }; }
  for (const y of balik.yemler) hedefler.push([Math.atan2(y.x - konum.x, konum.z - y.z), Math.hypot(y.x - konum.x, y.z - konum.z), y.miktar < 0.2 ? 0.25 : 0.42, y.torba ? 0.9 : Math.min(1.6, 0.5 + y.yay * 0.4)]);
  const cizgi = sonarTara((an - sonCevre) / 1000, (s, i) => derinlikAl(mera, ...dunyaya(tk, konum.x + s, konum.z - i)), noktaBul(mera, tk.x, tk.z)?.dip === 'kaya' ? 0.62 : 0.42, hedefler); sonCevre = an;
  c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#050d18'; c.fillRect(0, 0, E, E);
  c.save(); c.translate(O, O); c.rotate(yaw); c.imageSmoothingEnabled = true; c.drawImage(sonarResim, -RR, -RR, RR * 2, RR * 2);
  c.strokeStyle = '#d9f4ff66'; c.lineWidth = yz(0.9); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(cizgi) * RR, -Math.cos(cizgi) * RR); c.stroke(); c.restore();
  c.strokeStyle = '#9fd0dcbf'; c.lineWidth = yz(1); c.beginPath(); c.arc(O, O, RR - 1, 0, 7); c.stroke(); c.strokeStyle = '#9fd0dc57'; c.beginPath(); c.arc(O, O, RR / 2, 0, 7); c.stroke();
  const yp = yakin && nokta(goz(yakin.b.x, yakin.b.z)); for (const [m, r] of [[MENZIL / 2, RR / 2], [MENZIL, RR - yz(7)]]) { const i = yp && yp[0] > O && Math.hypot(yp[0] - O - r * 0.707, yp[1] - O - r * 0.707) < yz(26) ? -1 : 1; cihazYazi(c, m + ' m', O + r * 0.707 * i, O + r * 0.707 + yz(3), yz(8.5), { hiza: 'center', renk: '#b9dbe6' }); } // halkaların uzaklığı
  c.setLineDash([yz(3), yz(3)]); c.strokeStyle = '#9fd0dc70'; c.beginPath(); for (const i of [-1, 1]) { c.moveTo(O, O); c.lineTo(O + Math.sin(fov / 2 * i) * RR, O - Math.cos(fov / 2) * RR); } c.stroke(); c.setLineDash([]);
  c.strokeStyle = '#d6eaf0'; c.lineWidth = yz(0.8); c.beginPath(); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, u = yz(i % 9 ? i % 3 ? 2 : 3.5 : 6); c.moveTo(O + Math.sin(a) * RR, O - Math.cos(a) * RR); c.lineTo(O + Math.sin(a) * (RR - u), O - Math.cos(a) * (RR - u)); } c.stroke();
  c.beginPath(); for (const y of [1, -1]) for (let i = 0; i <= 12; i++) { const s = y > 0 ? i / 12 : 1 - i / 12, z = BAS + (KIC - BAS) * s; c.lineTo(...nokta(goz(y * genislik(z), z))); }
  c.closePath(); c.fillStyle = '#e9eef026'; c.fill(); c.strokeStyle = '#e9eef0b0'; c.lineWidth = yz(1.1); c.stroke(); // teknenin gerçek boyu ve yönü
  c.fillStyle = '#ffd166'; c.strokeStyle = '#02101c'; c.lineWidth = yz(1); c.beginPath(); c.moveTo(O, O - yz(5)); c.lineTo(O + yz(3.4), O + yz(3.6)); c.lineTo(O, O + yz(1.8)); c.lineTo(O - yz(3.4), O + yz(3.6)); c.closePath(); c.stroke(); c.fill();
  if (resimli) for (const b of balik.liste) { const p = goz(b.x, b.z); if (Math.hypot(...p) > MENZIL - 1) continue; const [x, y] = nokta(p), e = yz(11 + Math.min(9, b.uzunluk * 0.2)), hx = Math.cos(b.aci) * cy + Math.sin(b.aci) * sy; c.save(); c.translate(x, y); c.scale((hx < 0 ? -1 : 1) * e / 60, e / 60); c.drawImage(siluet(b.id), -60, -33); c.restore(); }
  for (const y of balik.yemliYerler()) { const p = goz(y.x, y.z), m = Math.hypot(...p), o = Math.min(1, (MENZIL - 1.5) / (m || 1)), [a, b] = nokta([p[0] * o, p[1] * o]), r = yz(5 + 4 * y.guc); c.strokeStyle = '#ffd166'; c.lineWidth = yz(1.4); c.setLineDash([yz(2.6), yz(2)]); c.beginPath(); c.arc(a, b, r, 0, 7); c.stroke(); c.setLineDash([]); c.fillStyle = '#ffd166'; c.beginPath(); c.arc(a, b, yz(1.6), 0, 7); c.fill(); } // yemlenen yer
  if (suda) { const [x, y] = nokta(goz(yem.x, yem.z)), u = yz(3.6); c.strokeStyle = '#ffffffb0'; c.lineWidth = yz(0.9); c.beginPath(); c.moveTo(O, O); c.lineTo(x, y); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = yz(1.5); c.beginPath(); c.moveTo(x - u, y); c.lineTo(x + u, y); c.moveTo(x, y - u); c.lineTo(x, y + u); c.stroke(); }
  if (yakin && yakin.m < MENZIL - 1) { const [x, y] = nokta(goz(yakin.b.x, yakin.b.z)), f = yz(10.5), ust = y > yz(30); hedefKose(c, x, y, yz(9), yz(8), yz(1.2)); cihazYazi(c, Math.round(yakin.m) + ' m', Math.max(yz(18), Math.min(E - yz(18), x)), ust ? y - yz(11) : y + yz(20), f, { hiza: 'center' }); }
}
