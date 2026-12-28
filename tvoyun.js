// Televizyondaki oyun konsolu: penaltı ve deniz yarışı. Görüntü tuvale çizilir, tekne televizyonunun camına konur.
// Tek kişiyken karşında bilgisayar oynar; arkadaşın kumandayı alınca onun yerine geçer. İzleyen de aynı ekranı görür.
import * as THREE from 'three';
import { EKRAN } from './yayin.js';

const EN = 512, BOY = 288, YOL = 1750, YARI = 7, SUR = 5;
const kar = (a) => { a = Math.imul(a ^ (a >>> 15), 0x2c1b3c6d); a = Math.imul(a ^ (a >>> 12), 0x297a2d39); return ((a ^ (a >>> 15)) >>> 0) / 4294967296; }, sin = Math.sin, kis = (v, a, b) => Math.max(a, Math.min(b, v));
// ---- penaltı kuralı: beşer atış, eşitse birer birer sürer; -1 sürüyor
export function karar(p, a) { for (const i of [0, 1]) if (p[i] > p[1 - i] + Math.max(0, SUR - a[1 - i]) && (a[0] < SUR || a[1] < SUR)) return i; return a[0] >= SUR && a[0] === a[1] && p[0] !== p[1] ? (p[0] > p[1] ? 0 : 1) : -1; }
export const isabet = (x, y) => Math.abs(x) < 0.96 && y < 0.94;
export const kurtarir = (s, k) => Math.hypot(s.x - k[0], (s.y - k[1]) * 0.62) < 0.36 - 0.17 * Math.min(s.g, 0.8);
export const nereye = (x, y, g) => ({ x, y: y + Math.max(0, g - 0.8) * 2.2, g }); // fazla güç topu havaya diker
const HAZ = 0.62, ucus = (g) => 0.72 - 0.26 * Math.min(1, g);
// ---- yarış: kanal kıvrılır, fıçıya çarpan yavaşlar, halkadan geçen turbo kazanır
export const kivrim = (z) => (z < 60 ? 0 : sin(z * 0.0121) * 0.75 + sin(z * 0.0287 + 1) * 0.55);
export function engeller(t) { const l = []; for (let i = 0, z = 90; z < YOL - 40; i++, z += 24 + kar(t * 131 + i) * 22) l.push({ z, x: (kar(t * 77 + i * 5) - 0.5) * 1.6, h: kar(t * 53 + i * 3) < 0.34 }); return l; }
export const yarisci = () => ({ z: 0, x: 0, v: 0, y: 0.5, sn: 0, bit: 0, i: 0, sars: 0 });
export function sur(a, hx, turbo, l, dt) { // a: yarışçı, hx: gitmek istediği yer
  if (a.bit) { a.z += a.v * dt; a.v *= 1 - dt * 0.5; return ''; } let ne = ''; a.sn += dt; const t = turbo && a.y > 0.02; a.y = kis(a.y + dt * (t ? -0.34 : 0.035), 0, 1); const dis = Math.abs(a.x) > 1.05, h = dis ? 16 : t ? 37 : 28; a.v += (h - a.v) * Math.min(1, dt * (a.v > h ? 2.2 : 0.95));
  a.x = kis(a.x + kis((hx - a.x) * 5, -2.4, 2.4) * dt - kivrim(a.z) * a.v * 0.019 * dt, -1.35, 1.35); a.z += a.v * dt; a.sars = Math.max(0, a.sars - dt * 1.6);
  while (l[a.i] && l[a.i].z < a.z) { const e = l[a.i++]; if (Math.abs(e.x - a.x) < (e.h ? 0.3 : 0.2)) { if (e.h) { a.y = Math.min(1, a.y + 0.4); ne = 'halka'; } else { a.v *= 0.38; a.sars = 1; ne = 'carp'; } } }
  if (a.z >= YOL) { a.bit = Math.round(a.sn * 100) / 100; ne = 'bitti'; } return ne;
}
export function botSur(a, b, l, dt) { // b: { hiz, hata } — önündekine göre yer seçer
  b.x ??= 0; const e = l[a.i]; if (e && e.z - a.z < 34 && b.i !== a.i) { b.i = a.i; b.x = e.h ? e.x + (Math.random() - 0.5) * 0.4 : Math.random() < b.hata ? e.x : e.x + (e.x > 0 ? -0.55 : 0.55); } return sur(a, kis(b.x + kivrim(a.z) * 0.12, -0.95, 0.95), a.y > b.esik || (b.t && a.y > 0.1) ? (b.t = true) : (b.t = false), l, dt);
}
const say = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
export const gecerli = (d) => !!d && ['', 'pen', 'yar'].includes(d.o) && [0, 1].includes(d.s) && [-1, 0, 1].includes(d.w) && Number.isInteger(d.t) && [d.p, d.a, d.k].every((l) => Array.isArray(l) && l.length === 2 && l.every((v) => Number.isInteger(v) && v >= 0 && v < 1000));

export function kur({ S, titret, bildir, yolla, bendeMi, duyulur, kamera, ekranVer, kareSn, adlar }) {
  const c = document.createElement('canvas'); c.width = EN; c.height = BOY; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
  let d = { n: 0, g: 0, o: '', s: 0, p: [0, 0], a: [0, 0], k: [0, 0], t: 1, w: -1 }, ben = 0, karsi = 'bot', saat = 0, sec = 0, secT = 0, bek = 0, cizT = 0, elT = 0, canliT = -9, acik = false;
  let nis = [0, 0.4], guc = -1, el = [0, 0.4], at = null, yazi = '', yaziT = 0, kEl = [0, 0.4], botB = 0; // penaltı
  let yar = [yarisci(), yarisci()], hx = 0, geri = 0, l = [], bot = null, uzT = 0, turbo = false; let rekor = 0; try { rekor = +localStorage.getItem('balik-konsol') || 0; } catch {}
  const canli = () => karsi === 'dost', ses = (f) => { if (duyulur()) f(); }, yay = (y) => yolla({ ...y, n: d.n, g: d.g }), yu = (v) => Math.round(v * 1000) / 1000, de = (s, t = 1.5) => { yazi = s; yaziT = t; };
  const hazirla = () => { nis = [0, 0.4]; el = [0, 0.4]; kEl = [0, 0.4]; guc = -1; at = null; bek = 0.6; botB = 0.9 + Math.random() * 0.9; };
  function ac(o) { d = { n: 0, g: d.g + 1, o, s: 0, p: [0, 0], a: [0, 0], k: d.k, t: 1 + Math.floor(Math.random() * 9999), w: -1 }; kurul(); yolla({ t: 'basla', d: api.durum() }); }
  function kurul() { hazirla(); yazi = ''; yaziT = 0; if (d.o === 'yar') { l = engeller(d.t); yar = [yarisci(), yarisci()]; geri = 3.6; hx = 0; uzT = 0; bot = { hata: 0.16, esik: 0.55 + Math.random() * 0.35 }; } }
  function kazan(w) { d.w = w; d.k = d.k.slice(); d.k[w]++; d.n++; bek = 1.2; if (bendeMi()) { de(w === ben ? 'KAZANDIN!' : 'KAYBETTİN', 99); setTimeout(() => duyulur() && (w === ben ? S.basari() : S.uyari?.()), 300); } else de('BİTTİ', 99); }
  // ---- penaltı
  let erken = false; const atan = () => d.s === ben;
  function vur(s) { at = { ...s, t: 0, sal: null }; guc = -1; }
  function sonuc(k) { // atanın cihazı karar verir
    const gol = isabet(at.x, at.y) && !kurtarir(at, k); yay({ t: 'son', b: gol ? 1 : 0, e: [yu(k[0]), yu(k[1])] }); isle(gol, k);
  }
  function isle(gol, k) { const s = d.s; at.sal = k; at.bitti = 1.5; at.gol = gol; d.p = d.p.slice(); d.a = d.a.slice(); d.p[s] += gol ? 1 : 0; d.a[s]++; d.n++; de(gol ? 'GOL!' : isabet(at.x, at.y) ? 'KURTARDI!' : 'DIŞARI!'); ses(() => (gol ? S.basari() : S.carpma?.(0.5))); if (bendeMi()) titret([gol ? 0.7 : 0.3, 0.4, 0.2]); }
  function penAdim(dt) {
    if (d.w >= 0) return; if (bek > 0) bek -= dt; const kaleci = 1 - d.s, bk = !canli() && kaleci !== ben, ba = !canli() && d.s !== ben;
    if (!at) { if (ba && bendeMi() && bek <= 0 && (botB -= dt) <= 0) { const g = 0.5 + Math.random() * 0.33, s = nereye((Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.68), 0.08 + Math.random() * 0.74, g); yay({ t: 'sut', x: yu(s.x), y: yu(s.y), p: yu(g) }); vur(s); } return; }
    at.t += dt; const f = at.t - HAZ, u = ucus(at.g);
    if (f > 0 && !at.ses) { at.ses = true; ses(() => S.carpma?.(0.35 + at.g * 0.4)); if (bk) at.bot = [kis(at.x + (Math.random() + Math.random() - 1) * 0.95, -1, 1), kis(at.y + (Math.random() + Math.random() - 1) * 0.6, 0, 0.9)]; }
    const hd = bk ? at.bot ?? [0, 0.4] : kaleci === ben && bendeMi() ? el : at.sal ?? el; if (f > (bk ? 0.1 : -9)) { const m = dt * (bk ? 3.6 : 2.3), dx = hd[0] - kEl[0], dy = hd[1] - kEl[1], r = Math.hypot(dx, dy); if (r > 0.001) { kEl[0] += dx * Math.min(1, m / r); kEl[1] += dy * Math.min(1, m / r); } }
    if (at.bitti === undefined) {
      if (f >= u && bendeMi()) { if (!canli()) sonuc(kEl.slice()); else if (atan()) { if (at.uzak) sonuc(at.uzak); else if (f > u + 1.6) sonuc([0, 0.4]); } else if (!at.yolla) { at.yolla = true; yolla({ t: 'el', n: d.n, g: d.g, e: [yu(kEl[0]), yu(kEl[1])] }); } }
      if (at && !bendeMi() && f > u + 3) at = null;
    } else if ((at.bitti -= dt) <= 0) { const w = karar(d.p, d.a); if (w >= 0) return kazan(w); d.s = 1 - d.s; hazirla(); }
  }
  // ---- yarış
  function yarAdim(dt) {
    if (d.w >= 0) return; if (geri > 0) { const e = Math.ceil(geri - 0.6); geri -= dt; if (Math.ceil(geri - 0.6) !== e) ses(() => (geri > 0.6 ? S.tik() : S.secim())); if (geri > 0.6) return; }
    const b = yar[ben], r = yar[1 - ben]; if (bendeMi()) { const ne = sur(b, hx, turbo, l, dt); if (ne === 'halka') ses(() => S.secim()); if (ne === 'carp') { ses(() => S.carpma?.(0.8)); titret([0.9, 0.6, 0.25]); } if (ne === 'bitti') { bitir(); yay({ t: 'bit', sn: b.bit, b: ben }); } if (turbo && b.y > 0.02 && !b.bit) titret([0.05, 0.22, 0.08]); }
    if (!bendeMi()) return yar.forEach((a) => uzak(a, dt)); if (!canli()) { const ne = botSur(r, bot, l, dt); if (ne === 'bitti') yay({ t: 'bit', sn: r.bit, b: 1 - ben }); } else uzak(r, dt);
    if ((elT -= dt) <= 0) { elT = canli() ? 0.16 : 0.5; for (const i of canli() ? [ben] : [0, 1]) yay({ t: 'yer', b: i, z: yu(yar[i].z), x: yu(yar[i].x), v: yu(yar[i].v) }); }
    if (b.bit && r.bit) kazan(b.bit <= r.bit ? ben : 1 - ben); else if (b.bit && canli() && (uzT += dt) > 25) kazan(ben);
  }
  function uzak(r, dt) { r.z += r.v * dt; if (!r.bit) r.sn += dt; if (r.hz !== undefined) { r.z += (r.hz - r.z) * Math.min(1, dt * 5); r.hz += r.v * dt; r.x += (r.hx - r.x) * Math.min(1, dt * 8); } }
  function bitir() { const b = yar[ben]; if (!rekor || b.bit < rekor) { rekor = b.bit; try { localStorage.setItem('balik-konsol', rekor); } catch {} de('REKOR ' + b.bit.toFixed(2), 3); } else de(b.bit.toFixed(2) + ' sn', 3); }
  const api = {
    basla(y, r) { ben = y; karsi = r; d = { ...d, k: [0, 0] }; if (y) { d = { n: 0, g: -1, o: '', s: 0, p: [0, 0], a: [0, 0], k: [0, 0], t: 1, w: -1 }; kurul(); } else ac(''); }, birak() { karsi = 'bot'; ben = 0; turbo = false; guc = -1; if (d.o) { d.o = ''; d.g++; } at = null; },
    rakipVer(r) { karsi = r; at = at && at.bitti === undefined && !atan() ? null : at; if (d.o === 'yar') { const u = yar[1 - ben]; u.i = l.findIndex((e) => e.z >= u.z); if (u.i < 0) u.i = l.length; u.sn = yar[ben].sn; u.v ||= 20; } },
    durum: () => ({ n: d.n, g: d.g, o: d.o, s: d.s, p: d.p, a: d.a, k: d.k, t: d.t, w: d.w }),
    esitle(y, zorla, kurucudan) {
      canliT = saat; if (!gecerli(y) || !say(y.n, 0, 1e6) || !say(y.g, 0, 1e9)) return; if (!zorla && (y.g === d.g ? y.n <= d.n : !kurucudan || (bendeMi() && y.g < d.g))) return; if (y.g === d.g && at && !zorla) return;
      const yeni = y.g !== d.g || y.o !== d.o; d = { n: y.n, g: y.g, o: y.o, s: y.s, p: y.p.slice(), a: y.a.slice(), k: y.k.slice(), t: y.t, w: y.w }; if (yeni) kurul(); else hazirla(); if (d.w >= 0) de(!bendeMi() ? 'BİTTİ' : d.w === ben ? 'KAZANDIN!' : 'KAYBETTİN', 99);
    },
    geldi(y) {
      canliT = saat; if (y.g !== d.g || d.w >= 0) return; const e = Array.isArray(y.e) && y.e.length === 2 && y.e.every((v) => say(v, -1.5, 1.5)) ? y.e : null;
      if (d.o === 'yar') { const i = bendeMi() ? 1 - ben : y.b; if (y.b !== i || !yar[i]) return; const r = yar[i]; if (y.t === 'yer' && say(y.z, 0, YOL + 400) && say(y.x, -2, 2) && say(y.v, 0, 60)) { if (!bendeMi() && y.z > 1 && geri > 0) { geri = 0; r.z = y.z; } r.hz = y.z; r.hx = y.x; r.v = y.v; } else if (y.t === 'bit' && say(y.sn, 20, 600) && !r.bit) r.bit = y.sn; return; }
      if (d.o !== 'pen' || y.n !== d.n) return; if (y.t === 'sut' && at?.bitti !== undefined) { at.bitti = 0; penAdim(0); if (d.w >= 0) return; } // karşı taraf benden önce hazır
      if (y.t === 'sut' && !at && (!bendeMi() || !atan()) && say(y.x, -1.3, 1.3) && say(y.y, 0, 2) && say(y.p, 0, 1)) vur({ x: y.x, y: y.y, g: y.p }); else if (y.t === 'el' && at && e && atan()) at.uzak = e; else if (y.t === 'son' && at && at.bitti === undefined && e && !(bendeMi() && atan())) { at.t = Math.max(at.t, HAZ + ucus(at.g)); kEl = e.slice(); isle(y.b === 1, e); }
    },
    girdi(q, dt) {
      const yan = q.dx * 11 + (q.yan ?? 0) * dt * 2.6; if (d.w >= 0) { if (q.bas && bek <= 0) ac(''); return; }
      if (!d.o) { if (ben !== 0) return; secT += yan * 0.8; if (Math.abs(secT) > 0.45) { const s = kis(sec + Math.sign(secT), 0, 1); if (s !== sec) { sec = s; S.tik(); } secT = 0; } if (q.bas && bek <= 0) ac(sec ? 'yar' : 'pen'); return; }
      if (d.o === 'yar') { hx = kis(hx + yan, -1.2, 1.2); if (geri > 0.6) hx = kis(hx, -1, 1); turbo = q.tut && geri <= 0.6; return; }
      const h = atan() ? nis : el; if (!at || !atan()) { h[0] = kis(h[0] + yan * 0.8, -1.05, 1.05); h[1] = kis(h[1] + q.dy * 7 + q.ileri * dt * 1.5, 0.05, 0.95); }
      if (!atan() || at || bek > 0) { guc = -1; erken = q.tut && atan() && !at && (erken || q.bas); return; } if (q.bas || (erken && q.tut)) guc = 0; erken = false; if (guc >= 0) { if (q.tut) guc = Math.min(1, guc + dt * 0.85); if (q.birak || guc >= 1) { const g = Math.max(0.15, guc), s = nereye(nis[0] + sin(saat * 5.1) * 0.05, nis[1] + sin(saat * 6.7) * 0.04, g); yay({ t: 'sut', x: yu(s.x), y: yu(Math.max(0, s.y)), p: yu(g) }); vur({ x: s.x, y: Math.max(0, s.y), g }); } }
    },
    adim(dt) {
      saat += dt; if (yaziT > 0) yaziT -= dt; const a = bendeMi() || saat - canliT < 9; if (a !== acik) { acik = a; ekranVer(a ? tex : null); if (!a) { d.o = ''; at = null; } } if (!a) return;
      if (!d.o && bek > 0) bek -= dt; if (d.w >= 0 && bek > 0) bek -= dt; if (d.o === 'pen') penAdim(dt); else if (d.o === 'yar') yarAdim(dt); if (!bendeMi() && !duyulur()) return; if ((cizT -= dt) <= 0) { cizT = Math.max(0, cizT + 1 / kareSn()); ciz(); tex.needsUpdate = true; }
    },
    goz(v, u) { const ty = Math.tan(kamera.fov * Math.PI / 360), m = Math.max(0.218 / ty, 0.36 / (ty * kamera.aspect)); v.set(EKRAN.x, EKRAN.y + 0.008 - Math.sin(0.07) * m, EKRAN.z + 0.024 + Math.cos(0.07) * m); u.set(EKRAN.x, EKRAN.y + 0.008, EKRAN.z + 0.024); },
    hud: () => ({ puan: d.o === 'pen' ? [d.p[ben], d.p[1 - ben]] : [d.k[ben], d.k[1 - ben]], sira: d.o === 'pen' && d.w < 0 ? (atan() ? 0 : 1) : -1, guc: d.o === 'pen' ? guc : d.o === 'yar' && d.w < 0 ? yar[ben].y : -1, dugme: d.w >= 0 ? 'Menü' : !d.o ? 'Seç' : d.o === 'yar' ? 'Turbo' : atan() ? 'Şut' : '',
      alt: d.w >= 0 ? '{bas}: oyun seç' : !d.o ? (ben ? 'Arkadaşın oyun seçiyor' : 'Sağa sola kaydır · {bas}: başla') : d.o === 'yar' ? 'Sağa sola kaydır · {tut}: turbo' : atan() ? 'Köşeyi seç · {tut}: güç, bırakınca şut' : 'Kaleci sensin · eldiveni topa götür' }),
    _: { d: () => d, yar: () => yar, at: () => at, nis: () => nis, el: () => el, hx: (v) => (hx = v), l: () => l, c, geri: () => geri, guc: () => guc },
  };
  // ---- çizim
  const yaz = (s, a, b, p = 20, r = '#fff', h = 'center') => { x.font = `800 ${p}px system-ui, Arial`; x.textAlign = h; x.lineJoin = 'round'; x.lineWidth = p / 6; x.strokeStyle = '#0a1622b0'; x.strokeText(s, a, b); x.fillStyle = r; x.fillText(s, a, b); };
  const dik = (r, a, b, w, h) => { x.fillStyle = r; x.fillRect(a, b, w, h); }, dai = (r, a, b, k) => { x.fillStyle = r; x.beginPath(); x.arc(a, b, Math.max(0.1, k), 0, 7); x.fill(); };
  function ciz() {
    if (!d.o) menuCiz(); else if (d.o === 'pen') penCiz(); else yarCiz();
    if (yaziT > 0 && yazi) yaz(yazi, 256, d.o === 'pen' ? 66 : 120, 40, '#ffe27a');
  }
  function menuCiz() {
    const g = x.createLinearGradient(0, 0, 0, BOY); g.addColorStop(0, '#15324a'); g.addColorStop(1, '#0a1824'); x.fillStyle = g; x.fillRect(0, 0, EN, BOY); yaz('OYUN SEÇ', 256, 44, 24);
    ['Penaltı', 'Deniz yarışı'].forEach((s, i) => { const a = 46 + i * 220, on = i === sec; x.fillStyle = on ? '#ffd35c' : '#ffffff22'; x.beginPath(); x.roundRect(a - 5, 65, 210, 158, 14); x.fill(); x.save(); x.beginPath(); x.roundRect(a, 70, 200, 148, 10); x.clip();
      if (i) { dik('#8fd0ee', a, 70, 200, 60); dik('#1f86b8', a, 130, 200, 88); for (const [u, w, r] of [[40, 150, 4], [160, 150, 4], [16, 185, 8], [184, 185, 8]]) dai(u < 100 ? '#e2412f' : '#2fae55', a + u, w, r); jet(a + 100, 178, 1.5, '#ff8a2b', 0); } else { dik('#8fd0ee', a, 70, 200, 60); dik('#3d9a45', a, 130, 200, 88); x.strokeStyle = '#fff'; x.lineWidth = 5; x.strokeRect(a + 45, 88, 110, 60); topCiz(a + 100, 186, 13); } x.restore(); yaz(s, a + 100, 248, 19, on ? '#ffe27a' : '#fff'); });
    yaz(rekor ? `Yarış rekorun ${rekor.toFixed(2)} sn` : '', 256, 277, 13, '#bcd3e2');
  }
  function topCiz(a, b, r) { dai('#1d2329', a, b, r * 1.06); dai('#fff', a, b, r * 0.96); for (let i = 0; i < 5; i++) dai('#22282e', a + Math.cos(i * 1.257 + a * 0.05) * r * 0.62, b + sin(i * 1.257 + a * 0.05) * r * 0.62, r * 0.2); dai('#22282e', a, b, r * 0.24); }
  const KX = (u) => 256 + u * 148, KY = (v) => 176 - v * 98;
  function adam(a, b, k, forma, eg = 0, kol = 0) { x.save(); x.translate(a, b); x.rotate(eg); x.scale(k, k); x.lineCap = 'round'; x.strokeStyle = '#1c2a44'; x.lineWidth = 8; x.beginPath(); x.moveTo(-5, -26); x.lineTo(-7 - kol * 5, 0); x.moveTo(5, -26); x.lineTo(7 + kol * 5, 0); x.stroke(); x.strokeStyle = forma; x.lineWidth = 7; x.beginPath(); x.moveTo(-9, -50); x.lineTo(-17 - kol * 4, -38 - kol * 30); x.moveTo(9, -50); x.lineTo(17 + kol * 4, -38 - kol * 30); x.stroke(); x.fillStyle = forma; x.beginPath(); x.roundRect(-11, -56, 22, 32, 6); x.fill(); dai('#d9a071', 0, -64, 8); x.fillStyle = '#3a2618'; x.beginPath(); x.arc(0, -66, 8, 3.2, 6.2); x.fill(); x.restore(); }
  function penCiz() {
    dik('#7cc4ea', 0, 0, EN, 70); dik('#39506a', 0, 46, EN, 52); for (let i = 0; i < 64; i++) dik(['#e7c9a0', '#d2553f', '#f1f1f1', '#3f78c4', '#efc33f'][i % 5], i * 8 + (i % 3), 52 + (i * 7) % 30 + (yaziT > 0 && yazi === 'GOL!' ? sin(saat * 14 + i) * 3 : 0), 5, 6); dik('#1d6f8c', 0, 92, EN, 16); for (let i = 0; i < 8; i++) dik(i % 2 ? '#3f9e48' : '#48ab51', 0, 108 + i * i * 3.1, EN, 45);
    x.strokeStyle = '#ffffff70'; x.lineWidth = 1; x.beginPath(); for (let i = 0; i <= 20; i++) { const u = -1 + i / 10; x.moveTo(KX(u), KY(1)); x.lineTo(KX(u * 0.9), KY(0) - 8); } for (let i = 0; i <= 7; i++) { x.moveTo(KX(-1), KY(i / 7)); x.lineTo(KX(1), KY(i / 7)); } x.stroke(); x.strokeStyle = '#fff'; x.lineWidth = 6; x.beginPath(); x.moveTo(KX(-1), KY(0)); x.lineTo(KX(-1), KY(1)); x.lineTo(KX(1), KY(1)); x.lineTo(KX(1), KY(0)); x.stroke(); x.lineWidth = 2; x.beginPath(); x.moveTo(0, 178); x.lineTo(EN, 178); x.stroke();
    const f = at ? at.t - HAZ : -1, u = at ? kis(f / ucus(at.g), 0, 1) : 0, rk = ['#e2553f', '#3f78c4'], kl = 1 - d.s, dal = f > 0 || at?.bitti !== undefined; // kaleci
    const gx = kEl[0], gy = kEl[1]; adam(KX(dal ? gx * 0.72 : gx * 0.25 + sin(saat * 3) * 0.03), KY(dal ? Math.max(0, gy - 0.45) * 0.7 : 0) + 4, 1.05, kl ? '#efc33f' : '#7ed08a', dal ? kis(gx * 1.25, -1.35, 1.35) : 0, dal ? 1 : 0.35);
    if (dal) for (const s of [-1, 1]) dai('#fff', KX(gx) + s * 7, KY(gy), 7);
    if (bendeMi() && d.w < 0 && !atan() && !at?.bitti) { x.strokeStyle = '#ffe27a'; x.lineWidth = 3; x.beginPath(); x.arc(KX(el[0]), KY(el[1]), 15, 0, 7); x.stroke(); }
    if (bendeMi() && atan() && !at && d.w < 0) { const a = KX(nis[0] + sin(saat * 5.1) * 0.05), b = KY(nis[1] + sin(saat * 6.7) * 0.04); x.strokeStyle = guc > 0.8 ? '#ff6a4d' : '#ffe27a'; x.lineWidth = 3; x.beginPath(); x.arc(a, b, 12, 0, 7); x.moveTo(a - 18, b); x.lineTo(a - 7, b); x.moveTo(a + 7, b); x.lineTo(a + 18, b); x.stroke(); }
    let bx = 256, by = 250, r = 13; if (u > 0) { const hx2 = KX(at.x), hy = KY(at.y); bx += (hx2 - 256) * u; by += (hy - 250) * u - sin(u * 3.14) * 16; r = 13 - 7 * u; if (at.bitti !== undefined && !at.gol && isabet(at.x, at.y)) { const g = 1.5 - at.bitti; bx += (at.x > at.sal[0] ? 1 : -1) * g * 60; by = Math.min(214, by + g * g * 130); } else if (at.gol) by = Math.min(KY(0) - 4, by + (1.5 - at.bitti) ** 2 * 120); }
    const kos = at ? kis(at.t / HAZ, 0, 1) : 0, egil = at ? kis(at.x * 0.16, -0.16, 0.16) * kos : 0; if (u < 0.4) adam(196 + kos * 38, 284 - kos * 14, 1.45, rk[d.s], egil, 0.2 + Math.abs(sin((at?.t ?? 0) * 16)) * 0.6 * (kos < 1 ? 1 : 0)); dai('#0003', bx, Math.max(by + r, 262 - u * 84), r * 0.9); topCiz(bx, by, r);
    const ad = adlar(ben); for (const i of [0, 1]) { const a = i ? 506 : 6; dik(rk[i], i ? 372 : 0, 0, 140, 24); yaz(`${ad[i]}  ${d.p[i]}`, a, 18, 15, '#fff', i ? 'right' : 'left'); for (let j = 0; j < SUR; j++) dai(j < Math.min(SUR, d.a[i]) ? '#ffe27a' : '#ffffff50', i ? 500 - j * 13 : 12 + j * 13, 32, 4); }
  }
  function jet(a, b, k, r, y) { x.save(); x.translate(a, b); x.rotate(y); x.scale(k, k); x.fillStyle = '#ffffffb0'; x.beginPath(); x.ellipse(0, 9, 22, 6, 0, 0, 7); x.fill(); x.fillStyle = '#f4f6f8'; x.beginPath(); x.moveTo(-14, 8); x.lineTo(-11, -4); x.lineTo(11, -4); x.lineTo(14, 8); x.fill(); x.fillStyle = r; x.beginPath(); x.moveTo(-11, 1); x.lineTo(-8, -9); x.lineTo(8, -9); x.lineTo(11, 1); x.fill(); x.fillStyle = '#ff7a2b'; x.beginPath(); x.roundRect(-7, -27, 14, 17, 4); x.fill(); x.strokeStyle = '#1c2a44'; x.lineWidth = 4; x.beginPath(); x.moveTo(-7, -22); x.lineTo(-11, -12); x.moveTo(7, -22); x.lineTo(11, -12); x.stroke(); dai('#fff', 0, -32, 6); x.restore(); }
  function yarCiz() {
    const izl = !bendeMi(), b = yar[izl ? 1 : ben], r = yar[izl ? 0 : 1 - ben], hor = 104, F = 235, cx = b.x * YARI * 0.82, z0 = b.z, sy = b.sars * sin(saat * 50) * 5; let k = 0, kt = 0; for (let i = 0; i < 10; i++) k += kivrim(z0 + i * 12) * 0.1;
    dik('#86ccf0', 0, 0, EN, hor); dai('#fff3c4', 400, 34, 17); x.fillStyle = '#6f9fae'; const kay = (z0 * 0.12 + k * 40) % 512; for (let i = -1; i < 7; i++) { const a = i * 128 - kay; x.beginPath(); x.moveTo(a, hor); x.quadraticCurveTo(a + 64, hor - 30 - (i & 1) * 16, a + 150, hor); x.fill(); }
    dik('#1b7fb2', 0, hor, EN, BOY - hor); const Y = (s) => hor + 2.7 * F / s, px = [], ADIM = 7, bas = Math.floor(z0 / ADIM) * ADIM; let ox = 0, yv = 0; // kıvrım uzaklaştıkça birikir
    for (let i = 0; i < 34; i++) { const z = bas + i * ADIM, s = z - z0 + 5; yv += kivrim(z) * 0.075 * ADIM / 7; ox += yv; px.push([z, s, ox]); if (s > 1.5) { const y1 = Y(s), y2 = Y(s + ADIM); if ((z / ADIM) & 1) dik('#2389bd', 0, y2, EN, y1 - y2); } }
    const X = (u, z, s) => { const i = kis((z - bas) / ADIM, 0, 32.9), a = i | 0; return 256 + (u * YARI - cx + px[a][2] + (px[a + 1][2] - px[a][2]) * (i - a)) * F / s + sy; }, ciz1 = [];
    for (const [z, s] of px) if (s > 3 && z >= 0 && z % 14 === 0) ciz1.push([s, () => { for (const t of [-1.12, 1.12]) { const a = X(t, z, s), y = Y(s), q = F / s * 0.42; if (a < -20 || a > 532) continue; dai('#0c4a6a60', a, y, q * 1.1); dai(t < 0 ? '#e2412f' : '#2fae55', a, y - q * 0.7, q); } }]);
    for (let i = Math.max(0, b.i - 1); i < l.length && l[i].z < z0 + 225; i++) { const e = l[i], s = e.z - z0 + 5; if (s < 3.5) continue; ciz1.push([s, () => { const a = X(e.x, e.z, s), y = Y(s), q = F / s; if (e.h) { x.strokeStyle = '#ffe14d'; x.lineWidth = Math.max(1, q * 0.28); x.beginPath(); x.ellipse(a, y - q * 1.3, q * 1.7, q * 1.4, 0, 0, 7); x.stroke(); } else { x.fillStyle = '#7a4a26'; x.beginPath(); x.roundRect(a - q * 0.75, y - q * 1.5, q * 1.5, q * 1.7, q * 0.25); x.fill(); dik('#c9ced2', a - q * 0.75, y - q * 1.1, q * 1.5, q * 0.16); dik('#c9ced2', a - q * 0.75, y - q * 0.4, q * 1.5, q * 0.16); } }]); }
    { const s = YOL - z0 + 5; if (s > 3 && s < 225) ciz1.push([s, () => { const a = X(-1.12, YOL, s), c2 = X(1.12, YOL, s), y = Y(s), h = F / s * 5; dik('#fff', a, y - h, Math.max(1, h * 0.05), h); dik('#fff', c2, y - h, Math.max(1, h * 0.05), h); for (let i = 0; i < 12; i++) dik(i % 2 ? '#111' : '#fff', a + (c2 - a) * i / 12, y - h, (c2 - a) / 12 + 1, h * 0.16); }]); }
    { const s = r.z - z0 + 5; if (s > 3 && s < 225) ciz1.push([s, () => jet(X(r.x, r.z, s), Y(s) - F / s * 0.25, F / s * 0.058, '#3f78c4', 0)]); }
    ciz1.sort((a, c) => c[0] - a[0]).forEach((e) => e[1]()); const hizli = turbo && b.y > 0.02 && !izl; if (hizli) { x.strokeStyle = '#ffffff60'; x.lineWidth = 2; x.beginPath(); for (let i = 0; i < 12; i++) { const a = kar(i + Math.floor(saat * 18) * 31) * 6.28, q = 150 + kar(i * 9) * 60; x.moveTo(256 + Math.cos(a) * q, 150 + sin(a) * q * 0.6); x.lineTo(256 + Math.cos(a) * q * 1.3, 150 + sin(a) * q * 0.78); } x.stroke(); }
    kt = kis((hx - b.x) * 0.5, -0.35, 0.35); jet(256 + (b.x * YARI - cx) * F / 6.5 + sy, 236 + sin(saat * 9) * 1.5, 2.1, '#e2412f', izl ? 0 : kt);
    dik('#0a162290', 0, 0, EN, 30); const on = b.z >= r.z ? 1 : 2; yaz(`${on}.`, 14, 23, 20, '#ffe27a', 'left'); yaz(b.sn.toFixed(1) + ' sn', 58, 22, 15, '#fff', 'left'); yaz(Math.round(b.v * 3) + ' km/s', 500, 22, 15, '#fff', 'right'); dik('#ffffff50', 160, 13, 220, 4); dai('#3f78c4', 160 + 220 * kis(r.z / YOL, 0, 1), 15, 6); dai('#e2412f', 160 + 220 * kis(b.z / YOL, 0, 1), 15, 6);
    if (geri > 0) yaz(geri > 0.6 ? String(Math.ceil(geri - 0.6)) : 'BAŞLA', 256, 165, 58, '#ffe27a'); else if (b.bit && d.w < 0) yaz('Rakip bekleniyor', 256, 165, 20);
  }
  return api;
}
