// Oyun rafı: kutu raftan alınır, elde taşınır, masaya kurulur. Masadaki eski oyun kendi kutusuyla rafa döner.
import * as THREE from 'three';
import { SALON } from './tekne.js';

export const KUTULAR = { okey: 'Okey', pisti: 'İskambil', kule: 'Denge kulesi' };
const RX = 1.73, YER = { okey: [0.88, -0.32, 0.05], pisti: [0.88, 0.05, 0.03], kule: [0.88, 0.28, 0.14] }; // rafta: kat yüksekliği, z, kutunun yarı boyu
const [KX, KZ0] = SALON.kule, MZ = KZ0 - 0.22;

export function rafKur({ tekne, parca, F, konum, bakis, S, bildir, yolla, dolu }) {
  let ust = 'okey', elde = null; const kok = new THREE.Group(), kutu = {}, takim = {}; kok.name = 'oyunraf'; kok.visible = false; tekne.add(kok);
  const ekle = (yap) => { const p = parca(); yap(p); const a = p.ag(); kok.add(a); return a; };
  kutu.okey = ekle((p) => { p.kutu(0.25, 0.085, 0.34, '#7a4523', 0, 0, 0); p.kutu(0.252, 0.006, 0.342, '#c9973f', 0, 0.012, 0); p.kutu(0.17, 0.004, 0.25, '#23684f', 0, 0.043, 0); for (let i = 0; i < 4; i++) for (const k of [0, 1]) { const x = k ? -0.127 : 0, z = (i - 1.5) * 0.055; k ? p.kutu(0.004, 0.036, 0.026, '#fbf6e4', x, -0.017, z) : p.kutu(0.05, 0.004, 0.036, '#fbf6e4', x, 0.046, z); const r = ['#c5281f', '#1f5fae', '#1d1d1f', '#c98b2b'][i]; k ? p.kutu(0.004, 0.014, 0.01, r, x - 0.001, -0.014, z) : p.kutu(0.02, 0.004, 0.012, r, x, 0.0475, z); } });
  kutu.pisti = ekle((p) => { p.kutu(0.1, 0.05, 0.14, '#b3262b', 0, 0, 0); p.kutu(0.102, 0.03, 0.09, '#f6f0e2', 0, 0, 0); p.kutu(0.07, 0.004, 0.1, '#f6f0e2', 0, 0.0245, 0); p.kutu(0.024, 0.004, 0.024, '#b3262b', 0, 0.0262, 0, 0.785); p.kutu(0.004, 0.014, 0.014, '#b3262b', -0.0505, 0, 0); });
  kutu.kule = ekle((p) => { p.kutu(0.12, 0.27, 0.12, '#2c5f73', 0, 0, 0); p.kutu(0.124, 0.05, 0.124, '#e2bd86', 0, 0.112, 0); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) p.kutu(0.003, 0.021, i % 2 ? 0.066 / 3 - 0.002 : 0.066, i % 2 || !j ? ['#e2bd86', '#c99a5e', '#d8ae74'][j] : '#e2bd86', -0.0615, -0.09 + i * 0.024, i % 2 ? (j - 1) * 0.022 : 0); });
  // masadaki takımlar
  takim.okey = ekle((p) => {
    for (const z of [-0.39, 0.39]) { const y = z < 0 ? 1 : -1; p.kutu(0.3, 0.02, 0.06, '#6d4020', 0, 0.01, z); p.kutu(0.3, 0.05, 0.015, '#8d5a30', 0, 0.03, z + y * 0.03); for (let i = 0; i < 9; i++) p.kutu(0.026, 0.038, 0.01, i % 4 === 2 ? '#e9dfc3' : '#fbf6e4', -0.12 + i * 0.03, 0.039, z + y * 0.015); }
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const u = (i * 7 + j * 5) % 3; p.kutu(0.026, 0.024 + u * 0.012, 0.036, '#f0e7cd', -0.06 + i * 0.03, 0.012 + u * 0.006, -0.04 + j * 0.04); }
  });
  takim.pisti = ekle((p) => { p.kutu(0.06, 0.02, 0.088, '#f6f3ea', 0.11, 0.01, 0); p.kutu(0.052, 0.002, 0.08, '#2d6bab', 0.11, 0.021, 0); [[0, 0, 0.1], [0.02, 0.015, -0.25], [-0.01, -0.01, 0.5]].forEach(([x, z, a], i) => { p.kutu(0.06, 0.002, 0.088, i % 2 ? '#fdfcf7' : '#f4f1e6', x, 0.002 + i * 0.002, z, a); p.kutu(0.02, 0.0025, 0.03, i % 2 ? '#1d1d1f' : '#c5281f', x, 0.0025 + i * 0.002, z, a); }); for (const y of [-1, 1]) for (let i = 0; i < 4; i++) p.kutu(0.06, 0.002, 0.088, '#2d6bab', -0.06 + i * 0.04, 0.002 + i * 0.0012, y * 0.36, (i - 1.5) * -0.14 * y); });
  for (const k in takim) takim[k].position.set(KX, F + 0.7455, MZ);
  const D = new THREE.Vector3(), W = new THREE.Vector3(); let sonK = '';
  // rafta bakışa en yakın kutu
  const bakilan = () => { const c = Math.cos(bakis.pitch); D.set(-Math.sin(bakis.yaw) * c, Math.sin(bakis.pitch), -Math.cos(bakis.yaw) * c); let en = -9, s = null; for (const k in kutu) { if (k === elde || k === ust) continue; const [h, z] = YER[k]; W.set(RX - konum.x, h - 1.55, z - konum.z).normalize(); const u = W.dot(D); if (u > en) { en = u; s = k; } } return s; };
  const al = (k) => { elde = k; S.secim(); bildir(`${KUTULAR[k]} kutusu sende. Masaya götür.`, 2.5); };
  return {
    get ust() { return ust; }, get elde() { return elde; }, ust_: (o) => { if (KUTULAR[o]) { ust = o; if (elde === o) elde = null; } },
    rafYazi: () => { if (elde) return ['Oyun rafı', `${KUTULAR[elde]} kutusunu yerine koy`]; const k = bakilan(); return ['Oyun rafı', `${KUTULAR[k]} kutusunu al`]; },
    rafBas() { if (elde) { elde = null; S.secim(); } else al(bakilan()); return true; },
    masaYazi: () => elde && [ `Oyun masası`, `${KUTULAR[elde]} oyununu masaya kur`],
    // masaya kur: başında oynayan varsa beklenir
    kur() { if (dolu()) { bildir('Masada oyun sürüyor, bitince kurarsın.', 2.5); return false; } ust = elde; elde = null; S.dip?.('kaya', 0.3); yolla({ t: 'kutu', o: ust }); return true; },
    birak: (yazi) => { if (elde && yazi) bildir(`${KUTULAR[elde]} kutusu rafa döndü.`, 2); elde = null; },
    adim(altta, oynanan) {
      kok.visible = altta; if (!altta) return; const im = ust + elde + oynanan;
      if (im !== sonK) { sonK = im; for (const k in kutu) { const [h, z, y] = YER[k]; kutu[k].visible = k !== ust; kutu[k].position.set(RX, F + h + 0.014 + (k === 'okey' ? 0.0425 : k === 'pisti' ? 0.025 : 0.135), z); kutu[k].rotation.set(0, 0, 0); } for (const k in takim) takim[k].visible = k === ust && !oynanan; }
      if (elde) { const s = Math.sin(bakis.yaw), c = Math.cos(bakis.yaw), n = Math.sin(performance.now() * 0.004) * 0.004; kutu[elde].position.set(konum.x - s * 0.42, F + (elde === 'kule' ? 1.2 : 1.25) + n, konum.z - c * 0.42); kutu[elde].rotation.set(0, bakis.yaw + (elde === 'kule' ? -Math.PI / 2 : Math.PI / 2), 0); }
    },
    kutu,
  };
}
