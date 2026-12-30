// Misinanın ucundaki takım: gerçek kurşun biçimleri, yaylı kurşun, damaklı iğne, köstek kolları, karabina.
// Ölçüler gözle seçilsin diye gerçeğinden bir miktar iridir; her şey −y yönünde sarkar.
import * as THREE from 'three';
import { birlestir } from './birlestir.js';
import { yemSekli } from './yemsekil.js';
import { gercek, kursunOlcek } from './tur.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const mat = (color, roughness = 0.4, metalness = 0.4, ek) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...ek });
const koy = (g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const n = new THREE.Mesh(geo, m); n.position.set(x, y, z); n.rotation.set(rx, ry, rz); g.add(n); return n; };
const boru = (noktalar, r, adim = 24, kenar = 6) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(noktalar), adim, r, kenar);
const torna = (nokt, dilim = 16) => new THREE.LatheGeometry(nokt.map(([r, y]) => new THREE.Vector2(r, y)), dilim);

const celik = mat(0xa4adb3, 0.24, 1), paslanmaz = mat(0xd4dadd, 0.18, 1), pirinc = mat(0xb98d3e, 0.28, 0.95), kursunM = mat(0x767c81, 0.52, 0.72), naylon = mat(0xdfe9ea, 0.2, 0, { transparent: true, opacity: 0.55 });
const kirmizi = mat(0xd8382c, 0.35, 0), fosfor = mat(0xc9f26a, 0.4, 0, { emissive: 0x3c5a10 });

// iğne: göz, sap, dönüş, damak. Gözü (0,0)'da
function igne(g, b = 1) {
  const x = new THREE.Group();
  koy(x, new THREE.TorusGeometry(0.0034, 0.0009, 6, 12), celik, 0, -0.002);
  koy(x, boru([V(0, -0.005), V(0, -0.02), V(0.0004, -0.034), V(0.005, -0.045), V(0.0135, -0.046), V(0.0185, -0.038), V(0.0182, -0.027)], 0.00125, 26, 6), celik);
  koy(x, new THREE.ConeGeometry(0.0014, 0.007, 6), celik, 0.0181, -0.0236);
  koy(x, new THREE.ConeGeometry(0.0009, 0.0055, 5), celik, 0.0163, -0.0285, 0, 0, 0, 2.75); // damak
  x.scale.setScalar(b); birlestir(x, { ayri: true }); x.userData.cengel = b; g.add(x);
  return x;
}
const kostekIp = (g, a, b) => { const d = b.clone().sub(a), n = koy(g, new THREE.CylinderGeometry(0.0009, 0.0009, d.length(), 4), naylon); n.position.copy(a).addScaledVector(d, 0.5); n.quaternion.setFromUnitVectors(V(0, 1), d.normalize()); return n; };

// kösteğin ana ipe bağlandığı yer: iki fosforlu boncuk arasında pirinç fırdöndü ve yana bakan halka
const dugum = (g, y, s, b) => { koy(g, new THREE.SphereGeometry(0.0036 * b, 10, 7), fosfor, 0, y + 0.0078 * b); koy(g, new THREE.SphereGeometry(0.003 * b, 10, 7), kirmizi, 0, y - 0.0074 * b); koy(g, new THREE.CylinderGeometry(0.0026 * b, 0.0026 * b, 0.0085 * b, 10), pirinc, 0, y); koy(g, new THREE.TorusGeometry(0.0026 * b, 0.0007 * b, 5, 10), paslanmaz, s * 0.0046 * b, y - 0.001 * b); };

// fırdöndü + karabina: ana ip ile takımın birleştiği yer. Kamış ucundan geçemez, sarma burada biter
export function karabinaYap() {
  const g = new THREE.Group();
  koy(g, new THREE.TorusGeometry(0.0042, 0.0011, 6, 14), paslanmaz, 0, 0.0165);
  koy(g, torna([[0, 0.011], [0.0024, 0.0105], [0.0046, 0.007], [0.0046, 0.0015], [0.0024, -0.002], [0, -0.0025]], 14), pirinc);
  koy(g, new THREE.TorusGeometry(0.0042, 0.0011, 6, 14), paslanmaz, 0, -0.0066, 0, 0, Math.PI / 2);
  const y = -0.01; // telden bükülmüş, yandan açılan klips
  koy(g, boru([V(0, y), V(0.0052, y - 0.005), V(0.0062, y - 0.014), V(0.0046, y - 0.024), V(0, y - 0.028), V(-0.0046, y - 0.024), V(-0.0056, y - 0.014), V(-0.0036, y - 0.004), V(0.0012, y - 0.0015)], 0.00095, 34, 6), paslanmaz);
  koy(g, new THREE.CapsuleGeometry(0.0019, 0.0095, 4, 8), paslanmaz, -0.0052, y - 0.012);
  birlestir(g, { ayri: true });
  return g;
}

export function takimYap() {
  const g = new THREE.Group(), ust = new THREE.Group(), altG = new THREE.Group(); // ust: kurşun düğümünde, altG: iğne düğümünde
  g.add(ust, altG);
  const parca = {}, etler = [];
  const grup = (ad, alt) => { const x = new THREE.Group(); parca[ad] = x; (alt ? altG : ust).add(x); return x; };
  const yemYeri = (kok) => { const e = new THREE.Group(); e.position.set(0.004, -0.034, 0); kok.add(e); etler.push(e); };
  // yandan ayrılan köstek kolu: ana ipteki düğümden sarkar, savrulunca geriden gelir; ucundaki iğne ayrıca sallanır
  const sallar = [], sal = (kok, bas, son, uz = 0.03) => {
    const g1 = new THREE.Group(), k = new THREE.Group(), d = son.clone().sub(bas); g1.position.copy(bas); k.position.copy(d); kostekIp(g1, V(0, 0), d); g1.add(k); kok.add(g1);
    sallar.push({ kok, bas: bas.clone(), g1, k, d0: d.clone().normalize(), L: d.length(), uz, a: null }); return k;
  };
  const kol = (kok, bas, son, b = 1) => { const k = sal(kok, bas, son); igne(k, b); yemYeri(k); };

  const dogal = grup('dogal', true); igne(dogal); yemYeri(dogal);
  // armut kurşun: üstünde pirinç göz, altı dolgun, döküm izi
  const armut = (k) => {
    koy(k, new THREE.TorusGeometry(0.0055, 0.0013, 6, 14), pirinc, 0, 0.0055);
    koy(k, torna([[0, 0.001], [0.0036, 0], [0.0056, -0.006], [0.0092, -0.018], [0.0152, -0.034], [0.018, -0.046], [0.0152, -0.057], [0.0075, -0.063], [0, -0.064]], 20), kursunM);
    koy(k, new THREE.TorusGeometry(0.0181, 0.0006, 4, 20), kursunM, 0, -0.046, 0, Math.PI / 2);
    birlestir(k, { ayri: true });
  };
  armut(grup('armut')); armut(grup('altArmut', true));
  // dibe bırakma: uzun, altı köşeli kurşun
  for (const alt of [false, true]) { const k = grup(alt ? 'altUzun' : 'uzun', alt), s = torna([[0, 0.001], [0.004, 0], [0.0095, -0.012], [0.0122, -0.034], [0.0122, -0.058], [0.0085, -0.07], [0, -0.0725]], 6); koy(k, new THREE.TorusGeometry(0.0055, 0.0013, 6, 14), pirinc, 0, 0.0055); koy(k, s.toNonIndexed(), kursunM); k.children[1].geometry.computeVertexNormals(); }
  // sürgülü: ortası delik zeytin kurşun, altında boncuk ve fırdöndü
  { const k = grup('zeytin'); koy(k, torna([[0.003, 0.021], [0.0085, 0.017], [0.0142, 0.006], [0.0142, -0.006], [0.0085, -0.017], [0.003, -0.021]], 18), kursunM, 0, 0.018); koy(k, new THREE.SphereGeometry(0.0052, 12, 8), kirmizi, 0, -0.008); const f = karabinaYap(); f.position.y = -0.03; k.add(f); }
  // samandıra: iki kıstırma kurşunu
  { const k = grup('kistirma'); for (const y of [0, 0.02]) koy(k, new THREE.SphereGeometry(0.0062, 12, 8), kursunM, 0, y); birlestir(k, { ayri: true }); }
  // yaylı kurşun: ortada kurşun çekirdek, çevresinde uçlara doğru daralan sarmal tel; araya yem hamuru basılır
  for (const alt of [false, true]) { const k = grup(alt ? 'altYay' : 'yay', alt), n = [], TUR = 8.5; for (let i = 0; i <= 150; i++) { const u = i / 150, r = 0.0055 + 0.0165 * Math.sin(Math.PI * u) ** 0.55, a = u * TUR * Math.PI * 2; n.push(V(Math.cos(a) * r, 0.004 - u * 0.082, Math.sin(a) * r)); }
    koy(k, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n), 230, 0.00135, 5), paslanmaz);
    koy(k, new THREE.TorusGeometry(0.0055, 0.0013, 6, 14), paslanmaz, 0, 0.012); koy(k, new THREE.TorusGeometry(0.0042, 0.0011, 6, 12), paslanmaz, 0, -0.084);
    koy(k, new THREE.CylinderGeometry(0.0011, 0.0011, 0.09, 6), paslanmaz, 0, -0.037);
    koy(k, torna([[0, -0.018], [0.0058, -0.022], [0.0082, -0.036], [0.0082, -0.052], [0.0058, -0.064], [0, -0.068]], 14), kursunM); birlestir(k, { ayri: true });
    const h = grup(alt ? 'altHamur' : 'hamur0', alt), geo = new THREE.SphereGeometry(0.0165, 18, 14), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = 1 + 0.09 * Math.sin(y * 480 + x * 190) * Math.cos(z * 260); p.setXYZ(i, x * q, y * 1.95, z * q); } geo.computeVertexNormals(); koy(h, geo, mat(0xd9c48c, 0.95, 0), 0, -0.038); }
  // yaylı takım: kurşun en altta. İlk iğne yayın hemen yanına sarkar, öbürleri ana ipte bir karış arayla yukarıda
  for (const [i, [y, s, d]] of [[0.022, -1, 0.05], [0.19, 1, 0.035], [0.35, -1, 0.035]].entries()) { const k = grup('yk' + i); dugum(k, y, s, 0.9); kol(k, V(0, y), V(s * 0.05, y - d), 0.95); }
  // üçlü: kurşun en altta, iğneler ana ipten yana açılan kollarda
  for (const [i, [y, s]] of [[0.03, -1], [0.2, 1], [0.37, -1]].entries()) { const k = grup('uclu' + i); { dugum(k, y, s, 1); kol(k, V(0, y), V(s * 0.055, y - 0.035)); } }
  // tek iğneli dip takımları: kurşun en altta, iğne yanından ayrılan köstekte. Atıp beklemede dibe yakın, tekne altında daha yukarıda
  for (const [ad, y, s, x, d] of [['dk0', -0.13, 1, 0.075, 0.075], ['tk0', -0.02, -1, 0.085, 0.06]]) { const k = grup(ad); dugum(k, y, s, 1); kol(k, V(0, y), V(s * x, y - d)); }
  // uzun köstekli, uzun kollu ve mantarlı bağlanışlar (cesit.js)
  for (const [ad, y, s, x, d] of [['dku', -0.05, 1, 0.12, 0.4], ['tku', -0.02, -1, 0.12, 0.44], ['uu0', 0.02, -1, 0.07, 0.14], ['uu1', 0.21, 1, 0.07, 0.14], ['uu2', 0.4, -1, 0.07, 0.14], ['dm0', -0.1, 1, 0.08, 0.1], ['ym0', 0.05, -1, 0.07, 0.07]]) {
    const k = grup(ad); dugum(k, y, s, 1); const son = V(s * x, y - d), k1 = sal(k, V(0, y), son); igne(k1, ad.startsWith('uu') ? 0.95 : 1); yemYeri(k1);
    if (/^[dy]m/.test(ad)) { koy(k1, new THREE.CapsuleGeometry(0.0075, 0.007, 5, 12), mat(0xf2c230, 0.75, 0), 0, 0.016); koy(k1, new THREE.SphereGeometry(0.0022, 8, 6), kirmizi, 0, 0.004); } // mantar: iğnenin bir parmak üstünde, boncuğa dayanır
  }
  // dört ve beş iğneli: kısa kollar bir el arayla sıralanır
  for (let i = 0; i < 5; i++) { const y = 0.03 + i * 0.11, s = i % 2 ? 1 : -1, k = grup('bk' + i); dugum(k, y, s, 0.9); kol(k, V(0, y), V(s * 0.05, y - 0.03), 0.92); }
  // çelik tel uç: iki başı burulmuş tel, üstünde küçük fırdöndü
  { const k = grup('celik', true); koy(k, new THREE.CylinderGeometry(0.0008, 0.0008, 0.105, 6), paslanmaz, 0, 0.052); for (const y of [0.012, 0.09]) koy(k, new THREE.CylinderGeometry(0.0021, 0.0021, 0.011, 8), pirinc, 0, y); koy(k, new THREE.TorusGeometry(0.0034, 0.0009, 6, 12), paslanmaz, 0, 0.108); koy(k, new THREE.TorusGeometry(0.0034, 0.0009, 6, 12), paslanmaz, 0, -0.002); }
  // çapari: her kolda iğneye bağlı tüy
  for (const [ad, n, ara] of [['tuyler', 5, 0.095], ['tuy3', 7, 0.07], ['tuy8', 10, 0.05]]) { const k = grup(ad); for (let i = 0; i < n; i++) { const y = 0.02 + i * ara, s = i % 2 ? 1 : -1, son = V(s * 0.03, y - 0.03); dugum(k, y, s, 0.72); const s1 = sal(k, V(0, y), son, 0.035), t = yemSekli('tuy' + i % 3); t.scale.setScalar(0.85); t.rotation.z = Math.PI / 2; t.position.set(0, -0.03, 0); s1.add(t); } }
  // sahteler karabinaya takılır
  for (const [ad, y, b] of [['rapala', -0.066, 1.35], ['kasik', -0.055, 1.3], ['jig', -0.055, 1.3], ['zoka', -0.05, 1.3], ['silikon', -0.045, 1.3]]) { const x = yemSekli(ad); x.rotation.z = Math.PI / 2; x.scale.setScalar(b); x.position.y = y; grup(ad, true).add(x); }

  const LISTE = { samandira: ['kistirma', 'dogal'], dip: ['dk0', 'altArmut'], daldirma: ['tk0', 'altUzun'], surgulu: ['zeytin', 'dogal'], uclu: ['uclu0', 'uclu1', 'uclu2', 'altArmut'], capari: ['tuyler', 'altArmut'], yayli: ['yk0', 'yk1', 'yk2'], yaylitek: ['yk0'],
    'dip.uzun': ['dku', 'altArmut'], 'dip.ikili': ['uclu0', 'uclu1', 'altArmut'], 'dip.mantar': ['dm0', 'altArmut'], 'daldirma.uzun': ['tku', 'altUzun'], 'daldirma.ikili': ['uclu0', 'uclu1', 'altUzun'], 'uclu.uzun': ['uu0', 'uu1', 'uu2', 'altArmut'], 'uclu.iki': ['uclu0', 'uclu1', 'altArmut'], 'uclu.dort': ['bk0', 'bk1', 'bk2', 'bk3', 'altArmut'], 'uclu.bes': ['bk0', 'bk1', 'bk2', 'bk3', 'bk4', 'altArmut'], 'yayli.iki': ['yk0', 'yk1'], 'yayli.dort': ['bk0', 'bk1', 'bk2', 'bk3'], 'yaylitek.mantar': ['ym0'], 'capari.uc': ['tuy3', 'altArmut'], 'capari.sekiz': ['tuy8', 'altArmut'] };
  // her takımın yemlerinin etler dizisindeki ilk sırası
  const BAS = { uclu: 4, yayli: 1, yaylitek: 1, dip: 7, daldirma: 8, 'dip.uzun': 9, 'daldirma.uzun': 10, 'uclu.uzun': 11, 'dip.mantar': 14, 'yaylitek.mantar': 15, 'dip.ikili': 4, 'daldirma.ikili': 4, 'uclu.dort': 16, 'uclu.bes': 16, 'yayli.dort': 16 };
  let yemOnce = '', sonT = 0;
  // gerçek sarkaç: her kolun ucu ve iğnenin karnı birer ağırlıktır; yerçekimi çeker, hava (suda su) yavaşlatır, düğümün diriliği hafifçe yana iter
  const P = V(0, 0), H = V(0, 0), Q = V(0, 0), D0 = V(0, 0), asagi = V(0, -1), eski = V(0, 0), qt = new THREE.Quaternion();
  const sarkac = (s, piv, L, itme, h, suda) => { // s: { p, v }
    eski.copy(s.p); s.v.y -= (suda ? 3.5 : 9.81) * h; if (itme) s.v.addScaledVector(itme, 4.2 * h); s.v.multiplyScalar(Math.exp(-(suda ? 9 : 1.7) * h));
    s.p.addScaledVector(s.v, h).sub(piv); const u = s.p.length() || 1e-6; s.p.multiplyScalar(L / u).add(piv); s.v.copy(s.p).sub(eski).divideScalar(h).clampLength(0, 9);
  };
  function sallan(t, suY) {
    const dt = t - sonT, n = Math.min(12, Math.max(1, Math.ceil(dt * 240))), h = Math.min(0.05, Math.max(0, dt)) / n; sonT = t;
    for (const s of sallar) {
      if (!s.kok.visible || !s.kok.parent.visible) { s.a = null; continue; }
      const G = s.kok.parent; P.copy(s.bas).applyQuaternion(G.quaternion).add(G.position); D0.copy(s.d0).applyQuaternion(G.quaternion);
      if (!s.a || s.piv.distanceTo(P) > 0.6) { s.piv = P.clone(); s.a = { p: P.clone().addScaledVector(D0, s.L), v: V(0, 0) }; s.b = { p: s.a.p.clone().addScaledVector(asagi, s.uz), v: V(0, 0) }; }
      if (h > 0) { const suda = P.y < suY; H.copy(s.piv); for (let i = 1; i <= n; i++) { Q.lerpVectors(H, P, i / n); sarkac(s.a, Q, s.L, D0, h, suda); sarkac(s.b, s.a.p, s.uz, null, h, suda); } s.piv.copy(P); }
      qt.copy(G.quaternion).invert();
      Q.copy(s.a.p).sub(P).applyQuaternion(qt).normalize(); s.g1.quaternion.setFromUnitVectors(s.d0, Q);
      Q.copy(s.b.p).sub(s.a.p).applyQuaternion(qt).applyQuaternion(qt.copy(s.g1.quaternion).invert()).normalize(); s.k.quaternion.setFromUnitVectors(asagi, Q);
    }
  }
  g.userData = {
    ust, alt: altG, sallan, sallar,
    // kursun: gram · yalnizUst: iğne balığın ağzında, yalnız kurşun tarafı görünür
    sec(takim, yem, yemli, boy, kalan = [1], kursun = 40, yalnizUst = false, hamur = 1, igneB = 1, cesit = '') {
      if (igneB !== this.igneB) { this.igneB = igneB; g.traverse((x) => { if (x.userData.cengel) x.scale.setScalar(x.userData.cengel * igneB); }); }
      const sahte = ['rapala', 'kasik', 'jig', 'silikon', 'zoka'].includes(yem) ? yem : null, tekDip = !sahte && (takim === 'dip' || takim === 'daldirma'), tam = takim + '.' + cesit, l = sahte ? (cesit === 'celik' ? [sahte, 'celik'] : [sahte]) : tekDip && yalnizUst ? [takim === 'dip' ? 'armut' : 'uzun'] : [...LISTE[tam] ?? LISTE[takim] ?? LISTE.dip];
      if (takim.startsWith('yayli')) { l.push(yalnizUst ? 'yay' : 'altYay'); if (hamur > 0.02) l.push(yalnizUst ? 'hamur0' : 'altHamur'); }
      if (yalnizUst && (takim === 'uclu' || takim === 'capari')) l.push('armut');
      if (yemOnce !== yem && !sahte && yem !== 'tuy') { yemOnce = yem; for (const e of etler) { e.clear(); const x = yemSekli(yem); x.rotation.z = Math.PI / 2; x.scale.setScalar(0.85); e.add(x); } }
      const b0 = [0.7, 1, 1.45][boy] ?? 1, bas = BAS[tam] ?? BAS[takim] ?? 0;
      etler.forEach((e, i) => { const x = sahte ? 1 : kalan[i - bas] ?? 0; e.visible = yemli && x > 0; e.scale.set(b0 * (0.5 + 0.5 * x), b0 * (0.25 + 0.75 * x), b0 * (0.5 + 0.5 * x)); }); // didiklenen yem ucundan kısalır
      for (const [ad, x] of Object.entries(parca)) x.visible = l.includes(ad) && !(/^(uclu|yk|dk|tk|uu|dm|ym|bk)\d$/.test(ad) && kalan[+ad.at(-1)] < 0) && !(['dogal', 'dku', 'tku'].includes(ad) && kalan[0] < 0); // kopan pala görünmez
      const k = Math.cbrt(Math.max(8, kursun) / 45); // ağır kurşun gerçekten iri
      for (const ad of ['armut', 'altArmut', 'uzun', 'altUzun', 'zeytin']) parca[ad].scale.setScalar(gercek() ? kursunOlcek(ad === 'altArmut' ? 'armut' : ad === 'altUzun' ? 'uzun' : ad, kursun) : k); // Gerçek'te kurşun gerçek boyundadır
      for (const ad of ['yay', 'altYay', 'hamur0', 'altHamur']) parca[ad].scale.setScalar((0.75 + 0.25 * k) * (/ay$/i.test(ad) ? 1 : 0.55 + 0.45 * Math.max(0, hamur)));
    },
  };
  return g;
}
