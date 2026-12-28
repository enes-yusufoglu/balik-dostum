// Teknenin Ege donanımı: kilim, minder, nazar boncuğu, sardunya tenekesi, ağ yığını, pinter, fener, flama, boyalı şerit.
// Hepsi iki ağda toplanır (biri köşe renkli, biri tek dokulu); sallananlar ayrı küçük gruplardır.
import * as THREE from 'three';
import { usta } from './filo.js';
import { genislik, kupeste, kupesteS, kesitS, kesitZ, BAS, KIC, KIC_BOMBE, ESYA, YUKSEK, kamaraKaldir } from './tekne.js';
import { bordaKur } from './borda.js';
import { grafik } from './grafik.js';
import { ustKat } from './ustkat.js';
import { namazTabela } from './namaz.js';
import { hatYaz, BESMELE, MASALLAH } from './mescit.js';

const TAU = Math.PI * 2;
// ---- tek doku: [x, y, en, boy] 1024'lük karede
const YER = { kilim: [0, 0, 384, 768], minder: [384, 0, 192, 192], minder2: [576, 0, 192, 192], goz: [768, 0, 256, 256], tabela: [384, 192, 384, 96], serit: [0, 768, 1024, 64], dantel: [0, 832, 512, 128], takvim: [768, 256, 128, 192], havlu: [896, 256, 128, 192], masallah: [384, 384, 192, 192], agac: [576, 384, 192, 192], bas: [768, 448, 256, 256], oyma: [384, 576, 384, 128], cizgi: [576, 384, 192, 192], haliD: [384, 704, 256, 64], hasir: [640, 704, 128, 64], keten: [768, 704, 128, 64], tente: [896, 704, 128, 64], besmele: [512, 832, 512, 128], friz: [0, 960, 1024, 64] };
function doku() {
  const t = document.createElement('canvas'); t.width = t.height = 1024; const c = t.getContext('2d');
  const ic = (ad, f) => { const [x, y, w, h] = YER[ad]; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); f(w, h); c.restore(); };
  const elmas = (x, y, a, b, r) => { c.fillStyle = r; c.beginPath(); c.moveTo(x, y - b); c.lineTo(x + a, y); c.lineTo(x, y + b); c.lineTo(x - a, y); c.fill(); };
  const basamak = (x, y, a, r) => { c.fillStyle = r; for (let i = 0; i < 4; i++) { const w = a * (1 - i / 4), h = a * (i + 1) / 4; c.fillRect(x - w, y - h, w * 2, h * 2); } };
  const kilim = (w, h, zemin, koyu, acik, ara) => {
    c.fillStyle = zemin; c.fillRect(0, 0, w, h); const k = w * 0.09; c.fillStyle = koyu; c.fillRect(0, 0, w, k); c.fillRect(0, h - k, w, k); c.fillRect(0, 0, k, h); c.fillRect(w - k, 0, k, h);
    for (let i = 0; i * k < h; i++) { for (const x of [k / 2, w - k / 2]) elmas(x, i * k + k / 2, k * 0.36, k * 0.42, i % 2 ? acik : ara); }
    for (let i = 1; i * k < w - k; i++) for (const y of [k / 2, h - k / 2]) elmas(i * k + k / 2, y, k * 0.36, k * 0.36, i % 2 ? acik : ara);
    const n = Math.max(1, Math.round((h - 2 * k) / (w - 2 * k))), b = (h - 2 * k) / n;
    for (let i = 0; i < n; i++) { const y = k + b * (i + 0.5), a = Math.min(w * 0.33, b * 0.42); basamak(w / 2, y, a, koyu); basamak(w / 2, y, a * 0.76, i % 2 ? ara : acik); basamak(w / 2, y, a * 0.5, zemin); elmas(w / 2, y, a * 0.24, a * 0.24, acik); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) basamak(w / 2 + sx * w * 0.33, y + sy * b * 0.41, w * 0.055, ara); }
    for (let i = 0; i < h; i += 3) { c.fillStyle = `rgba(20,8,4,${0.05 + (i * 7 % 5) * 0.012})`; c.fillRect(0, i, w, 1.4); } // dokuma izi
  };
  ic('kilim', (w, h) => { kilim(w, h - 40, '#9c2b23', '#1f2f55', '#e9d8a8', '#d08a2e'); c.fillStyle = '#efe6cf'; });
  { const [x, y, w, h] = YER.kilim; c.fillStyle = '#d9ccab'; for (let i = 0; i < w; i += 8) c.fillRect(x + i, y + h - 40, 5, 38); }
  ic('minder', (w, h) => kilim(w, h, '#1d6a6b', '#7c241d', '#f0e2b8', '#d9a13a'));
  ic('minder2', (w, h) => kilim(w, h, '#b8432c', '#23365f', '#f3e6c2', '#2f7f78'));
  ic('goz', (w) => { const o = w / 2; for (const [r, k] of [[0.49, '#0c2f86'], [0.47, '#1746b8'], [0.31, '#f7f7f2'], [0.2, '#4fb4e6'], [0.105, '#0b0d12']]) { c.fillStyle = k; c.beginPath(); c.arc(o, o, r * w, 0, 7); c.fill(); } c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(o - w * 0.2, o - w * 0.3, w * 0.12, w * 0.05, -0.7, 0, 7); c.fill(); });
  ic('tabela', (w, h) => { c.fillStyle = '#7a4a26'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(40,18,6,${0.1 + i % 4 * 0.05})`; c.beginPath(); c.moveTo(0, i * 4); c.bezierCurveTo(w / 3, i * 4 + 5, w * 0.7, i * 4 - 5, w, i * 4 + 2); c.stroke(); } c.strokeStyle = '#e8c878'; c.lineWidth = 4; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#f7e7b8'; c.font = 'italic bold 54px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Rastgele', w / 2, h / 2 + 2); });
  const lale = (x, y, b, r, ic2) => { c.fillStyle = r; c.beginPath(); c.moveTo(x, y + b * 0.5); c.bezierCurveTo(x - b * 0.62, y + b * 0.35, x - b * 0.42, y - b * 0.2, x - b * 0.4, y - b * 0.62); c.quadraticCurveTo(x - b * 0.16, y - b * 0.34, x, y - b * 0.78); c.quadraticCurveTo(x + b * 0.16, y - b * 0.34, x + b * 0.4, y - b * 0.62); c.bezierCurveTo(x + b * 0.42, y - b * 0.2, x + b * 0.62, y + b * 0.35, x, y + b * 0.5); c.fill(); c.fillStyle = ic2; c.beginPath(); c.ellipse(x, y + b * 0.02, b * 0.12, b * 0.32, 0, 0, 7); c.fill(); };
  const yaprak = (x, y, b, a, r) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = r; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(b * 0.5, -b * 0.34, b, 0); c.quadraticCurveTo(b * 0.5, b * 0.16, 0, 0); c.fill(); c.restore(); };
  // borda kuşağı: kıvrık dal üstünde lale ve yaprak, altlı üstlü sarı çizgi
  ic('serit', (w, h) => { c.fillStyle = '#e2b33c'; c.fillRect(0, 1, w, 3); c.fillRect(0, h - 4, w, 3); c.lineWidth = 3.4; c.strokeStyle = '#f3ead0'; c.beginPath(); for (let i = 0; i <= w; i += 4) { const y = h / 2 + Math.sin(i / w * TAU * 8) * 13; c[i ? 'lineTo' : 'moveTo'](i, y); } c.stroke(); for (let i = 0; i < 16; i++) { const x = (i + 0.5) * w / 16, u = i % 2 ? 1 : -1; c.save(); c.translate(x, h / 2 - u * 7); if (u > 0) c.rotate(Math.PI); lale(0, -1, 21, i % 4 < 2 ? '#d8492f' : '#e2b33c', '#fff4d6'); c.restore(); for (const q of [-1, 1]) yaprak(x + q * 13, h / 2 + u * 8, 15, q > 0 ? -0.5 * u : Math.PI + 0.5 * u, '#5fb39a'); } });
  // baş ve kıç motifi: ortada çarkıfelek, çevresinde kıvrık dallar
  ic('bas', (w) => { const o = w / 2; c.lineCap = 'round'; for (const k of [-1, 1]) for (const q of [-1, 1]) { c.save(); c.translate(o, o); c.scale(k, q); c.strokeStyle = '#f3ead0'; c.lineWidth = 7; c.beginPath(); c.moveTo(34, 26); c.bezierCurveTo(62, 74, 112, 66, 106, 34); c.bezierCurveTo(100, 12, 74, 22, 82, 40); c.stroke(); lale(98, 88, 30, '#d8492f', '#fff4d6'); yaprak(52, 58, 34, 1.1, '#5fb39a'); yaprak(104, 30, 24, -1.1, '#e2b33c'); c.restore(); }
    c.fillStyle = '#e2b33c'; c.beginPath(); c.arc(o, o, 44, 0, 7); c.fill(); c.fillStyle = '#14294a'; c.beginPath(); c.arc(o, o, 39, 0, 7); c.fill(); for (let i = 0; i < 8; i++) { c.save(); c.translate(o, o); c.rotate(i * TAU / 8); c.fillStyle = i % 2 ? '#d8492f' : '#f3ead0'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -30, 32, -20); c.quadraticCurveTo(22, -6, 0, 0); c.fill(); c.restore(); } c.fillStyle = '#e2b33c'; c.beginPath(); c.arc(o, o, 7, 0, 7); c.fill(); });
  // oymalı levha: köşeleri kavisli ceviz, altın kenar, iki yanda lale
  ic('oyma', (w, h) => { const yol = (p) => { c.beginPath(); c.moveTo(p + 24, p); c.lineTo(w - p - 24, p); c.quadraticCurveTo(w - p - 22, p + 22, w - p, p + 24); c.lineTo(w - p, h - p - 24); c.quadraticCurveTo(w - p - 22, h - p - 22, w - p - 24, h - p); c.lineTo(p + 24, h - p); c.quadraticCurveTo(p + 22, h - p - 22, p, h - p - 24); c.lineTo(p, p + 24); c.quadraticCurveTo(p + 22, p + 22, p + 24, p); c.closePath(); };
    yol(2); c.fillStyle = '#6b3d1e'; c.fill(); c.save(); c.clip(); for (let i = 0; i < 30; i++) { c.strokeStyle = `rgba(35,14,4,${0.12 + i % 4 * 0.05})`; c.beginPath(); c.moveTo(0, i * 5); c.bezierCurveTo(w / 3, i * 5 + 7, w * 0.7, i * 5 - 7, w, i * 5 + 2); c.stroke(); } c.restore(); c.strokeStyle = '#e8c878'; c.lineWidth = 4; yol(9); c.stroke(); c.lineWidth = 1.6; yol(17); c.stroke();
    for (const k of [-1, 1]) { const x = w / 2 + k * 146; lale(x, h / 2 - 2, 44, '#d8492f', '#f7e7b8'); yaprak(x, h / 2 + 20, 26, -0.4, '#7fae74'); yaprak(x, h / 2 + 20, 26, Math.PI + 0.4, '#7fae74'); }
    c.font = 'bold 60px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#3a1c0a'; c.fillText('İZMİR', w / 2 + 2, h / 2 + 7); c.fillStyle = '#f7e0a0'; c.fillText('İZMİR', w / 2, h / 2 + 4); });
  // denizci süsü: çizgili minder ve yolluk, dilimli tente; sade süs: hasır ve keten
  const boy = (w, h, n, a, b) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? a : b; c.fillRect(i * w / n, 0, w / n + 1, h); } }, doku2 = (w, h, k) => { for (let i = 0; i < h; i += 3) { c.fillStyle = `rgba(20,16,8,${k + (i * 7 % 5) * 0.01})`; c.fillRect(0, i, w, 1.3); } };
  ic('cizgi', (w, h) => { boy(w, h, 9, '#f4f0e4', '#1d3f66'); const o = w / 2; c.fillStyle = '#f4f0e4'; c.beginPath(); c.arc(o, o, 50, 0, 7); c.fill(); c.strokeStyle = '#1d3f66'; c.lineWidth = 4; c.beginPath(); c.arc(o, o, 45, 0, 7); c.stroke(); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(o, o - 25, 7, 0, 7); c.moveTo(o, o - 17); c.lineTo(o, o + 29); c.moveTo(o - 14, o - 7); c.lineTo(o + 14, o - 7); c.moveTo(o - 25, o + 8); c.quadraticCurveTo(o - 20, o + 29, o, o + 30); c.quadraticCurveTo(o + 20, o + 29, o + 25, o + 8); c.stroke(); doku2(w, h, 0.03); });
  ic('haliD', (w, h) => { c.fillStyle = '#1d3f66'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f0e4'; for (const x of [14, 26, w - 32, w - 20]) c.fillRect(x, 0, 6, h); for (let i = 0; i < 5; i++) c.fillRect(56 + i * 32, 0, 16, h); c.fillStyle = '#c8382c'; c.fillRect(40, 0, 4, h); c.fillRect(w - 44, 0, 4, h); });
  ic('hasir', (w, h) => { c.fillStyle = '#c9ad78'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 8) { c.fillStyle = (x / 8 + y / 4) % 2 ? '#bd9f68' : '#d6bd8b'; c.fillRect(x, y, 7, 3); } c.fillStyle = '#8a6a3c'; c.fillRect(0, 0, 5, h); c.fillRect(w - 5, 0, 5, h); });
  ic('keten', (w, h) => { c.fillStyle = '#ddd3bd'; c.fillRect(0, 0, w, h); doku2(w, h, 0.02); c.strokeStyle = '#a8977a'; c.lineWidth = 3; c.strokeRect(3, 3, w - 6, h - 6); });
  ic('tente', (w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f4f0e4' : '#1d3f66'; c.fillRect(i * w / 8, 0, w / 8, h * 0.6); c.beginPath(); c.arc((i + 0.5) * w / 8, h * 0.6, w / 16, 0, Math.PI); c.fill(); } });
  ic('dantel', (w, h) => { c.fillStyle = 'rgba(250,248,240,.94)'; c.fillRect(0, 0, w, h * 0.55); for (let i = 0; i < 16; i++) { c.beginPath(); c.arc((i + 0.5) * w / 16, h * 0.55, w / 32, 0, Math.PI); c.fill(); } c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 16; i++) { const x = (i + 0.5) * w / 16; for (const [dx, y, r] of [[0, 0.62, 5], [-8, 0.42, 3.5], [8, 0.42, 3.5], [0, 0.3, 4], [0, 0.46, 3]]) { c.beginPath(); c.arc(x + dx, h * y, r, 0, 7); c.fill(); } } c.globalCompositeOperation = 'source-over'; });
  ic('takvim', (w, h) => { const d = new Date(); c.fillStyle = '#f5f1e6'; c.fillRect(0, 0, w, h); c.fillStyle = '#b3261e'; c.fillRect(0, 0, w, 34); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = 'bold 22px system-ui'; c.fillText(d.toLocaleDateString('tr-TR', { month: 'long' }).toLocaleUpperCase('tr-TR'), w / 2, 25); c.fillStyle = '#1b1b1b'; c.font = 'bold 92px Georgia, serif'; c.fillText(d.getDate(), w / 2, 122); c.fillStyle = '#b3261e'; c.font = 'bold 20px system-ui'; c.fillText(d.toLocaleDateString('tr-TR', { weekday: 'long' }), w / 2, 158); c.fillStyle = '#666'; c.font = '15px system-ui'; c.fillText(d.getFullYear(), w / 2, 180); });
  ic('havlu', (w, h) => { c.fillStyle = '#f2ead6'; c.fillRect(0, 0, w, h); for (const [y, b, r] of [[0.1, 0.05, '#1f6f8f'], [0.17, 0.02, '#1f6f8f'], [0.72, 0.09, '#1f6f8f'], [0.83, 0.03, '#c8452f'], [0.88, 0.02, '#1f6f8f']]) { c.fillStyle = r; c.fillRect(0, h * y, w, h * b); } });
  // hat levhası: çini göbek, altın halka, çevresinde lale kuşağı
  ic('masallah', (w) => { const o = w / 2, da = (r, k) => { c.fillStyle = k; c.beginPath(); c.arc(o, o, o * r, 0, 7); c.fill(); }; da(0.99, '#5b3519'); da(0.95, '#e0bd62'); da(0.91, '#f4eedb'); for (let i = 0; i < 14; i++) { c.save(); c.translate(o, o); c.rotate(i * TAU / 14); lale(0, -o * 0.785, 17, i % 2 ? '#c23a26' : '#1f5fa8', '#f7e7b8'); c.restore(); } da(0.67, '#e0bd62'); da(0.64, '#0f3f63'); c.strokeStyle = 'rgba(224,189,98,.7)'; c.lineWidth = 1.2; c.beginPath(); c.arc(o, o, o * 0.59, 0, 7); c.stroke(); hatYaz(c, MASALLAH, o, o - 5, o * 1.02, 62, '#f7dc92'); c.font = 'italic 600 15px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#efe2bd'; c.fillText('Maşallah', o, o + 35); });
  // kaptan köşkünde Besmele levhası
  ic('besmele', (w, h) => { c.fillStyle = '#5b3519'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e0bd62'; c.lineWidth = 5; c.strokeRect(7, 7, w - 14, h - 14); c.fillStyle = '#0f2f28'; c.fillRect(13, 13, w - 26, h - 26); for (const k of [-1, 1]) lale(w / 2 + k * 218, h / 2 + 4, 40, '#c23a26', '#f7e7b8'); hatYaz(c, BESMELE, w / 2, h / 2 + 4, w - 132, 76, '#f7dc92'); });
  // denizci kuşağı: tekne, balık, olta, dalga
  ic('friz', (w, h) => { c.fillStyle = '#123c5a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e0bd62'; c.fillRect(0, 0, w, 4); c.fillRect(0, h - 4, w, 4); c.lineCap = 'round'; c.lineJoin = 'round';
    for (let i = 0; i < 4; i++) { c.save(); c.translate(i * 256, 0); c.strokeStyle = '#4fb4c8'; c.lineWidth = 2.5; c.beginPath(); for (let x = 0; x <= 256; x += 4) c.lineTo(x, 53 + Math.sin(x * TAU / 32) * 2.5); c.stroke();
      c.fillStyle = '#c8502f'; c.beginPath(); c.moveTo(16, 34); c.quadraticCurveTo(50, 44, 88, 30); c.quadraticCurveTo(84, 49, 68, 49); c.lineTo(34, 49); c.quadraticCurveTo(20, 46, 16, 34); c.fill(); c.strokeStyle = '#f4eedb'; c.lineWidth = 2; c.beginPath(); c.moveTo(18, 36); c.quadraticCurveTo(50, 46, 86, 32); c.stroke(); c.fillStyle = '#f4eedb'; c.beginPath(); c.moveTo(50, 9); c.quadraticCurveTo(76, 22, 74, 34); c.quadraticCurveTo(60, 38, 50, 37); c.fill(); c.beginPath(); c.moveTo(46, 14); c.quadraticCurveTo(34, 26, 28, 35); c.lineTo(46, 37); c.fill();
      for (const [x, y, b, r] of [[132, 28, 1, '#e9c46a'], [226, 34, 0.8, '#9fd3d8']]) { c.fillStyle = r; c.beginPath(); c.moveTo(x - 24 * b, y); c.quadraticCurveTo(x - 4 * b, y - 15 * b, x + 14 * b, y - 1); c.quadraticCurveTo(x + 20 * b, y - 9 * b, x + 27 * b, y - 10 * b); c.quadraticCurveTo(x + 22 * b, y, x + 27 * b, y + 10 * b); c.quadraticCurveTo(x + 20 * b, y + 8 * b, x + 14 * b, y + 1); c.quadraticCurveTo(x - 4 * b, y + 15 * b, x - 24 * b, y); c.fill(); c.fillStyle = '#123c5a'; c.beginPath(); c.arc(x - 14 * b, y - 2, 2, 0, 7); c.fill(); c.strokeStyle = '#123c5a'; c.lineWidth = 1.3; c.beginPath(); c.arc(x - 12 * b, y, 8 * b, -1, 1); c.stroke(); }
      c.strokeStyle = '#f4eedb'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(168, 46); c.quadraticCurveTo(178, 16, 200, 10); c.stroke(); c.lineWidth = 1.2; c.beginPath(); c.moveTo(200, 10); c.lineTo(201, 36); c.stroke(); c.beginPath(); c.arc(198, 37, 3, 0, 3.4); c.stroke(); c.restore(); } });
  const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 8; return d;
}
// dokudan parça alan yüzey: f(u, v) → [x, y, z]
function yuzey(ad, n, m, f) {
  const [x, y, w, h] = YER[ad], p = [], uv = [], ix = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const u = i / n, v = j / m; p.push(...f(u, v)); uv.push((x + 1 + u * (w - 2)) / 1024, 1 - (y + 1 + v * (h - 2)) / 1024); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1; ix.push(a, c, b, b, c, c + 1); }
  return { p, uv, ix };
}
function topla(l) {
  const p = [], uv = [], ix = []; for (const y of l) { const k = p.length / 3; p.push(...y.p); uv.push(...y.uv); for (const i of y.ix) ix.push(i + k); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const duz = (ad, o, a, b) => yuzey(ad, 1, 1, (u, v) => o.map((q, i) => q + a[i] * u + b[i] * v)); // köşe, sağa giden kenar, aşağı giden kenar
// gövde yüzüne yapışan süs: s boydan, y kot; dışa pay kadar taşar
const govdede = (k, s, y, pay = 0.012) => [k * (kesitS(s, y) + pay), y, kesitZ(s, y)];

export function donatKur(tekne) {
  const g = new THREE.Group(); g.name = 'donanim'; tekne.add(g);
  const D = doku(), kumas = new THREE.MeshStandardMaterial({ map: D, roughness: 0.92, side: THREE.DoubleSide, alphaTest: 0.35 }), boya = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
  // seçilen süs: [kamara, üst kat, kıç] · 0 geleneksel, 1 denizci, 2 sade (teknesus.js). İki ağın geometrisi seçimle yeniden kurulur, ağ sayısı değişmez
  let T = [0, 0, 0], ust = null, agP = [];
  const AG = [0, -7.2], PN = [0, -6.79];
  // telli flama: direkten başa
  const F0 = [0, 5.0, -5.95], F1 = [0, 1.72, -8.82], ip = (t) => [0, F0[1] + (F1[1] - F0[1]) * t - Math.sin(t * Math.PI) * 0.16, F0[2] + (F1[2] - F0[2]) * t], renk = ['#e30a17', '#f7f3e6', '#1f6fa8', '#f2c230', '#2f8f5b'];
  const kumasKur = () => {
  // ---- dokulu parçalar
  const Y = [
    yuzey(['kilim', 'haliD', 'hasir'][T[0]], 1, 16, (u, v) => [-0.36 + 0.72 * u, 0.212 + Math.max(0, Math.sin(v * 23)) * 0.004, -5.12 + 1.62 * v]),
    duz('tabela', [-0.3, 2.33, -3.115], [0.6, 0, 0], [0, -0.15, 0]),
    duz('takvim', [-0.86, 1.7, -3.235], [-0.19, 0, 0], [0, -0.28, 0]),
    duz('masallah', [0.68, 2.37, -3.105], [0.27, 0, 0], [0, -0.27, 0]),
    duz('besmele', [-0.93, 2.215, -3.78], [0, 0, -0.88], [0, -0.22, 0]),
    duz('friz', [0.56, 1.06, -3.14], [0.68, 0, 0], [0, -0.0425, 0]), duz('friz', [-1.24, 1.06, -3.14], [0.68, 0, 0], [0, -0.0425, 0]),
    yuzey('havlu', 1, 6, (u, v) => [-0.585 + Math.sin(v * 3) * 0.012, 0.93 - 0.34 * v, -4.15 + 0.24 * u]),
    // kıç aynasında oymalı ad levhası (bağlama limanı)
    yuzey('oyma', 14, 4, (u, v) => { const x = -2.35 + 1.55 * u, w = genislik(KIC); return [x, 0.86 + 0.05 * Math.sin(u * Math.PI) - 0.42 * v, KIC + KIC_BOMBE * (1 - (x / w) ** 2) + 0.05]; }),
    yuzey('bas', 10, 6, (u, v) => { const x = 0.95 + 1.1 * u, w = genislik(KIC); return [x, 0.84 - 0.42 * v, KIC + KIC_BOMBE * (1 - (x / w) ** 2) + 0.02]; }),
  ];
  for (const k of [-1, 1]) {
    Y.push(yuzey('goz', 8, 6, (u, v) => { const s = 0.05 + 0.021 * (k > 0 ? 1 - u : u); return govdede(k, s, kupesteS(s) - 0.17 - 0.36 * v, 0.016); }));
    Y.push(yuzey('bas', 12, 8, (u, v) => { const s = 0.082 + 0.042 * u; return govdede(k, s, kupesteS(s) - 0.12 - 0.44 * v, 0.014); }));
    for (let i = 0; i < 4; i++) Y.push(yuzey('serit', 40, 3, (u, v) => { const s = 0.13 + (i + (k < 0 ? u : 1 - u)) * 0.215, t = kupesteS(s); return govdede(k, s, 0.3 + (0.77 - 0.26 * v - 0.3) * (t - 0.3) / 0.5); }));
    // camların üstünde dantel perde
    if (T[0] < 2) Y.push(yuzey(T[0] ? 'tente' : 'dantel', 12, 1, (u, v) => { const z = -5.1 + 1.75 * u; return [k * (1.075 + (z + 5.1) * 0.03 - 0.02 * v), 2.36 - 0.17 * v, z]; }));
  }
  // kabarık kilim minderler (sedirin iki ucunda)
  for (const [ad, z, a] of [['minder', -4.95, 0.28], ['minder2', -3.72, -0.24]]) for (const yuz of [-1, 1]) Y.push(yuzey([ad, 'cizgi', 'keten'][T[0]], 8, 8, (u, v) => {
    const kab = 0.075 * (1 - (2 * u - 1) ** 4) * (1 - (2 * v - 1) ** 4), x = yuz * kab, y = 0.19 - 0.38 * v, q = 0.38 * (yuz > 0 ? 1 - u : u) - 0.19, e = 0.32; // sırta yaslı
    const xx = x * Math.cos(e) + y * Math.sin(e), yy = -x * Math.sin(e) + y * Math.cos(e); return [0.93 + xx * Math.cos(a) + q * Math.sin(a) * 0.4, 0.955 + yy, z + q * Math.cos(a) + xx * Math.sin(a)];
  }));
  ust = ustKat(Y, yuzey, T[1]);
  const q = topla(Y); kamaraKaldir(q.attributes.position, (x, y) => y > 2.6); return q;
  };
  const boyaKur = () => {
  // ---- köşe renkli parçalar
  const u = usta(), kut = (w, h, d, r, x, y, z, ry = 0, rx = 0) => u.kutu(w, h, d, r, x, y, z, ry, rx), sil = (r1, r2, h, r, x, y, z, n = 12, rx = 0, rz = 0) => u.koy(new THREE.CylinderGeometry(r1, r2, h, n), r, x, y, z, rx, 0, rz), top = (r, k, x, y, z, a = 9, b = 7) => u.koy(new THREE.SphereGeometry(r, a, b), k, x, y, z), hal = (r, k, m, x, y, z, rx = 0, ry = 0, a = 14) => u.koy(new THREE.TorusGeometry(r, k, 5, a), m, x, y, z, rx, ry);
  const rnd = ((t) => () => ((t = (t * 16807) % 2147483647) / 2147483647))(4711);
  kut(0.64, 0.17, 0.02, '#5b3519', 0, 2.255, -3.13);
  kut(0.2, 0.29, 0.006, '#d8d2c0', -0.955, 1.56, -3.2295); // takvimin arkası
  // zeytinyağı tenekesinde sardunya ve fesleğen
  const saksi = (x, y, z, cicek, teneke) => {
    kut(0.17, 0.2, 0.17, teneke, x, y + 0.1, z, 0.2); kut(0.175, 0.05, 0.175, '#e9dfc0', x, y + 0.1, z, 0.2); kut(0.15, 0.01, 0.15, '#3b271a', x, y + 0.2, z, 0.2);
    for (let i = 0; i < 38; i++) { const a = rnd() * TAU, r = 0.03 + rnd() * 0.11, h = 0.22 + rnd() * 0.17; const rr = 0.032 + rnd() * 0.02; u.koy(new THREE.SphereGeometry(rr, 8, 4).scale(1, 0.3, 0.86).rotateZ(-0.35 - rnd() * 0.5).rotateY(-a), ['#3f7a34', '#4d8c3c', '#2f6630'][i % 3], x + Math.cos(a) * r, y + h, z + Math.sin(a) * r); if (i % 3 === 0) sil(0.003, 0.004, h - 0.19, '#5a7a3a', x + Math.cos(a) * r * 0.8, y + 0.19 + (h - 0.19) / 2, z + Math.sin(a) * r * 0.8, 5); }
    if (cicek) for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.4, r = 0.05 + rnd() * 0.07, h = 0.4 + rnd() * 0.08; sil(0.004, 0.004, 0.14, '#4d8c3c', x + Math.cos(a) * r, y + h - 0.07, z + Math.sin(a) * r, 4); for (let j = 0; j < 7; j++) top(0.017, cicek[j % 2], x + Math.cos(a) * r + (rnd() - 0.5) * 0.05, y + h + (rnd() - 0.5) * 0.035, z + Math.sin(a) * r + (rnd() - 0.5) * 0.05, 5, 4); }
  };
  saksi(-0.93, 0.2, -2.93, [['#d42a3a', '#e8495a'], ['#f3f0ea', '#dfe8f2'], null][T[0]], ['#e0b52f', '#1d3f66', '#b9a888'][T[0]]); saksi(-1.1, 0.987, -3.4, null, ['#c8452f', '#2f6f9a', '#b9a888'][T[0]]);
  // başaltında ağ yığını, mantarları ve kurşun yakası
  top(0.2, '#1f5a4a', AG[0], 0.2, AG[1], 10, 6);
  for (let i = 0; i < 40; i++) { const k = i / 40, a = i * 2.4, r = 0.2 * Math.sqrt(1 - k), n = 0.06 + rnd() * 0.06; u.koy(new THREE.TorusGeometry(n, 0.011 + rnd() * 0.012, 4, 9), ['#2f7f6a', '#256a58', '#3a917a', '#2a7462'][i % 4], AG[0] + Math.cos(a) * r, 0.22 + k * 0.2, AG[1] + Math.sin(a) * r, Math.PI / 2 + (rnd() - 0.5) * 1.1, rnd() * 3, 0); }
  for (let i = 0; i < 15; i++) { const a = i * 0.83, r = 0.12 + (i % 4) * 0.055; u.koy(new THREE.CylinderGeometry(0.028, 0.028, 0.05, 8), ['#e8862e', '#f0ead8', '#d8492f'][i % 3], AG[0] + Math.cos(a) * r, 0.45 - r * 0.7 + 0.03, AG[1] + Math.sin(a) * r, 1.2, a); }
  for (let i = 0; i < 4; i++) hal(0.13 + i * 0.03, 0.007, '#efe3c0', AG[0], 0.41 - i * 0.045, AG[1], Math.PI / 2 + 0.15, i, 18);
  // pinter (ahtapot/karides sepeti)
  for (let i = 0; i < 5; i++) hal(0.17, 0.011, '#9a6b3a', PN[0], 0.24 + i * 0.075, PN[1], Math.PI / 2, 0, 16);
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; sil(0.006, 0.006, 0.31, '#b98a55', PN[0] + Math.cos(a) * 0.17, 0.39, PN[1] + Math.sin(a) * 0.17, 4); } sil(0.07, 0.17, 0.09, '#8a5a33', PN[0], 0.58, PN[1], 12); top(0.05, '#e8862e', PN[0] + 0.05, 0.65, PN[1], 8, 6);
  ust.kur(u, { kut, sil, top, hal, saksi });
  // roda edilmiş halatlar
  for (const [x, z] of [[-0.62, -7.35], [0.6, -7.42]]) for (let i = 0; i < 6; i++) hal(0.075 + (i % 3) * 0.028, 0.013, i % 2 ? '#d9c79a' : '#cdb988', x, 0.215 + (i / 3 | 0) * 0.024, z, Math.PI / 2, i, 18);
  for (let i = 0; i < 10; i++) u.boru(ip(i / 10), ip((i + 1) / 10), 3, 0.005, '#e8e0c8');
  // kıç küpeştelerinin içine asılı ağlar: mantar yakalı, aralarında cam şamandıralar; üstüne basılmaz, küpeşteyi kapatmaz
  agP = [];
  // denizci: kalın halat sarkması ve kırmızı beyaz can simidi; sade: tek ince halat
  if (T[2]) for (const k of [-1, 1]) {
    const z0 = KIC - 1.95, z1 = KIC - 0.5, n = (w) => { const z = z0 + (z1 - z0) * w; return [k * (genislik(z) - 0.16), kupeste(z) - 0.03 - Math.abs(Math.sin(w * Math.PI * 2)) * (T[2] > 1 ? 0.04 : 0.11), z]; }, r = T[2] > 1 ? 0.009 : 0.016;
    for (let i = 0; i < 24; i++) u.boru(n(i / 24), n((i + 1) / 24), 7, r, i % 2 ? '#e7dcc0' : '#d8caa4');
    if (T[2] === 1) {
      for (const w of [0, 0.5, 1]) { const [x, y, z] = n(w); top(0.034, '#1d3f66', x, y, z, 10, 8); u.boru([x, y, z], [x, y - 0.13, z], 6, 0.013, '#d8caa4'); u.koy(new THREE.ConeGeometry(0.026, 0.07, 8), '#e7dcc0', x, y - 0.15, z); }
      const [x, y, z] = n(0.25); for (let i = 0; i < 8; i++) u.koy(new THREE.TorusGeometry(0.16, 0.037, 8, 6, TAU / 8).rotateZ(i * TAU / 8), i % 2 ? '#f4f0e4' : '#d0342a', x - k * 0.05, y - 0.19, z, 0, Math.PI / 2, 0);
    }
  }
  else for (const k of [-1, 1]) {
    const z0 = KIC - 1.95, z1 = KIC - 0.5, G = 34, H = 9, n = (i, j) => { const w = i / G, d = j / H, z = z0 + (z1 - z0) * w, yay = Math.abs(Math.sin(w * Math.PI * 2)); return [k * (genislik(z) - 0.15 - 0.03 * Math.sin(d * 2.6) - 0.012 * Math.sin(i * 1.9 + j)), kupeste(z) - 0.02 - yay * 0.09 - d * (0.27 + yay * 0.1 + 0.03 * Math.sin(i * 1.3)), z + 0.014 * Math.sin(j * 2 + i)]; };
    for (let j = 0; j < H; j++) for (let i = j % 2; i <= G; i += 2) for (const d of [-1, 1]) if (i + d >= 0 && i + d <= G) agP.push(...n(i, j), ...n(i + d, j + 1));
    for (let i = 0; i < G; i += 2) u.boru(n(i, 0), n(i + 2, 0), 4, 0.007, '#e7dcc0');
    for (let i = 2; i < G; i += 4) { const [x, y, z] = n(i, 0); u.koy(new THREE.CylinderGeometry(0.023, 0.023, 0.05, 8), i % 8 === 2 ? '#e8862e' : '#d9b98a', x, y, z, Math.PI / 2); }
    for (const [w, r, c] of [[0.27, 0.062, '#3f9d8a'], [0.35, 0.05, '#5fb6c4'], [0.77, 0.066, '#4c9a55']]) { const [x, y, z] = n(Math.round(w * G), 5); top(r, c, x - k * (r + 0.004), y, z, 14, 10); for (const [rx, ry] of [[0, 0], [0, Math.PI / 2], [Math.PI / 2, 0]]) hal(r + 0.003, 0.004, '#d9c79a', x - k * (r + 0.004), y, z, rx, ry, 16); }
  }
  const q = u.bitir(); kamaraKaldir(q.attributes.position, (x, y, z) => y > 2.6 || (Math.abs(x) < 0.03 && z < -5.94)); return q;
  };
  const kg = new THREE.Mesh(kumasKur(), kumas); kg.receiveShadow = true; g.add(kg);
  const ag = new THREE.Mesh(boyaKur(), boya); ag.castShadow = ag.receiveShadow = true; g.add(ag);
  // ---- sallananlar
  const sark = (x, y, z, kur, agir) => { const s = new THREE.Group(), w = usta(); s.position.set(x, y, z); kur(w); const m = new THREE.Mesh(w.bitir(), boya); m.castShadow = true; s.add(m); s.userData.agir = agir; g.add(s); return s; };
  const nazar = (w, y, r) => { w.koy(new THREE.CylinderGeometry(r, r, 0.012, 16), '#1746b8', 0, y, 0, Math.PI / 2); for (const [k, c, o] of [[0.64, '#f7f7f2', 0.0135], [0.42, '#4fb4e6', 0.015], [0.21, '#0b0d12', 0.0165]]) w.koy(new THREE.CylinderGeometry(r * k, r * k, o, 14), c, 0, y, 0, Math.PI / 2); };
  const boncuk = sark(0.32, 2.37 + YUKSEK, -3.42, (w) => { w.boru([0, 0, 0], [0, -0.09, 0], 4, 0.003, '#d9c79a'); nazar(w, -0.13, 0.036); nazar(w, -0.2, 0.027); nazar(w, -0.255, 0.02); w.koy(new THREE.ConeGeometry(0.014, 0.07, 7), '#d42a3a', 0, -0.31, 0); }, 1);
  const biber = sark(-1.16, 2.37 + YUKSEK, -2.95, (w) => { w.boru([0, 0, 0], [0, -0.36, 0], 4, 0.004, '#d9c79a'); for (let i = 0; i < 22; i++) { const a = i * 2.4; w.koy(new THREE.ConeGeometry(0.0135, 0.085, 6), ['#b3201c', '#d13a24', '#8f1a18'][i % 3], Math.cos(a) * 0.03, -0.1 - i * 0.012, Math.sin(a) * 0.03, Math.PI + Math.sin(a) * 0.55, 0, Math.cos(a) * -0.55); } }, 0.8);
  // çiroz: ipe dizili kurutulmuş uskumru; sünger demeti; dümencinin tespihi
  const ciroz = sark(-1.38, 2.3 + YUKSEK, -3.12, (w) => { w.boru([0, 0.05, -0.2], [0, 0.05, 0.2], 5, 0.008, '#8a5a33'); w.boru([0, 0.09, 0], [0, 0.05, 0], 4, 0.004, '#d9c79a'); for (let i = 0; i < 5; i++) { const z = -0.17 + i * 0.085, b = 0.2 + (i % 3) * 0.018; w.boru([0, 0.05, z], [0, -0.01, z], 3, 0.003, '#d9c79a'); const e = (r1, r2, h, y, c) => { const q = new THREE.CylinderGeometry(r1, r2, h, 7); q.scale(0.5, 1, 1); w.koy(q, c, 0, y, z); }; e(0.007, 0.019, b * 0.18, -0.01 - b * 0.09, '#a58a5c'); e(0.019, 0.021, b * 0.32, -0.01 - b * 0.34, i % 2 ? '#8f8a78' : '#7f8a8c'); e(0.021, 0.005, b * 0.42, -0.01 - b * 0.71, '#b39a68'); w.kutu(0.004, 0.035, 0.044, '#8c744a', 0, -0.03 - b * 0.96, z); } }, 0.9);
  ciroz.rotation.y = 0.95;
  const sunger = sark(1.3, 2.36 + YUKSEK, -3.45, (w) => { w.boru([0, 0, 0], [0, -0.34, 0], 4, 0.005, '#d9c79a'); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.055 + (i % 3) * 0.012, q = new THREE.IcosahedronGeometry(r, 1), p = q.attributes.position; for (let j = 0; j < p.count; j++) { const s = 0.88 + 0.2 * Math.abs(Math.sin(p.getX(j) * 210 + p.getY(j) * 170 + p.getZ(j) * 130)); p.setXYZ(j, p.getX(j) * s, p.getY(j) * s, p.getZ(j) * s); } w.koy(q, ['#d9b25e', '#c99a48', '#e3c47c'][i % 3], Math.cos(a) * 0.055, -0.08 - i * 0.032, Math.sin(a) * 0.055); } }, 0.9);
  const tespih = sark(-0.3, 2.3 + YUKSEK, -5.02, (w) => { for (let i = 0; i < 25; i++) { const a = i / 25 * TAU; w.koy(new THREE.SphereGeometry(0.008, 6, 5), i % 8 ? '#8f2f1c' : '#d9a13a', Math.sin(a) * 0.045, -0.11 - Math.cos(a) * -0.1, 0); } w.boru([0, 0.05, 0], [0, -0.01, 0], 3, 0.002, '#7c241d'); w.koy(new THREE.CylinderGeometry(0.005, 0.005, 0.03, 6), '#d9a13a', 0, -0.23, 0); w.koy(new THREE.ConeGeometry(0.012, 0.05, 7), '#7c241d', 0, -0.265, 0); }, 0.6);
  const fenerS = sark(1.16, 2.37 + YUKSEK, -2.95, (w) => { w.boru([0, 0, 0], [0, -0.05, 0], 4, 0.004, '#444'); w.koy(new THREE.CylinderGeometry(0.03, 0.062, 0.04, 12), '#a8782c', 0, -0.07, 0); w.koy(new THREE.CylinderGeometry(0.065, 0.075, 0.045, 12), '#a8782c', 0, -0.255, 0); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; w.koy(new THREE.CylinderGeometry(0.004, 0.004, 0.15, 4), '#8a5f20', Math.cos(a) * 0.062, -0.16, Math.sin(a) * 0.062); } }, 1.2);
  const alev = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.052, 0.13, 12), new THREE.MeshBasicMaterial({ color: 0xffd38a, transparent: true, opacity: 0.35 })); alev.position.y = -0.16; fenerS.add(alev);
  // denizci kamarada: file içinde üç cam şamandıra
  const camS = sark(-1.16, 2.37 + YUKSEK, -2.95, (w) => { w.boru([0, 0, 0], [0, -0.4, 0], 4, 0.005, '#d9c79a'); for (const [y, r, c] of [[-0.12, 0.05, '#5fb6c4'], [-0.24, 0.06, '#3f9d8a'], [-0.375, 0.052, '#2f6f9a']]) { w.koy(new THREE.SphereGeometry(r, 14, 10), c, 0, y, 0); for (const [rx, ry] of [[0, 0], [0, Math.PI / 2], [Math.PI / 2, 0]]) w.koy(new THREE.TorusGeometry(r + 0.002, 0.004, 5, 16), '#e7dcc0', 0, y, 0, rx, ry); } }, 1.1); camS.visible = false;
  const agG = new THREE.BufferGeometry(); agG.setAttribute('position', new THREE.Float32BufferAttribute(agP, 3)); const agC = new THREE.LineSegments(agG, new THREE.LineBasicMaterial({ color: 0x2f8573 })); g.add(agC);
  // flamalar rüzgârda kıpırdar
  const N = 14, fg = new THREE.BufferGeometry(), fp = new Float32Array(N * 9), fr = new Float32Array(N * 9), C = new THREE.Color(), fl = [];
  for (let i = 0; i < N; i++) { const a = ip((i + 0.6) / N), b = ip((i + 1.15) / N); fl.push([a, b]); C.set(renk[i % 5]); for (let j = 0; j < 3; j++) C.toArray(fr, i * 9 + j * 3); }
  fg.setAttribute('position', new THREE.BufferAttribute(fp, 3)); fg.setAttribute('color', new THREE.BufferAttribute(fr, 3));
  const flama = new THREE.Mesh(fg, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); flama.frustumCulled = false; g.add(flama);
  g.add(bordaKur());
  const flamaCiz = (t, r) => { fl.forEach(([a, b], i) => { const s = Math.sin(t * (3.4 + r * 4) + i * 1.7) * (0.05 + r * 0.09) + r * 0.09; fp.set([...a, ...b, s, (a[1] + b[1]) / 2 - 0.2 + Math.abs(s) * 0.35, (a[2] + b[2]) / 2 + 0.03 + s * 0.4], i * 9); }); fg.attributes.position.needsUpdate = true; };
  flamaCiz(0, 0.3); fg.computeVertexNormals(); fg.computeBoundingSphere();
  // gece ampulleri: çatı saçağında ve telde
  const amp = [], ip2 = []; for (let i = 0; i <= 8; i++) amp.push([-1.6 + i * 0.4, 2.4 - Math.sin((i % 4) / 4 * Math.PI) * 0.035, -1.62]); amp.push(...ust.ampul); for (let i = 1; i < 9; i++) { const q = ip(i / 9); amp.push([q[0], q[1] + 0.03, q[2]]); }
  const ampul = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 7, 5), new THREE.MeshBasicMaterial({ color: 0xfff2d8 }), amp.length), M = new THREE.Matrix4(); amp.forEach((q, i) => ampul.setMatrixAt(i, M.makeTranslation(...q))); ampul.frustumCulled = false; g.add(ampul);
  ESYA.push([AG[0], AG[1], 0.24], [PN[0], PN[1], 0.18], [-0.93, -2.93, 0.1]);
  const vakitT = namazTabela(tekne, [-0.92, 2.0, -3.09]); let onceki = -1, vakitS = -9;
  return {
    sus(l) {
      if (l.every((x, i) => x === T[i])) return; T = [...l];
      kg.geometry.dispose(); kg.geometry = kumasKur(); ag.geometry.dispose(); ag.geometry = boyaKur();
      biber.visible = ciroz.visible = sunger.visible = !T[0]; camS.visible = T[0] === 1; agC.visible = !T[2];
    },
    vakit(v) { const yan = v === 'gece' || v === 'batim'; ampul.material.color.set(yan ? 0xffc870 : 0xf6f0e2); alev.material.opacity = yan ? 1 : 0.35; alev.material.color.set(yan ? 0xffb552 : 0xf3ead6); },
    guncelle(t, ruzgar, sal) {
      if (Math.abs(t - vakitS) > 1) { vakitS = t; vakitT.guncelle(); }
      const a = grafik.d.insanKare > 1 ? Math.floor(t * 15) : t; if (a === onceki) return; onceki = a;
      const [yat, bas] = sal, r = Math.min(1, ruzgar);
      for (const [i, s] of [boncuk, biber, fenerS, ciroz, sunger, tespih, camS].entries()) { const k = s.userData.agir; s.rotation.z = -yat + Math.sin(t * 2.1 / k + i) * 0.035; s.rotation.x = -bas + Math.sin(t * 1.7 / k + i * 2) * (0.03 + (i ? r * 0.06 : 0)); }
      if (grafik.d.zerre) flamaCiz(t, r);
    },
  };
}
