// Dümendeki cihaz: solda derinlik haritası (pruva yukarı), sağda dip sondajı. Gerçek mera verisini gösterir.
import * as THREE from 'three';
import { derinlikAl } from './turler.js';
import { saatYaz } from './saat.js';
import { dumenPanoKur } from './dumenpano.js';

const W = 384, H = 248, SOL = 232, YARI = 70; // YARI: haritanın yarı eni, metre
const BANT = [[8, '#e8d9a0'], [16, '#a9d8dc'], [26, '#7fc0d8'], [40, '#5aa3cc'], [60, '#3f86b8'], [1e4, '#2d6a9f']];

export function konsolKur(tekne, z) {
  const t = document.createElement('canvas'); t.width = W; t.height = H; const c = t.getContext('2d');
  const doku = new THREE.CanvasTexture(t); doku.colorSpace = THREE.SRGBColorSpace; doku.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.2), new THREE.MeshBasicMaterial({ map: doku, toneMapped: false }));
  m.position.set(-0.45, 1.2495, z + 0.0215); m.rotation.x = -0.3; tekne.add(m);
  const pano = dumenPanoKur(tekne, z);
  const iz = new Array(48).fill(null); let sonra = 0;
  return (zaman, { mera, yer, hiz = 0, gece = false, motor = 0, gaz = 0, demir = false, yakin = true }) => {
    pano(zaman, { motor, gaz, demir, gece, yakin });
    if (zaman < sonra) return; sonra = zaman + 0.8;
    const C = Math.cos(yer.h), S = Math.sin(yer.h), d0 = derinlikAl(mera, yer.x, yer.z), K = 4; if (iz[0] === null) iz.fill(d0);
    for (let j = 0; j < H; j += K) for (let i = 0; i < SOL; i += K) {
      const a = (i + K / 2 - SOL / 2) / (SOL / 2) * YARI, b = (j + K / 2 - H * 0.6) / (SOL / 2) * YARI, d = derinlikAl(mera, yer.x + a * C + b * S, yer.z - a * S + b * C);
      c.fillStyle = BANT.find((q) => d < q[0])[1]; c.fillRect(i, j, K, K);
    }
    c.font = '600 13px system-ui'; c.textAlign = 'center';
    for (const n of mera.noktalar) { const x = n.x - yer.x, y = n.z - yer.z, a = SOL / 2 + (x * C - y * S) / YARI * SOL / 2, b = H * 0.6 + (x * S + y * C) / YARI * SOL / 2; if (a > 8 && a < SOL - 8 && b > 34 && b < H - 8) { c.fillStyle = '#12303f'; c.fillText(Math.round(n.derin), a, b); } }
    c.strokeStyle = 'rgba(18,48,63,.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(SOL / 2, H * 0.6); c.lineTo(SOL / 2, 0); c.stroke();
    c.fillStyle = '#c8281e'; c.beginPath(); c.moveTo(SOL / 2, H * 0.6 - 13); c.lineTo(SOL / 2 + 7, H * 0.6 + 9); c.lineTo(SOL / 2 - 7, H * 0.6 + 9); c.fill();
    // sondaj: dip çizgisi sağdan sola kayar
    iz.shift(); iz.push(d0); const olc = Math.max(20, d0 * 1.35), en = (W - SOL - 4) / iz.length;
    c.fillStyle = '#0a1c33'; c.fillRect(SOL, 0, W - SOL, H); c.fillStyle = '#eef4f6'; c.fillRect(SOL, 0, 4, H);
    iz.forEach((d, i) => { if (d === null) return; const y = 34 + d / olc * (H - 34), x = SOL + 4 + i * en; c.fillStyle = '#ffd23c'; c.fillRect(x, y, en + 0.6, 5); c.fillStyle = '#c9561f'; c.fillRect(x, y + 5, en + 0.6, 12); c.fillStyle = '#4a2030'; c.fillRect(x, y + 17, en + 0.6, H); });
    c.fillStyle = '#10222e'; c.fillRect(0, 0, W, 32); c.fillStyle = '#eef4f6'; c.font = '700 20px system-ui'; c.textAlign = 'left';
    c.fillText(`${(Math.abs(hiz) * 1.944).toFixed(1)} kn`, 10, 23); c.fillText(`${Math.round(((-yer.h * 180 / Math.PI) % 360 + 360) % 360)}°`, 104, 23); c.fillText(saatYaz(), 168, 23); c.fillText(`${d0.toFixed(1)} m`, SOL + 14, 23);
    m.material.color.setScalar(gece ? 0.42 : 0.95); doku.needsUpdate = true;
  };
}
