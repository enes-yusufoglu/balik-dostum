// Tür tür balık çizimi: yandan profil + desen. Aynı şekil 3B modelde, kartta ve balık bulucuda kullanılır.
const W = 1024, H = 614; // 1 boy = 1024 px, y ∈ [-0.3, 0.3]

// Catmull-Rom ile profil yüksekliği
export function egri(n, s) {
  let i = 0;
  while (i < n.length - 2 && s > n[i + 1][0]) i++;
  const p0 = n[Math.max(0, i - 1)], p1 = n[i], p2 = n[i + 1], p3 = n[Math.min(n.length - 1, i + 2)];
  const t = Math.max(0, Math.min(1, (s - p1[0]) / (p2[0] - p1[0])));
  const m1 = (p2[1] - p0[1]) / 2, m2 = (p3[1] - p1[1]) / 2, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p1[1] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2[1] + (t3 - t2) * m2;
}
export const burun = (t) => t.profil.ust[t.profil.ust.length - 1][0];

// sırt yüzgeci düzeni: [baş, son, yükseklik, dikenli]. Çipuragillerde tek uzun yüzgeç, ötekilerde iki ayrı.
const TEK = [[0.73, 0.19, 1, true]];
const SIRT = {
  migri: [[0.72, 0, 0.7, false]], zargana: [[0.26, 0.1, 0.9, true]],
  levrek: [[0.68, 0.51, 1.45, true], [0.46, 0.24, 1.1, false]],
  kefal: [[0.62, 0.52, 1.15, true], [0.36, 0.23, 1, false]],
  barbun: [[0.68, 0.53, 1.35, true], [0.44, 0.28, 0.9, false]],
  istavrit: [[0.68, 0.55, 1.25, true], [0.5, 0.12, 0.7, false]],
  kolyoz: [[0.66, 0.54, 1.5, true], [0.34, 0.22, 1.1, false]],
  lufer: [[0.62, 0.53, 0.8, true], [0.48, 0.2, 1.15, false]],
  palamut: [[0.72, 0.45, 0.95, true], [0.43, 0.3, 1, false]],
  akya: [[0.63, 0.53, 0.35, true], [0.48, 0.12, 1.1, false]],
  lahoz: [[0.74, 0.44, 0.95, true], [0.43, 0.2, 1.15, false]],
  iskorpit: [[0.78, 0.42, 1.25, true], [0.4, 0.2, 1.1, false]],
  lipsoz: [[0.78, 0.42, 1.35, true], [0.4, 0.2, 1.15, false]],
  hani: [[0.72, 0.46, 1.05, true], [0.45, 0.24, 1.2, false]], yazili: [[0.72, 0.46, 1.05, true], [0.45, 0.24, 1.25, false]], benekli: [[0.72, 0.46, 1.15, true], [0.45, 0.24, 1.35, false]],
  tekir: [[0.68, 0.53, 1.35, true], [0.44, 0.28, 0.9, false]], trakonya: [[0.72, 0.64, 1.6, true], [0.61, 0.1, 0.95, false]], balon: [[0.3, 0.22, 1.5, false]],
  eskina: [[0.7, 0.5, 1.15, true], [0.48, 0.16, 0.85, false]],
  minekop: [[0.7, 0.52, 1.4, true], [0.5, 0.16, 0.8, false]],
  lambuka: [[0.88, 0.06, 1.7, false]],
  avci: [[0.64, 0.54, 0.5, true], [0.52, 0.12, 1.05, false]],
  iskarmoz: [[0.56, 0.48, 2, true], [0.3, 0.2, 1.8, false]],
  tombik: [[0.68, 0.56, 1.1, true], [0.36, 0.27, 0.8, false]],
  kirlangic: [[0.7, 0.55, 1.45, true], [0.53, 0.14, 0.95, false]],
};
const ANAL = { tekir: [0.34, 0.2], yazili: [0.38, 0.22], benekli: [0.38, 0.22], trakonya: [0.6, 0.1], balon: [0.29, 0.21], migri: [0.52, 0], zargana: [0.26, 0.1], levrek: [0.34, 0.18], kefal: [0.32, 0.2], barbun: [0.34, 0.2], istavrit: [0.44, 0.12], kolyoz: [0.3, 0.2], palamut: [0.32, 0.2], lufer: [0.42, 0.18], akya: [0.42, 0.12], mirmir: [0.34, 0.18], lambuka: [0.46, 0.07], avci: [0.34, 0.12], iskarmoz: [0.3, 0.2], tombik: [0.32, 0.23], kirlangic: [0.5, 0.14], eskina: [0.3, 0.2], minekop: [0.3, 0.2], lahoz: [0.36, 0.2], hani: [0.38, 0.22] };

// yüzgeç çokgenleri, [s, y]; .isin: yüzgeç ışınları
// kalamar: külah gövdenin arkasında baklava yüzgeç, önde sekiz kol ve ucu topuzlu iki uzun kol. n.don: boy ekseni çevresinde dönüş (3B)
function kafadanUzuv() {
  const liste = [], isin = [], kol = (y0, y1, uc, boy, en, don) => {
    const a = [], b = [];
    for (let i = 0; i <= 7; i++) { const p = i / 7, s = 0.735 + (boy - 0.735) * p, y = y0 + (y1 - y0) * Math.sin(p * 1.57) + (uc - y1) * p * p, w = en * (1 - p * 0.86); a.push([s, y + w]); b.unshift([s, y - w]); }
    const n = [...a, ...b]; n.don = don; liste.push(n);
  };
  for (const y of [1, -1]) {
    const n = [[0.012, 0], [0.05, 0.03 * y], [0.13, 0.115 * y], [0.19, 0.142 * y], [0.235, 0.132 * y], [0.33, 0.062 * y], [0.36, 0.045 * y], [0.2, 0.02 * y]]; n.don = Math.PI / 2; liste.push(n);
    isin.push([[0.06, 0.02 * y], [0.19, 0.142 * y]]);
    kol(0.004 * y, 0.012 * y, 0.01 * y, 0.95, 0.0085, 1.5); kol(0.011 * y, 0.024 * y, 0.034 * y, 0.94, 0.0085, 0.75);
    kol(0.018 * y, 0.036 * y, 0.052 * y, 0.92, 0.0085, -0.75); kol(0.024 * y, 0.046 * y, 0.07 * y, 0.89, 0.008, 0);
    const u = [[0.735, 0.012 * y], [0.88, 0.02 * y], [1.0, 0.017 * y], [1.04, 0.026 * y], [1.085, 0.014 * y], [1.04, 0.006 * y], [1.0, 0.011 * y], [0.88, 0.015 * y], [0.735, 0.006 * y]]; u.don = 0.35; liste.push(u);
  }
  liste.isin = isin; return liste;
}
// ahtapot: başın altından çıkan, uca doğru incelip kıvrılan sekiz kol
function kolluUzuv() {
  const liste = [], isin = [];
  for (let i = 0; i < 8; i++) {
    const yon = (i - 3.5) / 3.5, a = [], b = [], o = [];
    for (let j = 0; j <= 14; j++) {
      const p = j / 14, s = 0.44 + (0.5 + 0.07 * Math.cos(i * 2.1)) * p, y = yon * (0.03 + 0.15 * Math.sin(p * 1.5)) + 0.03 * p * Math.sin(p * 7 + i * 1.9), w = 0.021 * (1 - p * 0.86);
      a.push([s, y + w]); b.unshift([s, y - w]); if (j && j < 13) o.push([[s, y - w * 0.5], [s + 0.012, y - w * 0.5]]);
    }
    const n = [...a, ...b]; n.don = 0.35 + i * 0.7; liste.push(n); isin.push(...o);
  }
  liste.isin = isin; return liste;
}
export function yuzgecler(t) {
  if (t.kafadan) return t.kollu ? kolluUzuv() : kafadanUzuv();
  const u = (s) => egri(t.profil.ust, s), a = (s) => egri(t.profil.alt, s);
  const yilan = t.kuyruk === 'yilan'; // yılan balıkları: sırt ve karın yüzgeci sivri kuyrukta birleşir, karın yüzgeci çifti yoktur
  const h = u(0.5) - a(0.5), liste = [], isin = [];
  const kanat = (s0, s1, boy, sivri, kenar, yon) => {
    const adet = Math.max(5, Math.round((s0 - s1) * 30)), n = [[s0, kenar(s0) - yon * 0.01]];
    for (let i = 0; i <= adet; i++) {
      const p = i / adet, s = s0 + (s1 - s0) * p;
      const yuk = boy * (yilan ? Math.min(1, 0.3 + p * 6) * (1 - p * 0.25) : sivri ? (i % 2 ? 0.6 : 1) * (p < 0.15 ? 0.6 + p * 2.7 : 1 - (p - 0.15) * 0.55) : p < 0.18 ? 0.5 + p * 2.8 : 1 - (p - 0.18) * 0.8);
      const uc = [s - 0.028 - (sivri ? 0 : 0.012), kenar(s) + yon * yuk];
      n.push(uc);
      if (!sivri || !(i % 2)) isin.push([[s, kenar(s) - yon * 0.004], uc]);
    }
    for (let i = adet; i >= 0; i--) { const s = s0 + (s1 - s0) * i / adet; n.push([s, kenar(s) - yon * 0.012]); }
    liste.push(n);
  };
  for (const [s0, s1, k, sivri] of SIRT[t.kimlik] ?? TEK) kanat(s0, s1, (h * 0.2 + 0.018) * k, sivri, u, 1);
  const [as0, as1] = ANAL[t.kimlik] ?? [0.4, 0.18];
  kanat(as0, as1, h * 0.17 + 0.014, false, a, -1);
  if (!yilan && t.kimlik !== 'balon') { // karın yüzgeci
    liste.push([[0.67, a(0.67) + 0.012], [0.56, a(0.56) - h * 0.21 - 0.012], [0.57, a(0.57) + 0.012]]);
    isin.push([[0.66, a(0.66)], [0.56, a(0.56) - h * 0.2]]);
  }
  // kuyruk
  const y = Math.min(0.2, h * 0.55 + 0.04), p = u(0) * 0.9;
  let kuyruk;
  if (yilan) { const g = u(0) + (h * 0.2 + 0.018) * 0.525; kuyruk = [[0.03, p], [0.03, g], [-0.04, g * 0.8], [-0.09, g * 0.42], [-0.115, 0], [-0.09, -g * 0.42], [-0.04, -g * 0.8], [0.03, -g], [0.03, -p]]; }
  else if (t.kuyruk === 'hilal') kuyruk = [[0.03, p], [-0.08, y * 0.55], [-0.2, y * 1.15], [-0.12, y * 0.45], [-0.075, 0], [-0.12, -y * 0.45], [-0.2, -y * 1.15], [-0.08, -y * 0.55], [0.03, -p]];
  else if (t.kuyruk === 'duz') kuyruk = [[0.03, p], [-0.14, y * 0.8], [-0.17, y * 0.65], [-0.14, 0], [-0.17, -y * 0.65], [-0.14, -y * 0.8], [0.03, -p]];
  else kuyruk = [[0.03, p], [-0.1, y * 0.7], [-0.21, y], [-0.13, y * 0.35], [-0.1, 0], [-0.13, -y * 0.35], [-0.21, -y], [-0.1, -y * 0.7], [0.03, -p]];
  liste.push(kuyruk);
  for (let i = 1; i < kuyruk.length - 1; i++) isin.push([[0.02, kuyruk[i][1] * 0.18], kuyruk[i]]);
  if (t.finlet) for (let i = 0; i < 5; i++) {
    const s = 0.19 - i * 0.035;
    liste.push([[s, u(s) - 0.004], [s - 0.035, u(s) + 0.024], [s - 0.026, u(s) - 0.008]]);
    liste.push([[s, a(s) + 0.004], [s - 0.035, a(s) - 0.024], [s - 0.026, a(s) + 0.008]]);
  }
  liste.isin = isin;
  return liste;
}

const onbellek = {};
export function gozYeri(t) {
  if (t.kollu) return { s: 0.42, k: 0.55, r: 15, y: egri(t.profil.ust, 0.42) * 0.55, iris: '#e2cf8e' };
  if (t.kafadan) return { s: 0.688, k: 0, r: 30, y: 0, iris: '#c9d6c4' };
  const id = t.kimlik, s = burun(t) - 0.14, u = egri(t.profil.ust, s), a = egri(t.profil.alt, s);
  const k = ['cipura', 'mercan', 'sinarit', 'barbun', 'isparoz', 'mirmir', 'tranca', 'kirma', 'kirlangic', 'iskorpit', 'lipsoz', 'eskina', 'minekop', 'sarigoz', 'sivriburun', 'yabani', 'tekir', 'balon', 'trakonya'].includes(id) ? (id === 'trakonya' || id === 'iskorpit' || id === 'lipsoz' || id === 'kirlangic' ? 0.48 : 0.3) : id === 'lambuka' ? -0.1 : 0.18;
  const r = id === 'migri' ? 15 : ['iskarmoz', 'lambuka', 'avci'].includes(id) ? 20 : ['melanur', 'kupes', 'istavrit', 'kolyoz', 'izmarit', 'kirma', 'yabani', 'benekli'].includes(id) ? 34 : id === 'kefal' || id === 'akya' || id === 'palamut' ? 23 : 28;
  return { s, k, r, y: (u + a) / 2 + (u - a) / 2 * k, iris: id === 'karagoz' || id === 'sargoz' ? '#b8b29a' : '#e6d488' };
}

export const tuvalAc = (en, boy) => { if (typeof document === 'undefined') return new OffscreenCanvas(en, boy); const k = document.createElement('canvas'); k.width = en; k.height = boy; return k; };
// pul kabartması: tek pul bir kez boyanır, sonra damga gibi basılır (binlerce geçiş boyası telefonu yarım saniye donduruyordu)
export function pulCiz(b, W) {
  const H = Math.floor(W * 0.6), k = tuvalAc(W, H), c = k.getContext('2d'); c.fillStyle = '#808080'; c.fillRect(0, 0, W, H);
  if (!b) return k;
  const r = b * W, sut = r * 0.95, sat = r * 0.62, B = Math.ceil(r) + 1, pul = tuvalAc(B * 2, B * 2), p = pul.getContext('2d'); // kuyruktan başa doğru, öndeki pul arkadakini örter
  const g = p.createRadialGradient(B, B, r * 0.1, B, B, r); g.addColorStop(0, '#8a8a8a'); g.addColorStop(0.75, '#b4b4b4'); g.addColorStop(0.92, '#e0e0e0'); g.addColorStop(1, '#3c3c3c');
  p.fillStyle = g; p.beginPath(); p.ellipse(B, B, r, r * 0.72, 0, 0, 7); p.fill();
  for (let x = 0.03 * W, n = 0; x < 0.76 * W; x += sut / 2, n++) for (let y = (n % 2) * sat; y < H; y += sat * 2) c.drawImage(pul, x + r * 0.4 - B, y - B);
  return k;
}
export function deri(t) {
  if (onbellek[t.kimlik]) return onbellek[t.kimlik];
  const tuval = tuvalAc(W, H);
  const c = tuval.getContext('2d');
  const X = (s) => s * W, Y = (y) => (0.3 - y) * W;
  const u = (s) => egri(t.profil.ust, s), a = (s) => egri(t.profil.alt, s);
  const K = (s, k) => (u(s) + a(s)) / 2 + (u(s) - a(s)) / 2 * k; // k: -1 karın, 1 sırt
  const id = t.kimlik, bas = burun(t);

  // zemin: sırttan karna
  for (let x = 0; x < W; x += 4) {
    const s = x / W, g = c.createLinearGradient(0, Y(u(s)), 0, Y(a(s)));
    g.addColorStop(0, t.sirt); g.addColorStop(0.3, t.sirt); g.addColorStop(0.52, t.yan); g.addColorStop(0.82, t.karin); g.addColorStop(1, t.karin);
    c.fillStyle = g; c.fillRect(x, 0, 5, H);
  }
  const leke = (s, k, rx, ry, renk, egim = 0) => { c.fillStyle = renk; c.beginPath(); c.ellipse(X(s), Y(K(s, k)), rx, ry, egim, 0, 7); c.fill(); };
  const cizgi = (nokta, renk, kalin) => {
    c.strokeStyle = renk; c.lineWidth = kalin; c.lineCap = 'round'; c.beginPath();
    nokta.forEach(([s, k], i) => (i ? c.lineTo(X(s), Y(K(s, k))) : c.moveTo(X(s), Y(K(s, k))))); c.stroke();
  };
  if (t.kollu) { // kahverengi alacalı, pütürlü deri
    for (let i = 0; i < 420; i++) leke(Math.random() * 0.52, 1 - Math.random() * 1.9, 4 + Math.random() * 16, 3 + Math.random() * 11, Math.random() < 0.55 ? 'rgba(74,38,24,.26)' : 'rgba(236,204,160,.24)', Math.random() * 3);
    for (let i = 0; i < 900; i++) leke(Math.random() * 0.52, 1 - Math.random() * 1.9, 1.6 + Math.random() * 2.4, 1.6 + Math.random() * 2, Math.random() < 0.5 ? 'rgba(48,22,14,.4)' : 'rgba(250,226,190,.35)');
    const g = gozYeri(t); leke(g.s, g.k, 24, 21, 'rgba(60,30,20,.55)'); leke(g.s, g.k, 15, 15, g.iris); c.fillStyle = '#060505'; c.fillRect(X(g.s) - 11, Y(K(g.s, g.k)) - 3.5, 22, 7);
    return (onbellek[t.kimlik] = tuval);
  }
  if (t.kafadan) { // saydam pembe et, sırtta sık karında seyrek renk benekleri, manto ağzı, baş üstünde yeşil parıltı
    for (let i = 0; i < 1500; i++) { const s = 0.01 + Math.random() * 0.74, k = 1 - Math.random() ** 1.5 * 1.9, r = 1.6 + Math.random() * 3.6; leke(s, k, r * 1.25, r, Math.random() < 0.7 ? `rgba(120,38,34,${0.22 + Math.random() * 0.4})` : 'rgba(196,120,60,.4)'); }
    cizgi([[0.01, 0.55], [0.3, 0.75], [0.6, 0.8]], 'rgba(110,40,40,.25)', 16);
    cizgi([[0.615, 0.98], [0.622, 0], [0.615, -0.98]], 'rgba(96,40,40,.55)', 9); cizgi([[0.632, 0.9], [0.638, 0], [0.632, -0.9]], 'rgba(255,240,232,.6)', 6);
    cizgi([[0.05, 0.25], [0.3, 0.35], [0.58, 0.35]], 'rgba(255,255,255,.35)', 14);
    leke(0.688, 0.55, 34, 12, 'rgba(110,200,170,.4)');
    leke(0.688, 0, 37, 35, 'rgba(110,60,60,.5)'); leke(0.688, 0, 30, 30, '#d5dfd0'); leke(0.69, -0.04, 20, 20, '#050506');
    c.fillStyle = '#fff'; c.beginPath(); c.arc(X(0.698), Y(K(0.698, 0)) - 9, 5, 0, 7); c.fill();
    return (onbellek[t.kimlik] = tuval);
  }
  // pullar
  if (!['palamut', 'kolyoz', 'akya', 'tombik', 'avci', 'lambuka', 'iskorpit', 'lipsoz', 'kirlangic', 'iskarmoz', 'migri', 'balon', 'trakonya'].includes(id)) {
    const r = id === 'kefal' || id === 'cipura' || id === 'mercan' ? 10 : 7;
    c.lineWidth = 1.6;
    for (let x = 30, n = 0; x < W * 0.76; x += r * 1.3, n++) for (let y = (n % 2) * r; y < H; y += r * 2) {
      c.strokeStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.arc(x, y, r, -1.1, 1.1); c.stroke();
      c.strokeStyle = 'rgba(20,30,40,.14)'; c.beginPath(); c.arc(x - 2, y, r, -1.1, 1.1); c.stroke();
    }
  }
  const dikey = (s, gen, renk, alt = -0.9) => cizgi([[s + 0.012, 0.98], [s, 0.2], [s - 0.01, alt]], renk, gen);
  const boyuna = (k, renk, kalin) => cizgi([0.04, 0.2, 0.4, 0.6, 0.74].map((s) => [s, k]), renk, kalin);

  if (id === 'cipura') {
    for (let i = 0; i < 7; i++) boyuna(0.55 - i * 0.2, 'rgba(70,86,100,.22)', 5);
    cizgi([[0.885, 0.95], [0.865, 0.55], [0.87, 0.3]], '#f0b41e', 30); // altın alın bandı
    cizgi([[0.915, 0.9], [0.9, 0.55]], 'rgba(20,22,28,.55)', 12);
    leke(0.735, 0.45, 26, 34, 'rgba(14,14,20,.88)'); // solungaç üstü koyu leke
    leke(0.73, 0.14, 20, 18, 'rgba(196,58,44,.75)');
    leke(0.83, -0.2, 46, 30, 'rgba(225,180,90,.35)');
  }
  if (id === 'sargoz') {
    for (let i = 0; i < 8; i++) dikey(0.7 - i * 0.075, i % 2 ? 8 : 16, `rgba(30,34,38,${i % 2 ? 0.3 : 0.55})`);
    leke(0.06, 0.6, 30, 44, 'rgba(12,12,14,.88)');
    leke(0.73, 0.1, 12, 48, 'rgba(12,12,14,.6)');
  }
  if (id === 'karagoz') {
    for (let i = 0; i < 5; i++) boyuna(0.5 - i * 0.24, 'rgba(178,150,60,.4)', 5);
    dikey(0.71, 52, 'rgba(10,10,12,.86)', -0.25); // ense kuşağı
    dikey(0.07, 62, 'rgba(10,10,12,.86)'); // kuyruk sapı kuşağı
    cizgi([[0.9, 0.85], [0.885, 0.4]], 'rgba(205,165,40,.8)', 16);
  }
  if (id === 'melanur') {
    for (let i = 0; i < 6; i++) boyuna(0.6 - i * 0.22, 'rgba(60,80,94,.3)', 4);
    dikey(0.075, 78, 'rgba(252,252,250,.95)');
    leke(0.075, 0.05, 26, 46, '#0b0c0e');
  }
  if (id === 'isparoz') {
    for (let i = 0; i < 5; i++) dikey(0.66 - i * 0.11, 14, 'rgba(120,110,50,.22)');
    dikey(0.07, 34, 'rgba(12,12,12,.88)');
    leke(0.74, 0.2, 9, 20, 'rgba(20,20,20,.6)');
  }
  if (id === 'mirmir') for (let i = 0; i < 12; i++) dikey(0.72 - i * 0.053, i % 2 ? 9 : 17, 'rgba(48,44,36,.6)', -0.35);
  if (id === 'mercan' || id === 'sinarit') {
    for (let i = 0; i < 150; i++) {
      const s = 0.1 + Math.random() * 0.66, k = -0.1 + Math.random() * 1;
      leke(s, k, 3 + Math.random() * 3, 3 + Math.random() * 3, id === 'mercan' ? 'rgba(80,150,235,.75)' : 'rgba(40,90,180,.6)');
    }
    if (id === 'mercan') leke(0.73, 0.1, 9, 40, 'rgba(120,20,30,.55)');
    else { for (let i = 0; i < 4; i++) dikey(0.62 - i * 0.13, 30, 'rgba(50,60,90,.18)'); cizgi([[0.9, -0.5], [1, -0.35]], '#e8d28a', 10); }
  }
  if (id === 'kefal') for (let i = 0; i < 8; i++) boyuna(0.6 - i * 0.18, 'rgba(46,56,52,.42)', 7);
  if (id === 'kupes') for (let i = 0; i < 4; i++) boyuna(0.32 - i * 0.24, 'rgba(222,176,30,.85)', 8);
  if (id === 'barbun') { boyuna(0.15, 'rgba(236,188,40,.9)', 16); boyuna(-0.2, 'rgba(236,188,40,.6)', 8); }
  if (id === 'sarigoz') { for (let i = 0; i < 9; i++) boyuna(0.7 - i * 0.17, 'rgba(196,168,74,.42)', 5); leke(0.71, 0.35, 26, 74, 'rgba(24,30,36,.42)', 0.12); for (let i = 0; i < 5; i++) dikey(0.6 - i * 0.11, 26, 'rgba(50,60,70,.12)'); }
  if (id === 'sivriburun') { for (let i = 0; i < 10; i++) dikey(0.71 - i * 0.064, i % 2 ? 9 : 17, 'rgba(24,28,32,' + (i % 2 ? 0.42 : 0.62) + ')', i % 2 ? -0.1 : -0.55); dikey(0.05, 46, 'rgba(12,12,14,.85)'); cizgi([[0.99, 0.3], [0.93, 0.6], [0.88, 0.8]], 'rgba(40,44,50,.4)', 16); }
  if (id === 'yabani') { leke(0.715, 0.12, 20, 24, 'rgba(120,24,40,.72)'); for (let i = 0; i < 40; i++) leke(0.15 + Math.random() * 0.6, 0.2 + Math.random() * 0.65, 2.4, 2.4, 'rgba(110,150,215,.4)'); leke(0.95, 0, 40, 22, 'rgba(196,96,84,.25)'); }
  if (id === 'tekir') { boyuna(0.42, 'rgba(150,34,20,.62)', 20); boyuna(0.12, 'rgba(240,196,50,.9)', 9); boyuna(-0.12, 'rgba(240,196,50,.8)', 8); boyuna(-0.36, 'rgba(240,196,50,.55)', 7); for (let i = 0; i < 26; i++) leke(0.1 + Math.random() * 0.8, 0.1 + Math.random() * 0.7, 10 + Math.random() * 16, 6 + Math.random() * 7, 'rgba(150,40,24,.24)'); }
  if (id === 'yazili') {
    for (let i = 0; i < 6; i++) dikey(0.69 - i * 0.115, i === 5 ? 26 : 42, 'rgba(62,26,18,.52)', -0.45);
    leke(0.5, -0.62, 74, 24, 'rgba(96,120,206,.55)');
    for (let i = 0; i < 6; i++) cizgi([[0.97 - i * 0.03, 0.42 - i * 0.2], [0.93 - i * 0.03, 0.5 - i * 0.24], [0.88 - i * 0.02, 0.3 - i * 0.2], [0.82 - i * 0.012, 0.42 - i * 0.22]], 'rgba(96,150,226,.8)', 5);
  }
  if (id === 'benekli') { for (let i = 0; i < 5; i++) dikey(0.66 - i * 0.125, 34, 'rgba(70,40,26,.45)', -0.6); leke(0.45, 0.98, 30, 18, 'rgba(10,8,8,.9)'); }
  if (id === 'trakonya') for (let i = 0; i < 15; i++) cizgi([[0.79 - i * 0.05, 0.62], [0.74 - i * 0.05, 0.15], [0.7 - i * 0.05, -0.5]], i % 2 ? 'rgba(92,66,24,.6)' : 'rgba(104,140,170,.45)', 7);
  if (id === 'balon') { for (let i = 0; i < 95; i++) leke(0.08 + Math.random() * 0.86, 0.42 + Math.random() * 0.55, 5 + Math.random() * 5, 5 + Math.random() * 4, 'rgba(34,34,24,.72)'); boyuna(0.12, 'rgba(240,246,250,.9)', 26); leke(0.68, 0.1, 22, 26, 'rgba(70,78,82,.4)'); }
  if (id === 'istavrit') {
    const yol = [[0.02, 0], [0.3, -0.05], [0.48, 0.05], [0.62, 0.35], [0.73, 0.45]];
    cizgi(yol, 'rgba(220,226,200,.8)', 12);
    for (let s = 0.03; s < 0.5; s += 0.022) cizgi([[s, 0.12], [s - 0.008, -0.12]], 'rgba(40,52,48,.75)', 4); // sert pullar
    leke(0.735, 0.3, 15, 18, 'rgba(8,10,12,.9)');
  }
  if (id === 'kolyoz') {
    for (let i = 0; i < 18; i++) {
      const s = 0.08 + i * 0.037;
      cizgi([[s, 0.98], [s + 0.02, 0.75], [s - 0.005, 0.52], [s + 0.02, 0.3], [s + 0.005, 0.12]], 'rgba(5,30,34,.85)', 9);
    }
    for (let i = 0; i < 90; i++) leke(0.12 + Math.random() * 0.6, -0.6 + Math.random() * 0.6, 4, 4, 'rgba(50,70,72,.35)');
  }
  if (id === 'palamut') for (let i = 0; i < 9; i++) {
    const s = 0.14 + i * 0.075;
    cizgi([[s - 0.02, 0.2], [s + 0.05, 0.6], [s + 0.11, 0.98]], 'rgba(6,14,32,.9)', 16);
  }
  if (id === 'lufer') { leke(0.73, -0.15, 16, 22, 'rgba(10,12,16,.75)'); cizgi([[0.02, 0.1], [0.35, 0.05], [0.7, 0.3]], 'rgba(40,70,70,.5)', 4); }
  if (id === 'akya') cizgi([[0.02, 0], [0.22, 0], [0.34, 0.2], [0.44, -0.18], [0.55, 0.15], [0.66, 0.42], [0.74, 0.4]], 'rgba(24,36,42,.9)', 9);
  if (id === 'levrek') { leke(0.725, 0.45, 18, 22, 'rgba(14,18,22,.7)'); cizgi([[0.02, 0], [0.4, 0.1], [0.72, 0.25]], 'rgba(40,52,56,.55)', 4); }
  if (id === 'lahoz') { for (let i = 0; i < 5; i++) leke(0.62 - i * 0.12, 0.35, 34, 78, 'rgba(60,46,32,.28)', 0.15); for (let i = 0; i < 3; i++) cizgi([[0.93 - i * 0.05, 0.05 - i * 0.12], [0.8 - i * 0.03, -0.32 - i * 0.16]], 'rgba(238,230,205,.8)', 7); }
  if (id === 'iskorpit' || id === 'lipsoz') {
    const kizil = id === 'lipsoz';
    for (let i = 0; i < 150; i++) leke(Math.random() * 0.98, -0.75 + Math.random() * 1.7, 6 + Math.random() * 26, 5 + Math.random() * 16, Math.random() < 0.55 ? (kizil ? 'rgba(120,28,18,.32)' : 'rgba(46,30,20,.38)') : kizil ? 'rgba(250,190,150,.3)' : 'rgba(206,176,132,.3)', Math.random() * 3);
    cizgi([[0.98, 0.35], [0.9, 0.72], [0.82, 0.85]], 'rgba(40,20,14,.55)', 9); // başındaki dikenli sırt
    if (kizil) leke(0.5, 0.62, 16, 20, 'rgba(30,12,10,.7)');
  }
  if (id === 'hani') { for (let i = 0; i < 8; i++) dikey(0.7 - i * 0.085, 26, 'rgba(110,48,24,.42)', -0.35); boyuna(-0.22, 'rgba(250,226,150,.75)', 9); for (let i = 0; i < 3; i++) cizgi([[0.92 - i * 0.03, -0.05 - i * 0.24], [0.74, -0.2 - i * 0.24]], 'rgba(222,96,40,.7)', 6); }
  if (id === 'eskina') { for (let i = 0; i < 240; i++) leke(0.05 + Math.random() * 0.72, -0.6 + Math.random() * 1.4, 4, 3, 'rgba(214,180,92,.3)'); }
  if (id === 'minekop') for (let i = 0; i < 17; i++) cizgi([[0.72 - i * 0.045, -0.55], [0.68 - i * 0.045, -0.05], [0.61 - i * 0.045, 0.35], [0.58 - i * 0.045, 0.82]], 'rgba(96,104,120,.5)', 6);
  if (id === 'tranca' || id === 'kirma') for (let i = 0; i < 90; i++) leke(0.1 + Math.random() * 0.68, 0.05 + Math.random() * 0.8, 2.6 + Math.random() * 2.4, 2.6 + Math.random() * 2.4, id === 'kirma' ? 'rgba(70,140,235,.7)' : 'rgba(60,90,170,.45)');
  if (id === 'lambuka') for (let i = 0; i < 130; i++) leke(0.05 + Math.random() * 0.88, -0.8 + Math.random() * 1.7, 3 + Math.random() * 4, 3 + Math.random() * 4, Math.random() < 0.7 ? 'rgba(24,96,150,.62)' : 'rgba(250,240,130,.6)');
  if (id === 'avci') { cizgi([[0.03, 0.12], [0.4, 0.16], [0.88, 0.12]], 'rgba(216,180,52,.75)', 17); cizgi([[0.9, 0.2], [0.8, 0.6], [0.72, 0.95]], 'rgba(60,56,40,.55)', 22); }
  if (id === 'iskarmoz') for (let i = 0; i < 20; i++) dikey(0.78 - i * 0.038, 9, 'rgba(24,44,54,.5)', 0.1);
  if (id === 'tombik') for (let i = 0; i < 11; i++) cizgi([[0.56 - i * 0.045, 0.32], [0.54 - i * 0.045, 0.55], [0.57 - i * 0.045, 0.72], [0.53 - i * 0.045, 0.95]], 'rgba(8,18,34,.7)', 9);
  if (id === 'izmarit') { c.fillStyle = 'rgba(26,30,36,.72)'; c.fillRect(X(0.46), Y(K(0.48, 0.22)), 52, 46); for (let i = 0; i < 5; i++) boyuna(0.5 - i * 0.2, 'rgba(80,130,190,.35)', 4); }
  if (id === 'sarpa') for (let i = 0; i < 10; i++) boyuna(0.82 - i * 0.17, 'rgba(232,178,30,.9)', 9);
  if (id === 'kirlangic') { cizgi([[0.04, 0.3], [0.4, 0.36], [0.72, 0.42]], 'rgba(120,40,26,.6)', 7); for (let i = 0; i < 26; i++) leke(0.74 + Math.random() * 0.2, Math.random() * 1.1 - 0.3, 3, 3, 'rgba(110,40,26,.45)'); }

  // ışık: koyu sırt, yanda gümüş parlaklık, karında sedef; benekli pul dokusu
  const boya = (mod, duraklar) => {
    c.globalCompositeOperation = mod;
    for (let x = 0; x < W; x += 4) {
      const s = x / W, g = c.createLinearGradient(0, Y(u(s)), 0, Y(a(s)));
      for (const [yer, renk] of duraklar) g.addColorStop(yer, renk);
      c.fillStyle = g; c.fillRect(x, 0, 4, H);
    }
    c.globalCompositeOperation = 'source-over';
  };
  boya('multiply', [[0, '#5d6670'], [0.3, '#ffffff'], [0.85, '#ffffff'], [1, '#b9bfc4']]);
  boya('screen', id === 'migri' ? [[0, '#000000'], [0.5, '#14171a'], [1, '#000000']] : [[0, '#000000'], [0.26, '#000000'], [0.45, '#48535a'], [0.6, '#10161a'], [0.8, '#2a2a2c'], [1, '#000000']]);
  boya('overlay', [[0.3, 'rgba(90,200,170,0)'], [0.42, 'rgba(90,200,170,.22)'], [0.55, 'rgba(160,120,220,.16)'], [0.68, 'rgba(160,120,220,0)']]);
  for (let i = 0; i < 4200; i++) {
    const s = 0.03 + Math.random() * 0.74, k = -0.9 + Math.random() * 1.85, acik = Math.random() < (k < 0.3 ? 0.65 : 0.25);
    c.fillStyle = acik ? 'rgba(255,255,255,.3)' : 'rgba(10,18,26,.22)';
    c.fillRect(X(s), Y(K(s, k)), 2 + Math.random() * 2.5, 2);
  }
  // yanal çizgi
  for (let s = 0.04; s < bas - 0.29; s += 0.016) { const k = 0.08 + 0.3 * Math.max(0, (s - 0.25) / 0.5); leke(s, k, 4, 2.2, 'rgba(25,35,45,.5)'); }

  // solungaç, ağız, göz
  const solungac = bas - 0.27;
  cizgi([[solungac, 0.75], [solungac - 0.028, 0.15], [solungac - 0.012, -0.45], [solungac + 0.035, -0.85]], 'rgba(20,28,34,.5)', 6);
  cizgi([[solungac + 0.075, 0.55], [solungac + 0.05, -0.05], [solungac + 0.08, -0.55]], 'rgba(20,28,34,.22)', 4);
  const agizArka = ['levrek', 'lufer', 'lahoz', 'iskorpit', 'lipsoz', 'iskarmoz', 'avci'].includes(id) ? 0.14 : id === 'kefal' ? 0.055 : 0.09;
  c.strokeStyle = 'rgba(30,20,20,.8)'; c.lineWidth = 6; c.beginPath();
  const yb = (t.profil.ust[t.profil.ust.length - 1][1] + t.profil.alt[t.profil.alt.length - 1][1]) / 2;
  c.moveTo(X(bas), Y(yb)); c.quadraticCurveTo(X(bas - agizArka / 2), Y(yb - 0.012), X(bas - agizArka), Y(yb - 0.022)); c.stroke();
  if (t.disli || id === 'sinarit' || id === 'tranca') { c.fillStyle = '#f4f1e6'; for (let i = 1; i < 5; i++) { const x = X(bas - i * agizArka / 5); c.beginPath(); c.moveTo(x, Y(yb - i * 0.004)); c.lineTo(x - 5, Y(yb - i * 0.004 - 0.016)); c.lineTo(x - 10, Y(yb - i * 0.004)); c.fill(); } }
  const { s: gs, k: gk, r: gr, iris } = gozYeri(t);
  leke(gs, gk, gr + 4, gr + 4, 'rgba(30,36,40,.6)');
  leke(gs, gk, gr, gr, iris);
  leke(gs + 0.004, gk, gr * 0.62, gr * 0.62, '#050506');
  c.fillStyle = '#fff'; c.beginPath(); c.arc(X(gs) + gr * 0.3, Y(K(gs, gk)) - gr * 0.3, gr * 0.17, 0, 7); c.fill();
  if (t.biyik) { c.strokeStyle = '#f2d9c4'; c.lineWidth = 7; for (const d of [0, 0.03]) { c.beginPath(); c.moveTo(X(bas - 0.07 - d), Y(a(bas - 0.07 - d) + 0.008)); c.quadraticCurveTo(X(bas - 0.1 - d), Y(-0.14), X(bas - 0.18 - d), Y(-0.15)); c.stroke(); } }
  return (onbellek[t.kimlik] = tuval);
}

function yol(c, n, X, Y) { c.beginPath(); n.forEach(([s, y], i) => (i ? c.lineTo(X(s), Y(y)) : c.moveTo(X(s), Y(y)))); c.closePath(); }
export function govdeNoktalari(t) {
  const n = [], bas = burun(t);
  for (let i = 0; i <= 40; i++) n.push([bas * i / 40, egri(t.profil.ust, bas * i / 40)]);
  for (let i = 40; i >= 0; i--) n.push([bas * i / 40, egri(t.profil.alt, bas * i / 40)]);
  return n;
}

// (x,y) merkezli, boy piksel uzunluğunda yandan resim; renk verilirse düz siluet
export function balikCiz(c, t, x, y, boy, { renk, sola = false } = {}) {
  const X = (s) => x + (sola ? -1 : 1) * (s - 0.42) * boy, Y = (v) => y - v * boy;
  c.fillStyle = renk ?? t.yuzgec;
  const yapraklar = yuzgecler(t);
  for (const n of yapraklar) { yol(c, n, X, Y); c.fill(); }
  if (!renk) {
    c.strokeStyle = 'rgba(15,22,28,.45)'; c.lineWidth = Math.max(0.6, boy / 320);
    c.beginPath();
    for (const [[s0, y0], [s1, y1]] of yapraklar.isin) { c.moveTo(X(s0), Y(y0)); c.lineTo(X(s1), Y(y1)); }
    c.stroke();
  }
  yol(c, govdeNoktalari(t), X, Y);
  if (renk) return void c.fill();
  c.save(); c.clip();
  c.translate(X(0), Y(0.3)); c.scale((sola ? -1 : 1) * boy / W, boy / W);
  c.drawImage(deri(t), 0, 0);
  c.restore();
  if (t.kafadan) return;
  // göğüs yüzgeci
  const gx = burun(t) - 0.29, gy = -0.035;
  yol(c, t.kuyruk === 'yilan' ? [[gx, gy + 0.03], [gx - 0.05, gy + 0.034], [gx - 0.078, gy + 0.014], [gx - 0.055, gy - 0.002], [gx - 0.01, gy + 0.008]] : t.kanat ? [[gx, gy + 0.018], [gx - 0.16, gy + 0.03], [gx - 0.23, gy - 0.02], [gx - 0.2, gy - 0.075], [gx - 0.1, gy - 0.075], [gx - 0.012, gy - 0.016]] : [[gx, gy + 0.018], [gx - 0.13, gy + 0.012], [gx - 0.15, gy - 0.028], [gx - 0.012, gy - 0.016]], X, Y);
  c.fillStyle = t.kanat ?? t.yuzgec; c.globalAlpha = 0.72; c.fill(); c.globalAlpha = 1;
  c.strokeStyle = 'rgba(15,22,28,.4)'; c.lineWidth = Math.max(0.6, boy / 320); c.stroke();
}
