// Haritanın kabartmalı zemini: ovalar yeşil, yükseldikçe sarı ve kahverengi, dağlar gölgeli; deniz derinleştikçe koyu.
// Bölge haritası boylam ve enlemle çizilir. Her zemin bir kez hesaplanır, sonra resim olarak durur.
const BATI = 25.98, KUZEY = 38.8, BOY = 2.04, EN = BOY / 0.79;
const yer = (b, e) => [(b - BATI) / EN * 100, (KUZEY - e) / BOY * 100];
export const YORE = Object.fromEntries(Object.entries({ foca: [26.7, 38.67], karaburun: [26.4, 38.44], kusadasi: [27.17, 37.87], tasburun: [27.06, 37.57], didim: [27.1, 37.35], kazikli: [27.46, 37.31], bodrum: [27.36, 36.97] }).map(([k, v]) => [k, yer(...v)]));
export const KENT = [['İzmir', 27.16, 38.41], ['Manisa', 27.43, 38.62], ['Urla', 26.79, 38.32], ['Ödemiş', 27.97, 38.23], ['Tire', 27.735, 38.09], ['Selçuk', 27.37, 37.95], ['Aydın', 27.845, 37.845], ['Milas', 27.78, 37.315], ['Muğla', 28.36, 37.215]].map(([ad, b, e]) => [ad, ...yer(b, e)]);
const KIYI = [[26.94, 38.93], [26.96, 38.8], [26.9, 38.77], [26.84, 38.74], [26.75, 38.67], [26.74, 38.63], [26.83, 38.6], [26.86, 38.53], [26.82, 38.47], [26.93, 38.42], [27.05, 38.46], [27.11, 38.455], [27.17, 38.46], [27.145, 38.435], [27.12, 38.41], [27.03, 38.41], [26.89, 38.38], [26.78, 38.365], [26.7, 38.4], [26.65, 38.32], [26.59, 38.42], [26.625, 38.52], [26.515, 38.64], [26.36, 38.66], [26.39, 38.56], [26.48, 38.38], [26.4, 38.34], [26.32, 38.355], [26.3, 38.32], [26.26, 38.28], [26.38, 38.24], [26.5, 38.21], [26.6, 38.11], [26.78, 38.19], [26.83, 38.03], [26.95, 38.08], [27.13, 38.01], [27.26, 37.95], [27.25, 37.86], [27.24, 37.73], [27.01, 37.665], [27.18, 37.61], [27.16, 37.53], [27.21, 37.48], [27.19, 37.355], [27.28, 37.35], [27.42, 37.41], [27.45, 37.35], [27.5, 37.32], [27.6, 37.24], [27.57, 37.17], [27.46, 37.08], [27.38, 37.13], [27.28, 37.11], [27.23, 37.04], [27.26, 36.97], [27.34, 37.02], [27.43, 37.03], [27.6, 36.99], [27.97, 37.03], [28.33, 37.05], [28.25, 36.97], [28.05, 36.93], [27.96, 36.8], [27.6, 36.74], [27.6, 36.6], [28.9, 36.6], [28.9, 38.93]].map((v) => yer(...v)).flatMap((v, i, d) => [d[(i || d.length) - 1], d[(i + 1) % d.length]].map(([x, y]) => [v[0] + (x - v[0]) * 0.17, v[1] + (y - v[1]) * 0.17])); // köşeler yumuşar
// ada: boylam, enlem, yarı en, yarı boy (derece), eğim
const ADA = [[26.03, 38.42, 0.12, 0.17, 0.2], [26.8, 37.735, 0.22, 0.075, 0.06], [26.12, 37.59, 0.13, 0.045, -0.35], [27.12, 36.82, 0.2, 0.045, -0.3], [26.98, 36.98, 0.05, 0.05, 0], [26.85, 37.14, 0.04, 0.05, 0.4], [26.56, 37.32, 0.03, 0.05, 0], [26.97, 37.46, 0.045, 0.02, 0], [27.09, 37.29, 0.02, 0.025, 0], [26.71, 38.5, 0.022, 0.05, 0], [27.46, 36.98, 0.035, 0.013, 0.2]];
// sırt: iki ucu, yarı genişliği (derece), doruğu (metre)
const SIRT = [[27.55, 38.36, 28.35, 38.33, 0.13, 2100], [27.6, 37.98, 28.6, 38.02, 0.11, 1800], [27.06, 37.67, 27.3, 37.67, 0.05, 1240], [27.5, 37.52, 27.75, 37.48, 0.08, 1350], [27.42, 38.55, 27.5, 38.54, 0.07, 1510], [27.18, 38.57, 27.24, 38.56, 0.07, 1070], [27.3, 38.37, 27.42, 38.35, 0.07, 1500], [26.42, 38.6, 26.5, 38.45, 0.06, 1210], [26.92, 38.7, 27.12, 38.72, 0.06, 1090], [28, 37.63, 28.2, 37.6, 0.13, 1790], [28.1, 37.3, 28.6, 37.4, 0.17, 1500], [27.7, 37.12, 28.3, 37.12, 0.06, 900], [27.32, 37.07, 27.42, 37.06, 0.04, 650], [26.85, 38.28, 27.05, 38.2, 0.08, 700], [27.35, 38.84, 27.6, 38.85, 0.13, 1050], [26.62, 37.73, 26.68, 37.73, 0.06, 1430], [26.8, 37.75, 26.88, 37.75, 0.06, 1150], [26, 38.56, 26.02, 38.5, 0.08, 1290], [26.05, 37.58, 26.22, 37.61, 0.04, 1030], [27.17, 36.83, 27.28, 36.85, 0.04, 840], [27.55, 37.37, 27.7, 37.4, 0.06, 650]];
// ovalar: ırmağın izi ve genişliği; ırmak da bu izden akar
const OVA = [[0.075, [28.2, 38.42], [27.85, 38.55], [27.5, 38.64], [27.2, 38.67], [27, 38.6], [26.86, 38.55]], [0.055, [28.1, 38.2], [27.85, 38.16], [27.6, 38.08], [27.4, 37.98], [27.27, 37.96]], [0.06, [28.6, 37.92], [28.2, 37.86], [27.85, 37.81], [27.5, 37.74], [27.33, 37.62], [27.17, 37.53]], [0.045, [27.85, 37.32], [27.72, 37.29], [27.61, 37.25]]];
const GOL = [27.45, 37.5, 0.055, 0.025];

const karma = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const puruz = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (karma(i, j) * (1 - u) + karma(i + 1, j) * u) * (1 - v) + (karma(i, j + 1) * (1 - u) + karma(i + 1, j + 1) * u) * v; };
const engebe = (x, y) => { let t = 0, g = 0.5; for (let i = 0; i < 4; i++) { t += g * (1 - Math.abs(2 * puruz(x, y) - 1)); x = x * 2.03 + 11; y = y * 2.03 + 5; g /= 2; } return t; };
const parcaya = (x, y, a, b, c, d) => { const k = c - a, l = d - b, t = Math.max(0, Math.min(1, ((x - a) * k + (y - b) * l) / (k * k + l * l || 1))); return Math.hypot((x - a - k * t) * 0.79, y - b - l * t); };
const TOPRAK = [[0, 126, 158, 96], [120, 158, 178, 108], [350, 205, 196, 128], [700, 206, 170, 104], [1100, 176, 130, 80], [1600, 146, 102, 70], [2100, 224, 214, 204]];
const DENIZ = [[0, 142, 206, 208], [5, 96, 176, 192], [14, 58, 140, 170], [30, 36, 106, 144], [55, 22, 76, 114], [90, 13, 50, 82]];
function renk(d, v, r) { let i = 1; while (i < d.length - 1 && v > d[i][0]) i++; const a = d[i - 1], b = d[i], u = Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0]))); for (let k = 0; k < 3; k++) r[k] = a[k + 1] + (b[k + 1] - a[k + 1]) * u; }
const tuval = (n) => Object.assign(document.createElement('canvas'), { width: n, height: n });

// kıyı çizgisi: k, yüzdeyi tuval noktasına çevirir
export function kiyiYolu(c, k) {
  c.beginPath(); KIYI.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](k * x, k * y)); c.closePath();
  for (const [b, e, a, d, q] of ADA) { const [x, y] = yer(b, e), A = a / EN * 100 * k, D = d / BOY * 100 * k; for (let i = 0; i <= 30; i++) { const t = i / 30 * 6.2832, r = 1 + 0.1 * Math.sin(t * 3 + b * 9) + 0.07 * Math.sin(t * 5 + e * 7), X = Math.cos(t) * A * r, Y = Math.sin(t) * D * r; c[i ? 'lineTo' : 'moveTo'](x * k + X * Math.cos(q) - Y * Math.sin(q), y * k + X * Math.sin(q) + Y * Math.cos(q)); } c.closePath(); }
}
// her hücrenin kıyıya uzaklığı (hücre sayısı); kara artı, deniz eksi
function uzaklik(kara, n) {
  const f = (ic) => { const d = new Float32Array(n * n).fill(1e4); for (let i = 0; i < n * n; i++) if (kara[i] !== ic) d[i] = 0;
    const bak = (i, j, q, x, y, u) => { if (x >= 0 && y >= 0 && x < n && y < n) d[q] = Math.min(d[q], d[y * n + x] + u); };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = j * n + i; bak(i, j, q, i - 1, j, 1); bak(i, j, q, i, j - 1, 1); bak(i, j, q, i - 1, j - 1, 1.41); bak(i, j, q, i + 1, j - 1, 1.41); }
    for (let j = n - 1; j >= 0; j--) for (let i = n - 1; i >= 0; i--) { const q = j * n + i; bak(i, j, q, i + 1, j, 1); bak(i, j, q, i, j + 1, 1); bak(i, j, q, i + 1, j + 1, 1.41); bak(i, j, q, i - 1, j + 1, 1.41); } return d; };
  const a = f(1), b = f(0); return a.map((v, i) => (kara[i] ? v : -b[i]));
}
// yükselti dizisini gölgeli renge çevirir; egim: bir hücrede kaç metrelik fark tam gölge sayılır
function boya(c, n, h, kara, egim, denizEgim) {
  const r = c.createImageData(n, n), g = [0, 0, 0];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = j * n + i, k = kara[q], s = i ? q - 1 : q, u = j ? q - n : q, e = k ? egim : denizEgim, f = Math.max(-1, Math.min(1, ((h[q] - h[s]) + (h[q] - h[u])) / e)); // ışık kuzeybatıdan
    renk(k ? TOPRAK : DENIZ, k ? h[q] : -h[q], g); const w = kara[s] === k && kara[u] === k ? 1 + f * (k ? 0.42 : 0.3) : 1;
    for (let t = 0; t < 3; t++) r.data[q * 4 + t] = g[t] * w; r.data[q * 4 + 3] = 255;
  }
  c.putImageData(r, 0, 0);
}

let bolge = null;
export function bolgeZemini(n = 360) {
  if (bolge) return bolge; const t = tuval(n), c = t.getContext('2d', { willReadFrequently: true }), k = n / 100;
  c.fillStyle = '#fff'; kiyiYolu(c, k); c.fill(); { const [x, y] = yer(GOL[0], GOL[1]); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.ellipse(x * k, y * k, GOL[2] / EN * n, GOL[3] / BOY * n, -0.5, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; }
  const p = c.getImageData(0, 0, n, n).data, kara = new Uint8Array(n * n), h = new Float32Array(n * n); for (let i = 0; i < n * n; i++) kara[i] = p[i * 4 + 3] > 127 ? 1 : 0;
  const u = uzaklik(kara, n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = j * n + i, b = BATI + (i + 0.5) / n * EN, e = KUZEY - (j + 0.5) / n * BOY, km = u[q] / n * BOY * 111;
    if (!kara[q]) { h[q] = -Math.min(90, -km * 3.2 * (0.7 + 0.6 * puruz(b * 9, e * 9))); continue; }
    const z = engebe(b * 8, e * 10), wb = (puruz(b * 11, e * 11) - 0.5) * 0.13, we = (puruz(b * 11 + 50, e * 11 + 50) - 0.5) * 0.13; let y = 50 + 420 * z * z; for (const [a, d, f, g, w, m] of SIRT) { const x = parcaya(b + wb, e + we, a, d, f, g) / w; if (x < 2.4) y = Math.max(y, m * Math.exp(-x * 1.15) * (0.32 + 1.05 * z)); }
    let o = 1; for (const [w, ...iz] of OVA) for (let s = 1; s < iz.length; s++) o = Math.min(o, Math.max(0, parcaya(b, e, ...iz[s - 1], ...iz[s]) / w - 0.45) / 1.1);
    h[q] = y * Math.min(1, o) * Math.min(1, 0.12 + km / 5);
  }
  boya(c, n, h, kara, 115000 / n, 9000 / n);
  c.strokeStyle = '#3f8fb6'; c.lineWidth = n / 260; c.lineJoin = 'round'; for (const [, ...iz] of OVA) { c.beginPath(); iz.forEach((v, i) => { const [x, y] = yer(...v), son = i === iz.length - 1; if (!i) return c.moveTo(x * k, y * k); const [m, l] = yer(...(iz[i + 1] ?? v)); c.quadraticCurveTo(x * k, y * k, son ? x * k : (x + m) / 2 * k, son ? y * k : (y + l) / 2 * k); }); c.stroke(); }
  return bolge = t;
}

// meranın kendi zemini: dip kabartması, eş derinlik çizgileri ve kara. derin(x,z) metre; kara [x, z, yarıçap]
export function meraZemini({ gen, derin, kara, n = 240 }) {
  const t = tuval(n), c = t.getContext('2d'), h = new Float32Array(n * n), k = new Uint8Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = j * n + i, x = ((i + 0.5) / n * 2 - 1) * gen, z = ((j + 0.5) / n * 2 - 1) * gen, d = derin(x, z); let y = -d * (0.93 + 0.14 * puruz(x / 26 + 40, z / 26 + 40));
    for (const [a, b, r] of kara) { const u = Math.hypot(x - a, z - b), w = Math.atan2(z - b, x - a), R = r * (0.94 + 0.07 * Math.sin(w * 3 + a) + 0.05 * Math.sin(w * 7 + b)); if (u < R) { k[q] = 1; y = (R - u) / R * Math.min(900, r * 16) * (0.55 + 0.75 * engebe(x / 34, z / 34)); break; } if (u < R + 34) y = Math.max(y, -d * (u - R) / 34 - 0.6); }
    h[q] = y;
  }
  boya(c, n, h, k, 210, 2.4);
  const r = c.getImageData(0, 0, n, n); // eş derinlik çizgisi: 10 m'de bir
  for (let j = 1; j < n; j++) for (let i = 1; i < n; i++) { const q = j * n + i, a = Math.floor(-h[q] / 10); if (k[q] || k[q - 1] || k[q - n] || (a === Math.floor(-h[q - 1] / 10) && a === Math.floor(-h[q - n] / 10))) continue; for (let s = 0; s < 3; s++) r.data[q * 4 + s] = r.data[q * 4 + s] * 0.72 + 50; }
  c.putImageData(r, 0, 0); return t;
}
