// Takılar ve gözlükler: kemiğe bağlı küçük katı parçalar. Yerleri modelin ölçü noktalarından (capa) gelir, beden değişince onlar da kayar.
import * as THREE from 'three';

const M = (renk, puruz = 0.5, metal = 0) => new THREE.MeshStandardMaterial({ color: renk, roughness: puruz, metalness: metal });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// modelin ölçüleri: goz [x,y,z], kulak [x,y,z]; bilek ve boyun nokta bulutundan ölçülür

// noktalar: kemiğin kendi eksenlerinde [x,y,z,…]. (y = taban + egim·z) düzlemine yakın noktalardan kesitin çevresini çıkarır
export function kesit(noktalar, taban, egim = 0, dilimSay = 24, kalin = 0.016) {
  const S = []; let x0 = 9, x1 = -9, z0 = 9, z1 = -9;
  for (let i = 0; i < noktalar.length; i += 3) { const x = noktalar[i], y = noktalar[i + 1], z = noktalar[i + 2]; if (Math.abs(y - taban - egim * z) > kalin) continue; S.push([x, z]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  if (S.length < 6) return null;
  const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, r = new Array(dilimSay).fill(0);
  for (const [x, z] of S) { const a = Math.atan2(z - mz, x - mx) / Math.PI / 2 * dilimSay, i = (Math.round(a) + dilimSay) % dilimSay; r[i] = Math.max(r[i], Math.hypot(x - mx, z - mz)); }
  for (let t = 0; t < 3; t++) for (let i = 0; i < dilimSay; i++) if (!r[i]) r[i] = (r[(i + 1) % dilimSay] + r[(i + dilimSay - 1) % dilimSay]) / ((r[(i + 1) % dilimSay] ? 1 : 0) + (r[(i + dilimSay - 1) % dilimSay] ? 1 : 0) || 1);
  return { x: mx, z: mz, rx: (x1 - x0) / 2, rz: (z1 - z0) / 2, r, nokta: (i, pay = 0) => { const a = i / dilimSay * Math.PI * 2, u = r[i % dilimSay] + pay, z = mz + Math.sin(a) * u; return V(mx + Math.cos(a) * u, taban + egim * z, z); } };
}

// noktalar(ad): o kemiğe bağlı beden noktaları
export function takilar(p, tip, noktalar, capa) {
  const cikan = [];
  const koy = (ana, geo, malz, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, malz); m.position.set(x, y, z); p[ana].add(m); cikan.push(m); return m; };
  const boru = (ana, noktalar, kal, malz, kapali = false, adim = 24) => koy(ana, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(noktalar, kapali), adim, kal, 5, kapali), malz);

  if (tip.gozluk) {
    const t = tip.gozluk, numara = t === 2, pilot = t === 3, spor = t === 4, gx = capa.goz[0] + 0.001, gy = capa.goz[1], gz = capa.goz[2] - (numara ? 0.0075 : spor ? 0.014 : 0.009);
    const cer = pilot ? M(0xc9a86a, 0.25, 0.8) : M(spor ? 0x23272b : numara ? 0x2a1d16 : 0x15171a, 0.38), cam = M(tip.camRenk ?? 0x101820, 0.08, 0.1); // numaralı gözlükte cam çizilmez: saydam sayılır
    // cam biçimi: köşeleri yuvarlak kutu; pilot damla, spor sarma
    const en = spor ? 0.0265 : 0.0225, boy = pilot ? 0.0205 : spor ? 0.0145 : numara ? 0.0165 : 0.018, us = spor ? 2.6 : pilot ? 2.2 : 3.6, N = 24;
    for (const y of [-1, 1]) {
      const ic = [], kenar = [];
      for (let i = 0; i < N; i++) {
        const a = i / N * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), f = (v) => Math.sign(v) * Math.abs(v) ** (2 / us);
        let x = f(c) * en, yy = f(s) * boy; if (pilot && yy < 0) { x += y * 0.0035 * (-yy / boy); yy *= 1.18; }
        const dis = Math.abs(x * y + gx) - gx, z = gz - 0.012 + Math.max(0, dis + en) ** 2 * (spor ? 5.5 : 3.2); // yüzün yuvarlağını izler
        ic.push(V(y * gx + x, gy + yy, z)); kenar.push(ic[i]);
      }
      const o = V(0, 0, 0); ic.forEach((v) => o.addScaledVector(v, 1 / N)); o.z -= 0.0015;
      const P = [], I = []; ic.forEach((v) => P.push(v.x, v.y, v.z)); P.push(o.x, o.y, o.z); for (let i = 0; i < N; i++) I.push(N, (i + 1) % N, i);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); cam.side = THREE.DoubleSide;
      if (!numara) koy('bas', g, cam); boru('bas', kenar, pilot ? 0.0011 : spor ? 0.0014 : 0.0019, cer, true, N);
      const kx = y * (gx + en); boru('bas', [V(kx, gy + 0.006, gz - 0.012 + (2 * en) ** 2 * (spor ? 5.5 : 3.2)), V(y * capa.sap[0], capa.sap[1] * 0.4 + gy * 0.6 + 0.004, gz + 0.03), V(y * (capa.sap[0] + 0.002), capa.sap[1] - 0.004, capa.sap[2]), V(y * (capa.sap[0] - 0.002), capa.sap[1] - 0.028, capa.sap[2] + 0.014)], pilot ? 0.0012 : 0.0019, cer, false, 10);
    }
    const ic = gx - en; boru('bas', [V(-ic, gy + 0.003, gz - 0.012), V(0, gy + 0.0065, gz - 0.0155), V(ic, gy + 0.003, gz - 0.012)], pilot ? 0.0011 : 0.0019, cer, false, 6);
    if (pilot) boru('bas', [V(-ic - 0.004, gy + 0.013, gz - 0.012), V(ic + 0.004, gy + 0.013, gz - 0.012)], 0.0011, cer, false, 2);
  }
  if (tip.kupe) {
    const [kx, ky, kz] = capa.kulak, m = M(tip.kupe === 3 ? 0xd9b65c : 0xe2e4e6, 0.22, 0.85);
    for (const y of tip.kupe === 1 ? [-1] : [-1, 1]) if (tip.kupe === 3) { const h = koy('bas', new THREE.TorusGeometry(0.0125, 0.0012, 5, 18), m, y * kx, ky - 0.0125, kz); h.rotation.y = Math.PI / 2; } else koy('bas', new THREE.SphereGeometry(0.0033, 8, 6), m, y * kx, ky, kz);
  }
  const by = tip.kolye && (() => {
    const N = noktalar('govde'), [, y0, z0] = capa.boyun, rx = capa.boyunR[0], rz = capa.boyunR[1], uz = tip.kolye === 3 ? 0.075 : 0.1, r = new Array(24).fill(0);
    const yer = (i, pay = 0) => { const a = i / 24 * Math.PI * 2, on = (1 - Math.sin(a)) / 2, x = Math.cos(a) * rx * (1.12 - 0.1 * on), y = y0 - 0.012 - uz * on * on; let z = z0 + Math.sin(a) * rz * 1.1; // bu x,y'de bedenin en ön/arka noktası
      let u = 0; for (let k = 0; k < N.length; k += 3) { const d = Math.hypot(N[k] - x, N[k + 1] - y); if (d < 0.026 && Math.abs(N[k + 2] - z0) < 0.2) { if (on > 0.5) u = Math.min(u, N[k + 2] - z); else u = Math.max(u, N[k + 2] - z); } }
      return V(x, y, z + u + Math.sign(u || Math.sin(a)) * pay); };
    return { r, nokta: yer };
  })();
  if (by) {
    const tam = by.r.map((_, i) => by.nokta(i, 0.004)), uc = by.nokta(18, 0.005); // 18: tam ön (−z)
    if (tip.kolye === 3) {
      const e = new THREE.CatmullRomCurve3(tam, true), renk = [M(0x2f8f9a, 0.35), M(0xe8e1cf, 0.4), M(0xb4502f, 0.4)];
      for (let i = 0; i < 48; i++) { const n = e.getPointAt(i / 48); koy('govde', new THREE.IcosahedronGeometry(0.0048, 1), renk[i % 3], n.x, n.y, n.z); }
    } else {
      const m = tip.kolye === 1 ? M(0xd9b65c, 0.25, 0.85) : M(0x3a2417, 0.85); boru('govde', tam, tip.kolye === 1 ? 0.0018 : 0.0016, m, true, 48);
      if (tip.kolye === 2) { const d = koy('govde', new THREE.ConeGeometry(0.006, 0.026, 6), M(0xe9e2d0, 0.35), uc.x, uc.y - 0.014, uc.z - 0.002); d.rotation.x = Math.PI; } // köpek balığı dişi
      else koy('govde', new THREE.CylinderGeometry(0.0085, 0.0085, 0.002, 14), m, uc.x, uc.y - 0.009, uc.z - 0.002).rotation.x = Math.PI / 2;
    }
  }
  const kol = {}, bilek = (yan) => kol[yan] ??= kesit(noktalar('dirsek' + yan), capa.bilekY, 0, 16, 0.014) ?? { x: 0, z: 0, rx: 0.028, rz: 0.028 };
  // kol kesiti elips: halka ona göre basılır
  const halka = (yan, kal, gen, malz, dy = 0) => { const e = bilek(yan), h = koy('dirsek' + yan, new THREE.TorusGeometry(1, kal / e.rx, 6, 22), malz, e.x, capa.bilekY + dy, e.z), k = kal * 0.35; h.rotation.x = Math.PI / 2; h.scale.set(e.rx + k, e.rz + k, gen / 2 / kal * e.rx); return h; };
  if (tip.saat) { // solda, elin sırtı dışarı bakar
    const s = tip.saat, kayis = s === 1 ? M(0xb9bfc4, 0.28, 0.85) : M(s === 2 ? 0x16323f : 0x1b1d20, 0.7), govde = s === 1 ? M(0xc6cbd0, 0.22, 0.9) : M(s === 2 ? 0x8d959b : 0x101214, 0.3, s === 2 ? 0.8 : 0.2);
    const { x: bx, z: bz, rx } = bilek('S'), b = { y: capa.bilekY }; halka('S', 0.0024, 0.017, kayis);
    const dis = -(rx + 0.0035);
    if (s === 3) { koy('dirsekS', new THREE.BoxGeometry(0.009, 0.034, 0.029), govde, bx + dis - 0.002, b.y, bz); koy('dirsekS', new THREE.BoxGeometry(0.001, 0.028, 0.023), M(0x2c6f8f, 0.15), bx + dis - 0.007, b.y, bz); }
    else {
      const sil = (r, h, m, x) => { const c = koy('dirsekS', new THREE.CylinderGeometry(r, r, h, 20), m, bx + x, b.y, bz); c.rotation.z = Math.PI / 2; };
      sil(0.0165, 0.008, govde, dis - 0.002); if (s === 2) sil(0.0175, 0.003, M(0x11151a, 0.4), dis - 0.006); sil(0.0135, 0.0012, M(s === 1 ? 0xf1efe8 : 0x0e2a3c, 0.25), dis - 0.0072);
      for (const [y, z, w, l] of [[0.004, 0, 0.008, 0.0014], [0, 0.0035, 0.0014, 0.007]]) koy('dirsekS', new THREE.BoxGeometry(0.0006, w, l), M(s === 1 ? 0x15181b : 0xf0f2f2, 0.4), bx + dis - 0.0082, b.y + y, bz + z);
    }
  }
  if (tip.bilek) {
    if (tip.bilek === 1) [0xb8432f, 0x2a6f8f, 0xe5b23a].forEach((r, i) => halka('D', 0.0016, 0.0034, M(r, 0.9), i * 0.0042));
    if (tip.bilek === 3) halka('D', 0.002, 0.013, M(0x4a2c1a, 0.8));
    const e = bilek('D');
    if (tip.bilek === 2) for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; koy('dirsekD', new THREE.IcosahedronGeometry(0.0046, 1), M(i % 6 ? 0x3a2417 : 0xd9b65c, 0.4), e.x + Math.cos(a) * (e.rx + 0.003), capa.bilekY, e.z + Math.sin(a) * (e.rz + 0.003)); }
  }
  return cikan;
}
