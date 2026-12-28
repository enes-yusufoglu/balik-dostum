// Güvertedeki su: serpinti, yağmur ve kova suyu birikir, tekne yattıkça alçak yana akar, borda dibindeki tahliye deliklerinden denize dökülür.
// Güverte ortadan kenarlara doğru çok hafif eğimlidir (KAMBUR). Hesap yalnız su varken yapılır.
import * as THREE from 'three';
import { tekneIci, genislik, kamarada, inisAgzi, kesitS, kesitZ, kupeste, BAS, KIC, MASA, PLAT } from './tekne.js';
import { salinim } from './deniz.js';

export const KAMBUR = 0.014; // ortası kenardan bu kadar yüksek (metre)
export const FRENGI = [-4.6, -2.7, -0.3, 3.4, 6.8, 8.0]; // tahliye delikleri, iki bordada
const EN = 64, Y0 = 0.206, rast = (a, b) => a + Math.random() * (b - a), kis = (v, a, b) => Math.max(a, Math.min(b, v));
const icX = (z) => kesitS(kis((z - BAS) / (KIC - BAS), 0, 1), 0.2) - 0.13, kenar = (z) => icX(z) - 0.09; // iç bordanın dibi: su bundan öteye geçmez
export const guverteKot = (x, z) => KAMBUR * Math.max(0, 1 - (x / Math.max(0.3, genislik(z))) ** 2);
const dolu = (x, z) => kamarada(x, z) || inisAgzi(x, z, 0.02);

function suDokusu() { // ince su filmi: kenarı yumuşak
  const k = document.createElement('canvas'); k.width = k.height = 128; const c = k.getContext('2d');
  for (let i = 0; i < 30; i++) { const a = rast(0, 7), m = rast(0, 32), r = rast(12, 26), x = 64 + Math.cos(a) * m, y = 64 + Math.sin(a) * m, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(0.7, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  // kenarı belirgin, içi ıslak tahta koyuluğunda, kıyısında ince bir ışık çizgisi: gölge değil su gibi durur
  const d = c.getImageData(0, 0, 128, 128), v = d.data, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  for (let i = 0; i < v.length; i += 4) { const A = v[i + 3] / 255, ic = yum(0.3, 0.44, A), kiyi = ic * (1 - yum(0.44, 0.62, A)); v[i] = 58 + 96 * kiyi; v[i + 1] = 43 + 112 * kiyi; v[i + 2] = 31 + 122 * kiyi; v[i + 3] = 255 * ic * (0.56 - kiyi * 0.22); }
  c.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function akisDokusu() { // delikten dökülen su: ince dikey teller
  const k = document.createElement('canvas'); k.width = 32; k.height = 128; const c = k.getContext('2d');
  for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(255,255,255,${rast(0.15, 0.6)})`; c.fillRect(rast(3, 28), rast(0, 128), rast(0.8, 2.4), rast(18, 80)); }
  const t = new THREE.CanvasTexture(k); t.wrapT = THREE.RepeatWrapping; return t;
}
// bordaya oturan küçük paslanmaz çerçeve ve içindeki karanlık delik; ic: güverte tarafı
function delikler(tekne) {
  const yuvarlak = (S, w, h, r) => { S.moveTo(-w + r, -h); S.lineTo(w - r, -h); S.quadraticCurveTo(w, -h, w, -h + r); S.lineTo(w, h - r); S.quadraticCurveTo(w, h, w - r, h); S.lineTo(-w + r, h); S.quadraticCurveTo(-w, h, -w, h - r); S.lineTo(-w, -h + r); S.quadraticCurveTo(-w, -h, -w + r, -h); return S; };
  const cer = yuvarlak(new THREE.Shape(), 0.125, 0.034, 0.02); cer.holes.push(yuvarlak(new THREE.Path(), 0.108, 0.02, 0.014));
  const cerG = new THREE.ExtrudeGeometry(cer, { depth: 0.007, bevelEnabled: false, curveSegments: 4 }), delG = new THREE.ShapeGeometry(yuvarlak(new THREE.Shape(), 0.112, 0.024, 0.016), 4), izG = new THREE.PlaneGeometry(0.2, 0.3, 4, 4).translate(0, -0.17, 0);
  const topla = (geo, ek, ic) => {
    const p = geo.toNonIndexed().attributes.position, u = geo.toNonIndexed().attributes.uv, P = [], UV = [];
    for (const yon of [-1, 1]) for (const z0 of FRENGI) for (let i = 0; i < p.count; i += 3) for (const j of (yon > 0) !== ic ? [0, 2, 1] : [0, 1, 2]) {
      const a = i + j, y = (ic ? 0.237 : 0.245) + p.getY(a), s = kis((z0 + p.getX(a) - BAS) / (KIC - BAS), 0, 1), off = ek + p.getZ(a);
      P.push(yon * (ic ? kesitS(s, y) - 0.112 - (z0 > -3.1 ? 0.058 : 0) - off : kesitS(s, y) + 0.011 + off), y, kesitZ(s, y) + (ic ? 0.03 : 0)); UV.push(u.getX(a), u.getY(a));
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.computeVertexNormals(); return g;
  };
  const birles = (a, b) => { const g = new THREE.BufferGeometry(); for (const ad of ['position', 'normal', 'uv']) { const A = a.attributes[ad], B = b.attributes[ad], n = new Float32Array(A.array.length + B.array.length); n.set(A.array); n.set(B.array, A.array.length); g.setAttribute(ad, new THREE.BufferAttribute(n, A.itemSize)); } return g; };
  const celik = new THREE.Mesh(birles(topla(cerG, 0.003, false), topla(cerG, 0.003, true)), new THREE.MeshStandardMaterial({ color: 0xc9ced1, roughness: 0.28, metalness: 0.85, side: THREE.DoubleSide }));
  const kara = new THREE.Mesh(birles(topla(delG, 0.004, false), topla(delG, 0.004, true)), new THREE.MeshStandardMaterial({ color: 0x07090a, roughness: 0.9, side: THREE.DoubleSide }));
  // delikten yıllardır akan suyun bordada bıraktığı soluk iz
  const k = document.createElement('canvas'); k.width = 64; k.height = 96; const c = k.getContext('2d'); for (let i = 0; i < 22; i++) { const x = 32 + rast(-22, 22), b = rast(20, 90), g = c.createLinearGradient(0, 0, 0, b); g.addColorStop(0, 'rgba(96,84,66,.32)'); g.addColorStop(1, 'rgba(96,84,66,0)'); c.fillStyle = g; c.fillRect(x, 0, rast(1, 4), b); }
  const iz = new THREE.Mesh(topla(izG, 0.004, false), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(k), transparent: true, depthWrite: false, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide }));
  for (const m of [celik, kara, iz]) { m.name = 'frengi'; m.receiveShadow = true; tekne.add(m); }
}

export function guverteSuKur({ tekne, sahne, halka, ses }) {
  delikler(tekne);
  const film = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: suDokusu(), roughness: 0.04, metalness: 0, transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), EN);
  film.count = 0; film.frustumCulled = false; film.receiveShadow = true; film.name = 'guverteSu'; tekne.add(film);
  // deliklerden dökülen su
  const akisT = akisDokusu(), akisM = new THREE.MeshStandardMaterial({ map: akisT, color: 0xe4eff2, roughness: 0.15, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }), AG = new THREE.PlaneGeometry(1, 1, 1, 7), ap = AG.attributes.position;
  for (let i = 0; i < ap.count; i++) { const u = 0.5 - ap.getY(i); ap.setXYZ(i, 0.05 + 0.16 * Math.sqrt(u), -0.62 * u, ap.getX(i) * (0.8 + u * 0.5)); } AG.computeVertexNormals(); // x: dışa, y: aşağı
  const akis = []; for (const yon of [-1, 1]) for (const z of FRENGI) { const m = new THREE.Mesh(AG, akisM), s = (z - BAS) / (KIC - BAS); m.position.set(yon * (kesitS(s, 0.235) - 0.03), 0.235, kesitZ(s, 0.235)); m.rotation.y = yon < 0 ? Math.PI : 0; m.visible = false; tekne.add(m); akis.push({ m, yon, z, guc: 0, hal: 0 }); }
  // küpeşteyi aşıp içeri düşen serpinti damlaları
  const DN = 90, dp = new Float32Array(DN * 3).fill(-9), dv = new Float32Array(DN * 3), dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dt32 = document.createElement('canvas'); dt32.width = dt32.height = 32; { const c = dt32.getContext('2d'), r = c.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.5, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 32, 32); }
  const damlalar = new THREE.Points(dg, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(dt32), color: 0xe9f3f6, size: 0.07, transparent: true, opacity: 0.8, depthWrite: false })); damlalar.frustumCulled = false; damlalar.visible = false; tekne.add(damlalar);
  const L = []; let dSira = 0, dCan = 0, bekle = 2, yagBirik = 0, silT = 0, sesT = 0;
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), O = new THREE.Vector3(), UST = new THREE.Vector3(0, 1, 0);

  // x, z: su nereye düştü; boy: birikintinin eni (metre)
  function ekle(x, z, boy = 0.5) {
    if (!tekneIci(x, z) || dolu(x, z)) return;
    const k = L.find((n) => Math.hypot(n.x - x, n.z - z) < 0.22); if (k) { k.boy = Math.min(1.1, Math.hypot(k.boy, boy * 0.7)); return; }
    if (L.length >= EN) { let en = 0; L.forEach((n, i) => { if (n.boy < L[en].boy) en = i; }); L.splice(en, 1); }
    L.push({ x, z, boy: kis(boy, 0.12, 1.1), vx: 0, vz: 0, aci: rast(0, 7), uz: 1 });
  }
  const dok = (x, z, r = 1, n = 5) => { for (let i = 0; i < n; i++) { const a = rast(0, 7), m = Math.sqrt(Math.random()) * r * 0.7; ekle(x + Math.cos(a) * m, z + Math.sin(a) * m, rast(0.45, 0.8)); } };
  // fırça: suyu en yakın deliğe doğru sürer
  function sil(x, z) { for (const k of L) if (Math.hypot(k.x - x, k.z - z) < 0.9) { const yon = Math.sign(k.x) || 1, d = FRENGI.reduce((a, b) => (Math.abs(b - k.z) < Math.abs(a - k.z) ? b : a)); k.vx = yon * 0.7; k.vz = kis(d - k.z, -0.6, 0.6); k.sil = 1.6; k.boy *= 0.86; } }
  // dalga burunda patlar, bir kısmı küpeşteyi aşar: rüzgârın geldiği yandan
  function serp(guc, yan) {
    const n = Math.round(10 + guc * 18), z0 = rast(-7.9, -5.6);
    for (let j = 0; j < n; j++) { const i = (dSira = (dSira + 1) % DN) * 3, z = z0 + rast(-0.5, 0.5), x = yan * (genislik(z) - 0.02); dp.set([x, kupeste(z) + 0.05, z], i); dv.set([-yan * rast(0.3, 1.5), rast(0.7, 2.1) * (0.7 + guc * 0.4), rast(0.1, 0.9)], i); }
    damlalar.visible = true; dCan = 2; if (sesT <= 0) { sesT = 3; ses?.(0.18 + guc * 0.22, 0.8 * yan, z0); }
  }
  const temizKaldi = (z) => FRENGI.some((f) => Math.abs(f - z) < 0.16);
  let calis = false;
  function guncelle(dt, { deniz = 0, hiz = 0, yan = 1, yagmur = 0, ortu, bagli = false }) {
    dt = Math.min(dt, 0.05); sesT -= dt;
    // sert denizde ara ara içeri serpinti; yolda daha sık
    const guc = bagli ? 0 : kis((deniz - 0.42) / 0.5, 0, 1) * (0.35 + Math.min(1, Math.abs(hiz) / 4) * 0.65);
    if (guc > 0.05 && (bekle -= dt * guc) < 0) { bekle = rast(1.6, 5); serp(guc, yan); }
    if (yagmur > 0.05 && (yagBirik += dt * yagmur * 2.2) > 1) { yagBirik = 0; const z = rast(BAS + 0.8, KIC - 0.3), x = rast(-1, 1) * kenar(z); if (!ortu?.(x, z)) ekle(x, z, rast(0.2, 0.4)); }
    if (damlalar.visible) {
      if ((dCan -= dt) < 0) damlalar.visible = false;
      for (let i = 0; i < DN * 3; i += 3) if (dp[i + 1] > -5) { dv[i + 1] -= 9.8 * dt; dp[i] += dv[i] * dt; dp[i + 1] += dv[i + 1] * dt; dp[i + 2] += dv[i + 2] * dt; if (dp[i + 1] < 0.22) { if (Math.random() < 0.5) ekle(dp[i], dp[i + 2], rast(0.3, 0.55)); dp[i + 1] = -9; } }
      dg.attributes.position.needsUpdate = true;
    }
    if (!L.length && !calis) return;
    calis = false; for (const a of akis) a.hal = 0;
    for (let i = L.length - 1; i >= 0; i--) {
      const k = L[i], w = Math.max(0.4, genislik(k.z)), dip = Math.abs(k.x) > kenar(k.z) - 0.05;
      // eğim: güvertenin kendi kamburu + teknenin o anki yatışı; ince film ağır akar
      let ex = 2 * KAMBUR * k.x / (w * w) - salinim.rz, ez = salinim.rx;
      if (dip) { const d = FRENGI.reduce((a, b) => (Math.abs(b - k.z) < Math.abs(a - k.z) ? b : a)); ez += kis(d - k.z, -1, 1) * 0.03; } // borda dibindeki oluk deliğe doğru
      if (k.sil > 0) k.sil -= dt; else { const f = 9 * (0.5 + k.boy); k.vx += (kis(ex * f, -0.55, 0.55) - k.vx) * Math.min(1, dt * 1.6); k.vz += (kis(ez * f, -0.55, 0.55) - k.vz) * Math.min(1, dt * 1.6); }
      let nx = k.x + k.vx * dt, nz = kis(k.z + k.vz * dt, BAS + 0.5, KIC + 0.05);
      if (dolu(nx, k.z)) { nx = k.x; k.vx = 0; } if (dolu(nx, nz)) { nz = k.z; k.vz = 0; }
      const e = kenar(nz); if (Math.abs(nx) > e) { nx = Math.sign(nx) * e; k.vx = 0; }
      if (nz > KIC - 0.22 && Math.abs(nx) > PLAT.kapi) { nz = KIC - 0.22; k.vz = Math.min(0, k.vz); }
      k.x = nx; k.z = nz;
      const v = Math.hypot(k.vx, k.vz); k.uz += (1 + Math.min(1.1, v * 2.4) - k.uz) * Math.min(1, dt * 2); if (v > 0.03) { let d = Math.atan2(k.vx, k.vz) - k.aci; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) > Math.PI / 2) d -= Math.sign(d) * Math.PI; k.aci += d * Math.min(1, dt * 2); }
      let az = 0.004 + v * 0.03 * (yagmur > 0.05 ? 0.4 : 1); // ıslattığı tahtada iz bırakıp incelir
      if (dip && temizKaldi(k.z)) { const a = akis.find((n) => n.yon === (Math.sign(k.x) || 1) && Math.abs(n.z - k.z) < 0.16); a.hal += k.boy; az += 0.32; k.vz *= 0.8; }
      if (k.z > KIC - 0.05) az += 0.6; // geçitten platforma, oradan denize
      k.boy -= az * dt; if (k.boy < 0.1) L.splice(i, 1);
    }
    for (const a of akis) {
      a.guc += (Math.min(1, a.hal * 1.6) - a.guc) * Math.min(1, dt * (a.hal ? 5 : 1.6)); a.m.visible = a.guc > 0.03; if (!a.m.visible) continue;
      calis = true; a.m.scale.set(0.7 + a.guc * 0.5, 1, 0.03 + a.guc * 0.17); if (Math.random() < dt * 5 * a.guc) halka?.(a.m.position.x + a.yon * 0.24, a.z, 0.1 + a.guc * 0.12, 0.45);
    }
    akisT.offset.y = (akisT.offset.y + dt * 2.6) % 1;
    film.count = L.length;
    L.forEach((k, i) => { // borda dibinde oluk boyunca uzar, gövdenin dışına taşmaz
      const bos = icX(k.z) - Math.abs(k.x), d = 1 - kis((bos - 0.1) / (k.boy * 0.6), 0, 1), en = Math.min(k.boy / Math.sqrt(k.uz), d > 0.01 ? Math.max(0.17, 2 * bos + (1 - d) * k.boy) : 9);
      film.setMatrixAt(i, M.compose(P.set(k.x, Y0 + guverteKot(k.x, k.z), k.z), Q.setFromAxisAngle(UST, k.aci * (1 - d)), O.set(en, 1, k.boy * (k.uz + d * 0.5))));
    });
    film.instanceMatrix.needsUpdate = true; if (L.length) calis = true;
  }
  // tahliyenin çekeceği yer: suyun en çok toplandığı köşe
  let is = false; const miktar = () => L.reduce((a, k) => a + k.boy * k.boy, 0);
  const birikinti = () => { const m = miktar(); if (m > 1.8) is = true; else if (m < 0.5) is = false; if (!is) return null; let en = null, enP = 0; for (const k of L) { let p = 0; for (const n of L) if (Math.hypot(n.x - k.x, n.z - k.z) < 0.9) p += n.boy; if (p > enP) { enP = p; en = k; } } return en && { x: en.x * 0.86, z: en.z, su: true }; };
  return { ekle, dok, sil, serp, guncelle, birikinti, miktar, L, akis, film };
}
