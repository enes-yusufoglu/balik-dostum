// Teknenin durumu: çarpınca borda çizilir, göçer; değerini çarpan öder, kaptan çarparsa kimse ödemez. İskelede tamir edilir.
// Bütün oda için ortaktır: teknenin yerini hesaplayan yazar, olay olarak yayılır. Tekne batmaz, yalnız ağırlaşır.
import * as THREE from 'three';
import { BAS, KIC, kesitS, kesitZ, kupesteS } from './tekne.js';

const AD = 'balikdostum.hasar', EN_AZ = 15, EN_COK = 8, BEKLE = 45, HIZ = 3; // en düşük durum, iz sayısı, iskelede kendiliğinden başlama (sn), saniyede onarılan
const sinirla = (v, a, b) => Math.max(a, Math.min(b, v)), yuv = (v) => Math.round(v * 100) / 100;
export const hasarTl = (sert) => Math.round((10 + 110 * sert * sert) / 5) * 5;
export const hasarDus = (sert) => 3 + 25 * sert * sert;
const bos = () => ({ an: 0, d: 100, iz: [] });
function temiz(v) {
  if (!v || !Number.isFinite(v.an) || !Number.isFinite(v.d) || !Array.isArray(v.iz)) return null;
  return { an: v.an, d: sinirla(v.d, EN_AZ, 100), iz: v.iz.slice(0, EN_COK).filter((i) => Array.isArray(i) && i.length > 3 && i.every(Number.isFinite)).map(([z, y, s, t]) => [sinirla(z, BAS, KIC), y < 0 ? -1 : 1, sinirla(s, 0, 1), Math.abs(Math.round(t)) % 997]) };
}

// dört ayrı iz, tek dokuda: hafif çizikten göçüğe
function dokuYap() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d'); let t = 41; const zar = (a = 0, b = 1) => { t = (t * 16807) % 2147483647; return a + (b - a) * t / 2147483647; };
  for (let n = 0; n < 4; n++) {
    const X = (n % 2) * 256, Y = (n >> 1) * 256, agir = n / 3; x.save(); x.beginPath(); x.rect(X + 3, Y + 3, 250, 250); x.clip(); x.translate(X + 128, Y + 128); x.lineCap = 'round';
    if (agir > 0.3) { x.save(); x.scale(1, 0.62); const g = x.createRadialGradient(0, -14, 4, 0, 0, 70 + 40 * agir); g.addColorStop(0, `rgba(6,8,10,${0.35 + 0.4 * agir})`); g.addColorStop(0.55, `rgba(8,10,12,${0.3 * agir})`); g.addColorStop(1, 'rgba(8,10,12,0)'); x.fillStyle = g; x.fillRect(-128, -200, 256, 400); x.restore(); }
    const lekeler = 7 + n * 7; // boyası kalkan yerler: altından astar ve ağaç çıkar, kenarı tırtıklı
    for (let i = 0; i < lekeler; i++) {
      const cx = zar(-78, 78), cy = zar(-1, 1) * zar(20, 58 + 26 * agir), boy = zar(12, 34) * (0.8 + agir * 0.6), en = zar(3, 8) * (0.8 + agir * 1.6), N = 14;
      for (const [k, renk] of [[1.25, 'rgba(112,108,100,.8)'], [1, agir > 0.5 ? 'rgba(150,108,70,.95)' : 'rgba(168,146,118,.85)']]) { x.fillStyle = renk; x.beginPath(); for (let j = 0; j < N; j++) { const a = j / N * Math.PI * 2, r = zar(0.7, 1.15) * k; x[j ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * boy * r, cy + Math.sin(a) * en * r); } x.fill(); }
    }
    for (let i = 0; i < 40 + n * 12; i++) { // sürtme çizgileri boydan boya gider
      const y = zar(-1, 1) * zar(20, 84 + 20 * agir), a = zar(-105, 40), b = zar(18, 90); x.strokeStyle = zar() < 0.3 ? `rgba(206,198,180,${zar(0.4, 0.8)})` : zar() < 0.5 ? `rgba(120,84,54,${zar(0.4, 0.85)})` : `rgba(38,42,46,${zar(0.35, 0.8)})`; x.lineWidth = zar(0.9, 3 + agir * 1.4); x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + b / 2, y + zar(-3, 3), a + b, y + zar(-5, 5)); x.stroke();
    }
    if (n > 1) for (let i = 0; i < n; i++) { let a = zar(-70, 0), y = zar(-24, 24); x.strokeStyle = 'rgba(14,10,8,.9)'; x.lineWidth = 1.5 + n * 0.5; x.beginPath(); x.moveTo(a, y); for (let j = 0; j < 7; j++) x.lineTo(a += zar(6, 16), y += zar(-7, 7)); x.stroke(); } // tahtadaki çatlak
    x.restore();
  }
  const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4; return d;
}

export function hasarKur({ tekne, gonder, bildir, tekneNe, yonetir, bagli, ses }) {
  let hepsi = {}, tamir = 0, bekler = 0, sonAn = -9, tik = 0, ag = null, mat = null;
  try { const v = JSON.parse(localStorage.getItem(AD)); for (const k in v) { const t = temiz(v[k]); if (t && /^[a-z]{2,12}$/.test(k)) hepsi[k] = t; } } catch { /* ilk açılış */ }
  const H = () => (hepsi[tekneNe()] ??= bos());
  function ciz() {
    const l = H().iz; if (ag) { tekne.remove(ag); ag.geometry.dispose(); ag = null; } if (!l.length) return;
    mat ??= new THREE.MeshLambertMaterial({ map: dokuYap(), transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const p = [], uv = [], ix = [], N = 12, M = 10;
    for (const [z0, yon, s, toh] of l) {
      const tur = Math.min(3, Math.floor(s * 3.2 + (toh % 7) / 14)), boy = 0.7 + 1.5 * s, orta = sinirla(z0, BAS + 0.35 + boy * 0.35, KIC - 0.5 - boy / 2), alt = 0.08 + (toh % 5) * 0.025, yuk = 0.4 + 0.3 * s, b = p.length / 3, ters = toh % 2;
      for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) {
        const u = i / N, v = j / M, S = sinirla((orta + (u - 0.5) * boy - BAS) / (KIC - BAS), 0, 1), y = Math.min(alt + v * yuk, kupesteS(S) - 0.04);
        p.push(yon * (kesitS(S, y) + (y > 0.44 && y < 0.56 ? 0.048 : 0.018)) /* kuşak tahtası dışa taşar */, y, kesitZ(S, y)); uv.push(((ters ? 1 - u : u) + tur % 2) / 2, 1 - ((1 - v) + (tur >> 1)) / 2);
        if (i < N && j < M) { const k = b + i * (M + 1) + j; ix.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); }
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    ag = new THREE.Mesh(g, mat); ag.name = 'hasar'; ag.renderOrder = 1; tekne.add(ag);
  }
  const yaz = () => { try { localStorage.setItem(AD, JSON.stringify(hepsi)); } catch { /* gizli pencere */ } ciz(); };
  const haber = (ek) => { const h = H(); return { ne: 'sefer', t: 'hasar', k: tekneNe(), an: h.an, d: yuv(h.d), iz: h.iz, ...ek }; };
  const basla = () => { if (H().d < 100 && !tamir && bagli()) { tamir = 1; tik = 0; } };
  return {
    get d() { return H().d; }, get iz() { return H().iz.length; }, get tamirde() { return !!tamir; }, haber: () => haber({ h: 1 }), ciz,
    get guc() { return 1 - 0.3 * Math.max(0, (60 - H().d) / 60); }, // ağır yaralı tekne gaza ağır uyar
    // çarpma: yer = { z, yon }, sert 0..1, simdi sn. Yeni bir hasar olduysa true (aynı yere yaslanmak ikinci kez yazılmaz)
    carp(yer, sert, simdi, ek) {
      if (simdi - sonAn < 3) return false; sonAn = simdi; tamir = 0; bekler = 0;
      const h = H(); h.d = Math.max(EN_AZ, h.d - hasarDus(sert)); h.an = Date.now(); const iz = [yuv(yer.z), yer.yon, yuv(sert), Math.floor(Math.random() * 997)], ayni = h.iz.findIndex((i) => i[1] === iz[1] && Math.abs(i[0] - iz[0]) < 0.6);
      if (ayni >= 0) { iz[2] = yuv(Math.min(1, Math.max(iz[2], h.iz[ayni][2]) + 0.1)); iz[3] = h.iz[ayni][3]; h.iz.splice(ayni, 1); } h.iz.push(iz); if (h.iz.length > EN_COK) h.iz.shift();
      yaz(); gonder(haber({ c: 1, ...ek })); return true;
    },
    geldi(v, ad) {
      if (v.tamir) return void (yonetir() && basla());
      const y = temiz(v); if (!y || typeof v.k !== 'string' || !/^[a-z]{2,12}$/.test(v.k)) return; const e = hepsi[v.k];
      if (e && y.an <= e.an && !(v.h && !yonetir())) return; hepsi[v.k] = y; yaz();
      if (v.c && v.k === tekneNe()) { ses(sinirla(Number(v.s) || 0.4, 0, 1)); bildir(v.o ? `Kaptan tekneyi çarptı. Tekne %${Math.round(y.d)}` : `${ad ?? 'Biri'} çarptı, borda çizildi. Tekne %${Math.round(y.d)}`, 3); }
      if (v.b && v.k === tekneNe()) bildir('Tekne tamir edildi, boyası tazelendi.', 3.5);
    },
    tamirEt() { if (!bagli()) return 'Tekne iskelede tamir edilir.'; if (H().d >= 100) return 'Teknenin bir şeyi yok.'; if (tamir) return 'Usta zaten çalışıyor.'; if (yonetir()) basla(); else gonder({ ne: 'sefer', t: 'hasar', tamir: 1 }); return ''; },
    guncelle(dt) {
      if (!yonetir()) { tamir = 0; return; } if (!bagli()) { if (tamir) { tamir = 0; yaz(); gonder(haber()); } bekler = 0; return; }
      const h = H(); if (h.d >= 100 && !h.iz.length) return;
      if (!tamir) { if ((bekler += dt) > BEKLE) basla(); return; }
      h.d = Math.min(100, h.d + HIZ * dt); h.an = Date.now();
      if ((tik -= dt) < 0) { tik = 1.6; ses(0.05); }
      const kalan = Math.ceil((100 - h.d) / 100 * EN_COK * 1.2); let degisti = false; while (h.iz.length > kalan || h.d >= 100 && h.iz.length) { h.iz.shift(); degisti = true; }
      if (h.d >= 100) { tamir = 0; bekler = 0; yaz(); gonder(haber({ b: 1 })); bildir('Tekne tamir edildi, boyası tazelendi.', 3.5); } else if (degisti) { yaz(); gonder(haber()); }
    },
  };
}
