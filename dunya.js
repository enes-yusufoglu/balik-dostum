// Ege açık deniz dünyası: gökyüzü, deniz, adalar, kıyı köyü, balık çiftliği, tekne, martılar.
import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { yemKutusuKur } from './yemkutusu.js';
import { BAS, KIC, MASA, DUMEN, SANDALYELER, KAMARA, kamaraYari, genislik, genislikS } from './tekne.js';
import { don, dunyaya } from './yon.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const rastgele = (a, b) => a + Math.random() * (b - a);
export const ruzgar = { g: 0.3 }; // 0 sakin .. 1 sert; oyun.js her karede ayarlar
export const dalgaY = (x, z, t) => (Math.sin(x * 0.45 + t * 1.5) * 0.05 + Math.sin(z * 0.8 - t * 1.9) * 0.03) * (0.6 + ruzgar.g * 1.4);

function dokulu(boy, ciz, tekrar = 1) {
  const t = document.createElement('canvas');
  t.width = t.height = boy;
  ciz(t.getContext('2d'), boy);
  const d = new THREE.CanvasTexture(t);
  d.wrapS = d.wrapT = THREE.RepeatWrapping;
  d.repeat.set(tekrar, tekrar);
  d.colorSpace = THREE.SRGBColorSpace;
  d.anisotropy = 8;
  return d;
}
const ahsap = (c, b) => {
  for (let i = 0; i < 8; i++) {
    c.fillStyle = `hsl(${rastgele(22, 30)} ${rastgele(40, 55)}% ${rastgele(24, 34)}%)`;
    c.fillRect(0, i * b / 8, b, b / 8);
    c.strokeStyle = 'rgba(40,20,8,.35)';
    for (let j = 0; j < 14; j++) {
      const y = i * b / 8 + rastgele(2, b / 8 - 2);
      c.beginPath(); c.moveTo(0, y);
      c.bezierCurveTo(b * 0.3, y + rastgele(-4, 4), b * 0.6, y + rastgele(-4, 4), b, y);
      c.stroke();
    }
    c.fillStyle = '#1d0f06'; c.fillRect(0, i * b / 8, b, 2);
  }
};

// Döşenebilir dalga normal haritası (dışarıdan resim indirmeden).
function suNormali() {
  const n = 256, veri = new Uint8Array(n * n * 4);
  const dalgalar = Array.from({ length: 60 }, () => {
    const kx = Math.round(rastgele(-28, 28)), kz = Math.round(rastgele(-28, 28));
    return { kx, kz, f: rastgele(0, 7), g: 0.8 / (2 + Math.hypot(kx, kz)) };
  });
  const v = new THREE.Vector3();
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let dx = 0, dy = 0;
    for (const d of dalgalar) {
      const c = Math.cos((d.kx * x + d.kz * y) * Math.PI * 2 / n + d.f) * d.g * 0.22;
      dx += c * d.kx; dy += c * d.kz;
    }
    v.set(-dx, -dy, 1).normalize();
    veri.set([v.x * 127 + 128, v.y * 127 + 128, v.z * 127 + 128, 255], (y * n + x) * 4);
  }
  const d = new THREE.DataTexture(veri, n, n);
  d.wrapS = d.wrapT = THREE.RepeatWrapping;
  d.magFilter = THREE.LinearFilter; d.minFilter = THREE.LinearMipmapLinearFilter;
  d.generateMipmaps = true; d.needsUpdate = true;
  return d;
}

function renkle(geo, renk) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const r = new THREE.Color(renk), n = g.attributes.position.count, dizi = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = rastgele(0.8, 1.2);
    dizi.set([r.r * k, r.g * k, r.b * k], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(dizi, 3));
  return g;
}

function sacilim(sahne, geo, mat, adet, yer) {
  const m = new THREE.InstancedMesh(geo, mat, adet), o = new THREE.Object3D(), renk = new THREE.Color();
  for (let i = 0; i < adet; i++) {
    yer(o);
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
    m.setColorAt(i, renk.setScalar(rastgele(0.65, 1.15)));
  }
  sahne.add(m);
  return m;
}
function tekneYap() {
  const tekne = new THREE.Group();
  const tahta = new THREE.MeshStandardMaterial({ map: dokulu(512, ahsap), roughness: 0.75, side: THREE.DoubleSide });
  const boya = new THREE.MeshStandardMaterial({ color: 0x1f4e63, roughness: 0.45, metalness: 0.15 });
  const koyu = new THREE.MeshStandardMaterial({ color: 0x3a2413, roughness: 0.6 });

  // 10 kişilik tur teknesi: ölçüler tekne.js'te (baş -z, kıç +z)
  const BOY = KIC - BAS, zS = (s) => BAS + s * BOY, burun = (s) => Math.max(0, 0.25 - s) ** 2 * 3;
  const govde = (olcek, derin, mat) => {
    const N = 40, M = 20, p = [], uv = [], idx = [];
    for (let i = 0; i <= N; i++) {
      const s = i / N, w = genislikS(s) * olcek, z = zS(s);
      for (let j = 0; j <= M; j++) {
        const a = Math.PI * (j / M);
        p.push(-Math.cos(a) * w, 0.42 - Math.sin(a) ** 0.6 * derin + burun(s), z);
        uv.push(s * 4, j / M * 2.5);
        if (i < N && j < M) { const k = i * (M + 1) + j; idx.push(k, k + M + 1, k + 1, k + 1, k + M + 1, k + M + 2); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    tekne.add(new THREE.Mesh(g, mat));
  };
  govde(1, 0.75, boya);
  govde(0.95, 0.3, tahta); // iç döşeme su hattının üstünde kalır
  // iki bordada teknenin adı: gövdenin eğrisini izleyen şerit
  const yazi = document.createElement('canvas');
  yazi.width = 1024; yazi.height = 96;
  const c = yazi.getContext('2d');
  c.fillStyle = '#f4efe2'; c.font = 'bold 76px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('ÖZBEK KAPTAN', 512, 52, 990);
  const adDoku = new THREE.CanvasTexture(yazi);
  adDoku.colorSpace = THREE.SRGBColorSpace; adDoku.anisotropy = 8;
  const adMat = new THREE.MeshStandardMaterial({ map: adDoku, transparent: true, roughness: 0.5, side: THREE.DoubleSide });
  for (const yon of [-1, 1]) {
    const g = new THREE.PlaneGeometry(1, 1, 24, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) + 0.5, z = 3.25 + (yon < 0 ? u - 0.5 : 0.5 - u) * 2.9, s = (z - BAS) / BOY; // iki lastik arası; dışarıdan soldan sağa okunur
      p.setXYZ(i, yon * (genislikS(s) + 0.015), 0.22 + p.getY(i) * 0.27 + burun(s), z);
    }
    g.computeVertexNormals();
    tekne.add(new THREE.Mesh(g, adMat));
  }

  const beyaz = new THREE.MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.5 });
  const celik = new THREE.MeshStandardMaterial({ color: 0xc3cbd0, roughness: 0.25, metalness: 0.95 });
  const boru = (yol, r, mat, n = 60) => tekne.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(yol), n, r, 6), mat));
  const kenar = (yon, y, kat, bas = 0, son = 1) => Array.from({ length: 31 }, (_, i) => { const s = bas + (son - bas) * i / 30; return new THREE.Vector3(yon * genislikS(s) * kat, y + burun(s), zS(s)); });
  const dikme = new THREE.CylinderGeometry(0.018, 0.018, 0.34, 6);
  for (const yon of [-1, 1]) {
    boru(kenar(yon, 0.43, 1), 0.05, koyu);
    boru(kenar(yon, 0.3, 0.99), 0.025, beyaz);
    boru(kenar(yon, 0.76, 0.97, 0.32), 0.022, celik);
    for (let s = 0.32; s <= 1.001; s += 0.085) {
      const d = new THREE.Mesh(dikme, celik);
      d.position.set(yon * genislikS(s) * 0.97, 0.59, zS(s)); tekne.add(d);
    }
  }
  const kutu = (w, h, d, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); tekne.add(m); return m;
  };
  // düz güverte döşemesi (z ekseni yatırılınca y olur)
  const taban = new THREE.Shape();
  for (let i = 0; i <= 40; i++) { const s = 0.02 + i / 40 * 0.98; taban[i ? 'lineTo' : 'moveTo'](genislikS(s) * 0.94, zS(s)); }
  for (let i = 40; i >= 0; i--) { const s = 0.02 + i / 40 * 0.98; taban.lineTo(-genislikS(s) * 0.94, zS(s)); }
  const tabanGeo = new THREE.ShapeGeometry(taban), uvT = tabanGeo.attributes.uv;
  for (let i = 0; i < uvT.count; i++) uvT.setXY(i, uvT.getY(i) * 0.45, uvT.getX(i) * 0.6);
  const doseme = new THREE.Mesh(tabanGeo, tahta);
  doseme.rotation.x = Math.PI / 2; doseme.position.y = 0.2; tekne.add(doseme);
  kutu(genislik(KIC) * 2, 0.55, 0.08, koyu, 0, 0.3, KIC);

  // kapalı kamara: camlı, kapısı açık güverteye bakar; güvertenin üstü açık
  const cam = new THREE.MeshStandardMaterial({ color: 0xbfe3f2, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide });
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa4aa, roughness: 0.3, metalness: 0.9, side: THREE.DoubleSide });
  const siyah = new THREE.MeshStandardMaterial({ color: 0x14181b, roughness: 0.35, metalness: 0.4 });
  const kirmizi = new THREE.MeshStandardMaterial({ color: 0xc8271e, roughness: 0.6, side: THREE.DoubleSide });
  const mavi = new THREE.MeshStandardMaterial({ color: 0x1f62a8, roughness: 0.55 });
  const silindir = (r1, r2, h, mat, x, y, z, n = 16) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, n), mat); m.position.set(x, y, z); tekne.add(m); return m; };
  const halka = (r, k, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, k, 8, 24), mat); m.position.set(x, y, z); tekne.add(m); return m; };
  const { on: ON, arka: ARKA, enOn, enArka, kapi } = KAMARA;
  const boy = ARKA - ON, orta = (ON + ARKA) / 2, egik = Math.atan((enArka - enOn) / boy), yanBoy = Math.hypot(boy, enArka - enOn);
  for (const yon of [-1, 1]) {
    const yanParca = (h, mat, y, kalin) => { kutu(kalin, h, yanBoy, mat, yon * (enOn + enArka) / 2, y, orta).rotation.y = yon * egik; };
    yanParca(0.95, beyaz, 0.68, 0.06); yanParca(0.07, koyu, 1.18, 0.1); yanParca(0.95, cam, 1.69, 0.015); yanParca(0.22, beyaz, 2.27, 0.06); yanParca(0.06, mavi, 2.2, 0.075);
    for (const z of [ON, ON + boy / 3, ON + boy * 2 / 3, ARKA]) kutu(0.08, 2.2, 0.08, beyaz, yon * kamaraYari(z), 1.3, z);
    const g = enArka - kapi;
    kutu(g, 0.95, 0.06, beyaz, yon * (kapi + g / 2), 0.68, ARKA);
    kutu(g, 0.95, 0.015, cam, yon * (kapi + g / 2), 1.69, ARKA);
    kutu(0.07, 2.2, 0.09, koyu, yon * kapi, 1.3, ARKA);
    const simitYan = halka(0.22, 0.065, kirmizi, yon * (kamaraYari(-3.4) + 0.08), 1.15, -3.4); simitYan.rotation.y = Math.PI / 2;
  }
  kutu(enArka * 2, 0.22, 0.06, beyaz, 0, 2.27, ARKA);
  kutu(enOn * 2, 0.95, 0.06, beyaz, 0, 0.68, ON);
  kutu(enOn * 2, 0.07, 0.1, koyu, 0, 1.18, ON);
  kutu(enOn * 2, 0.95, 0.015, cam, 0, 1.69, ON);
  kutu(enOn * 2, 0.22, 0.06, beyaz, 0, 2.27, ON);
  for (const x of [-0.4, 0.4]) kutu(0.05, 0.95, 0.07, beyaz, x, 1.69, ON);
  const catiS = new THREE.Shape([[-enOn - 0.15, ON - 0.45], [enOn + 0.15, ON - 0.45], [enArka + 0.15, ARKA + 0.35], [-enArka - 0.15, ARKA + 0.35]].map(([x, z]) => new THREE.Vector2(x, z)));
  const cati = new THREE.Mesh(new THREE.ExtrudeGeometry(catiS, { depth: 0.09, bevelEnabled: false }), beyaz);
  cati.rotation.x = Math.PI / 2; cati.position.y = 2.47; tekne.add(cati);
  // çatıda direk, fener, radar, su deposu, bayrak
  kutu(0.06, 1.1, 0.06, celik, 0, 3.02, -5.4); kutu(0.6, 0.05, 0.05, celik, 0, 3.3, -5.4);
  silindir(0.06, 0.06, 0.1, kirmizi, 0, 3.63, -5.4); silindir(0.24, 0.24, 0.09, beyaz, 0, 2.6, -6.2);
  silindir(0.42, 0.42, 1, mavi, 0, 2.9, -3.9).rotation.z = Math.PI / 2;
  kutu(0.03, 1, 0.03, celik, -1.3, 2.95, ARKA);
  kutu(0.02, 0.34, 0.52, kirmizi, -1.3, 3.26, ARKA + 0.27);
  for (const [dz, mat] of [[0, beyaz], [0.035, kirmizi]]) { const m = silindir(0.085 - dz, 0.085 - dz, 0.03 + dz / 3, mat, -1.3, 3.26, ARKA + 0.22 + dz * 1.4); m.rotation.z = Math.PI / 2; }
  // dümen konsolu, pusula, telsiz, balık bulucu
  kutu(1.3, 0.8, 0.42, beyaz, 0, 0.6, DUMEN.z);
  kutu(1.36, 0.05, 0.48, koyu, 0, 1.02, DUMEN.z);
  const dumenTekeri = halka(0.19, 0.022, koyu, 0, 0.95, DUMEN.z + 0.26);
  for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.022, 0.022), koyu); c.rotation.z = i * Math.PI / 3; dumenTekeri.add(c); }
  kutu(0.34, 0.24, 0.05, siyah, -0.45, 1.19, DUMEN.z - 0.05).rotation.x = -0.35;
  kutu(0.29, 0.19, 0.01, new THREE.MeshBasicMaterial({ color: 0x1d6f8c }), -0.45, 1.2, DUMEN.z - 0.015).rotation.x = -0.35;
  silindir(0.07, 0.08, 0.07, metal, 0.42, 1.08, DUMEN.z);
  kutu(0.24, 0.1, 0.14, siyah, 0.5, 2.05, ON + 0.18);
  // iskelede mutfak: tezgâh, ocak, çaydanlık, lavabo, üst dolap, bardaklar
  const tz = -4.5, tx = -(kamaraYari(-5.2) - 0.3);
  kutu(0.55, 0.74, 1.8, beyaz, tx, 0.58, tz); kutu(0.6, 0.05, 1.85, tahta, tx, 0.97, tz);
  for (const z of [-5.05, -4.5, -3.95]) kutu(0.02, 0.04, 0.14, metal, tx + 0.29, 0.75, z);
  kutu(0.42, 0.04, 0.5, siyah, tx, 1.01, -4.95);
  for (const z of [-5.06, -4.84]) halka(0.07, 0.012, metal, tx, 1.04, z).rotation.x = Math.PI / 2;
  silindir(0.09, 0.11, 0.13, metal, tx, 1.11, -5.06); silindir(0.065, 0.085, 0.1, metal, tx, 1.23, -5.06);
  silindir(0.014, 0.022, 0.14, metal, tx + 0.11, 1.14, -5.06).rotation.z = -0.9;
  kutu(0.36, 0.02, 0.4, metal, tx, 1.0, -4.2);
  silindir(0.015, 0.015, 0.2, metal, tx - 0.18, 1.1, -4.2); kutu(0.14, 0.02, 0.02, metal, tx - 0.12, 1.2, -4.2);
  for (const [x, z] of [[0.05, -3.85], [-0.1, -3.75], [0.14, -3.7]]) silindir(0.035, 0.025, 0.09, cam, tx + x, 1.05, z, 10);
  kutu(0.3, 0.4, 1.3, tahta, tx - 0.14, 2.0, tz);
  // sancakta sedir, küçük masa, askıda can yelekleri
  const sx = kamaraYari(-5.2) - 0.28;
  kutu(0.5, 0.42, 1.8, tahta, sx, 0.42, tz); kutu(0.5, 0.12, 1.8, mavi, sx, 0.69, tz); kutu(0.12, 0.45, 1.8, mavi, sx + 0.24, 0.98, tz);
  kutu(0.3, 0.04, 0.55, tahta, sx - 0.38, 0.88, -4.9); silindir(0.025, 0.025, 0.66, metal, sx - 0.38, 0.54, -4.9);
  silindir(0.04, 0.03, 0.1, kirmizi, sx - 0.38, 0.95, -4.85, 10);
  for (let i = 0; i < 3; i++) kutu(0.06, 0.42, 0.3, new THREE.MeshStandardMaterial({ color: 0xe8701a, roughness: 0.8 }), sx + 0.2, 1.95, -5 + i * 0.4);

  // ortada yem masası
  kutu(MASA.en, 0.06, MASA.boy, tahta, 0, 0.82, MASA.z);
  for (const x of [-0.28, 0.28]) for (const z of [-0.66, 0.66]) kutu(0.07, 0.6, 0.07, tahta, x, 0.5, MASA.z + z);
  kutu(0.2, 0.12, 0.2, beyaz, 0.15, 0.91, MASA.z + 0.55);

  // beyaz plastik sandalyeler (hepsi tek çizimde)
  const plastik = new THREE.MeshStandardMaterial({ color: 0xf4f6f7, roughness: 0.45 });
  const parca = (geo, dx, y, dz) => {
    const m = new THREE.InstancedMesh(geo, plastik, SANDALYELER.length), k = new THREE.Matrix4();
    SANDALYELER.forEach(([x, z], i) => m.setMatrixAt(i, k.makeTranslation(x + (x < 0 ? dx : -dx), y, z + dz)));
    m.frustumCulled = false; tekne.add(m);
  };
  parca(new THREE.BoxGeometry(0.42, 0.045, 0.42), 0, 0.55, 0);
  parca(new THREE.BoxGeometry(0.045, 0.45, 0.42), 0.2, 0.8, 0);
  for (const [dx, dz] of [[-0.18, -0.18], [-0.18, 0.18], [0.18, -0.18], [0.18, 0.18]]) parca(new THREE.BoxGeometry(0.035, 0.34, 0.035), dx, 0.37, dz);

  // kıç: livar (balık kasası), buzluk, can simidi, halat, motor; başta çapa
  const livar = new THREE.MeshStandardMaterial({ color: 0x2f6f8f, roughness: 0.55 });
  for (const [w, d, x, z] of [[0.7, 0.04, 0.8, 6.15], [0.7, 0.04, 0.8, 6.7], [0.04, 0.55, 0.45, 6.42], [0.04, 0.55, 1.15, 6.42]]) kutu(w, 0.26, d, livar, x, 0.33, z);
  kutu(0.6, 0.34, 0.4, beyaz, -0.95, 0.38, 6.55).rotation.y = 0.2;
  kutu(0.62, 0.05, 0.42, boya, -0.95, 0.57, 6.55).rotation.y = 0.2;
  const simit = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 8, 24), new THREE.MeshStandardMaterial({ color: 0xd8531f, roughness: 0.6 }));
  simit.position.set(0, 0.62, KIC - 0.07); tekne.add(simit);
  const halat = new THREE.MeshStandardMaterial({ color: 0xcdb98a, roughness: 0.9 });
  for (let i = 0; i < 3; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.15 - i * 0.03, 0.02, 6, 24), halat); h.position.set(0.3, 0.23 + i * 0.024, -8.05); h.rotation.x = Math.PI / 2; tekne.add(h); }
  const demir = new THREE.MeshStandardMaterial({ color: 0x4b5257, roughness: 0.55, metalness: 0.8 });
  kutu(0.04, 0.04, 0.45, demir, -0.2, 0.23, -8.1);
  const kol = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 6, 16, Math.PI), demir);
  kol.position.set(-0.2, 0.23, -8.33); kol.rotation.x = Math.PI / 2; tekne.add(kol);
  const kova = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.3, 20, 1, true), metal);
  kova.position.set(-0.25, 0.36, 6.5); tekne.add(kova);
  kutu(0.32, 0.4, 0.38, siyah, 0, 0.62, KIC + 0.22);
  kutu(0.11, 0.85, 0.11, metal, 0, 0.1, KIC + 0.2);
  // kıç platformu ve borda lastikleri
  kutu(genislik(KIC) * 1.9, 0.09, 0.7, beyaz, 0, 0.18, KIC + 0.4);
  kutu(genislik(KIC) * 1.9, 0.07, 0.05, mavi, 0, 0.18, KIC + 0.76);
  for (const yon of [-1, 1]) for (const z of [-2, 1.5, 5]) halka(0.21, 0.08, siyah, yon * (genislik(z) + 0.08), 0.18, z).rotation.y = Math.PI / 2;
  return tekne;
}
function ada(x, z, r, h, yesil = 1) {
  const g = new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = g.attributes.position, renk = [], c = new THREE.Color(), f = rastgele(0, 7);
  for (let i = 0; i < p.count; i++) {
    const x0 = p.getX(i), y0 = p.getY(i), z0 = p.getZ(i), a = Math.atan2(z0, x0);
    const k = 1 + Math.sin(a * 3 + f) * 0.22 + Math.sin(a * 7 + f * 2) * 0.12;
    const pu = 1 + Math.sin(x0 * 9 + f) * Math.cos(z0 * 11) * 0.28;
    p.setXYZ(i, x0 * r * k, y0 ** 1.4 * h * pu - 0.3, z0 * r * k);
    const yuk = y0 ** 1.4 * h * pu;
    c.set(yuk < 1.6 || Math.random() > yesil ? 0xb9a98c : Math.random() < 0.5 ? 0x5c6b3a : 0x77794a).multiplyScalar(rastgele(0.8, 1.15));
    renk.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(renk, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  m.position.set(x, 0, z);
  return m;
}
const sinirlaAci = (x, a, b) => Math.max(a, Math.min(b, x));
const yonde = (derece, m) => [Math.sin(derece * Math.PI / 180) * m, -Math.cos(derece * Math.PI / 180) * m];

function cevreYap(id) {
  const g = new THREE.Group(), mat = (renk, r = 0.8) => new THREE.MeshStandardMaterial({ color: renk, roughness: r });
  const ekle = (m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
  const engeller = g.userData.engel = []; // [x, z, yarıçap]
  const adalar = {
    foca: [[-35, 170, 45, 22], [20, 240, 60, 30], [95, 300, 90, 35], [-120, 260, 110, 45], [170, 380, 200, 60]],
    tasburun: [[-80, 120, 70, 26], [-130, 220, 130, 55], [75, 260, 80, 30], [180, 300, 190, 70]],
    kazikli: [[-75, 330, 100, 26], [70, 370, 110, 30], [8, 560, 210, 44], [180, 320, 160, 34]],
    didim: [[-100, 480, 200, 45], [50, 650, 260, 50], [160, 420, 190, 40]],
    bodrum: [[-25, 520, 110, 70], [80, 380, 80, 45], [-150, 420, 180, 90]],
  }[id];
  for (const [a, m, r, h] of adalar) { const [x, z] = yonde(a, m); g.add(ada(x, z, r, h, id === 'didim' ? 0.5 : 0.85)); }
  const kayalik = (a, m, n) => {
    const [x, z] = yonde(a, m);
    engeller.push([x, z, 11]);
    for (let i = 0; i < n; i++) g.add(ada(x + rastgele(-9, 9), z + rastgele(-6, 6), rastgele(1.2, 4), rastgele(0.8, 4.5), 0));
  };
  if (id === 'foca') { kayalik(28, 48, 6); kayalik(-55, 75, 4); }
  if (id === 'tasburun') { kayalik(-30, 34, 7); kayalik(55, 46, 4); }
  if (id === 'foca' || id === 'didim') { // kıyıda beyaz evler
    const [a, m] = id === 'foca' ? [-120, 165] : [160, 250];
    for (let i = 0; i < 38; i++) {
      const [x, z] = yonde(a + rastgele(-13, 13), m + rastgele(-10, 10));
      const w = rastgele(3, 6), h = rastgele(2.5, 5);
      ekle(new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat(0xf1ece2)), x, h / 2 + 0.5, z);
      ekle(new THREE.Mesh(new THREE.ConeGeometry(w * 0.75, 1.4, 4), mat(0xb4553a)), x, h + 1.2, z).rotation.y = Math.PI / 4;
    }
  }
  if (id === 'didim') { // fener
    const [x, z] = yonde(-35, 120);
    g.add(ada(x, z, 9, 4, 0));
    engeller.push([x, z, 11]);
    ekle(new THREE.Mesh(new THREE.CylinderGeometry(1, 1.5, 12, 16), mat(0xf4f4f0)), x, 9, z);
    ekle(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 16), mat(0xc0392b)), x, 15.6, z);
  }
  if (id === 'kazikli') { // çiftlik kafesleri
    const boru = mat(0x1c2830, 0.5), ag = new THREE.MeshStandardMaterial({ color: 0x25333a, wireframe: true, transparent: true, opacity: 0.5 });
    for (const [a, m] of [[-32, 34], [-12, 46], [-48, 52], [-24, 66], [38, 55]]) {
      const [x, z] = yonde(a, m);
      engeller.push([x, z, 8.5]);
      for (const y of [0.12, 1.15]) ekle(new THREE.Mesh(new THREE.TorusGeometry(7, y > 1 ? 0.07 : 0.28, 8, 48), boru), x, y, z).rotation.x = Math.PI / 2;
      for (let i = 0; i < 16; i++) ekle(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.1, 6), boru), x + Math.cos(i / 16 * 6.283) * 7, 0.6, z + Math.sin(i / 16 * 6.283) * 7);
      ekle(new THREE.Mesh(new THREE.CylinderGeometry(6.9, 6.9, 0.9, 40, 3, true), ag), x, 0.65, z);
    }
  }
  if (id === 'bodrum') { // yelkenliler
    for (const [a, m] of [[40, 90], [-70, 160]]) {
      const [x, z] = yonde(a, m);
      engeller.push([x, z, 6]);
      ekle(new THREE.Mesh(new THREE.CapsuleGeometry(1.1, 6, 4, 10), mat(0xf6f6f2, 0.4)), x, 0.2, z).rotation.z = Math.PI / 2;
      ekle(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 11, 6), mat(0x999999)), x, 5.5, z);
      const yelken = new THREE.BufferGeometry();
      yelken.setAttribute('position', new THREE.Float32BufferAttribute([0.1, 1.6, 0, 0.1, 10.8, 0, 4.2, 1.6, 0], 3));
      yelken.computeVertexNormals();
      ekle(new THREE.Mesh(yelken, new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide })), x, 0, z);
    }
  }
  return g;
}

// martı: beyaz gövde, sarı gaga, iki boğumlu kanat, siyah uçlar
function martiYap() {
  const mat = (renk) => new THREE.MeshLambertMaterial({ color: renk, side: THREE.DoubleSide });
  const beyaz = mat(0xf7f8f6), gri = mat(0x9aa7b0), siyah = mat(0x1c1f22), sari = mat(0xf0a81e);
  const kus = new THREE.Group();
  const ekle = (ust, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); ust.add(o); return o; };
  ekle(kus, new THREE.SphereGeometry(0.11, 12, 8), beyaz).scale.set(0.85, 0.8, 2.3);
  ekle(kus, new THREE.SphereGeometry(0.065, 10, 8), beyaz, 0, 0.05, -0.27);
  ekle(kus, new THREE.ConeGeometry(0.018, 0.09, 6).rotateX(-Math.PI / 2), sari, 0, 0.04, -0.36);
  const kuyruk = new THREE.Shape([new THREE.Vector2(-0.03, 0), new THREE.Vector2(0.03, 0), new THREE.Vector2(0.09, 0.2), new THREE.Vector2(-0.09, 0.2)]);
  ekle(kus, new THREE.ShapeGeometry(kuyruk).rotateX(Math.PI / 2), beyaz, 0, 0, 0.18);
  const parca = (noktalar) => new THREE.ShapeGeometry(new THREE.Shape(noktalar.map(([x, z]) => new THREE.Vector2(x, z)))).rotateX(Math.PI / 2);
  const kanatlar = [-1, 1].map((yon) => {
    const omuz = new THREE.Group(), dirsek = new THREE.Group();
    omuz.position.set(yon * 0.06, 0.02, -0.03);
    ekle(omuz, parca([[0, -0.11], [yon * 0.42, -0.13], [yon * 0.42, 0.04], [0, 0.11]]), gri);
    dirsek.position.x = yon * 0.42;
    ekle(dirsek, parca([[0, -0.13], [yon * 0.3, -0.09], [yon * 0.3, 0], [0, 0.04]]), gri);
    ekle(dirsek, parca([[yon * 0.3, -0.09], [yon * 0.52, 0.01], [yon * 0.3, 0]]), siyah);
    omuz.add(dirsek); kus.add(omuz);
    return { yon, omuz, dirsek };
  });
  kus.userData.kanatlar = kanatlar;
  kus.rotation.order = 'YXZ';
  return kus;
}

export function dunyaKur(sahne, cizici) {
  const gunes = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(66), THREE.MathUtils.degToRad(238));
  // Ege göğü: ufukta açık, tepede koyu mavi
  const kubbe = new THREE.SphereGeometry(3500, 32, 32);
  const kp = kubbe.attributes.position, renkler = [], c = new THREE.Color();
  const ufuk = new THREE.Color(0xc4e2f4), orta = new THREE.Color(0x6db3ea), tepe = new THREE.Color(0x1f68bd);
  for (let i = 0; i < kp.count; i++) {
    const y = Math.max(0, kp.getY(i) / 3500);
    if (y < 0.25) c.lerpColors(ufuk, orta, y / 0.25); else c.lerpColors(orta, tepe, Math.min(1, (y - 0.25) / 0.6));
    renkler.push(c.r, c.g, c.b);
  }
  kubbe.setAttribute('color', new THREE.Float32BufferAttribute(renkler, 3));
  const gok = new THREE.Mesh(kubbe, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false }));
  const gokSahne = new THREE.Scene();
  gokSahne.add(gok);
  sahne.environment = new THREE.PMREMGenerator(cizici).fromScene(gokSahne, 0, 1, 5000).texture;
  sahne.environmentIntensity = 0.9;
  sahne.add(gok);
  sahne.fog = new THREE.Fog(0x9fbdd6, 220, 1600);
  const isik = new THREE.DirectionalLight(0xfff0d8, 3);
  isik.position.copy(gunes).multiplyScalar(100);
  sahne.add(isik, new THREE.HemisphereLight(0xcfe6ff, 0x35606a, 1));

  const su = new Water(new THREE.CircleGeometry(2500, 96), {
    textureWidth: 384, textureHeight: 384, waterNormals: suNormali(),
    sunDirection: gunes.clone(), sunColor: 0xfff2d8, waterColor: 0x0a5a86,
    distortionScale: 2.2, fog: true,
  });
  su.rotation.x = -Math.PI / 2;
  su.material.uniforms.size.value = 5.5;
  sahne.add(su);
  const yansit = su.onBeforeRender;
  let kareNo = 0;
  su.onBeforeRender = (r, s, k) => {
    if (kareNo++ % 2) return;
    tekne.visible = false; // tekne yansıması suda leke gibi görünüyor
    yansit.call(su, r, s, k);
    tekne.visible = true;
  };

  let cevre = null;
  function meraSec(id) {
    if (cevre) {
      sahne.remove(cevre);
      cevre.traverse((m) => { m.geometry?.dispose(); m.material?.dispose(); });
    }
    cevre = cevreYap(id);
    sahne.add(cevre);
    kaydir({ x: 0, z: 0, h: 0 });
  }
  // tekne (kamera) hep ortada kalır ve dönmez: dünya, güneş ve bulutlar ters yöne kayıp döner
  let yon = 0;
  function kaydir(t) {
    yon = t.h;
    const [x, z] = don(-t.x, -t.z, -t.h);
    cevre.position.set(x, 0, z); cevre.rotation.y = -t.h;
    const [gx, gz] = don(gunes.x, gunes.z, -t.h);
    isik.position.set(gx, gunes.y, gz).multiplyScalar(100);
    su.material.uniforms.sunDirection.value.set(gx, gunes.y, gz);
  }
  // teknenin tüm boyu engele bakılır: dönen değer iç içe geçme payı (0'dan büyükse çarpıyor)
  function carpma(t) {
    let pay = -Infinity;
    for (let z = BAS; z <= KIC + 0.01; z += 1) {
      const [X, Z] = dunyaya(t, 0, z), w = genislik(z);
      for (const [ex, ez, r] of cevre.userData.engel) pay = Math.max(pay, r + w - Math.hypot(X - ex, Z - ez));
    }
    return pay;
  }

  const bulutDoku = dokulu(256, (c, b) => {
    for (let i = 0; i < 60; i++) {
      const x = rastgele(50, b - 50), y = rastgele(105, 150), y2 = rastgele(18, 48);
      const g = c.createRadialGradient(x, y, 0, x, y, y2);
      g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.fillRect(0, 0, b, b);
    }
  });
  const bulutlar = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bulutDoku, fog: false, depthWrite: false, opacity: 0.75 }));
    const b = rastgele(0, 7);
    s.position.set(Math.cos(b) * 1800, rastgele(280, 560), Math.sin(b) * 1800);
    s.scale.set(rastgele(500, 900), rastgele(160, 300), 1);
    bulutlar.add(s);
  }
  sahne.add(bulutlar);

  // martılar
  const martilar = Array.from({ length: 11 }, (_, i) => {
    const kus = martiYap();
    kus.scale.setScalar(rastgele(0.85, 1.15));
    kus.position.set(rastgele(-30, 30), rastgele(8, 20), rastgele(-50, -10));
    sahne.add(kus);
    return { kus, faz: i * 1.7, r: rastgele(14, 55), h: rastgele(6, 22), hiz: rastgele(0.09, 0.17), dalis: rastgele(1, 5), suda: false };
  });
  let hedef = null;

  const tekne = tekneYap();
  const yemKutusu = yemKutusuKur(tekne);
  sahne.add(tekne);
  // su damlaları ve halkalar
  const damlaGeo = new THREE.SphereGeometry(0.025, 6, 4);
  const damlaMat = new THREE.MeshBasicMaterial({ color: 0xdff1ff, transparent: true, opacity: 0.8 });
  const halkaGeo = new THREE.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2);
  let damlalar = [], halkalar = [];
  function halkaEkle(x, z, boy, omur = 2) {
    const m = new THREE.Mesh(halkaGeo, new THREE.MeshBasicMaterial({ color: 0xe8f4ff, transparent: true, depthWrite: false }));
    m.position.set(x, 0.035, z);
    sahne.add(m);
    halkalar.push({ m, t: 0, omur, boy });
  }
  function sicrat(x, z, guc) {
    for (let i = 0; i < 70 * guc; i++) {
      const m = new THREE.Mesh(damlaGeo, damlaMat);
      m.position.set(x, 0.05, z);
      m.scale.setScalar(rastgele(0.5, 1.6));
      sahne.add(m);
      damlalar.push({ m, v: new THREE.Vector3(rastgele(-1, 1) * guc * 1.6, rastgele(1, 4) * Math.sqrt(guc), rastgele(-1, 1) * guc * 1.6) });
    }
    for (let i = 0; i < 3; i++) halkaEkle(x, z, guc * (1 + i), 1.4 + i * 0.6);
  }

  const zerreN = 260, zerre = new Float32Array(zerreN * 3);
  for (let i = 0; i < zerreN; i++) zerre.set([rastgele(-20, 20), 0.03, rastgele(-30, 12)], i * 3);
  const zerreGeo = new THREE.BufferGeometry(); zerreGeo.setAttribute('position', new THREE.BufferAttribute(zerre, 3));
  const zerreler = new THREE.Points(zerreGeo, new THREE.PointsMaterial({ color: 0xdfeef2, size: 0.045, transparent: true, opacity: 0.55, depthWrite: false }));
  zerreler.frustumCulled = false; sahne.add(zerreler);

  function guncelle(dt, t, akinti = 0) {
    su.material.uniforms.time.value += dt * (0.55 + akinti * 0.5);
    for (let i = 0; i < zerreN; i++) {
      let x = zerre[i * 3] + dt * (0.06 + akinti * 0.9);
      const z = zerre[i * 3 + 2];
      if (x > 20) x -= 40;
      zerre[i * 3] = x;
      zerre[i * 3 + 1] = Math.abs(x) < 2.2 && z > -6.2 && z < 5.1 ? -1 : 0.03 + Math.sin(t * 2 + i) * 0.012;
    }
    zerreGeo.attributes.position.needsUpdate = true;
    const r = 0.45 + ruzgar.g * 1.5;
    tekne.position.y = Math.sin(t * 1.5) * 0.04 * r;
    tekne.rotation.z = (Math.sin(t * 0.9) * 0.024 + Math.sin(t * 0.37) * 0.012) * r;
    tekne.rotation.x = Math.sin(t * 1.15) * 0.014 * r;
    bulutlar.rotation.y = t * 0.002 - yon;
    martilar.forEach((k, i) => {
      const av = hedef && i < 8; // kaynama ya da yem varsa üstünde döner, sırayla dalar
      const a = t * k.hiz * (av ? 5 : 1) * (i % 3 ? 1 : -1) + k.faz;
      const r = av ? 1.5 + (i % 4) * 1.3 : k.r;
      let h = av ? 3 + (i % 3) * 1.6 + Math.sin(t + k.faz) : k.h + Math.sin(a * 3 + k.faz);
      let pike = 0;
      if (av) {
        k.dalis -= dt;
        if (k.dalis < 0) { pike = 1; h = 0.05; }
        if (k.dalis < -1.3) { k.dalis = rastgele(2, 7); k.suda = false; }
      }
      const p = k.kus.position;
      const hx = (av ? hedef.x : 0) + Math.cos(a) * r, hz = (av ? hedef.z : 0) + Math.sin(a) * r;
      const y = Math.min(1, dt * 1.1), ox = p.x, oy = p.y, oz = p.z;
      p.x += (hx - p.x) * y;
      p.y += (h - p.y) * Math.min(1, dt * (pike ? 3.5 : 1.1));
      p.z += (hz - p.z) * y;
      if (pike && !k.suda && p.y < 0.35) { k.suda = true; sicrat(p.x, p.z, 0.25); }
      const vx = p.x - ox, vy = p.y - oy, vz = p.z - oz, yatay = Math.hypot(vx, vz);
      if (yatay > 1e-4) k.kus.rotation.y = Math.atan2(-vx, -vz);
      k.kus.rotation.x = sinirlaAci(Math.atan2(vy, yatay + 1e-4), -1.1, 0.6);
      k.kus.rotation.z = (i % 3 ? -1 : 1) * 0.3;
      // çırpış ve süzülüş arada değişir; dalarken kanatlar kapanır
      const cirp = Math.max(0, Math.min(1, Math.sin(t * 0.55 + k.faz * 2) * 2 + 0.6 + (vy > 0.01 ? 1 : 0)));
      for (const { yon, omuz, dirsek } of k.kus.userData.kanatlar) {
        const vur = Math.sin(t * 8 + k.faz);
        omuz.rotation.z = yon * (pike ? 0.15 : 0.12 + vur * 0.55 * cirp);
        dirsek.rotation.z = yon * (pike ? -0.2 : -0.08 + Math.sin(t * 8 + k.faz - 0.9) * 0.45 * cirp);
        omuz.rotation.y = pike ? -yon * 0.9 : 0;
        dirsek.rotation.y = pike ? -yon * 0.6 : 0;
      }
    });
    damlalar = damlalar.filter((d) => {
      d.v.y -= 9.8 * dt;
      d.m.position.addScaledVector(d.v, dt);
      if (d.m.position.y < 0) { sahne.remove(d.m); return false; }
      return true;
    });
    halkalar = halkalar.filter((h) => {
      h.t += dt;
      const p = h.t / h.omur;
      h.m.scale.setScalar(0.08 + h.boy * p);
      h.m.material.opacity = 0.5 * (1 - p);
      if (p >= 1) { sahne.remove(h.m); h.m.material.dispose(); return false; }
      return true;
    });
  }
  return { tekne, guncelle, sicrat, halkaEkle, meraSec, kaydir, carpma, martiHedefi: (h) => { hedef = h; }, yemKutusu };
}
