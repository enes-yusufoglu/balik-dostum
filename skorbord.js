// Dijital skorbord: üst güvertenin altında asılı, tek yüzü kıça bakar; güvertenin iki yanındaki ve kıçtaki oltacı aynı yüzü okur.
// Solda yarışma ve süre, sağda sıralama. Yarışma yokken günün kilo sıralaması durur.
// Tek tuval, tek çizim: yalnız yazı değişince yenilenir, okunmayacak yerdeyken hiç çizilmez.
import * as THREE from 'three';
import { usta } from './filo.js';

const G = 1024, Y = 240, EN = 2.3, BOY = EN * Y / G, YER = [0, 2.27, 0.1], SOL = 330, MADALYA = ['#ffc53d', '#cfd8dd', '#d98f52'];
export function skorbordKur(tekne) {
  const tuval = document.createElement('canvas'); tuval.width = G; tuval.height = Y; const c = tuval.getContext('2d');
  const doku = new THREE.CanvasTexture(tuval); doku.colorSpace = THREE.SRGBColorSpace; doku.anisotropy = 8;
  const grup = new THREE.Group(); grup.name = 'skorbord'; grup.position.set(...YER); grup.rotation.x = 0.1; tekne.add(grup);
  const u = usta(); u.kutu(EN + 0.05, BOY + 0.05, 0.05, '#5b3420', 0, 0, 0); for (const x of [-0.95, 0.95]) u.boru([x, BOY / 2, 0], [x, 0.36, 0], 6, 0.012, '#8f979c');
  grup.add(new THREE.Mesh(u.bitir(), new THREE.MeshLambertMaterial({ vertexColors: true })));
  const yuz = new THREE.Mesh(new THREE.PlaneGeometry(EN, BOY), new THREE.MeshBasicMaterial({ map: doku, toneMapped: false })); yuz.position.z = 0.0265; grup.add(yuz);
  const sigdir = (s, en) => { if (c.measureText(s).width <= en) return s; while (s.length > 1 && c.measureText(s + '…').width > en) s = s.slice(0, -1); return s + '…'; };
  const saat = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const bol = (s, en) => { const l = ['']; for (const k of s.split(' ')) { const y = l.at(-1) ? l.at(-1) + ' ' + k : k; if (l.at(-1) && c.measureText(y).width > en) l.push(k); else l[l.length - 1] = y; } return l.slice(0, 2).map((x) => sigdir(x, en)); };
  function ciz(t, sure) {
    c.fillStyle = '#0a0f12'; c.fillRect(0, 0, G, Y); c.fillStyle = '#13202699'; c.fillRect(0, 0, SOL, Y); c.textBaseline = 'middle'; c.textAlign = 'left';
    c.font = '800 36px system-ui'; c.fillStyle = '#ffc53d'; const b = bol(t.ad, SOL - 36); b.forEach((s, i) => c.fillText(s, 20, 34 + i * 40));
    c.font = `800 ${sure.length > 5 ? 62 : 76}px system-ui`; c.fillStyle = t.bos ? '#8fb4c4' : '#ff5a3c'; c.fillText(sure, 18, 142);
    c.font = '600 25px system-ui'; c.fillStyle = '#a9c0ca'; c.fillText(sigdir(t.alt, SOL - 36), 20, 208);
    if (!t.l.length) { c.font = '700 40px system-ui'; c.fillStyle = '#c4d6de'; c.fillText(sigdir(t.not, G - SOL - 50), SOL + 25, Y / 2); return; }
    const iki = t.l.length > 4, w = iki ? (G - SOL - 60) / 2 : G - SOL - 50, h = t.l.length < 4 && !iki ? 72 : 56, b0 = Y / 2 - (Math.min(4, t.l.length) - 1) * h / 2, p = iki ? 34 : h > 60 ? 46 : 40;
    t.l.slice(0, 8).forEach(([ad, s, ben], i) => {
      const x = SOL + 25 + (iki && i > 3 ? w + 20 : 0), y = b0 + (i % 4) * h, r = p * 0.62;
      if (ben) { c.fillStyle = '#1d3a47'; c.fillRect(x - 10, y - h / 2 + 3, w + 20, h - 6); }
      c.fillStyle = s && MADALYA[i] || '#33454e'; c.beginPath(); c.arc(x + r, y, r, 0, 7); c.fill(); c.textAlign = 'center'; c.font = `800 ${p * 0.8}px system-ui`; c.fillStyle = s && i < 3 ? '#14202a' : '#d5e3e9'; c.fillText(String(i + 1), x + r, y + 2);
      c.font = `800 ${p}px system-ui`; c.textAlign = 'right'; const n = c.measureText(s).width; c.fillStyle = s ? '#6fe39a' : '#5d717b'; c.fillText(s || '–', x + w, y + 2);
      c.textAlign = 'left'; c.font = `${ben ? 800 : 700} ${p}px system-ui`; c.fillStyle = ben ? '#ffe08a' : '#eaf3f6'; c.fillText(sigdir(ad, w - 2 * r - 24 - Math.max(20, n)), x + 2 * r + 12, y + 2);
    });
  }
  let son = '', bak = -1e9;
  return {
    grup, guncelle(yarisma, uzak) {
      const simdi = performance.now(); if (uzak || simdi - bak < 1000) return; bak = simdi;
      const t = yarisma.tabela(), sure = t.bos ? (t.kalan > 90e3 ? `${Math.ceil(t.kalan / 60e3)} dk` : saat(t.kalan)) : t.kalan > 180e3 ? saat(Math.ceil(t.kalan / 10e3) * 10e3) : saat(t.kalan); // son üç dakikaya kadar on saniyede bir değişir
      const k = JSON.stringify([t.ad, t.alt, t.not, t.l, sure]); if (k === son) return; son = k; ciz(t, sure); doku.needsUpdate = true;
    },
  };
}
