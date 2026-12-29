// Dijital skorbord: üst güvertenin altında, orta güvertenin üstünde asılı. İki yüzü iskele ve sancak küpeştesine bakar; iki yandaki oltacı da okur.
// Tek tuval, tek çizim: yalnız yazı değişince yenilenir, okunmayacak yerdeyken hiç çizilmez.
import * as THREE from 'three';
import { usta } from './filo.js';

const G = 768, Y = 224, EN = 1.5, BOY = EN * Y / G, YER = [0, 2.34, 3.12];
export function skorbordKur(tekne) {
  const tuval = document.createElement('canvas'); tuval.width = G; tuval.height = Y; const c = tuval.getContext('2d');
  const doku = new THREE.CanvasTexture(tuval); doku.colorSpace = THREE.SRGBColorSpace; doku.anisotropy = 4;
  const grup = new THREE.Group(); grup.name = 'skorbord'; grup.position.set(...YER); tekne.add(grup);
  const u = usta(); u.kutu(0.07, BOY + 0.05, EN + 0.05, '#20272b', 0, 0, 0); for (const z of [-0.6, 0.6]) u.boru([0, BOY / 2, z], [0, 0.34, z], 6, 0.012, '#8f979c');
  grup.add(new THREE.Mesh(u.bitir(), new THREE.MeshLambertMaterial({ vertexColors: true })));
  // iki yüz tek ağda: aynı doku, aynı çizim çağrısı
  const p = [], uv = [], ix = []; for (const k of [-1, 1]) { const o = p.length / 3; for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(k * 0.0365, (b - 0.5) * BOY, k * (0.5 - a) * EN); uv.push(a, b); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
  grup.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: doku, toneMapped: false })));
  const sigdir = (s, en) => { if (c.measureText(s).width <= en) return s; while (s.length > 1 && c.measureText(s + '…').width > en) s = s.slice(0, -1); return s + '…'; };
  const saat = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function ciz(t, sure) {
    c.fillStyle = '#0a0f12'; c.fillRect(0, 0, G, Y); c.textBaseline = 'middle';
    c.textAlign = 'right'; c.font = '800 50px system-ui'; c.fillStyle = t.bos ? '#7f97a3' : '#ff5a3c'; c.fillText(sure, G - 20, 36); const e = c.measureText(sure).width;
    c.textAlign = 'left'; c.font = '800 38px system-ui'; c.fillStyle = '#ffc53d'; c.fillText(sigdir(t.ad, G - 60 - e), 20, 36);
    c.fillStyle = '#26343b'; c.fillRect(20, 66, G - 40, 3);
    if (!t.l.length) { c.font = '600 34px system-ui'; c.fillStyle = '#c4d6de'; c.fillText(sigdir(t.not, G - 40), 20, 140); return; }
    const iki = t.l.length > 3, w = iki ? (G - 60) / 2 : G - 40;
    t.l.slice(0, 6).forEach(([ad, s, ben], i) => {
      const x = 20 + (iki && i > 2 ? w + 20 : 0), y = 96 + (i % 3) * 48; c.font = `${ben ? 800 : 600} 33px system-ui`; c.fillStyle = ben ? '#fff' : '#b9ced8';
      c.textAlign = 'right'; const n = c.measureText(s).width; c.fillStyle = s ? '#6fe39a' : '#5d717b'; c.fillText(s || '–', x + w, y);
      c.textAlign = 'left'; c.fillStyle = ben ? '#ffe08a' : '#d5e3e9'; c.fillText(sigdir(`${i + 1}  ${ad}`, w - Math.max(20, n) - 14), x, y);
    });
  }
  let son = '', bak = -1e9;
  return {
    grup, guncelle(yarisma, uzak) {
      const simdi = performance.now(); if (uzak || simdi - bak < 1000) return; bak = simdi;
      const t = yarisma.tabela(), sure = t.bos && t.kalan > 90e3 ? `${Math.ceil(t.kalan / 60e3)} dk` : t.kalan > 180e3 ? saat(Math.ceil(t.kalan / 10e3) * 10e3) : saat(t.kalan); // son üç dakikaya kadar on saniyede bir değişir
      const k = JSON.stringify([t.ad, t.not, t.l, sure]); if (k === son) return; son = k; ciz(t, sure); doku.needsUpdate = true;
    },
  };
}
