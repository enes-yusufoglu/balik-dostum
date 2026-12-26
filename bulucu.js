// Balık bulucu: teknenin altındaki su kesiti. Balıklar adsız ama gerçek siluetiyle ve boyuna göre görünür.
import { TURLER, noktaBul, derinlikAl } from './turler.js';
import { dunyaya } from './yon.js';
import { balikCiz } from './balikcizim.js';

const c = document.getElementById('bulucu').getContext('2d');
const EN = 380, BOY = 240, YARI = 14; // ekranın yarı genişliği (m)
let son = null, orta = null;
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const OLCEK = 2; // keskin siluet için iki kat çözünürlük
c.canvas.width = EN * OLCEK; c.canvas.height = BOY * OLCEK; c.scale(OLCEK, OLCEK);

// her tür bir kez çizilir: gerçek rengi ve deseni, çevresinde açık hale
const resimler = {};
function resim(id, sicak) {
  const anahtar = id + (sicak ? '!' : '');
  if (resimler[anahtar]) return resimler[anahtar];
  const tuval = document.createElement('canvas');
  tuval.width = 320; tuval.height = 180;
  const x = tuval.getContext('2d');
  balikCiz(x, TURLER[id], 160, 90, 240, {});
  const hale = document.createElement('canvas');
  hale.width = 320; hale.height = 180;
  const h = hale.getContext('2d');
  h.shadowColor = sicak ? '#ff6a3a' : '#ffe9a0'; h.shadowBlur = 9;
  for (let i = 0; i < 3; i++) h.drawImage(tuval, 0, 0);
  return (resimler[anahtar] = hale);
}

let yzBoy = 1, yzAn = 0;
// tuval küçük çizilince (telefon) yazılar o oranda büyür
const yz = (px) => { if (performance.now() - yzAn > 1000) { yzAn = performance.now(); yzBoy = Math.max(0.9, EN / (c.canvas.offsetWidth || EN)); } return Math.round(px * yzBoy); };
const dar = () => yzBoy > 1.5;

export function bulucuCiz({ t, mera, balik, merkez, yem, yemDerin, tekne, yaw }) {
  const dt = son === null ? 0 : Math.min(0.1, t - son);
  son = t;
  // kesitin yatay ekseni bakış yönüne göre sağ-sol; ileri-geri derinlik algısı
  const rx = Math.cos(yaw), rz = -Math.sin(yaw);
  const yanal = (x, z) => x * rx + z * rz, ileri = (x, z) => x * rz - z * rx;
  const kayma = (tekne.x + tekne.z) * 14; // zemin yalnız tekne gidince akar
  // bakış dönünce kesit yumuşak kayar
  orta ??= { x: merkez.x, z: merkez.z };
  orta.x += (merkez.x - orta.x) * Math.min(1, dt * 4); orta.z += (merkez.z - orta.z) * Math.min(1, dt * 4);
  merkez = orta;
  const dip = derinlikAl(mera, ...dunyaya(tekne, merkez.x, merkez.z));
  const enDerin = dip * 1.14;
  const tepe = Math.max(22, yz(15)), y = (m) => tepe + (m / enDerin) * (BOY - 14 - tepe);
  const g = c.createLinearGradient(0, 0, 0, BOY);
  g.addColorStop(0, '#0d5a7a'); g.addColorStop(1, '#03131f');
  c.fillStyle = g; c.fillRect(0, 0, EN, BOY);
  c.strokeStyle = 'rgba(255,255,255,.1)'; c.fillStyle = 'rgba(255,255,255,.6)'; c.font = yz(10) + 'px system-ui';
  for (let i = 1; i < 4; i++) { const m = dip * i / 4; c.beginPath(); c.moveTo(0, y(m)); c.lineTo(EN, y(m)); c.stroke(); if (!dar() || i === 2) c.fillText(m.toFixed(0) + ' m', 4, y(m) - 2); }

  const yer = noktaBul(mera, ...dunyaya(tekne, merkez.x, merkez.z));
  const tur = yer?.dip ?? 'kum';
  c.beginPath(); c.moveTo(0, BOY);
  for (let x = 0; x <= EN; x += 4) {
    const k = (x + kayma) * 0.04;
    const s = (x / EN - 0.5) * YARI * 2;
    const d = derinlikAl(mera, ...dunyaya(tekne, merkez.x + rx * s, merkez.z + rz * s));
    c.lineTo(x, y(d) + (tur === 'kaya' ? Math.sin(k * 2.7) * 4 + Math.sin(k * 6.1) * 2.5 : Math.sin(k) * 1.2));
  }
  c.lineTo(EN, BOY);
  c.fillStyle = tur === 'kaya' ? '#6e5a3e' : tur === 'ot' ? '#4c5a30' : '#8f7a4c'; c.fill();
  if (tur === 'ot') { c.strokeStyle = '#6c8a3a'; c.lineWidth = 2; for (let x = 0; x < EN + 9; x += 9) { const bx = (x - kayma % 9); c.beginPath(); c.moveTo(bx, y(dip)); c.quadraticCurveTo(bx + 4, y(dip) - 8, bx + Math.sin(t + x) * 4, y(dip) - 13); c.stroke(); } }
  for (const yem of balik.yemler) {
    const ox = yanal(yem.x - merkez.x, yem.z - merkez.z);
    if (Math.hypot(yem.x - merkez.x, yem.z - merkez.z) > YARI) continue;
    c.fillStyle = 'rgba(214,176,110,.7)';
    // inerken tane tane, dibe varınca zeminde yayılmış yığın; yenip eridikçe azalır
    const tane = Math.min(60, Math.ceil(yem.torba ? 34 : 6 + 16 * yem.kalan)), en = yem.dipte ? 2.4 : 1.6;
    for (let i = 0; i < tane; i++) {
      const px = EN / 2 + (ox + Math.sin(i * 7.3) * en) * (EN / 2 / YARI), pd = yem.dipte ? yem.derin - Math.abs(Math.sin(i * 3.1)) * 0.25 : Math.max(0.2, Math.min(dip, yem.derin + Math.sin(i * 3.1) * 0.8));
      c.fillRect(px, y(pd), 2.5, 2.5);
    }
  }
  let sayi = 0;
  for (const b of balik.liste) {
    const dx = yanal(b.x - merkez.x, b.z - merkez.z), dz = ileri(b.x - merkez.x, b.z - merkez.z);
    // kesitin kenarında belirip kaybolmaz, solarak girip çıkar
    const gorunur = Math.min(1, (YARI + 3 - Math.abs(dx)) / 4, (13 - Math.abs(dz)) / 4);
    if (gorunur <= 0) continue;
    sayi++;
    // yön: yandan görünen boy, gövdenin bize dönüklüğüne göre kısalır
    const hx = Math.cos(b.aci) * rx - Math.sin(b.aci) * rz;
    b.yonX = (b.yonX ?? hx) + (hx - (b.yonX ?? hx)) * Math.min(1, dt * 6);
    const genis = Math.sign(b.yonX || 1) * Math.max(0.1, Math.abs(b.yonX));
    const boy = (16 + b.uzunluk * 0.62) * (1 - sinirla(dz / 13, -1, 1) * 0.18);
    const px = EN / 2 + dx * (EN / 2 / YARI), py = Math.min(y(-b.y), y(dip) - boy * 0.14);
    const dalis = sinirla(-(b.vy ?? 0) * 0.35, -0.5, 0.5);
    c.save();
    c.globalAlpha = gorunur * (1 - Math.min(0.35, Math.abs(dz) / 30));
    c.translate(px, py);
    c.rotate(dalis * Math.sign(genis));
    c.scale(genis * boy / 240, boy / 240);
    // gövde ortadan bükülür: kuyruk vuruşu görünür
    const r = resim(b.id, !!b.mesgul), salla = Math.sin(b.faz) * 0.13;
    c.drawImage(r, 130, 0, 190, 180, -30, -90, 190, 180);
    c.transform(1, salla, 0, 1, 30 * salla, 0);
    c.drawImage(r, 0, 0, 131, 180, -160, -90, 131, 180);
    c.restore();
  }
  if (yemDerin != null) {
    c.setLineDash([4, 4]); c.strokeStyle = '#ffffff99'; c.lineWidth = 1;
    const px = EN / 2 + sinirla(yanal(yem.x - merkez.x, yem.z - merkez.z), -YARI, YARI) * (EN / 2 / YARI);
    c.beginPath(); c.moveTo(EN / 2, 16); c.lineTo(px, y(yemDerin)); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(px, y(yemDerin), 3.5, 0, 7); c.fill();
  }
  c.fillStyle = '#fff'; c.font = `bold ${yz(11.5)}px system-ui`;
  c.fillText(dar() ? (sayi ? sayi + ' balık' : 'boş') : 'Balık bulucu' + (sayi ? ` · ${sayi} balık` : ' · boş'), 8, yz(12));
  c.textAlign = 'right';
  c.fillText(dar() ? `dip ${dip.toFixed(0)} m` : `dip ${dip.toFixed(0)} m · ${tur === 'kaya' ? 'kayalık' : tur === 'ot' ? 'erişte' : 'kum'}` + (yemDerin != null ? ` · yem ${yemDerin.toFixed(0)} m` : ''), EN - 8, yz(12));
  c.textAlign = 'left';
  c.font = `800 ${yz(11)}px system-ui`; c.lineWidth = 3; c.strokeStyle = '#03131f'; c.fillStyle = '#ffd166'; // kesitin iki ucu
  c.strokeText('◀ SOL', 6, BOY - 6); c.fillText('◀ SOL', 6, BOY - 6); c.textAlign = 'right'; c.strokeText('SAĞ ▶', EN - 6, BOY - 6); c.fillText('SAĞ ▶', EN - 6, BOY - 6); c.textAlign = 'left';
}

// ---------- gerçek bulucu: yankı kaydı sağdan sola akar ----------
// Bu ekran resim değil kayıttır: en sağdaki sütun şu an, soldakiler geçmiş. Balığın hangi yanda olduğunu söylemez;
// koniden geçen balık yay çizer, duran balık düz iz bırakır, dibe yapışan balık dip yankısına karışır.
const ALT = 218, SUTUN = 165, GEN = 330, ADIM = 1 / 6, KONI = 0.38;
const kayit = document.createElement('canvas'); kayit.width = SUTUN; kayit.height = ALT;
const kc = kayit.getContext('2d', { willReadFrequently: false }), sutun = kc.createImageData(1, ALT), guc = new Float32Array(ALT);
const RENKLER = [[0, 6, 22, 46], [0.14, 10, 52, 98], [0.3, 28, 140, 190], [0.46, 60, 190, 110], [0.62, 235, 215, 70], [0.8, 240, 120, 40], [1, 190, 28, 24]];
const PALET = Array.from({ length: 101 }, (_, n) => {
  const g = n / 100, k = Math.max(1, RENKLER.findIndex((r) => r[0] >= g)), a = RENKLER[k - 1], b = RENKLER[k], f = (g - a[0]) / (b[0] - a[0]);
  return [1, 2, 3].map((q) => a[q] + (b[q] - a[q]) * f);
});
const KADEME = [10, 15, 20, 30, 40, 60, 80, 120];
let sonSutun = -1, kademe = 0, ilk = true, dipYazi = 0;
function yankiEkle(menzil, siddet, kalin) {
  const m = ALT / kademe, a = Math.max(0, Math.floor((menzil - kalin) * m)), b = Math.min(ALT - 1, Math.ceil((menzil + kalin) * m));
  for (let y = a; y <= b; y++) guc[y] = Math.max(guc[y], siddet * Math.exp(-(((y / m - menzil) / kalin) ** 2) * 1.4));
}
function sutunHesapla({ mera, balik, konum, tekne, yem, suda, yemDerin }) {
  const sx = (Math.sign(konum.x) || 1) * 2.4, sz = Math.max(-5, Math.min(6, konum.z)); // dönüştürücü oyuncunun bordasında
  const [WX, WZ] = dunyaya(tekne, sx, sz), dip = derinlikAl(mera, WX, WZ), tur = noktaBul(mera, WX, WZ)?.dip ?? 'kum';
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
  for (const b of balik.liste) gor(b.x, b.z, -b.y, Math.min(0.95, 0.42 + b.olcek * 0.95), 0.16 + kademe * 0.005);
  for (const y of balik.yemler) {
    if (y.torba) { gor(y.x, y.z, y.derin, 0.6, 0.18); continue; }
    const kalan = y.kalan / y.miktar;
    for (let i = 0; i < 9 * kalan; i++) gor(y.x + (Math.random() - 0.5) * 2, y.z + (Math.random() - 0.5) * 2, Math.min(dip - 0.05, y.derin * (0.93 + Math.random() * 0.09)), 0.34 * Math.random() + 0.12, 0.07);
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
  if (sonSutun < 0 || d.t < sonSutun) { sonSutun = d.t - ADIM; kc.fillStyle = 'rgb(6,22,46)'; kc.fillRect(0, 0, SUTUN, ALT); }
  if (d.t - sonSutun < ADIM) return;
  sonSutun = d.t - sonSutun > 0.5 ? d.t : sonSutun + ADIM;
  sutunHesapla(d);
  kc.drawImage(kayit, -1, 0); kc.putImageData(sutun, SUTUN - 1, 0);
  c.fillStyle = '#04101c'; c.fillRect(0, 0, EN, BOY);
  c.imageSmoothingEnabled = false; c.drawImage(kayit, 0, 22, GEN, ALT);
  for (let y = 0; y < ALT; y += 2) { const g = guc[y]; c.fillStyle = 'rgb(' + PALET[Math.max(0, Math.min(100, Math.round(g * 100)))].map(Math.round) + ')'; c.fillRect(GEN + 3, 22 + y, 2 + g * 16, 2); } // anlık yankı
  c.font = yz(10) + 'px system-ui'; c.textAlign = 'right'; c.fillStyle = 'rgba(255,255,255,.75)'; c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 1;
  for (let i = 1; i <= 4; i++) { const y = 22 + ALT * i / 4; c.beginPath(); c.moveTo(0, y); c.lineTo(GEN, y); c.stroke(); if (!dar() || i % 2 === 0) c.fillText(+(kademe * i / 4).toFixed(1), EN - 3, y - 3); }
  c.textAlign = 'left'; c.font = `bold ${Math.max(22, yz(15))}px system-ui`; c.lineWidth = 4; c.strokeStyle = 'rgba(4,16,28,.85)'; c.fillStyle = '#fff';
  const yazi = dipYazi.toFixed(1) + ' m'; const yy = dar() ? yz(15) : 48; c.strokeText(yazi, 8, yy); c.fillText(yazi, 8, yy);
  if (dar()) { c.textAlign = 'left'; c.imageSmoothingEnabled = true; return; }
  c.font = 'bold 11px system-ui'; c.fillText('Balık bulucu', 8, 15); c.textAlign = 'right'; c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '10px system-ui';
  c.fillText((d.suda && d.yemDerin != null ? 'takım ' + d.yemDerin.toFixed(0) + ' m · ' : '') + 'sağ kenar: şimdi', EN - 6, 15); c.textAlign = 'left';
  c.imageSmoothingEnabled = true;
}
