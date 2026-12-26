// Balıklar: türe özgü modeller, derinlikte gezinme, yemleme, sıçrama ve kaynama.
import * as THREE from 'three';
import { ruzgar } from './dunya.js';
import { TURLER, MERALAR, KOVA, noktaBul, derinlikAl } from './turler.js';
import { dunyaya, yerele, tasiyici } from './yon.js';

const ceker = (id, tur) => KOVA[tur]?.ceker[id] ?? 0;
import { deri, egri, burun, yuzgecler, gozYeri } from './balikcizim.js';

import { boyAdi } from './bilgi.js';
for (const [kimlik, t] of Object.entries(TURLER)) t.kimlik = kimlik;

const rastgele = (a, b) => a + Math.random() * (b - a);
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const boyOrani = (us = 2.8) => (Math.random() < 0.008 ? 0.75 + Math.random() * 0.25 : Math.random() ** us * 0.82);
export function agirlikliSec(liste, agirlik) {
  let r = Math.random() * liste.reduce((t, x) => t + agirlik(x), 0);
  return liste.find((x) => (r -= agirlik(x)) <= 0) ?? liste[0];
}

const dokular = {};
function doku(t) {
  if (dokular[t.kimlik]) return dokular[t.kimlik];
  const d = new THREE.CanvasTexture(deri(t));
  d.colorSpace = THREE.SRGBColorSpace;
  d.anisotropy = 4;
  return (dokular[t.kimlik] = d);
}

export function balikModeli(t) {
  const g = new THREE.Group();
  const N = 44, M = 24, bas = burun(t), p = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const s = bas * i / N, ust = egri(t.profil.ust, s), alt = egri(t.profil.alt, s);
    const orta = (ust + alt) / 2, h = Math.max(0.002, (ust - alt) / 2);
    const w = h * t.en * (s > bas - 0.14 ? 0.55 + 0.45 * Math.sqrt(Math.max(0, (bas - s) / 0.14)) : s < 0.2 ? 0.45 + s * 2.75 : 1);
    for (let j = 0; j <= M; j++) {
      const a = (j / M) * Math.PI * 2, y = orta + h * Math.cos(a), z = w * Math.sin(a);
      p.push(s - 0.42, y, z);
      uv.push(s, (y + 0.3) / 0.6);
      if (i < N && j < M) { const k = i * (M + 1) + j; idx.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  const govde = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ map: doku(t), bumpMap: doku(t), bumpScale: 0.6, roughness: 0.34, metalness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.12, iridescence: 0.25, emissive: 0x141819 }));
  g.add(govde);
  const mat = new THREE.MeshStandardMaterial({ color: t.yuzgec, side: THREE.DoubleSide, roughness: 0.45, transparent: true, opacity: 0.88 });
  const yapraklar = yuzgecler(t).map((n) => {
    const geoY = new THREE.ShapeGeometry(new THREE.Shape(n.map(([s, y]) => new THREE.Vector2(s - 0.42, y))));
    const m = new THREE.Mesh(geoY, mat);
    g.add(m);
    return { geo: geoY, temel: Float32Array.from(geoY.attributes.position.array) };
  });
  for (const z of [-1, 1]) { // göğüs yüzgeci
    const f = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[0, 0.012], [-0.14, 0.02], [-0.16, -0.02], [-0.02, -0.014]].map(([x, y]) => new THREE.Vector2(x, y)))), mat);
    f.position.set(bas - 0.7, -0.03, z * egri(t.profil.ust, bas - 0.28) * t.en * 1.02);
    f.rotation.set(0, z * 0.35, -0.25);
    g.add(f);
  }
  // yüzgeç ışınları gövdeyle birlikte kıvrılır
  const isinGeo = new THREE.BufferGeometry().setFromPoints(yuzgecler(t).isin.flatMap((c) => c.map(([s, y]) => new THREE.Vector3(s - 0.42, y, 0))));
  g.add(new THREE.LineSegments(isinGeo, new THREE.LineBasicMaterial({ color: 0x1a2228, transparent: true, opacity: 0.5 })));
  yapraklar.push({ geo: isinGeo, temel: Float32Array.from(isinGeo.attributes.position.array) });
  const temel = Float32Array.from(geo.attributes.position.array);
  // kabarık ıslak gözler
  const goz = gozYeri(t), ust = egri(t.profil.ust, goz.s), alt = egri(t.profil.alt, goz.s);
  const yari = (ust - alt) / 2 * t.en * (goz.s > bas - 0.14 ? 0.55 + 0.45 * Math.sqrt(Math.max(0, (bas - goz.s) / 0.14)) : 1);
  const gz = yari * Math.sqrt(Math.max(0.1, 1 - goz.k * goz.k)), gr = goz.r / 1024;
  for (const yon of [-1, 1]) {
    for (const [r, renk, cikinti] of [[gr, goz.iris, 0], [gr * 0.62, 0x040506, 0.45], [gr * 0.16, 0xffffff, 0.9]]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), r < gr * 0.3 ? new THREE.MeshBasicMaterial({ color: renk }) : new THREE.MeshPhysicalMaterial({ color: renk, roughness: 0.15, metalness: 0.2, clearcoat: 1 }));
      m.scale.z = 0.45;
      m.position.set(goz.s - 0.42 + (cikinti > 0.8 ? gr * 0.3 : 0), goz.y + (cikinti > 0.8 ? gr * 0.3 : 0), yon * (gz + gr * cikinti * 0.45));
      g.add(m);
    }
  }
  g.userData.agiz = { x: bas - 0.42, y: (egri(t.profil.ust, bas - 0.02) + egri(t.profil.alt, bas - 0.02)) / 2 };
  // gövde dalgası: baş sabit, kuyruğa doğru artan kıvrılma
  g.userData.yuz = (faz, guc) => {
    const bukum = (x) => Math.sin(faz + x * 6) * guc * Math.max(0, 0.45 - x) ** 2 * 0.15;
    const uygula = (geometri, ilk) => {
      const a = geometri.attributes.position;
      for (let i = 0; i < a.count; i++) a.setZ(i, ilk[i * 3 + 2] + bukum(ilk[i * 3]));
      a.needsUpdate = true;
    };
    uygula(geo, temel);
    for (const y of yapraklar) uygula(y.geo, y.temel);
  };
  return g;
}

function bulutDokusu() {
  const t = document.createElement('canvas');
  t.width = t.height = 128;
  const c = t.getContext('2d');
  for (let i = 0; i < 90; i++) {
    const a = rastgele(0, 7), m = rastgele(0, 40), r = rastgele(4, 20), x = 64 + Math.cos(a) * m, y = 64 + Math.sin(a) * m;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(196,160,104,.22)'); g.addColorStop(1, 'rgba(196,160,104,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(t);
}

// sudan balık görmek: sığdakiler yüzeyde soluk siluet, yan dönünce gümüş parlar (aynalama)
const AYNA = new THREE.Color(0xcfe0ea), KOYU = new THREE.Color(0x141819);
function suGorunumu(b, gorus, dt) {
  const m = b.model, derin = -b.y, suAlti = derin > 0.12 && b.mesgul !== 'elde' && !b.zipla;
  const saydam = suAlti ? sinirla(1 - derin / gorus, 0, 1) * 0.55 + 0.35 : 1;
  b.ayna = Math.max(0, (b.ayna ?? 0) - dt);
  if (suAlti && !b.ayna && Math.random() < dt * 0.22) b.ayna = 0.45;
  const p = suAlti && b.ayna ? Math.sin((b.ayna / 0.45) * Math.PI) : 0;
  m.traverse((n) => {
    if (!n.material) return;
    const a = n.material;
    a.userData.saydam ??= a.opacity;
    if (!a.transparent) { a.transparent = true; a.needsUpdate = true; }
    a.opacity = a.userData.saydam * Math.min(1, saydam + p * 0.3);
    a.depthWrite = !suAlti;
  });
  m.children[0].material.emissive.copy(KOYU).lerp(AYNA, p);
  m.scale.setScalar(b.olcek);
  if (!suAlti) return;
  m.position.y = 0.07 + ruzgar.g * 0.07; // dalga tepesinin üstünde kalsın
  m.scale.y *= p > 0.1 ? 1 : 0.4;
  if (!b.mesgul) m.rotation.x = p * 1.35;
}

export function balikDunyasi(sahne, dunya) {
  let mera = MERALAR.kazikli, liste = [], yemler = [], kaynama = null, zipSayac = 3, kaynamaSayac = 8, obekSayac = 1;
  const tekne = { x: 0, z: 0, h: 0 };
  const tanecikler = [new THREE.SphereGeometry(0.028, 5, 4), new THREE.DodecahedronGeometry(0.05, 0), new THREE.BoxGeometry(0.03, 0.02, 0.07)];
  const tanecikMat = [0xd8b070, 0x8a5a30, 0xc8d2d8].map((color, i) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: i === 2 ? 0.6 : 0 }));
  const bulutGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), bulutHarita = bulutDokusu();
  let taneler = [];

  const dipte = (x, z) => derinlikAl(mera, ...dunyaya(tekne, x, z));
  function agirlik(x, z) {
    const n = noktaBul(mera, ...dunyaya(tekne, x, z));
    return (k) => mera.balik[k] * (n?.carpan[k] ?? 1);
  }
  // balık her yerde değil: belli yerlerde sürü, küçük grup ya da tek başına durur
  const BICIM = { kupes: [8, 14], istavrit: [7, 13], kolyoz: [6, 11], kefal: [4, 8], isparoz: [4, 8], melanur: [5, 9], palamut: [3, 6], lufer: [3, 6], sargoz: [2, 5], karagoz: [2, 5], mirmir: [2, 4], barbun: [3, 6], mercan: [1, 3], levrek: [1, 3], cipura: [1, 2], sinarit: [1, 1], akya: [1, 2], migri: [1, 1], zargana: [4, 8], lidaki: [4, 8] };
  let obekler = [];
  function olustur(x, z, id, oran = boyOrani(), sapma = 0) {
    const tur = TURLER[id], dip = dipte(x, z);
    const uzunluk = Math.round(tur.cm[0] + oran * (tur.cm[1] - tur.cm[0]));
    const [l0, l1] = tur.cm;
    const kilo = tur.kg[0] + (tur.kg[1] - tur.kg[0]) * ((uzunluk ** 3 - l0 ** 3) / (l1 ** 3 - l0 ** 3));
    const lidaki = id === 'cipura' && kilo < 0.5;
    const pay = Math.max(1.2, dip * 0.07);
    // dip balıkları dibin hemen üstünde gezer (lidaki hariç)
    const dipPay = lidaki || tur.derin < 0.72 ? null : tur.derin >= 0.9 ? rastgele(0.2, 1.1) : rastgele(0.5, 3);
    const derin = sinirla(dipPay != null ? dip - dipPay : (lidaki ? 0.72 : tur.derin) * dip + sapma * pay + rastgele(-0.6, 0.4), 0.4, dip - 0.2);
    return {
      dipPay,
      ...tur, ad: boyAdi(id, { kilo, uzunluk }, tur.ad), id, kilo, uzunluk, olcek: uzunluk / 100,
      x, z, y: -derin, derinlik: derin, aci: rastgele(0, 7), hiz: 0.5, faz: rastgele(0, 7), mesgul: false, model: null, kac: 0,
    };
  }
  // dünya koordinatında bir öbek; yem verilirse tür o yemi sevenlere kayar
  function obekKur(X, Z, yemTur) {
    const n = noktaBul(mera, X, Z), w = (k) => mera.balik[k] * (n?.carpan[k] ?? 1);
    const id = agirlikliSec(Object.keys(mera.balik), yemTur ? (k) => w(k) * (0.04 + ceker(k, yemTur) ** 2) : w);
    const lidaki = id === 'cipura' && Math.random() < 0.5;
    const [az, cok] = BICIM[lidaki ? 'lidaki' : id];
    const o = {
      id, X, Z, evX: X, evZ: Z, sayi: Math.round(rastgele(az, cok)), r: az >= 4 ? 2.6 : 5, canli: [],
      // sürünün boyu birbirine yakın olur; tek gezen iri olabilir
      // çupra: çoğu 0,5-0,8 kg, 1 kg üstü az, 2,5 kg binde birkaç
      oran: id === 'cipura' ? (lidaki ? rastgele(0.02, 0.2) : Math.random() < 0.006 ? rastgele(0.82, 1) : 0.24 + 0.34 * Math.random() ** 3) : boyOrani(az >= 3 ? 3.4 : 2.8), sapma: rastgele(-1, 0.5),
    };
    obekler.push(o);
    return o;
  }
  function uyandir(o) {
    for (let i = 0; i < o.sayi; i++) {
      const [x, z] = yerele(tekne, o.X + rastgele(-o.r, o.r), o.Z + rastgele(-o.r, o.r));
      const f = olustur(x, z, o.id, sinirla(o.oran + rastgele(-0.08, 0.08), 0, 1), o.sapma);
      f.obek = o; o.canli.push(f); liste.push(f);
    }
  }
  function uyut(o) {
    for (const f of o.canli) { sil(f); liste.splice(liste.indexOf(f), 1); }
    o.canli = [];
  }
  function yakinlari() {
    for (const o of obekler) {
      const d = Math.hypot(o.X - tekne.x, o.Z - tekne.z);
      if (!o.canli.length && o.sayi > 0 && d < 45) uyandir(o);
      else if (o.canli.length && d > 60 && !o.canli.some((f) => f.mesgul)) uyut(o);
    }
  }
  function obekleriKur() {
    obekler = [];
    // yapıların çevresi: kafes, kayalık, erişte
    for (const n of mera.noktalar) for (let i = 0; i < 5; i++) { const a = rastgele(0, 7), m = Math.sqrt(Math.random()) * n.r; obekKur(n.x + Math.cos(a) * m, n.z + Math.sin(a) * m); }
    // aradaki boş sularda tek tük
    for (let i = 0; i < 16; i++) { const a = rastgele(0, 7), m = rastgele(25, 125); obekKur(Math.cos(a) * m, Math.sin(a) * m); }
    // başlangıçta teknenin yakınında da bir iki öbek olsun
    for (let i = 0; i < 2; i++) { const a = rastgele(-2.6, -0.5), m = rastgele(9, 18); obekKur(Math.cos(a) * m, Math.sin(a) * m); }
    yakinlari();
  }
  function modelAl(b) {
    if (!b.model) { b.model = balikModeli(TURLER[b.id]); b.model.scale.setScalar(b.olcek); b.model.visible = false; sahne.add(b.model); }
    return b.model;
  }
  const sil = (b) => {
    if (!b.model) return;
    sahne.remove(b.model);
    b.model.traverse((m) => m.geometry?.dispose());
  };

  function yemSil() { for (const y of yemler) { sahne.remove(y.bulut); y.bulut.material.dispose(); } yemler = []; }
  function meraSec(id) {
    mera = MERALAR[id];
    tekne.x = tekne.z = tekne.h = 0;
    liste.forEach(sil);
    liste = [];
    yemSil(); kaynama = null; kaynamaSayac = 8;
    obekleriKur();
  }
  // tekne yer değiştirince sudaki her şey ters yöne kayar; uzakta kalanların yerine o noktanın balıkları gelir
  function kaydir(dX, dZ, dh = 0) {
    const f = tasiyici(tekne, dX, dZ, dh);
    tekne.x += dX; tekne.z += dZ; tekne.h = Math.atan2(Math.sin(tekne.h + dh), Math.cos(tekne.h + dh));
    for (const y of yemler) { [y.x, y.z] = f(y.x, y.z); [y.bulut.position.x, y.bulut.position.z] = f(y.bulut.position.x, y.bulut.position.z); }
    if (kaynama) [kaynama.x, kaynama.z] = f(kaynama.x, kaynama.z);
    for (const b of liste) {
      [b.x, b.z] = f(b.x, b.z); b.aci -= dh;
      if (b.hedef) b.hedef = f(...b.hedef);
    }
    yakinlari();
    return f;
  }

  // derinlik değişimi hızla sınırlı: balık bir anda katman atlamaz
  const derinGit = (b, hedef, dt, enHiz) => { b.y += sinirla((hedef - b.y) * Math.min(1, dt * 0.8), -enHiz * dt, enHiz * dt); };
  function yuzdur(b, hx, hz, hiz, dt) {
    const hedef = Math.atan2(-(hz - b.z), hx - b.x);
    const fark = Math.atan2(Math.sin(hedef - b.aci), Math.cos(hedef - b.aci));
    const don = b.mesgul ? 4 : 1.6;
    b.aci += sinirla(fark * 2.5, -don, don) * dt;
    b.hiz += (hiz - b.hiz) * Math.min(1, dt * 2);
    b.x += Math.cos(b.aci) * b.hiz * dt;
    b.z -= Math.sin(b.aci) * b.hiz * dt;
  }
  function yenile(b) {
    sil(b);
    liste.splice(liste.indexOf(b), 1);
    if (b.obek) { b.obek.canli.splice(b.obek.canli.indexOf(b), 1); b.obek.sayi--; }
  }

  // yem avuç avuç serpilir, suda bulut yapar, batarken balık toplar
  function yemle(x, z, derin, yemTur) {
    for (let i = 0; i < 70; i++) {
      const tip = i % 7 === 0 ? 2 : i % 4 === 0 ? 1 : 0;
      const m = new THREE.Mesh(tanecikler[tip], tanecikMat[tip]);
      m.position.set(0.35, 1.25, -0.4);
      m.scale.setScalar(rastgele(0.6, 1.4));
      sahne.add(m);
      const sure = rastgele(0.65, 1.15), a = rastgele(0, 7), r = Math.sqrt(Math.random()) * 1.8;
      const hx = x + Math.cos(a) * r, hz = z + Math.sin(a) * r;
      taneler.push({ m, t: -Math.floor(i / 24) * 0.22 - Math.random() * 0.08, don: rastgele(-12, 12), v: new THREE.Vector3((hx - 0.35) / sure, (4.9 * sure * sure - 1.25) / sure, (hz + 0.4) / sure) });
    }
    const bulut = new THREE.Mesh(bulutGeo, new THREE.MeshBasicMaterial({ map: bulutHarita, transparent: true, opacity: 0, depthWrite: false }));
    bulut.position.set(x, 0.05, z);
    sahne.add(bulut);
    yemler.push({ x, z, t: 0, derin, bulut, tur: yemTur });
    // yakında pek balık yoksa bu yemi seven yeni bir öbek kokuyu alıp gelir
    if (liste.filter((f) => Math.hypot(f.x - x, f.z - z) < 20).length < 6) {
      const a = rastgele(0, 7);
      uyandir(obekKur(...dunyaya(tekne, x + Math.cos(a) * 18, z + Math.sin(a) * 18), yemTur));
    }
  }
  // öbekler sevdikleri yeme doğru kayar, yem bitince yerine döner
  function obekYuru(dt) {
    for (const o of obekler) {
      const y = yemler.find((y) => y.t > 1 && ceker(o.id, y.tur) >= 0.4 && Math.hypot(...yerele(tekne, o.X, o.Z).map((v, i) => v - (i ? y.z : y.x))) < 50);
      const [hx, hz] = y ? dunyaya(tekne, y.x, y.z) : [o.evX, o.evZ];
      const d = Math.hypot(hx - o.X, hz - o.Z);
      if (d < 0.5) continue;
      const adim = Math.min(d, (y ? 0.4 + ceker(o.id, y.tur) * 0.8 : 0.3) * dt);
      o.X += (hx - o.X) / d * adim; o.Z += (hz - o.Z) / d * adim;
    }
  }
  // yırtıcı yaklaşınca küçükler dağılır
  function urkut(dt) {
    for (const p of liste) {
      if (!['sinarit', 'akya', 'lufer', 'palamut'].includes(p.id) || p.kilo < 0.8) continue;
      for (const f of liste) {
        if (f === p || f.mesgul || f.id === p.id || f.kilo > p.kilo * 0.35) continue;
        const d = Math.hypot(f.x - p.x, f.z - p.z);
        if (d > 6 || d < 0.01) continue;
        f.kac = 2.5; f.sur = 2.6; f.hedef = [f.x + (f.x - p.x) / d * 8, f.z + (f.z - p.z) / d * 8];
      }
    }
  }
  const bereket = (x, z) => yemler.reduce((en, y) => Math.max(en, sinirla(1 - Math.hypot(x - y.x, z - y.z) / 7, 0, 1) * sinirla((90 - y.t) / 30, 0, 1)), 0);
  // kovadan atılan bu türü ne kadar kızıştırdı (0..1)
  const cekiyor = (x, z, id) => yemler.reduce((en, y) => Math.max(en, ceker(id, y.tur) * sinirla(1 - Math.hypot(x - y.x, z - y.z) / 7, 0, 1) * sinirla((90 - y.t) / 30, 0, 1)), 0);
  const kaynamaya = (x, z) => (kaynama && Math.hypot(x - kaynama.x, z - kaynama.z) < 7 ? 1 : 0);

  function guncelle(dt) {
    taneler = taneler.filter((n) => {
      n.t += dt;
      if (n.t < 0) { n.m.visible = false; return true; }
      n.m.visible = true;
      n.v.y -= 9.8 * dt;
      n.m.position.addScaledVector(n.v, dt);
      n.m.rotation.x += n.don * dt; n.m.rotation.z += n.don * 0.6 * dt;
      if (n.m.position.y > 0) return true;
      if (Math.random() < 0.35) dunya.sicrat(n.m.position.x, n.m.position.z, 0.05);
      sahne.remove(n.m);
      return false;
    });
    for (const y of yemler) {
      y.t += dt;
      y.bulut.scale.setScalar(2 + Math.min(y.t, 30) * 0.22);
      y.bulut.material.opacity = sinirla((y.t - 0.8) / 1.5, 0, 1) * sinirla((28 - y.t) / 18, 0, 0.9);
      // üst suda beslenenler yüzeyi karıştırır
      if (y.t > 3 && y.t < 30 && Math.random() < dt * 1.6) dunya.halkaEkle(y.x + rastgele(-1.6, 1.6), y.z + rastgele(-1.6, 1.6), rastgele(0.15, 0.4), 1);
      if (y.t > 90) { sahne.remove(y.bulut); y.bulut.material.dispose(); }
    }
    yemler = yemler.filter((y) => y.t <= 90);

    obekYuru(dt);
    urkut(dt);
    if ((obekSayac -= dt) < 0) { obekSayac = 1; yakinlari(); }
    const gorus = 3.8 - ruzgar.g * 1.6; // çırpıntıda görüş azalır
    for (const b of liste) {
      const dip = dipte(b.x, b.z);
      if (!b.mesgul) {
        const o = b.obek, [cx, cz] = o ? yerele(tekne, o.X, o.Z) : [b.x, b.z], r = o?.r ?? 8;
        const yem = yemler.find((y) => y.t > 1 && ceker(b.id, y.tur) >= 0.3 && Math.hypot(cx - y.x, cz - y.z) < 6);
        b.kac = Math.max(0, b.kac - dt);
        if (!b.kac && (!b.hedef || Math.hypot(b.hedef[0] - b.x, b.hedef[1] - b.z) < 0.8 || Math.hypot(b.hedef[0] - cx, b.hedef[1] - cz) > r * 2)) {
          b.hedef = [cx + rastgele(-r, r), cz + rastgele(-r, r)];
          b.sur = yem ? rastgele(0.7, 1.4) : rastgele(0.3, 0.9);
        }
        yuzdur(b, ...b.hedef, b.sur ?? 0.6, dt);
        // üst su balıkları taze yeme yüzeye kadar çıkar
        const ustte = yem && yem.t < 25 && TURLER[b.id].derin <= 0.3;
        const hedefDerin = sinirla(ustte ? 0.7 + b.olcek + Math.sin(b.faz * 0.12) * 0.5 : b.dipPay != null ? dip - b.dipPay : yem ? b.derinlik * 0.4 + yem.derin * 0.6 : b.derinlik, 0.4, Math.max(0.5, dip - 0.2));
        const eski = b.y;
        if (!b.zipla) derinGit(b, -hedefDerin, dt, 1.8);
        b.vy = (b.y - eski) / Math.max(dt, 1e-3);
      }
      b.faz += dt * (5 + b.hiz * 4);
      if (!b.model && -b.y < gorus && Math.hypot(b.x, b.z) < 24) modelAl(b);
      if (!b.model) continue;
      b.model.visible = -b.y < gorus || b.mesgul === 'elde';
      if (b.model.visible) {
        b.model.position.set(b.x, b.y, b.z);
        b.model.rotation.y = b.aci;
        b.model.userData.yuz(b.faz, b.mesgul === 'elde' ? b.cirpinma ?? 0 : 1);
        suGorunumu(b, gorus, dt);
      }
    }

    // sıçrayan türler arada bir sudan çıkar
    if ((zipSayac -= dt) < 0) {
      zipSayac = rastgele(3, 9);
      const b = liste.find((f) => !f.mesgul && !f.zipla && f.huy === 'sicrayan' && Math.hypot(f.x, f.z) > 7);
      if (b) {
        b.zipla = 0.001; b.zipY = b.y; modelAl(b); dunya.sicrat(b.x, b.z, 0.3);
        liste.push(...liste.splice(liste.indexOf(b), 1));
      }
    }
    for (const b of liste) {
      if (!b.zipla || b.mesgul) continue;
      b.zipla += dt;
      const p = b.zipla / 0.8;
      b.y = Math.sin(Math.min(1, p) * Math.PI) * 0.7 - 0.15;
      b.model.visible = true;
      b.model.position.set(b.x, b.y, b.z);
      b.model.rotation.set(0, b.aci, (0.5 - p) * 1.7);
      suGorunumu(b, gorus, dt);
      if (p >= 1) { b.zipla = 0; b.y = b.zipY; b.model.rotation.z = 0; b.model.visible = false; dunya.sicrat(b.x, b.z, 0.4); }
    }

    // kaynama: yırtıcılar yem sürüsünü yüzeye sıkıştırır, martılar dalar
    const yirtici = ['lufer', 'palamut', 'akya', 'kolyoz'].some((k) => mera.balik[k]);
    if (!kaynama && yirtici && (kaynamaSayac -= dt) < 0) {
      const a = rastgele(-2.4, -0.7), m = rastgele(14, 30);
      kaynama = { x: Math.cos(a) * m, z: Math.sin(a) * m, t: rastgele(20, 32), s: 0 };
    }
    if (kaynama) {
      if ((kaynama.s -= dt) < 0) {
        kaynama.s = rastgele(0.08, 0.35);
        const x = kaynama.x + rastgele(-2.5, 2.5), z = kaynama.z + rastgele(-2.5, 2.5);
        if (Math.random() < 0.4) dunya.sicrat(x, z, rastgele(0.1, 0.35)); else dunya.halkaEkle(x, z, 0.5, 0.9);
      }
      if ((kaynama.t -= dt) < 0) { kaynama = null; kaynamaSayac = rastgele(25, 55); }
    }
    const tazeYem = yemler.find((y) => y.t > 1 && y.t < 14);
    dunya.martiHedefi(kaynama ?? tazeYem ?? null);
  }

  return {
    tekne,
    get liste() { return liste; },
    get yemler() { return yemler; },
    get kaynama() { return kaynama; },
    meraSec, guncelle, yuzdur, derinGit, yemle, bereket, cekiyor, yenile, modelAl, kaynamaya, kaydir,
  };
}
