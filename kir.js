// Güverte kiri: yem kırıntısı, pul, kan, ıslak iz. Kovayla yıkanır; çok birikince kaptan yıkar. Kırıntıya martı konar.
import * as THREE from 'three';
import { tekneIci, genislik, kamarada, MASA } from './tekne.js';

const rastgele = (a, b) => a + Math.random() * (b - a);
const GUV = 0.235, KUPESTE = 0.62;
const RENK = { hamur: 0xcfa56a, yengec: 0x8e4527, karides: 0xe08c68, sardalya: 0xa9b6bf, ekmek: 0xe2cf9e };

function leke() { // kenarı düzensiz damla lekesi
  const k = document.createElement('canvas'); k.width = k.height = 64;
  const c = k.getContext('2d');
  for (let i = 0; i < 14; i++) {
    const a = rastgele(0, 7), m = rastgele(0, 15), r = rastgele(4, 13), x = 32 + Math.cos(a) * m, y = 32 + Math.sin(a) * m;
    const g = c.createRadialGradient(x, y, r * 0.4, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(k);
}

export function kirKur(tekne, martiYap) {
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), O = new THREE.Vector3(), E = new THREE.Euler(), R = new THREE.Color();
  const yuzey = (n) => ({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n });
  const duz = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), l = leke();
  const tur = (geo, mat, en) => {
    const m = new THREE.InstancedMesh(geo, mat, en); m.count = 0; m.frustumCulled = false; m.receiveShadow = true; tekne.add(m);
    return { m, en, dizi: [], kirli: false };
  };
  const T = {
    su: tur(duz, new THREE.MeshStandardMaterial({ map: l, color: 0x141c20, roughness: 0.05, metalness: 0.2, opacity: 0.62, ...yuzey(2) }), 40),
    kan: tur(duz, new THREE.MeshStandardMaterial({ map: l, color: 0x8a1712, roughness: 0.35, ...yuzey(3) }), 50),
    kirinti: tur(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ roughness: 0.85 }), 200),
    pul: tur(new THREE.CircleGeometry(1, 6).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xdfe8ee, roughness: 0.18, metalness: 0.7, side: THREE.DoubleSide }), 120),
  };
  function ekle(ad, x, z, boy, ek = {}) {
    if (!tekneIci(x, z) || kamarada(x, z) || (Math.abs(x) < MASA.en / 2 && Math.abs(z - MASA.z) < MASA.boy / 2)) return;
    const t = T[ad]; if (t.dizi.length >= t.en) t.dizi.shift();
    const kenar = Math.abs(x) > genislik(z) - 0.12;
    t.dizi.push({ x, z, y: (kenar ? KUPESTE : GUV) + (ad === 'kirinti' ? boy * 0.5 : 0), boy, aci: rastgele(0, 7), renk: 0xffffff, omur: 0, ...ek });
    t.kirli = true;
  }
  const kirinti = (x, z, yem) => ekle('kirinti', x, z, rastgele(0.009, 0.02), { renk: RENK[yem] ?? 0xcfa56a });
  const pul = (x, z, n, r = 0.35) => { for (let i = 0; i < n; i++) { const a = rastgele(0, 7), m = Math.random() * r; ekle('pul', x + Math.cos(a) * m, z + Math.sin(a) * m, rastgele(0.004, 0.009)); } };
  const kan = (x, z, r = 0.12) => ekle('kan', x + rastgele(-0.12, 0.12), z + rastgele(-0.12, 0.12), r * rastgele(0.7, 1.5));
  const su = (x, z, r = 0.4) => ekle('su', x, z, r, { omur: 90 });
  const kirlilik = () => T.kirinti.dizi.length * 0.4 + T.pul.dizi.length * 0.25 + T.kan.dizi.length * 1.5;

  // bir kova deniz suyu: çevreyi temizler, güverte ıslanır
  function yika(x, z, r = 2) {
    let n = 0;
    for (const ad of ['kirinti', 'pul', 'kan']) {
      const t = T[ad], once = t.dizi.length;
      t.dizi = t.dizi.filter((k) => Math.hypot(k.x - x, k.z - z) > r); n += once - t.dizi.length; t.kirli = true;
    }
    for (let i = 0; i < 7; i++) { const a = rastgele(0, 7), m = Math.random() * r * 0.75; su(x + Math.cos(a) * m, z + Math.sin(a) * m, rastgele(0.7, 1.4)); }
    return n;
  }

  // ---- martı: kimse yakında değilken küpeşteye konup kırıntı toplar ----
  const kus = martiYap(); kus.visible = false; tekne.add(kus);
  const ayaklar = [-1, 1].map((y) => { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.13, 5), new THREE.MeshLambertMaterial({ color: 0xe0a53a })); a.position.set(y * 0.035, -0.13, 0.02); a.visible = false; kus.add(a); return a; });
  let marti = null, martiSayac = 25;
  function martiYuru(dt, t, oyuncu) {
    if (!marti) {
      if ((martiSayac -= dt) > 0) return;
      martiSayac = 12;
      const k = T.kirinti.dizi.filter((n) => Math.hypot(n.x - oyuncu.x, n.z - oyuncu.z) > 2.6);
      if (k.length < 5) return;
      const h = k[Math.floor(Math.random() * k.length)], yan = Math.sign(h.x) || 1, z = h.z < -1.5 ? h.z : 0.7 + Math.round((h.z - 0.7) / 1.8) * 1.8; // sandalyelerin arasına konar
      marti = { hal: 'gel', x: yan * (genislik(z) - 0.04), z, yan, t: 0, ye: 0 };
      kus.position.set(yan * 14, 7, h.z - 9); kus.visible = true;
    }
    const m = marti, p = kus.position; m.t += dt;
    for (const a of ayaklar) { a.visible = m.hal === 'dur'; a.rotation.x = -kus.rotation.x; }
    const kanat = (guc, kapali) => { for (const { yon, omuz, dirsek } of kus.userData.kanatlar) { const v = Math.sin(t * 9); omuz.rotation.set(0, kapali ? -yon * 1.35 : 0, yon * (kapali ? -0.12 : 0.12 + v * 0.55 * guc)); dirsek.scale.x = kapali ? 0.55 : 1; dirsek.rotation.set(0, kapali ? -yon * 0.3 : 0, yon * (kapali ? 0 : Math.sin(t * 9 - 0.9) * 0.45 * guc)); } };
    const uzak = Math.hypot(p.x - oyuncu.x, p.z - oyuncu.z);
    if (m.hal === 'gel') {
      const d = O.set(m.x, KUPESTE + 0.19, m.z).sub(p), b = d.length(), v = Math.min(5, 0.5 + b * 0.9);
      p.addScaledVector(d, Math.min(1, v * dt / Math.max(b, 1e-3))); kus.rotation.set(0, Math.atan2(-d.x, -d.z), 0); kanat(b < 3 ? 1.2 : 0.6, false);
      if (b < 0.05) { m.hal = 'dur'; m.t = 0; }
    } else if (m.hal === 'dur') {
      kanat(0, true); kus.rotation.set(m.ye > 0 ? -0.5 : 0.3, m.yan * Math.PI / 2, 0); // yüzü içeri dönük
      if (m.ye > 0) m.ye -= dt;
      else if (Math.random() < dt * 0.6) {
        const i = T.kirinti.dizi.findIndex((n) => Math.hypot(n.x - p.x, n.z - p.z) < 1.3);
        if (i >= 0) { T.kirinti.dizi.splice(i, 1); T.kirinti.kirli = true; m.ye = 0.5; } else m.t += 6;
      }
      if (uzak < 1.9 || m.t > 40) { m.hal = 'git'; m.t = 0; }
    } else {
      p.x += m.yan * 4 * dt; p.y += 2.2 * dt; p.z -= 2 * dt; kus.rotation.set(0.25, Math.atan2(-m.yan * 4, 2), 0); kanat(1.2, false);
      if (m.t > 4) { kus.visible = false; marti = null; martiSayac = rastgele(30, 80); }
    }
  }

  let mico = 0;
  const kirliYer = () => T.kirinti.dizi[0] ?? T.kan.dizi[0] ?? T.pul.dizi[0];
  function guncelle(dt, t, oyuncu, haber) {
    for (const ad in T) {
      const n = T[ad];
      if (ad === 'su') { for (const k of n.dizi) k.omur -= dt; if (n.dizi.length) { n.dizi = n.dizi.filter((k) => k.omur > 0); n.kirli = true; } }
      if (!n.kirli) continue;
      n.kirli = false; n.m.count = n.dizi.length;
      n.dizi.forEach((k, i) => {
        const b = k.omur ? k.boy * Math.min(1, k.omur / 45) : k.boy;
        n.m.setMatrixAt(i, M.compose(P.set(k.x, k.y, k.z), Q.setFromEuler(E.set(0, k.aci, 0)), O.set(b, ad === 'kirinti' ? b * 0.7 : b, b)));
        if (ad === 'kirinti') n.m.setColorAt(i, R.set(k.renk));
      });
      n.m.instanceMatrix.needsUpdate = true; if (n.m.instanceColor) n.m.instanceColor.needsUpdate = true;
    }
    martiYuru(dt, t, oyuncu);
    // güverte iyice batınca kaptan fırçasını alır; gelemezse su yine dökülür
    if (kirlilik() > 85 && !mico) { mico = 25; haber?.('Kaptan: Güverte leş gibi oldu, bir su tutayım.'); }
    if (mico) {
      if ((mico -= dt) <= 0) firca();
    }
  }
  // havadan düşen yem nereye konar: 0 deniz, değilse güverte ya da küpeşte yüksekliği
  const zemin = (x, z) => (!tekneIci(x, z) ? 0 : kamarada(x, z) ? 2.54 : Math.abs(x) > genislik(z) - 0.12 ? KUPESTE : GUV);
  function firca() { const k = kirliYer(); if (k) yika(k.x, k.z, 1.6); mico = kirlilik() > 12 ? 25 : 0; }
  return { zemin, kirinti, pul, kan, su, yika, kirlilik, guncelle, T, firca, get kirli() { return mico ? kirliYer() ?? null : null; } };
}
