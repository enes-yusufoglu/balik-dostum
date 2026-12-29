// Amerikan bilardosu (8 top), küçük masa. Vuruş herkeste aynı adımlarla hesaplanır; vuran, toplar durunca son dizilişi yollar.
// Kural: ilk soktuğun grup senindir; grubunu bitirip 8'i sokan kazanır. Beyaz delikte ya da yanlış topa ilk vuruş: sıra karşıya geçer.
import * as THREE from 'three';
import { SALON } from './tekne.js';
import { parlak } from './salon.js';

export const EN = 0.38, BOY = 0.78, R = 0.021, ADIM = 1 / 400; // iç ölçülerin yarısı, topun yarıçapı
const DELIK = [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]].map(([a, b]) => [a * (EN + (b ? 0.006 : 0.016)), b * (BOY + 0.006)]), DR = 0.046, DURGUN = 0.012;
const RENK = ['#f4efe2', '#e8b51d', '#1f4fa8', '#c8302b', '#5a2a82', '#dd6b1f', '#1d7a45', '#7c1f28', '#17171a'];
const grupu = (i) => (i === 0 ? 0 : i === 8 ? 3 : i < 8 ? 1 : 2);

// toplar: { x, z, vx, vz, var } dizisi; bir adım ilerler, olanları yazar
export function adimla(t, olay) {
  for (const b of t) { if (!b.v || !(b.vx || b.vz)) continue; const h = Math.sqrt(b.vx * b.vx + b.vz * b.vz), y = Math.max(0, h - (0.2 + h * 0.28) * ADIM) / h; if (h < DURGUN) { b.vx = b.vz = 0; continue; } b.vx *= y; b.vz *= y; b.x += b.vx * ADIM; b.z += b.vz * ADIM; }
  for (let i = 0; i < 16; i++) { const a = t[i]; if (!a.v) continue; for (let j = i + 1; j < 16; j++) { const b = t[j]; if (!b.v || !(a.vx || a.vz || b.vx || b.vz)) continue;
    const dx = b.x - a.x, dz = b.z - a.z, k = dx * dx + dz * dz; if (k >= 4 * R * R || k === 0) continue;
    const u = Math.sqrt(k), nx = dx / u, nz = dz / u, g = (2 * R - u) / 2 + 1e-6; a.x -= nx * g; a.z -= nz * g; b.x += nx * g; b.z += nz * g;
    const y = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz; if (y <= 0) continue; const ox = a.vx, oz = a.vz, p = y * 0.975; a.vx -= nx * p; a.vz -= nz * p; b.vx += nx * p; b.vz += nz * p; olay.tik = Math.max(olay.tik, y);
    if (i === 0 && !olay.ilk) { olay.ilk = j; const f = 0.14 + 0.5 * olay.fal; a.vx += ox * f * (y / Math.sqrt(ox * ox + oz * oz || 1)); a.vz += oz * f * (y / Math.sqrt(ox * ox + oz * oz || 1)); } } }
  for (let i = 0; i < 16; i++) { const b = t[i]; if (!b.v || !(b.vx || b.vz)) continue; let agiz = false;
    for (const [px, pz] of DELIK) { const dx = b.x - px, dz = b.z - pz, k = dx * dx + dz * dz; if (k < DR * DR) { b.v = 0; b.vx = b.vz = 0; olay.giren.push(i); break; } if (k < (pz ? 0.0046 : 0.0031)) agiz = true; }
    if (!b.v) continue; const X = EN - R, Z = BOY - R;
    if (agiz) { if (Math.abs(b.x) > X + 0.012 || Math.abs(b.z) > Z + 0.012) { b.v = 0; b.vx = b.vz = 0; olay.giren.push(i); } continue; }
    if (Math.abs(b.x) > X) { if (b.x * b.vx > 0) { b.vx *= -0.78; b.vz *= 0.97; olay.bant = Math.max(olay.bant, Math.abs(b.vx)); } b.x = Math.sign(b.x) * X; }
    if (Math.abs(b.z) > Z) { if (b.z * b.vz > 0) { b.vz *= -0.78; b.vx *= 0.97; olay.bant = Math.max(olay.bant, Math.abs(b.vz)); } b.z = Math.sign(b.z) * Z; } }
}
export const yeniOlay = (fal = 0) => ({ ilk: 0, giren: [], tik: 0, bant: 0, fal });
export function diz() { // beyaz başta, üçgen kıçta; 8 ortada, köşelerde bir düz bir çizgili
  const t = [{ x: 0, z: -BOY / 2, vx: 0, vz: 0, v: 1 }], S = [1, 9, 2, 10, 8, 3, 11, 4, 12, 5, 13, 6, 14, 15, 7], y = []; let k = 0;
  for (let s = 0; s < 5; s++) for (let i = 0; i <= s; i++) y[S[k++]] = [(i - s / 2) * R * 2.02, BOY / 2 + s * R * 1.76];
  for (let i = 1; i < 16; i++) t.push({ x: y[i][0], z: y[i][1], vx: 0, vz: 0, v: 1 }); return t;
}
const bos = (t, x, z, k = -1) => t.every((b, i) => i === k || !b.v || (b.x - x) ** 2 + (b.z - z) ** 2 > 4.4 * R * R);
function koyBos(t, i, z) { for (let s = 0; s < 40; s++) { const y = Math.max(-BOY + R, Math.min(BOY - R, z + (s & 1 ? 1 : -1) * Math.ceil(s / 2) * R)); if (bos(t, 0, y, i)) { Object.assign(t[i], { x: 0, z: y, vx: 0, vz: 0, v: 1 }); return; } } Object.assign(t[i], { x: 0, z, vx: 0, vz: 0, v: 1 }); }
// atış bitti: kurallar. d.gr: 0. koltuğun grubu (0 belirsiz, 1 düz, 2 çizgili)
const takimT = (d, s) => (d.gr ? ((s & 1) === 0 ? d.gr : 3 - d.gr) : 0); // koltuğun top grubu
export function kural(d, t, ol, n = 2) {
  if (n === 1) return tekKural(d, t, ol);
  const s = d.s & 1, benim = d.gr ? (s === 0 ? d.gr : 3 - d.gr) : 0, acilis = d.n === 0, beyaz = ol.giren.includes(0), r = { faul: '', yazi: '' };
  const kalanOnce = benim ? t.filter((b, i) => grupu(i) === benim && (b.v || ol.giren.includes(i))).length : 9, sekizde = benim && kalanOnce === 0;
  if (beyaz) r.faul = 'Beyaz delikte'; else if (!ol.ilk) r.faul = 'Hiçbir topa değmedi'; else if (!acilis && benim && grupu(ol.ilk) !== (sekizde ? 3 : benim)) r.faul = 'Önce yanlış topa değdi'; else if (!acilis && !benim && ol.ilk === 8) r.faul = 'Önce siyaha değdi';
  if (ol.giren.includes(8)) { if (acilis) koyBos(t, 8, BOY / 2); else { d.w = sekizde && !r.faul ? s : 1 - s; r.yazi = d.w === s ? 'Siyah girdi' : 'Siyah erken girdi'; } }
  if (beyaz) koyBos(t, 0, -BOY / 2);
  const girdi = ol.giren.filter((i) => i && i !== 8); if (!d.gr && !acilis && !r.faul && girdi.length) { const g = grupu(girdi[0]); d.gr = s === 0 ? g : 3 - g; r.grup = true; }
  const son = d.gr ? (s === 0 ? d.gr : 3 - d.gr) : 0; if (d.w < 0 && (r.faul || !girdi.some((i) => !son || grupu(i) === son))) d.s = (d.s + 1) % n; d.n++; return r;
}
// alıştırma: rakip ve grup yok, bütün toplar girince siyah
function tekKural(d, t, ol) {
  const beyaz = ol.giren.includes(0), son = !t.some((b, i) => i && i !== 8 && (b.v || ol.giren.includes(i))), r = { faul: beyaz ? 'Beyaz delikte' : ol.ilk ? '' : 'Hiçbir topa değmedi', yazi: '' };
  if (ol.giren.includes(8)) { if (son && !beyaz) d.w = 0; else koyBos(t, 8, BOY / 2); } if (beyaz) koyBos(t, 0, -BOY / 2); d.n++; return r;
}
// ilk değilecek top: [uzaklık, top numarası]
export function isin(t, x, z, dx, dz) { let en = 9, no = 0; for (let i = 1; i < 16; i++) { const b = t[i]; if (!b.v) continue; const ax = b.x - x, az = b.z - z, u = ax * dx + az * dz; if (u <= 0) continue; const y = ax * ax + az * az - u * u, k = 4 * R * R - y; if (k <= 0) continue; const m = u - Math.sqrt(k); if (m < en) { en = Math.max(0, m); no = i; } } return [en, no]; }
const acik = (t, ax, az, bx, bz, atla) => { const dx = bx - ax, dz = bz - az, u = Math.hypot(dx, dz) || 1e-6; return t.every((b, i) => { if (!b.v || atla.includes(i)) return true; const k = Math.max(0, Math.min(1, ((b.x - ax) * dx + (b.z - az) * dz) / (u * u))); return (ax + dx * k - b.x) ** 2 + (az + dz * k - b.z) ** 2 > 3.9 * R * R; }); };
export function botSec(d, t, ras = Math.random) {
  const g = takimT(d, d.s), c = t[0]; let aday = t.map((b, i) => i).filter((i) => i && t[i].v && (g ? grupu(i) === g : i !== 8)); if (!aday.length) aday = [8]; let en = null;
  if (d.n > 0) for (const i of aday) for (const [px, pz] of DELIK) { const b = t[i], ux = px - b.x, uz = pz - b.z, u = Math.hypot(ux, uz) || 1e-6, hx = b.x - ux / u * 2 * R, hz = b.z - uz / u * 2 * R, vx = hx - c.x, vz = hz - c.z, v = Math.hypot(vx, vz) || 1e-6, kes = (vx * ux + vz * uz) / (u * v);
    if (kes < 0.35 || Math.abs(hx) > EN - R || Math.abs(hz) > BOY - R || !acik(t, c.x, c.z, hx, hz, [0, i]) || !acik(t, b.x, b.z, px, pz, [0, i])) continue; const p = kes * 1.4 - (u + v) * 0.55 - (px && !pz ? 0.15 : 0); if (!en || p > en.p) en = { p, a: Math.atan2(vx, vz), h: Math.min(2.6, 0.75 + (v + u / kes) * 1.05) }; }
  if (!en) { const i = aday.find((k) => acik(t, c.x, c.z, t[k].x, t[k].z, [0, k])) ?? aday[0]; en = { a: Math.atan2(t[i].x - c.x, t[i].z - c.z), h: d.n ? 1.3 : 3.4 }; }
  const a = en.a + (ras() + ras() - 1) * 0.02; return [Math.sin(a) * en.h, Math.cos(a) * en.h];
}

export function kur({ grup, S, titret, bildir, parca, F, yolla, bendeMi, duyulur, kadro }) {
  const [MX, MZ] = SALON.bilardo, UST = F + 0.8, YB = UST + R; const masa = new THREE.Group(); masa.position.set(MX, 0, MZ); masa.matrixAutoUpdate = true; grup.add(masa);
  { const p = parca(), A = '#6d3f22', K = '#54301a', C = '#1f6f62', C2 = '#195a50', kx = EN + 0.05, kz = BOY + 0.05;
    for (const a of [-1, 1]) { for (const b of [-1, 1]) { p.kutu(0.09, 0.66, 0.09, K, a * 0.34, F + 0.33, b * 0.7); p.kutu(0.11, 0.03, 0.11, '#2b1a10', a * 0.34, F + 0.015, b * 0.7); } p.kutu(0.07, 0.055, 2 * kz + 0.04, A, a * (kx + 0.02), UST + 0.006, 0); p.kutu(2 * kx + 0.1, 0.055, 0.07, A, 0, UST + 0.006, a * (kz + 0.02)); p.kutu(0.045, 0.14, 2 * kz, K, a * (kx - 0.005), F + 0.71, 0); p.kutu(2 * kx, 0.14, 0.045, K, 0, F + 0.71, a * (kz - 0.005)); }
    p.kutu(2 * EN + 0.06, 0.02, 2 * BOY + 0.06, C, 0, UST - 0.01, 0);
    for (const a of [-1, 1]) { for (const b of [-1, 1]) p.kutu(0.034, 0.03, BOY - 0.085, C2, a * (EN + 0.017), UST + 0.017, b * (BOY / 2 - 0.004)); p.kutu(2 * EN - 0.08, 0.03, 0.034, C2, 0, UST + 0.017, a * (BOY + 0.017)); }
    for (const [x, z] of DELIK) { p.sil(DR - 0.004, DR - 0.004, 0.004, '#060606', x * 1.012, UST + 0.0015, z * 1.004, 0, 0, 20); p.koy(new THREE.TorusGeometry(DR - 0.003, 0.006, 6, 20), '#15110d', x * 1.012, UST + 0.031, z * 1.004, Math.PI / 2); }
    p.sil(0.004, 0.004, 0.002, '#d9e6df', 0, UST + 0.0012, BOY / 2); const m = p.ag(); masa.add(m); }
  const M = parlak(), K = new THREE.Matrix4(), V = new THREE.Vector3(), Q = new THREE.Quaternion(), EKS = new THREE.Vector3(), BIR = new THREE.Vector3(1, 1, 1), YOK = new THREE.Matrix4().makeScale(0, 0, 0), C = new THREE.Color();
  const coklu = (g, n) => { const m = new THREE.InstancedMesh(g, M, n); m.frustumCulled = false; masa.add(m); return m; };
  const kure = coklu(new THREE.SphereGeometry(R, 18, 12), 16), bant = coklu(new THREE.SphereGeometry(R * 1.008, 18, 6, 0, Math.PI * 2, 1.02, 1.1), 7), leke = coklu(new THREE.SphereGeometry(R * 1.012, 10, 3, 0, Math.PI * 2, 0, 0.42), 14);
  for (let i = 0; i < 16; i++) kure.setColorAt(i, C.set(i > 8 ? RENK[0] : RENK[i])); for (let i = 0; i < 7; i++) bant.setColorAt(i, C.set(RENK[i + 1])); for (let i = 0; i < 14; i++) leke.setColorAt(i, C.set('#fbf8ef'));
  const donus = Array.from({ length: 16 }, () => new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 6, Math.random() * 6, 0)));
  const isteka = (() => { const p = parca(), dik = Math.PI / 2; p.sil(0.0062, 0.0062, 0.012, '#3f73b5', 0, 0, 0.006, dik); p.sil(0.0105, 0.0065, 0.66, '#e0bd84', 0, 0, 0.342, dik); p.sil(0.0145, 0.0105, 0.42, '#3a2015', 0, 0, 0.882, dik); const m = p.ag(); masa.add(m); m.visible = false; m.rotation.order = 'YXZ'; return m; })();
  const cg = new THREE.BufferGeometry(), cp = new Float32Array(3 * 44); cg.setAttribute('position', new THREE.BufferAttribute(cp, 3)); const cizgi = new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.75 })); cizgi.frustumCulled = false; cizgi.visible = false; masa.add(cizgi);

  let d = yeni(), t = diz(), aci = 0, yuk = 0.32, tutT = -1, fal = 0, ol = null, artik = 0, vurT = 0, vur = null, bekle = 0, botT = 0, botV = null, sonG = null, kirli = true, sonBekle = 0, son = 0, gozA = 0; const kuyruk = [];
  function yeni() { return { n: 0, g: 0, s: 0, gr: 0, w: -1 }; }
  const kilit = () => !!(vur || ol || sonBekle > 0), ben = () => kadro().ben, kac = () => Math.max(1, kadro().k.length), botta = () => bendeMi() && kadro().yonet && kadro().k[d.s] === 'bot', benSira = () => d.w < 0 && d.s === ben() && bendeMi(), yuvar = (v) => Math.round(v * 1e5) / 1e5, top = () => t.map((b) => (b.v ? [yuvar(b.x), yuvar(b.z)] : 0));
  const topAl = (l) => { if (!Array.isArray(l) || l.length !== 16) return false; for (let i = 0; i < 16; i++) { const y = l[i], v = Array.isArray(y) && Number.isFinite(y[0]) && Number.isFinite(y[1]); t[i] = { x: v ? Math.max(-0.4, Math.min(0.4, y[0])) : 0, z: v ? Math.max(-0.8, Math.min(0.8, y[1])) : 0, vx: 0, vz: 0, v: v ? 1 : 0 }; } return kirli = true; };
  const nisanla = () => { const g = takimT(d, d.s); let en = 9, k = 0; for (let i = 1; i < 16; i++) if (t[i].v && (g ? grupu(i) === g : i !== 8)) { const u = Math.hypot(t[i].x - t[0].x, t[i].z - t[0].z); if (u < en) { en = u; k = i; } } if (!k && t[8].v) k = 8; if (d.n === 0) k = 1; if (k) aci = Math.atan2(-(t[k].x - t[0].x), -(t[k].z - t[0].z)); };
  function vurus(vx, vz, f, uzak) { tutT = -1; vur = { vx, vz, f, uzak: !!uzak, t: 0 }; if (uzak || d.s !== ben()) aci = Math.atan2(-vx, -vz); if (!uzak) yolla({ t: 'vur', n: d.n, g: d.g, v: [vx, vz, f], b: top() }); }
  function bitti() { const o2 = ol; ol = null; if (o2.uzak) { sonBekle = 5; sonG = o2; return; } sonucla(o2); yolla({ t: 'son', d: api.durum(), o: [o2.ilk, o2.giren] }); }
  function sonucla(o2) { const s = d.s, r = kural(d, t, o2, kac()); kirli = true; bekle = 0.5; botT = 0; duyur(s, r); if (d.s === ben()) nisanla(); }
  function duyur(s, r) { if (!duyulur()) return; const b = ben(), kim = s === b && bendeMi() ? '' : kadro().ad(s) + ': ', biz = b >= 0 && d.w === (b & 1), es = kadro().m === 'es';
    if (d.w >= 0) { if (bendeMi()) { bildir(kac() < 2 ? `Masa bitti: ${d.n} vuruş` : biz ? (es ? 'Kazandınız!' : 'Kazandın!') : es ? 'Karşı takım kazandı.' : 'Rakip kazandı.', 3); if (biz) { S.basari(); titret([0.4, 0.8, 0.12], [0.8, 1, 0.4, 0.3]); } } } else if (r.faul) bildir(kim + r.faul + (kac() < 2 ? '.' : '. Sıra geçti.'), 2.4); else if (r.grup) { const g = takimT(d, s); bildir((kim || (es ? 'Sizin toplar ' : 'Senin toplar ')) + (g === 1 ? 'düz' : 'çizgili'), 2.6); } }
  const say = (v, a, b) => Math.max(a, Math.min(b, Math.round(+v) || 0));
  const api = {
    basla() { const g = d.g + 1; d = yeni(); d.g = g; d.s = (g + 1) % kac(); t = diz(); vur = ol = null; sonBekle = 0; kuyruk.length = 0; tutT = -1; bekle = 0.4; botT = 0; aci = Math.PI; kirli = true; }, birak() { tutT = -1; isteka.visible = cizgi.visible = false; },
    durum: () => ({ ...d, b: top() }),
    esitle(y, zorla, kurucudan) { if (!y || (!zorla && (y.g === d.g ? y.n <= d.n || (kilit() && sonBekle <= 0) : !kurucudan))) return; if (!topAl(y.b)) return; d = { n: say(y.n, 0, 9999), g: say(y.g, 0, 1e6), s: say(y.s, 0, kac() - 1), gr: say(y.gr, 0, 2), w: say(y.w, -1, 1) }; vur = ol = null; sonBekle = 0; bekle = 0.4; tutT = -1; if (d.s === ben()) nisanla(); },
    geldi(y) { if (y.t === 'vur' || y.t === 'son') { kuyruk.push(y); if (kuyruk.length > 6) kuyruk.shift(); } },
    girdi(g, dt) {
      if (ben() < 0) return;
      if (d.w >= 0) { if (g.bas && bekle <= 0) { this.basla(); yolla({ t: 'basla', d: this.durum() }); } return; }
      const ince = tutT >= 0 ? 0.25 : 0.55; aci -= g.dx * ince; yuk = Math.max(0.2, Math.min(0.86, yuk - g.dy * 0.7)); if (g.ileri) fal = Math.max(-1, Math.min(1, fal + g.ileri * dt * 1.6));
      if (!benSira() || kilit() || bekle > 0) { tutT = -1; return; } if (g.bas) tutT = 0;
      if (tutT >= 0) { tutT += dt; if (g.birak) { const p = guc(); if (p < 0.04) { tutT = -1; return; } const h = 0.3 + p ** 1.5 * 3.4; vurus(yuvar(-Math.sin(aci) * h), yuvar(-Math.cos(aci) * h), Math.round(fal * 100) / 100); fal = 0; } }
    },
    adim(dt) {
      if (bekle > 0) bekle -= dt;
      if (kuyruk.length && !vur && !ol) { const y = kuyruk[0]; if (y.t === 'vur') { kuyruk.shift(); if (y.g === d.g && y.n >= d.n && Array.isArray(y.v) && y.v.every(Number.isFinite) && topAl(y.b)) { d.n = y.n; const s = Math.hypot(y.v[0], y.v[1]), k = s > 4 ? 4 / s : 1; vurus(y.v[0] * k, y.v[1] * k, Math.max(-1, Math.min(1, y.v[2] ?? 0)), true); } } else { kuyruk.shift(); if (y.d) { const eski = d.s, gr = d.gr, once = d.n; this.esitle(y.d); if (d.n > once) { const o2 = Array.isArray(y.o) ? y.o : [1, []]; duyur(eski, { faul: d.w < 0 && (y.o?.[1] ?? []).includes?.(0) ? 'Beyaz delikte' : '', grup: !gr && !!d.gr }); } } } }
      if (vur) { vur.t += dt; if (vur.t > (vur.uzak || d.s !== ben() ? 0.55 : 0.07)) { t[0].vx = vur.vx; t[0].vz = vur.vz; ol = yeniOlay(vur.f); ol.uzak = vur.uzak; artik = 0; vurT = 0.5; if (duyulur()) S.dip('kaya', 0.8); if (d.s === ben() && bendeMi()) titret([0.25, 0.6, 0.05]); vur = null; } }
      if (ol) { artik = Math.min(0.06, artik + dt); let hareket = true; ol.tik = ol.bant = 0; const once = ol.giren.length; const eski = t.map((b) => [b.x, b.z]);
        while (artik >= ADIM && hareket) { artik -= ADIM; adimla(t, ol); hareket = t.some((b) => b.v && (b.vx || b.vz)); }
        t.forEach((b, i) => { const dx = b.x - eski[i][0], dz = b.z - eski[i][1], u = Math.hypot(dx, dz); if (u > 1e-6) donus[i].premultiply(Q.setFromAxisAngle(EKS.set(dz / u, 0, -dx / u), u / R)); });
        if (duyulur()) { if (ol.tik > 0.06) S.dip?.('kaya', Math.min(1.5, 0.25 + ol.tik * 0.5)); else if (ol.bant > 0.15) S.dip?.('ot', Math.min(1.2, ol.bant * 0.5)); if (ol.giren.length > once) S.dip?.('kum', 2); } kirli = true; if (!hareket) bitti(); }
      if (sonBekle > 0 && (sonBekle -= dt) <= 0) { sonBekle = 0; if (sonG) sonucla(sonG); }
      if (botta() && d.w < 0 && !kilit() && bekle <= 0) { botT += dt; if (!botV) { botV = botSec(d, t); } const h = Math.atan2(-botV[0], -botV[1]), f = Math.atan2(Math.sin(h - aci), Math.cos(h - aci)); aci += f * Math.min(1, dt * 4); if (botT > 1.5) { botT = 0; const v = botV; botV = null; vurus(yuvar(v[0]), yuvar(v[1]), 0); } } else botV = null;
      ciz(dt);
    },
    goz(v, h) { // beyazın ardında; duvara yaklaşınca öne gelir ve yükselir
      const f = Math.atan2(Math.sin(aci - gozA), Math.cos(aci - gozA)); gozA += Math.abs(f) > 0.6 ? f * 0.12 : f; const izle = ol || vur && vur.uzak, sx = Math.sin(gozA), sz = Math.cos(gozA), bx = MX + (izle ? 0 : son ? son[0] : t[0].x), bz = MZ + (izle ? 0 : son ? son[1] : t[0].z); let u = 0.27 + (0.86 - yuk) * 0.42;
      for (let i = 0; i < 12 && (bx + sx * u < -1.38 || bx + sx * u > 1.2 || bz + sz * u < 0.95 || bz + sz * u > 4.8); i++) u -= 0.05; const y = Math.min(0.9, yuk + Math.max(0, 0.6 - u) * 0.35);
      if (izle) { gozV.set(MX + 0.75, UST + 0.86, MZ); gozH.set(MX, UST, MZ); } else { gozV.set(bx + sx * u, UST + y, bz + sz * u); gozH.set(bx - sx * 0.35, UST, bz - sz * 0.35); }
      if (!son) { yV.copy(gozV); yH.copy(gozH); } yV.lerp(gozV, 0.12); yH.lerp(gozH, 0.12); son = [t[0].x, t[0].z]; v.copy(yV); h.copy(yH);
    },
    hud() { const q = kadro(), es = q.m === 'es', b = q.ben, tekM = kac() < 2, biz = d.w === (b & 1), kal = (y) => { const g = takimT(d, y); if (tekM) return `${t.filter((v, i) => i && v.v).length} top`; if (!g) return '–'; const n = t.filter((b, i) => b.v && grupu(i) === g).length; return n ? `${n} ${g === 1 ? 'düz' : 'çizgili'}` : 'siyah'; }, si = benSira() && !kilit();
      return { kutu: (tekM ? [0] : [0, 1]).map((i) => ({ ad: es ? q.ad(i) + ' + ' + q.ad(i + 2) : q.ad(i), puan: kal(i) })), sira: d.w >= 0 ? -1 : d.s & 1, guc: si ? (tutT >= 0 ? guc() : 0) : -1, dugme: d.w >= 0 ? 'Yeniden' : 'Vur', alt: d.w >= 0 ? `${tekM ? 'Masa bitti' : biz ? (es ? 'Kazandınız' : 'Kazandın') : es ? 'Karşı takım kazandı' : 'Rakip kazandı'} · {bas}: yeniden` : si ? `{tut}, güç dolunca bırak${Math.abs(fal) > 0.1 ? (fal > 0 ? ' · beyaz ileri gider' : ' · beyaz geri gelir') : ''}` : d.s === b ? '' : b < 0 ? 'Yerin hazırlanıyor' : es && ((d.s ^ b) & 1) === 0 ? `Eşin vuruyor: ${q.ad(d.s)}` : `Sıra: ${q.ad(d.s)}` }; },
    _: { d: () => d, t: () => t, vurus, aciOku: () => aci, aci: (a) => (aci = a) },
  };
  const gozV = new THREE.Vector3(), gozH = new THREE.Vector3(), yV = new THREE.Vector3(), yH = new THREE.Vector3(), guc = () => (tutT < 0 ? 0 : 0.5 - 0.5 * Math.cos(tutT * Math.PI / 0.85));
  function ciz(dt) {
    if (kirli) { kirli = false; for (let i = 0; i < 16; i++) { const b = t[i]; if (b.v) K.compose(V.set(b.x, YB, b.z), donus[i], BIR); const m = b.v ? K : YOK; kure.setMatrixAt(i, m); if (i > 8) bant.setMatrixAt(i - 9, m); if (i && i !== 8) leke.setMatrixAt(i < 8 ? i - 1 : i - 2, m); } for (const m of [kure, bant, leke]) m.instanceMatrix.needsUpdate = true; }
    if (vurT > 0) vurT -= dt; const si = bendeMi() && d.w < 0 && !ol && sonBekle <= 0 && (d.s === ben() ? bekle <= 0 : botta() && botT > 0.3 || vur), goster = si || (!!vur && duyulur()); isteka.visible = goster; cizgi.visible = si && d.s === ben() && !vur; if (!goster) return;
    const sx = Math.sin(aci), sz = Math.cos(aci), c = t[0], geri = vur ? (vur.uzak || d.s !== ben() ? Math.max(0, 0.14 * Math.sin(Math.min(1, vur.t / 0.55) * Math.PI)) : 0) : 0.016 + guc() * 0.15, e = 0.1, u = R + 0.004 + geri; isteka.position.set(c.x + sx * u, YB + 0.004 + Math.sin(e) * geri, c.z + sz * u); isteka.rotation.set(-e, aci, 0);
    if (!cizgi.visible) return; const dx = -sx, dz = -sz; let [m, no] = isin(t, c.x, c.z, dx, dz), bantta = false; for (const [p, v, s] of [[c.x, dx, EN - R], [c.z, dz, BOY - R]]) if (Math.abs(v) > 1e-6) { const k = (Math.sign(v) * s - p) / v; if (k < m) { m = Math.max(0, k); bantta = true; } } if (bantta) no = 0;
    const gx = c.x + dx * m, gz = c.z + dz * m; let k = 0; const yaz = (x, z) => { cp[k++] = x; cp[k++] = YB; cp[k++] = z; }; yaz(c.x + dx * R, c.z + dz * R); yaz(gx - dx * Math.min(m, R), gz - dz * Math.min(m, R)); for (let i = 0; i < 20; i++) for (const j of [i, i + 1]) { const a = j / 20 * Math.PI * 2; yaz(gx + Math.sin(a) * R, gz + Math.cos(a) * R); }
    if (no) { const b = t[no], nx = b.x - gx, nz = b.z - gz, u2 = Math.hypot(nx, nz) || 1; yaz(b.x + nx / u2 * R, b.z + nz / u2 * R); yaz(b.x + nx / u2 * 0.2, b.z + nz / u2 * 0.2); } else { yaz(gx, gz); yaz(gx, gz); } cg.attributes.position.needsUpdate = true;
  }
  return api;
}
