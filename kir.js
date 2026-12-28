// Güverte kiri: yem kırıntısı, pul, kan, ıslak iz. Kovayla yıkanır; çok birikince kaptan yıkar. Kırıntıya martı konar.
import * as THREE from 'three';
import { tekneIci, genislik, kamarada, inisAgzi, MASA } from './tekne.js';

const rastgele = (a, b) => a + Math.random() * (b - a);
const GUV = 0.235, KUPESTE = 0.62;
const RENK = { hamur: 0xcfa56a, yengec: 0x8e4527, karides: 0xe08c68, sardalya: 0xa9b6bf, ekmek: 0xe2cf9e };

function islakLeke() { // suyun ıslattığı tahta: kenarı yumuşak, damlasız
  const k = document.createElement('canvas'); k.width = k.height = 128; const c = k.getContext('2d');
  for (let i = 0; i < 26; i++) { const a = rastgele(0, 7), m = rastgele(0, 34), r = rastgele(14, 28), x = 64 + Math.cos(a) * m, y = 64 + Math.sin(a) * m, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  return new THREE.CanvasTexture(k);
}
function leke() { // kenarı düzensiz damla lekesi
  const k = document.createElement('canvas'); k.width = k.height = 128;
  const c = k.getContext('2d');
  const damla = (x, y, r, sert) => { const g = c.createRadialGradient(x, y, r * sert, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); };
  for (let i = 0; i < 16; i++) { const a = rastgele(0, 7), m = rastgele(0, 24), r = rastgele(8, 22); damla(64 + Math.cos(a) * m, 64 + Math.sin(a) * m, r, 0.7); }
  for (let i = 0; i < 13; i++) { const a = rastgele(0, 7), m = rastgele(36, 58), n = 1 + (Math.random() < 0.35 ? 3 : 0), r = rastgele(1.6, 4.6); for (let j = 0; j < n; j++) damla(64 + Math.cos(a) * (m - j * 4), 64 + Math.sin(a) * (m - j * 4), r * (1 - j * 0.2), 0.75); } // sıçrayan damlalar, kuyruklarıyla
  c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(0,0,0,${rastgele(0.05, 0.3)})`; c.fillRect(rastgele(0, 128), rastgele(0, 128), rastgele(1, 26), 1); } // tahtanın damarına çeker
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
    su: tur(duz, new THREE.MeshStandardMaterial({ map: islakLeke(), color: 0x3a2a1c, roughness: 0.12, metalness: 0.1, opacity: 0.42, ...yuzey(2) }), 40),
    kan: tur(duz, new THREE.MeshStandardMaterial({ map: l, color: 0xffffff, roughness: 0.32, opacity: 0.9, ...yuzey(3) }), 50),
    kopuk: tur(duz, new THREE.MeshStandardMaterial({ map: l, color: 0xf2f7f8, roughness: 0.6, opacity: 0.8, ...yuzey(4) }), 40),
    kirinti: tur(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ roughness: 0.85 }), 200),
    pul: tur(new THREE.CircleGeometry(1, 6).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xdfe8ee, roughness: 0.18, metalness: 0.7, side: THREE.DoubleSide }), 120),
  };
  for (const ad of ['kan', 'kirinti']) T[ad].m.setColorAt(0, R.set(0xffffff)); // renk sonradan eklenirse program baştan derlenir, ilk balıkta oyun takılırdı
  function ekle(ad, x, z, boy, ek = {}) {
    if (!tekneIci(x, z) || kamarada(x, z) || inisAgzi(x, z, -0.1) || (Math.abs(x) < MASA.en / 2 && Math.abs(z - MASA.z) < MASA.boy / 2)) return;
    const t = T[ad]; if (t.dizi.length >= t.en) t.dizi.shift();
    const kenar = Math.abs(x) > genislik(z) - 0.12;
    t.dizi.push({ en: ad === 'kan' || ad === 'su' ? rastgele(0.6, 1) : 1, x, z, y: (kenar ? KUPESTE : GUV) + (ad === 'kirinti' ? boy * 0.5 : 0), boy, aci: rastgele(0, 7), renk: 0xffffff, omur: 0, ...ek });
    t.kirli = true;
  }
  const kirinti = (x, z, yem) => ekle('kirinti', x, z, rastgele(0.009, 0.02), { renk: RENK[yem] ?? 0xcfa56a });
  const pul = (x, z, n, r = 0.35) => { for (let i = 0; i < n; i++) { const a = rastgele(0, 7), m = Math.random() * r; ekle('pul', x + Math.cos(a) * m, z + Math.sin(a) * m, rastgele(0.004, 0.009)); } };
  const kan = (x, z, r = 0.12) => ekle('kan', x + rastgele(-0.12, 0.12), z + rastgele(-0.12, 0.12), r * rastgele(0.7, 1.5));
  const murek = (x, z, r = 0.12) => ekle('kan', x, z, r, { renk: 0x120a10 });
  const su = (x, z, r = 0.4) => ekle('su', x, z, r, { omur: 90 });
  const say = (ad) => { let n = 0; for (const k of T[ad].dizi) if (k.git == null) n++; return n; }, kirlilik = () => say('kirinti') * 0.4 + say('pul') * 0.25 + say('kan') * 1.5;

  // bir kova deniz suyu: çevreyi temizler, güverte ıslanır
  function yika(x, z, r = 2, islak = 7) {
    let n = 0;
    for (const ad of ['kirinti', 'pul', 'kan']) {
      const t = T[ad]; for (const k of t.dizi) { const u = Math.hypot(k.x - x, k.z - z); if (k.git == null && u <= r) { k.git = 0.5 + u / r * 0.7; k.gx = (k.x - x) / (u || 1); k.gz = (k.z - z) / (u || 1); n++; } } t.kirli = true; // su değdikçe solar, kırıntı sürüklenir
    }
    for (let i = 0; i < islak; i++) { const a = rastgele(0, 7), m = Math.random() * r * 0.75; su(x + Math.cos(a) * m, z + Math.sin(a) * m, rastgele(0.7, 1.4)); }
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

  // fırçanın değdiği yer köpürür
  let kopukS = 0; const kopuk = (x, z, dt) => { if ((kopukS -= dt) > 0) return; kopukS = 0.16; ekle('kopuk', x + rastgele(-0.13, 0.13), z + rastgele(-0.09, 0.09), rastgele(0.12, 0.26), { omur: 3.2, tam: 3.2 }); };
  let mico = 0, odak = null, kisi = null; // kisi: oyuncu; ayağının dibi en sona kalır
  // hep en yakındaki kirden sürer, güvertede bir uçtan öbürüne sıçramaz
  const kirliYer = () => { let en = null, enU = 1e9; for (const ad of ['kan', 'kirinti', 'pul']) for (const k of T[ad].dizi) { if (k.git != null) continue; const u = (odak ? Math.hypot(k.x - odak.x, k.z - odak.z) : 0) + (kisi && Math.hypot(k.x - kisi.x, k.z - kisi.z) < 0.7 ? 5 : 0); if (u < enU) { enU = u; en = k; } } if (en) odak = { x: en.x, z: en.z }; return en; };
  const KAN = [new THREE.Color(0x9a1a14), new THREE.Color(0x43180f)]; let kurur = 0;
  function guncelle(dt, t, oyuncu, haber) {
    kisi = oyuncu;
    for (const ad in T) {
      const n = T[ad];
      if (n.dizi.some((k) => k.git != null)) { n.kirli = true; for (const k of n.dizi) if (k.git != null) { k.git -= dt; if (ad !== 'kan') { k.x += k.gx * dt * 0.25; k.z += k.gz * dt * 0.25; } } n.dizi = n.dizi.filter((k) => !(k.git <= 0)); }
      if (ad === 'kan' && n.dizi.length) { for (const k of n.dizi) k.yas = (k.yas ?? 0) + dt; if ((kurur -= dt) < 0) { kurur = 6; n.kirli = true; } } // kan kurudukça kahverengiye döner
      if (ad === 'su' || ad === 'kopuk') { for (const k of n.dizi) k.omur -= dt; if (n.dizi.length) { n.dizi = n.dizi.filter((k) => k.omur > 0); n.kirli = true; } }
      if (!n.kirli) continue;
      n.kirli = false; n.m.count = n.dizi.length;
      n.dizi.forEach((k, i) => {
        const b = (k.omur ? k.boy * Math.min(1, k.omur / (k.tam ?? 45)) : k.boy) * Math.min(1, (k.git ?? 9) / 0.5);
        n.m.setMatrixAt(i, M.compose(P.set(k.x, k.y, k.z), Q.setFromEuler(E.set(0, k.aci, 0)), O.set(b, ad === 'kirinti' ? b * 0.7 : b, b * (k.en ?? 1))));
        if (ad === 'kan') n.m.setColorAt(i, R.lerpColors(KAN[0], KAN[1], Math.min(1, (k.yas ?? 0) / 200)));
        if (ad === 'kirinti') n.m.setColorAt(i, R.set(k.renk));
      });
      n.m.instanceMatrix.needsUpdate = true; if (n.m.instanceColor) n.m.instanceColor.needsUpdate = true;
    }
    martiYuru(dt, t, oyuncu);
    // güverte iyice batınca yıkama pompası kendiliğinden çalışır, kirli yerleri sırayla yıkar
    if (!mico && kirlilik() > 26) { mico = 6; odak = null; haber?.(); }
    if (mico) {
      if ((mico -= dt) <= 0) firca();
    }
  }
  // havadan düşen yem nereye konar: 0 deniz, değilse güverte ya da küpeşte yüksekliği
  const zemin = (x, z) => (!tekneIci(x, z) ? 0 : kamarada(x, z) ? 2.76 : Math.abs(x) > genislik(z) - 0.12 ? KUPESTE : GUV);
  // x, z: fırçanın yeri; yoksa en kirli yere su dökülür
  function firca(x, z) { if (x === undefined) { const k = kirliYer(); if (k) yika(k.x, k.z, 1.6); } else yika(x, z, 0.62, 2); mico = kirlilik() > 5 ? 2.2 : 0; }
  return { kopuk, zemin, kirinti, pul, kan, murek, su, yika, kirlilik, guncelle, T, firca, get kirli() { return mico ? kirliYer() ?? null : null; } };
}
