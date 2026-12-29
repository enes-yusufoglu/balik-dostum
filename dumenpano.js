// Dümen konsolunun ön yüzü: devir, hararet, yağ ve akü göstergeleri, ışıklı düğmeler, kontak; sağda iki kollu gaz.
// Bütün ibreler oyundaki gerçek durumu gösterir: motor durunca düşer, demirdeyken demir ışığı yanar.
import * as THREE from 'three';
import { usta } from './filo.js';

const G = 1024, Y = 208, EN = 0.84, BOY = EN * Y / G, EGIM = 0.35, PIR = -2.36, SUP = 4.72; // ibre 270 derece döner
const SAAT = [ // ad, birim, yer, en az, en çok, rakamlar, kırmızı bölge
  ['DEVİR', 'x100', 118, 0, 30, [0, 5, 10, 15, 20, 25, 30], [25, 30]],
  ['HARARET', '°C', 318, 40, 120, [40, 60, 80, 100, 120], [100, 120]],
  ['YAĞ', 'bar', 498, 0, 8, [0, 2, 4, 6, 8], [0, 1]],
  ['AKÜ', 'volt', 678, 10, 16, [10, 12, 14, 16], [10, 11.4]],
];
const DUGME = [['MOTOR', 'motor', '#5de07b'], ['DEMİR', 'demir', '#ffb52e'], ['SEYİR', 'gece', '#5de07b'], ['GÜVERTE', 'gece', '#7fc6ff']];
const R = [88, 70, 70, 70], dugmeX = (i) => 806 + i * 58;

export function dumenPanoKur(tekne, z) {
  const kur = (g, w = G, h = Y) => { const t = document.createElement('canvas'); t.width = w; t.height = h; g?.(t.getContext('2d')); return t; };
  const aci = (s, v) => PIR + Math.min(1, Math.max(0, (v - s[3]) / (s[4] - s[3]))) * SUP;
  const zemin = kur((c) => { // değişmeyen yüz bir kez çizilir
    c.fillStyle = '#15191c'; c.fillRect(0, 0, G, Y); c.textAlign = 'center'; c.textBaseline = 'middle';
    SAAT.forEach((s, i) => {
      const r = R[i], x = s[2], y = Y / 2; c.fillStyle = '#f1efe6'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
      c.strokeStyle = '#c9281f'; c.lineWidth = r * 0.1; c.beginPath(); c.arc(x, y, r * 0.88, aci(s, s[6][0]) - Math.PI / 2, aci(s, s[6][1]) - Math.PI / 2); c.stroke();
      c.strokeStyle = '#1b2226'; for (let k = 0, n = (s[5].length - 1) * 5; k <= n; k++) { const a = PIR + k / n * SUP, b = k % 5 ? 0.86 : 0.78; c.lineWidth = k % 5 ? 1.5 : 3; c.beginPath(); c.moveTo(x + Math.sin(a) * r * 0.94, y - Math.cos(a) * r * 0.94); c.lineTo(x + Math.sin(a) * r * b, y - Math.cos(a) * r * b); c.stroke(); }
      c.fillStyle = '#1b2226'; c.font = `700 ${Math.round(r * 0.22)}px system-ui`; for (const v of s[5]) { const a = aci(s, v); c.fillText(v, x + Math.sin(a) * r * 0.6, y - Math.cos(a) * r * 0.6); }
      c.font = `700 ${Math.round(r * 0.19)}px system-ui`; c.fillText(s[0], x, y + r * 0.42); c.font = `600 ${Math.round(r * 0.16)}px system-ui`; c.fillText(s[1], x, y + r * 0.64);
    });
    c.fillStyle = '#d9dee0'; c.font = '700 13px system-ui'; DUGME.forEach((d, i) => c.fillText(d[0], dugmeX(i), 178));
  });
  const yuz = kur(), c = yuz.getContext('2d'), doku = new THREE.CanvasTexture(yuz); doku.colorSpace = THREE.SRGBColorSpace; doku.anisotropy = 4;
  const grup = new THREE.Group(); grup.name = 'pano'; grup.position.set(0.17, 1.1377, z + 0.0033); grup.rotation.x = -EGIM; tekne.add(grup);
  const on = new THREE.Mesh(new THREE.PlaneGeometry(EN, BOY), new THREE.MeshBasicMaterial({ map: doku })); on.position.z = 0.0035; grup.add(on);
  const px = (x) => (x / G - 0.5) * EN, py = (y) => (0.5 - y / Y) * BOY, u = usta(), mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.2 });
  SAAT.forEach((s, i) => u.koy(new THREE.TorusGeometry(R[i] / G * EN * 1.03, 0.0038, 8, 36), '#c3c9cc', px(s[2]), 0, 0.005));
  DUGME.forEach((d, i) => { u.kutu(0.026, 0.044, 0.008, '#0c0e10', px(dugmeX(i)), py(112), 0.006); u.kutu(0.018, 0.034, 0.01, '#2b3136', px(dugmeX(i)), py(112), 0.01, 0, -0.18); });
  const yuzey = new THREE.Mesh(u.bitir(), mat); grup.add(yuzey);
  // gaz: krom gövde sabit, iki kol birlikte öne ve arkaya yatar
  const v = usta(), P2 = (l) => l.map(([x, y]) => new THREE.Vector2(x, y));
  v.koy(new THREE.LatheGeometry(P2([[0.082, 0], [0.082, 0.012], [0.062, 0.03], [0.05, 0.11], [0.047, 0.2], [0.036, 0.232], [0, 0.24]]), 24), '#c6ccd0', 0, 0, 0);
  v.koy(new THREE.CylinderGeometry(0.028, 0.028, 0.13, 20), '#8f979c', 0, 0.18, 0, 0, 0, Math.PI / 2);
  const kaide = new THREE.Mesh(v.bitir(), mat); kaide.position.set(0.62, 1.024, z + 0.13); tekne.add(kaide);
  const k = usta(); for (const s of [-1, 1]) { k.boru([s * 0.068, 0, 0], [s * 0.056, 0.15, 0], 10, 0.0095, '#dfe4e7'); k.koy(new THREE.SphereGeometry(0.021, 14, 10), s < 0 ? '#1a1d20' : '#c4281f', s * 0.055, 0.162, 0); }
  const kol = new THREE.Mesh(k.bitir(), mat); kol.position.set(0.62, 1.204, z + 0.13); tekne.add(kol);

  const D = { rpm: 0, isi: 24, yag: 0, volt: 12.6 }; let son = '', yatik = 0, sonra = 0, onceki = 0;
  const lamba = (i, yan) => { const x = dugmeX(i); c.fillStyle = yan ? DUGME[i][2] : '#3a4247'; c.beginPath(); c.arc(x, 48, 9, 0, 7); c.fill(); if (yan) { c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.stroke(); } };
  // motor: 0 durgun, 0.13 rölanti, 1.5 tam yol; gaz: -1..1; yakin: panel görülecek uzaklıkta mı
  return (zaman, { motor = 0, gaz = 0, demir = false, gece = false, yakin = true }) => {
    const dt = Math.min(0.5, Math.max(0, zaman - onceki)); onceki = zaman; const cal = motor > 0.05;
    yatik += (gaz * 0.75 - yatik) * Math.min(1, dt * 9); kol.rotation.x = -yatik;
    const rpm = cal ? 700 + Math.max(0, motor - 0.13) * 1350 : 0; D.rpm += (rpm - D.rpm) * Math.min(1, dt * 3); D.isi += ((cal ? 78 + motor * 8 : 24) - D.isi) * Math.min(1, dt / (cal ? 45 : 400));
    D.yag += ((cal ? 2.6 + motor * 1.9 : 0) - D.yag) * Math.min(1, dt * 2); D.volt += ((cal ? 14.1 : 12.6) - D.volt) * Math.min(1, dt * 2);
    if (!yakin || zaman < sonra) return; sonra = zaman + 0.12;
    const l = [D.rpm / 100, D.isi, D.yag, D.volt], yan = { motor: cal, demir, gece }, iz = [...l.map((x, i) => Math.round(aci(SAAT[i], x) * 60)), cal, demir, gece].join(); if (iz === son) return; son = iz;
    c.drawImage(zemin, 0, 0);
    SAAT.forEach((s, i) => { const a = aci(s, l[i]), r = R[i], x = s[2], y = Y / 2; c.strokeStyle = '#d2301f'; c.lineWidth = r * 0.06; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - Math.sin(a) * r * 0.16, y + Math.cos(a) * r * 0.16); c.lineTo(x + Math.sin(a) * r * 0.74, y - Math.cos(a) * r * 0.74); c.stroke(); c.fillStyle = '#1b2226'; c.beginPath(); c.arc(x, y, r * 0.1, 0, 7); c.fill(); });
    DUGME.forEach((d, i) => lamba(i, yan[d[1]])); on.material.color.setScalar(gece ? 0.55 : 0.95); doku.needsUpdate = true;
  };
}
