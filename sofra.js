// Güverte masasında sofra: mangaldan alınan balık tabaklara konur, teknedekiler masaya bakıp yer. Herkes aynı tabakları görür.
import * as THREE from 'three';
import { MASA } from './tekne.js';
import { TURLER } from './turler.js';
import { balikModeli } from './balik.js';
import { boyCm, tamAd, YEMEK } from './para.js';
import { tamAdi, KATI } from './yemek.js';
import { usta } from './filo.js';

const UST = 0.853, PORSIYON = 0.35, EN_COK = 8, OMUR = 9 * 60000, KILCIK = 45000;
// yem kutularıyla aynı ızgara, baş uçtan uzaktan başlar: boş yerlere konur. Kalabalıkta masanın başı kullanılır
const YER = [...[3, 2, 1, 0].flatMap((s) => [-1, 1].map((y) => ({ x: y * 0.27, z: MASA.z - 0.3 + s * 0.32 }))), { x: 0, z: MASA.z - 0.68 }, { x: 0.34, z: MASA.z - 0.68 }, { x: -0.34, z: MASA.z - 0.68 }];
const KUTU_NO = (i) => (i < 8 ? [3, 2, 1, 0][i >> 1] * 2 + (i % 2 ? 1 : 0) : -1); // ızgaradaki yer hangi yem kutusunun yeri
const KIZARIK = new THREE.Color('#ffa548');

// dolaptan masaya konan yiyecek: gerçek boyda, ambalajının renkleriyle
function yiyecek(k) {
  const u = usta(), { kap, renk: [a, b, c] } = YEMEK[k], don = (n, r) => u.koy(new THREE.LatheGeometry(n.map(([x, y]) => new THREE.Vector2(x, y)), 18), r, 0, 0, 0), sil = (r, h, y, k2) => u.koy(new THREE.CylinderGeometry(r, r, h, 18), k2, 0, y, 0);
  if (kap === 'sise' || kap === 'cam') { don([[0, 0], [0.03, 0], [0.032, 0.01], [0.032, 0.11], [0.026, 0.14], [0.013, 0.17], [0.013, 0.195], [0, 0.195]], a); sil(0.0328, 0.05, 0.075, b); sil(0.0155, 0.014, 0.2, kap === 'cam' ? '#d9dee0' : b); }
  else if (kap === 'teneke') { sil(0.033, 0.108, 0.057, a); sil(0.0335, 0.045, 0.06, b); sil(0.029, 0.006, 0.114, '#cfd5d8'); sil(0.03, 0.005, 0.002, '#cfd5d8'); }
  else if (kap === 'bardak') { u.koy(new THREE.CylinderGeometry(0.038, 0.03, 0.1, 18), a, 0, 0.05, 0); u.koy(new THREE.CylinderGeometry(0.0375, 0.0335, 0.045, 18), b, 0, 0.055, 0); sil(0.039, 0.004, 0.101, '#dfe5e8'); }
  else if (kap === 'karton') { u.kutu(0.065, 0.15, 0.065, a, 0, 0.075, 0); u.kutu(0.067, 0.05, 0.067, b, 0, 0.05, 0); u.kutu(0.065, 0.03, 0.03, a, 0, 0.163, 0); }
  else if (kap === 'kavanoz') { sil(0.038, 0.085, 0.043, a); sil(0.0385, 0.04, 0.042, '#fbf4e4'); sil(0.034, 0.018, 0.094, b); }
  else if (kap === 'kutu') { u.kutu(0.12, 0.045, 0.085, a, 0, 0.023, 0); u.kutu(0.122, 0.022, 0.087, b, 0, 0.024, 0); }
  else if (kap === 'simit') { u.koy(new THREE.TorusGeometry(0.062, 0.021, 10, 28).rotateX(Math.PI / 2), a, 0, 0.034, 0); for (let i = 0; i < 40; i++) { const t = i * 2.4, r = 0.062 + Math.sin(i * 5.1) * 0.012; u.koy(new THREE.SphereGeometry(0.0028, 5, 4), b, Math.cos(t) * r, 0.054, Math.sin(t) * r); } }
  else if (kap === 'sandvic') { const ek = (y, s) => u.koy(new THREE.SphereGeometry(0.06, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.45, s, 0.85), a, 0, y, 0); u.koy(new THREE.CylinderGeometry(0.06, 0.055, 0.02, 20).scale(1.45, 1, 0.85), a, 0, 0.026, 0); u.kutu(0.15, 0.005, 0.09, b, 0, 0.038, 0, 0.12); sil(0.05, 0.007, 0.044, '#d23a2a'); u.kutu(0.16, 0.005, 0.08, '#5fa544', 0, 0.049, 0, -0.1); ek(0.05, 0.6); }
  else { const [w, h, d] = kap === 'cips' ? [0.17, 0.05, 0.23] : kap === 'kese' ? [0.1, 0.045, 0.15] : [0.15, 0.024, 0.085]; u.koy(new THREE.SphereGeometry(0.5, 16, 10).scale(w, h, d), kap === 'kese' ? '#d8b98a' : a, 0, h * 0.5, 0); u.kutu(w * 0.98, 0.003, d * 0.98, kap === 'kese' ? '#c9a673' : a, 0, h * 0.42, 0); u.koy(new THREE.SphereGeometry(0.5, 14, 8).scale(w * 0.6, h * 0.5, d * 0.45), b, 0, h * 0.79, 0); }
  return u.bitir();
}

export function sofraKur({ tekne, gonder, bildir, S, doyur, doydu, kutuVar, tok, kaptan, kaptanDe, benim, yedir, dolaba }) {
  const tabaklar = new Map(), kok = new THREE.Group(); tekne.add(kok); let sayac = 0, kaptanSon = 0, kaptanHak = false;
  let tabakG = null, kilcikG = null, dalG = null; const mat = {};
  function hazirla() {
    if (tabakG) return; const u = usta(), k = usta(), d = usta();
    u.koy(new THREE.CylinderGeometry(0.135, 0.095, 0.014, 22), '#f3f1ea', 0, 0.007, 0); u.koy(new THREE.TorusGeometry(0.128, 0.005, 6, 26).rotateX(Math.PI / 2), '#3f7fa6', 0, 0.015, 0); tabakG = u.bitir();
    k.boru([-0.07, 0.02, 0], [0.06, 0.02, 0], 5, 0.0022, '#e6dcc4'); for (let i = 0; i < 7; i++) k.kutu(0.0025, 0.0025, 0.05 - Math.abs(i - 2) * 0.006, '#e6dcc4', -0.045 + i * 0.015, 0.02, 0); k.koy(new THREE.ConeGeometry(0.018, 0.03, 8).rotateZ(-Math.PI / 2), '#cdbf9f', 0.074, 0.021, 0); kilcikG = k.bitir();
    d.koy(new THREE.SphereGeometry(0.02, 8, 6).scale(1.2, 0.6, 1), '#f2d13c', 0.07, 0.022, 0.07); for (let i = 0; i < 5; i++) d.koy(new THREE.SphereGeometry(0.016, 6, 4).scale(1.7, 0.35, 0.8), i % 2 ? '#3f8a3a' : '#57a548', -0.055 + i * 0.02, 0.019, 0.075 + (i % 2) * 0.012, 0, i * 1.1, 0); dalG = d.bitir();
    mat.t = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 }); mat.k = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });
  }
  function yap(p) {
    hazirla(); const g = new THREE.Group(), y = YER[p.yer]; g.position.set(y.x, UST, y.z); g.rotation.y = (y.x > 0 ? 1 : -1) * Math.PI / 2;
    if (p.f) { const kap = new THREE.Mesh(yiyecek(p.f), mat.t), bos = new THREE.Group(), sahan = ['simit', 'sandvic'].includes(YEMEK[p.f].kap); if (sahan) g.add(new THREE.Mesh(tabakG, mat.t)); g.rotation.y += Math.sin(p.yer * 7) * 0.35; g.add(kap); kok.add(g); return { g, kap, dal: bos, kil: bos }; }
    g.add(new THREE.Mesh(tabakG, mat.t)); const dal = new THREE.Mesh(dalG, mat.k), kil = new THREE.Mesh(kilcikG, mat.k); kil.visible = false; g.add(dal, kil);
    const m = balikModeli(TURLER[p.t]), kap = new THREE.Group(); m.scale.setScalar(Math.min(0.25, boyCm(p.t, p.kg) / 100)); const kara = p.q > 1 ? 1 : p.q > 0 ? 0.62 : 1;
    m.traverse((e) => { if (e.material) { e.material = e.material.clone(); if (e.material.color && p.q >= 0) e.material.color.lerp(KIZARIK, 0.7).multiplyScalar(kara); } });
    const k = new THREE.Box3().setFromObject(m), s = k.getSize(new THREE.Vector3()), o = k.getCenter(new THREE.Vector3()); m.position.sub(o); const ic = new THREE.Group(); ic.add(m); ic.rotation.y = s.z > s.x ? Math.PI / 2 : 0; kap.add(ic); kap.rotation.x = Math.PI / 2; kap.position.set(0, 0.016 + Math.min(s.x, s.z) * 0.42, -0.012); g.add(kap);
    kok.add(g); return { g, kap, dal, kil };
  }
  function sil(id) { const p = tabaklar.get(id); if (!p) return; tabaklar.delete(id); kok.remove(p.gor.g); if (p.f) p.gor.kap.geometry.dispose(); else p.gor.kap.traverse((e) => e.material?.dispose()); }
  function iade(p) { if (p.f && p.ev && !p.bitti) { dolaba(p.f); return true; } return false; }
  addEventListener('pagehide', () => { for (const [id, p] of tabaklar) if (iade(p)) { gonder({ ne: 'sefer', t: 'sofra', i: 'ye', p: id }); sil(id); } }); // sayfa kapanırsa yiyecek kaybolmaz
  function koy(p) { if (tabaklar.has(p.id)) return; for (const [id, x] of tabaklar) if (x.yer === p.yer) { iade(x); sil(id); } tabaklar.set(p.id, { ...p, an: Date.now(), bitti: 0, gor: yap(p) }); }
  function bitir(p) { p.bitti = Date.now(); p.gor.kap.visible = p.gor.dal.visible = false; p.gor.kil.visible = true; }
  const dolu = () => [...tabaklar.values()].filter((p) => !p.bitti), paket = (p) => [p.id, p.t, p.kg, p.q, p.yer];
  const okuY = (l) => (Array.isArray(l) ? l.slice(0, 11) : []).filter((v) => Array.isArray(v) && typeof v[0] === 'string' && v[0].length < 24 && Object.hasOwn(YEMEK, v[1]) && YER[v[2]]).map(([id, f, yer]) => ({ id, f, yer })), balik = () => dolu().filter((p) => !p.f), yiyecekler = () => dolu().filter((p) => p.f).map((p) => [p.id, p.f, p.yer]);
  const cagirKaptan = () => { const k = kaptan(); if (k && !k.uyuyor && !k.mesgul) k.cay(); };
  const oku = (l) => (Array.isArray(l) ? l.slice(0, EN_COK) : []).filter((v) => Array.isArray(v) && typeof v[0] === 'string' && v[0].length < 24 && Object.hasOwn(TURLER, v[1]) && v[2] > 0 && v[2] < 5 && [-1, 1, 2].includes(v[3]) && YER[v[4]]).map(([id, t, kg, q, yer]) => ({ id, t, kg, q, yer }));
  return {
    get say() { return dolu().length; }, _: { tabaklar, YER },
    // ızgaradakiler tabağa: iri balık bölünür. Masada yer kalmadıysa boş döner, balık eskisi gibi oracıkta yenir
    kur(l, q) {
      const por = l.flatMap((f) => { const n = Math.max(1, Math.min(4, Math.round(f.kg / PORSIYON))); return Array.from({ length: n }, () => ({ t: f.t, kg: Math.round(f.kg / n * 1000) / 1000 })); }), bos = YER.map((_, i) => i).filter((i) => !kutuVar(KUTU_NO(i)) && !dolu().some((p) => p.yer === i));
      if (!por.length || por.length > Math.min(EN_COK, bos.length)) return null;
      const v = por.map((f, i) => ({ id: `${benim()}${Date.now().toString(36)}${sayac++}`, ...f, q, yer: bos[i] })); v.forEach(koy); kaptanSon = v.length > 1 ? Date.now() + 90000 : 0; kaptanHak = v.length > 1; if (kaptanHak) cagirKaptan(); return v.map(paket);
    },
    // dolaptan masaya: '' ya da neden konmadığı
    koyY(f) {
      const bos = YER.map((_, i) => i).filter((i) => !kutuVar(KUTU_NO(i)) && !dolu().some((p) => p.yer === i)); if (!bos.length) return 'Masada yer kalmadı.';
      const p = { id: `${benim()}${Date.now().toString(36)}${sayac++}`, f, yer: bos[0] }; koy({ ...p, ev: true }); gonder({ ne: 'sefer', t: 'sofra', i: 'koyY', l: [[p.id, f, p.yer]] }); return '';
    },
    // baktığın tabak
    bak(k, yaw, pitch, goz) {
      if (!tabaklar.size) return null; let en = null, ea = 0.955; const cx = -Math.sin(yaw) * Math.cos(pitch), cy = Math.sin(pitch), cz = -Math.cos(yaw) * Math.cos(pitch);
      for (const p of dolu()) { const y = YER[p.yer], dx = y.x - k.x, dy = UST - goz, dz = y.z - k.z, m = Math.hypot(dx, dy, dz); if (Math.hypot(dx, dz) > 1.7) continue; const a = (dx * cx + dy * cy + dz * cz) / m; if (a > ea) { ea = a; en = p; } }
      return en;
    },
    yazi(p) { if (p.f) { const y = YEMEK[p.f]; return [tamAdi(p.f), `${KATI.includes(y.kap) ? 'ye' : 'iç'} · ${y.rahat ? 'rahatlatır' : `+%${y.tok}`}`]; } return [tamAd({ t: p.t, kg: p.kg, c: 0 }), `${tok() > 135 ? 'karnın tok' : 'ye'} · ${p.q === 2 ? 'tam kıvamında' : p.q > 0 ? 'biraz kara' : 'içi çiğ kalmış'}`]; },
    ye(p) {
      if (!p || p.bitti) return;
      if (p.f) { const n = yedir(p.f); if (n) return bildir(n, 2.5); bitir(p); gonder({ ne: 'sefer', t: 'sofra', i: 'ye', p: p.id }); return; }
      if (tok() > 135) return bildir('Karnın tok, birazdan yersin.', 2.5);
      bitir(p); gonder({ ne: 'sefer', t: 'sofra', i: 'ye', p: p.id }); S.para?.(); const ad = tamAd({ t: p.t, kg: p.kg, c: 0 });
      if (p.q < 0) { doyur(p.kg, false, true); return bildir(`${ad} çiğ kalmış, miden bulandı. Bir süre kolun ağırlaşır; soda iyi gelir.`, 5); }
      doyur(p.kg, p.q === 2); bildir(`${ad} ${p.q === 2 ? 'tam kıvamında' : 'biraz kara ama yenir'}. Karnın %${Math.round(tok())} tok; sıradaki ${doydu(p.q, p.kg)} balık %25 fazla öğretir.`, 4.5);
    },
    haber: () => ({ ne: 'sefer', t: 'sofra', i: 'hepsi', l: balik().map(paket), y: yiyecekler() }),
    geldi(y, ad) {
      if (y.i === 'koyY') { const l = okuY(y.l); l.forEach(koy); if (l.length) bildir(`${ad} masaya ${tamAdi(l[0].f)} koydu.`, 3); return; }
      if (y.i === 'hepsi') okuY(y.y).forEach(koy);
      if (y.i === 'koy' || y.i === 'hepsi') { const l = oku(y.l); l.forEach(koy); if (y.i === 'koy' && l.length) { bildir(`${ad} masaya ${l.length} tabak balık koydu.`, 3.5); if (l.length > 1) cagirKaptan(); } return; }
      if (y.i === 'ye') { const p = tabaklar.get(y.p); if (p && !p.bitti) { bitir(p); if (y.k) kaptanDe(); } }
    },
    guncelle() {
      if (!tabaklar.size) return; const an = Date.now();
      for (const [id, p] of tabaklar) if (p.bitti ? an - p.bitti > KILCIK : an - p.an > OMUR) { if (iade(p)) bildir(`${tamAdi(p.f)} masada kaldı, dolaba kalktı.`, 3); else if (!p.bitti && !p.f) bildir('Sofrada kalan balığı martılar kaptı.', 3); sil(id); }
      if (!kaptanHak) return; const k = kaptan(), l = balik(); if (!l.length || an > kaptanSon) { kaptanHak = false; return; }
      if (k?.masada) { kaptanHak = false; const p = l.sort((a, b) => Math.hypot(YER[a.yer].x - k.yer.x, YER[a.yer].z - k.yer.z) - Math.hypot(YER[b.yer].x - k.yer.x, YER[b.yer].z - k.yer.z))[0]; bitir(p); gonder({ ne: 'sefer', t: 'sofra', i: 'ye', p: p.id, k: 1 }); kaptanDe(); }
    },
  };
}
