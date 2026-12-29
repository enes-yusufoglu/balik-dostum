// insan-hazirlik/oyuna-kur.mjs'den doğdu, sonra elle geliştirildi: yeniden üretilirse gece dolgusu ve saç kenarı (kenarla, killa) kaybolur.
// Yeni insan modelini kişiye göre pişirir: seçilen parçalar + biçim ağırlıkları -> tek SkinnedMesh (en çok 5 malzeme grubu).
// import { kisiYap } ; const k = kisiYap(gltf, { parcalar: ['tisort', 'sort', 'spor', 'sac_kisa'], bicim: { sisman: .6 }, ten: 0xb98262, sac: 0x17120f, renk: { tisort: 0x1d2f4a } })
// dönen: { g, p, ag, capa } ; p[ad] eklem düğümleridir, poz() olduğu gibi yazabilir.
import * as THREE from 'three';
import { kapaliKur } from './kapali.js';
const ESLIK = { cizme: ['cizme_taban'], spor: ['spor_taban'], bot: ['bot_taban'], kuyruk: ['sac_geri'], topuz: ['sac_geri'], orgu_sac: ['sac_geri'] };
const TAKIM = { polo: ['tisort', 'polo_ek'], gomlek: ['uzunkol', 'gomlek_ek'], kapusonlu: ['kazak', 'kapuson_ek'], kot: ['pantolon', 'kot_ek'], esofman: ['pantolon', 'esofman_ek'], tunik: ['uzunkol', 'tunik_ek'], pardosu: ['mont', 'pardosu_ek'] }; // takım = ana kabuk + küçük ek; rengi takım adından alır
const SAPKA = /^(kep|bere|hasir|kova|bandana)$/;
const TEN = ['ten_bas', 'ten_el', 'ten_kol', 'ten_gogus', 'ten_bacak', 'ten_ayak', 'goz'];
const TUTUS = { acik: [.06, .08], yumruk: [1, .8], basparmak: [1, .02], kamis: [.88, .75], kol: [.72, .9], gevsek: [.3, .3], bardak: [.62, .7] }; // [dört parmak, başparmak] kapanma
const coz = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
function hazirla(gltf) { // ağ verisini bir kez çözer
  if (gltf.insanVeri) return gltf.insanVeri;
  const kok = gltf.scene.getObjectByName('insan') || gltf.scene, e = kok.userData, P = {};
  kok.traverse((m) => {
    if (!m.isMesh) return;
    const g = m.geometry, n = g.attributes.position.count, oku = (a, k, q = 1, o = null) => { const y = new Float32Array(n * k); for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) y[i * k + j] = a.getComponent(i, j) * q + (o ? o[j] : 0); return y; };
    const pos = oku(g.attributes.position, 3, e.olcek, e.orta), hedef = {}, ad = m.morphTargetDictionary || {};
    for (const [b, i] of Object.entries(ad)) hedef[b] = oku(g.morphAttributes.position[i], 3, e.olcek);
    const kay = new Uint32Array(n), gor = new Map(); for (let i = 0; i < n; i++) { const a = `${Math.round(pos[i * 3] * 2e4)},${Math.round(pos[i * 3 + 1] * 2e4)},${Math.round(pos[i * 3 + 2] * 2e4)}`; kay[i] = gor.has(a) ? gor.get(a) : (gor.set(a, i), i); }
    const giz = {}; for (const [d, s] of Object.entries(e.gizle[m.name] || {})) giz[d] = coz(s);
    const sj = new Uint8Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { sj[i * 4 + j] = g.attributes.skinIndex.getComponent(i, j); sw[i * 4 + j] = g.attributes.skinWeight.getComponent(i, j); }
    P[m.name] = { n, pos, hedef, kay, giz, nor: oku(g.attributes.normal, 3), uv: oku(g.attributes.uv, 2), renk: oku(g.attributes.color, 3), sj, sw, ix: g.index.array, malz: m.material, mad: e.parcalar[m.name].malz };
  });
  // ayakkabı: taban yüzden taşmaz, burunda parmak izi kalmaz
  for (const [ad, en] of [['spor_taban', .87], ['bot_taban', .88], ['cizme_taban', .88], ['spor', 0], ['bot', 0]]) {
    const q = P[ad]; if (!q) continue; const c = [0, 0], s = [0, 0], z = [9, -9]; for (let i = 0; i < q.n; i++) { const y = q.pos[i * 3] > 0 ? 1 : 0; c[y] += q.pos[i * 3]; s[y]++; z[0] = Math.min(z[0], q.pos[i * 3 + 2]); z[1] = Math.max(z[1], q.pos[i * 3 + 2]); }
    const oz = (z[0] + z[1]) / 2;
    if (en) { for (let i = 0; i < q.n; i++) { const m = c[q.pos[i * 3] > 0 ? 1 : 0] / s[q.pos[i * 3] > 0 ? 1 : 0]; q.pos[i * 3] = m + (q.pos[i * 3] - m) * en; q.pos[i * 3 + 2] = oz + (q.pos[i * 3 + 2] - oz) * .965; } continue; }
    const kom = Array.from({ length: q.n }, () => new Set()); for (let t = 0; t < q.ix.length; t += 3) for (let j = 0; j < 3; j++) { const a = q.kay[q.ix[t + j]], b = q.kay[q.ix[t + (j + 1) % 3]]; kom[a].add(b); kom[b].add(a); }
    const ag = (i) => Math.min(1, Math.max(0, (z[0] + .115 - q.pos[i * 3 + 2]) / .035)), A = new Float32Array(q.n); for (let i = 0; i < q.n; i++) A[i] = ag(i);
    for (let tur = 0; tur < 14; tur++) { const e = q.pos.slice(); for (let i = 0; i < q.n; i++) { if (q.kay[i] !== i || !A[i] || kom[i].size < 3) continue; for (let j = 0; j < 3; j++) { let o = 0; for (const b of kom[i]) o += e[b * 3 + j]; q.pos[i * 3 + j] += (o / kom[i].size - e[i * 3 + j]) * .6 * A[i]; } } }
    for (let i = 0; i < q.n; i++) if (q.kay[i] === i && A[i] && kom[i].size >= 3) for (let j = 0; j < 3; j++) q.pos[i * 3 + j] += q.nor[i * 3 + j] * .006 * A[i];
    for (let i = 0; i < q.n; i++) { const b = q.kay[i]; if (b !== i) for (let j = 0; j < 3; j++) q.pos[i * 3 + j] = q.pos[b * 3 + j]; }
    // yüzey düzeldi ama eski yönler ve pişmiş gölge parmakları yine gösteriyordu: ikisi de yeni biçimden alınır
    const N = new Float32Array(q.n * 3), P3 = (i, j) => q.pos[i * 3 + j]; for (let t = 0; t < q.ix.length; t += 3) { const a = q.ix[t], b = q.ix[t + 1], d = q.ix[t + 2], u = [0, 1, 2].map((j) => P3(b, j) - P3(a, j)), v = [0, 1, 2].map((j) => P3(d, j) - P3(a, j)), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const i of [a, b, d]) for (let j = 0; j < 3; j++) N[q.kay[i] * 3 + j] += n[j]; }
    for (let tur = 0; tur < 10; tur++) { const e = q.renk.slice(); for (let i = 0; i < q.n; i++) if (q.kay[i] === i && A[i] && kom[i].size >= 3) for (let j = 0; j < 3; j++) { let o = 0; for (const b of kom[i]) o += e[b * 3 + j]; q.renk[i * 3 + j] += (Math.max(o / kom[i].size, e[i * 3 + j]) - e[i * 3 + j]) * A[i]; } }
    for (let i = 0; i < q.n; i++) if (A[i]) { const k = q.kay[i] * 3, l = Math.hypot(N[k], N[k + 1], N[k + 2]) || 1; for (let j = 0; j < 3; j++) { q.nor[i * 3 + j] += (N[k + j] / l - q.nor[i * 3 + j]) * A[i]; q.renk[i * 3 + j] = q.renk[k + j]; } }
  }
  for (const [ad, q] of Object.entries(P)) if (/^(sakal|biyik|sac_(kisa|tepe|geri|uzun|yanlar|kut|dalgali))/.test(ad)) kenarla(ad, q);
  derindenKil(P); const kat = P.ten_bas?.n > 1800 ? 4 : 2; for (const ad of Object.keys(P)) if (/^sac_(kisa|tepe|geri|uzun|yanlar|kut|dalgali|daginik|kivircik)$/.test(ad)) telle(P[ad], kat, ad === 'sac_kivircik' ? .02 : .0085);
  try { kapaliKur(P, e); } catch (h) { console.warn('kapalı giyim kurulamadı', h); }
  const el = P.ten_el, km = P.tisort; // eldiven: elin 1,3 mm dışında kumaş kabuk
  if (el && km) { const pos = el.pos.slice(), uv = el.uv.slice(); for (let i = 0; i < pos.length; i++) pos[i] += el.nor[i] * .0013; for (let i = 0; i < el.n; i++) { uv[i * 2] = e.duz[0]; uv[i * 2 + 1] = e.duz[1]; } P.eldiven = { ...el, pos, uv, giz: {}, renk: new Float32Array(el.n * 3).fill(.9), malz: km.malz, mad: 'kumas' }; }
  return (gltf.insanVeri = { e, P });
}
// saç ve sakal kabuğunun kenarına uzaklık: kenar tel tel seyrelir, kesik durmaz
function kenarla(ad, q) {
  const say = new Map(), kom = new Map(), U = ad.startsWith('biyik') ? .005 : ad.startsWith('sakal') ? .012 : .02;
  for (let t = 0; t < q.ix.length; t += 3) for (let j = 0; j < 3; j++) { const a = q.kay[q.ix[t + j]], b = q.kay[q.ix[t + (j + 1) % 3]], k = Math.min(a, b) * 65536 + Math.max(a, b); say.set(k, (say.get(k) || 0) + 1); for (const [x, y] of [[a, b], [b, a]]) (kom.get(x) ?? kom.set(x, []).get(x)).push(y); }
  const u = new Float32Array(q.n).fill(9), sira = []; for (const [k, s] of say) if (s === 1) for (const a of [Math.floor(k / 65536), k % 65536]) if (u[a]) { u[a] = 0; sira.push(a); }
  for (let i = 0; i < sira.length; i++) { const a = sira[i]; for (const b of kom.get(a)) { const d = u[a] + Math.hypot(q.pos[a * 3] - q.pos[b * 3], q.pos[a * 3 + 1] - q.pos[b * 3 + 1], q.pos[a * 3 + 2] - q.pos[b * 3 + 2]); if (d < u[b] - 1e-5 && d < .06) { u[b] = d; sira.push(b); } } }
  q.ken = new Uint8Array(q.n); for (let i = 0; i < q.n; i++) q.ken[i] = 255 * Math.min(1, u[q.kay[i]] / U);
  if (!ad.startsWith('sac')) for (let i = 0; i < q.n; i++) for (let j = 0; j < 3; j++) q.pos[i * 3 + j] += q.nor[i * 3 + j] * .0024 * q.ken[i] / 255; // yüz biçimi değişince yanağa gömülmesin
}
// saç: kabuğun dışına giderek seyrelen tel katmanları; baş çizgisi miğfer gibi düz durmaz
function telle(q, KAT, boy = .0085) {
  const n = q.n, m = q.ix.length, T = m / 3, S = KAT + 1, cok = (d, A) => { const y = new A(d.length * S); for (let k = 0; k < S; k++) y.set(d, k * d.length); return y; }, nk = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) nk[q.kay[i] * 3 + j] += q.nor[i * 3 + j]; // dikişte katman yarılmasın
  const pos = cok(q.pos, Float32Array), renk = cok(q.renk, Float32Array), kay = cok(q.kay, Uint32Array), ix = cok(q.ix, Uint32Array), ken = new Uint8Array(n * S), k0 = q.ken ?? new Uint8Array(n).fill(255);
  for (let k = 0; k < S; k++) { const f = k / KAT;
    for (let i = 0; i < n; i++) { const a = q.kay[i] * 3, l = Math.hypot(nk[a], nk[a + 1], nk[a + 2]) || 1, o = k * n + i, e = k0[i] / 255; ken[o] = 255 * (k ? e * (.86 - .62 * f) : e); kay[o] = q.kay[i] + k * n;
      for (let j = 0; j < 3; j++) { pos[o * 3 + j] += nk[a + j] / l * boy * f * (.25 + .75 * e) - (j === 1 ? boy * f * f * .4 : 0); renk[o * 3 + j] *= .8 + .32 * f; } }
    for (let t = 0; t < m; t++) ix[k * m + t] = q.ix[t] + k * n; }
  const giz = {}; for (const [d, g] of Object.entries(q.giz)) { const y = giz[d] = new Uint8Array(Math.ceil(T * S / 8)); for (let t = 0; t < T * S; t++) if (g[(t % T) >> 3] >> ((t % T) & 7) & 1) y[t >> 3] |= 1 << (t & 7); }
  const hedef = {}; for (const [h, d] of Object.entries(q.hedef)) hedef[h] = d && cok(d, Float32Array);
  Object.assign(q, { n: n * S, pos, renk, kay, ix, ken, giz, hedef, nor: cok(q.nor, Float32Array), uv: cok(q.uv, Float32Array), sj: cok(q.sj, Uint8Array), sw: cok(q.sw, Float32Array) });
}
// sakal ve şapka altı saç yüzün kendi derisinden çıkar: kıl maskesinin olduğu yer kat kat dışarı itilir, her katta tel seyrelir. Yüz biçimi ne olursa olsun oturur
function derindenKil(P) {
  const b = P.ten_bas, r = b?.malz.emissiveMap?.image, kay = P.sakal_3; if (!r || !kay) return;
  let d; const B = 96; try { const c = document.createElement('canvas'); c.width = c.height = B; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(r, 0, 0, B, B); d = x.getImageData(0, 0, B, B).data; } catch { return; } // okunamazsa eski kabuk kalır
  const mk = (i, k) => { const u = Math.min(B - 1, Math.max(0, b.uv[i * 2] * B | 0)), v = Math.min(B - 1, Math.max(0, b.uv[i * 2 + 1] * B | 0)); return d[(v * B + u) * 4 + k] / 255; };
  let tam = 0; for (let i = 0; i < kay.n; i++) if (kay.ken[i] > kay.ken[tam]) tam = i;
  const cene = [9, -9]; for (let i = 0; i < P.sakal_2.n; i++) { cene[0] = Math.min(cene[0], P.sakal_2.pos[i * 3]); cene[1] = Math.max(cene[1], P.sakal_2.pos[i * 3]); }
  const kur = (ad, kanal, boy, KAT, sec = () => 1, bicimi = null) => {
    const ag = new Float32Array(b.n); for (let i = 0; i < b.n; i++) ag[i] = bicimi ? bicimi(b.pos[i * 3], b.pos[i * 3 + 1], b.pos[i * 3 + 2]) : Math.min(1, mk(i, kanal) * 1.35) * sec(i);
    { const e = ag.slice(), top = new Float32Array(b.n), say = new Float32Array(b.n); for (let i = 0; i < b.n; i++) e[i] = e[b.kay[i]]; // kenar içe doğru yumuşar: önce seyrek, sonra dolu
      for (let r = 0; r < (b.n > 1800 ? 3 : 1); r++) { top.fill(0); say.fill(0); for (let t = 0; t < b.ix.length; t += 3) for (let j = 0; j < 3; j++) { const x = b.kay[b.ix[t + j]], y = b.kay[b.ix[t + (j + 1) % 3]]; top[x] += e[y]; top[y] += e[x]; say[x]++; say[y]++; } for (let i = 0; i < b.n; i++) { const k = b.kay[i]; if (say[k]) e[i] = .4 * e[i] + .6 * top[k] / say[k]; } for (let i = 0; i < b.n; i++) e[i] = e[b.kay[i]]; }
      if (ad.startsWith('sakal')) for (let i = 0; i < b.n; i++) ag[i] = Math.min(ag[i], yum(e[i], .08, .92)); }
    const yeni = new Int32Array(b.n).fill(-1), kim = [], ix1 = []; for (let t = 0; t < b.ix.length; t += 3) { const u = [b.ix[t], b.ix[t + 1], b.ix[t + 2]]; if (Math.max(ag[u[0]], ag[u[1]], ag[u[2]]) < .12) continue; for (const i of u) { if (yeni[i] < 0) { yeni[i] = kim.length; kim.push(i); } ix1.push(yeni[i]); } }
    const m = kim.length, n = m * KAT; if (!m) return;
    const q = { ...kay, n, giz: {}, hedef: {}, pos: new Float32Array(n * 3), nor: new Float32Array(n * 3), uv: new Float32Array(n * 2), renk: new Float32Array(n * 3), kay: new Uint32Array(n), sj: new Uint8Array(n * 4), sw: new Float32Array(n * 4), ken: new Uint8Array(n), ix: new Uint32Array(ix1.length * KAT) };
    for (const h in b.hedef) q.hedef[h] = new Float32Array(n * 3);
    const ilk = new Map(); kim.forEach((i, j) => { const k = b.kay[i]; if (!ilk.has(k)) ilk.set(k, j); });
    for (let k = 0; k < KAT; k++) { const f = (k + 1) / KAT;
      kim.forEach((i, j) => { const o = k * m + j; q.kay[o] = k * m + ilk.get(b.kay[i]); q.ken[o] = 255 * Math.max(0, ag[i] * (1.05 - f * .8)); q.uv[o * 2] = kay.uv[tam * 2]; q.uv[o * 2 + 1] = kay.uv[tam * 2 + 1];
        for (let a = 0; a < 3; a++) { q.pos[o * 3 + a] = b.pos[i * 3 + a] + b.nor[i * 3 + a] * boy * f * (.35 + .65 * ag[i]) - (a === 1 ? boy * f * f * .45 : 0); q.nor[o * 3 + a] = b.nor[i * 3 + a]; q.renk[o * 3 + a] = .62 + .38 * f; for (const h in b.hedef) q.hedef[h][o * 3 + a] = b.hedef[h][i * 3 + a]; }
        for (let a = 0; a < 4; a++) { q.sj[o * 4 + a] = b.sj[i * 4 + a]; q.sw[o * 4 + a] = b.sw[i * 4 + a]; } });
      q.ix.set(ix1.map((i) => i + k * m), k * ix1.length); }
    P[ad] = q;
  };
  const K = b.n > 1800 ? 6 : 3, yum = (x, a, c) => { const t = Math.min(1, Math.max(0, (x - a) / (c - a))); return t * t * (3 - 2 * t); }, yari = (cene[1] - cene[0]) / 2;
  const kk = [0, 0, 0]; for (let i = 0; i < b.n; i++) if (b.pos[i * 3 + 1] > 1.6 && Math.abs(b.pos[i * 3]) > kk[0]) { kk[0] = Math.abs(b.pos[i * 3]); kk[1] = b.pos[i * 3 + 1]; kk[2] = b.pos[i * 3 + 2]; } // kulak: başın en dışarı çıkan yeri, kıl bürümez
  const kulak = (i) => { const x = Math.abs(b.pos[i * 3]); return 1 - yum(x, kk[0] - .021, kk[0] - .015) * (1 - yum(Math.hypot(b.pos[i * 3 + 1] - kk[1] + .012, b.pos[i * 3 + 2] - kk[2]), .036, .046)); };
  const favori = (i) => kulak(i) * yum(Math.hypot(b.pos[i * 3 + 1] - kk[1] + .012, b.pos[i * 3 + 2] - kk[2]), .066, .088); // sakal kulağa varmadan incelir
  kur('sakal_2', 1, .009, K, (i) => 1 - yum(Math.abs(b.pos[i * 3]), yari * .8, yari * 1.15)); kur('sakal_3', 1, .007, K, favori); kur('sakal_4', 1, .016, K + 1, favori);
  kur('sac_dip', 2, .005, K > 3 ? 4 : 2, (i) => (b.pos[i * 3 + 1] < 1.63 && b.pos[i * 3 + 2] < -.02 ? 0 : kulak(i))); // çeneye saç dibi inmez
  for (const ad of ['sac_kisa', 'sac_yanlar', 'sac_daginik', 'sac_tepe']) { const q = P[ad]; if (!q) continue; q.ken ??= new Uint8Array(q.n).fill(255); // kısa saç kulağın üstünden geçmez, çevresinden dolaşır
    for (let i = 0; i < q.n; i++) if (Math.abs(q.pos[i * 3]) > kk[0] * .62) q.ken[i] *= yum(Math.hypot((q.pos[i * 3 + 1] - kk[1] + .012) * .85, q.pos[i * 3 + 2] - kk[2] - .002), .026, .04) * yum(q.pos[i * 3 + 1], kk[1] - .062, kk[1] - .03); }
  for (const [t, boy] of [[1, .0035], [2, .006], [3, .0085]]) { // bıyık: eski parçanın kapladığı yer kadar
    const q = P['biyik_' + t], s = [9, -9, 9, -9]; for (let i = 0; i < q.n; i++) { s[0] = Math.min(s[0], q.pos[i * 3]); s[1] = Math.max(s[1], q.pos[i * 3]); s[2] = Math.min(s[2], q.pos[i * 3 + 1]); s[3] = Math.max(s[3], q.pos[i * 3 + 1]); }
    // dudağın üstünü boydan boya örter, uçlara doğru incelip hafifçe aşağı iner
    kur('biyik_' + t, 1, boy, K, undefined, (x, y, z) => { x = Math.abs(x); const u = x / [, .025, .029, .033][t], alt = 1.6015 - .007 * u * u, ust = alt + [, .011, .0135, .0155][t] * (1 - .45 * u * u); return z > -.07 ? 0 : (1 - yum(u, .8, 1.08)) * yum(y, alt - .003, alt + .002) * (1 - yum(y, ust - .001, ust + .006)); });
    P['biyik_' + t].kutu = s;
  }
}
// yüzün çizgileri: tel tel kaş, göz çukuru, gülme çizgisi, yaşa göre alın ve göz kenarı kırışığı, yanak ve burun kızarıklığı, bıyığın altı
const YUZ_CIZ = `
float yzR(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }
float yzG(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(yzR(i), yzR(i + vec2(1., 0.)), f.x), mix(yzR(i + vec2(0., 1.)), yzR(i + vec2(1.)), f.x), f.y); }
float yzD(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }
float yzB(vec2 p, vec2 m, vec2 r) { p = (p - m) / r; return exp(-dot(p, p)); }
void yuzCiz(inout vec3 c) {
  float yas = yuzU.x, erk = yuzU.w; vec2 q = vec2(abs(vYuz.x), vYuz.y - gozM.y), h = q + (vec2(yzG(vYuz.xy * 260.), yzG(vYuz.yx * 240.)) - .5) * .0016;
  c *= .95 + .1 * yzG(vYuz.xy * 700.) * (1. - smoothstep(.0008, .003, fwidth(vYuz.y))) + .06 * (yzG(vYuz.xy * 90.) - .5);
  float al = yzB(q, vec2(.040, -.034), vec2(.016, .013)) + .8 * yzB(q, vec2(0., -.043), vec2(.012, .010)) + .35 * yzB(q, vec2(.012, .05), vec2(.03, .012));
  c *= mix(vec3(1.), vec3(1.12, .91, .88), min(al, 1.) * .75);
  float g = .26 * yzB(q, vec2(gozM.x - .004, .0135), vec2(.017, .0055)) + (.12 + .14 * yas) * yzB(q, vec2(gozM.x - .002, -.0135), vec2(.013, .0035));
  g += (.13 + .2 * yas) * erk * (1. - smoothstep(.0004, .0036, yzD(h, vec2(.0175, -.037), vec2(.0305, -.060))));
  g += .16 * yzB(q, vec2(0., -.0745), vec2(.013, .0022)) + .1 * yzB(q, vec2(.0, -.053), vec2(.0028, .005));
  if (yas > .05) { float sn = h.y - .0015 * sin(q.x * 95.), al2 = 0.; for (int i = 0; i < 3; i++) al2 += 1. - smoothstep(.0003, .0014, abs(sn - .043 - .0085 * float(i)));
    g += .24 * yas * al2 * (1. - smoothstep(.022, .042, q.x));
    vec2 k = h - vec2(gozM.x + .0165, .001); float a = atan(k.y, k.x), r = length(k); g += .26 * yas * step(0., k.x) * (1. - smoothstep(.1, .3, abs(fract(a * 1.9 + .5) - .5))) * smoothstep(.002, .005, r) * (1. - smoothstep(.009, .016, r)) * (1. - smoothstep(.5, .8, abs(a))); }
  c *= 1. - min(g, .5) * vec3(.82, 1., 1.02);
  float lm = dot(sacR, vec3(.3, .55, .15)); vec3 kr = sacR * mix(1., .62, smoothstep(.1, .5, lm));
  float u = (q.x - .0105) / .0405, ud = clamp(u, 0., 1.), ort = .0175 + .0085 * sin(ud * 2.25) + .0006 * sign(vYuz.x), kal = mix(.0043, .0013, ud * ud) * yuzU.y * (.8 + .35 * kil.x);
  float eg = mix(1.5, .25, ud), yk = fwidth(q.x) * 700., t = mix(yzG(vec2((q.x - q.y / eg * .55) * 1150., q.y * 130. + 7.)), .55, smoothstep(.6, 1.6, yk));
  float ks2 = (1. - smoothstep(.55, 1.25, abs(q.y - ort) / kal + (t - .5) * .7)) * smoothstep(-.06, .1, u) * (1. - smoothstep(.86, 1.05, u));
  c = mix(c, kr, clamp(ks2 * (.62 + .5 * t), 0., .94));
  if (yuzU.z > 0.) { float x = q.x / yuzU.z, alt = -.0584 - .007 * x * x, ust = alt + .0135 * (1. - .45 * x * x);
    c = mix(c, kr * .8, .85 * (1. - smoothstep(.78, 1.05, x)) * smoothstep(alt - .002, alt + .0015, q.y) * (1. - smoothstep(ust - .001, ust + .003, q.y))); }
}
`;
function killa(m, kivir) { // kivir: kıvırcık saçta tel düz inmez, bukle bukle kıvrılır
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('void main() {', 'attribute float ken; varying float vKen; varying vec3 vDur;\nvoid main() { vKen = ken; vDur = position;');
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying float vKen; varying vec3 vDur;\nfloat tel(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }\nvoid main() {').replace('#include <color_fragment>', `#include <color_fragment>
 { float aci = atan(vDur.x, -vDur.z) * 85., kay = aci + ${kivir ? 'sin(vDur.y * 420. + sin(aci * .31) * 3.) * 2.1 + sin(vDur.y * 170. + aci * .2) * 1.6' : 'sin(vDur.y * 90.) * .5'}, uz = smoothstep(.35, 1.1, fwidth(aci));
   float t1 = tel(vec2(kay, vDur.y * 45. + tel(vec2(kay, 3.)) * 9.)), t2 = tel(vec2(kay * 1.9, vDur.y * 30.));
   float acik = mix((vKen - .06 - t1 * .9) / max(fwidth(vKen) * 1.5, .05) + .5, (vKen - .1) * 1.7, uz); // yakında tek tek tel, uzakta seyrelen gölge
   if (acik < .06 + .5 * fract(52.9829 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711, .00584))))) discard; diffuseColor.a = clamp(acik, 0., 1.);
   float tut = sin(aci * .43 + sin(vDur.y * 38. + aci * .11) * 1.3) * .5 + sin(aci * .97 - vDur.y * 60.) * .3; // uzaktan da tutam tutam görünür
   diffuseColor.rgb *= mix(.72 + .4 * t2 + .16 * t1, 1., uz) * (1. + .3 * tut); diffuseColor.rgb += vec3(.02, .017, .014) * max(tut, 0.); diffuseColor.rgb += vec3(.034, .028, .022) * mix(t2 * t2 * 1.6, .5, uz); }`);
  };
  m.customProgramCacheKey = () => (kivir ? 'insan-kivir' : 'insan-kil'); m.alphaToCoverage = true; m.userData.killi = true;
}
// çene: konuşurken açılır. Alt dudak keskin ayrılır, yanağa doğru yumuşar; boyuna inmez
const CENE = [1.606, -.03], yumu = (x, a, b) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const agizIci = (x, y, z, nz) => nz > -.45 && Math.abs(x) < .021 && y > 1.5865 && y < 1.6035 && z > -.1175 && z < -.09;
function ceneAgirlik(p, a, o, si, sw, bas, yeni) {
  for (let i = 0; i < p.n; i++) {
    const x = Math.abs(p.pos[i * 3]), y = p.pos[i * 3 + 1], z = p.pos[i * 3 + 2], yan = yumu(x, .017, .045), w = (1 - yumu(y, 1.5865 - .03 * yan, 1.5915 + .012 * yan)) * yumu(z, -.03, -.075) * yumu(y, 1.525, 1.55);
    if (w < .01) continue; let b = -1, az = 0; for (let j = 0; j < 4; j++) { const q = i * 4 + j; if (p.sw[q] > 0 && p.sj[q] === bas) b = j; if (p.sw[q] < p.sw[i * 4 + az]) az = j; }
    if (b < 0 || b === az) continue; const k = (o + i) * 4, t = sw[k + b]; sw[k + b] = t * (1 - w) + sw[k + az]; si[k + az] = yeni; sw[k + az] = t * w;
  }
}
export function kisiYap(gltf, { parcalar = [], bicim = {}, ten = 0xb98262, sac = 0x17120f, renk = {}, kirli = 0, kazinmis = 0, kas = 1, tutus = {}, goz = 0x3a2113, desen = 0, desenRenk = 0xffffff, desenli = [] } = {}) {
  const pisir = {}, { e, P } = hazirla(gltf), w = { ...bicim }, N = e.kemikler.length;
  if ((w.genc || 0) > 0) w.yasli = (w.yasli || 0) - .25 * w.genc;
  if (w.zayif && w.sisman) { const d = w.sisman - w.zayif; w.sisman = Math.max(d, 0); w.zayif = Math.max(-d, 0); }
  if (w.kadin) { w.kadin_yasli = w.kadin * (w.yasli || 0); w.kadin_sisman = w.kadin * (w.sisman || 0); }
  const W = Object.entries(w).filter(([b, v]) => v && e.dJ[b]), ait = {}, sec = [...new Set([...TEN, ...parcalar.flatMap((p) => [...(TAKIM[p] || [p]), ...(ESLIK[p] || [])])])].filter((p) => P[p] && !(p === 'ten_el' && parcalar.includes('eldiven')) && !(p === 'kapuson_ek' && parcalar.some((x) => x === 'yagmurluk' || x === 'canyelegi' || x === 'mont' || x === 'pardosu')));
  for (const t of parcalar) for (const p of TAKIM[t] || []) if (p !== 'esofman_ek') ait[p] = t;
  if (P.sac_dip && parcalar.some((x) => SAPKA.test(x)) && parcalar.some((x) => /^(sac_|kuyruk|topuz|orgu)/.test(x))) sec.push('sac_dip');
  if (parcalar.includes('sac_yanlar') || (parcalar.some((x) => SAPKA.test(x)) && parcalar.some((x) => /^(sac_|kuyruk|topuz|orgu)/.test(x)))) kazinmis = Math.max(kazinmis, .75); // saç dibi görünür
  if (parcalar.some((x) => /^sac_(kisa|tepe|geri|uzun|kut|dalgali|yanlar)/.test(x))) kazinmis = Math.max(kazinmis, .75); // seyrelen saç kenarının altı çıplak kalmaz
  if (parcalar.some((x) => /^sakal_[34]/.test(x))) kirli = Math.max(kirli, .85); else if (parcalar.includes('sakal_2')) kirli = Math.max(kirli, .5);
  const gozU = { kirp: { value: 0 }, gul: { value: 0 }, gozM: { value: new THREE.Vector4(.0299, 1.6599, -.0998, .0151) }, bakU: { value: new THREE.Vector2() } }; // göz kırpma, gülümseme, bakış
  const ken = [], serbest = []; // serbest: bacağa değil bele asılı kumaşın köşe aralıkları
  const grup = {}; let top = 0; for (const a of sec) { (grup[P[a].mad] ??= []).push(a); top += P[a].n; }
  const pos = new Float32Array(top * 3), nor = new Float32Array(top * 3), uv = new Float32Array(top * 2), col = new Float32Array(top * 3), si = new Uint8Array(top * 4), sw = new Float32Array(top * 4), ds = new Uint8Array(top), ix = [], geo = new THREE.BufferGeometry(), malz = [], C = new THREE.Color(); let o = 0;
  for (const [mad, liste] of Object.entries(grup)) {
    const bas = ix.length;
    for (const q0 of liste) {
      const p = P[q0], a = ait[q0] || q0, v = p.pos.slice(); for (const [b, k] of W) { const d = p.hedef[b]; if (d) for (let i = 0; i < d.length; i++) v[i] += d[i] * k; }
      let nn = p.nor;
      if (W.length && !(mad === 'ten' && a !== 'ten_bas')) { // biçim değişince normaller yeniden
        nn = new Float32Array(p.n * 3); for (let t = 0; t < p.ix.length; t += 3) { const [i, j, k] = [p.ix[t], p.ix[t + 1], p.ix[t + 2]], ax = v[j * 3] - v[i * 3], ay = v[j * 3 + 1] - v[i * 3 + 1], az = v[j * 3 + 2] - v[i * 3 + 2], bx = v[k * 3] - v[i * 3], by = v[k * 3 + 1] - v[i * 3 + 1], bz = v[k * 3 + 2] - v[i * 3 + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; for (const q of [i, j, k]) { const c = p.kay[q] * 3; nn[c] += x; nn[c + 1] += y; nn[c + 2] += z; } }
        for (let i = 0; i < p.n; i++) { const c = p.kay[i] * 3, u = i * 3; if (c !== u) { nn[u] = nn[c]; nn[u + 1] = nn[c + 1]; nn[u + 2] = nn[c + 2]; } }
        for (let i = 0; i < p.n * 3; i += 3) { const l = Math.hypot(nn[i], nn[i + 1], nn[i + 2]) || 1; nn[i] /= l; nn[i + 1] /= l; nn[i + 2] /= l; }
        if (a === 'ten_bas') for (let i = 0; i < p.n; i++) if (p.pos[i * 3 + 1] < 1.5) for (let j = 0; j < 3; j++) nn[i * 3 + j] = p.nor[i * 3 + j]; // boyun dikişi
      }
      if (a === 'ten_bas' && parcalar.includes('basortu')) for (let i = 0; i < p.n; i++) { const x = Math.abs(p.pos[i * 3]), y = p.pos[i * 3 + 1]; if (x > .072 && y > 1.59 && y < 1.7) v[i * 3] *= .072 / x; } // kulak örtünün altında kalır
      if (a === 'goz') { const lo = [9, 9, 9], hi = [-9, -9]; for (let i = 0; i < p.n; i++) if (v[i * 3] > 0) { for (let j = 0; j < 3; j++) lo[j] = Math.min(lo[j], v[i * 3 + j]); for (let j = 0; j < 2; j++) hi[j] = Math.max(hi[j], v[i * 3 + j]); } const r = (hi[0] - lo[0]) / 2; gozU.gozM.value.set((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2] + r, r); }
      if (desen && desenli.includes(a)) ds.fill(255, o, o + p.n);
      if (mad === 'sac') ken.push([o, p.ken, p.n]); if (p.etekli) serbest.push([o, o + p.n]);
      pos.set(v, o * 3); nor.set(nn, o * 3); uv.set(p.uv, o * 2); si.set(p.sj, o * 4); sw.set(p.sw, o * 4); if (/^(ten_bas|sakal_)/.test(a)) ceneAgirlik(p, a, o, si, sw, e.kemikler.indexOf('bas'), N);
      C.set(mad === 'ten' ? ten : mad === 'sac' ? sac : mad === 'goz' ? 0xffffff : renk[a] ?? (/_taban$|gozluk|esofman_ek/.test(a) ? 0xffffff : 0x8a8f94)); for (let i = 0; i < p.n; i++) { col[(o + i) * 3] = p.renk[i * 3] * C.r; col[(o + i) * 3 + 1] = p.renk[i * 3 + 1] * C.g; col[(o + i) * 3 + 2] = p.renk[i * 3 + 2] * C.b; }
      if (a === 'ten_bas') for (let i = 0; i < p.n; i++) if (agizIci(p.pos[i * 3], p.pos[i * 3 + 1], p.pos[i * 3 + 2], p.nor[i * 3 + 2])) { col[(o + i) * 3] *= .3; col[(o + i) * 3 + 1] *= .16; col[(o + i) * 3 + 2] *= .15; }
      const giz = sec.map((d) => p.giz[d]).filter(Boolean), kapali = a === 'ten_ayak' && ['spor', 'bot', 'cizme'].some((x) => parcalar.includes(x)); // kapalı ayakkabının içindeki ayak çizilmez
      for (let t = 0, q = 0; t < p.ix.length; t += 3, q++) if (!(kapali && Math.min(p.pos[p.ix[t] * 3 + 1], p.pos[p.ix[t + 1] * 3 + 1], p.pos[p.ix[t + 2] * 3 + 1]) < .08) && !giz.some((g) => g[q >> 3] >> (q & 7) & 1)) ix.push(p.ix[t] + o, p.ix[t + 1] + o, p.ix[t + 2] + o);
      o += p.n;
    }
    const kivir = mad === 'sac' && parcalar.includes('sac_kivircik'), duz = mad !== 'ten' && mad !== 'goz' && !(mad === 'kumas' && desen), km = P[liste[0]], m = duz ? (km[kivir ? 'ortakK' : 'ortak'] ??= Object.assign(km.malz.clone(), { userData: { ortak: true } })) : km.malz.clone(); // düz kumaş, parlak ve saç herkeste ortak m.vertexColors = true; m.color.set(0xffffff);
    if (mad === 'ten') { // kıl maskesi: R kaş, G kirli sakal, B kazınmış saç
      const maske = m.emissiveMap, u = { sacR: { value: new THREE.Color(sac) }, kil: { value: new THREE.Vector3(.95 * kas, kirli, kazinmis) }, maske: { value: maske }, dudak: { value: bicim.kadin ? .5 : .85 }, yuzU: { value: new THREE.Vector4(Math.max(0, w.yasli || 0), bicim.kadin ? .62 : 1, [0, .025, .029, .033][+(parcalar.find((x) => /^biyik_/.test(x)) ?? 'x0').slice(-1)] ?? 0, bicim.kadin ? 0 : 1) } }; m.emissiveMap = null; pisir.tenM = m; pisir.u = u; pisir.ten = ten;
      m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u, gozU);
        // üst kapak göz küresinin çevresinde aşağı döner; gülünce ağız köşeleri kalkar
        s.vertexShader = s.vertexShader.replace('void main() {', 'uniform float kirp, gul; uniform vec4 gozM; varying vec3 vYuz;\nvoid main() { vYuz = position;').replace('#include <begin_vertex>', `#include <begin_vertex>
        if (position.z < gozM.z && position.y > 1.5) {
          vec3 gk = position - vec3(sign(position.x) * gozM.x, gozM.yz); float gd = length(gk) / gozM.w;
          if (gd < 1.6) { float a = atan(gk.y, -gk.z), xn = gk.x / (gozM.w * 1.05), ro = length(gk.yz);
            float kay = kirp * .6 * max(0., 1. - xn * xn * xn * xn) * smoothstep(-.29, -.17, a) * (1. - smoothstep(.09, .62, a)) * (1. - smoothstep(1.3, 1.6, gd));
            transformed.yz = vec2(gozM.y + sin(a - kay) * ro, gozM.z - cos(a - kay) * ro); }
          vec2 ag = vec2(abs(position.x) - .029, position.y - gozM.y + .0640); float gu = max(gul, .55) * exp(-dot(ag, ag) / .00024); transformed += gu * vec3(sign(position.x) * .0026, .0078, .0018);
        }`);
        s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 sacR, kil; uniform sampler2D maske; uniform float dudak; uniform vec4 yuzU, gozM; varying vec3 vYuz;\n' + YUZ_CIZ + 'void main() {').replace('#include <color_fragment>', `
 // deri: leke doku yumuşar; dudak boyalı değil tenin kendi tonunda durur; kaş seyrek kılların arası dolarak bütünleşir
 vec3 yum = texture2D(map, vMapUv, 3.).rgb;
 diffuseColor.rgb *= mix(vec3(1.), clamp(yum / max(sampledDiffuseColor.rgb, vec3(.08)), .7, 1.4), .62 * smoothstep(.55, .75, sampledDiffuseColor.g));
 float dk = 1. - smoothstep(.75, 1.12, length((vMapUv - vec2(.503, .130)) / vec2(.031, .0225)));
 float dl = dot(diffuseColor.rgb, vec3(.3, .55, .15)); diffuseColor.rgb = mix(diffuseColor.rgb, dl * vec3(1.16, .93, .92), dk * dudak);
 #include <color_fragment>
 vec3 mk = texture2D(maske, vMapUv).rgb; float ks = texture2D(maske, vMapUv, 2.).r; mk.r = max(mk.r, smoothstep(.12, .62, ks) * .8) * .22; mk *= kil;
 diffuseColor.rgb = mix(diffuseColor.rgb, sacR, clamp(mk.r + mk.g + mk.b, 0., 1.));
 if (vYuz.y > 1.5 && vYuz.z < gozM.z + .07) yuzCiz(diffuseColor.rgb);`); }; m.customProgramCacheKey = () => 'insan-ten';
    }
    if (mad === 'goz') { pisir.gozM = m; pisir.goz = goz; m.onBeforeCompile = (s) => { s.uniforms.irisR = { value: new THREE.Color(goz) }; s.uniforms.bakU = gozU.bakU; s.vertexShader = s.vertexShader.replace('void main() {', 'uniform vec2 bakU;\nvoid main() {').replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv += vec2(-bakU.x, bakU.y);'); s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 irisR;\nvoid main() {').replace('#include <color_fragment>', '#include <color_fragment>\n float ir = length(vMapUv * 2. - 1.); if (ir < .5) diffuseColor.rgb = mix(diffuseColor.rgb, irisR * (.9 + dot(diffuseColor.rgb, vec3(5.5))), (1. - smoothstep(.43, .5, ir)) * smoothstep(.17, .22, ir));'); }; m.customProgramCacheKey = () => 'insan-goz'; }
    if (mad === 'kumas' && desen) desenle(m, desen, desenRenk);
    if (mad === 'sac' && !m.userData.killi) killa(m, kivir);
    if (!m.userData.dolgulu) dolgula(m);
    geo.addGroup(bas, ix.length - bas, malz.length); malz.push(m);
  }
  for (const [ad, d, k] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3], ['skinIndex', si, 4], ['skinWeight', sw, 4]]) geo.setAttribute(ad, new THREE.BufferAttribute(d, k)); if (desen) geo.setAttribute('ds', new THREE.BufferAttribute(ds, 1, true)); if (ken.length) { const k = new Uint8Array(top); for (const [b, d, n] of ken) d ? k.set(d, b) : k.fill(255, b, b + n); geo.setAttribute('ken', new THREE.BufferAttribute(k, 1, true)); } geo.setIndex(ix);
  // iskelet: eklem yerleri biçime göre kayar, kemikler durağanda dönüşsüzdür
  const J = e.J.slice(); for (const [b, k] of W) e.dJ[b].forEach((x, i) => { J[i] += x * k; });
  const v = (i) => new THREE.Vector3(J[i * 3], J[i * 3 + 1], J[i * 3 + 2]), R = (i) => { const r = e.R.slice(i * 9, i * 9 + 9); return new THREE.Matrix4().set(r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, 0, 0, 0, 1); }, p = {}, K = [], T = [];
  for (let i = 0; i < N; i++) { const b = new THREE.Bone(), a = e.ata[i]; b.name = e.kemikler[i]; if (a < 0) b.position.copy(v(i)); else { b.position.copy(v(i)).sub(v(a)).applyMatrix4(R(a)); K[a].add(b); } K.push(b); p[b.name] = b; const j = v(i); T.push(R(i).multiply(new THREE.Matrix4().makeTranslation(-j.x, -j.y, -j.z))); }
  { const b = new THREE.Bone(), a = e.kemikler.indexOf('bas'), j = new THREE.Vector3(0, CENE[0], CENE[1]), t0 = v(a), y = j.clone().sub(new THREE.Vector3(e.J[a * 3], e.J[a * 3 + 1], e.J[a * 3 + 2])).add(t0); b.name = 'cene'; b.position.copy(y).sub(t0).applyMatrix4(R(a)); K[a].add(b); K.push(b); p.cene = b; T.push(R(a).multiply(new THREE.Matrix4().makeTranslation(-y.x, -y.y, -y.z))); }
  const g = new THREE.Group(), ag = new THREE.SkinnedMesh(geo, malz), capa = {}; ag.userData.pisir = pisir; g.add(K[0], ag); g.updateMatrixWorld(true); ag.bind(new THREE.Skeleton(K, T), new THREE.Matrix4()); ag.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 1.5);
  for (const [ad, c] of Object.entries(e.capa)) { const d = new THREE.Object3D(); d.position.fromArray(c.p); for (const [b, k] of W) if (c.d[b]) { d.position.x += c.d[b][0] * k; d.position.y += c.d[b][1] * k; d.position.z += c.d[b][2] * k; } d.userData = c; p[c.kemik].add(d); capa[ad] = d; }
  const kisi = { g, p, ag, capa, serbest, yuz: gozU }; for (const y of ['S', 'D']) tut(kisi, gltf, y, tutus[y] || 'gevsek'); return kisi;
}
// gece kimsenin yüzü kapkara kalmasın: bakana dönük yerler lamba renginde hafifçe aydınlanır (ek ışık yok, bedava)
export const geceDolgu = { value: 0 };
export function dolgula(m) {
  const eski = m.onBeforeCompile, k = Object.hasOwn(m, 'customProgramCacheKey') ? m.customProgramCacheKey() : 'insan-duz';
  m.onBeforeCompile = (s, r) => {
    eski?.call(m, s, r); s.uniforms.geceD = geceDolgu;
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform float geceD;\nvoid main() {').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .84, .62) * geceD * (.3 + .7 * pow(max(0., dot(normal, normalize(vViewPosition))), 1.5));');
  };
  m.customProgramCacheKey = () => k + '-gece'; m.userData.dolgulu = true;
}
// kumaş deseni durağan bedene göre boyanır, hareketle kaymaz. 1 çizgi 2 kare 3 boydan çizgi 4 puan 5 kamuflaj
function desenle(m, tur, renk) {
  const eski = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    eski?.(s, r); s.uniforms.dsR = { value: new THREE.Color(renk) };
    s.vertexShader = s.vertexShader.replace('void main() {', 'attribute float ds; varying float vDs; varying vec3 vDur;\nvoid main() { vDs = ds; vDur = position;');
    const f = [, 'step(.5, fract(d.y / .046))', '.5 * step(.5, fract(d.y / .062)) + .5 * step(.5, fract(yan / .062))', 'step(.72, fract(yan / .034))', '1. - smoothstep(.0055, .0072, length((fract(vec2(yan, d.y) / .034 + vec2(step(.5, fract(d.y / .068)) * .5, 0.)) - .5) * .034))', 'smoothstep(-.06, .06, sin(d.y * 41. + sin(yan * 33.) * 2.1) + sin(yan * 47. + sin(d.y * 29. + d.z * 9.) * 1.9) - .25)', 'step(.5, fract(d.y / .19))', '.45 * step(.5, fract(d.y / .11)) + .45 * step(.5, fract(yan / .11)) + .1 * step(.9, fract(d.y / .055))', 'smoothstep(-.12, .12, sin((d.y + .012 * sin(yan * 62.)) * 118.))', 'step(abs(fract(yan / .07) - .5) + abs(fract(d.y / .09) - .5), .3) - step(abs(fract(yan / .07) - .5) + abs(fract(d.y / .09) - .5), .14)', '1. - smoothstep(.0035, .005, length((fract(vec2(yan, d.y) / .05 + vec2(step(.5, fract(d.y / .1)) * .5, 0.)) - .5) * .05) - .0035 * abs(sin(2.5 * atan(fract(d.y / .05) - .5, fract(yan / .05 + step(.5, fract(d.y / .1)) * .5) - .5))))'][tur];
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 dsR; varying float vDs; varying vec3 vDur;\nvoid main() {').replace('#include <color_fragment>', '#include <color_fragment>\n if (vDs > .5) { vec3 d = vDur; float yan = abs(d.x) > .23 ? d.z : d.x; float dk = ' + f + '; float ton = dot(diffuseColor.rgb, vec3(.333)) / max(.02, dot(vColor.rgb, vec3(.333))); diffuseColor.rgb = mix(diffuseColor.rgb, dsR * min(ton, 1.2), clamp(dk, 0., 1.)); }');
  };
  m.customProgramCacheKey = () => 'insan-desen' + tur;
}
// el kapanması. ad: acik | gevsek | kamis | kol | yumruk ya da [dört parmak, başparmak, [parmak parmak oynama]]
export const tutus = (ad) => TUTUS[ad];
const TX = new THREE.Vector3(), PARMAK = ['isaret', 'orta', 'yuzuk', 'serce'], BOGUM = [1.15, 1.5, .9];
export function tut(kisi, gltf, yan, ad) {
  const { e } = hazirla(gltf), [a, b, oy] = Array.isArray(ad) ? ad : TUTUS[ad], x = TX;
  PARMAK.forEach((f, n) => BOGUM.forEach((q, i) => kisi.p[`${f}${i + 1}${yan}`].quaternion.setFromAxisAngle(x.fromArray(e.eksen[f + yan]), -q * (a + (oy ? oy[n] : 0)) * (n === 0 ? .92 : n === 3 ? 1.08 : 1))));
  [.35, .55, .6].forEach((q, i) => kisi.p[`bas${i + 1}${yan}`].quaternion.setFromAxisAngle(x.fromArray(e.eksen['bas' + yan]), q * b));
}
