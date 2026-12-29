// Teknenin küçük mescidi: merdivenin dibinde, holden başa doğru açılan kapının ardında; kapısında tabelası. Duvarları altkat.js'te; burada yazılar, seccadeler ve küçük eşya var.
// Işıktan etkilenmez, tek ağ + kıble ibresi. Yalnız alt kattayken çizilir.
import * as THREE from 'three';
import { usta } from './filo.js';
import { ALT } from './tekne.js';
import { SEHIR } from './namaz.js';
import { ayar } from './ayar.js';

// eşya yerleri on–arka ölçüsünde yazılıdır; X ve Z onları teknedeki yerine (yarım tur dönük) taşır
export const MESCIT = { on: 5.36, arka: 7.0, kapi: 0.36, ust: 1.74, sag: 1.05, X: (x) => -0.4 - x, Z: (z) => 4.58 - z };
export const BESMELE = 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ', MASALLAH = 'ما شاء الله';
export const HAT = '"Aldhabi", "Traditional Arabic", "Arabic Typesetting", "Amiri", "Noto Naskh Arabic", "Geeza Pro", "Al Nile", serif';
// yazıyı verilen genişliğe sığdırır
export function hatYaz(c, yazi, x, y, en, b, renk) { c.save(); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${b}px ${HAT}`; const w = c.measureText(yazi).width; if (w > en) c.font = `${b * en / w}px ${HAT}`; c.fillStyle = renk; c.fillText(yazi, x, y); c.restore(); }
export const mescitte = (k) => k.kat === -1 && k.z < -0.8 && k.x < 1;
// kıblenin kuzeyden derecesi (seçili şehre göre) ve teknenin başına göre yönü
const R = Math.PI / 180;
export function kible() { const [, en, boy] = SEHIR[ayar.namazSehir] || SEHIR.ankara, d = (39.8262 - boy) * R; return Math.atan2(Math.sin(d), Math.cos(en * R) * Math.tan(21.4225 * R) - Math.sin(en * R) * Math.cos(d)) / R; }
// bakışa göre sözle yön: h tekne açısı, yaw bakış
export function kibleYonu(h, yaw) { const a = (((kible() * R + h + yaw) / R) % 360 + 540) % 360 - 180, m = Math.abs(a), s = a > 0; return m < 15 ? 'tam önünde' : m < 65 ? (s ? 'sağ' : 'sol') + ' önünde' : m < 115 ? (s ? 'sağında' : 'solunda') : m < 165 ? (s ? 'sağ' : 'sol') + ' arkanda' : 'tam arkanda'; }

const YER = { sec1: [0, 0, 256, 512], sec2: [256, 0, 256, 512], hat: [512, 0, 512, 192], tabela: [512, 192, 384, 112], kitap: [896, 192, 128, 176], pano: [512, 320, 192, 192] };
function doku() {
  const t = document.createElement('canvas'); t.width = 1024; t.height = 512; const c = t.getContext('2d');
  const ic = (ad, f) => { const [x, y, w, h] = YER[ad]; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); f(w, h); c.restore(); };
  const lale = (x, y, b, r) => { c.fillStyle = r; c.beginPath(); c.moveTo(x, y + b * 0.5); c.bezierCurveTo(x - b * 0.62, y + b * 0.35, x - b * 0.42, y - b * 0.2, x - b * 0.4, y - b * 0.62); c.quadraticCurveTo(x - b * 0.16, y - b * 0.34, x, y - b * 0.78); c.quadraticCurveTo(x + b * 0.16, y - b * 0.34, x + b * 0.4, y - b * 0.62); c.bezierCurveTo(x + b * 0.42, y - b * 0.2, x + b * 0.62, y + b * 0.35, x, y + b * 0.5); c.fill(); };
  // seccade: mihrap kemeri, kandil, iki yanda sütun, kenarda çiçek bordürü, püskül
  const seccade = (w, h, ana, koyu, altin, acik) => {
    c.fillStyle = '#efe5c9'; for (let i = 0; i < w; i += 7) { c.fillRect(i, 0, 4, 18); c.fillRect(i, h - 18, 4, 18); }
    c.fillStyle = koyu; c.fillRect(0, 16, w, h - 32); c.strokeStyle = altin; c.lineWidth = 3; c.strokeRect(7, 23, w - 14, h - 46); c.strokeRect(37, 53, w - 74, h - 106);
    for (let y = 40; y < h - 30; y += 30) for (const x of [22, w - 22]) { lale(x, y, 15, (y / 30 | 0) % 2 ? acik : altin); } for (let x = 52; x < w - 40; x += 30) for (const y of [38, h - 38]) lale(x, y, 15, (x / 30 | 0) % 2 ? altin : acik);
    c.save(); c.beginPath(); c.rect(39, 55, w - 78, h - 110); c.clip(); c.fillStyle = koyu; c.fillRect(39, 55, w - 78, h - 110);
    const o = w / 2, kemer = (p) => { c.beginPath(); c.moveTo(48 + p, h - 60 - p); c.lineTo(48 + p, 190); c.bezierCurveTo(50 + p, 140 + p, o - 26, 128 + p, o, 74 + p * 1.6); c.bezierCurveTo(o + 26, 128 + p, w - 50 - p, 140 + p, w - 48 - p, 190); c.lineTo(w - 48 - p, h - 60 - p); c.closePath(); };
    kemer(0); c.fillStyle = altin; c.fill(); kemer(4); c.fillStyle = ana; c.fill(); kemer(10); c.strokeStyle = acik; c.lineWidth = 1.5; c.stroke();
    for (const x of [58, w - 58]) lale(x, 96, 30, altin);
    c.strokeStyle = altin; c.lineWidth = 2; c.beginPath(); c.moveTo(o, 100); c.lineTo(o, 168); c.stroke(); c.fillStyle = altin; c.beginPath(); c.moveTo(o - 9, 168); c.lineTo(o + 9, 168); c.quadraticCurveTo(o + 24, 194, o + 7, 208); c.lineTo(o - 7, 208); c.quadraticCurveTo(o - 24, 194, o - 9, 168); c.fill(); c.fillStyle = '#fff2c4'; c.beginPath(); c.ellipse(o, 189, 6, 9, 0, 0, 7); c.fill();
    for (const [x, y, b] of [[o, 400, 46], [o - 34, 420, 28], [o + 34, 420, 28]]) { c.strokeStyle = acik; c.beginPath(); c.moveTo(o, 446); c.quadraticCurveTo(x, 446, x, y + b * 0.4); c.stroke(); lale(x, y, b, b > 40 ? altin : acik); }
    c.restore(); for (let i = 16; i < h - 16; i += 3) { c.fillStyle = `rgba(10,6,4,${0.05 + (i * 7 % 5) * 0.012})`; c.fillRect(0, i, w, 1.3); }
  };
  ic('sec1', (w, h) => seccade(w, h, '#1f6b4c', '#123c2c', '#d9b25a', '#efe2bd')); ic('sec2', (w, h) => seccade(w, h, '#8a2a2c', '#4a1518', '#d9b25a', '#efe2bd'));
  ic('hat', (w, h) => { c.fillStyle = '#5b3519'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9b25a'; c.lineWidth = 8; c.strokeRect(12, 12, w - 24, h - 24); c.fillStyle = '#0f2f28'; c.fillRect(20, 20, w - 40, h - 40); c.strokeStyle = '#d9b25a'; c.lineWidth = 1.5; c.strokeRect(29, 29, w - 58, h - 58); for (const [x, y] of [[44, 44], [w - 44, 44], [44, h - 40], [w - 44, h - 40]]) lale(x, y, 16, '#b8913f'); hatYaz(c, BESMELE, w / 2, h / 2 + 6, w - 110, 104, '#f3d98c'); });
  ic('tabela', (w, h) => { c.fillStyle = '#6b3d1e'; c.fillRect(0, 0, w, h); for (let i = 0; i < 28; i++) { c.strokeStyle = `rgba(35,14,4,${0.12 + i % 4 * 0.05})`; c.beginPath(); c.moveTo(0, i * 4); c.bezierCurveTo(w / 3, i * 4 + 5, w * 0.7, i * 4 - 5, w, i * 4 + 2); c.stroke(); } c.strokeStyle = '#e8c878'; c.lineWidth = 4; c.strokeRect(9, 9, w - 18, h - 18); for (const x of [46, w - 46]) lale(x, h / 2 + 4, 34, '#e8c878'); c.font = 'bold 66px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#3a1c0a'; c.fillText('Mescit', w / 2 + 2, h / 2 + 5); c.fillStyle = '#f7e0a0'; c.fillText('Mescit', w / 2, h / 2 + 2); });
  // yeşil ciltli, altın şemseli kapak
  ic('kitap', (w, h) => { c.fillStyle = '#14463a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9b25a'; c.lineWidth = 4; c.strokeRect(8, 8, w - 16, h - 16); c.lineWidth = 1.5; c.strokeRect(15, 15, w - 30, h - 30); c.fillStyle = '#d9b25a'; c.beginPath(); c.ellipse(w / 2, h / 2, 30, 46, 0, 0, 7); c.fill(); c.fillStyle = '#14463a'; c.beginPath(); c.ellipse(w / 2, h / 2, 24, 39, 0, 0, 7); c.fill(); for (let i = 0; i < 6; i++) { c.save(); c.translate(w / 2, h / 2); c.rotate(i * Math.PI / 3); lale(0, -14, 15, '#d9b25a'); c.restore(); } });
  // kıble pusulasının kadranı
  ic('pano', (w) => { const o = w / 2; c.fillStyle = '#f6f0dc'; c.fillRect(0, 0, w, w); c.strokeStyle = '#7a5a22'; for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36, r = i % 6 ? 0.86 : 0.78; c.lineWidth = i % 6 ? 1.5 : 4; c.beginPath(); c.moveTo(o + Math.sin(a) * o * 0.95, o - Math.cos(a) * o * 0.95); c.lineTo(o + Math.sin(a) * o * r, o - Math.cos(a) * o * r); c.stroke(); } c.fillStyle = '#14463a'; c.font = 'bold 26px Georgia, serif'; c.textAlign = 'center'; c.fillText('Kıble', o, o + 62); });
  const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 8; return d;
}

export function mescitKur(ust) {
  const F = ALT.y, D = doku(), P = [], U = [], I = [], C = [];
  // köşe, sağa giden kenar, aşağı giden kenar; ışık: üst ve alt köşe parlaklığı
  const duz = (ad, o, a, b, g0 = 1, g1 = 1, m = 1) => { const [x, y, w, h] = YER[ad], k = P.length / 3; for (let j = 0; j <= m; j++) for (let i = 0; i < 2; i++) { const v = j / m; P.push(o[0] + a[0] * i + b[0] * v, o[1] + a[1] * i + b[1] * v + (m > 1 ? Math.abs(Math.sin(v * 9)) * 0.004 : 0), o[2] + a[2] * i + b[2] * v); U.push((x + 1 + i * (w - 2)) / 1024, 1 - (y + 1 + v * (h - 2)) / 512); const g = g0 + (g1 - g0) * v; C.push(g, g * 0.95, g * 0.84); } for (let j = 0; j < m; j++) { const q = k + j * 2; I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } };
  // seccadelerin mihrabı kıça bakar
  duz('sec1', [0.61, F + 0.016, 6.88], [-0.56, 0, 0], [0, 0, -1.12], 0.86, 0.95, 10); duz('sec2', [-0.05, F + 0.016, 6.88], [-0.56, 0, 0], [0, 0, -1.12], 0.86, 0.95, 10); duz('sec2', [1.27, F + 0.016, 6.88], [-0.56, 0, 0], [0, 0, -1.12], 0.86, 0.95, 10); duz('sec1', [-0.71, F + 0.016, 6.88], [-0.56, 0, 0], [0, 0, -1.12], 0.86, 0.95, 10);
  duz('hat', [0.5, F + 1.66, MESCIT.arka - 0.03], [-1.0, 0, 0], [0, -0.375, 0], 1.1, 1);
  duz('tabela', [-0.4, F + 1.62, 5.262], [-0.42, 0, 0], [0, -0.1225, 0], 1.02, 0.96);
  duz('kitap', [1.225, F + 1.128, 6.32], [0.13, 0, 0], [0, 0, -0.18], 1, 0.95);
  duz('pano', [-1.35, F + 1.032, 6.28], [0.15, 0, 0], [0, 0, 0.15], 1, 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
  const ag = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: D, vertexColors: true, side: THREE.DoubleSide })); ag.name = 'mescit'; ag.visible = false;
  const u = usta(); u.koy(new THREE.ConeGeometry(0.011, 0.055, 3), '#14463a', 0, 0, -0.034, -Math.PI / 2, 0, 0); u.kutu(0.007, 0.004, 0.05, '#14463a', 0, 0, 0.005); u.kutu(0.007, 0.004, 0.035, '#b3261e', 0, 0, 0.042); u.koy(new THREE.CylinderGeometry(0.007, 0.007, 0.01, 10), '#c9973f', 0, 0.002, 0);
  const ibre = new THREE.Mesh(u.bitir(), new THREE.MeshBasicMaterial({ vertexColors: true })); ibre.position.set(-1.275, F + 1.042, 6.355); ag.add(ibre); ust.add(ag); ag.rotation.y = Math.PI; ag.position.set(MESCIT.X(0), 0, MESCIT.Z(0));
  return { guncelle(acik, h) { ag.visible = acik; if (acik) ibre.rotation.y = -(kible() * R + h) - Math.PI; } };
}
