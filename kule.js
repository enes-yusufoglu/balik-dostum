// Denge kulesi: alttan bir takoz çek, en üste koy; deviren kaybeder. Oyun masasının üstünde durur.
// Denge gerçek hesaptır: her katın üstündeki yükün ağırlık merkezi, o katta kalan takozların üstünde kalmalı.
import * as THREE from 'three';
import { SALON } from './tekne.js';

export const W = 0.034, L = 0.104, H = 0.0215, KAT = 11; const [MX, MZ] = SALON.kule;
const kar = (a) => { a = Math.imul(a ^ (a >>> 15), 0x2c1b3c6d); a = Math.imul(a ^ (a >>> 12), 0x297a2d39); return ((a ^ (a >>> 15)) >>> 0) / 4294967296; };
// takozun sıkılığı: 0 gevşek, 1 sıkı; aynı kule herkeste aynı
export const siki = (d, l, i) => kar(d.t * 7919 + l * 31 + i * 7 + 11);
export const yeniKule = (t) => ({ t, k: Array.from({ length: KAT }, () => [100, 100, 100]), e: 0 });
const kay = (v) => (v - 100) / 100 * L * 0.42;
// en zayıf katın payı: 1 sağlam, 0 devrilir
export function denge(k) {
  let m = 0, mx = 0, mz = 0, en = 1;
  for (let l = k.length - 1; l > 0; l--) {
    for (let i = 0; i < 3; i++) if (k[l][i]) { const u = kay(k[l][i]), y = (i - 1) * W; m++; mx += l % 2 ? y : u; mz += l % 2 ? u : y; }
    const a = k[l - 1], c = (l - 1) % 2, boy = (c ? mz : mx) / m, yan = (c ? mx : mz) / m; let a0 = 9, a1 = -9, b0 = 9, b1 = -9;
    for (let i = 0; i < 3; i++) if (a[i]) { const u = kay(a[i]), y = (i - 1) * W; a0 = Math.min(a0, u - L / 2); a1 = Math.max(a1, u + L / 2); b0 = Math.min(b0, y - W / 2); b1 = Math.max(b1, y + W / 2); }
    en = Math.min(en, (boy - a0) / (W / 2), (a1 - boy) / (W / 2), (yan - b0) / (W / 2), (b1 - yan) / (W / 2)); if (en <= 0) return 0;
  }
  return en;
}
const dolu = (a) => a.every(Boolean);
export const cekilir = (d, l, i) => !!d.k[l]?.[i] && l < d.k.length - (dolu(d.k.at(-1)) ? 1 : 2);
export const nazik = (k) => 0.28 + 0.8 * (1 - denge(k)) + 0.13 * k.filter((a) => a.filter(Boolean).length === 1).length + 0.05 * (k.length - KAT); // kule ne kadar nazlı
export function cek(d, l, i) { if (d.e || !cekilir(d, l, i)) return false; d.k[l][i] = 0; d.e = 1; return true; }
export function koy(d, y, o) { if (!d.e || !Number.isInteger(o) || o < 1 || o > 199) return false; if (dolu(d.k.at(-1))) d.k.push([0, 0, 0]); const u = d.k.at(-1); if (u[y] !== 0) return false; u[y] = o; d.e = 0; return true; }
export const bosYer = (d) => (dolu(d.k.at(-1)) ? [0, 1, 2] : [0, 1, 2].filter((i) => !d.k.at(-1)[i]));
// çekerken sallanma: c ilerleme, s sallantı
export function cekAdim(h, tut, q, f, dt, ras = Math.random) { if (tut) { h.c += dt * (0.8 - 0.42 * q); h.s += dt * (0.3 + 1.5 * q) * f * 2.5; if (ras() < dt * (0.4 + 2.2 * q)) h.s += (0.1 + 0.32 * ras()) * f; /* sıkı takoz birden kurtulur */ } else h.s = Math.max(0, h.s - dt * (0.35 + h.s * 0.5)); }
export function botSec(d, ras = Math.random) {
  let en = -9, s = null; d.k.forEach((a, l) => a.forEach((v, i) => { if (!cekilir(d, l, i)) return; const k = d.k.map((x) => x.slice()); k[l][i] = 0; const m = denge(k); if (m <= 0) return; const p = m * 1.4 - siki(d, l, i) - (k[l].filter(Boolean).length === 1 ? 0.35 : 0) - l * 0.015 + ras() * 0.5; if (p > en) { en = p; s = [l, i]; } })); return s;
}
export const gecerli = (d) => !!d && Number.isInteger(d.t) && (d.e === 0 || d.e === 1) && Array.isArray(d.k) && d.k.length >= KAT && d.k.length <= 36 && d.k.every((a) => Array.isArray(a) && a.length === 3 && a.some(Boolean) && a.every((v) => Number.isInteger(v) && v >= 0 && v <= 199)) && d.k.flat().filter(Boolean).length === KAT * 3 - d.e;

export function kur({ grup, S, titret, bildir, parca, F, yolla, bendeMi, duyulur }) {
  const UST = F + 0.7455, kule = new THREE.Group(); kule.position.set(MX, UST, MZ); grup.add(kule);
  const AD = KAT * 3, p = parca(); p.kutu(L * 0.985, H * 0.9, W * 0.93, '#e2bd86', 0, 0, 0); for (const a of [-1, 1]) { p.kutu(0.0006, H * 0.9, W * 0.93, '#bd8a4e', a * L * 0.4928, 0, 0); p.kutu(0.0008, H * 0.34, W * 0.5, '#9a6a36', a * L * 0.493, 0, 0); }
  const g = p.ag(), ag = new THREE.InstancedMesh(g.geometry, g.material, AD); ag.frustumCulled = false; const TON = Array.from({ length: AD }, (_, i) => new THREE.Color().setScalar(0.74 + kar(i * 17 + 3) * 0.36)), ALTIN = new THREE.Color(1.25, 1.02, 0.45); TON.forEach((c, i) => ag.setColorAt(i, c)); kule.add(ag);
  let d = { n: 0, g: 0, s: 0, p: [0, 0], w: -1, ...yeniKule(1) }, ben = 0, karsi = 'bot', hal = 'sec', sl = 5, si = 1, sec = null, h = { c: 0, s: 0 }, saat = 0, yer = 1, bek = 0, parcalar = null, yikT = 0, botD = null, elT = 0, uzak = null, renkli = -1, tik = 0, sonTut = false, elden = null, koyT = 0;
  const canli = () => karsi === 'dost', sira = () => d.w < 0 && d.s === ben, yu = (v) => Math.round(v * 100) / 100, ses = (f) => { if (duyulur()) f(); };
  const ekr = (l, i) => (l % 2 ? i : 2 - i); // soldan sağa görünen sıra
  const duz = () => { hal = d.e ? 'koy' : 'sec'; h = { c: 0, s: 0 }; botD = null; uzak = null; bek = 0.5; yer = bosYer(d)[0]; secBul(); };
  function secBul() { let en = 99; sec = null; for (let l = 0; l < d.k.length; l++) for (let i = 0; i < 3; i++) if (cekilir(d, l, i)) { const u = Math.abs(l - sl) + Math.abs(ekr(l, i) - si) * 1.2; if (u < en) { en = u; sec = [l, i]; } } }
  const yay = (y) => { if (canli()) yolla({ ...y, n: d.n, g: d.g }); };
  function yik(kim, l = 0) { // deviren kaybeder
    dagit(l); d.w = 1 - kim; d.p[1 - kim]++; d.n++; hal = 'yik'; bek = 1.6; ses(() => { S.carpma?.(1); setTimeout(() => duyulur() && S.dip?.('kaya', 1), 220); }); if (bendeMi()) { titret([1, 1, 0.35]); bildir(kim === ben ? 'Kule devrildi!' : 'Rakip devirdi, kazandın!', 3); if (kim !== ben) setTimeout(() => S.basari(), 500); }
  }
  function cekildi(l, i, kim) { const o = d.k[l][i]; if (!cek(d, l, i)) return; elden = { x: 0, l, i, o }; d.n++; const m = denge(d.k); h.c = 0; if (m <= 0) return yik(kim, l); hal = 'koy'; bek = 0.35; yer = bosYer(d)[0]; botD = null; ses(() => S.tik()); }
  function konur(y, o, kim) { if (!koy(d, y, o)) return; d.n++; koyT = 0.18; const m = denge(d.k); ses(() => S.dip?.('kaya', 0.45)); if (m <= 0 || Math.abs(o - 100) / 100 * nazik(d.k) > 0.62) return yik(kim, d.k.length - 2); d.s = 1 - kim; const sal = Math.abs(o - 100) / 260; duz(); h.s = sal; }
  const sallanan = () => Math.round(100 + Math.sin(saat * 2.7) * 62);
  function oyna(kim, tut, bas, dt) { // sırası gelenin çekmesi, koyması
    if (bek > 0) return; const f = nazik(d.k);
    if (hal === 'sec') { if (!sec) return; const q = siki(d, ...sec) * (0.6 + 0.4 * (1 - sec[0] / d.k.length)); cekAdim(h, tut, q, f, dt); if (tut && (tik -= dt * (1 + q * 2)) <= 0) { tik = 0.16; ses(() => S.disli?.(0.25 + q * 0.5)); if (kim === ben) titret([0.05 + h.s * 0.7, 0.15 + q * 0.4, 0.07]); }
      if (h.s >= 1) { yay({ t: 'yik', l: sec[0] }); return yik(kim, sec[0]); } if (h.c >= 1) { yay({ t: 'cek', l: sec[0], b: sec[1] }); cekildi(sec[0], sec[1], kim); } }
    else if (hal === 'koy' && bas) { const o = sallanan(); yay({ t: 'koy', y: yer, o }); konur(yer, o, kim); }
  }
  const api = {
    basla(y, r) { ben = y; karsi = r; d = { ...d, p: [0, 0] }; this.yeni(0); },
    yeni(s) { d = { n: 0, g: d.g + 1, s, p: d.p, w: -1, ...yeniKule(1 + Math.floor(Math.random() * 1e6)) }; parcalar = null; sl = 5; si = 1; duz(); },
    birak() { h.s = 0; h.c = 0; }, rakipVer(r) { karsi = r; uzak = null; if (hal === 'sec') h.c = 0; botD = null; },
    durum: () => ({ n: d.n, g: d.g, s: d.s, p: d.p, w: d.w, t: d.t, k: d.k.map((a) => a.slice()), e: d.e }),
    esitle(y, zorla, kurucudan) {
      if (!gecerli(y) || !Array.isArray(y.p) || !y.p.every((v) => Number.isInteger(v) && v >= 0 && v < 999) || y.p.length !== 2 || ![0, 1].includes(y.s) || ![-1, 0, 1].includes(y.w)) return;
      if (!zorla && (y.g === d.g ? y.n <= d.n : !kurucudan)) return; const yeni = y.g !== d.g; d = { n: +y.n || 0, g: +y.g || 0, s: y.s, p: y.p.slice(), w: y.w, t: y.t, k: y.k.map((a) => a.slice()), e: y.e }; if (yeni) parcalar = null; if (d.w >= 0) { if (!parcalar) dagit(0, true); hal = 'yik'; } else { parcalar = null; duz(); }
    },
    geldi(y) {
      if (y.g !== d.g || d.w >= 0) return; const kim = bendeMi() ? 1 - ben : d.s; if (d.s !== kim) return;
      if (y.t === 'el') { if ([y.l, y.b, y.c, y.s].every(Number.isFinite) && (d.e || cekilir(d, y.l | 0, y.b | 0))) { uzak = { l: y.l | 0, i: y.b | 0, c: Math.max(0, Math.min(1, y.c)), s: Math.max(0, Math.min(1, y.s)), y: Math.max(0, Math.min(2, y.y | 0)) }; } return; }
      if (y.n !== d.n) return; if (y.t === 'cek' && cekilir(d, y.l, y.b)) cekildi(y.l, y.b, kim); else if (y.t === 'koy' && bosYer(d).includes(y.y)) konur(y.y, y.o, kim); else if (y.t === 'yik') yik(kim, Number.isInteger(y.l) ? Math.max(0, Math.min(d.k.length - 2, y.l)) : 0);
    },
    girdi(q, dt) {
      if (d.w >= 0) { if (q.bas && bek <= 0) { const kaybeden = 1 - d.w; this.yeni(kaybeden); if (canli()) yolla({ t: 'basla', d: this.durum() }); } return; }
      if (!sira()) return; const oynat = q.dx || q.dy || q.ileri;
      if (hal === 'sec') { if (!q.tut && h.c < 0.3 && oynat) { sl = Math.max(0, Math.min(d.k.length - 2, sl + q.dy * 24 + q.ileri * dt * 5)); si = Math.max(-0.4, Math.min(2.4, si + q.dx * 10)); const e = sec && sec.join(); secBul(); if (sec && sec.join() !== e) { h.c = 0; if (duyulur()) S.tik(); } } }
      else if (hal === 'koy' && oynat) { const b = bosYer(d).sort((a, c) => ekr(tepe(), a) - ekr(tepe(), c)); si = Math.max(-0.4, Math.min(2.4, si + q.dx * 10)); yer = b.reduce((a, c) => (Math.abs(ekr(tepe(), c) - si) < Math.abs(ekr(tepe(), a) - si) ? c : a)); }
      sonTut = q.tut; oyna(ben, q.tut, q.bas, dt);
    },
    adim(dt) {
      saat += dt; if (bek > 0) bek -= dt; if (koyT > 0) koyT -= dt; if (elden) { elden.x += dt * 3; if (elden.x >= 1) elden = null; }
      if (bendeMi() && d.w < 0 && !canli() && d.s !== ben) botOyna(dt); else if (!(hal === 'sec' && sira() && sonTut) && h.s > 0 && !(uzak && !sira())) h.s = Math.max(0, h.s - dt * 0.5);
      if (uzak && !sira() && hal === 'sec') { const k = Math.min(1, dt * 9); if (sec?.[0] !== uzak.l || sec?.[1] !== uzak.i) { sec = [uzak.l, uzak.i]; h.c = 0; } h.c += (uzak.c - h.c) * k; h.s += (uzak.s - h.s) * k; }
      if (uzak && hal === 'koy' && !sira() && bosYer(d).includes(uzak.y)) yer = uzak.y;
      if (canli() && bendeMi() && sira() && (elT -= dt) <= 0) { elT = 0.18; const im = [sec, yu(h.c), yu(h.s), yer, hal].join(); if (im !== this.im) { this.im = im; yolla({ t: 'el', g: d.g, l: sec?.[0] ?? 0, b: sec?.[1] ?? 0, c: yu(h.c), s: yu(h.s), y: yer }); } }
      if (parcalar) dusur(dt); ciz();
    },
    goz(v, u) { const dar = innerWidth / innerHeight < 1 ? 0.2 : 0, y = UST + d.k.length * H * 0.5, uz = 0.205 + dar + Math.max(0, d.k.length - KAT) * 0.011; v.set(MX + uz, y + 0.11, MZ + uz); u.set(MX, y - 0.005, MZ); },
    hud: () => ({ puan: [d.p[ben], d.p[1 - ben]], sira: d.w >= 0 ? -1 : d.s === ben ? 0 : 1, guc: d.w < 0 && hal === 'sec' && (h.c > 0 || h.s > 0.02) ? Math.min(1, h.s) : -1, dugme: d.w >= 0 ? 'Yeniden' : hal === 'koy' ? 'Bırak' : 'Çek',
      alt: d.w >= 0 ? `${d.w === ben ? 'Kazandın' : 'Kule sende devrildi'} · {bas}: yeniden` : d.s !== ben ? (hal === 'koy' ? 'Rakip üste koyuyor' : 'Rakip çekiyor') : hal === 'koy' ? 'Ortaya gelince {bas}: bırak' : !sec ? '' : `${h.c > 0.05 ? (siki(d, ...sec) > 0.62 ? 'Sıkı' : siki(d, ...sec) > 0.3 ? 'Biraz sıkı' : 'Gevşek') + ' takoz · çubuk dolarsa kule devrilir, ara ver' : 'Kaydırıp takoz seç'} · {tut}: çek` }),
    _: { d: () => d, h: () => h, hal: () => hal, sec: () => sec, secYap: (l, i) => { sl = l; si = ekr(l, i); secBul(); }, sallanan },
  };
  const tepe = () => (dolu(d.k.at(-1)) ? d.k.length : d.k.length - 1);
  function botOyna(dt) {
    if (bek > 0) return; if (!botD) { const s = hal === 'sec' ? botSec(d) : null; botD = { bek: 0.9 + Math.random() * 0.8, sinir: 0.35 + Math.random() * 0.4, tut: false }; if (hal === 'sec') { if (!s) { yay({ t: 'yik' }); return yik(1 - ben, 0); } sec = s; h.c = 0; } else { const b = bosYer(d); yer = b.includes(1) ? 1 : b[Math.floor(Math.random() * b.length)]; } }
    if ((botD.bek -= dt) > 0) { h.s = Math.max(0, h.s - dt * 0.5); return; }
    if (hal === 'sec') { if (botD.tut && h.s > botD.sinir) { botD.tut = false; botD.sinir = 0.35 + Math.random() * 0.4; } else if (!botD.tut && h.s < 0.12) botD.tut = true; oyna(1 - ben, botD.tut, false, dt); }
    else if (Math.abs(sallanan() - 100) < 9 + Math.random() * 22) oyna(1 - ben, false, true, dt);
  }
  // ---- görünüm
  const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), BIR = new THREE.Vector3(1, 1, 1);
  const yerlestir = (l, i, o, ek = 0, y = 0) => { const u = kay(o) + ek, v = (i - 1) * W; P.set(l % 2 ? v : u, l * H + H / 2 + y, l % 2 ? u : v); Q.setFromEuler(E.set(0, l % 2 ? Math.PI / 2 : 0, 0)); };
  function ciz() {
    if (parcalar) { kule.rotation.set(0, 0, 0); parcalar.forEach((a, n) => ag.setMatrixAt(n, M.compose(P.copy(a.p), Q.setFromEuler(a.r), BIR))); ag.instanceMatrix.needsUpdate = true; if (renkli >= 0) { ag.setColorAt(renkli, TON[renkli]); ag.instanceColor.needsUpdate = true; renkli = -1; } return; }
    const s = h.s * h.s * 0.03 + h.s * 0.006; kule.rotation.set(Math.sin(saat * 7.3) * s, 0, Math.sin(saat * 6.1 + 1) * s); let n = 0, isik = -1; const goster = bendeMi() && d.w < 0;
    d.k.forEach((a, l) => a.forEach((o, i) => { if (!o) return; const bu = hal === 'sec' && sec && sec[0] === l && sec[1] === i; yerlestir(l, i, o, bu ? h.c * L * 0.85 + (goster ? 0.003 : 0) : 0, koyT > 0 && l === d.k.length - 1 ? koyT * 0.02 : 0); if (bu && goster) isik = n; ag.setMatrixAt(n++, M.compose(P, Q, BIR)); }));
    if (d.e) { const l = tepe(); if (elden) { yerlestir(elden.l, elden.i, elden.o, L * (0.85 + elden.x * 0.3), elden.x * (l - elden.l + 2) * H); } else yerlestir(l, yer, sallanan(), 0, H * 1.1); if (goster) isik = n; ag.setMatrixAt(n++, M.compose(P, Q, BIR)); }
    ag.instanceMatrix.needsUpdate = true; if (isik !== renkli) { if (renkli >= 0) ag.setColorAt(renkli, TON[renkli]); if (isik >= 0) ag.setColorAt(isik, ALTIN); renkli = isik; ag.instanceColor.needsUpdate = true; }
  }
  function dagit(l0, bitik = false) {
    parcalar = []; const a = Math.random() * 6.28, yx = Math.cos(a), yz = Math.sin(a); d.k.forEach((k, l) => k.forEach((o, i) => { if (!o) return; yerlestir(l, i, o); const u = Math.max(0, l - l0), r = () => Math.random() - 0.5; parcalar.push({ p: P.clone(), r: new THREE.Euler(0, l % 2 ? Math.PI / 2 : 0, 0), v: new THREE.Vector3(yx * u * 0.1 + r() * 0.5, 0.05 + Math.random() * 0.2, yz * u * 0.1 + r() * 0.5), w: new THREE.Vector3(r() * 9, r() * 6, r() * 9), dur: l < l0 - 1 && u === 0 }); }));
    while (parcalar.length < AD) parcalar.push({ p: new THREE.Vector3(0, H * d.k.length, 0), r: new THREE.Euler(), v: new THREE.Vector3(yx * 0.5, 0.2, yz * 0.5), w: new THREE.Vector3(4, 2, 5), dur: false }); yikT = 0; if (bitik) for (let i = 0; i < 120; i++) dusur(0.03);
  }
  function dusur(dt) {
    if (yikT > 3) return; yikT += dt; for (const a of parcalar) { if (a.dur) continue; a.v.y -= 9.8 * dt * 0.6; a.p.addScaledVector(a.v, dt); a.r.x += a.w.x * dt; a.r.y += a.w.y * dt; a.r.z += a.w.z * dt;
      const X = a.p.x + MX, Z = a.p.z + MZ, ust = X > -1.5 && X < -0.98 && Z > -0.35 && Z < 0.59 && a.p.y > -0.05, zem = (ust ? 0 : F - UST) + H / 2; if (X < -1.8) { a.p.x = -1.8 - MX; a.v.x = Math.abs(a.v.x) * 0.3; } if (a.p.y < zem) { a.p.y = zem; if (Math.abs(a.v.y) < 0.35) { a.dur = true; a.r.x = Math.round(a.r.x / Math.PI) * Math.PI; a.r.z = Math.round(a.r.z / Math.PI) * Math.PI; } else { a.v.y *= -0.3; a.v.x *= 0.6; a.v.z *= 0.6; a.w.multiplyScalar(0.5); } } }
  }
  duz(); return api;
}
