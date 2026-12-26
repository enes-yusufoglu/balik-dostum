// Kamış (Ryuji Sparrow), makine (Ryuji Ares X), misina, şamandıra ve uçtaki takım.
import { hatKur, kupeste } from './hat.js';
import { BAS, KIC, genislik } from './tekne.js';
import * as THREE from 'three';
import { birlestir } from './birlestir.js';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const DILIM = 32, KENAR = 10, NOKTA = 60, ARA = 22, ALTN = 8;

const mat = (color, roughness = 0.4, metalness = 0.4) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const sil = (r1, r2, boy, m, dilim = 24) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, boy, dilim), m);
const halka = (r, k, m) => new THREE.Mesh(new THREE.TorusGeometry(r, k, 8, 28), m);
function yazi(metin, renk, en = 256) {
  const t = document.createElement('canvas');
  t.width = en; t.height = 64;
  const c = t.getContext('2d');
  c.fillStyle = renk; c.font = 'italic 900 40px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(metin, en / 2, 32);
  const d = new THREE.CanvasTexture(t);
  d.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map: d, transparent: true, depthWrite: false, side: THREE.DoubleSide });
}

// spin makine (Ares X 4000): gövde, ayak, rotor, açılır kapanır tel, sarılı örgü, altın topuzlu kol
// +z kamış ucuna doğru, +y kamışa doğru
function makineYap() {
  const g = new THREE.Group();
  const govde = mat(0x2a2d33, 0.28, 0.8), siyah = mat(0x0e0f11, 0.32, 0.65), altin = mat(0xd9a93a, 0.2, 1), gumus = mat(0xd6dce0, 0.18, 1);
  const ip = mat(0x3fd257, 0.55, 0.1);
  const ekle = (m, x, y, z, rx = 0, ry = 0, rz = 0, ust = g) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); ust.add(m); return m; };
  const torna = (nokt, m, dilim = 32) => new THREE.Mesh(new THREE.LatheGeometry(nokt.map(([r, y]) => new THREE.Vector2(r, y)), dilim), m);
  const kutu = (x, y, z, m) => new THREE.Mesh(new THREE.BoxGeometry(x, y, z), m);
  const kapsul = (r, boy, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, boy, 6, 14), m);
  // kamışa oturan ayak ve eğik boyun
  ekle(kapsul(0.0055, 0.1, siyah), 0, 0.078, -0.006, Math.PI / 2).scale.set(1.5, 1, 0.7);
  for (const z of [-0.05, 0.04]) ekle(sil(0.015, 0.015, 0.014, altin), 0, 0.083, z, Math.PI / 2);
  ekle(kapsul(0.008, 0.052, govde), 0, 0.047, -0.014, -0.3).scale.set(0.8, 1, 1.5);
  // gövde: yumuşak hatlı kasa, yanlarda kapak, vida ve yazı
  ekle(new THREE.Mesh(new THREE.SphereGeometry(0.034, 32, 20), govde), 0, 0.004, -0.028).scale.set(0.78, 1, 1.25);
  ekle(sil(0.02, 0.028, 0.03, govde), 0, 0.002, -0.002, Math.PI / 2);
  ekle(new THREE.Mesh(new THREE.SphereGeometry(0.018, 20, 12), siyah), 0, -0.002, -0.064).scale.set(1, 1.1, 0.8);
  for (const yon of [-1, 1]) {
    ekle(sil(0.021, 0.021, 0.004, siyah), yon * 0.0262, 0.004, -0.028, 0, 0, Math.PI / 2);
    ekle(halka(0.021, 0.0022, altin), yon * 0.0285, 0.004, -0.028, 0, Math.PI / 2);
    ekle(new THREE.Mesh(new THREE.PlaneGeometry(0.052, 0.014), yazi('ARES X', '#e8c068')), yon * 0.0313, 0.004, -0.028, 0, yon * Math.PI / 2);
    for (const [y, z] of [[0.024, -0.04], [-0.02, -0.042]]) ekle(sil(0.0028, 0.0028, 0.003, gumus), yon * 0.0255, y, z, 0, 0, Math.PI / 2);
  }
  // rotor: etek, iki kol, tel makarası ve açılır tel
  const rotor = new THREE.Group();
  g.add(rotor);
  ekle(torna([[0.02, 0], [0.034, 0.004], [0.035, 0.016], [0.028, 0.024], [0.012, 0.026]], govde), 0, 0, 0.008, Math.PI / 2, 0, 0, rotor);
  ekle(halka(0.035, 0.0018, altin), 0, 0, 0.017, 0, 0, 0, rotor);
  for (const yon of [-1, 1]) {
    ekle(kapsul(0.0052, 0.038, siyah), yon * 0.0385, 0, 0.042, Math.PI / 2, 0, 0, rotor).scale.set(0.8, 1, 1.7);
    ekle(sil(0.0068, 0.0068, 0.01, altin), yon * 0.0395, 0, 0.064, 0, 0, Math.PI / 2, rotor);
  }
  const tel = new THREE.Group();
  tel.position.z = 0.064;
  rotor.add(tel);
  const yay = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.0021, 8, 48, Math.PI), gumus);
  tel.add(yay);
  ekle(sil(0.0052, 0.0052, 0.012, gumus), 0.0415, 0.006, 0, 0, 0, 0, tel); // misina makarası
  // makara: dudaklı alüminyum kafa, üstünde sarılı yeşil örgü, altın drag düğmesi
  const kafa = new THREE.Group();
  g.add(kafa);
  ekle(torna([[0.02, 0], [0.03, 0.002], [0.0305, 0.008], [0.019, 0.011], [0.019, 0.039], [0.031, 0.043], [0.0325, 0.047], [0.028, 0.049], [0.012, 0.05]], govde), 0, 0, 0.033, Math.PI / 2, 0, 0, kafa);
  ekle(torna([[0.019, 0.011], [0.0255, 0.013], [0.0265, 0.025], [0.0255, 0.037], [0.019, 0.039]], ip), 0, 0, 0.033, Math.PI / 2, 0, 0, kafa);
  for (let i = 0; i < 9; i++) ekle(halka(0.0262, 0.0005, ip), 0, 0, 0.047 + i * 0.0026, 0, 0, 0, kafa); // sarım izleri
  ekle(halka(0.0318, 0.0017, altin), 0, 0, 0.079, 0, 0, 0, kafa);
  ekle(torna([[0.012, 0], [0.0135, 0.004], [0.011, 0.011], [0.004, 0.013], [0, 0.013]], altin, 20), 0, 0, 0.082, Math.PI / 2, 0, 0, kafa);
  for (let i = 0; i < 6; i++) ekle(new THREE.Mesh(new THREE.CircleGeometry(0.0042, 12), siyah), Math.cos(i * 1.047) * 0.0215, Math.sin(i * 1.047) * 0.0215, 0.0831, 0, 0, 0, kafa);
  // sarım kolu (sol yanda), altın yuvarlak topuz
  const kol = new THREE.Group();
  kol.position.set(-0.033, 0.004, -0.028);
  g.add(kol);
  ekle(sil(0.009, 0.011, 0.012, altin), -0.002, 0, 0, 0, 0, Math.PI / 2, kol);
  ekle(kapsul(0.0042, 0.03, govde), -0.012, 0.014, 0, 0, 0, 0.12, kol).scale.set(1, 1, 1.6);
  ekle(kapsul(0.0038, 0.032, govde), -0.017, 0.043, 0, 0, 0, 0.2, kol).scale.set(1, 1, 1.3);
  ekle(sil(0.0035, 0.0035, 0.024, gumus), -0.029, 0.06, 0, 0, 0, Math.PI / 2, kol);
  const topuz = ekle(new THREE.Mesh(new THREE.SphereGeometry(0.018, 24, 16), altin), -0.048, 0.06, 0, 0, 0, 0, kol);
  topuz.scale.set(0.82, 1, 1);
  ekle(halka(0.0176, 0.0013, siyah), -0.048, 0.06, 0, 0, Math.PI / 2, 0, kol);
  for (const x of [g, rotor, tel, kafa, kol]) birlestir(x, { ayri: true });
  return { g, kol, rotor, kafa, tel, ip };
}

function takimYap() { // misinanın ucunda havadayken görünen: kurşun, iğne+yem ya da sahte
  const g = new THREE.Group(), ust = new THREE.Group(), altG = new THREE.Group(); // ust: kurşun düğümünde, altG: iğne düğümünde
  g.add(ust, altG);
  const kursun = mat(0x6b7176, 0.45, 0.8), celik = mat(0x8d969c, 0.3, 1), yemM = mat(0xd9825f, 0.7, 0), pul = mat(0xdfe8ee, 0.15, 1), sirt = mat(0x2a6f8f, 0.3, 0.6);
  const parca = {};
  const grup = (ad) => { const x = new THREE.Group(); parca[ad] = x; (ad === 'kursun' || ad === 'uclu' || ad === 'yay' || ad === 'tuy' ? ust : altG).add(x); return x; };
  const igne = (ust, y) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0022, 6, 14, Math.PI * 1.35), celik); m.position.y = y; m.rotation.z = Math.PI * 0.85; ust.add(m); };
  const dogal = grup('dogal'); igne(dogal, -0.02);
  const et = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.028, 4, 8), yemM); et.position.y = -0.028; et.rotation.z = 0.7; dogal.add(et);
  const k = grup('kursun'); const d = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 10), kursun); d.scale.y = 1.7; k.add(d);
  const rapala = grup('rapala');
  const gv = new THREE.Mesh(new THREE.SphereGeometry(0.02, 16, 10), pul); gv.scale.set(0.8, 3.6, 0.8); gv.position.y = -0.05;
  const st = new THREE.Mesh(new THREE.SphereGeometry(0.019, 16, 10), sirt); st.scale.set(0.75, 3.3, 0.6); st.position.set(0.006, -0.05, 0);
  rapala.add(gv, st); igne(rapala, -0.06); igne(rapala, -0.125);
  const kasik = grup('kasik'); const ks = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 10), pul); ks.scale.set(1, 2.1, 0.25); ks.position.y = -0.04; kasik.add(ks); igne(kasik, -0.11);
  const jig = grup('jig'); const j = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.09, 4, 10), pul); j.position.y = -0.05; jig.add(j); igne(jig, -0.12);
  const sl = grup('silikon'); const s = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.07, 4, 8), mat(0xa8f060, 0.5, 0)); s.position.y = -0.05; sl.add(s);
  const bas = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), kursun); sl.add(bas); igne(sl, -0.06);
  // üçlü köstek: yanlara iki iğne daha; yaylı kurşun: kurşunun üstüne tel yay
  const uc = grup('uclu'); uc.position.y = 0.04; const etler = [et];
  for (const [x, y] of [[-0.05, 0.03], [0.05, 0.16]]) {
    const kol = new THREE.Group(); kol.position.set(x, y, 0); igne(kol, -0.02);
    const e2 = et.clone(); kol.add(e2); etler.push(e2); uc.add(kol);
    const ip = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, Math.abs(x), 4), celik); ip.position.set(x / 2, y, 0); ip.rotation.z = Math.PI / 2; uc.add(ip);
  }
  const yay = grup('yay'); yay.position.y = -0.09;
  for (let i = 0; i < 7; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.003, 6, 16), celik); h.rotation.x = Math.PI / 2 + 0.18; h.position.y = 0.055 + i * 0.012; yay.add(h); }
  const tuy = grup('tuy'); tuy.position.y = 0.12; const renk = [0xf4f1e8, 0xe8c33a, 0xd2503a];
  renk.forEach((r, i) => {
    const kol = new THREE.Group(); kol.position.set(i % 2 ? 0.03 : -0.03, i * 0.075 - 0.04, 0); igne(kol, -0.02);
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.055, 6), mat(r, 0.8, 0)); t.position.y = -0.025; kol.add(t); tuy.add(kol);
  });
  g.userData.ust = ust; g.userData.alt = altG;
  g.userData.sec = (takim, yem, yemli, boy, kalan = 1) => {
    const sahte = parca[yem] ? yem : null, cok = takim === 'uclu' || takim === 'yayli';
    for (const e of etler) { e.visible = yemli; e.scale.setScalar(([0.7, 1, 1.45][boy] ?? 1) * (0.5 + 0.5 * kalan)); }
    for (const [ad, x] of Object.entries(parca)) x.visible = ad === sahte || (ad === 'kursun' && takim !== 'samandira' && (!sahte || takim === 'capari'))
      || (!sahte && (ad === 'dogal' || (ad === 'uclu' && cok) || (ad === 'yay' && takim.startsWith('yayli'))));
  };
  return g;
}

const tekneUstu = (x, z) => z > BAS - 0.05 && z < KIC + 0.05 && Math.abs(x) < genislik(z) + 0.05;
const gozden = V();
function gorunur(kamera, n) { // suya giriş noktası gözle arasında güverte/borda varsa su altı çizgisi çizilmez
  const h = kupeste(kamera.z);
  if (kamera.y <= h) return false;
  gozden.lerpVectors(kamera, n, (kamera.y - h) / Math.max(0.01, kamera.y - n.y));
  return tekneUstu(kamera.x, kamera.z) ? !tekneUstu(gozden.x, gozden.z) : true;
}

export function oltaKur(sahne) {
  const ilkParca = sahne.children.length;
  const celik = mat(0xcfd6da, 0.2, 1), siyah = mat(0x0f1011, 0.3, 0.7), altin = mat(0xd9a93a, 0.22, 1);
  const blank = new THREE.MeshStandardMaterial({ color: 0xc4dc2c, roughness: 0.22, metalness: 0.35, vertexColors: true });
  const sapMat = mat(0x151617, 0.95, 0);

  const kamisGeo = new THREE.BufferGeometry();
  const nk = (DILIM + 1) * (KENAR + 1);
  kamisGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nk * 3), 3));
  const renk = new Float32Array(nk * 3);
  for (let i = 0; i <= DILIM; i++) for (let j = 0; j <= KENAR; j++) { // dipte siyah süsleme ve sargı halkaları
    const s = i / DILIM, koyu = s < 0.3 || [0.5, 0.66, 0.78, 0.88].some((h) => Math.abs(s - h) < 0.016) || s > 0.97;
    renk.fill(koyu ? 0.035 : 1, (i * (KENAR + 1) + j) * 3, (i * (KENAR + 1) + j) * 3 + 3);
  }
  kamisGeo.setAttribute('color', new THREE.BufferAttribute(renk, 3));
  const idx = [];
  for (let i = 0; i < DILIM; i++) for (let j = 0; j < KENAR; j++) {
    const k = i * (KENAR + 1) + j;
    idx.push(k, k + 1, k + KENAR + 1, k + 1, k + KENAR + 2, k + KENAR + 1);
  }
  kamisGeo.setIndex(idx);
  const kamis = new THREE.Mesh(kamisGeo, blank);
  kamis.frustumCulled = false; kamis.castShadow = true;

  const parca = (s, m) => ({ s, m });
  const sap = [
    parca(0.0, sil(0.024, 0.026, 0.03, altin)), parca(0.05, sil(0.021, 0.022, 0.15, sapMat)), parca(0.14, sil(0.018, 0.018, 0.13, siyah)),
    parca(0.105, sil(0.02, 0.02, 0.01, altin)), parca(0.178, sil(0.02, 0.02, 0.01, altin)), parca(0.215, sil(0.017, 0.019, 0.07, sapMat)),
    parca(0.56, sil(0.0105, 0.0112, 0.035, siyah)), // iki parçanın geçmesi
  ];
  const yazilar = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.026), yazi('SPARROW 170', '#111111', 384));
  const halkalar = [0.34, 0.5, 0.66, 0.78, 0.88, 0.995].map((s) => {
    const g = new THREE.Group(), r = 0.024 - s * 0.018;
    const cember = halka(r, 0.0024, siyah), ic = halka(r * 0.72, 0.0012, celik), ayak = new THREE.Mesh(new THREE.BoxGeometry(0.003, r, 0.012), siyah);
    cember.position.y = ic.position.y = -r * 1.5; ayak.position.y = -r * 0.5;
    g.add(cember, ic, ayak);
    return { s, g, r };
  });

  const makine = makineYap();

  const takimUcu = takimYap();
  sahne.add(kamis, yazilar, makine.g, takimUcu, ...sap.map((p) => p.m), ...halkalar.map((h) => h.g));

  const hatMat = (kalin) => new LineMaterial({ color: 0x3fd257, linewidth: kalin, transparent: true, opacity: 0.8 });
  const hatYap = (n, m) => {
    const geo = new LineGeometry(), dizi = new Float32Array(n * 3);
    geo.setPositions(dizi);
    const l = new Line2(geo, m);
    l.frustumCulled = false;
    sahne.add(l);
    return { geo, dizi, l };
  };
  const misinaMat = hatMat(1), araMat = hatMat(0.8);
  const misina = hatYap(NOKTA, misinaMat), ara = hatYap(ARA, araMat);
  // su altındaki misina: soluk görünür, yemin hangi yöne ve ne kadar indiğini gösterir
  const altMat = hatMat(0.7);
  altMat.opacity = 0.32; altMat.depthTest = false; altMat.depthWrite = false;
  const alt2 = hatYap(ALTN, altMat);
  const hat = hatKur();

  const samandira = new THREE.Group();
  const yariKure = (r, renk2, ust) => new THREE.Mesh(
    new THREE.SphereGeometry(r, 20, 12, 0, Math.PI * 2, ust ? 0 : Math.PI / 2, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: renk2, roughness: 0.3, emissive: renk2, emissiveIntensity: 0.25 }));
  const anten = sil(0.008, 0.008, 0.22, new THREE.MeshStandardMaterial({ color: 0xffd21f, emissive: 0xaa7700 }));
  anten.position.y = 0.16;
  const alt = yariKure(0.06, 0xf5f2ea, false), ust = yariKure(0.06, 0xe02d22, true);
  alt.scale.y = 1.7;
  samandira.add(ust, alt, anten);
  sahne.add(samandira);

  const uc = V(0, 2, -1), kok = V(), yon = V(), nokta = V(), teget = V(), n1 = V(), n2 = V(), yukari = V(0, 1, 0);
  const tambur = V(), gecici = V(), ex = V(), ey = V(), ez = V(), taban = new THREE.Matrix4();
  let yukseklik = 0.5, sapma = 0, donus = 0, boy = 1.7, telAci = 0.5;
  const yesil = new THREE.Color(), sari = new THREE.Color(0xffc53d), kirmizi = new THREE.Color(0xff3b30);

  // yuvarlanmasız yönelim: parça yönüne döner ama kendi ekseninde dönmez
  const yonelt = (q, ileri) => { // yerel +z = ileri, +y yukarı bakar
    ez.copy(ileri).normalize(); ex.crossVectors(yukari, ez).normalize(); ey.crossVectors(ez, ex);
    q.setFromRotationMatrix(taban.makeBasis(ex, ey, ez));
  };
  const dikYonelt = (q, eksen) => { // silindirler için: yerel +y = eksen
    ey.copy(eksen).normalize(); ex.crossVectors(yukari, ey).normalize(); ez.crossVectors(ex, ey);
    q.setFromRotationMatrix(taban.makeBasis(ex, ey, ez));
  };

  // d: { kamera, yaw, egim, yan, hal, gerilim, savurma, hedefBukum, yem, yemSuda, altta, bosluk, acik, sariyor, takim, yemTur, kamisSecimi, makineSecimi, misina }
  // guncelle: kamış ve misina hesabı (saniyede en az 50). ciz: görüntü (yalnız ekrana çizilirken)
  let sonD = null, sonT = 0;
  const egri = (s, v) => hat.nokta(s * hat.UC, 0, hat.UC, v);
  function guncelle(d, dt, t) {
    sonD = d; sonT = t;
    boy = d.kamisSecimi.boy;
    const hedefEl = 0.52 + d.tasma * 0.65 + sinirla(d.egim, -40, 70) * 0.014 + (d.savurma ? 0.55 : 0) - (d.hal === 'ucus' ? 0.3 : 0);
    const k = Math.min(1, dt * (d.tasma > 0.3 ? 30 : 18));
    yukseklik += (sinirla(hedefEl, -0.25, 1.5) - yukseklik) * k;
    sapma += (sinirla(d.yan, -70, 70) * 0.0165 - sapma) * k;

    kok.set(0.17 + sapma * 0.13, -0.3 + (yukseklik - 0.52) * 0.08, -0.5).applyAxisAngle(yukari, d.yaw).add(d.kamera.position);
    yon.set(Math.sin(sapma) * Math.cos(yukseklik), Math.sin(yukseklik), -Math.cos(sapma) * Math.cos(yukseklik)).applyAxisAngle(yukari, d.yaw);
    hat.guncelle(d, kok, yon, dt);
    egri(1, uc);
    if (d.sariyor) donus += dt * 3;
    telAci += ((d.acik ? -1.9 : 0.5) - telAci) * Math.min(1, dt * 16); // tel aç / kapat
  }
  function ciz(kalin = 1) {
    const d = sonD, t = sonT;
    if (!d) return;
    blank.color.setHex(d.kamisSecimi.blank); sapMat.color.setHex(d.kamisSecimi.sap);
    yazilar.visible = d.kamisSecimi.boy === 1.7;
    const p = kamisGeo.attributes.position;
    for (let i = 0; i <= DILIM; i++) {
      const s = i / DILIM;
      egri(s, nokta); egri(s + 0.01, teget).sub(nokta).normalize();
      n1.crossVectors(teget, yukari).normalize(); n2.crossVectors(teget, n1);
      const r = 0.012 * (1 - s) + 0.0022;
      for (let j = 0; j <= KENAR; j++) {
        const a = (j / KENAR) * Math.PI * 2, c = Math.cos(a) * r, sn = Math.sin(a) * r;
        p.setXYZ(i * (KENAR + 1) + j, nokta.x + n1.x * c + n2.x * sn, nokta.y + n1.y * c + n2.y * sn, nokta.z + n1.z * c + n2.z * sn);
      }
    }
    p.needsUpdate = true;
    kamisGeo.computeVertexNormals();
    for (const h of halkalar) {
      egri(h.s, h.g.position);
      yonelt(h.g.quaternion, egri(h.s + 0.01, teget).sub(h.g.position));
    }
    for (const x of sap) { x.m.castShadow = true; egri(x.s / boy * 1.7, x.m.position); dikYonelt(x.m.quaternion, yon); }
    egri(0.25, yazilar.position);
    yazilar.position.y += 0.016;
    ex.copy(yon); ey.crossVectors(yukari, ex).normalize(); ez.crossVectors(ex, ey); // düzlem yukarı bakar, yazı kamış boyunca
    yazilar.quaternion.setFromRotationMatrix(taban.makeBasis(ex, ey, ez));
    egri(1, uc);

    // makine kamışın altında, ekseni kamışla aynı
    const olcu = d.makineSecimi.boy * 1.12;
    yonelt(makine.g.quaternion, yon);
    egri(0.14 / boy * 1.7, makine.g.position);
    gecici.set(0, -1, 0).applyQuaternion(makine.g.quaternion);
    makine.g.position.addScaledVector(gecici, 0.092 * olcu);
    makine.g.scale.setScalar(olcu);
    makine.kol.rotation.x = donus;
    makine.rotor.rotation.z = donus * 5.2;
    makine.kafa.position.z = Math.sin(donus * 0.55) * 0.007;
    makine.tel.rotation.x = telAci;
    makine.ip.color.setHex(d.misina.renk);
    tambur.set(0, 0.024, 0.062).multiplyScalar(olcu).applyQuaternion(makine.g.quaternion).add(makine.g.position);

    // makineden halkaların içinden uca giden misina
    for (let i = 0; i < ARA; i++) {
      if (i === 0) nokta.copy(tambur);
      else {
        const s = 0.34 + (i - 1) / (ARA - 2) * 0.66, r = 0.024 - s * 0.018;
        egri(s, nokta);
        yonelt(halkalar[0].g.quaternion, egri(s + 0.01, teget).sub(nokta));
        nokta.add(gecici.set(0, -r * 1.5, 0).applyQuaternion(halkalar[0].g.quaternion));
      }
      nokta.toArray(ara.dizi, i * 3);
    }
    yonelt(halkalar[0].g.quaternion, egri(halkalar[0].s + 0.01, teget).sub(egri(halkalar[0].s, nokta)));
    ara.geo.setPositions(ara.dizi);

    // uçtan suya misina: çözücünün düğümlerinden geçen eğri
    const G = d.gerilim, D = hat.durum, suda = D.su && !d.yuzer && !d.havada;
    const bit = suda ? D.k : d.yuzer ? hat.KUR : hat.IGNE;
    for (let i = 0; i < NOKTA; i++) {
      hat.nokta(hat.UC + (bit - hat.UC) * i / (NOKTA - 1), hat.UC, hat.IGNE, nokta);
      if (d.yuzer && i) nokta.y = Math.max(nokta.y, d.suY + 0.012); // yüzen misina suya serilir
      if (G > 0.35 && d.hal === 'cekim') nokta.y += Math.sin(t * (80 + G * 60)) * Math.sin(i / (NOKTA - 1) * Math.PI * 3) * 0.003 * G;
      nokta.toArray(misina.dizi, i * 3);
    }
    misina.geo.setPositions(misina.dizi);
    alt2.l.visible = suda && gorunur(d.kamera.position, gecici.set(...D.giris));
    if (alt2.l.visible) { // su altında yarım metre daha seçilir
      const a = D.k, j = Math.min(hat.KUR - 1, Math.floor(a)), x = hat.f.x, q = 3 * j;
      const boyu = Math.max(0.01, Math.hypot(x[q + 3] - x[q], x[q + 4] - x[q + 1], x[q + 5] - x[q + 2])), b = Math.min(hat.IGNE, a + 0.6 / boyu);
      for (let i = 0; i < ALTN; i++) hat.nokta(a + (b - a) * i / (ALTN - 1), hat.UC, hat.IGNE, nokta).toArray(alt2.dizi, i * 3);
      alt2.geo.setPositions(alt2.dizi);
    }
    const g1 = d.hal === 'cekim' ? sinirla(G, 0, 1) : 0;
    yesil.setHex(d.misina.renk);
    misinaMat.color.copy(yesil);
    if (g1 > 0.72) misinaMat.color.lerp(g1 < 0.86 ? sari : kirmizi, sinirla((g1 - 0.72) / 0.2, 0, 1));
    araMat.color.setHex(d.misina.renk); altMat.color.setHex(d.misina.renk);
    misinaMat.linewidth = (1 + g1 * 0.3) * kalin; // düşük çözünürlükte de seçilsin
    misinaMat.opacity = 0.85 + g1 * 0.15; // gergin misina ışığı yakalar
    for (const m of [misinaMat, araMat, altMat]) m.resolution.set(innerWidth, innerHeight);

    takimUcu.visible = d.havada || d.kursunGor;
    if (takimUcu.visible) {
      takimUcu.userData.sec(d.takim, d.yemTur, d.yemli, d.yemBoy, d.yemKalan);
      for (const [grup, i] of [[takimUcu.userData.ust, hat.KUR], [takimUcu.userData.alt, hat.IGNE]]) {
        hat.nokta(i, hat.UC, hat.IGNE, grup.position);
        hat.nokta(i - 1, hat.UC, hat.IGNE, gecici).sub(grup.position).normalize();
        grup.quaternion.setFromUnitVectors(yukari, gecici); // takım misinayla aynı doğrultuda durur
      }
      takimUcu.userData.alt.visible = d.havada;
    }
  }

  function samandiraKoy(konum, gorunur, yatma) {
    samandira.visible = gorunur;
    samandira.position.copy(konum);
    samandira.rotation.z = yatma;
    // uzaktayken de seçilebilsin
    const uzak = Math.hypot(konum.x, konum.z);
    samandira.scale.setScalar(uzak < 3 ? 0.6 : sinirla(uzak / 9, 1, 2.6));
  }

  // kamaradayken elde olta görünmesin (duvarın içinden geçmesin)
  const parcalar = sahne.children.slice(ilkParca);
  let gizlenen = [];
  const goster = (acik) => {
    for (const p of gizlenen) p.visible = true;
    gizlenen = acik ? [] : parcalar.filter((p) => p.visible);
    for (const p of gizlenen) p.visible = false;
  };

  return {
    uc, hat, guncelle, ciz, samandiraKoy, goster,
    sar: (m) => { donus += m * 8; },
    bosalt: (m) => { makine.kafa.rotation.z += m * 14; },
  };
}
