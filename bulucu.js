// Balık bulucu: teknenin altındaki yankı kaydı. En sağdaki sütun şu an, soldakiler geçmiş.
import { noktaBul, derinlikAl } from './turler.js';
import { dunyaya } from './yon.js';
import { PALET } from './sonar.js';
import { grafik } from './grafik.js';
import { cihazYazi, hedefKose } from './radar.js';

const c = document.getElementById('bulucu').getContext('2d');
const EN = 320, BOY = 240, OLCEK = 2;
c.canvas.width = EN * OLCEK; c.canvas.height = BOY * OLCEK; c.scale(OLCEK, OLCEK);
let yzBoy = 1; const yz = (px) => px * yzBoy; // ekranda okunacak boy -> tuval boyu

// ---------- gerçek bulucu: yankı kaydı sağdan sola akar ----------
// Bu ekran resim değil kayıttır: en sağdaki sütun şu an, soldakiler geçmiş. Balığın hangi yanda olduğunu söylemez;
// koniden geçen balık yay çizer, duran balık düz iz bırakır, dibe yapışan balık dip yankısına karışır.
const ALT = 240, SUTUN = 152, GEN = 304, ADIM = 1 / 6, KONI = 0.38;
const kayit = document.createElement('canvas'); kayit.width = SUTUN; kayit.height = ALT;
const kc = kayit.getContext('2d', { willReadFrequently: false }), sutun = kc.createImageData(1, ALT), guc = new Float32Array(ALT);
const KADEME = [10, 15, 20, 30, 40, 60, 80, 120], CETVEL = { 10: 5, 15: 5, 20: 5, 30: 10, 40: 10, 60: 20, 80: 20, 120: 40 };
let orta = 0; export const ortaBalik = () => orta; // dipten kopuk sürünün derinliği, yoksa 0
let atla = false, sonSutun = -1, kademe = 0, ilk = true, dipYazi = 0, dipAd = '', hedef = null;
// ---------- kolay görünüm: koniden geçen balık küçük bir resimle çizilir, kayıtla birlikte sola akar ----------
const OMUR = SUTUN * ADIM; let isaretler = [], gorulen = new WeakMap(), altta = 0;
export const balikSekli = (c, x, y, g) => { const b = g * 0.42; c.beginPath(); c.moveTo(x - g, y); c.quadraticCurveTo(x - g * 0.25, y - b * 1.5, x + g * 0.55, y - b * 0.12); c.lineTo(x + g, y - b * 0.85); c.lineTo(x + g * 0.86, y); c.lineTo(x + g, y + b * 0.85); c.lineTo(x + g * 0.55, y + b * 0.12); c.quadraticCurveTo(x - g * 0.25, y + b * 1.5, x - g, y); c.closePath(); };
const boyPx = (cm) => 6 + Math.min(9, cm * 0.12); // 20 cm küçük, 70 cm ve üstü iri çizilir
function isaretle(t, sx, sz, liste) {
  let n = 0, iri = 0; const m = ALT / kademe;
  for (const b of liste) {
    const d = -b.y, h = Math.hypot(b.x - sx, b.z - sz); if (d < 0.6 || Math.atan2(h, d) > KONI * 0.85) continue;
    n++; iri = Math.max(iri, b.uzunluk); if (t - (gorulen.get(b) ?? -99) < 15) continue; gorulen.set(b, t);
    const y = d * m, es = isaretler.find((q) => t - q.t < yz(46) / GEN * OMUR && Math.abs(q.d * m - y) < yz(24)); // yan yana geçenler tek işarette toplanır
    if (es) { es.n++; es.cm = Math.max(es.cm, b.uzunluk); } else isaretler.push({ t, d, n: 1, cm: b.uzunluk });
  }
  isaretler = isaretler.filter((q) => t - q.t < OMUR); altta += (n - altta) * (n > altta ? 0.6 : 0.12);
}
function isaretCiz(t, en) {
  for (const q of isaretler) {
    const g = yz(boyPx(q.cm) * (en < 130 ? 0.8 : 1)), x = GEN - (t - q.t) / OMUR * GEN - g, y = Math.max(yz(8), Math.min(BOY - yz(24), q.d / kademe * ALT)); if (x < g) continue;
    c.globalAlpha = Math.min(1, x / 50); balikSekli(c, x, y, g); c.fillStyle = q.cm >= 45 ? '#ffd166' : '#f4fbff'; c.strokeStyle = '#020a16'; c.lineWidth = yz(1.6); c.stroke(); c.fill();
  }
  c.globalAlpha = 1;
}
function yankiEkle(menzil, siddet, kalin) {
  const m = ALT / kademe, a = Math.max(0, Math.floor((menzil - kalin) * m)), b = Math.min(ALT - 1, Math.ceil((menzil + kalin) * m));
  for (let y = a; y <= b; y++) guc[y] = Math.max(guc[y], siddet * Math.exp(-(((y / m - menzil) / kalin) ** 2) * 1.4));
}
function sutunHesapla({ mera, balik, konum, tekne, yem, suda, yemDerin }) {
  const sx = (Math.sign(konum.x) || 1) * 2.9, sz = Math.max(-6, Math.min(7.5, konum.z)); // dönüştürücü oyuncunun bordasında
  const [WX, WZ] = dunyaya(tekne, sx, sz), dip = derinlikAl(mera, WX, WZ), tur = noktaBul(mera, WX, WZ)?.dip ?? 'kum';
  { const l = balik.liste.filter((b) => !b.mesgul && -b.y > 2.5 && -b.y < dip - Math.max(4, dip * 0.2) && Math.atan2(Math.hypot(b.x - sx, b.z - sz), -b.y) < KONI); orta = l.length > 3 ? l.reduce((t, b) => t - b.y, 0) / l.length : 0; }
  dipAd = { kaya: 'kayalık', ot: 'otluk', kum: 'kum' }[tur] ?? tur; hedef = null;
  dipYazi += (dip - dipYazi) * (ilk ? 1 : 0.3); ilk = false;
  const iste = KADEME.find((k) => k >= dip * 1.12) ?? 120;
  if (iste > kademe || iste < kademe * 0.8) kademe = iste;
  for (let y = 0; y < ALT; y++) guc[y] = Math.random() < 0.012 ? 0.2 * Math.random() : 0.02;
  const m = ALT / kademe;
  for (let y = 0; y < Math.min(ALT, 1.6 * m + 3); y++) guc[y] = Math.max(guc[y], (0.75 - y / (1.6 * m + 3) * 0.7) * (0.6 + Math.random() * 0.4)); // yüzey karmaşası
  const gor = (x, z, d, s, k) => { // koni içindeki hedef: eksenden uzaklaştıkça zayıf ve daha uzak görünür
    if (d < 0.2) return;
    const h = Math.hypot(x - sx, z - sz), a = Math.atan2(h, d); if (a > KONI) return;
    yankiEkle(Math.hypot(h, d), s * Math.exp(-((a / 0.22) ** 2)), k);
  };
  for (const b of balik.liste) { const h = Math.hypot(b.x - sx, b.z - sz); if (-b.y > 0.5 && Math.atan2(h, -b.y) < KONI * 0.75 && (!hedef || b.mesgul || (!hedef.m && h < hedef.h))) hedef = { h, r: Math.hypot(h, b.y), d: -b.y, m: b.mesgul }; }
  for (const b of balik.liste) gor(b.x, b.z, -b.y, Math.min(1.05, 0.4 + b.olcek * 1.15), (0.1 + Math.min(0.34, b.olcek * 0.42)) * (0.5 + kademe * 0.028));
  for (const y of balik.yemler) {
    if (y.torba) { gor(y.x, y.z, y.derin, 0.6, 0.18); continue; }
    const kalan = y.kalan / y.miktar;
    for (let i = 0; i < 9 * kalan * Math.min(1, 0.25 + y.miktar); i++) { const a = Math.random() * 6.3, r = Math.sqrt(Math.random()) * y.yay; gor(y.x + Math.cos(a) * r, y.z + Math.sin(a) * r, Math.min(dip - 0.05, y.inis * (0.62 + Math.random() * 0.76)), 0.34 * Math.random() + 0.12, 0.07); }
  }
  if (suda && yemDerin != null) gor(yem.x, yem.z, yemDerin, 0.55, 0.1 + kademe * 0.002); // kurşunun izi
  // dip: sert zemin kalın ve kırmızı, ardından ikinci yankı; kum orta; otluk tüylü
  const sert = tur === 'kaya' ? 1 : tur === 'ot' ? 0.72 : 0.84, kuyruk = (tur === 'kaya' ? 0.11 : tur === 'ot' ? 0.05 : 0.065) * dip + 0.5;
  const pd = dip + (tur === 'kaya' ? (Math.random() - 0.5) * 0.35 : 0);
  if (tur === 'ot') for (let y = Math.floor((dip - 0.9) * m); y < dip * m; y++) if (y >= 0 && y < ALT && Math.random() < 0.6) guc[y] = Math.max(guc[y], 0.3 + Math.random() * 0.25);
  for (let y = Math.max(0, Math.floor(pd * m)); y < ALT; y++) guc[y] = Math.max(guc[y] * 0.4, sert * Math.exp(-((Math.max(0, y / m - pd) / kuyruk) ** 1.5)) * (0.88 + Math.random() * 0.12), 0.1 * Math.random());
  if (tur === 'kaya') yankiEkle(pd * 2, 0.45, 0.6);
  for (let y = 0; y < ALT; y++) { const [r, g, b] = PALET[Math.max(0, Math.min(100, Math.round(guc[y] * 100)))]; sutun.data.set([r, g, b, 255], y * 4); }
}
export function yankiCiz(d) {
  if (sonSutun < 0 || d.t < sonSutun) { isaretler = []; gorulen = new WeakMap(); sonSutun = d.t - ADIM; kc.fillStyle = 'rgb(3,14,32)'; kc.fillRect(0, 0, SUTUN, ALT); }
  if (d.t - sonSutun < ADIM) return;
  sonSutun = d.t - sonSutun > 0.5 ? d.t : sonSutun + ADIM;
  sutunHesapla(d); isaretle(d.t, (Math.sign(d.konum.x) || 1) * 2.9, Math.max(-6, Math.min(7.5, d.konum.z)), d.balik.liste);
  kc.drawImage(kayit, -1, 0); kc.putImageData(sutun, SUTUN - 1, 0);
  if (grafik.zayif && (atla = !atla)) return; // zayıf telefonda ekran iki sütunda bir boyanır, kayıt eksilmez
  const en = c.canvas.offsetWidth; if (!en) return; yzBoy = Math.max(0.6, EN / en);
  c.imageSmoothingEnabled = false; c.drawImage(kayit, 0, 0, GEN, ALT); c.fillStyle = '#030e20'; c.fillRect(GEN, 0, EN - GEN, BOY);
  for (let y = 0; y < ALT; y += 2) { const p = PALET[Math.max(0, Math.min(100, Math.round(guc[y] * 100)))]; c.fillStyle = `rgb(${p})`; c.fillRect(GEN + 2, y, 1 + guc[y] * (EN - GEN - 3), 2); } // anlık yankı
  // derinlik cetveli: yuvarlak basamaklar, soluk çizgi ve rakam; en üst su yüzü
  const adim = CETVEL[kademe] ?? 20, yer = (m) => m / kademe * ALT, vir = (m) => (m < 10 ? m.toFixed(1).replace(/\.0$/, '') : String(Math.round(m))).replace('.', ',');
  c.strokeStyle = '#cfe6ee2b'; c.lineWidth = yz(0.8); c.beginPath(); for (let m = adim; m < kademe; m += adim) { c.moveTo(0, yer(m)); c.lineTo(GEN, yer(m)); } c.stroke();
  c.strokeStyle = '#eaf4f8'; c.lineWidth = yz(1); c.beginPath(); for (let m = adim / 5; m < kademe; m += adim / 5) { const u = yz(Math.abs(m / adim - Math.round(m / adim)) < 0.01 ? 6 : 2.5); c.moveTo(GEN - u, yer(m)); c.lineTo(GEN, yer(m)); } c.stroke();
  for (let m = adim; m < kademe; m += adim) if (yer(m) < BOY - yz(6)) cihazYazi(c, String(m), GEN - yz(8), yer(m) + yz(3.6), yz(10.5), { hiza: 'right' });
  if (d.isaret) isaretCiz(d.t, en);
  if (d.suda && d.yemDerin > 0.3) { // iğnenin derinliği: balıkla ve diple aynı cetvelde
    const dipte = d.yemDerin > dipYazi - 0.5, y = yer(dipte ? dipYazi : d.yemDerin) - (dipte ? yz(5) : 0), ys = Math.min(BOY - yz(21), Math.max(yz(47), y + yz(3.6))), m = d.cekim ? 'balığın ' + vir(d.yemDerin) + ' m' : dipte ? 'yem dipte' : 'yem ' + vir(d.yemDerin) + ' m'; cihazYazi(c, m, yz(6), ys, yz(10.5), { renk: '#ffd166' });
    c.strokeStyle = '#ffd166'; c.lineWidth = yz(1.1); c.setLineDash([yz(3), yz(3)]); c.beginPath(); c.moveTo(yz(6) + c.measureText(m).width + yz(4), y); c.lineTo(GEN - yz(24), y); c.stroke(); c.setLineDash([]);
  }
  if (hedef && !d.cekim && (hedef.m || !d.isaret)) { const y = Math.max(yz(26), Math.min(ALT - yz(10), hedef.r / kademe * ALT)), x = GEN - yz(42); hedefKose(c, x, y, yz(13), yz(8), yz(1.2)); cihazYazi(c, vir(hedef.d) + ' m', x, y > yz(38) ? y - yz(11) : y + yz(19), yz(10.5), { hiza: 'center' }); }
  const b = yz(Math.min(21, en * 0.1 + 3)); cihazYazi(c, dipYazi.toFixed(1).replace('.', ','), yz(6), b + yz(2), b); const w = c.measureText(dipYazi.toFixed(1)).width; cihazYazi(c, 'm', yz(8) + w, b + yz(2), b * 0.55);
  cihazYazi(c, 'dip · ' + dipAd + (en > 150 ? ` · su ${d.su}°` : ''), yz(6), b + yz(14), yz(10.5), { renk: '#a9c6d3' });
  { const n = Math.round(altta), k = n > 14 ? 3 : n > 4 ? 2 : n ? 1 : 0; // sayı ve boy yazılmaz: yankının sıklığı ve rengi okunur
    c.fillStyle = '#020a16cc'; c.fillRect(0, BOY - yz(17), EN, yz(17));
    cihazYazi(c, ['yankı yok', 'seyrek yankı', 'sürü yankısı', 'yoğun sürü'][k], yz(6), BOY - yz(5), yz(10.5), { renk: ['#a9c6d3', '#a9e6c4', '#ffe08a', '#ff8a5c'][k] });
    if (en >= 130) { const w = yz(44), x0 = EN - w - yz(6), y0 = BOY - yz(11); for (let i = 0; i < 22; i++) { c.fillStyle = `rgb(${PALET[Math.round(8 + i / 21 * 90)]})`; c.fillRect(x0 + w * i / 22, y0, w / 22 + 0.6, yz(5)); } cihazYazi(c, 'iri', x0 - yz(4), BOY - yz(5.5), yz(9), { hiza: 'right', renk: '#a9c6d3' }); } }
}
