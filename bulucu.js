// Balık bulucu: teknenin altındaki yankı kaydı. En sağdaki sütun şu an, soldakiler geçmiş.
import { noktaBul, derinlikAl } from './turler.js';
import { dunyaya } from './yon.js';
import { PALET } from './sonar.js';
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
let sonSutun = -1, kademe = 0, ilk = true, dipYazi = 0, dipAd = '', hedef = null;
function yankiEkle(menzil, siddet, kalin) {
  const m = ALT / kademe, a = Math.max(0, Math.floor((menzil - kalin) * m)), b = Math.min(ALT - 1, Math.ceil((menzil + kalin) * m));
  for (let y = a; y <= b; y++) guc[y] = Math.max(guc[y], siddet * Math.exp(-(((y / m - menzil) / kalin) ** 2) * 1.4));
}
function sutunHesapla({ mera, balik, konum, tekne, yem, suda, yemDerin }) {
  const sx = (Math.sign(konum.x) || 1) * 2.9, sz = Math.max(-6, Math.min(7.5, konum.z)); // dönüştürücü oyuncunun bordasında
  const [WX, WZ] = dunyaya(tekne, sx, sz), dip = derinlikAl(mera, WX, WZ), tur = noktaBul(mera, WX, WZ)?.dip ?? 'kum';
  dipAd = { kaya: 'kayalık', ot: 'erişte', kum: 'kum' }[tur] ?? tur; hedef = null;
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
  for (const b of balik.liste) gor(b.x, b.z, -b.y, Math.min(0.95, 0.42 + b.olcek * 0.95), 0.16 + kademe * 0.005);
  for (const y of balik.yemler) {
    if (y.torba) { gor(y.x, y.z, y.derin, 0.6, 0.18); continue; }
    const kalan = y.kalan / y.miktar;
    for (let i = 0; i < 9 * kalan * Math.min(1, 0.25 + y.miktar); i++) { const a = Math.random() * 6.3, r = Math.sqrt(Math.random()) * y.yay; gor(y.x + Math.cos(a) * r, y.z + Math.sin(a) * r, Math.min(dip - 0.05, y.inis * (0.62 + Math.random() * 0.76)), 0.34 * Math.random() + 0.12, 0.07); }
  }
  if (suda && yemDerin != null) gor(yem.x, yem.z, yemDerin, 0.55, 0.1 + kademe * 0.002); // kurşunun izi
  // dip: sert zemin kalın ve kırmızı, ardından ikinci yankı; kum orta; erişte tüylü
  const sert = tur === 'kaya' ? 1 : tur === 'ot' ? 0.72 : 0.84, kuyruk = (tur === 'kaya' ? 0.11 : tur === 'ot' ? 0.05 : 0.065) * dip + 0.5;
  const pd = dip + (tur === 'kaya' ? (Math.random() - 0.5) * 0.35 : 0);
  if (tur === 'ot') for (let y = Math.floor((dip - 0.9) * m); y < dip * m; y++) if (y >= 0 && y < ALT && Math.random() < 0.6) guc[y] = Math.max(guc[y], 0.3 + Math.random() * 0.25);
  for (let y = Math.max(0, Math.floor(pd * m)); y < ALT; y++) guc[y] = Math.max(guc[y] * 0.4, sert * Math.exp(-((Math.max(0, y / m - pd) / kuyruk) ** 1.5)) * (0.88 + Math.random() * 0.12), 0.1 * Math.random());
  if (tur === 'kaya') yankiEkle(pd * 2, 0.45, 0.6);
  for (let y = 0; y < ALT; y++) { const [r, g, b] = PALET[Math.max(0, Math.min(100, Math.round(guc[y] * 100)))]; sutun.data.set([r, g, b, 255], y * 4); }
}
export function yankiCiz(d) {
  if (sonSutun < 0 || d.t < sonSutun) { sonSutun = d.t - ADIM; kc.fillStyle = 'rgb(3,14,32)'; kc.fillRect(0, 0, SUTUN, ALT); }
  if (d.t - sonSutun < ADIM) return;
  sonSutun = d.t - sonSutun > 0.5 ? d.t : sonSutun + ADIM;
  sutunHesapla(d);
  kc.drawImage(kayit, -1, 0); kc.putImageData(sutun, SUTUN - 1, 0);
  const en = c.canvas.offsetWidth; if (!en) return; yzBoy = Math.max(0.6, EN / en);
  c.imageSmoothingEnabled = false; c.drawImage(kayit, 0, 0, GEN, ALT); c.fillStyle = '#030e20'; c.fillRect(GEN, 0, EN - GEN, BOY);
  for (let y = 0; y < ALT; y += 2) { const p = PALET[Math.max(0, Math.min(100, Math.round(guc[y] * 100)))]; c.fillStyle = `rgb(${p})`; c.fillRect(GEN + 2, y, 1 + guc[y] * (EN - GEN - 3), 2); } // anlık yankı
  // derinlik cetveli: yuvarlak basamaklar, soluk çizgi ve rakam; en üst su yüzü
  const adim = CETVEL[kademe] ?? 20, yer = (m) => m / kademe * ALT, vir = (m) => (m < 10 ? m.toFixed(1).replace(/\.0$/, '') : String(Math.round(m))).replace('.', ',');
  c.strokeStyle = '#cfe6ee2b'; c.lineWidth = yz(0.8); c.beginPath(); for (let m = adim; m < kademe; m += adim) { c.moveTo(0, yer(m)); c.lineTo(GEN, yer(m)); } c.stroke();
  c.strokeStyle = '#eaf4f8'; c.lineWidth = yz(1); c.beginPath(); for (let m = adim / 5; m < kademe; m += adim / 5) { const u = yz(Math.abs(m / adim - Math.round(m / adim)) < 0.01 ? 6 : 2.5); c.moveTo(GEN - u, yer(m)); c.lineTo(GEN, yer(m)); } c.stroke();
  for (let m = adim; m < kademe; m += adim) if (yer(m) < BOY - yz(6)) cihazYazi(c, String(m), GEN - yz(8), yer(m) + yz(3.6), yz(10.5), { hiza: 'right' });
  if (d.suda && d.yemDerin > 0.3) { // iğnenin derinliği: balıkla ve diple aynı cetvelde
    const dipte = d.yemDerin > dipYazi - 0.5, y = yer(dipte ? dipYazi : d.yemDerin) - (dipte ? yz(5) : 0), ys = Math.max(yz(47), y + yz(3.6)), m = dipte ? 'yem dipte' : 'yem ' + vir(d.yemDerin) + ' m'; cihazYazi(c, m, yz(6), ys, yz(10.5), { renk: '#ffd166' });
    c.strokeStyle = '#ffd166'; c.lineWidth = yz(1.1); c.setLineDash([yz(3), yz(3)]); c.beginPath(); c.moveTo(yz(6) + c.measureText(m).width + yz(4), y); c.lineTo(GEN - yz(24), y); c.stroke(); c.setLineDash([]);
  }
  if (hedef) { const y = Math.max(yz(26), Math.min(ALT - yz(10), hedef.r / kademe * ALT)), x = GEN - yz(42); hedefKose(c, x, y, yz(13), yz(8), yz(1.2)); cihazYazi(c, 'balık ' + vir(hedef.d) + ' m', x, y > yz(38) ? y - yz(11) : y + yz(19), yz(10.5), { hiza: 'center' }); }
  const b = yz(Math.min(21, en * 0.1 + 3)); cihazYazi(c, dipYazi.toFixed(1).replace('.', ','), yz(6), b + yz(2), b); const w = c.measureText(dipYazi.toFixed(1)).width; cihazYazi(c, 'm', yz(8) + w, b + yz(2), b * 0.55);
  cihazYazi(c, 'dip · ' + dipAd, yz(6), b + yz(14), yz(10.5), { renk: '#a9c6d3' });
  if (en > 120 && !d.suda) cihazYazi(c, `su ${d.su}°`, yz(6), BOY - yz(6), yz(10.5));
  c.imageSmoothingEnabled = true;
}
