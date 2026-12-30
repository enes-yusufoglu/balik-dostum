// Kaptan: teknenin tek adamı. Yolda dümende, boşta hep bir işin başında: çay demler, masaya bırakır, masayı siler, küpeşteyi ovar, ağ onarır, halat toplar, güverteyi fırçalar, balıkla uğraşanın yanına gelir.
// İş sırası ortak saatten okunur; odadaki herkes kaptanı aynı işte görür.
import * as THREE from 'three';
import { KIC, basilir, genislik, kupeste, engeller, oyuncular, ESYA, sandalyeler, kosede, kamarada, MASA } from './tekne.js';
import { kayitsiz } from './kaptansoz.js';
import { oyunAn } from './saat.js';
const MANGAL = { x: 0.1 - genislik(KIC - 0.72), z: KIC - 0.72 }; // mangal.js ile aynı yer
import { cevrimBoyu, AVUC } from './el.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), sinirla = (x, a, b) => Math.max(a, Math.min(b, x)), sar = (a) => Math.atan2(Math.sin(a), Math.cos(a)), yum = (x) => { x = sinirla(x, 0, 1); return x * x * (3 - 2 * x); };
const ZEMIN = 0.2, KARE = 0.2, SLOT = 48000 * 4; // SLOT: bir işin payı, 48 gerçek saniye
const SIRA = ['cay', 'kupeste', 'masa', 'ag', 'sohbet', 'halat', 'cay', 'ag', 'kupeste', 'sohbet'];
const GUVERTE = [[-1.25, 1.5], [1.2, 3.1], [-1.2, 4.6], [1.15, 5.8], [-1.1, 6.9], [0.95, -0.7], [-0.95, 2.6]], KENAR_ISI = ['kupeste', 'ag', 'halat', 'kova', 'kontrol', 'bak', 'mola'];
const TEMIZKEN = ['bak', 'kontrol', 'mola', 'halat'];
const POT = V(-0.9, 1.24, -4.86), KENARLAR = [[2.6, 1], [3.4, -1], [-0.6, 1], [-0.9, -1], [4.1, 1], [2, -1], [6.9, 1], [7.2, -1]].map(([z, y]) => [y * (genislik(z) - 0.5), z, y]); // borda dibi: x, z, yan
const SOZ = { cay: 8, servis: 8, bak: 10, sohbet: 8, masa: 4, halat: 4, dumen: 5, birak: 5, yol: 4, yika: 5, kedi: 4, cila: 4, ag: 4, uyku: 5, uyken: 4 }; // söz sayısı; yazısı kaptansoz.js, sesi ses/

// kestirme: ortak saatten, 26 işte bir 5 iş boyunca (aşağı yukarı yirmi dakikada bir dört dakika); gece iki kat sık
const KESTIR = 26, KES_BAS = 17, KES_SON = 21;
const BITER = { kalkti: 3.4, servis: 5.5, masa: 14.5, halat: 22.5, kupeste: 16.5 }, kupesteY = (z) => kupeste(z) + 0.04;
export const KONTAK = { x: 0.3, y: 0.93, z: -5.51 };
export function kaptanKur(tekne, golge) {
  const engel = [0, -4.4, 0.34], yer = { x: engel[0], z: engel[1], yaw: 0, hiz: 0 }, sira = SIRA, biter = BITER;
  let yol = [], hedef = null, is = '', isT = 0, vardi = false, slot = -1, adim = 0, yuru = 0, sonT = 0, bekle = 0, sonSoz = -60, sonDumen = false, sonYol = false, izT = 0, doluluk = 0, kapaliPot = false, bardakta = false, denge = 0.7, jest = 0, yasT = 0, yasli = false;
  const durum = { suruyor: false, dumende: false, surucu: '', oteki: null, oyuncu: null, bakis: 0, oltada: false, konus: false, sesli: false, cekim: false, sevinc: false, oltalar: null, uykusuz: false, pis: true, uyandir: null, kirli: null, yika: null, soyle: null, sabit: '', muhatap: null };

  // --- eşyaları
  const st = (c, r = 0.3, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const torna = (n, m) => new THREE.Mesh(new THREE.LatheGeometry(n.map(([r, y]) => new THREE.Vector2(r, y)), 18), m);
  const bardakYap = () => { const g = new THREE.Group(); // ince belli bardak, tabağıyla
    const cam = torna([[0.001, 0], [0.021, 0], [0.024, 0.012], [0.019, 0.036], [0.021, 0.052], [0.028, 0.078]], new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }));
    const cay = torna([[0.001, 0.003], [0.019, 0.003], [0.022, 0.012], [0.017, 0.036], [0.019, 0.052], [0.0235, 0.068], [0.001, 0.068]], new THREE.MeshStandardMaterial({ color: 0x8f2408, roughness: 0.15, emissive: 0x3a0d02 }));
    const tabak = torna([[0.001, -0.004], [0.03, -0.004], [0.05, 0.004]], st(0xf3efe6, 0.25)); tabak.material.side = THREE.DoubleSide;
    g.add(cay, cam, tabak); g.userData = { cay, tabak }; g.visible = false; tekne.add(g); return g; };
  const el = bardakYap(), masada = [bardakYap(), bardakYap()];
  const demlik = new THREE.Group(); { const c = st(0xd9dde0, 0.22, 0.85), s = st(0x15171a, 0.5);
    demlik.add(torna([[0.001, -0.055], [0.05, -0.055], [0.064, -0.02], [0.058, 0.025], [0.036, 0.05], [0.001, 0.058]], c));
    const t = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), s); t.position.y = 0.066;
    const em = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.013, 0.085, 10), c); em.position.set(0, 0.012, -0.085); em.rotation.x = -0.95;
    const sap = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.0075, 8, 16, Math.PI), s); sap.rotation.set(0, Math.PI / 2, 0); sap.rotation.z = 0; sap.position.set(0, 0.0, 0.06); sap.rotation.order = 'YXZ'; sap.rotation.set(0, -Math.PI / 2, -Math.PI / 2);
    const kus = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.057, 0.014, 18), st(0x2b4c8c, 0.35)); kus.position.y = 0.037; demlik.add(t, em, sap, kus); demlik.visible = false; tekne.add(demlik); }
  const akan = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0016, 1, 6).translate(0, -0.5, 0), new THREE.MeshStandardMaterial({ color: 0x9a2c0a, roughness: 0.1 })); akan.visible = false; tekne.add(akan);
  const bez = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.12, 6, 1, 5), st(0x3f7fa8, 0.95)); { const a = bez.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, a.getY(i) + Math.sin(a.getX(i) * 60) * 0.004 + Math.cos(a.getZ(i) * 70) * 0.004); bez.geometry.computeVertexNormals(); } bez.visible = false; tekne.add(bez);
  const firca = new THREE.Group(); { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 1.35, 8).translate(0, 0.675, 0), st(0xb98a4e, 0.7)), b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.045, 0.07), st(0x9a6a35, 0.7)), k = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.055), st(0x2c6fae, 0.95)); b.position.y = 0.06; k.position.y = 0.025; firca.add(s); firca.userData.bas = new THREE.Group(); firca.userData.bas.add(b, k); tekne.add(firca.userData.bas); firca.userData.bas.visible = firca.visible = false; tekne.add(firca); }
  const halat = new THREE.Group(); { const m = st(0xe7dcc0, 0.9); for (let i = 0; i < 5; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.12 + (i % 2) * 0.008, 0.0065, 6, 26), m); h.scale.y = 1.35; h.position.set(0, -0.15, (i - 2) * 0.012); h.rotation.y = (i - 2) * 0.05; halat.add(h); } halat.visible = false; tekne.add(halat); }
  const ipUcu = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 1, 6).translate(0, 0.5, 0), st(0xe7dcc0, 0.9)); ipUcu.visible = false; tekne.add(ipUcu);
  // onarılan ağ: baklava gözlü, eteği aşağı sarkar; mantarlı yakası solda
  const agParca = new THREE.Group(); { const p = [], G = 13, H = 11, n = (i, j) => { const u = i / G, w = j / H; return [-0.1 + 0.44 * u * (1 - w * 0.25) + 0.05 * w, 0.02 - 0.66 * w - 0.05 * Math.sin(u * Math.PI), -0.03 + Math.sin(u * 9 + w * 4) * 0.02 * (0.3 + w) + 0.05 * w]; };
    for (let j = 0; j < H; j++) for (let i = j % 2; i <= G; i += 2) for (const d of [-1, 1]) if (i + d >= 0 && i + d <= G) p.push(...n(i, j), ...n(i + d, j + 1));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); agParca.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x2f8f76 })));
    const yaka = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 7 }, (_, i) => V(...n(i / 6 * G, 0)))), 14, 0.005, 5), st(0xe7dcc0, 0.9)); agParca.add(yaka); for (let i = 1; i < 5; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.042, 9).rotateZ(Math.PI / 2), st(0xe8862e, 0.8)); m.position.set(...n(i / 5 * G, 0)); agParca.add(m); } agParca.visible = false; tekne.add(agParca); }
  const mekik = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.022, 0.006), st(0xd9a13a, 0.5)); mekik.visible = false; tekne.add(mekik);
  for (const e of [el, ...masada, demlik, bez, firca, firca.userData.bas, halat]) e.traverse((m) => { if (m.isMesh) { m.castShadow = golge && !m.material.transparent; } });
  // motor anahtarı: kontakta ya da kaptanın elinde; mantar şamandıralı anahtarlık
  const anahtar = new THREE.Group(); { const c = st(0xc9ccd0, 0.35), sap = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.005, 14).rotateX(Math.PI / 2).translate(0, 0, 0.034), st(0x1d1f22, 0.6)), dil = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.004, 0.036).translate(0, 0, 0.004), c), ip = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.05, 5).translate(0, -0.038, 0.036), st(0x3a3a3a, 0.8)), top = new THREE.Mesh(new THREE.SphereGeometry(0.017, 12, 9).scale(1, 1.25, 1).translate(0, -0.08, 0.036), st(0xd8542a, 0.7)); anahtar.add(sap, dil, ip, top); anahtar.visible = false; tekne.add(anahtar); }
  // yardımcının kovası ve anahtarı
  const kova = new THREE.Group(), somun = new THREE.Group(), dokulen = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.06, 1, 9, 1, true).translate(0, -0.5, 0), new THREE.MeshStandardMaterial({ color: 0xcfe6ee, roughness: 0.1, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }));
  for (const e of [kova, somun, dokulen]) e.visible = false;
  const esya = [kova, somun, dokulen, agParca, mekik, el, demlik, akan, bez, firca, firca.userData.bas, halat, ipUcu], gizle = () => esya.forEach((e) => (e.visible = false));

  // ocaktaki demliğin üst katı: eline alınca yerinden kalkar
  let ust = null;
  function pot(kalk) {
    if (kalk === kapaliPot) return;
    if (!ust) { ust = []; tekne.updateMatrixWorld(true); const ters = tekne.matrixWorld.clone().invert(), M = new THREE.Matrix4(), v = V();
      tekne.traverse((m) => { if (!m.isMesh || m.isSkinnedMesh || !['celik', 'siyah'].includes(m.material.name)) return; const a = m.geometry.attributes.position, l = [], siyah = m.material.name === 'siyah'; M.multiplyMatrices(ters, m.matrixWorld);
        for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(M); if (v.x > -1.13 && v.x < -0.7 && v.z > -4.98 && v.z < -4.74 && v.y > (siyah ? 1.09 : 1.172) && v.y < 1.34) l.push([i, a.getX(i), a.getY(i), a.getZ(i)]); }
        if (l.length) ust.push({ a, l, alt: V(POT.x, 1.16, POT.z).applyMatrix4(M.clone().invert()) }); }); }
    kapaliPot = kalk; for (const { a, l, alt } of ust) { for (const [i, x, y, z] of l) kalk ? a.setXYZ(i, alt.x, alt.y, alt.z) : a.setXYZ(i, x, y, z); a.needsUpdate = true; }
  }

  // --- yol bulma: 20 cm'lik kareler
  const N = 29, X0 = -2.8, Z0 = -8.6, M_ = 86, no = (i, j) => j * N + i;
  const insanlar = () => { const l = [...oyuncular]; if (durum.oyuncu && !durum.dumende) l.push([durum.oyuncu.x, durum.oyuncu.z, 0.4]); if (durum.oteki && sonT > gecT) l.push(durum.oteki); if (durum.ben) l.push([durum.ben.x, durum.ben.z, 0.4]); return l; };
  // güvertedeki kamışlar: [x1, z1, x2, z2] parçaları; en yakınına uzaklık
  const oltada = (x, z, en = 9) => { for (const [a, b, c, d] of durum.oltalar ?? []) { const p = c - a, q = d - b, u = sinirla(((x - a) * p + (z - b) * q) / (p * p + q * q || 1), 0, 1); en = Math.min(en, Math.hypot(x - a - p * u, z - b - q * u)); } return en; };
  const gecer = (x, z, kisi) => {
    if (z > KIC - 0.6 || Math.abs(x) > genislik(z) - 0.32 || (z < -3.2 && !kamarada(x, z) && is !== 'demir' && !(yer.z < -3.2 && !kamarada(yer.x, yer.z))) || !basilir(x, z)) return false;
    if (ESYA.some(([a, b, w, h]) => (h ? Math.abs(x - a) < w + 0.2 && Math.abs(z - b) < h + 0.2 : Math.hypot(x - a, z - b) < w + 0.2))) return false;
    if (durum.oltalar && oltada(x, z, 0.36) < 0.36) return false;
    if (sandalyeler.some((s) => Math.hypot(s.x - x, s.z - z) < 0.44) || kosede.some((e) => Math.hypot(e[0] - x, e[1] - z) < (e[5] ? 0.44 : 0.32))) return false;
    return !engeller.some((e) => e !== engel && Math.hypot(e[0] - x, e[1] - z) < Math.max(0.42, e[2])) && !(kisi && kisi.some((e) => Math.hypot(e[0] - x, e[1] - z) < 0.5));
  };
  const duzMu = (a, b, kisi) => { const u = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(u / 0.08); for (let i = 1; i < n; i++) if (!gecer(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, kisi)) return false; return true; };
  function yolBul(hx, hz) {
    const kisi = insanlar(), bi = Math.round((yer.x - X0) / KARE), bj = Math.round((yer.z - Z0) / KARE), si = Math.round((hx - X0) / KARE), sj = Math.round((hz - Z0) / KARE);
    const g = new Float32Array(N * M_).fill(1e9), ata = new Int32Array(N * M_).fill(-1), acik = [], b = no(sinirla(bi, 0, N - 1), sinirla(bj, 0, M_ - 1)); g[b] = 0; acik.push([0, b]);
    let en = b, enU = Math.hypot(bi - si, bj - sj);
    while (acik.length) {
      let k = 0; for (let i = 1; i < acik.length; i++) if (acik[i][0] < acik[k][0]) k = i;
      const [, n] = acik[k]; acik[k] = acik.at(-1); acik.pop(); const ci = n % N, cj = (n / N) | 0, u = Math.hypot(ci - si, cj - sj);
      if (u < enU) { enU = u; en = n; } if (u < 0.5) break;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const i = ci + di, j = cj + dj; if ((!di && !dj) || i < 0 || j < 0 || i >= N || j >= M_) continue;
        const x = X0 + i * KARE, z = Z0 + j * KARE, y = g[n] + Math.hypot(di, dj), m = no(i, j);
        if (y >= g[m] || (!gecer(x, z, kisi) && Math.hypot(x - yer.x, z - yer.z) > 0.35)) continue;
        if (di && dj && (!gecer(x, Z0 + cj * KARE, kisi) || !gecer(X0 + ci * KARE, z, kisi)) && Math.hypot(x - yer.x, z - yer.z) > 0.35) continue;
        g[m] = y; ata[m] = n; acik.push([y + Math.hypot(i - si, j - sj), m]);
      }
    }
    const l = []; for (let n = en; n !== -1 && n !== b; n = ata[n]) l.unshift([X0 + (n % N) * KARE, Z0 + ((n / N) | 0) * KARE]);
    if (enU < 0.8) { if (l.length) l[l.length - 1] = [hx, hz]; else l.push([hx, hz]); } // karenin ortası değil, tam yer
    const cik = []; let son = [yer.x, yer.z], i = 0; while (i < l.length) { let j = l.length - 1; while (j > i && !duzMu(son, l[j], kisi)) j--; cik.push(l[j]); son = l[j]; i = j + 1; }
    return { l: cik, tam: enU < 0.8 };
  }

  let gecT = 0, sikisik = 0, engelT = 0, kesT = 0, sonSevinc = false, tur = 0;
  const soyle = (ad, t, ara = 90) => { if (t - sonSoz < ara || !durum.soyle) return; const l = Array.from({ length: SOZ[ad] }, (_, i) => ad + (i + 1)).filter((x) => !kayitsiz.has(x)); if (durum.soyle(l[(Math.floor(oyunAn() / SLOT) + Math.floor(t / 16)) % l.length] ?? ad + 1)) sonSoz = t; };
  // oyuncunun önü (baktığı ve olta attığı yer) boş kalır
  const onunde = (x, z, uz = 2.4) => { const o = durum.oyuncu; if (!o || durum.dumende) return false; const u = Math.hypot(x - o.x, z - o.z); return u < uz && Math.abs(sar(Math.atan2(o.x - x, o.z - z) - durum.bakis)) < 0.75; };
  const bosYer = (l, uz = 0.95) => { const k = insanlar(), bos = l.filter(([x, z]) => gecer(x, z, k)), ac = bos.filter(([x, z]) => k.every((e) => Math.hypot(e[0] - x, e[1] - z) > uz)); return ac.find(([x, z]) => !onunde(x, z)) ?? ac[0] ?? bos[0] ?? l[0]; };
  // yol verir: yana, geriye en yakın boş yere çekilir
  // çarpılınca: gövde yaylanıp geri gelir (e), ayaklar birkaç santim kayar (kv); ayakta kalır
  const it = { ex: 0, ez: 0, wx: 0, wz: 0, kx: 0, kz: 0, son: -9 };
  const kay = (dx, dz) => { if (gecer(yer.x + dx, yer.z + dz)) { yer.x += dx; yer.z += dz; return true; } if (Math.abs(dx) > 1e-4 && gecer(yer.x + dx, yer.z)) { yer.x += dx; return true; } if (Math.abs(dz) > 1e-4 && gecer(yer.x, yer.z + dz)) { yer.z += dz; return true; } return false; };
  function sendele(dt) {
    it.wx += (-95 * it.ex - 9 * it.wx) * dt; it.wz += (-95 * it.ez - 9 * it.wz) * dt; it.ex = sinirla(it.ex + it.wx * dt, -0.26, 0.26); it.ez = sinirla(it.ez + it.wz * dt, -0.26, 0.26);
    if (Math.hypot(it.kx, it.kz) > 0.02) { if (!kay(it.kx * dt, it.kz * dt)) it.kx = it.kz = 0; const s = Math.exp(-6 * dt); it.kx *= s; it.kz *= s; if (yer.hiz > 0.3) yer.hiz *= s; }
    // işinin başından itildiyse, sen uzaklaşınca yerine döner
    else if (vardi && !hedef.kisi && sonT - it.son > 1.2) { const dx = hedef.x - yer.x, dz = hedef.z - yer.z, u = Math.hypot(dx, dz), o = durum.oyuncu; if (u > 0.02 && u < 0.6 && !(o && Math.hypot(o.x - yer.x, o.z - yer.z) < 0.85)) { const a = Math.min(u, 0.35 * dt); kay(dx / u * a, dz / u * a); } }
  }
  // odada kaptanı tek kişi yürütür (durum.izle: onun bildirdiği hal); öbürleri aynı işi, aynı yeri, aynı hareketi gösterir
  let isNo = 0, izNo = '', izS = -1, izledi = false;
  const H_SAYI = ['x', 'z', 'yaw', 'yan', 'y', 'sx', 'sz', 'kx', 'kz'], H_VAR = ['kisi', 'dondu', 'sirt', 'dok'], kis = (x) => Math.round(x * 1000) / 1000;
  const haber = () => [isNo, is, kis(yer.x), kis(yer.z), kis(yer.yaw), vardi ? 1 : 0, Math.round(isT * 100) / 100, slot, tur, koltuk, bardakta ? 1 : 0, Object.fromEntries([...H_SAYI.filter((n) => Number.isFinite(hedef?.[n])).map((n) => [n, kis(hedef[n])]), ...H_VAR.filter((n) => hedef?.[n]).map((n) => [n, 1])])];
  function izle(iz) {
    if (elinde) birakTasi(...yereYer()); tasi = null; yol = []; izledi = true; const no = iz.kim + iz.no, h = iz.h;
    if (no !== izNo || is !== iz.is) { izNo = no; isNo = iz.no; is = iz.is; doluluk = 0; gizle(); pot(false); hedef = { ...h }; isT = iz.T; vardi = iz.v; bardakta = iz.b; if (is === 'uyku' && h.sx != null) { oturak.x = h.sx; oturak.z = h.sz; oturak.y = h.yaw; } if (is !== 'uyku') uyandi = blok(); }
    if (iz.an !== izS) { izS = iz.an; if (vardi !== iz.v || Math.abs(isT - iz.T) > 0.45) isT = iz.T; vardi = iz.v; slot = iz.slot; tur = iz.tur; koltuk = is === 'uyku' && sandalyeler[iz.kol] ? iz.kol : -1; Object.assign(hedef, { dondu: 0, sirt: 0 }, h); }
  }
  function cekil(t) {
    const o = durum.oyuncu ?? yer, k = insanlar(), l = []; for (const u of [0.9, 1.3, 1.8, 2.4]) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, x = yer.x + Math.sin(a) * u, z = yer.z + Math.cos(a) * u; if (gecer(x, z, k) && !onunde(x, z) && k.every((e) => Math.hypot(e[0] - x, e[1] - z) > 1.05)) l.push([x, z, u + (o ? 0.6 / Math.max(0.4, Math.hypot(o.x - x, o.z - z)) : 0)]); }
    l.sort((a, b) => a[2] - b[2]); for (const [x, z] of l.slice(0, 6)) { const y = yolBul(x, z); if (!y.tam) continue; is = 'cekil'; isNo++; isT = 0; vardi = false; doluluk = 0; gizle(); pot(false); hedef = { x, z, yaw: Math.atan2(x - o.x, z - o.z), kisi: true, tam: true }; yol = y.l; bekle = 0; return true; } return false;
  }

  // --- uyku: boş bir sandalyede, oyunculardan uzakta
  let koltuk = -1, otU = 0, uyandi = -1, zor = false; /* zor: saatine bakmadan uyur */ const oturak = durum.oturak = { x: 0, z: 0, y: 0 }, onu = (s) => [s.x - Math.sin(s.y) * 0.5, s.z - Math.cos(s.y) * 0.5];
  const blok = () => Math.floor(oyunAn() / SLOT / (durum.gece ? KESTIR / 2 : KESTIR)), uykuVakti = () => { if (durum.uykusuz) return false; if (zor) return true; const n = Math.floor(oyunAn() / SLOT) % KESTIR, k = durum.gece ? n % (KESTIR / 2) + KES_BAS - 4 : n; return k >= KES_BAS && k <= KES_SON && uyandi !== blok(); };
  const bosKoltuk = () => { const k = insanlar(), o = durum.oyuncu; let en = -1, p = -9; sandalyeler.forEach((s, i) => { const [x, z] = onu(s); if (s.sabit || kamarada(s.x, s.z) || !basilir(s.x, s.z) || !gecer(x, z, k) || k.some((e) => Math.hypot(e[0] - s.x, e[1] - s.z) < 0.55)) return; const u = Math.min(4, o ? Math.hypot(o.x - s.x, o.z - s.z) : 4, ...oyuncular.map((e) => Math.hypot(e[0] - s.x, e[1] - s.z))); if (u > p) { p = u; en = i; } }); return en; };
  function uyan(t) { if (durum.izle) return is === 'uyku' && otU > 0.5; uyandi = blok(); zor = false; if (is !== 'uyku') return false; const u = otU > 0.5; koltuk = -1; if (u) basla('kalkti', t); else slot = -1; return u; }

  function basla(ad, t) {
    if (is === 'uyku' && otU > 0.5 && ad !== 'uyku') { uyandi = blok(); zor = false; }
    if (ad === 'uyku') { koltuk = bosKoltuk(); if (koltuk < 0) { zor = false; uyandi = blok(); ad = 'kupeste'; } } else koltuk = -1;
    if (elinde && ad !== 'kovakoy') birakTasi(...yereYer()); if (!['kovaal', 'kovakoy'].includes(ad) && tasi && (ad !== tasi.ad || elinde)) tasi = null; // iş yarıda kesildi
    const o = durum.oyuncu; if (ad === 'cay' && o && !durum.dumende && Math.hypot(o.x + 0.4, o.z + 4.8) < 1) ad = 'kupeste'; is = ad; isNo++; isT = 0; vardi = false; doluluk = 0; gizle(); pot(false);
    if (ad === 'cay') { hedef = { x: -0.4, z: -4.8, yaw: Math.PI / 2 }; soyle('cay', t); }
    else if (ad === 'servis' || ad === 'masa') { const [x, z] = bosYer(ad === 'masa' && masada.some((m) => m.visible && m.position.x > 0) ? [[-1, 0], [1, 0]].map(MY) : [[1, 0], [-1, 0]].map(MY)); hedef = { x, z, yaw: x > 0 ? Math.PI / 2 : -Math.PI / 2, yan: Math.sign(x) }; if (ad === 'masa') soyle('masa', t, 200); }
    else if (ad === 'bagla') { const [x, z] = bosYer([[1.7, 1.45], [1.7, 3.6], [1.5, 0.6]], 0.7); hedef = { x, z, yaw: -Math.PI / 2 - 0.15 }; }
    else if (ad === 'supur') { const n = GUVERTE.length, b = Math.abs(slot * 3 + tur * 2) % n, [x, z] = tasi?.ad === ad ? [tasi.x, tasi.z] : bosYer(GUVERTE.map((_, i) => GUVERTE[(b + i) % n]), 1.5), y0 = x > 0 ? 0.6 + tur : -0.6 - tur; hedef = { x, z, yaw: tasi?.ad === ad ? tasi.yaw : acikYon(x, z, [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 2.3, -2.3, 3.1].map((e) => y0 + e)) }; if (!tur && !tasi) soyle(ad, t, 200); }
    else if (KENAR_ISI.includes(ad)) { const n = KENARLAR.length, b = Math.abs(slot * 5 + (ad === 'halat' ? 3 : ad === 'ag' ? 1 : tur)) % n, [x, z, y] = bosYer(KENARLAR.map((_, i) => KENARLAR[(b + i + n) % n]), 1.6); hedef = { x, z, yaw: ad === 'halat' ? y * 0.6 : -y * Math.PI / 2, y: kupesteY(z), yan: y }; if (ad === 'mola') hedef.yaw = y * Math.PI / 2 - y * 0.4; if (ad === 'kupeste') { if (!tur) soyle(slot % 2 ? 'cila' : 'bak', t); } else soyle(ad, t, 200); }
    else if (ad === 'uyku') { const s = sandalyeler[koltuk], [x, z] = onu(s); hedef = { x, z, yaw: s.y, sx: s.x, sz: s.z }; oturak.x = s.x; oturak.z = s.z; oturak.y = s.y; soyle('uyku', t, 5); }
    else if (ad === 'kalkti') hedef = { x: yer.x, z: yer.z, yaw: yer.yaw };
    else if (ad === 'uyandir') { const k = durum.uyandir, [x, z] = bosYer([0, 0.8, -0.8, 1.6, -1.6, 2.4].map((e) => [k.x - Math.sin(k.yaw + e) * 0.72, k.z - Math.cos(k.yaw + e) * 0.72]), 0.6); hedef = { x, z, yaw: Math.atan2(x - k.x, z - k.z) }; }
    else if (ad === 'dumen') hedef = { x: 0, z: -5.05, yaw: 0 };
    else if (ad === 'mangal') { const [x, z] = bosYer([[0.62, 0], [0.6, -0.28], [0.6, 0.2], [0.75, -0.5]].map(([a, b]) => [MANGAL.x + a, MANGAL.z + b]), 0.5); hedef = { x, z, yaw: Math.atan2(x - MANGAL.x, z - MANGAL.z) }; }
    else if (ad === 'demir') hedef = { x: 0, z: -7.72, yaw: 0 };
    else if (ad === 'anahtar') { const k = insanlar(), [x, z] = [[0.1, -5.05], [0.42, -4.95], [-0.42, -4.95], [0.42, -4.5], [-0.42, -4.5], [0, -4.4]].find(([a, b]) => gecer(a, b, k)) ?? [0.1, -5.05]; hedef = { x, z, yaw: Math.atan2(x - KONTAK.x, z - KONTAK.z) }; }
    else if (ad === 'yika') { const k = durum.kirli, a = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [k.x + Math.sin(i * 0.785) * 0.7, k.z + Math.cos(i * 0.785) * 0.7]), o = durum.oyuncu, uzak = o ? a.filter(([x, z]) => Math.hypot(x - o.x, z - o.z) > 1.15) : a; const temiz = (uzak.length ? uzak : a).filter(([x, z]) => !kapali(x, z, Math.atan2(x - k.x, z - k.z))); const [x, z] = bosYer(temiz.some((e) => gecer(...e, insanlar())) ? temiz : uzak.length ? uzak : a); hedef = { x, z, yaw: Math.atan2(x - k.x, z - k.z), kx: k.x, kz: k.z }; if (!tasi) soyle(mico && k.su ? 'su' : 'yika', t); }
    else if (ad === 'kovaal' || ad === 'kovakoy') { const [kx, kz] = ad === 'kovaal' ? tasi.kova : tasi.yeni, [x, z] = yaninda(kx, kz); hedef = { x, z, yaw: Math.atan2(x - kx, z - kz) }; }
    else if (ad === 'konus' && o && !durum.dumende && Math.hypot(yer.x - o.x, yer.z - o.z) < 2.3 && kamarada(yer.x, yer.z) === kamarada(o.x, o.z) && !engeller.some((e) => e !== engel && Math.hypot(e[0] - yer.x, e[1] - yer.z) < 0.3)) hedef = { x: yer.x, z: yer.z, yaw: Math.atan2(yer.x - o.x, yer.z - o.z), kisi: true };
    else { // sohbet ve izle: oyuncunun yanına
      const p = o && !durum.dumende ? o : { x: 0.6, z: 1 }, uz = ad === 'izle' ? 1.45 : 1.25, a = [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9, 2.6].map((e) => { const c = (ad === 'konus' ? durum.bakis + Math.PI : Math.atan2(-p.x, (p.z > 0 ? -0.4 : 0.6))) + e; return [p.x + Math.sin(c) * uz, p.z + Math.cos(c) * uz]; }), [x, z] = ad === 'konus' ? a.find((e) => gecer(...e, insanlar())) ?? a[0] : bosYer(kamarada(p.x, p.z) ? [[0.6, -2.3], [-0.6, -2.3]] : a);
      hedef = { x, z, yaw: Math.atan2(x - p.x, z - p.z), kisi: true };
    }
    if (is === ad) { ({ l: yol, tam: hedef.tam } = yolBul(hedef.x, hedef.z)); bekle = 0; }
  }

  // --- fırçanın önü: silinecek yerde eşya varsa başka yönden silinir, kova duruyorsa önce kenara alınır
  let tasi = null, elinde = false; // tasi: { ad, x, z, yaw, kova: [x, z], yeni: [x, z] }
  const firca2 = (x, z, yaw, px, pz, r) => { const c = Math.cos(yaw), s = Math.sin(yaw), a = px - x, b = pz - z, lx = a * c - b * s, lz = a * s + b * c; return Math.abs(lx) < 0.36 + r && lz < -0.42 + r && lz > -1.22 - r; };
  const benimKova = (e) => { const k = durum.kovam?.nerede(); return !!k && e[5] && Math.hypot(e[0] - k[0], e[1] - k[1]) < 0.05; };
  const kapali = (x, z, yaw) => kosede.reduce((n, e) => n + (!benimKova(e) && firca2(x, z, yaw, e[0], e[1], 0.17) ? 1 : 0), 0) + sandalyeler.reduce((n, e) => n + (firca2(x, z, yaw, e.x, e.z, 0.22) ? 1 : 0), 0)
    + [[-0.3, -0.7], [0.3, -0.7], [-0.3, -1.1], [0.3, -1.1]].reduce((n, [a, b]) => { const px = x + a * Math.cos(yaw) + b * Math.sin(yaw), pz = z - a * Math.sin(yaw) + b * Math.cos(yaw); return n + (Math.abs(px) > genislik(pz) - 0.2 || !basilir(px, pz) || ESYA.some(([ex, ez, w, h]) => (h ? Math.abs(px - ex) < w && Math.abs(pz - ez) < h : Math.hypot(px - ex, pz - ez) < w)) ? 1 : 0); }, 0);
  const acikYon = (x, z, l) => { let en = l[0], az = 99; for (const y of l) { const n = kapali(x, z, y); if (n < az) { az = n; en = y; if (!n) break; } } return en; };
  const yaninda = (kx, kz) => { const k = insanlar(), l = []; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, x = kx + Math.sin(a) * 0.52, z = kz + Math.cos(a) * 0.52; if (gecer(x, z, k)) l.push([x, z, Math.hypot(x - yer.x, z - yer.z)]); } return l.sort((a, b) => a[2] - b[2])[0] ?? [yer.x, yer.z]; };
  // iş yarıda kesilirse kovayı yanı başındaki ilk boş yere bırakır, eski yerine ışınlamaz
  const yereYer = () => { for (const u of [0.5, 0.65, 0.85, 1.1]) for (let i = 0; i < 12; i++) { const a = yer.yaw + Math.PI + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 6, x = yer.x + Math.sin(a) * u, z = yer.z + Math.cos(a) * u; if (durum.kovam2.bos(x, z)) return [x, z]; } return tasi?.kova ?? [yer.x, yer.z]; };
  const birakTasi = (x, z) => { if (elinde) { elinde = false; durum.kovam2?.koy(x, z, yer.yaw); } };

  const v1 = V(), v2 = V(), q1 = new THREE.Quaternion(), kd = (x, y, z) => { const s = Math.sin(yer.yaw), c = Math.cos(yer.yaw), a = x - yer.x, b = z - yer.z; return V(a * c - b * s, y - ZEMIN, a * s + b * c); }; // tekne -> kaptanın uzayı
  // fırçanın başı yerdeki eşyanın içine girmez, kenarından dolanır
  const etrafi = (b) => { const c = Math.cos(yer.yaw), s = Math.sin(yer.yaw); const it_ = (ex, ez, r) => { const a = ex - yer.x, d = ez - yer.z, lx = a * c - d * s, lz = a * s + d * c, dx = b.x - lx, dz = b.z - lz, u = Math.hypot(dx, dz) || 0.01; if (u < r) { b.x = lx + dx / u * r; b.z = lz + dz / u * r; } }; for (const e of kosede) it_(e[0], e[1], 0.31); for (const e of sandalyeler) it_(e.x, e.z, 0.36); };
  const avuc = (k, y, c) => { k.p['el' + y].updateWorldMatrix(true, false); return tekne.worldToLocal(k.p['el' + y].localToWorld(c.copy(AVUC[y]))); };
  const Y = V(0, 1, 0);

  function guncelle(t, k, alkis) {
    const dt = sinirla(t - sonT, 0, 0.25), o = durum.oyuncu; sonT = t; isT += dt; if (durum.don != null && vardi) { isT = Math.min(isT, durum.don); bardakta ||= is === 'servis' && isT < 0.3; } // sabit ve don: yalnız deneme
    const iz = durum.izle; if (iz) izle(iz); else if (izledi) { izledi = false; bekle = 0; sonDumen = durum.dumende; if (!vardi) ({ l: yol } = yolBul(hedef.x, hedef.z)); }
    // --- ne yapsın
    const yeniSlot = Math.floor(oyunAn() / SLOT), gunluk0 = sira[((yeniSlot % sira.length) + sira.length) % sira.length], gunluk = uykuVakti() ? 'uyku' : durum.yagmur && ['kova', 'supur', 'mola'].includes(gunluk0) ? 'kontrol' : !durum.pis && ['kova', 'supur'].includes(gunluk0) ? TEMIZKEN[Math.abs(yeniSlot) % TEMIZKEN.length] : gunluk0; // yağmurda ve temizken güverte yıkanmaz
    if (!iz) {
    if (elinde && isT < 14) { if (is === 'kovaal' && vardi && isT > 1.5) basla('kovakoy', t); } // elindeki kovayı yere koymadan başka işe geçmez
    else if (is === 'kovakoy' && vardi && isT < 1.7) { /* doğruluyor */ }
    else if (is === 'kovaal' && !durum.gorev && !durum.konus && (vardi ? isT < 1.5 : isT < 14)) { /* kovaya gidiyor, alıyor */ }
    else if (['kovaal', 'kovakoy'].includes(is) && !durum.gorev && !durum.konus) { const ad = is === 'kovakoy' && !elinde && tasi && (tasi.ad !== 'yika' || (durum.kirli && durum.yika)) ? tasi.ad : gunluk; if (ad === gunluk && ad !== tasi?.ad) tasi = null; basla(ad, t); }
    else if (durum.sabit) { if (is !== durum.sabit) basla(durum.sabit, t); }
    else if (durum.suruyor && !durum.dumende && !durum.surucu) { if (is !== 'dumen') basla('dumen', t); }
    else if (durum.gorev) { if (is !== durum.gorev) basla(durum.gorev, t); } // demir ve anahtar: kaptanizin.js
    else if (durum.konus) { if (is !== 'konus' || (vardi && o && Math.hypot(yer.x - o.x, yer.z - o.z) > 3)) basla('konus', t); }
    else if (durum.uyandir) { if (is !== 'uyandir') basla('uyandir', t); }
    else if (is === 'uyku' && gunluk === 'uyku' && koltuk >= 0 && Math.hypot(sandalyeler[koltuk].x - hedef.sx, sandalyeler[koltuk].z - hedef.sz) < 0.05) { slot = yeniSlot; }
    else if (is === 'uyku' && otU > 0.5) { uyandi = blok(); basla('kalkti', t); soyle('uyken', t, 0); }
    else if (is === 'kalkti' && isT < BITER.kalkti) { /* geriniyor */ }
    else if (durum.asci) { if (is !== 'mangal') basla('mangal', t); }
    else if (engelT > 0 && cekil(t)) { engelT = 0; }
    else if (is === 'cekil' && (!vardi || isT < 2.5 || (o && isT < 25 && Math.hypot(yer.x - o.x, yer.z - o.z) < 1.9))) { /* yol veriyor */ }
    else if (durum.kirli && durum.yika) { if (is !== 'yika' || (vardi && isT > 3 && Math.hypot(hedef.kx - durum.kirli.x, hedef.kz - durum.kirli.z) > 0.55)) basla('yika', t); }
    else if (durum.cekim && o && !kamarada(o.x, o.z)) { izT += dt; if (izT > 3 && (is !== 'izle' || (vardi && Math.hypot(yer.x - o.x, yer.z - o.z) > 2.6))) { basla('izle', t); } }
    else if (durum.sevinc && is === 'izle') { /* yerinde sevinir */ }
    else if (is === 'cay' && (vardi ? isT <= 9.2 : isT < 20)) { /* çayı yarım bırakmaz */ }
    else if (is === 'cay' && vardi) { bardakta = true; basla('servis', t); }
    else if (is === 'servis' && (!vardi || isT < 5)) { /* çay elinde, masaya */ }
    else if (yeniSlot !== slot || ['', 'dumen', 'demir', 'bagla', 'anahtar', 'yika', 'izle', 'konus', 'cekil', 'uyku', 'uyandir', 'mangal'].includes(is)) { slot = yeniSlot; tur = 0; basla(gunluk, t); }
    else if (vardi && isT > (biter[is] ?? 1e9)) { tur++; basla('kupeste', t); tur = tur || 1; } // işi biten eline bezi alır, küpeştede yer değiştirir
    if (!durum.cekim) izT = 0;
    sonSevinc = durum.sevinc;
    { // üstüne gelene hemen, önünde durduğuna az sonra yol verir
      const u = o && !durum.dumende ? Math.hypot(o.x - yer.x, o.z - yer.z) : 9; let k = u < (is === 'yika' && !durum.oltada ? 0.5 : 0.72) ? 0.25 : u < 2 && durum.oltada && onunde(yer.x, yer.z, 2) ? 1 : 0; if (is === 'dumen' || is === 'demir' || is === 'bagla' || is === 'anahtar' || is === 'konus' || is === 'uyku' || is === 'kalkti' || is === 'uyandir' || (is === 'cekil' && !vardi)) k = 0; else if (!k && durum.oltalar && yer.z > -3.1 && oltada(yer.x, yer.z, 0.3) < 0.3) k = 0.4;
      if (!k) kesT = 0; else kesT += dt; engelT = k && kesT > k ? 1 : 0; }
    if (durum.dumende !== sonDumen) { if (!durum.dumende) soyle('birak', t, 4); sonDumen = durum.dumende; }
    }

    // --- yürüyüş
    const acele = is === 'dumen' || is === 'demir' || is === 'bagla' || is === 'anahtar' || is === 'izle' || durum.dumende && yer.z < -4, enHiz = durum.gorev ? 1.85 : acele ? 1.65 : is === 'servis' ? 0.8 : 0.95; let ist = 0, yon = iz ? iz.yaw : hedef.yaw;
    if (iz) { // yürütenin gösterdiği yere yumuşakça gider
      const dx = iz.x - yer.x, dz = iz.z - yer.z, u = Math.hypot(dx, dz), a = u > 3 ? u : Math.min(u, Math.min(2.6, u * 6) * dt); if (u > 1e-4) { yer.x += dx / u * a; yer.z += dz / u * a; } const v = u > 3 || u < 0.012 || !dt ? 0 : a / dt; yer.hiz += (v - yer.hiz) * (1 - Math.exp(-dt * 10));
    } else if (yol.length) {
      const [hx, hz] = yol[0], dx = hx - yer.x, dz = hz - yer.z, u = Math.hypot(dx, dz), son = yol.length === 1;
      if (u < (son ? 0.03 : 0.12)) yol.shift();
      else {
        yon = Math.atan2(-dx, -dz); const f = son && u < 0.16 ? 0 : Math.abs(sar(yon - yer.yaw)); ist = enHiz * sinirla(1.25 - f * 1.1, 0.06, 1) * (son ? sinirla(u / 0.45, 0.22, 1) : 1); if (son && u < 0.16) yon = hedef.yaw;
        const n = Math.min(u, 0.42), ox = yer.x + dx / u * n, oz = yer.z + dz / u * n;
        if (insanlar().some((e) => { const y = Math.hypot(e[0] - ox, e[1] - oz); return y < 0.5 && y < Math.hypot(e[0] - yer.x, e[1] - yer.z); })) { ist = 0; if ((sikisik += dt) > 3.4) { sikisik = 0; gecT = t + 1.6; } if ((bekle += dt) > 1.1) { bekle = 0; ({ l: yol } = yolBul(hedef.x, hedef.z)); } } // önüne biri çıktı: durur, sonra dolanır
      }
    }
    if (!iz && !yol.length && !vardi) { vardi = true; isT = 0; if (is === 'dumen' && durum.suruyor) soyle('yol', t, 25); if (is === 'servis') soyle('servis', t, 6); if (is === 'sohbet') soyle('sohbet', t); }
    if (!iz && vardi && hedef.kisi && o && !durum.dumende) { const u = Math.hypot(o.x - yer.x, o.z - yer.z); if (u < 4) hedef.yaw = Math.atan2(yer.x - o.x, yer.z - o.z); }
    { const h = is === 'uyku' && vardi && Math.abs(sar(hedef.yaw - yer.yaw)) < 0.15 ? 1 : 0; otU = sinirla(otU + (h ? 0.9 : -1.1) * dt, 0, 1); if (otU > 0.05 && !h) { ist = 0; yon = yer.yaw; } } // sandalyeden doğrulmadan yürümez
    if (!iz) yer.hiz += sinirla(ist - yer.hiz, -3.5 * dt, 2.2 * dt);
    if (iz) { /* yeri yukarıda */ } else if (yol.length && yer.hiz > 0.01) { const dx = yol[0][0] - yer.x, dz = yol[0][1] - yer.z, u = Math.hypot(dx, dz) || 1, a = Math.min(u, yer.hiz * dt); yer.x += dx / u * a; yer.z += dz / u * a; } else if (!yol.length) yer.hiz = Math.max(0, yer.hiz - 4 * dt);
    const donus = sar(yon - yer.yaw); yer.yaw = sar(yer.yaw + donus * (1 - Math.exp(-dt * (yer.hiz > 0.1 ? 6 : 4))));
    const doner = Math.abs(donus) > 0.35 && yer.hiz < 0.15; // yerinde dönerken küçük adımlar atar
    yuru += ((yer.hiz > 0.08 ? 1 : doner ? 0.35 : 0) - yuru) * (1 - Math.exp(-dt * 8)); adim += Math.PI * 2 * dt * (doner ? 1.1 : yer.hiz / cevrimBoyu(yer.hiz));
    // tekne yatınca kişi dik durmaya çalışır; küpeşteye dayanan tekneyle yatar
    const dayali = vardi && ['kupeste', 'kontrol', 'demir', 'masa'].includes(is); denge += ((dayali ? 0.2 : 0.75) - denge) * Math.min(1, dt * 2); yasT += ((yasli ? 1 : 0) - yasT) * Math.min(1, dt * 2.2);
    { const c = Math.cos(yer.yaw), s = Math.sin(yer.yaw), rx = tekne.rotation.x, rz = tekne.rotation.z; k.g.rotation.order = 'YXZ'; k.g.rotation.x = -denge * (rx * c - rz * s) + yasT * 0.05; k.g.rotation.z = -denge * (rx * s + rz * c); }
    if (dt) { let n = Math.ceil(dt / 0.02); const h = dt / n; while (n--) sendele(h); }
    if (Math.abs(it.ex) + Math.abs(it.ez) > 1e-4) { const c = Math.cos(yer.yaw), s = Math.sin(yer.yaw), ax = it.ez, az = -it.ex; k.g.rotation.x += ax * c - az * s; k.g.rotation.z += ax * s + az * c; }
    k.g.position.set(yer.x + Math.sin(yer.yaw) * 0.27 * yasT, ZEMIN, yer.z + Math.cos(yer.yaw) * 0.27 * yasT); k.g.rotation.y = k.yaw = yer.yaw; engel[0] = yer.x; engel[1] = yer.z;
    if (otU > 0.5) { engel[0] = oturak.x; engel[1] = oturak.z; }
    if (otU) { const u = yum(otU); k.g.position.x += (oturak.x + Math.sin(oturak.y) * 0.04 - yer.x) * u; k.g.position.z += (oturak.z + Math.cos(oturak.y) * 0.04 - yer.z) * u; }

    // --- eller
    const w = vardi && yer.hiz < 0.2, ek = { yur: { hiz: Math.max(0.35, yer.hiz), x: 0, z: -1 }, is: is + (w ? 1 : 0) }; let durus = 'ayakta', bak = null; gizle(); yasli = false; if (yol.length && Math.abs(donus) > 0.12) bak = sinirla(donus, -0.9, 0.9); // baş gideceği yöne önce döner
    if (o && !durum.dumende) { const u = Math.hypot(o.x - yer.x, o.z - yer.z), q = sar(Math.atan2(yer.x - o.x, yer.z - o.z) - yer.yaw); if (u < 3.2 && Math.abs(q) < 1.6 && (sonT - it.son < 3 || ['sohbet', 'izle', 'konus', 'cekil'].includes(is))) bak = q; }
    // birbiriyle konuşurken başını ötekine çevirir
    if (durum.muhatap && !durum.konus) { const m = durum.muhatap, q = sar(Math.atan2(yer.x - m.x, yer.z - m.z) - yer.yaw); if (Math.abs(q) < 2.1) bak = sinirla(q, -1.1, 1.1); }
    const bardakD = () => ({ p: V(0.15, 0.98 + Math.sin(t * 1.5) * 0.003, -0.34), r: V(0, 1, 0), f: V(-0.75, 0, -0.65), tut: 'bardak' });
    let dok = 0, pt = 0;
    if (is === 'mola') ek.el = { D: bardakD() };
    if (otU > 0.35) { // sandalyede: çenesi göğsünde, elleri kucağında; soluğu ağır
      const u = is === 'uyku' ? yum((isT - 2.5) / 3) : 0, ne = Math.sin(isT * 1.45); ek.don = 0; ek.uyku = u; ek.basX = -0.52 * u + ne * 0.025 * u; ek.egil = -0.1 * u + ne * 0.018 * u; ek.yatir = 0.16 * u; bak = 0;
      ek.el = { D: { p: V(0.05, 0.62 + ne * 0.004, -0.27), r: V(-0.9, 0.2, -0.3), f: V(-0.5, -0.1, -0.85), tut: 'gevsek' }, S: { p: V(-0.05, 0.6 + ne * 0.004, -0.24), r: V(0.9, 0.2, -0.3), f: V(0.5, -0.1, -0.85), tut: 'gevsek' } };
      if (u > 0.9 && ne > 0.2 && !hedef.solu) { hedef.solu = true; durum.horla?.(yer); } else if (ne < 0) hedef.solu = false; }
    else if (is === 'kalkti' && w) { const u = yum((isT - 0.9) / 0.7) * (1 - yum((isT - 2.6) / 0.7)), a = V(0.24, 0.8, -0.14).lerp(V(0.3, 1.86, -0.02), u); ek.el = { D: { p: a, r: V(-0.4, 0.5, 0.3), f: V(0, u > 0.5 ? 1 : -0.6, -0.4), tut: 'yumruk' }, S: { p: V(-a.x, a.y - 0.03, a.z), r: V(0.4, 0.5, 0.3), f: V(0, u > 0.5 ? 1 : -0.6, -0.4), tut: 'yumruk' } }; ek.egil = 0.12 * u; ek.basX = 0.22 * u; ek.uyku = u * 0.8; bak = 0; } // gerinir
    if (is === 'uyandir' && w) { const s = Math.sin(isT * 9) * 0.03, u = yum(isT / 0.5); ek.el = { D: { p: V(0.24, 0.8, -0.14).lerp(V(0.1 + s, 0.98, -0.5), u), r: V(-0.7, 0.4, -0.2), f: V(-0.1, -0.2, -1), tut: 'acik' } }; ek.egil = -0.4 * u; ek.basX = -0.1; bak = 0; if (!iz && isT > 0.3 && !hedef.dedi) { hedef.dedi = true; soyle('uyandir', t, 0); } if (!iz && isT > 2.2 && !hedef.oldu) { hedef.oldu = true; durum.uyandirdi?.(); } } // omzuna dokunur
    // kovayı kulpundan alır: çömelir, tutar, doğrulur; yeni yerine aynı hareketle bırakır
    if (is === 'kovaal' || is === 'kovakoy') { const al = is === 'kovaal', in_ = al ? (w ? yum(isT / 0.75) * (1 - yum((isT - 0.85) / 0.65)) : 0) : w ? yum(isT / 0.75) * (1 - yum((isT - 1) / 0.6)) : 0, yuk = al ? (isT > 0.8 && w) : !w || isT < 0.9;
      const p = V(0.3, 0.8, -0.06).lerp(V(0.04, 0.5, -0.5), in_); if (in_ > 0.01 || yuk) ek.el = { D: { p, r: V(-0.9, 0.05, -0.3), f: V(0, -0.9, -0.25), tut: 'kamis' } }; ek.egil = -0.82 * in_; ek.cok = 1.05 * in_; ek.basX = -0.3 * in_; if (in_ > 0.3) bak = 0;
      if (!iz && al && w && isT > 0.8 && !elinde) { durum.kovam2 = durum.kovam; elinde = !!durum.kovam?.al(); if (!elinde) isT = Math.max(isT, 1.5); }
      if (!al && w && isT > 0.9 && elinde) birakTasi(...tasi.yeni); }
    const tasir = V(0.33, 0.65, -0.05); // işe giderken aleti elindedir
    if (is === 'kova' && !w) ek.kova = [tasir, 0, 0, false];
    if (is === 'kontrol' && !w) ek.somun = 0;
    if (is === 'supur' && !w) { const y = V(0.05, 1, 0.2).normalize(), p = V(0.27, 0.2, -0.16); ek.el = { D: { p: p.clone().addScaledVector(y, 0.6), r: y, f: V(-0.15, -0.25, -0.95), tut: 'kamis' } }; ek.firca = [p, y]; }
    if (is === 'mola' && w) { const d = isT % 8, u = yum((d - 4) / 0.8) * (1 - yum((d - 5.8) / 0.8)); ek.el.D.p.lerp(V(0.035, 1.43, -0.2), u); ek.basX = 0.12 * u; doluluk = sinirla(1 - isT / 55, 0.1, 1); bak ??= Math.sin(t * 0.3) * 0.4; }
    else if (is === 'kova' && w) { // kovayı iple denize salar, el değiştirerek çeker, dönüp güverteye döker
      const d = isT, ic = yum((d - 7.6) / 0.9), don = d > 8.4, bos = yum((d - 10.4) / 0.6) * (1 - yum((d - 12.2) / 0.8)), sal = yum((d - 0.6) / 1.8), cek = yum((d - 3.2) / 4.2), ky = hedef.y - ZEMIN;
      if (don && !hedef.dondu) { hedef.dondu = true; hedef.yaw += Math.PI * 0.86 * hedef.yan; }
      if (d < 8.4) { const y = ky + 0.05 - 0.95 * sal * (1 - cek), a = d * 4.4, c = d > 3.2 && d < 7.4 ? Math.sin(a) : 0; ek.kova = [V(0, y + 0.22 * ic, -0.76 + 0.36 * ic).lerp(tasir, 1 - yum(d / 0.6)), 0, d > 2.8 ? 1 : 0, ic < 0.5]; ek.el = { D: { p: V(0.04, ky + 0.3 + c * 0.11, -0.44), r: V(-0.75, 0.35, -0.4), f: V(-0.25, -0.35, -0.9), tut: 'kamis' }, S: { p: V(-0.04, ky + 0.3 - c * 0.11, -0.44), r: V(0.75, 0.35, -0.4), f: V(0.25, -0.35, -0.9), tut: 'kamis' } }; ek.egil = -0.32 * (1 - ic) + c * 0.03; ek.basX = -0.3; bak = 0; if (d > 2.5 && !hedef.sap) { hedef.sap = true; durum.dal?.(yer.x + hedef.yan * 0.8, yer.z); } }
      else if (d >= 13.4) ek.kova = [V(0, 0.9, -0.42).lerp(tasir, yum((d - 13.4) / 0.7)), 0, 0, false];
      else { ek.kova = [V(0, 0.9 - 0.12 * bos, -0.42), bos * 1.75, bos > 0.7 ? 0 : 1, false]; ek.el = { D: { p: V(0.13, 0.86, -0.4), r: V(-0.95, 0.1, -0.2), f: V(-0.1, 0.1, -1), tut: 'gevsek' }, S: { p: V(-0.13, 0.86, -0.4), r: V(0.95, 0.1, -0.2), f: V(0.1, 0.1, -1), tut: 'gevsek' } }; ek.egil = -0.2 - 0.25 * bos; ek.cok = 0.3 * bos; ek.basX = -0.3; bak = 0; ek.dok = d > 10.8 && d < 12; if (ek.dok && !hedef.dok) { hedef.dok = true; durum.islat?.(yer.x - Math.sin(yer.yaw) * 0.85, yer.z - Math.cos(yer.yaw) * 0.85); } }
    }
    else if (is === 'kontrol' && w) { // küpeştenin cıvatasını sıkar
      const d = isT % 2.4, c = yum(d / 1.1) * (1 - yum((d - 1.5) / 0.7)), ky = hedef.y - ZEMIN; ek.somun = c; ek.el = { D: { p: V(0.12 + 0.1 * c, ky - 0.02 - 0.1 * c, -0.42), r: V(-0.6, 0.6, -0.2), f: V(-0.5, 0.1, -0.85), tut: 'kamis' }, S: { p: V(-0.2, ky + 0.035, -0.45), r: V(0.9, 0.1, -0.3), f: V(0.1, -0.2, -1), tut: 'acik' } }; ek.egil = -0.55; ek.cok = 1; ek.basX = -0.25; bak = 0.05;
    }
    else if (is === 'dumen' && w) { durus = 'dumen'; bak = bak === null ? Math.sin(t * 0.17) * 0.07 : bak; }
    else if (is === 'demir' && w) { // ırgatın başında eğilir, zinciri iki elle çeker
      const a = isT * 3.4, c = Math.sin(a), u = yum(isT / 0.6); ek.el = { D: { p: V(0.2, 0.8, -0.2).lerp(V(0.08, 0.6 + c * 0.1, -0.47 + c * 0.04), u), r: V(-0.8, 0.3, -0.4), f: V(-0.1, -0.5, -0.85), tut: 'kamis' }, S: { p: V(-0.2, 0.8, -0.2).lerp(V(-0.08, 0.6 - c * 0.1, -0.47 - c * 0.04), u), r: V(0.8, 0.3, -0.4), f: V(0.1, -0.5, -0.85), tut: 'kamis' } }; ek.egil = (-0.8 + c * 0.05) * u; ek.cok = 1.1 * u; ek.basX = -0.25 * u; bak = 0;
    } else if (is === 'mangal' && w) { // sağ elde maşa: közün üstünde gezdirir, arada doğrulup bekler
      const u = yum(isT / 0.7), d = isT % 9, a = yum(d / 0.6) * (1 - yum((d - 5.4) / 0.8)), h = V(0.16 + Math.sin(isT * 1.7) * 0.07, 1.14 + Math.sin(isT * 3.3) * 0.02, -0.42); ek.el = { D: { p: V(0.22, 0.82, -0.16).lerp(h, u * (0.35 + 0.65 * a)), r: V(-0.7, 0.35, -0.2), f: V(-0.05, -0.35, -0.93), tut: 'kamis' } }; ek.egil = -0.1 * u * a; ek.basX = -0.32 * u; bak = 0;
    } else if (is === 'anahtar' && w) { // cebinden çıkarır, kontağa sokar, çevirir
      const u = yum((isT - 0.5) / 0.6) * (1 - yum((isT - 2.3) / 0.6)), cev = yum((isT - 1.3) / 0.3), h = kd(KONTAK.x, KONTAK.y, KONTAK.z + 0.09), uz = Math.hypot(h.x, h.z); if (uz > 0.56) { h.x *= 0.56 / uz; h.z *= 0.56 / uz; } ek.el = { D: { p: V(0.2, 0.86, -0.1).lerp(h, u), r: V(-0.75 + cev * 0.6, 0.35 + cev * 0.45, -0.3), f: V(-0.1, 0, -1), tut: 'kamis' } }; ek.egil = -0.22 * u; ek.basX = -0.35 * u; bak = 0;
    }
    else if (is === 'cay' && w) { // demliği alır, bardağa doldurur, geri koyar
      const al = yum((isT - 0.5) / 0.7), kal = yum((isT - 1.5) / 1), geri = yum((isT - 6.6) / 0.9), bit = yum((isT - 7.9) / 0.7); pt = kal * (1 - geri); dok = yum((isT - 2.6) / 0.5) * (1 - yum((isT - 5.9) / 0.5));
      const a = kd(POT.x + 0.085, POT.y, POT.z), b = V(-0.13, 1.17, -0.36), s = a.lerp(b, pt); if (al < 1) s.lerp(V(-0.24, 0.85, -0.2), 1 - al); if (bit) s.lerp(V(-0.24, 0.72, -0.1), bit);
      const eg = dok * 0.75; ek.el = { S: { p: s, r: V(0.12, Math.cos(eg), -Math.sin(eg) * 0 + 0.05), f: V(0.1, -0.15, -1), tut: isT > 1 && isT < 7.6 ? 'kamis' : 'gevsek' }, D: { ...bardakD(), p: V(0.02, 0.985, -0.42), f: V(-0.6, 0, -0.75) } }; if (isT < 1.4) ek.el.D.p.lerp(V(0.16, 0.95, -0.4), 1 - al);
      ek.egil = -0.1 + 0.05 * pt; ek.basX = -0.42; bak = -0.05; doluluk = sinirla((isT - 3) / 2.9, 0, 1);
    } else if (is === 'servis') {
      if (!vardi || isT < 1.5) ek.el = { D: bardakD() };
      if (w && isT < 2.4) { const u = yum((isT - 0.3) / 1) * (1 - yum((isT - 1.6) / 0.7)), h = bardakD(); h.p.lerp(V(0.02 + 0.05 * hedef.yan, MASA_UST - ZEMIN + 0.045, -0.43), u); ek.el = { D: h }; ek.egil = -0.52 * u; ek.cok = 0.3 * u; ek.basX = -0.2; bak = 0; }
    } else if (is === 'masa' && w && isT < 14) { // bezle geniş geniş siler
      const a = isT * 3.1; bez.visible = true; ek.el = { D: { p: V(0.09 * hedef.yan + Math.sin(a) * 0.11, MASA_UST - ZEMIN + 0.035, -0.42 + Math.cos(a * 0.5) * 0.08), r: V(-0.95, 0.12, -0.2), f: V(-0.12, -0.12, -1), tut: 'acik' }, S: { p: V(-0.24, MASA_UST - ZEMIN + 0.04, -0.36), r: V(0.9, 0.1, -0.3), f: V(-0.1, -0.2, -1), tut: 'acik' } }; ek.egil = -0.85; ek.cok = 1.15; ek.basX = -0.1; bak = Math.sin(a) * -0.15;
    } else if (w && (is === 'bagla' || is === 'halat' && isT < 22)) { // halatı sol eline kangal kangal alır
      const a = isT * 2.6, c = yum(Math.sin(a) * 0.5 + 0.5); halat.visible = ipUcu.visible = true; ek.el = { S: { p: V(-0.15, 1.02, -0.3), r: V(0.9, 0.25, -0.3), f: V(0.25, -0.2, -0.95), tut: 'kamis' }, D: { p: V(0.0 + 0.26 * c, 1.0 - 0.2 * c + Math.cos(a) * 0.04, -0.32 - 0.05 * c), r: V(-0.75, 0.3, -0.5), f: V(-0.3, -0.35, -0.9), tut: 'kamis' } }; ek.egil = -0.06; ek.basX = -0.4; bak = 0;
    } else if (is === 'kupeste' && w) { // bir eli küpeştede, öbürüyle bezi sürer; arada bezi sıkar
      const d = isT % 16.5, sik = yum((d - 12.2) / 0.6) * (1 - yum((d - 15.6) / 0.7)), a = isT * 3, ky = hedef.y - ZEMIN, x = Math.sin(a) * 0.19 + 0.03 + Math.sin(isT * 0.45) * 0.07, bur = Math.sin(isT * 5) * 0.35; bez.visible = true; ek.bez = sik;
      ek.el = { D: { p: V(x, ky + 0.04, -0.47 + Math.cos(a) * 0.012).lerp(V(0.06, 0.98, -0.34), sik), r: V(-0.95, 0.1, -0.2).lerp(V(-0.8, 0.3 + bur, -0.4), sik), f: V(-0.12, -0.12, -1), tut: sik > 0.5 ? 'yumruk' : 'acik' }, S: { p: V(-0.27, ky + 0.035, -0.45).lerp(V(-0.07, 0.98, -0.34), sik), r: V(0.9, 0.1, -0.3).lerp(V(0.8, 0.3 - bur, -0.4), sik), f: V(0.1, -0.2, -1), tut: sik > 0.5 ? 'yumruk' : 'acik' } }; ek.egil = -0.85 * (1 - sik * 0.8) + Math.sin(a) * 0.012; ek.cok = 1.15 * (1 - sik * 0.8); ek.basX = -0.1 - sik * 0.2; bak = -x * 0.8 * (1 - sik);
    } else if (is === 'ag' && w) { // ağı küpeştenin önünde gerer, mekiği gözden geçirip düğümü çeker
      const d = isT % 3.2, g = yum(d / 0.7) * (1 - yum((d - 0.9) / 0.5)), c = yum((d - 1.5) / 0.6) * (1 - yum((d - 2.5) / 0.6)), kay = Math.floor(isT / 3.2) % 5 * 0.02; agParca.visible = mekik.visible = true;
      ek.el = { S: { p: V(-0.13, 1.06 + c * 0.015, -0.33), r: V(0.75, 0.55, -0.2), f: V(0.4, 0.1, -0.9), tut: 'kamis' }, D: { p: V(0.09 - kay - g * 0.09 + c * 0.2, 1.0 - g * 0.03 + c * 0.17, -0.36 - g * 0.05 + c * 0.05), r: V(-0.7, 0.55, -0.35), f: V(-0.6, 0.1, -0.8), tut: 'kamis' } }; ek.egil = -0.12; ek.basX = -0.42; bak = 0.03 * g;
    } else if (is === 'bak' && w) { // elini siper edip ufka bakar, sonra küpeşteye yaslanır
      const d = isT % 24, sirt = d > 12.5 && d < 23 && (slot + tur + Math.floor(isT / 24)) % 2 === 0; bak ??= Math.sin(t * 0.35) * 0.6;
      if (sirt !== !!hedef.sirt) { hedef.sirt = sirt; hedef.yaw = sar(hedef.yaw + Math.PI); }
      if (sirt) { yasli = true; const h = hedef.y - ZEMIN + 0.012; ek.is = 'baksirt'; ek.egil = -0.03; ek.cok = 0.22; ek.el = { S: { p: V(-0.32, h, 0.18), r: V(0.2, 0.05, 0.95), f: V(-0.1, -0.97, 0), tut: 'gevsek' }, D: { p: V(0.32, h, 0.18), r: V(-0.2, 0.05, 0.95), f: V(0.1, -0.97, 0), tut: 'gevsek' } }; } // kalçasını küpeşteye verip iki elini yanına dayar
      else if (d > 3 && d < 9) ek.el = { D: { p: V(0.1, 1.6, -0.17), r: V(0.25, -0.35, 0.9), f: V(-0.95, 0.12, -0.2), tut: 'acik', ac: 0.5 } }; else if (d > 12) { ek.el = { S: { p: V(-0.21, hedef.y - ZEMIN + 0.012, -0.455), r: V(0.95, 0.05, -0.2), f: V(-0.05, -0.3, -0.9), tut: 'gevsek' }, D: { p: V(0.21, hedef.y - ZEMIN + 0.012, -0.455), r: V(-0.95, 0.05, -0.2), f: V(0.05, -0.3, -0.9), tut: 'gevsek' } }; ek.egil = -0.34; ek.basX = 0.2; }
    } else if ((is === 'yika' || is === 'supur') && w) { // uzun saplı fırça
      const d = isT % 9, dur = yum((d - 7.4) / 0.4) * (1 - yum((d - 8.6) / 0.4)), a = isT * 4.1, it = (Math.sin(a) + Math.sin(a * 2) * 0.12) * 0.24 * (1 - dur), yanSu = Math.sin(isT * 0.8) * 0.2 * (1 - dur), bas = V(yanSu, 0.02, -0.82 + it * 1.1), ucu = V(0.12, 1.12, -0.12 + it * 0.4), _ = etrafi(bas), y = ucu.clone().sub(bas).normalize(); ek.el = { D: { p: bas.clone().addScaledVector(y, 1.12), r: y, f: V(-0.4, -0.3, -0.85), tut: 'kamis' }, S: { p: bas.clone().addScaledVector(y, 0.72), r: y, f: V(0.55, -0.35, -0.75), tut: 'kamis' } }; ek.egil = -0.3 + it * 0.22 + dur * 0.12; ek.cok = 0.6; ek.basX = -0.3; bak = -yanSu * 0.6; ek.firca = [bas, y];
      if (isT > 0.8 && !dur) { const c = Math.cos(yer.yaw), s = Math.sin(yer.yaw), fx = yer.x + bas.x * c + bas.z * s, fz = yer.z - bas.x * s + bas.z * c; durum.kopuk?.(fx, fz, dt); if ((durum.sonYika ?? -9) < t - 1.3) { durum.sonYika = t; if (is === 'yika') durum.yika?.(fx, fz); } }
    } else if (is === 'konus' && w && !durum.sesli) { /* dinler */
    } else if ((is === 'sohbet' || is === 'konus') && w) { const d = is === 'konus' ? t % 5.5 : isT % 9; // konuşurken eliyle anlatır
      if (d < 4.2) { const u = yum(d / 0.7) * (1 - yum((d - 3.4) / 0.8)); ek.el = { D: { p: V(0.22, 0.78, -0.12).lerp(V(0.2 + Math.sin(t * 2.3) * 0.04, 1.08 + Math.sin(t * 3.1) * 0.035, -0.36), u), r: V(0.5, 0.75, -0.2), f: V(-0.25, 0.2 * u - 0.5 * (1 - u), -0.9), tut: 'acik' } }; }
    } else if (is === 'izle' && w && !alkis) { const d = isT % 7; if (d < 2.6) { const u = yum(d / 0.4) * (1 - yum((d - 2) / 0.6)); ek.el = { D: { p: V(0.24, 0.8, -0.14).lerp(V(0.2, 1.24 + Math.sin(t * 9) * 0.05, -0.34), u), r: V(-0.7, 0.35, -0.2), f: V(0, 0.9 * u - 0.4 * (1 - u), -0.6), tut: 'yumruk' } }; } }
    // söz sırası ondaysa ve eli boşsa eliyle de anlatır; kızgınken kolunu sallar
    jest += ((durum.muhatap && durum.sesli && w && !durum.konus ? 1 : 0) - jest) * Math.min(1, dt * 5);
    if (jest > 0.02 && !ek.el && !ek.kova && ek.somun == null && !alkis && durus === 'ayakta') { const z = durum.muhatap?.kizgin ? 1 : 0, s = Math.sin(t * (z ? 6.5 : 2.6)); ek.el = { D: { p: V(0.22, 0.78, -0.12).lerp(V(0.22 + s * 0.05, 1.1 + z * 0.16 + Math.sin(t * (z ? 5.1 : 3.3)) * (0.03 + z * 0.05), -0.36), yum(jest)), r: V(0.5, 0.75, -0.2), f: V(-0.25, 0.2 * jest - 0.5 * (1 - jest), -0.9), tut: 'acik' } }; }
    k.poz(t, durus, yuru, adim, bak ?? 0, alkis, 0, ek); k.agizAc(durum.agiz?.() ?? 0);

    // --- eşyalar ele oturur
    k.g.updateWorldMatrix(true, false); k.p.kalca.updateWorldMatrix(false, true);
    if (elinde) { avuc(k, 'D', v1); durum.kovam2.tut(v1.x, Math.max(ZEMIN + 0.005, v1.y - 0.48), v1.z, yer.yaw, Math.sin(adim * 2) * 0.09 * Math.min(1, yuru)); }
    { const tak = durum.takili, el_ = !tak && is === 'anahtar' && w && isT > 0.3 && isT < 2.6; anahtar.visible = !!tak || el_; if (tak) { anahtar.position.set(KONTAK.x, KONTAK.y, KONTAK.z); anahtar.rotation.set(0, 0, 0.9); } else if (el_) { avuc(k, 'D', v1); anahtar.position.copy(v1); anahtar.rotation.set(0, yer.yaw, 0); } }
    const elde = is === 'mola' ? true : is === 'cay' ? w && isT > 0.9 : is === 'servis' ? !vardi || isT < 1.45 : false;
    if (elde) { avuc(k, 'D', v1); el.position.set(v1.x, v1.y - 0.045, v1.z); el.visible = true; el.userData.tabak.visible = false; const d = is === 'servis' || (is === 'mola' && !w) ? 1 : doluluk; el.userData.cay.visible = d > 0.02; el.userData.cay.scale.set(1, Math.max(0.05, d), 1); }
    if (is === 'servis' && vardi && isT > 1.45 && bardakta) { bardakta = false; const m = masada.shift(); masada.push(m); m.position.set(hedef.yan * 0.22, MASA_UST + (hedef.yan > 0 && MASA.sira > 4 || hedef.yan < 0 && MASA.sira > 9 ? 0.094 : 0.005), yer.z - 0.05 - 0.02 * hedef.yan); m.visible = true; m.userData.son = t + 200; }
    for (const m of masada) if (m.visible) { const q = sinirla((m.userData.son - t) / 200, 0.03, 1); m.userData.cay.scale.y = q; if (q < 0.04) m.visible = false; } // yavaş yavaş içilir
    pot(is === 'cay' && pt > 0.02);
    if (is === 'cay' && pt > 0.02) { avuc(k, 'S', v1); demlik.visible = true; demlik.rotation.set(0, yer.yaw - Math.PI / 2 * 0 - 1.15 * pt, 0, 'YXZ'); demlik.rotation.x = -dok * 0.62; v2.set(0, 0, 0.095).applyQuaternion(demlik.quaternion); demlik.position.copy(v1).sub(v2);
      if (dok > 0.9) { v2.set(0, 0.04, -0.118).applyQuaternion(demlik.quaternion).add(demlik.position); akan.visible = true; akan.position.copy(v2); akan.scale.y = Math.max(0.01, v2.y - el.position.y - 0.03); el.position.x = v2.x; el.position.z = v2.z; } }
    if (bez.visible && is === 'kupeste') { const s = ek.bez ?? 0; avuc(k, 'D', v1); if (s > 0.4) { avuc(k, 'S', v2); v1.lerp(v2, 0.5); } bez.position.set(v1.x, s > 0.4 ? v1.y : hedef.y + 0.012, v1.z); bez.rotation.set(s > 0.4 ? isT * 0.6 : 0, yer.yaw + (s > 0.4 ? 0 : Math.sin(isT * 3) * 0.25), 0); bez.scale.set(1, s > 0.4 ? 3.4 : 1, s > 0.4 ? 0.36 : 1); }
    else if (bez.visible) { bez.scale.set(1, 1, 1); bez.rotation.x = 0; avuc(k, 'D', v1); bez.position.set(v1.x, MASA_UST + 0.012, v1.z); bez.rotation.y = yer.yaw + Math.sin(isT * 3.1) * 0.3; }
    if (agParca.visible) { avuc(k, 'S', v1); agParca.position.copy(v1); agParca.rotation.set(0, yer.yaw, Math.sin(t * 1.3) * 0.02, 'YXZ'); avuc(k, 'D', v2); mekik.position.copy(v2); mekik.rotation.set(0, yer.yaw + 0.5, 0.35, 'YXZ'); }
    if (halat.visible) { avuc(k, 'S', v1); halat.position.copy(v1); halat.rotation.y = yer.yaw + 0.5; avuc(k, 'D', v2); ipUcu.position.copy(v1); v2.sub(v1); ipUcu.scale.y = v2.length(); ipUcu.quaternion.setFromUnitVectors(Y, v2.normalize()); }
    if (ek.kova) { const [p, e, dolu, ip] = ek.kova; q1.setFromAxisAngle(Y, yer.yaw); kova.visible = true; kova.position.copy(p).applyQuaternion(q1).add(v1.set(yer.x, ZEMIN, yer.z)); kova.rotation.set(-e, yer.yaw, 0, 'YXZ'); kova.userData.su.visible = !!dolu && e < 0.3;
      if (ip) { avuc(k, 'S', v1); avuc(k, 'D', v2); if (v2.y < v1.y) v1.copy(v2); ipUcu.visible = true; ipUcu.position.copy(v1); v2.copy(kova.position); v2.y += 0.11; v2.sub(v1); ipUcu.scale.y = Math.max(0.01, v2.length()); ipUcu.quaternion.setFromUnitVectors(Y, v2.normalize()); }
      if (ek.dok) { v2.set(0, 0.02, -0.12).applyQuaternion(kova.quaternion).add(kova.position); dokulen.visible = true; dokulen.position.copy(v2); dokulen.scale.set(1, Math.max(0.05, v2.y - ZEMIN - 0.03), 1); } }
    if (ek.somun != null) { avuc(k, 'D', v1); somun.visible = true; somun.position.copy(v1); somun.rotation.set(-0.5 * ek.somun, yer.yaw + 0.5, 0, 'YXZ'); }
    if (ek.firca) { const [b, y] = ek.firca; q1.setFromAxisAngle(Y, yer.yaw); firca.visible = firca.userData.bas.visible = true; firca.position.copy(b).applyQuaternion(q1).add(v1.set(yer.x, ZEMIN, yer.z)); firca.quaternion.setFromUnitVectors(Y, v1.copy(y).applyQuaternion(q1)); firca.userData.bas.position.copy(firca.position); firca.userData.bas.rotation.y = yer.yaw; }
  }
  return { engel, durum, guncelle, yer, it: (nx, nz, g) => { it.son = sonT; it.wx += nx * g * 3.1; it.wz += nz * g * 3.1; it.kx += nx * g * 1.5; it.kz += nz * g * 1.5; }, kay: (dx, dz) => { it.son = sonT; return kay(dx, dz); }, get egim() { return Math.hypot(it.ex, it.ez); }, get is() { return is; }, get isT() { return vardi ? isT : -1; }, haber, dene: (ad, t) => { if (durum.izle) return; uyan(t); basla(ad, t); }, uyan: (t) => uyan(t), uyut: () => { uyandi = slot = -1; zor = true; }, get koltuk() { return is === 'uyku' ? koltuk : -1; }, get uyuyor() { return is === 'uyku' && otU > 0.5; }, oltada, kapat() { gizle(); pot(false); } };
}
const MASA_UST = 0.85, MY = ([y]) => [y * (MASA.en / 2 + 0.24), MASA.z - 0.6];
