// Langırt: 5 gol. Bütün kolların birlikte kayar (yukarı-aşağı), basınca en yakın kolun vurur; basılı tutmak vuruşu güçlendirir.
// İki kişilikte topa kim dokunursa yeni gidişi o bildirir, golü yiyen sayar: gecikme oyuncunun kendi kollarını bozmaz.
import * as THREE from 'three';
import { SALON } from './tekne.js';
import { parlak } from './salon.js';

export const BOY = 0.5, EN = 0.26, R = 0.0165, KALE = 0.085, ADIM = 1 / 240, HEDEF = 5;
// 0. koltuk +z kalesini korur, -z'ye hücum eder. [z, koltuk, adam sayısı, adam arası, kayma payı]
export const KOL = [[0.4375, 0, 1, 0, 0.15], [0.3125, 0, 2, 0.2, 0.145], [0.1875, 1, 3, 0.16, 0.085], [0.0625, 0, 5, 0.1, 0.05], [-0.0625, 1, 5, 0.1, 0.05], [-0.1875, 0, 3, 0.16, 0.085], [-0.3125, 1, 2, 0.2, 0.145], [-0.4375, 1, 1, 0, 0.15]];
const YON = [-1, 1]; // koltuğun hücum yönü (z)
export const adamlar = (k, s) => { const [, , n, a, p] = KOL[k]; return Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * a + s * p); };
// eşli oyunda takımın 0-1. koltuğu savunma (kaleci + iki bek), 2-3. koltuğu hücum (orta saha + forvet) kollarını tutar
export const TEKLI = (k) => KOL[k][1], ESLI = (k) => KOL[k][1] + (KOL[k][2] > 2 ? 2 : 0);
export const yeniTop = (yon = 0, ras = Math.random) => ({ x: (ras() - 0.5) * 0.1, z: 0, vx: (ras() - 0.5) * 0.35, vz: (yon || (ras() < 0.5 ? -1 : 1)) * (0.18 + ras() * 0.12) });

// bir adım: s = kolların yeri, vs = kayma hızı, vuran[koltuk] = { k, g } o an vuran kol; benim(koltuk) = bu cihaz mı yönetiyor
export function adimla(t, s, vs, vuran, benim, ol, sh = TEKLI) {
  const h = Math.hypot(t.vx, t.vz); if (h > 1e-4) { const y = Math.max(0, h - (0.05 + h * 0.12) * ADIM) / h; t.vx *= y; t.vz *= y; }
  if (h < 0.14) { let en = 9, z = 0; for (const [kz] of KOL) if (Math.abs(kz - t.z) < en) { en = Math.abs(kz - t.z); z = kz; } t.vz += Math.sign(z - t.z) * 0.14 * ADIM; const kose = Math.abs(t.z) > 0.36 && Math.abs(t.x) > 0.13; t.vx -= Math.sign(t.x) * (kose || Math.abs(t.x) > EN - 0.05 ? 0.5 : 0.02) * ADIM; }
  const oz = t.z; t.x += t.vx * ADIM; t.z += t.vz * ADIM; if (t.bek > 0) t.bek -= ADIM;
  if (Math.abs(t.x) > EN - R) { t.x = Math.sign(t.x) * (EN - R); if (t.x * t.vx > 0) { t.vx *= -0.78; ol.bant = Math.abs(t.vx); } }
  if (Math.abs(t.z) > BOY - R) { if (Math.abs(t.x) < KALE - R * 0.4) { if (Math.abs(t.z) > BOY + R) { const yiyen = t.z > 0 ? 0 : 1; if (benim(yiyen)) ol.gol = yiyen; else { t.vx = t.vz = 0; t.z = Math.sign(t.z) * (BOY + R); } return; } } else { t.z = Math.sign(t.z) * (BOY - R); if (t.z * t.vz > 0) { t.vz *= -0.7; ol.bant = Math.abs(t.vz); } } }
  for (let k = 0; k < 8; k++) { const [kz, kim] = KOL[k], el = sh(k); if (!benim(el)) continue; const v = vuran[el], vur = v && v.k === k, menzil = vur ? 0.064 : R + 0.007, dz = t.z - kz; if (Math.abs(dz) > menzil && !((oz - kz) * dz < 0)) continue; if (t.bek > 0 && t.kol === k) continue;
    let yakin = 9; for (const x of adamlar(k, s[el])) if (Math.abs(t.x - x) < Math.abs(yakin)) yakin = t.x - x; if (Math.abs(yakin) > 0.013 + R * (vur ? 1.1 : 0.85)) continue; const f = YON[kim];
    if (vur) { const g = 1 + v.g * 2.6, a = Math.max(-0.75, Math.min(0.75, yakin / 0.03 * 0.7 + vs[el] * 0.35)); t.vx = Math.sin(a) * g; t.vz = Math.cos(a) * g * f; t.z = kz + f * (R + 0.008); t.bek = 0.12; t.kol = k; t.son = kim; ol.vur = { kim: el, g: v.g }; continue; }
    if (t.vz * f > 0.35 && t.son === kim) continue; // arkadan kendi topu geliyor: adamlar ayağını kaldırır
    if (t.vz * dz < 0 || (oz - kz) * dz < 0) { const y = Math.sign(oz - kz) || -Math.sign(t.vz); t.z = kz + y * (R + 0.007); const g = Math.abs(t.vz); t.vz = y * g * 0.28; t.vx = t.vx * 0.55 + vs[el] * 0.25 + yakin * 4 * g; if (g > 0.12) { t.son = kim; t.bek = 0.03; t.kol = k; ol.dur = Math.max(ol.dur ?? 0, g); ol.kim = kim; } } }
}
// bilgisayar: topa en yakın ve önündeki kolunu topun geleceği yere kaydırır
export function botDusun(t, el, s, dt, h, ras = Math.random, sh = TEKLI) {
  const kim = el & 1;
  const f = YON[kim]; let k = -1, en = 9; for (let i = 0; i < 8; i++) if (sh(i) === el) { const u = (KOL[i][0] - t.z) * f, m = u > 0.03 ? 9 + u : Math.abs(u) + (t.vz * f < -0.1 ? 0 : 0); if (m < en) { en = m; k = i; } } if (k < 0) k = el > 1 ? (kim ? 2 : 5) : kim ? 7 : 0;
  h.t -= dt; if (h.t <= 0) { h.t = 0.09 + ras() * 0.1; const [kz, , n, a, p] = KOL[k], sure = Math.abs(t.vz) > 0.15 ? Math.min(0.6, Math.max(0, (kz - t.z) / t.vz)) : 0; let x = t.x + t.vx * sure; const B = EN - R; if (x > B) x = 2 * B - x; else if (x < -B) x = -2 * B - x; x += (ras() + ras() - 1) * 0.036; let iyi = 9; for (let i = 0; i < n; i++) { const y = (x - (i - (n - 1) / 2) * a) / p, c = Math.abs(y - s) + (Math.abs(y) > 1 ? 5 : 0); if (c < iyi) { iyi = c; h.s = Math.max(-1, Math.min(1, y)); } } }
  h.v += (Math.max(-2.2, Math.min(2.2, (h.s - s) * 9)) - h.v) * Math.min(1, dt * 12); const yeni = Math.max(-1, Math.min(1, s + h.v * dt)), dz = Math.abs(t.z - KOL[k][0]);
  if (dz < 0.06 && adamlar(k, yeni).some((x) => Math.abs(x - t.x) < 0.026)) { h.b += dt; if (h.b > h.bek) { h.b = 0; h.bek = 0.12 + ras() * 0.35; return [yeni, { k, g: 0.15 + ras() * 0.6 }]; } } else h.b = Math.max(0, h.b - dt); return [yeni, null];
}
export const botHal = () => ({ t: 0, s: 0, v: 0, b: 0, bek: 0.25 });

export function kur({ grup, S, titret, bildir, parca, F, yolla, bendeMi, duyulur, kadro }) {
  const [MX, MZ] = SALON.langirt, UST = F + 0.72, RY = UST + 0.072; const masa = new THREE.Group(); masa.position.set(MX, 0, MZ); grup.add(masa);
  { const p = parca(), A = '#7a4626', K = '#4f2d18', C = '#2c7a48'; const by = UST + 0.05, bh = 0.24;
    for (const a of [-1, 1]) { p.kutu(0.03, bh, 2 * BOY + 0.12, A, a * (EN + 0.015), by - 0.02, 0); p.kutu(0.045, 0.014, 2 * BOY + 0.13, K, a * (EN + 0.015), by + bh / 2 - 0.013, 0);
      for (const b of [-1, 1]) { p.kutu(0.055, UST - F - 0.05, 0.055, K, a * 0.235, F + (UST - F - 0.05) / 2, b * 0.49); p.kutu(0.07, 0.025, 0.07, '#2b2b2b', a * 0.235, F + 0.0125, b * 0.49); p.kutu(EN - KALE, bh, 0.03, A, a * (EN + KALE) / 2, by - 0.02, b * (BOY + 0.015)); }
      p.kutu(2 * KALE, 0.1, 0.03, A, 0, by + 0.05, a * (BOY + 0.015)); p.kutu(2 * KALE, 0.09, 0.012, '#0c0c0c', 0, UST + 0.02, a * (BOY + 0.05)); p.kutu(2 * EN + 0.06, 0.02, 0.05, K, 0, by + bh / 2 - 0.012, a * (BOY + 0.035)); p.kutu(2 * KALE + 0.05, 0.12, 0.05, K, 0, UST - 0.04, a * (BOY + 0.045)); }
    p.kutu(2 * EN, 0.02, 2 * BOY + 0.06, C, 0, UST - 0.01, 0); p.kutu(2 * EN + 0.02, 0.02, 2 * BOY, K, 0, UST - 0.12, 0);
    const L = '#e8efe6', y = UST + 0.0012; p.kutu(2 * EN, 0.001, 0.004, L, 0, y, 0); p.koy(new THREE.RingGeometry(0.066, 0.07, 30), L, 0, y, 0, -Math.PI / 2); for (const b of [-1, 1]) { p.kutu(0.24, 0.001, 0.004, L, 0, y, b * (BOY - 0.12)); for (const a of [-1, 1]) p.kutu(0.004, 0.001, 0.12, L, a * 0.12, y, b * (BOY - 0.06)); }
    masa.add(p.ag()); }
  const RENK = ['#2563b8', '#c4392c'], M4 = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), BIR = new THREE.Vector3(1, 1, 1), EKX = new THREE.Vector3(1, 0, 0);
  const adam = RENK.map((r, i) => { const p = parca(); p.kutu(0.022, 0.05, 0.016, r, 0, 0.004, 0); p.koy(new THREE.SphereGeometry(0.0105, 10, 8), '#e6b48c', 0, 0.041, 0); p.koy(new THREE.SphereGeometry(0.0108, 10, 5, 0, 6.3, 0, 1.4), '#3a2718', 0, 0.0425, 0); p.kutu(0.02, 0.034, 0.013, i ? '#f4f0e6' : '#16294a', 0, -0.036, 0); p.kutu(0.022, 0.013, 0.022, '#1c1c1e', 0, -0.0585, 0); const g = p.ag(), m = new THREE.InstancedMesh(g.geometry, g.material, 11); m.frustumCulled = false; masa.add(m); return m; });
  const kol = (() => { const p = parca(), d = Math.PI / 2; p.sil(0.0055, 0.0055, 2 * EN + 0.26, '#c9ced2', 0, 0, 0, 0, d, 8); p.sil(0.013, 0.013, 0.09, '#1d1d20', EN + 0.165, 0, 0, 0, d, 10); p.sil(0.009, 0.009, 0.012, '#1d1d20', -EN - 0.13, 0, 0, 0, d, 8); const g = p.ag(), m = new THREE.InstancedMesh(g.geometry, g.material, 8); m.frustumCulled = false; masa.add(m); return m; })();
  const topAg = new THREE.Mesh(new THREE.SphereGeometry(R, 16, 12), parlak().clone()); topAg.material.color.set('#fff6df'); masa.add(topAg);

  let d = { n: 0, g: 0, p: [0, 0], w: -1 }, t = { x: 0, z: 0, vx: 0, vz: 0 }, bekle = 0, sonYon = 0, artik = 0, yuk = 0, tutT = -1, kolT = 0, sonS = 0, olu = 0, hedefS = 0; const s = [0, 0, 0, 0], vs = [0, 0, 0, 0], ist = [0, 0, 0, 0], vuran = [null, null, null, null], tepme = KOL.map(() => ({ a: 0, v: 0, t: 0 })), bot = [botHal(), botHal(), botHal(), botHal()], kay = { x: 0, z: 0 };
  const es = () => kadro().m === 'es', sh = (k) => (es() ? ESLI(k) : TEKLI(k)), canli = () => { const q = kadro(); return q.k.some((id, i) => id !== 'bot' && i !== q.ben); }, botMu = (i) => kadro().k[i] === 'bot'; let ben = 0;
  const benim = (k) => { const q = kadro(); return bendeMi() && (k === q.ben || (q.yonet && (!q.k[k] || q.k[k] === 'bot'))); }, // boş ve bilgisayarlı koltukları masayı kuran yürütür
    yu = (v) => Math.round(v * 1e4) / 1e4, vurT = [0, 0, 0, 0];
  const yay = () => { d.n++; if (canli()) yolla({ t: 'top', n: d.n, g: d.g, p: d.p, w: d.w, b: [yu(t.x), yu(t.z), yu(t.vx), yu(t.vz)], k: bekle > 0 ? yu(bekle) : 0 }); };
  const yakinKol = (kim) => { let en = 9, k = 0; for (let i = 0; i < 8; i++) if (sh(i) === kim) { const f = (KOL[i][0] - t.z) * YON[kim & 1], u = f > 0.045 ? 1 + f : Math.abs(f); if (u < en) { en = u; k = i; } } return k; };
  const vur = (kim, g, k = yakinKol(kim)) => { vuran[kim] = { k, g }; vurT[kim] = 0.085; tepme[k] = { a: 1, v: 0, t: 0.24 }; if (duyulur()) S.tik?.(); };
  const at = (yon) => { t = yeniTop(yon); bekle = 1.1; olu = 0; };
  const api = {
    basla() { d = { n: 0, g: d.g + 1, p: [0, 0], w: -1 }; tutT = -1; for (let i = 0; i < 4; i++) if (i !== kadro().ben) s[i] = ist[i] = 0; at(0); }, birak() { tutT = -1; },
    durum: () => ({ n: d.n, g: d.g, p: d.p, w: d.w, b: [yu(t.x), yu(t.z), yu(t.vx), yu(t.vz)] }),
    esitle(y, zorla, kurucudan) { if (!y || !Array.isArray(y.p) || !Array.isArray(y.b) || !y.b.every(Number.isFinite) || (!zorla && (y.g === d.g ? y.n <= d.n : !kurucudan))) return; this.al(y); },
    al(y) { const p = y.p.map((v) => Math.max(0, Math.min(HEDEF, v | 0))); if (duyulur() && y.g === d.g && p[0] + p[1] > d.p[0] + d.p[1]) golSesi(p[0] > d.p[0] ? 1 : 0, y.w); d = { n: +y.n || 0, g: +y.g || 0, p: [p[0] ?? 0, p[1] ?? 0], w: y.w === 0 || y.w === 1 ? y.w : -1 }; kay.x += t.x - y.b[0]; kay.z += t.z - y.b[1]; if (Math.hypot(kay.x, kay.z) > 0.3) kay.x = kay.z = 0; t = { x: Math.max(-EN, Math.min(EN, y.b[0])), z: Math.max(-BOY, Math.min(BOY, y.b[1])), vx: Math.max(-4, Math.min(4, y.b[2])), vz: Math.max(-4, Math.min(4, y.b[3])) }; bekle = Math.max(0, Math.min(2, +y.k || 0)); olu = 0; },
    geldi(y, yer) { if (y.t === 'top') { if (y.g === d.g && (y.n > d.n || (y.n === d.n && yer < ben)) && Array.isArray(y.b) && y.b.every(Number.isFinite) && Array.isArray(y.p)) this.al(y); } else if (y.t === 'kol') { const yaz = (i, v) => { if (i !== ben && i >= 0 && i < 4 && Number.isFinite(v)) ist[i] = Math.max(-1, Math.min(1, v)); }; yaz(yer, y.s); if (Array.isArray(y.b)) y.b.slice(0, 4).forEach((v) => botMu(v?.[0]) && yaz(v[0], v[1])); if (Number.isInteger(y.v) && KOL[y.v] && sh(y.v) !== ben) tepme[y.v] = { a: 1, v: 0, t: 0.24 }; } },
    girdi(g, dt) {
      if (kadro().ben < 0) return;
      if (d.w >= 0) { if (g.bas && bekle <= 0) { this.basla(); yolla({ t: 'basla', d: this.durum() }); } return; }
      hedefS = Math.max(-1, Math.min(1, hedefS - g.dy * 4.2 - g.ileri * dt * 3.2)); if (g.bas) tutT = 0; if (tutT >= 0) { tutT += dt; if (g.birak) { const p = Math.min(1, tutT / 0.45); vur(ben, 0.12 + p * 0.88); if (canli()) { yolla({ t: 'kol', s: yu(s[ben]), v: yakinKol(ben) }); kolT = 0.12; } tutT = -1; } } else if (g.savur > 0.6 && vurT[ben] <= -0.25) { vur(ben, Math.min(1, g.savur)); if (canli()) yolla({ t: 'kol', s: yu(s[ben]), v: yakinKol(ben) }); }
    },
    adim(dt) {
      const q = kadro(), nk = q.m === 'es' ? 4 : 2, yon = bendeMi() && q.yonet; if (q.ben >= 0) ben = q.ben; if (bekle > 0) bekle -= dt; if (q.ben >= 0 || !canli()) ist[ben] = bendeMi() ? hedefS : 0;
      for (let k = 0; k < nk; k++) { if (!q.k[k]) ist[k] = 0; vurT[k] -= dt; if (vurT[k] <= 0) vuran[k] = null; const yer = s[k]; if (yon && q.k[k] === 'bot') { if (d.w < 0 && bekle <= 0) { const [y, v] = botDusun(t, k, s[k], dt, bot[k], Math.random, sh); s[k] = ist[k] = y; if (v) { vur(k, v.g, v.k); if (canli()) yolla({ t: 'kol', b: [[k, yu(y)]], v: v.k }); } } } else { const f = ist[k] - s[k], en = 9 * dt; s[k] += Math.max(-en, Math.min(en, f * Math.min(1, dt * (k === ben ? 30 : 14)))); } vs[k] = dt > 0 ? (s[k] - yer) / dt : 0; }
      if (canli() && bendeMi() && q.ben >= 0 && (kolT -= dt) <= 0) { const b = yon && bekle <= 0 ? q.k.map((id, i) => [i, yu(s[i])]).filter(([i]) => botMu(i)) : []; if (b.length || Math.abs(s[ben] - sonS) > 0.02) { kolT = b.length ? 0.15 : 0.12; sonS = s[ben]; yolla({ t: 'kol', s: yu(sonS), ...(b.length ? { b } : {}) }); } }
      if (bendeMi() && d.w < 0 && bekle <= 0) { artik = Math.min(0.05, artik + dt); const ol = {}; while (artik >= ADIM && ol.gol === undefined) { artik -= ADIM; adimla(t, s, vs, vuran, benim, ol, sh); }
        if (ol.gol !== undefined) { const atan = 1 - ol.gol; d.p[atan]++; if (d.p[atan] >= HEDEF) { d.w = atan; bekle = 0.8; t = { x: 0, z: 0, vx: 0, vz: 0 }; } else at(YON[atan]); golSesi(ol.gol, d.w); yay(); }
        else { if (ol.vur || (ol.dur > 0.12 && canli())) yay(); if (duyulur()) { if (ol.vur) S.dip?.('kaya', 0.5 + ol.vur.g); else if (ol.dur > 0.2) S.dip?.('kaya', 0.35); else if (ol.bant > 0.3) S.dip?.('ot', 0.8); } if (ol.vur?.kim === ben) titret([0.2, 0.3 + ol.vur.g * 0.6, 0.06]); }
        olu = Math.hypot(t.vx, t.vz) < 0.05 ? olu + dt : 0; if (olu > 6 && yon) { at(0); yay(); } }
      ciz(dt);
    },
    goz(v, h) { const dar = kameraDar(); v.set(MX + 0.36 + dar * 0.22, UST + 0.58 + dar * 0.26, MZ); h.set(MX + 0.05, UST, MZ); },
    hud: () => ({ kutu: [0, 1].map((i) => ({ ad: es() ? kadro().ad(i) + ' + ' + kadro().ad(i + 2) : kadro().k[i] ? kadro().ad(i) : 'Boş kale', puan: d.p[i] })), sira: -1, guc: tutT >= 0 ? Math.min(1, tutT / 0.45) : -1, dugme: d.w >= 0 ? 'Yeniden' : 'Vur', alt: d.w >= 0 ? `${d.w === (ben & 1) ? (es() ? 'Kazandınız' : 'Kazandın') : es() ? 'Karşı takım kazandı' : 'Rakip kazandı'} · {bas}: yeniden` : kadro().ben < 0 ? 'Yerin hazırlanıyor' : `${ben & 1 ? 'Kırmızı' : 'Mavi'} sensin${es() ? (ben > 1 ? ', hücum kolları sende' : ', savunma kolları sende') : ''} · yukarı aşağı kaydır, {bas}: vur` }),
    _: { d: () => d, t: () => t, s, ist, vur, hedef: (v) => (hedefS = v) },
  };
  const kameraDar = () => { const o = innerWidth / innerHeight; return o < 0.8 ? 1.9 : o < 1.5 ? 1 : 0; }; // dik ekranda masa iki yandan taşmasın
  function golSesi(yiyen, w) { if (!duyulur()) return; if (!bendeMi()) return; const benAttim = yiyen !== (ben & 1); if (w >= 0) bildir(w === (ben & 1) ? (es() ? 'Kazandınız!' : 'Kazandın!') : es() ? 'Karşı takım kazandı.' : 'Rakip kazandı.', 3); else bildir(benAttim ? 'Gol!' : 'Gol yedin.', 1.6); if (benAttim) { S.basari(); titret([0.4, 0.8, 0.12], [0.8, 1, 0.4, 0.3]); } else titret([0.5, 0.3, 0.2]); }
  function ciz(dt) {
    const g = [0, 0], ys = Math.exp(-dt * 12); kay.x *= ys; kay.z *= ys;
    for (let k = 0; k < 8; k++) { const [z, kim] = KOL[k], el = sh(k), u = tepme[k]; let a = 0; if (u.t > 0) { u.t -= dt; const f = 1 - u.t / 0.24; a = f < 0.45 ? -0.5 + f / 0.45 * 1.6 : 1.1 * (1 - (f - 0.45) / 0.55); } else if (tutT >= 0 && el === ben && yakinKol(ben) === k) a = -Math.min(1, tutT / 0.45) * 0.95; else if (t.son === kim && t.vz * YON[kim] > 0.35 && (z - t.z) * YON[kim] > 0) a = 1.2; tepme[k].g = (tepme[k].g ?? 0) + (a - (tepme[k].g ?? 0)) * Math.min(1, dt * 28);
      Q.setFromAxisAngle(EKX, -YON[kim] * tepme[k].g); kol.setMatrixAt(k, M4.compose(P.set(s[el] * KOL[k][4], RY, z), Q, BIR)); for (const x of adamlar(k, s[el])) adam[kim].setMatrixAt(g[kim]++, M4.compose(P.set(x, RY, z), Q, BIR)); }
    kol.instanceMatrix.needsUpdate = adam[0].instanceMatrix.needsUpdate = adam[1].instanceMatrix.needsUpdate = true; topAg.visible = d.w < 0; topAg.position.set(t.x + kay.x, UST + R + Math.max(0, bekle - 0.7) * 0.5, t.z + kay.z);
  }
  return api;
}
