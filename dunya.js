// Ege açık deniz dünyası: gökyüzü, deniz, adalar, kıyı köyü, balık çiftliği, tekne, martılar.
import * as THREE from 'three';
import { grafik } from './grafik.js';
import { birlestir, duzBirles } from './birlestir.js';
import { uzakAyrinti } from './lod.js';
import { topluKur } from './toplu.js';
import { Water } from 'three/addons/objects/Water.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { murettebat } from './insan.js';
import { geceDolgu } from './kisi.js';
import { yemKutusuKur } from './yemkutusu.js';
import { malzemeKur } from './malzeme.js';
import { capaBagla } from './capa.js';
import { donatKur } from './donat.js';
import { telsizYap } from './telsiz.js';
import { altKat } from './altkat.js';
import { filoKur, ekran as filoEkran } from './filo.js';
import { BAS, KIC, EN, MASA, DUMEN, TASINAN, sandalyeler, KAMARA, YUKSEK, yukari, kamaraKaldir, kamaraYari, genislik, genislikS, kesitS, engeller } from './tekne.js';
import { don, dunyaya, tasiyici } from './yon.js';
import { konsolKur } from './konsol.js';
import { kiyiKur, iskeleEngeli, karaYuksek } from './iskele.js';
import { oyunSaati, oyunGunu, vakitAdi } from './saat.js';
import { gunHesapla, gokYap, bulutHazir, palet as V, durum as gunD, gunesYon, ayYon, isikYonu as gunes } from './gun.js';
import { MERALAR, ciftlikli } from './turler.js';
import { yapilarKur } from './yapilar.js';
import { ciftlikKur, DUBA } from './ciftlik.js';
import { pasarelKur } from './pasarel.js';
import { guverteKot } from './guvertesu.js';
import { ruzgar, deniz, dalgaY, dalgaEgim, yerAl, sallan, salinim, guverteY, suAgi, suBagla, izKur, serpintiKur, sicramaKur } from './deniz.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const rastgele = (a, b) => a + Math.random() * (b - a);
export { ruzgar, dalgaY } from './deniz.js';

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

// Döşenebilir dalgacık normal haritası (dışarıdan resim indirmeden). Dalgacıklar x yönünde yürür: tepeleri rüzgâra dik, yönleri ±50° yayılır.
function suNormali() {
  const n = 256, veri = new Uint8Array(n * n * 4);
  const dalgalar = Array.from({ length: 60 }, () => {
    const k = 3 + 25 * Math.random() ** 1.4, a = (Math.random() + Math.random() - 1) * 0.95, kx = Math.max(1, Math.round(k * Math.cos(a))), kz = Math.round(k * Math.sin(a));
    return { kx, kz, f: rastgele(0, 7), g: 0.72 / (2 + Math.hypot(kx, kz)) };
  });
  // dalgalar tam sayılı olduğundan her birinin değeri n basamaklı tablodan okunur: aynı sonuç, onda bir süre
  const X = new Float64Array(n * n), Y = new Float64Array(n * n), c = new Float64Array(n);
  for (const d of dalgalar) {
    for (let i = 0; i < n; i++) c[i] = Math.cos(i * Math.PI * 2 / n + d.f) * d.g * 0.22;
    for (let y = 0, o = 0; y < n; y++) for (let x = 0; x < n; x++, o++) { const v = c[(d.kx * x + d.kz * y) & (n - 1)]; X[o] += v * d.kx; Y[o] += v * d.kz; }
  }
  for (let o = 0; o < n * n; o++) { const l = Math.sqrt(X[o] * X[o] + Y[o] * Y[o] + 1); veri[o * 4] = -X[o] / l * 127 + 128; veri[o * 4 + 1] = -Y[o] / l * 127 + 128; veri[o * 4 + 2] = 127 / l + 128; veri[o * 4 + 3] = 255; }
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
  c.fillText('OSMAN KAPTAN', 512, 52, 990);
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
  const { on: ON, arka: ARKA, kapi } = KAMARA, enOn = 0.95, enArka = KAMARA.en; // model gelene kadarki sade kamara
  const boy = ARKA - ON, orta = (ON + ARKA) / 2, egik = Math.atan((enArka - enOn) / boy), yanBoy = Math.hypot(boy, enArka - enOn);
  for (const yon of [-1, 1]) {
    const yanParca = (h, mat, y, kalin) => { kutu(kalin, h, yanBoy, mat, yon * (enOn + enArka) / 2, y, orta).rotation.y = yon * egik; };
    yanParca(0.95, beyaz, 0.68, 0.06); yanParca(0.07, koyu, 1.18, 0.1); yanParca(0.95, cam, 1.69, 0.015); yanParca(0.22, beyaz, 2.27, 0.06); yanParca(0.06, mavi, 2.2, 0.075);
    for (const z of [ON, ON + boy / 3, ON + boy * 2 / 3, ARKA]) kutu(0.08, 2.2, 0.08, beyaz, yon * (enOn + (enArka - enOn) * (z - ON) / boy), 1.3, z);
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
  for (const m of tekne.children) if (m.position.y > 1.42 && m.position.z < -2.4) m.position.y += yukari(m.position.y);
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
  // beş kalas, altında kuşak; kenarında tekne masalarındaki gibi alçak çıta: dalgada kutu kaymaz
  { const n = 5, w = MASA.en / n, x0 = MASA.en / 2, z0 = MASA.boy / 2;
    for (let i = 0; i < n; i++) kutu(w - 0.005, 0.034, MASA.boy, tahta, -x0 + w * (i + 0.5), 0.833, MASA.z);
    for (const s of [-1, 1]) { kutu(0.016, 0.05, MASA.boy + 0.03, tahta, s * (x0 + 0.008), 0.84, MASA.z); kutu(MASA.en, 0.05, 0.016, tahta, 0, 0.84, MASA.z + s * (z0 + 0.008)); kutu(0.03, 0.08, MASA.boy - 0.2, tahta, s * (x0 - 0.085), 0.777, MASA.z); kutu(MASA.en - 0.17, 0.08, 0.03, tahta, 0, 0.777, MASA.z + s * (z0 - 0.1)); kutu(0.05, 0.05, MASA.boy - 0.2, tahta, s * (x0 - 0.1), 0.36, MASA.z); }
    for (const x of [-1, 1]) for (const z of [-1, 1]) kutu(0.075, 0.6, 0.075, tahta, x * (x0 - 0.1), 0.516, MASA.z + z * (z0 - 0.1)); }

  // beyaz plastik sandalyeler (hepsi tek çizimde)
  const plastik = new THREE.MeshStandardMaterial({ color: 0xf4f6f7, roughness: 0.45 });
  const parca = (geo, dx, y, dz) => {
    const m = new THREE.InstancedMesh(geo.translate(dx, y - 0.2, dz), plastik, TASINAN);
    m.frustumCulled = false; tekne.add(m); (tekne.userData.koltuk ??= []).push(m);
  };
  parca(new THREE.BoxGeometry(0.42, 0.045, 0.42), 0, 0.55, 0);
  parca(new THREE.BoxGeometry(0.42, 0.45, 0.045), 0, 0.8, 0.2);
  for (const [dx, dz] of [[-0.18, -0.18], [-0.18, 0.18], [0.18, -0.18], [0.18, 0.18]]) parca(new THREE.BoxGeometry(0.035, 0.34, 0.035), dx, 0.37, dz);

  // kıç: livar (balık kasası), buzluk, can simidi, halat, motor; başta çapa
  const simit = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 8, 24), new THREE.MeshStandardMaterial({ color: 0xd8531f, roughness: 0.6 }));
  simit.position.set(0, 0.62, KIC - 0.07); tekne.add(simit);
  const halat = new THREE.MeshStandardMaterial({ color: 0xcdb98a, roughness: 0.9 });
  for (let i = 0; i < 3; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.15 - i * 0.03, 0.02, 6, 24), halat); h.position.set(0.3, 0.23 + i * 0.024, -8.05); h.rotation.x = Math.PI / 2; tekne.add(h); }
  const demir = new THREE.MeshStandardMaterial({ color: 0x4b5257, roughness: 0.55, metalness: 0.8 });
  kutu(0.04, 0.04, 0.45, demir, -0.2, 0.23, -8.1);
  const kol = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 6, 16, Math.PI), demir);
  kol.position.set(-0.2, 0.23, -8.33); kol.rotation.x = Math.PI / 2; tekne.add(kol);
  // balıkçı kovası: 12 litrelik, kalın ağızlı, kulpu yana yatık. Tabanı ve içi de görünür
  { const m = new THREE.MeshStandardMaterial({ color: 0x2b6cb0, roughness: 0.5, side: THREE.DoubleSide }), K = new THREE.Group(); K.position.set(-0.25, 0.21, KIC - 0.5); tekne.add(K);
    const ek = (g, mat, y, rx = 0) => { const o = new THREE.Mesh(g, mat); o.position.y = y; o.rotation.x = rx; K.add(o); return o; };
    ek(new THREE.LatheGeometry([[0, 0.004], [0.108, 0.004], [0.112, 0.012], [0.148, 0.27], [0.158, 0.272], [0.158, 0.284], [0.144, 0.284], [0.107, 0.014]].map(([x, y]) => new THREE.Vector2(x, y)), 28), m, 0);
    ek(new THREE.CircleGeometry(0.13, 24), new THREE.MeshStandardMaterial({ color: 0x3f7d92, roughness: 0.15, metalness: 0.1 }), 0.15, -Math.PI / 2);
    const kulp = ek(new THREE.TorusGeometry(0.155, 0.004, 6, 28, Math.PI), metal, 0.268); kulp.rotation.set(1.35, 0, 0);
  }
  // kıç platformu ve borda lastikleri
  kutu(4.8, 0.09, 1, beyaz, 0, 0.16, KIC + 0.6);
  kutu(4.8, 0.07, 0.05, mavi, 0, 0.16, KIC + 1.1);
  for (const yon of [-1, 1]) for (const z of [-2, 1.5, 5]) halka(0.21, 0.08, siyah, yon * (genislik(z) + 0.08), 0.18, z).rotation.y = Math.PI / 2;
  return tekne;
}
// Ada biçimi meradan meraya sabittir: ayrıntı değişse de aynı ada kalır, odada herkes aynı yeri görür
let tohum = 1;
const zar = () => { tohum = (tohum * 1664525 + 1013904223) >>> 0; return tohum / 4294967296; };
const zarla = (a, b) => a + zar() * (b - a);
function ada(x, z, r, h, yesil = 1) {
  const ay = (r < 12 ? 0.3 : 1) * grafik.d.ada, sakli = tohum; // kayalar küçük, az üçgen yeter
  const g = new THREE.SphereGeometry(1, Math.max(18, Math.round(120 * ay)), Math.max(8, Math.round(44 * ay)), 0, Math.PI * 2, 0, Math.PI / 2);
  const p = g.attributes.position, cali = [], renk = [], c = new THREE.Color(), f = zarla(0, 7);
  for (let i = 0; i < p.count; i++) {
    const x0 = p.getX(i), y0 = p.getY(i), z0 = p.getZ(i), a = Math.atan2(z0, x0);
    const k = 1 + Math.sin(a * 3 + f) * 0.22 + Math.sin(a * 7 + f * 2) * 0.12;
    const pu = 1 + Math.sin(x0 * 9 + f) * Math.cos(z0 * 11) * 0.28;
    // sırtlar, dere yatakları ve kaya: irili ufaklı kırışıklar
    const kiv = (m, e) => Math.sin(x0 * m + f * e + Math.sin(z0 * m * 0.8 + e) * 1.4) * Math.sin(z0 * m * 1.1 - f + Math.sin(x0 * m * 0.7) * 1.3);
    const ince = kiv(17, 1.3) * 0.06 + kiv(37, 2.1) * 0.03 + kiv(71, 0.7) * 0.012;
    const yuk = y0 ** 1.4 * h * pu * (1 + ince * 1.6);
    p.setXYZ(i, x0 * r * (k + ince * 0.25 * y0), yuk - 0.3, z0 * r * (k + ince * 0.25 * y0));
    const maki = kiv(29, 3.1) + kiv(63, 1.9) * 0.7 + zarla(-0.5, 0.5);
    c.set(yuk < 1.4 ? 0xdccfb2 : zar() > yesil || maki < -0.55 ? 0xb9ab8c : maki > 0.25 ? 0x6b7748 : 0x9b9566).multiplyScalar(zarla(0.88, 1.08) * (1 + ince * 3));
    renk.push(c.r, c.g, c.b);
  }
  // yamaçta maki ve zeytin öbekleri: ada başına tek ağ
  if (r > 30 && grafik.d.ada > 0.4) for (let n = Math.round(Math.min(r, 130) * 7 * grafik.d.ada), i = 0; i < n; i++) {
    const s = Math.floor(zar() * p.count), y = p.getY(s);
    if (y < 1.6 || y > h * 0.86) continue;
    const boy = zarla(0.5, 1.25) * (r > 100 ? 1.5 : 1);
    cali.push([p.getX(s), y + boy * 0.25, p.getZ(s), boy, zar()]);
  }
  tohum = sakli; zar();
  g.setAttribute('color', new THREE.Float32BufferAttribute(renk, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
  // kıyı daire değildir: daireden taşan burunların sınırı da tutulur, tekne yamacın içine giremez
  m.userData.burun = []; if (r > 20) for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, k = 1 + Math.sin(a * 3 + f) * 0.22 + Math.sin(a * 7 + f * 2) * 0.12, q = r * 0.3, u = r * k - q; if (k > 1.02) m.userData.burun.push([x + Math.cos(a) * u, z + Math.sin(a) * u, q, 1]); }
  if (cali.length) {
    const kure = new THREE.IcosahedronGeometry(1, 0), kp = kure.attributes.position, yer = [], boya = [], nor = [];
    for (const [cx, cy, cz, b, t] of cali) {
      const ton = c.set(t > 0.72 ? 0x8b9870 : t > 0.3 ? 0x5a6d40 : 0x4a5f38), en = b * (t > 0.72 ? 1 : 0.85);
      for (let i = 0; i < kp.count; i++) { const ux = kp.getX(i), uy = kp.getY(i), uz = kp.getZ(i), g2 = 0.72 + 0.34 * uy; yer.push(cx + ux * en, cy + uy * b * 0.8, cz + uz * en); nor.push(ux, uy * 0.6 + 0.4, uz); boya.push(ton.r * g2, ton.g * g2, ton.b * g2); }
    }
    const cg = new THREE.BufferGeometry();
    for (const [ad, l] of [['position', yer], ['normal', nor], ['color', boya]]) cg.setAttribute(ad, new THREE.Float32BufferAttribute(l, 3));
    m.add(new THREE.Mesh(cg, m.material)); kure.dispose();
  }
  m.position.set(x, 0, z); m.userData.h = h;
  return m;
}
// yamacın yakından dokusu: kaya, kuru ot ve maki benekleri, su kenarında ıslak taş. Nokta başına hesaplanır, ağ ağırlaşmaz.
function yamacDokusu(m) {
  m.onBeforeCompile = (g) => {
    g.vertexShader = g.vertexShader.replace('void main() {', 'varying vec3 yr;\nvoid main() { yr = position;');
    g.fragmentShader = g.fragmentShader.replace('void main() {', `varying vec3 yr;
      float yh(vec3 p){ p = fract(p*.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float yn(vec3 p){ vec3 i=floor(p), k=fract(p); k=k*k*(3.-2.*k); return mix(mix(mix(yh(i),yh(i+vec3(1,0,0)),k.x),mix(yh(i+vec3(0,1,0)),yh(i+vec3(1,1,0)),k.x),k.y),mix(mix(yh(i+vec3(0,0,1)),yh(i+vec3(1,0,1)),k.x),mix(yh(i+vec3(0,1,1)),yh(i+vec3(1,1,1)),k.x),k.y),k.z); }
      void main() {`).replace('#include <color_fragment>', `#include <color_fragment>
      float a1 = yn(yr*vec3(.16,.3,.16)), a2 = yn(yr*vec3(.75,1.1,.75)+7.), a3 = yn(yr*2.6);
      float yk = smoothstep(.5,.62, a2*.6+a1*.4), ot = smoothstep(.56,.7, a1*.5+a2*.2+a3*.3), yuk = smoothstep(1.2,3.5,yr.y);
      diffuseColor.rgb *= .78+.44*a3;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.085,.115,.05)*(.7+.7*a3), yk*yuk*.62);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5,.44,.33)*(.75+.5*a3), ot*(1.-yk)*.6);
      diffuseColor.rgb *= mix(.42,1.,smoothstep(.25,1.1,yr.y+a2*.5));`);
  };
  m.customProgramCacheKey = () => 'yamac';
}
const sinirlaAci = (x, a, b) => Math.max(a, Math.min(b, x));
const KAFES_UZAK = 102;
const yonde = (derece, m) => [Math.sin(derece * Math.PI / 180) * m, -Math.cos(derece * Math.PI / 180) * m];
export const KAFES = [[-32, 34], [-12, 46], [-48, 52], [-24, 66], [38, 55]].map(([a, m]) => { const [x, z] = yonde(a, m); return [x, z - KAFES_UZAK]; }); // kafeslerin çevresinde avlanılır: turler.js 'Kafes kenarı'

function cevreYap(id) {
  tohum = [...id].reduce((t, k) => t * 31 + k.charCodeAt(0), 7) >>> 0;
  const g = new THREE.Group(), mat = (renk, r = 0.8) => new THREE.MeshStandardMaterial({ color: renk, roughness: r });
  const ekle = (m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
  const engeller = g.userData.engel = [], pencere = []; // [x, z, yarıçap]; pencere: gece yanan ışıklar
  // teknenin çevresi açık denizdir: her merada yalnız bir yanda kıyı görünür. Beşinci sayı 1: çizilmez, zar sırası korunur (kalan adaların biçimi değişmez)
  const adalar = {
    foca: [[-35, 170, 45, 22], [20, 240, 60, 30], [95, 300, 90, 35, 1], [-120, 260, 110, 45, 1], [170, 380, 200, 60, 1]],
    tasburun: [[-80, 120, 70, 26], [-130, 220, 130, 55], [75, 260, 80, 30, 1], [180, 300, 190, 70, 1]],
    kazikli: [[-75, 330, 100, 26], [70, 370, 110, 30, 1], [8, 560, 210, 44], [180, 320, 160, 34, 1]],
    didim: [[-100, 480, 200, 45, 1], [50, 650, 260, 50], [160, 420, 190, 40, 1]],
    bodrum: [[-25, 520, 110, 70], [80, 380, 80, 45, 1], [-150, 420, 180, 90]],
    kusadasi: [[-148, 430, 180, 84], [36, 560, 140, 46]],
    karaburun: [[92, 350, 120, 58], [152, 480, 170, 74], [-52, 330, 62, 24]],
  }[id];
  const adaAg = []; for (const [a, m, r, h, yok] of adalar) { if (yok) { zar(); continue; } const [x, z] = yonde(a, m); engeller.push([x, z, r]); adaAg.push(ada(x, z, r, h, id === 'didim' ? 0.5 : 0.85)); g.add(adaAg.at(-1)); }
  for (const m of adaAg) engeller.push(...m.userData.burun);
  const kayalik = (a, m, n) => {
    const [x, z] = yonde(a, m);
    engeller.push([x, z, 11]);
    for (let i = 0; i < n; i++) g.add(ada(x + zarla(-9, 9), z + zarla(-6, 6), zarla(1.2, 4), zarla(0.8, 4.5), 0));
  };
  if (id === 'foca') { kayalik(28, 48, 6); kayalik(-55, 75, 4); }
  if (id === 'tasburun') { kayalik(-30, 34, 7); kayalik(55, 46, 4); }
  if (id === 'foca' || id === 'didim') for (let i = 0; i < 152; i++) zar(); // köyler artık yapilar.js'te; ada biçimleri değişmesin diye zar sırası korunur
  if (id === 'didim') { // fener
    const [x, z] = yonde(-35, 120);
    g.add(ada(x, z, 9, 4, 0));
    engeller.push([x, z, 11]);
    ekle(new THREE.Mesh(new THREE.CylinderGeometry(1, 1.5, 12, 16), mat(0xf4f4f0)), x, 9, z);
    ekle(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 16), mat(0xc0392b)), x, 15.6, z);
  }
  if (ciftlikli(id)) engeller.push(...KAFES.map(([x, z]) => [x, z, 8.5]), [DUBA.x, DUBA.z, DUBA.r]); // balık çiftliği: görünüşü ciftlik.js
  const yapilar = g.userData.yapilar = yapilarKur(id, g, adaAg); pencere.push(...yapilar.pencere); engeller.push(...yapilar.engel);
  if (yapilar.isik.length) { g.userData.fener = isikNoktalari(yapilar.isik, 15); g.add(g.userData.fener); }
  if (id === 'didim') { const [x, z] = yonde(-35, 120); g.userData.fener = isikNoktalari([[x, 16.6, z, 0xfff0c8]], 15); g.add(g.userData.fener); }
  if (pencere.length) {
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pencere, 3));
    const l = new THREE.Points(pg, new THREE.PointsMaterial({ map: yuvarlak(), transparent: true, depthWrite: false, color: 0xffc766, size: 4.4, sizeAttenuation: false, fog: false, toneMapped: false }));
    l.visible = false; l.frustumCulled = false; g.add(l); g.userData.lamba = l;
  }
  return g;
}

// nokta çizimleri dokusuz kalırsa kare görünür: hepsi bu yuvarlak, kenarı yumuşak dokuyu kullanır
let yuvarlakDoku = null;
function yuvarlak() {
  if (yuvarlakDoku) return yuvarlakDoku;
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), h = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  h.addColorStop(0, 'rgba(255,255,255,1)'); h.addColorStop(0.4, 'rgba(255,255,255,.85)'); h.addColorStop(0.75, 'rgba(255,255,255,.25)'); h.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = h; x.fillRect(0, 0, 32, 32); return yuvarlakDoku = new THREE.CanvasTexture(c);
}
// geceleri parlayan ışıklar: ortası beyaz, kenarı yumuşak hale; tek çizimde hepsi
let haleDoku = null;
function isikNoktalari(liste, boy) {
  if (!haleDoku) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), h = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    h.addColorStop(0, 'rgba(255,255,255,1)'); h.addColorStop(0.1, 'rgba(255,255,255,.95)'); h.addColorStop(0.24, 'rgba(255,255,255,.3)'); h.addColorStop(0.55, 'rgba(255,255,255,.07)'); h.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = h; x.fillRect(0, 0, 64, 64); haleDoku = new THREE.CanvasTexture(c);
  }
  const g = new THREE.BufferGeometry(), r = new THREE.Color();
  g.setAttribute('position', new THREE.Float32BufferAttribute(liste.flatMap((l) => l.slice(0, 3)), 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(liste.flatMap((l) => r.setHex(l[3]).toArray()), 3));
  const n = new THREE.Points(g, new THREE.PointsMaterial({ map: haleDoku, vertexColors: true, size: boy, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
  n.visible = false; n.frustumCulled = false; return n;
}

// martı: beyaz gövde, sarı gaga, iki boğumlu kanat, siyah uçlar
export function martiYap() {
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

const ZAYIF = matchMedia('(pointer: coarse)').matches; // telefonda gölge ve ağır dokular kapalı
// sandalyeler ortak dizideki yerlerinde çizilir; dizi değişmediyse iş yapılmaz
const KM = new THREE.Matrix4();
let koltukSon = '';
function koltukCiz(tekne, zorla) {
  let iz = ''; for (const s of sandalyeler) iz += (s.x * 200 | 0) + ',' + (s.z * 200 | 0) + ',' + (s.y * 100 | 0) + ';';
  if (iz === koltukSon && !zorla) return;
  koltukSon = iz;
  for (const m of tekne.userData.koltuk ?? []) { sandalyeler.forEach((s, i) => { if (!s.sabit) m.setMatrixAt(i, KM.makeRotationY(s.y).setPosition(s.x, 0.2, s.z)); }); m.instanceMatrix.needsUpdate = true; }
  const o = tekne.userData.oturak ??= avOturagi(tekne); sandalyeler.slice(TASINAN).forEach((s, i) => o.setMatrixAt(i, KM.makeRotationY(s.y).setPosition(s.x, 0.2, s.z))); o.instanceMatrix.needsUpdate = true;
}
// kıçtaki av oturağı: ayağı platforma vidalı, döner; lacivert minder, tahta kolçak, sırtlık. Önü -z, tabanı 0
function avOturagi(tekne) {
  const l = [], R = new THREE.Color();
  const ek = (g, renk, x, y, z, rx = 0) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); if (rx) g.rotateX(rx); g.translate(x, y, z); R.set(renk); const n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) R.toArray(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); l.push(g); };
  const yastik = (w, h, d, k = 0.03) => { const s = new THREE.Shape(), a = w / 2 - k, b = d / 2 - k; s.moveTo(-a, -b - k); s.lineTo(a, -b - k); s.quadraticCurveTo(a + k, -b - k, a + k, -b); s.lineTo(a + k, b); s.quadraticCurveTo(a + k, b + k, a, b + k); s.lineTo(-a, b + k); s.quadraticCurveTo(-a - k, b + k, -a - k, b); s.lineTo(-a - k, -b); s.quadraticCurveTo(-a - k, -b - k, -a, -b - k); return new THREE.ExtrudeGeometry(s, { depth: h - 0.03, bevelSize: 0.012, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 4 }).rotateX(-Math.PI / 2).translate(0, -(h - 0.03) / 2, 0); };
  ek(new THREE.CylinderGeometry(0.15, 0.16, 0.022, 20), '#c4cad0', 0, 0.011, 0);
  ek(new THREE.CylinderGeometry(0.036, 0.042, 0.32, 14), '#d5dade', 0, 0.17, 0);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; ek(new THREE.CylinderGeometry(0.011, 0.011, 0.01, 6), '#8b9298', Math.cos(a) * 0.12, 0.026, Math.sin(a) * 0.12); }
  ek(yastik(0.46, 0.05, 0.42), '#8a5a30', 0, 0.345, 0);
  ek(yastik(0.43, 0.075, 0.39, 0.06), '#1d3a66', 0, 0.4, 0);
  ek(yastik(0.45, 0.04, 0.4), '#8a5a30', 0, 0.62, 0.235, Math.PI / 2 - 0.16);
  ek(yastik(0.41, 0.07, 0.35, 0.06), '#1d3a66', 0, 0.625, 0.198, Math.PI / 2 - 0.16);
  ek(new THREE.BoxGeometry(0.41, 0.022, 0.006), '#f1f1ec', 0, 0.71, 0.171, -0.16);
  for (const a of [-1, 1]) { ek(yastik(0.055, 0.03, 0.34, 0.02), '#8a5a30', a * 0.25, 0.565, 0.02); ek(new THREE.CylinderGeometry(0.013, 0.013, 0.22, 8), '#d5dade', a * 0.25, 0.45, -0.1); ek(new THREE.CylinderGeometry(0.013, 0.013, 0.22, 8), '#d5dade', a * 0.25, 0.45, 0.13); }
  const m = new THREE.InstancedMesh(mergeGeometries(l), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }), sandalyeler.length - TASINAN);
  m.castShadow = m.receiveShadow = true; m.name = 'avoturagi'; m.frustumCulled = false; tekne.add(m); return m;
}

// Blender teknesi: yüklenince kodla çizilen eski tekne kalkar. Yüklenemezse eskisi kalır, oyun durmaz.
async function tekneModeli(tekne) {
  const eski = [...tekne.children], { scene } = await new GLTFLoader().loadAsync('./model/tekne.glb');
  const puruz = dokulu(256, (c, b) => { c.fillStyle = '#fff'; c.fillRect(0, 0, b, b); for (let i = 0; i < 160; i++) { c.fillStyle = 'rgba(90,100,105,' + rastgele(0.003, 0.01) + ')'; const r = rastgele(3, 26); c.beginPath(); c.arc(rastgele(0, b), rastgele(0, b), r, 0, 7); c.fill(); } }, 0.5);
  const damar = (tonlar, dilim, derz) => (c, b) => {
    for (let i = 0; i < dilim; i++) {
      const x = i * b / dilim, w = b / dilim;
      c.fillStyle = tonlar[i % tonlar.length]; c.fillRect(x, 0, w, b);
      for (let j = 0; j < 46; j++) { const u = x + rastgele(1, w - 1); c.strokeStyle = 'rgba(' + (Math.random() < 0.6 ? '60,34,14,' : '255,226,180,') + rastgele(0.04, 0.16) + ')'; c.beginPath(); c.moveTo(u, 0); c.bezierCurveTo(u + rastgele(-3, 3), b * 0.33, u + rastgele(-3, 3), b * 0.66, u, b); c.stroke(); }
      if (derz) { c.fillStyle = 'rgba(28,22,18,.85)'; c.fillRect(x, 0, Math.max(2, b / 170), b); }
    }
  };
  const guverte = dokulu(1024, damar(['#c9a47a', '#c29a6d', '#cfab82', '#bd9467', '#c7a075', '#d0ad86', '#c09769', '#caa57c'], 8, true), 1), cila = dokulu(512, damar(['#a9683a', '#a05f33'], 2, false), 2);
  const koltuk = scene.getObjectByName('sandalye'), kalkan = new Set();
  scene.traverse((m) => {
    if (!m.isMesh) return;
    const a = m.material.name, k = m.material;
    m.receiveShadow = true; m.castShadow = a !== 'cam' && a !== 'ekran';
    { const p = m.geometry.attributes.position; if (m !== koltuk && !kalkan.has(p)) { kalkan.add(p); kamaraKaldir(p); m.geometry.computeBoundingSphere(); m.geometry.computeBoundingBox(); } }
    if (a !== 'ahsap') { // masadaki kesme tahtası ve bıçak yem kutularının yerindeydi: köşeleri masanın altında tek noktaya toplanır, çizilmez
      const p = m.geometry.attributes.position; let say = 0;
      for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.8495 && p.getY(i) < 0.9 && Math.abs(p.getX(i)) < 0.33 && p.getZ(i) > 1.06 && p.getZ(i) < 1.34 && false) { p.setXYZ(i, 0, 0.82, 1.2); say++; }
      if (say) p.needsUpdate = true;
    }
    if (a === 'guverte') { // güverte ortadan bordalara doğru çok hafif eğimli: su kenara, tahliye deliklerine akar
      const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) if (Math.abs(p.getY(i) - 0.2) < 0.004) p.setY(i, 0.2 + guverteKot(p.getX(i), p.getZ(i))); p.needsUpdate = true; m.geometry.computeVertexNormals(); }
    if (a === 'guverte') { k.map = guverte; k.color.setHex(0xffffff); k.roughness = 0.72; }
    if (a === 'ahsap') { k.map = cila; k.color.setHex(0xffffff); k.roughness = 0.38; }
    if (a === 'beyaz' || a === 'lacivert' || a === 'zehir') k.map = puruz;
    if (a === 'beyaz') k.roughness = 0.34;
    if (a === 'cam') { m.material = new THREE.MeshPhysicalMaterial({ name: 'cam', color: 0xb9d6de, transparent: true, opacity: 0.16, roughness: 0.04, metalness: 0, depthWrite: false, side: THREE.DoubleSide }); }
    if (a === 'ekran') { k.emissive = new THREE.Color(0x1d6f8c); k.emissiveIntensity = 1.4; }
  });
  // iki bordada ad: gövde eğrisini izler
  const yazi = document.createElement('canvas'); yazi.width = 1024; yazi.height = 96;
  const c = yazi.getContext('2d'); c.fillStyle = '#14294a'; c.font = 'bold 76px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const doku = new THREE.CanvasTexture(yazi); scene.userData.adYaz = (ad) => { c.clearRect(0, 0, 1024, 96); c.fillText(ad, 512, 52, 990); doku.needsUpdate = true; }; scene.userData.adYaz('OSMAN KAPTAN'); doku.colorSpace = THREE.SRGBColorSpace; doku.anisotropy = 8;
  const adMat = new THREE.MeshStandardMaterial({ map: doku, transparent: true, roughness: 0.5, side: THREE.DoubleSide });
  for (const yon of [-1, 1]) {
    const g = new THREE.PlaneGeometry(1, 1, 24, 6), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const z = 3.4 + (yon < 0 ? p.getX(i) : -p.getX(i)) * 2.9, y = 0.28 + p.getY(i) * 0.27; p.setXYZ(i, yon * (kesitS((z - BAS) / (KIC - BAS), y) + 0.007), y, z); }
    g.computeVertexNormals(); scene.add(new THREE.Mesh(g, adMat));
  }
  // kıçta dalgalanan bayrak
  const bt = document.createElement('canvas'); bt.width = 384; bt.height = 256;
  const b = bt.getContext('2d'); b.fillStyle = '#e30a17'; b.fillRect(0, 0, 384, 256); b.fillStyle = '#fff'; b.beginPath(); b.arc(128, 128, 64, 0, 7); b.fill();
  b.fillStyle = '#e30a17'; b.beginPath(); b.arc(144, 128, 51, 0, 7); b.fill(); b.fillStyle = '#fff'; b.beginPath();
  for (let i = 0; i < 10; i++) { const r2 = i % 2 ? 12.2 : 32, a = Math.PI + i * Math.PI / 5; b.lineTo(213 + Math.cos(a) * r2, 128 + Math.sin(a) * r2); } b.fill();
  const bd = new THREE.CanvasTexture(bt); bd.colorSpace = THREE.SRGBColorSpace;
  const bg = new THREE.PlaneGeometry(0.72, 0.48, 14, 4).translate(0.36, 0, 0), bayrak = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ map: bd, side: THREE.DoubleSide, roughness: 0.8 }));
  bayrak.position.set(-1.62, 5.65, 1.86); bayrak.rotation.y = -Math.PI / 2; bayrak.castShadow = true; tekne.userData.bayrakRenk = bayrak.material.color;
  const ilk = Float32Array.from(bg.attributes.position.array);
  tekne.userData.bayrak = (t) => { const a = bg.attributes.position, g = 0.35 + ruzgar.g; for (let i = 0; i < a.count; i++) { const x = ilk[i * 3]; a.setXYZ(i, x * (0.97 - 0.05 * g), ilk[i * 3 + 1] - x * x * 0.12 / (0.4 + g), Math.sin(x * 9 - t * (5 + g * 5)) * 0.07 * x / 0.72); } a.needsUpdate = true; bg.computeVertexNormals(); };
  scene.add(bayrak);
  for (const e of eski) { tekne.remove(e); e.geometry?.dispose(); }
  if (koltuk) { const m = new THREE.InstancedMesh(koltuk.geometry, koltuk.material, TASINAN); koltuk.removeFromParent(); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); tekne.userData.koltuk = [m]; koltukCiz(tekne, true); }
  capaBagla(scene);
  tekne.add(scene);
}

export function dunyaKur(sahne, cizici, kamera) {
  let vakit = vakitAdi(), gunSaat = oyunSaati(); gunHesapla(gunSaat);
  const havaU = { kap: { value: 0 }, orta: { value: 0.5 }, sisG: { value: 0 }, sisR: { value: new THREE.Color() } }; let hava = { bulut: 0, yagmur: 0, sis: 0 }; // bulut arttıkça gök kendi parlaklığında griye döner
  const gokB = gokYap(ZAYIF ? 768 : 1280, havaU); gokB.ver();
  const gok = new THREE.Mesh(new THREE.SphereGeometry(3500, 48, 32), gokB.malzeme);
  { const u = gok.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, Math.max(0.002, (u.getY(i) - 0.5) * 2)); } // doku yalnız üst yarıküre
  const gokSahne = new THREE.Scene();
  gokSahne.add(gok);
  const pmrem = new THREE.PMREMGenerator(cizici);
  let cevreIsik = pmrem.fromScene(gokSahne, 0, 1, 5000);
  sahne.environment = cevreIsik.texture;
  sahne.environmentIntensity = V.cevre;
  sahne.add(gok);
  // güneş ya da ay yuvarlağı ve yıldızlar: gökle birlikte döner
  const disk = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ transparent: true, fog: false, toneMapped: false, depthWrite: false }));
  const ay = new THREE.Mesh(disk.geometry, disk.material.clone()); disk.material.color.setHex(0xffe2a8); ay.material.color.setHex(0xf4f6ff); disk.scale.setScalar(88); ay.scale.setScalar(62);
  const yg = new THREE.BufferGeometry(), yk = [], yr = [];
  for (let i = 0; i < 900; i++) { const a = Math.random() * 6.283, y = 0.05 + Math.random() * 0.95, c = Math.sqrt(1 - y * y), p = 0.25 + Math.random() ** 3 * 0.75; yk.push(Math.cos(a) * c * 3300, y * 3300, Math.sin(a) * c * 3300); yr.push(p, p, p * 1.05); }
  yg.setAttribute('position', new THREE.Float32BufferAttribute(yk, 3)); yg.setAttribute('color', new THREE.Float32BufferAttribute(yr, 3));
  const yildiz = new THREE.Points(yg, new THREE.PointsMaterial({ map: yuvarlak(), size: 2.6, sizeAttenuation: false, vertexColors: true, fog: false, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  gok.add(disk, ay, yildiz); ay.renderOrder = -1; gok.renderOrder = 6; /* en son: önünde bir şey olan yer hiç boyanmaz */ yildiz.renderOrder = -2; disk.renderOrder = -1;
  sahne.fog = new THREE.Fog(V.sis.clone(), 220, 1600);
  const isik = new THREE.DirectionalLight(V.isik, V.guc);
  isik.position.copy(gunes).multiplyScalar(100);
  { // tekne üstünde gerçek gölge; açık olup olmadığı ve boyu grafik seviyesinden
    cizici.shadowMap.enabled = true; cizici.shadowMap.autoUpdate = false; /* gölge 4 karede bir yenilenir */ cizici.shadowMap.type = THREE.PCFSoftShadowMap;
    isik.castShadow = grafik.d.golge > 0; isik.shadow.mapSize.setScalar(grafik.d.golge || 512); isik.shadow.bias = -0.0004; isik.shadow.normalBias = 0.025;
    Object.assign(isik.shadow.camera, { left: -10.5, right: 10.5, top: 7, bottom: -7, near: 70, far: 130 });
  }
  const gokIsik = new THREE.HemisphereLight(V.gokR, V.yerR, 1);
  const fener = new THREE.PointLight(0xffd9a0, 0, 16, 1.6); fener.position.set(0, 2.25 + YUKSEK, -1.9); fener.visible = V.g > 0.3; // gece kamaranın arkasında güverte lambası
  sahne.add(isik, gokIsik);

  const su = new Water(suAgi(), {
    textureWidth: 384, textureHeight: 384, waterNormals: suNormali(),
    sunDirection: gunes.clone(), sunColor: V.gunesSu, waterColor: V.su,
    distortionScale: 1.5, fog: true,
  });
  su.rotation.x = -Math.PI / 2;
  su.material.uniforms.size.value = 11;
  // yakında suyun kendi rengi, ufka doğru ayna: deniz suyunun gerçek yansıtma eğrisine yakın
  su.material.fragmentShader = su.material.fragmentShader.replace('float rf0 = 0.3;', 'float rf0 = 0.05;')
    // en hafif seviyede ayna çizilmez: yansıyan yöne göre gök rengi
    .replace('void main() {', 'uniform float duz, aynaG; uniform vec3 duzA, duzB, aynaR;\nvoid main() {')
    // dalgalı deniz ufka doğru tam ayna olmaz: yansıma kısılır, sabit beyaz pus kalkar
    // yakın suda ince parlak çizginin (direk, misina, yağmur) yansıması kapalı baloncuklara bükülüyordu: gerçek sudaki gibi yakında yumuşar, uzakta keskin kalır
    .replace('mirrorCoord.xy / mirrorCoord.w + distortion )', 'mirrorCoord.xy / mirrorCoord.w + distortion, 3.6 * smoothstep(70., 6., distance) )')
    .replace('( 1.0 - rf0 ) * pow(', '( aynaG - rf0 ) * pow(').replace('vec3( 0.1 ) + reflectionSample * 0.9', 'reflectionSample * aynaR')
    .replace(/vec3 reflectionSample = vec3\([^;]*;/, (m) => m + ' if (duz > 0.5) reflectionSample = mix(duzA, duzB, clamp(reflect(-eyeDirection, surfaceNormal).y * 1.1 + 0.42, 0.0, 1.0)) * (0.62 + 0.38 * smoothstep(8.0, 90.0, distance));');
  // suya giren güneş ışığı renksiz eklenince yakın su gri-kahve leke oluyordu: su kırmızıyı yutar, geriye mavi-yeşil döner
  su.material.fragmentShader = su.material.fragmentShader.replace('sunColor * diffuseLight * 0.3', 'sunColor * diffuseLight * vec3( 0.022, 0.15, 0.2 )');
  Object.assign(su.material.uniforms, { duz: { value: 0 }, duzA: { value: new THREE.Color() }, duzB: { value: new THREE.Color() }, aynaG: { value: 0.75 }, aynaR: { value: new THREE.Color(0.7, 0.8, 0.84) } });
  if (!su.material.fragmentShader.includes('smoothstep(70.') || !su.material.fragmentShader.includes('* aynaR') || !su.material.fragmentShader.includes('aynaG - rf0') || !su.material.fragmentShader.includes('0.022, 0.15')) console.warn('su: ayna ayarı eşleşmedi');
  const iz = izKur(cizici), serpinti = serpintiKur(sahne), suU = su.material.uniforms;
  suBagla(su.material, iz.doku); su.frustumCulled = false; su.renderOrder = 5; // tekneden sonra: arkada kalan su hesaplanmaz
  sahne.add(su);
  const yansit = su.onBeforeRender, sonBak = [0, 0, 0];
  let kareNo = 0, ayna = null;
  const yansiBoy = () => { const n = grafik.d.yansima; if (ayna && n && ayna.width !== n) ayna.setSize(n, n); };
  su.onBeforeRender = (r, s, k) => {
    const { yansima, yansimaKare } = grafik.d;
    if (!yansima) { su.material.uniforms.eye.value.setFromMatrixPosition(k.matrixWorld); return; }
    // bakış hızlı dönerse eski yansıma ekranın kenarında çizgi bırakır: o karede yenilenir
    const m = k.matrixWorld.elements, dondu = m[8] * sonBak[0] + m[9] * sonBak[1] + m[10] * sonBak[2] < 0.9985;
    if (kareNo++ % yansimaKare && !dondu) return;
    sonBak[0] = m[8]; sonBak[1] = m[9]; sonBak[2] = m[10];
    const asil = r.setRenderTarget;
    if (!ayna) r.setRenderTarget = function (h, ...a) { if (h && !ayna) { ayna = h; h.texture.generateMipmaps = true; h.texture.minFilter = THREE.LinearMipmapLinearFilter; yansiBoy(); } return asil.call(r, h, ...a); }; // Water hedefini dışarı vermiyor
    tekne.visible = false; // tekne yansıması suda leke gibi görünüyor
    const l = cevre?.userData.lamba?.material; // ev ışığı küçük aynada kocaman leke olmasın
    if (l) { l.size = 1; l.color.setHex(0x3a2c14); }
    yansit.call(su, r, s, k);
    if (l) { l.size = 3.2; l.color.setHex(0xffc766); }
    r.setRenderTarget = asil;
    tekne.visible = true;
  };

  const zerreN = 420, zerre = new Float32Array(zerreN * 3);
  const kiyi = kiyiKur({ sahne, ada, isikNoktalari, sadelestir }), filo = filoKur({ sahne, isikNoktalari }); let pasarel = null;
  let cevre = null, cevreId = null, cevreAda = 0, sonYer = { x: 0, z: 0, h: 0 };
  function cevreKur(id) {
    cevreId = id; cevreAda = grafik.d.ada;
    if (cevre) {
      sahne.remove(cevre); cevre.userData.ciftlik?.birak();
      cevre.traverse((m) => { m.geometry?.dispose(); m.material?.dispose(); });
    }
    cevre = cevreYap(id); birlestir(cevre, { bolge: grafik.d.ada > 0.5 ? 90 : 240 }); cevre.add(cevre.userData.yapilar.canli);
    if (grafik.d.ada > 0.4) cevre.traverse((n) => { if (n.isMesh && n.material.isMeshLambertMaterial) yamacDokusu(n.material); });
    if (ciftlikli(id)) { const c = cevre.userData.ciftlik = ciftlikKur(KAFES, isikNoktalari); cevre.add(c.kok); }
    cevre.userData.engel.push(...iskeleEngeli(id)); kiyi.mera(id); filo.kur(id, MERALAR[id], cevre.userData.engel);
    sahne.add(cevre); if (cevre.userData.lamba) cevre.userData.lamba.visible = V.g > 0.3;
    sadelestir(cevre);
    kaydir(sonYer);
  }
  // çiftlik ve sığ kıyı martı toplar, açık denizde seyrektir
  const payHesap = (id) => { const m = MERALAR[id]; return !m ? 0.6 : m.noktalar.some((n) => n.ciftlik) ? 1 : m.derin < 15 ? 0.85 : m.derin < 30 ? 0.7 : 0.4; };
  function meraSec(id) { meraPay = payHesap(id); sonYer = { x: 0, z: 0, h: 0 }; iz.sil(); if (cevre && cevreId === id && cevreAda === grafik.d.ada) kaydir(sonYer); else cevreKur(id); } // aynı mera yeniden kurulmaz
  // hafif seviyelerde parlaklık ve gök yansıması hesaplanmaz; asıl malzeme saklanır, seviye yükselince geri gelir
  function sadelestir(kok) {
    const sade = grafik.d.sadeMalzeme;
    kok.traverse((n) => {
      if (!n.isMesh) return;
      const asil = n.userData.asil ?? n.material;
      if (!asil.isMeshStandardMaterial) return;
      if (!sade) { if (n.userData.asil) { n.material = asil; n.userData.asil = null; } return; }
      if (n.userData.asil) return;
      asil.userData.sade ??= new THREE.MeshLambertMaterial({ map: asil.map, vertexColors: asil.vertexColors, transparent: asil.transparent, opacity: asil.opacity, side: asil.side, depthWrite: asil.depthWrite, alphaTest: asil.alphaTest, wireframe: asil.wireframe, emissive: asil.emissive, emissiveIntensity: asil.emissiveIntensity });
      asil.userData.sade.color = asil.color; // aynı renk nesnesi: oyun rengi değiştirince ikisi birden değişir
      n.userData.asil = asil; n.material = asil.userData.sade;
    });
  }
  // hafif seviyelerde teknenin düz renkli parçaları tek ağda çizilir; güverte, ahşap, cam ve ekran ayrı kalır
  const tekneBirles = () => duzBirles(tekne.getObjectByName('tekne'), grafik.d.sadeMalzeme, ['cam', 'ekran', 'guverte', 'ahsap']);
  // gölge alanı dardır: karada yürüyenin çevresine taşınır
  const golgeM = { x: 0, z: 0 }, isikYon = new THREE.Vector3(0, 100, 0); sahne.add(isik.target);
  function golgeYer(x, z, zorla) {
    if (!zorla && Math.hypot(x - golgeM.x, z - golgeM.z) < 1.5) return;
    golgeM.x = x; golgeM.z = z; isik.target.position.set(x, 0, z); isik.position.copy(isikYon).add(isik.target.position); if (!zorla) cizici.shadowMap.needsUpdate = true;
  }
  // tekne (kamera) hep ortada kalır ve dönmez: dünya, güneş ve bulutlar ters yöne kayıp döner
  function kaydir(t) {
    // suyun üstündeki halka, damla ve köpük taneleri dünyada yerinde kalır
    const dX = t.x - sonYer.x, dZ = t.z - sonYer.z, dh = t.h - sonYer.h;
    if (Math.abs(dX) + Math.abs(dZ) < 15 && (dX || dZ || dh)) {
      const f = tasiyici(sonYer, dX, dZ, dh);
      sicrama.kay(f);
      for (let i = 0; i < zerreN * 3; i += 3) [zerre[i], zerre[i + 2]] = f(zerre[i], zerre[i + 2]);
    }
    sonYer = { x: t.x, z: t.z, h: t.h }; yerAl(t); suU.tkn.value.set(t.x, t.z, t.h);
    const [x, z] = don(-t.x, -t.z, -t.h);
    cevre.position.set(x, 0, z); cevre.rotation.y = -t.h; kiyi.kaydir(t); filo.kaydir(t);
    const [gx, gz] = don(gunes.x, gunes.z, -t.h);
    isikYon.set(gx, gunes.y, gz).multiplyScalar(100); golgeYer(golgeM.x, golgeM.z, true);
    su.material.uniforms.sunDirection.value.set(gx, gunes.y, gz);
    gok.rotation.y = -t.h; sahne.environmentRotation.y = -t.h; // güneş ve bulut birlikte döner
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

  // çarpan yer: gövdenin hangi boyu, hangi bordası
  function carpmaYeri(t) {
    let en = { pay: -Infinity, z: 0, yon: 1 };
    for (let z = BAS; z <= KIC + 0.01; z += 0.5) { const [X, Z] = dunyaya(t, 0, z), w = genislik(z); for (const [ex, ez, r] of cevre.userData.engel) { const pay = r + w - Math.hypot(X - ex, Z - ez); if (pay > en.pay) en = { pay, z, yon: don(ex - t.x, ez - t.z, -t.h)[0] < 0 ? -1 : 1 }; } }
    return en;
  }

  // martılar: sayıları saate, güne, kıyıya yakınlığa ve sudaki yeme göre değişir. Gün ve saat ortak olduğundan herkeste yaklaşık aynıdır.
  const karma = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  let martiSayi = 0, martiBak = 0, otusBekle = rastgele(8, 25), otus = null, meraPay = 0.6;
  function martiKalabalik() {
    const s = oyunSaati(), g = oyunGunu(), dilim = Math.floor(s / 1.5), kes = s / 1.5 - dilim;
    const isik = Math.min(1, Math.max(0, s - 5), Math.max(0, 21 - s)); // gece uyurlar
    const zaman = isik * (0.45 + 0.55 * Math.max(Math.exp(-(((s - 7) / 2) ** 2)), Math.exp(-(((s - 18.5) / 2) ** 2))));
    const gun = 0.25 + 1.05 * karma(g), dalga = 0.35 + 0.8 * (karma(g * 16 + dilim) * (1 - kes) + karma(g * 16 + dilim + 1) * kes);
    const yem = hedef ? isik * (hedef.gez ? 0.3 : 0.35 + 0.4 * meraPay) : 0; // balık ya da yem gören martı her yerden gelir
    return Math.round(Math.min(1, Math.max(zaman * gun * dalga * meraPay, yem)) * grafik.d.marti);
  }
  const martilar = Array.from({ length: 16 }, (_, i) => {
    const kus = martiYap();
    kus.scale.setScalar(rastgele(0.85, 1.15));
    kus.position.set(rastgele(-30, 30), rastgele(8, 20), rastgele(-50, -10));
    kus.visible = false; sahne.add(kus);
    return { kus, faz: i * 1.7, r: rastgele(14, 55), h: rastgele(6, 22), hiz: rastgele(0.09, 0.17), dalis: rastgele(1, 5), suda: false };
  });
  let hedef = null;

  const tekne = tekneYap(); let konsol = () => {};
  let golgeNo = 0;
  const model = tekneModeli(tekne).catch((h) => console.warn('tekne modeli yüklenemedi, eski tekne kullanılıyor', h)); // konsol ekranı modelden sonra: model eski parçaları söker
  let donat = null, alt = null, susS = [0, 0, 0];
  model.then(() => { konsol = konsolKur(tekne, DUMEN.z); try { alt = altKat(tekne); donat = donatKur(tekne); donat.sus(susS); { const t = telsizYap(); t.position.set(0.4, 2.44, -5.9); t.rotation.set(0.3, -0.25, 0, 'YXZ'); tekne.add(t); } donat.vakit(lambaAcik ? 'gece' : 'gunduz'); if (grafik.d.sadeMalzeme) sadelestir(tekne); tekneBirles(); } catch (h) { console.warn('donanım kurulamadı', h); } });
  const yemKutusu = yemKutusuKur(tekne), malzeme = malzemeKur(tekne);
  const insanlar = murettebat(tekne, engeller, true);
  sahne.add(tekne);
  // su damlaları ve halkalar
  const sicrama = sicramaKur(sahne), sicrat = (x, z, g) => { sicrama.sicrat(x, z, g); isil?.(x, z, g); }, halkaEkle = sicrama.halka;

  for (let i = 0; i < zerreN; i++) zerre.set([rastgele(-22, 22), 0.03, rastgele(-22, 22)], i * 3);
  const zerreGeo = new THREE.BufferGeometry(); zerreGeo.setAttribute('position', new THREE.BufferAttribute(zerre, 3));
  const zerreler = new THREE.Points(zerreGeo, new THREE.PointsMaterial({ map: yuvarlak(), color: 0xdfeef2, size: 0.045, transparent: true, opacity: 0.5, depthWrite: false }));
  zerreler.material.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 6.0);\n#include <logdepthbuf_vertex>'); }; // dibine gelen tane büyüyüp leke olmasın
  zerreler.frustumCulled = false; sahne.add(zerreler);

  const ayrintiBak = uzakAyrinti(kamera), toplu = topluKur(tekne);
  function guncelle(dt, t, akinti = 0, demir = false) {
    gunAkisi(dt); ayrintiBak([cevre, kiyi.kok]);
    cevre?.userData.yapilar?.guncelle(t, { gunduz: vakit !== 'gece', yagmur: hava.yagmur, ruzgar: ruzgar.g, kacin: [sonYer, ...filo.liste] });
    cevre?.userData.ciftlik?.guncelle(t, sonYer, seyir.visible);
    { const f = cevre?.userData.fener; // deniz feneri: 8 saniyede iki kez çakar
      if (f && (f.visible = seyir.visible)) { const s = t % 8, c = (a) => Math.max(0, 1 - Math.abs(s - a) / 0.35); f.material.opacity = 0.12 + 0.88 * Math.max(c(1), c(2.4)); } }
    const [ax, az] = don(1, 0, -sonYer.h), surat = 0.03 + akinti * 0.4; // akıntı dünyada doğuya akar
    suU.time.value += dt * (0.5 + ruzgar.g * 0.35); suU.dz.value = t; suU.kabar.value = deniz.g; suU.ruz.value = ruzgar.g;
    suU.demir.value += ((demir ? 1 : 0) - suU.demir.value) * Math.min(1, dt * 0.4); suU.akT.value += dt * surat; suU.akG.value = Math.min(1, akinti * 1.6); suU.ayr.value = grafik.kat > 2 ? 1 : 0;
    iz.olc(dt, t); suU.tekHiz.value = Math.max(0, iz.hiz); suU.izGuc.value = iz.ciz(t); serpinti(dt, iz.hiz, Math.min(1, grafik.kat / 6));
    if (zerreler.visible) for (let i = 0; i < grafik.d.zerre; i++) {
      let x = zerre[i * 3] + ax * surat * dt, z = zerre[i * 3 + 2] + az * surat * dt;
      // görüş alanı dışına çıkan tane karşı kenardan girer
      if (x > 22) x -= 44; else if (x < -22) x += 44;
      if (z > 22) z -= 44; else if (z < -22) z += 44;
      zerre[i * 3] = x; zerre[i * 3 + 2] = z;
      zerre[i * 3 + 1] = Math.abs(x) < EN - 0.3 && z > BAS && z < KIC ? -1 : dalgaY(x, z, t) + 0.02;
    }
    zerreGeo.attributes.position.needsUpdate = true;
    suU.slm.value.set(salinim.y, salinim.rx, salinim.rz); tekne.position.y = salinim.y; tekne.rotation.z = salinim.rz; tekne.rotation.x = salinim.rx;
    golgeNo++;
    if (grafik.d.golge && golgeNo % grafik.d.golgeKare === 0) cizici.shadowMap.needsUpdate = true;
    if (golgeNo % 30 === 1 && grafik.d.sadeMalzeme) sadelestir(tekne); // sonradan yüklenen model de sadeleşir
    // yeni gelen parçalar görüş dışındayken bir kez çizilir: ilk dönüşte takılma olmasın
    if (golgeNo % 30 === 0) tekne.traverse((n) => { if (!n.isMesh) return; if (!n.userData.isindi) { n.userData.isindi = 1; n.userData.kes = n.frustumCulled; n.frustumCulled = false; } else if (n.userData.isindi === 1) { n.userData.isindi = 2; n.frustumCulled = n.userData.kes; } });
    (pasarel ??= pasarelKur(tekne)).guncelle(t); koltukCiz(tekne); tekne.userData.bayrak?.(t); donat?.guncelle(t, ruzgar.g, [salinim.rz, salinim.rx]); if (golgeNo % grafik.d.insanKare === 0) { insanlar.guncelle(t); kiyi.guncelle(t); } filoEkran.boy = cizici.domElement.height; filo.guncelle(t);
    if ((martiBak -= dt) < 0) { martiBak = 3; const n = martiKalabalik(); martiSayi += Math.sign(n - martiSayi); } // birer birer gelir, birer birer gider
    martilar.forEach((k, i) => {
      const kal = i < martiSayi;
      if (!k.kus.visible) { if (!kal) return; const a = k.faz + t; k.kus.position.set(Math.cos(a) * 170, rastgele(14, 26), Math.sin(a) * 170); k.kus.visible = true; }
      else if (!kal && Math.hypot(k.kus.position.x, k.kus.position.z) > 165) { k.kus.visible = false; return; }
      const gez = kal && hedef?.gez && i < 4; // yüzeye yakın sürünün üstünde yüksekten döner: uzaktan sürünün yerini gösterir
      const av = kal && hedef && !hedef.gez && i < 8; // kaynama ya da yem varsa üstünde döner, sırayla dalar
      const a = t * k.hiz * (av ? 5 : gez ? 3 : 1) * (i % 3 ? 1 : -1) + k.faz;
      const r = !kal ? 190 : av ? 1.5 + (i % 4) * 1.3 : gez ? 5 + i * 1.6 : k.r;
      let h = !kal ? 24 : av ? 3 + (i % 3) * 1.6 + Math.sin(t + k.faz) : gez ? 8 + i * 1.7 + Math.sin(a * 2 + k.faz) : k.h + Math.sin(a * 3 + k.faz);
      let pike = 0;
      if (av) {
        k.dalis -= dt;
        if (k.dalis < 0) { pike = 1; h = 0.05; }
        if (k.dalis < -1.3) { k.dalis = rastgele(2, 7); k.suda = false; }
      }
      const p = k.kus.position;
      const hx = (av || gez ? hedef.x : 0) + Math.cos(a) * r, hz = (av || gez ? hedef.z : 0) + Math.sin(a) * r;
      const y = Math.min(1, dt * 1.1), ox = p.x, oy = p.y, oz = p.z;
      const uz = Math.hypot(hx - p.x, hz - p.z), adim = Math.min(uz * y, 13 * dt) / (uz || 1); // en çok saniyede 13 m uçar
      p.x += (hx - p.x) * adim;
      p.y += (h - p.y) * Math.min(1, dt * (pike ? 3.5 : 1.1));
      p.z += (hz - p.z) * adim;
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
    // yalnız görünen martı öter; çoğu zaman uzun sessizlik olur, yem başında sıklaşır
    if ((otusBekle -= dt) < 0) {
      const l = martilar.filter((k) => k.kus.visible), k = l[Math.floor(Math.random() * l.length)], av = !!hedef && !hedef.gez && l.length > 1;
      otusBekle = av ? rastgele(3, 9) : rastgele(18, 70) / (0.6 + l.length * 0.12);
      if (k) otus?.(k.kus.position, av);
    }
    sicrama.sinir = grafik.kat > 5 ? 12 : grafik.kat > 2 ? 8 : 4; sicrama.guncelle(dt, t); sicrama.halkaVer(suU);
  }
  tekne.add(fener);
  // seyir ışıkları: iskele kırmızı, sancak yeşil, direk tepesi beyaz (dünya koordinatı değil, tekneye bağlı)
  const seyir = isikNoktalari([[-0.33, 5.02, -5.9, 0xff2a1c], [0.33, 5.02, -5.9, 0x1cff7a], [0, 5.52, -5.9, 0xfff4dc]], 0.9); tekne.add(seyir);
  // saatin ışığını sahneye uygular: her değer sürekli akar, lambalar alacada yanar
  let lambaAcik = null, feneriHazirla = false;
  // lambalı ve lambasız gölgeleyiciler önceden, birkaç malzemelik parçalarla derlenir: akşam lambalar yanarken oyun takılmaz
  let isitNo = 0, isitEk = () => [], ekListe = null;
  const aynaHedef = new THREE.WebGLRenderTarget(1, 1), tekneMi = (n) => { for (let o = n; o; o = o.parent) if (o === tekne) return true; return false; };
  // olta, takım ve balık ilk kullanıldığında ekranı bekletmesin. Su aynası ayrı program ister; ayna çizilirken tekne ve lambası gizlidir
  const ekler = () => { const l = []; for (const k of (ekListe ??= isitEk())) k.traverse((n) => { if (n.material) l.push(n); }); return l; };
  function derle1(n, lamba, ayna) {
    const eski = fener.visible, h = cizici.getRenderTarget();
    fener.visible = !ayna && lamba;
    try { cizici.setRenderTarget(ayna ? aynaHedef : null); cizici.compile({ traverse: (f) => f(n), traverseVisible: () => {} }, kamera, sahne); return true; } catch { return false; } finally { fener.visible = eski; cizici.setRenderTarget(h); }
  }
  // tekneye binerken: perde açıkken derlenir, oyunda beklenmez
  function binerken() {
    if (!kamera) return Promise.resolve();
    const bekle = cizici.compile(sahne, kamera); for (const ayna of grafik.d.yansima ? [false, true] : [false]) { for (const n of ekler()) derle1(n, !!lambaAcik, ayna); if (ayna) sahne.traverse((n) => { if (n.material && n !== su && (n.isMesh || n.isLine || n.isPoints) && !tekneMi(n)) derle1(n, false, true); }); }
    // three'nin compileAsync'i beklerken silinen malzemede hata verip hiç bitmiyordu
    return new Promise((bitti) => { const bak = () => { for (const m of bekle) if (cizici.properties.get(m).currentProgram?.isReady() !== false) bekle.delete(m); if (bekle.size) setTimeout(bak, 15); else bitti(); }; bak(); });
  }
  // bitti verilirse perde kapalıdır: oyun oynanmadığı için hızlı, çok program birden derlenir
  let isindiMi = false, perdeBitti = () => {};
  function isit(bekle, bitti) {
    const no = ++isitNo; let cok = bitti ? 6 : 2, dilim = bitti ? 24 : 4; perdeBitti = () => { cok = 2; dilim = 4; const b = bitti; bitti = null; b?.(); };
    setTimeout(() => {
      if (no !== isitNo || !kamera) return bitti?.();
      const l = [], g = new Set();
      sahne.traverse((n) => { if (!n.material || !(n.isMesh || n.isPoints || n.isLine || n.isSprite)) return; const k = [].concat(n.material); if (k.every((m) => g.has(m) && !n.isInstancedMesh && !n.isSkinnedMesh)) return; k.forEach((m) => g.add(m)); l.push(n); });
      const onde = ekler(), aynali = grafik.d.yansima ? [...onde, ...l.filter((n) => n !== su && !tekneMi(n))] : [];
      // aynı anda en çok iki program derlenir: hepsi birden verilince işlemcinin bütün çekirdekleri dolup oyun ağırlaşıyordu
      const isler = [...[...onde, ...l].map((n) => [n, false]), ...aynali.map((n) => [n, false, true]), ...[...onde, ...l].map((n) => [n, true])], yolda = []; // önce şimdiki ışık, sonra öbürü (akşam lambası)
      const adim = () => {
        if (no !== isitNo) return bitti?.();
        const t = performance.now();
        for (let i = yolda.length; i--;) if (t > yolda[i][1] || yolda[i][0].isReady()) yolda.splice(i, 1);
        if (bitti || (!feneriHazirla && !cizici.bekleyen?.())) {
          while (isler.length && yolda.length < cok && performance.now() - t < dilim) {
            const [n, ters, ayna] = isler.shift(), once = new Map([].concat(n.material).map((m) => [m, cizici.properties.get(m).currentProgram]));
            if (!derle1(n, ters ? !lambaAcik : !!lambaAcik, ayna)) continue;
            for (const [m, e] of once) { const p = cizici.properties.get(m).currentProgram; if (p && p !== e && !p.isReady()) yolda.push([p, t + 5000]); }
          }
        }
        if (isler.length || yolda.length) setTimeout(adim, bitti ? 4 : 40); else { isindiMi = true; bitti?.(); }
      };
      adim();
    }, bekle);
  }
  setTimeout(() => { if (!isindiMi) isit(0); }, 60000); // perde arkasında bitmediyse (yavaş cihaz) oyunda parça parça sürer
  // perde arkasında: bütün gölgeleyiciler, resimler ve şekiller ekran kartına önceden gider; dönünce, gece olunca oyun takılmaz
  async function hepsiniHazirla(ms) {
    if (!kamera) return; if (isindiMi) ms = Math.min(ms, 4000); const son = performance.now() + ms;
    await Promise.race([new Promise((r) => isit(0, r)), new Promise((r) => setTimeout(r, ms))]); perdeBitti(); // süre dolduysa kalan iş oyunda az az sürer
    const resim = new Set(); sahne.traverse((n) => { for (const m of n.material ? [].concat(n.material) : []) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap', 'alphaMap', 'bumpMap', 'matcap']) { const d = m[k]; if (d?.isTexture && !d.isRenderTargetTexture && !d.isVideoTexture && d.image && d.version > 0) resim.add(d); } });
    let t = performance.now(); for (const d of resim) { if (performance.now() > son) break; try { cizici.initTexture(d); } catch { /* bozuk resim oyunu durdurmasın */ } if (performance.now() - t > 40) { await new Promise((r) => setTimeout(r, 0)); t = performance.now(); } }
    if (performance.now() > son) return;
    const acilan = []; sahne.traverse((n) => { if (n.frustumCulled && n.geometry) { n.frustumCulled = false; acilan.push(n); } });
    try { cizici.render(sahne, kamera); } catch (h) { console.error(h); } finally { for (const n of acilan) n.frustumCulled = true; }
  }
  const Z1 = new THREE.Vector3(0, 0, 1), ters = new THREE.Vector3(), yerles = (m, y, r) => { m.position.copy(y).multiplyScalar(r); m.quaternion.setFromUnitVectors(Z1, ters.copy(y).negate()); };
  function vakitBoya() {
    const g = V.g, acik = g > 0.3;
    gokB.ver(); suU.kopukIsi.value = V.kopuk; geceDolgu.value = 0.32 * g;
    yerles(disk, gunesYon, 3200); yerles(ay, ayYon, 3190);
    tekne.userData.bayrakRenk?.setScalar(1 - 0.78 * g); // bayrak çatının üstünde: güverte lambası ona vurmaz
    sicrama.renk.setHex(0xdff1ff).multiplyScalar(V.kopuk); zerreler.material.color.setHex(0xdfeef2).multiplyScalar(V.kopuk);
    fener.intensity = 9 * Math.max(0, (g - 0.3) / 0.7); suU.lamba.value = Math.max(0, (g - 0.3) / 0.7); kiyi.isik(g);
    if (acik !== lambaAcik) {
      lambaAcik = acik; donat?.vakit(acik ? 'gece' : 'gunduz'); filo.gece(acik); seyir.visible = acik; kiyi.vakit(acik); if (cevre?.userData.lamba) cevre.userData.lamba.visible = acik;
      // lambanın yanması bütün malzemeleri yeniden derletir: önce arkada derlenir, oyun takılmaz
      if (anlik) fener.visible = acik; // perde inik: beklemeden yanar
      else if (!feneriHazirla && kamera) { feneriHazirla = true; const eski = fener.visible; fener.visible = acik; const m = cizici.compile(sahne, kamera), son = performance.now() + 20000, bak = () => { for (const x of m) if (cizici.properties.get(x).currentProgram?.isReady() !== false) m.delete(x); if (m.size && performance.now() < son) return setTimeout(bak, 30); feneriHazirla = false; fener.visible = lambaAcik; }; setTimeout(bak, 30); fener.visible = eski; } else if (!feneriHazirla) fener.visible = acik;
    }
    havaBoya();
  }
  const bulutlu = new THREE.Color(0.66, 0.74, 0.8);
  // bulut ve yağmur: saatin renklerinin üstüne biner
  const hr = new THREE.Color(), gr = new THREE.Color();
  function havaBoya() {
    const ss = Math.max(hava.sis, pusV), k = Math.max(hava.bulut, ss * 0.8), y = hava.yagmur, sade = grafik.d.sadeMalzeme, grile = (c, renk, m) => { c.copy(renk); const l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; return c.lerp(gr.setRGB(l * 0.9, l * 0.96, l * 1.03).multiplyScalar(m), k * 0.9); };
    grile(hr, V.sis, 0.82 - y * 0.12); havaU.kap.value = k; havaU.orta.value = (hr.r + hr.g + hr.b) / 3; sahne.fog.color.copy(hr); havaU.sisG.value = ss * ss; havaU.sisR.value.copy(hr);
    sahne.fog.near = (220 - y * 190) * (1 - ss * 0.97); sahne.fog.far = (1600 - k * 300 - y * 650) * (1 - ss) ** 2 + 105 * ss;
    grile(isik.color, V.isik, 1); isik.intensity = V.guc * (1 - k * 0.74); gokIsik.intensity = V.gokG * (sade ? 1.9 : 1) * (1 + k * (sade ? 0.12 : 0.75) - y * 0.15); sahne.environmentIntensity = V.cevre * (1 - k * 0.55);
    suU.aynaG.value = V.aynaG; suU.aynaR.value.copy(V.ayna).lerp(bulutlu, k * 0.85);
    grile(gokIsik.color, V.gokR, 1.05); grile(gokIsik.groundColor, V.yerR, 1.1);
    grile(suU.sunColor.value, V.gunesSu, 1).multiplyScalar((1 - k * 0.9) * Math.min(1, V.guc)); grile(suU.waterColor.value, V.su, 1.05); grile(suU.duzA.value, V.duzA, 0.85); grile(suU.duzB.value, V.duzB, 0.95);
    cakma = 0; const a = Math.max(0, 1 - k * 1.3); disk.material.opacity = a * gunD.gunes; disk.visible = disk.material.opacity > 0.01; ay.material.opacity = a * gunD.ay; ay.visible = ay.material.opacity > 0.01;
    yildiz.material.opacity = Math.max(0, 1 - k * 1.15) * V.y; yildiz.visible = yildiz.material.opacity > 0.01;
    zerreler.material.opacity = 0.5 * V.kopuk;
  }
  // çevre ışığı (parlak yüzeylerin yansıttığı gök) pahalıdır: ancak gök belirgin değişince yenilenir
  let cevreSaat = gunSaat, cevreAn = 0;
  function cevreYenile() {
    cevreSaat = gunSaat; cevreAn = performance.now();
    const don0 = gok.rotation.y, kap0 = havaU.kap.value, o0 = [disk.visible, ay.visible, yildiz.visible], ustu = gok.parent; gok.rotation.y = 0; havaU.kap.value = 0; ay.visible = yildiz.visible = false;
    gokSahne.add(gok); const eski = cevreIsik; cevreIsik = pmrem.fromScene(gokSahne, 0, 1, 5000); sahne.environment = cevreIsik.texture; eski.dispose();
    ustu.add(gok); gok.rotation.y = don0; havaU.kap.value = kap0; [disk.visible, ay.visible, yildiz.visible] = o0;
  }
  // gök saati izler; saat oylamayla değişirse gün birkaç saniyede oraya akar
  const HIZLI = 9; let gunBak = 0, akis = null;
  let anlik = false; // açılış perdesi inikken gök saate akmaz, hemen geçer
  let sabit = null; // yalnız sınama: gök verilen saatte durur
  function gunAkisi(dt, zorla) {
    const h = sabit ?? oyunSaati(), fark = ((h - gunSaat) % 24 + 36) % 24 - 12;
    if (anlik && (akis || Math.abs(fark) > 0.02)) { akis = null; zorla = true; }
    if (!akis && Math.abs(fark) > 0.2 && !zorla) akis = { bas: gunSaat, yol: ((h - gunSaat) % 24 + 24) % 24, f: 0 };
    if (akis) { akis.f = Math.min(1, akis.f + Math.min(dt, 0.1) / (2.5 + HIZLI * akis.yol / 24)); const f = akis.f * akis.f * (3 - 2 * akis.f); gunSaat = (akis.bas + akis.yol * f) % 24; if (akis.f >= 1) akis = null; }
    else { if ((gunBak -= dt) > 0 && !zorla) return; gunBak = 0.5; gunSaat = h; }
    gokB.kay.value = (performance.now() / 1000 * 0.00012) % 1; // bulutlar ağır ağır kayar
    gunHesapla(gunSaat); vakit = vakitAdi(gunSaat); vakitBoya(); kaydir(sonYer);
    const cf = Math.abs(((gunSaat - cevreSaat) % 24 + 36) % 24 - 12); if (zorla || cf > (akis ? 1.2 : gunSaat > 7.5 && gunSaat < 17.5 ? 1 : 0.12) || (!akis && cf > 0.02 && performance.now() - cevreAn > 90000)) cevreYenile();
  }
  // şimşek: ortalık bir an aydınlanır
  let isil = null, cakma = 0; function cak(v) { gokIsik.intensity += (v - cakma) * 2.4; cakma = v; gok.material.color.setScalar(1 + v * 0.8); }
  let pusV = 0; function pusVer(v) { if (Math.abs(v - pusV) < (v ? 0.004 : 1e-6)) return; pusV = v; havaBoya(); } // açık denizde çöken pus
  function havaVer(h) { if (Math.abs(h.bulut - hava.bulut) + Math.abs(h.yagmur - hava.yagmur) + Math.abs((h.sis ?? 0) - hava.sis) < 0.008) return; hava = { bulut: h.bulut, yagmur: h.yagmur, sis: h.sis ?? 0 }; havaBoya(); }
  function vakitSec() { gunBak = 0; }
  function grafikUygula() {
    const d = grafik.d;
    isik.castShadow = d.golge > 0;
    if (d.golge && isik.shadow.mapSize.x !== d.golge) { isik.shadow.mapSize.setScalar(d.golge); isik.shadow.map?.dispose(); isik.shadow.map = null; }
    cizici.shadowMap.needsUpdate = true;
    sadelestir(tekne); tekneBirles(); sadelestir(kiyi.kok); kiyi.birles(); lambaAcik = null; vakitBoya(); isit(400);
    kiyi.tepe.traverse((n) => { // limanın toprağı ve tepeleri de ada dokusunu alır; düşük seviyede düz kalır
      if (!n.isMesh || n.isInstancedMesh || !n.material.isMeshLambertMaterial || !!n.material.userData.yamac === d.ada > 0.4) return;
      if (d.ada > 0.4) yamacDokusu(n.material); else { delete n.material.onBeforeCompile; delete n.material.customProgramCacheKey; }
      n.material.userData.yamac = d.ada > 0.4; n.material.needsUpdate = true;
    });
    if (cevre) { if (cevreAda !== d.ada) cevreKur(cevreId); else sadelestir(cevre); }
    su.material.uniforms.duz.value = d.yansima ? 0 : 1; yansiBoy(); kareNo = 0; iz.boyut(grafik.kat > 5 ? 512 : 256);
    martilar.forEach((k, i) => { if (i >= d.marti) k.kus.visible = false; }); martiSayi = Math.min(martiSayi, d.marti); martiBak = 0;
    zerreGeo.setDrawRange(0, d.zerre); zerreler.visible = false; // su üstünde yüzen taneler nokta nokta yansıma gibi duruyordu
  }
  grafikUygula(); cevreYenile();
  // kiralanan teknenin boyası ve bordadaki adı
  function tekneBoya({ renk, yazi }) {
    tekne.traverse((n) => { if (n.userData?.adYaz) n.userData.adYaz(yazi); const k = n.isMesh && (n.userData.asil ?? n.material); if (!k?.name || !['lacivert', 'zehir'].includes(k.name)) return; k.userData.ilk ??= k.color.getHex(); k.color.setHex(k.userData.ilk); if (renk) k.color.set(renk[k.name === 'lacivert' ? 0 : 1]); });
    tekne.getObjectByName('tekne')?.userData.duzTek?.tazele();
  }
  return { hepsiniHazirla, toplu, ciftlikUst: (X, Z) => cevre?.userData.ciftlik?.ustu(X, Z) ?? null, ciftlikDeg: (X, Z, y) => cevre?.userData.ciftlik?.deg(X, Z, y) ?? '', sus(l) { susS = l; donat?.sus(l); }, pusVer, malzeme, gokHazir: bulutHazir, anlik: (v) => { if (anlik && !v) isit(300); anlik = v; }, get isikHazir() { return !feneriHazirla; }, altGoster: (k, h) => alt?.goster(k.x, k.z, k.kat, h), gokSaati: (h) => { sabit = h; akis = null; gunAkisi(0, true); }, get gunSaat() { return gunSaat; }, filo, tekneBoya, carpmaYeri, havaVer, gok, gunes, cak, isilBagla: (f) => { isil = f; }, isitBagla: (f) => { isitEk = f; }, binerken, get engel() { return cevre.userData.engel; }, get flamingo() { return cevre?.userData.yapilar?.flamingo; }, kiyi, golgeYer, karaYuksek, konsol: (t, v) => konsol(t, { ...v, gece: V.g > 0.3 }), sallan: (dt, t, oran, yuk) => sallan(dt, t, iz.hiz, iz.donus, oran, yuk), salinim, guverteY, tekne, model, insanlar, grafikUygula, guncelle, sicrat, halkaEkle, meraSec, vakitSec, vakit: () => vakit, kaydir, carpma, martiHedefi: (h) => { hedef = h; }, otusBagla: (f) => { otus = f; }, martiDurum: () => ({ sayi: martiSayi, gorunen: martilar.filter((k) => k.kus.visible).length }), yemKutusu };
}
