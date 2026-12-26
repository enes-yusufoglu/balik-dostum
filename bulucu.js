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
  const y = (m) => 22 + (m / enDerin) * (BOY - 36);
  const g = c.createLinearGradient(0, 0, 0, BOY);
  g.addColorStop(0, '#0d5a7a'); g.addColorStop(1, '#03131f');
  c.fillStyle = g; c.fillRect(0, 0, EN, BOY);
  c.strokeStyle = 'rgba(255,255,255,.1)'; c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '10px system-ui';
  for (let i = 1; i < 4; i++) { const m = dip * i / 4; c.beginPath(); c.moveTo(0, y(m)); c.lineTo(EN, y(m)); c.stroke(); c.fillText(m.toFixed(0) + ' m', 4, y(m) - 2); }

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
  if (yer?.kafes) { // ağ kafesin alt kesiti
    c.strokeStyle = 'rgba(200,220,225,.25)'; c.lineWidth = 1;
    for (let x = 4; x < 90; x += 8) { c.beginPath(); c.moveTo(x, 18); c.lineTo(x, y(dip * 0.55)); c.stroke(); }
    for (let m = 0; m <= dip * 0.55; m += dip * 0.08) { c.beginPath(); c.moveTo(4, y(m)); c.lineTo(84, y(m)); c.stroke(); }
  }

  for (const yem of balik.yemler) {
    if (Math.hypot(yem.x - merkez.x, yem.z - merkez.z) > YARI) continue;
    c.fillStyle = 'rgba(214,176,110,.7)';
    for (let i = 0; i < 34; i++) {
      const px = EN / 2 + Math.sin(i * 7.3 + kayma * 0.03) * 44, pd = Math.min(dip, yem.derin + Math.sin(i * 3.1) * 2);
      c.fillRect(px, y(Math.min(pd, yem.t * 3)), 2.5, 2.5);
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
  c.fillStyle = '#fff'; c.font = 'bold 12px system-ui';
  c.fillText('Balık bulucu' + (sayi ? ` · ${sayi} balık` : ' · boş'), 8, 14);
  c.textAlign = 'right';
  c.fillText(`dip ${dip.toFixed(0)} m · ${tur === 'kaya' ? 'kayalık' : tur === 'ot' ? 'erişte' : 'kum'}` + (yemDerin != null ? ` · yem ${yemDerin.toFixed(0)} m` : ''), EN - 8, 14);
  c.textAlign = 'left';
}
