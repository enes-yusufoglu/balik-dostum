// Namaz vakitleri: gerçek güne ve seçilen şehre göre cihazda hesaplanır, internete gitmez. Diyanet ölçüsü: imsak 18°, yatsı 17°, ikindi bir gölge boyu, temkin payları eklenir.
// Kamaranın dışında camilerdeki gibi ışıklı bir tabela durur.
import * as THREE from 'three';
import { ayar } from './ayar.js';

export const SEHIR = { izmir: ['İzmir', 38.42, 27.14], ankara: ['Ankara', 39.93, 32.86] };
export const VAKIT = ['İmsak', 'Güneş', 'Öğle', 'İkindi', 'Akşam', 'Yatsı'];
const EK = ['İMSAKA', 'GÜNEŞE', 'ÖĞLEYE', 'İKİNDİYE', 'AKŞAMA', 'YATSIYA'];
const TEMKIN = [0, -7, 5, 4, 7, 0]; // dakika
const R = Math.PI / 180, sin = (a) => Math.sin(a * R), cos = (a) => Math.cos(a * R), acos = (x) => Math.acos(Math.max(-1, Math.min(1, x))) / R;
export const simdi = () => { const d = new Date(Date.now() + 3 * 3600000); return { y: d.getUTCFullYear(), a: d.getUTCMonth(), g: d.getUTCDate(), dk: d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60 }; }; // Türkiye saati, cihazın saat dilimi ne olursa olsun

// o günün altı vakti, gece yarısından dakika
export function vakitler(y, a, g, en, boy) {
  const J = Date.UTC(y, a, g) / 86400000 + 2440587.5 - 2451545; // yerel gece yarısına yakın
  const gunes = (dk) => { const D = J + (dk - 180) / 1440, M = 357.529 + 0.98560028 * D, q = 280.459 + 0.98564736 * D, L = q + 1.915 * sin(M) + 0.02 * sin(2 * M), e = 23.439 - 0.00000036 * D;
    let ra = Math.atan2(cos(e) * sin(L), cos(L)) / R / 15, f = q / 15 - ra; f -= 24 * Math.round(f / 24); return [Math.asin(sin(e) * sin(L)) / R, f]; }; // eğim, zaman denklemi (saat)
  const ogle = (dk) => 720 + 180 - boy * 4 - gunes(dk)[1] * 60;
  const aci = (dk, yon, h) => { let t = dk; for (let i = 0; i < 3; i++) { const d = gunes(t)[0]; t = ogle(t) + yon * 4 * acos((sin(h) - sin(en) * sin(d)) / (cos(en) * cos(d))); } return t; };
  let ik = 930; for (let i = 0; i < 3; i++) { const d = gunes(ik)[0]; ik = aci(ik, 1, Math.atan(1 / (1 + Math.tan(Math.abs(en - d) * R))) / R); }
  return [aci(360, -1, -18), aci(420, -1, -0.833), ogle(780), ik, aci(1080, 1, -0.833), aci(1170, 1, -17)].map((t, i) => Math[i === 2 ? 'floor' : 'round'](t + TEMKIN[i]));
}
export const saatle = (d) => { d = ((d % 1440) + 1440) % 1440; return String(Math.floor(d / 60)).padStart(2, '0') + ':' + String(Math.floor(d % 60)).padStart(2, '0'); };
let kasa = null;
// seçili şehrin bugünkü durumu; sıra: bir sonraki vakit, kalan: dakika
export function namaz() {
  const ad = ayar.namazSehir ?? 'izmir', s = SEHIR[ad]; if (!s) return null; const n = simdi(), k = ad + n.y + '-' + n.a + '-' + n.g;
  if (kasa?.k !== k) kasa = { k, sehir: s[0], v: vakitler(n.y, n.a, n.g, s[1], s[2]) };
  const dk = Math.floor(n.dk); let i = kasa.v.findIndex((x) => x > dk), kalan;
  if (i < 0) { i = 0; const y = new Date(Date.UTC(n.y, n.a, n.g + 1)); kalan = vakitler(y.getUTCFullYear(), y.getUTCMonth(), y.getUTCDate(), s[1], s[2])[0] + 1440 - dk; } else kalan = kasa.v[i] - dk;
  return { sehir: kasa.sehir, v: kasa.v, sira: i, kalan, dk, gun: n };
}

// ---- ışıklı tabela
const NOKTA = { 0: '0E11131519110E', 1: '040C040404040E', 2: '0E11010204081F', 3: '1F02040201110E', 4: '02060A121F0202', 5: '1F101E0101110E', 6: '0608101E11110E', 7: '1F010204080808', 8: '0E11110E11110E', 9: '0E11110F01020C', ':': '00040400040400' };
const W = 512, H = 704;
export function namazTabela(tekne, [x, y, z], en = 0.46) {
  const k = document.createElement('canvas'); k.width = W; k.height = H; const c = k.getContext('2d');
  // her hane 5x7 yuvarlak ışık; sönükler de belli belirsiz görünür
  const isik = (yazi, x0, y0, a, renk) => { let px = x0; for (const h of yazi) { const iki = h === ':', b = NOKTA[h]; for (let r = 0; r < 7; r++) { const s = parseInt(b.slice(r * 2, r * 2 + 2), 16); for (let i = iki ? 2 : 0; i < (iki ? 3 : 5); i++) { const yan = (s >> (4 - i)) & 1, X = px + (iki ? 0.5 : i + 0.5) * a, Y = y0 + (r + 0.5) * a;
    if (yan) { c.fillStyle = renk + '44'; c.beginPath(); c.arc(X, Y, a * 0.62, 0, 7); c.fill(); } c.fillStyle = yan ? renk : '#241210'; c.beginPath(); c.arc(X, Y, a * (yan ? 0.42 : 0.3), 0, 7); c.fill(); } } px += (iki ? 2 : 6) * a; } };
  const en5 = (a) => (4 * 6 + 1) * a, yaz = (s, X, Y, b, renk, hiza = 'left', kal = 700) => { c.font = `${kal} ${b}px system-ui, sans-serif`; c.textAlign = hiza; c.fillStyle = renk; c.fillText(s, X, Y); };
  function ciz(n) {
    c.fillStyle = '#0b0c0e'; c.fillRect(0, 0, W, H); c.strokeStyle = '#b08a3a'; c.lineWidth = 5; c.strokeRect(9, 9, W - 18, H - 18);
    yaz(n.sehir.toLocaleUpperCase('tr-TR'), 30, 58, 34, '#f3ead2'); yaz(new Date(Date.UTC(n.gun.y, n.gun.a, n.gun.g)).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'short', timeZone: 'UTC' }), W - 30, 56, 27, '#cbb98c', 'right', 600);
    isik(saatle(n.dk), (W - en5(14.5)) / 2, 80, 14.5, '#ff3b22');
    c.fillStyle = '#b08a3a'; c.fillRect(28, 200, W - 56, 2);
    n.v.forEach((v, i) => { const Y = 214 + i * 66, s = i === n.sira; if (s) { c.fillStyle = '#1f2c1c'; c.fillRect(20, Y, W - 40, 62); } yaz(VAKIT[i].toLocaleUpperCase('tr-TR'), 34, Y + 46, 40, s ? '#ffffff' : '#e9dfc4'); isik(saatle(v), W - 34 - en5(7.6), Y + 5, 7.6, s ? '#5dff5a' : '#ff3b22'); });
    c.fillStyle = '#b08a3a'; c.fillRect(28, 616, W - 56, 2);
    yaz(EK[n.sira], 34, 670, 34, '#f3ead2'); isik(saatle(n.kalan), W - 34 - en5(7), 632, 7, '#ffb52e');
  }
  const doku = new THREE.CanvasTexture(k); doku.colorSpace = THREE.SRGBColorSpace; doku.anisotropy = 8;
  const boy = en * H / W, g = new THREE.Group(), kasaM = new THREE.Mesh(new THREE.BoxGeometry(en + 0.03, boy + 0.03, 0.035), new THREE.MeshStandardMaterial({ color: 0x24262a, roughness: 0.5, metalness: 0.3 })), yuz = new THREE.Mesh(new THREE.PlaneGeometry(en, boy), new THREE.MeshBasicMaterial({ map: doku, toneMapped: false }));
  yuz.position.z = 0.0185; g.add(kasaM, yuz); g.position.set(x, y, z); g.name = 'namaz'; g.visible = false; tekne.add(g);
  let son = '';
  return { g, guncelle() { const n = namaz(); g.visible = !!n; if (!n) return; const a = n.sehir + n.dk + n.gun.g; if (a === son) return; son = a; ciz(n); doku.needsUpdate = true; } };
}

// vakit girince bir kez haber verir; güneş doğuşu ezan değildir
export function ezanIzle(haber) {
  let son = null;
  return () => { const n = ayar.ezan === 0 ? null : namaz(); if (!n) { son = null; return; } const i = n.v.findIndex((v) => v === n.dk), a = i >= 0 && i !== 1 ? n.sehir + n.gun.g + i : ''; if (son !== null && a && a !== son) haber(VAKIT[i], n.sehir, i); if (a || son === null) son = a || ''; };
}
