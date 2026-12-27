// insan-hazirlik/oyuna-kur.mjs üretir; elle değiştirme.
// Yeni insan modelini kişiye göre pişirir: seçilen parçalar + biçim ağırlıkları -> tek SkinnedMesh (en çok 5 malzeme grubu).
// import { kisiYap } ; const k = kisiYap(gltf, { parcalar: ['tisort', 'sort', 'spor', 'sac_kisa'], bicim: { sisman: .6 }, ten: 0xb98262, sac: 0x17120f, renk: { tisort: 0x1d2f4a } })
// dönen: { g, p, ag, capa } ; p[ad] eklem düğümleridir, poz() olduğu gibi yazabilir.
import * as THREE from 'three';
const ESLIK = { cizme: ['cizme_taban'], spor: ['spor_taban'], bot: ['bot_taban'], kuyruk: ['sac_geri'], topuz: ['sac_geri'], orgu_sac: ['sac_geri'] };
const TAKIM = { polo: ['tisort', 'polo_ek'], gomlek: ['uzunkol', 'gomlek_ek'], kapusonlu: ['kazak', 'kapuson_ek'], kot: ['pantolon', 'kot_ek'], esofman: ['pantolon', 'esofman_ek'] }; // takım = ana kabuk + küçük ek; rengi takım adından alır
const SAPKA = /^(kep|bere|hasir|kova|bandana)$/;
const TEN = ['ten_bas', 'ten_el', 'ten_kol', 'ten_gogus', 'ten_bacak', 'ten_ayak', 'goz'];
const TUTUS = { acik: [.06, .08], yumruk: [1, .8], kamis: [.88, .75], kol: [.72, .9], gevsek: [.3, .3], bardak: [.62, .7] }; // [dört parmak, başparmak] kapanma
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
  }
  const el = P.ten_el, km = P.tisort; // eldiven: elin 1,3 mm dışında kumaş kabuk
  if (el && km) { const pos = el.pos.slice(), uv = el.uv.slice(); for (let i = 0; i < pos.length; i++) pos[i] += el.nor[i] * .0013; for (let i = 0; i < el.n; i++) { uv[i * 2] = e.duz[0]; uv[i * 2 + 1] = e.duz[1]; } P.eldiven = { ...el, pos, uv, giz: {}, renk: new Float32Array(el.n * 3).fill(.9), malz: km.malz, mad: 'kumas' }; }
  return (gltf.insanVeri = { e, P });
}
export function kisiYap(gltf, { parcalar = [], bicim = {}, ten = 0xb98262, sac = 0x17120f, renk = {}, kirli = 0, kazinmis = 0, kas = 1, tutus = {}, goz = 0x3a2113, desen = 0, desenRenk = 0xffffff, desenli = [] } = {}) {
  const { e, P } = hazirla(gltf), w = { ...bicim }, N = e.kemikler.length;
  if ((w.genc || 0) > 0) w.yasli = (w.yasli || 0) - .25 * w.genc;
  if (w.zayif && w.sisman) { const d = w.sisman - w.zayif; w.sisman = Math.max(d, 0); w.zayif = Math.max(-d, 0); }
  if (w.kadin) { w.kadin_yasli = w.kadin * (w.yasli || 0); w.kadin_sisman = w.kadin * (w.sisman || 0); }
  const W = Object.entries(w).filter(([b, v]) => v && e.dJ[b]), ait = {}, sec = [...new Set([...TEN, ...parcalar.flatMap((p) => [...(TAKIM[p] || [p]), ...(ESLIK[p] || [])])])].filter((p) => P[p] && !(p === 'ten_el' && parcalar.includes('eldiven')) && !(p === 'kapuson_ek' && parcalar.some((x) => x === 'yagmurluk' || x === 'canyelegi')));
  for (const t of parcalar) for (const p of TAKIM[t] || []) if (p !== 'esofman_ek') ait[p] = t;
  if (parcalar.includes('sac_yanlar') || (parcalar.some((x) => SAPKA.test(x)) && parcalar.some((x) => /^(sac_|kuyruk|topuz|orgu)/.test(x)))) kazinmis = Math.max(kazinmis, .75); // saç dibi görünür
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
      if (desen && desenli.includes(a)) ds.fill(255, o, o + p.n);
      pos.set(v, o * 3); nor.set(nn, o * 3); uv.set(p.uv, o * 2); si.set(p.sj, o * 4); sw.set(p.sw, o * 4);
      C.set(mad === 'ten' ? ten : mad === 'sac' ? sac : mad === 'goz' ? 0xffffff : renk[a] ?? (/_taban$|gozluk|esofman_ek/.test(a) ? 0xffffff : 0x8a8f94)); for (let i = 0; i < p.n; i++) { col[(o + i) * 3] = p.renk[i * 3] * C.r; col[(o + i) * 3 + 1] = p.renk[i * 3 + 1] * C.g; col[(o + i) * 3 + 2] = p.renk[i * 3 + 2] * C.b; }
      const giz = sec.map((d) => p.giz[d]).filter(Boolean), kapali = a === 'ten_ayak' && ['spor', 'bot', 'cizme'].some((x) => parcalar.includes(x)); // kapalı ayakkabının içindeki ayak çizilmez
      for (let t = 0, q = 0; t < p.ix.length; t += 3, q++) if (!(kapali && Math.min(p.pos[p.ix[t] * 3 + 1], p.pos[p.ix[t + 1] * 3 + 1], p.pos[p.ix[t + 2] * 3 + 1]) < .08) && !giz.some((g) => g[q >> 3] >> (q & 7) & 1)) ix.push(p.ix[t] + o, p.ix[t + 1] + o, p.ix[t + 2] + o);
      o += p.n;
    }
    const duz = mad !== 'ten' && mad !== 'goz' && !(mad === 'kumas' && desen), km = P[liste[0]], m = duz ? (km.ortak ??= Object.assign(km.malz.clone(), { userData: { ortak: true } })) : km.malz.clone(); // düz kumaş, parlak ve saç herkeste ortak m.vertexColors = true; m.color.set(0xffffff);
    if (mad === 'ten') { // kıl maskesi: R kaş, G kirli sakal, B kazınmış saç
      const maske = m.emissiveMap, u = { sacR: { value: new THREE.Color(sac) }, kil: { value: new THREE.Vector3(.95 * kas, kirli, kazinmis) }, maske: { value: maske } }; m.emissiveMap = null;
      m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 sacR, kil; uniform sampler2D maske;\nvoid main() {').replace('#include <color_fragment>', '#include <color_fragment>\n vec3 mk = texture2D(maske, vMapUv).rgb * kil; diffuseColor.rgb = mix(diffuseColor.rgb, sacR, clamp(mk.r + mk.g + mk.b, 0., 1.));'); }; m.customProgramCacheKey = () => 'insan-ten';
    }
    if (mad === 'goz') { m.onBeforeCompile = (s) => { s.uniforms.irisR = { value: new THREE.Color(goz) }; s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 irisR;\nvoid main() {').replace('#include <color_fragment>', '#include <color_fragment>\n float ir = length(vMapUv * 2. - 1.); if (ir < .5) diffuseColor.rgb = mix(diffuseColor.rgb, irisR * (.35 + dot(diffuseColor.rgb, vec3(3.2))), (1. - smoothstep(.43, .5, ir)) * smoothstep(.17, .22, ir));'); }; m.customProgramCacheKey = () => 'insan-goz'; }
    if (mad === 'kumas' && desen) desenle(m, desen, desenRenk);
    if (!m.userData.dolgulu) dolgula(m);
    geo.addGroup(bas, ix.length - bas, malz.length); malz.push(m);
  }
  for (const [ad, d, k] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3], ['skinIndex', si, 4], ['skinWeight', sw, 4]]) geo.setAttribute(ad, new THREE.BufferAttribute(d, k)); if (desen) geo.setAttribute('ds', new THREE.BufferAttribute(ds, 1, true)); geo.setIndex(ix);
  // iskelet: eklem yerleri biçime göre kayar, kemikler durağanda dönüşsüzdür
  const J = e.J.slice(); for (const [b, k] of W) e.dJ[b].forEach((x, i) => { J[i] += x * k; });
  const v = (i) => new THREE.Vector3(J[i * 3], J[i * 3 + 1], J[i * 3 + 2]), R = (i) => { const r = e.R.slice(i * 9, i * 9 + 9); return new THREE.Matrix4().set(r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, 0, 0, 0, 1); }, p = {}, K = [], T = [];
  for (let i = 0; i < N; i++) { const b = new THREE.Bone(), a = e.ata[i]; b.name = e.kemikler[i]; if (a < 0) b.position.copy(v(i)); else { b.position.copy(v(i)).sub(v(a)).applyMatrix4(R(a)); K[a].add(b); } K.push(b); p[b.name] = b; const j = v(i); T.push(R(i).multiply(new THREE.Matrix4().makeTranslation(-j.x, -j.y, -j.z))); }
  const g = new THREE.Group(), ag = new THREE.SkinnedMesh(geo, malz), capa = {}; g.add(K[0], ag); g.updateMatrixWorld(true); ag.bind(new THREE.Skeleton(K, T), new THREE.Matrix4()); ag.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 1.5);
  for (const [ad, c] of Object.entries(e.capa)) { const d = new THREE.Object3D(); d.position.fromArray(c.p); for (const [b, k] of W) if (c.d[b]) { d.position.x += c.d[b][0] * k; d.position.y += c.d[b][1] * k; d.position.z += c.d[b][2] * k; } d.userData = c; p[c.kemik].add(d); capa[ad] = d; }
  const kisi = { g, p, ag, capa }; for (const y of ['S', 'D']) tut(kisi, gltf, y, tutus[y] || 'gevsek'); return kisi;
}
// gece kimsenin yüzü kapkara kalmasın: bakana dönük yerler lamba renginde hafifçe aydınlanır (ek ışık yok, bedava)
export const geceDolgu = { value: 0 };
function dolgula(m) {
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
    const f = [, 'step(.5, fract(d.y / .046))', '.5 * step(.5, fract(d.y / .062)) + .5 * step(.5, fract(yan / .062))', 'step(.72, fract(yan / .034))', '1. - smoothstep(.0055, .0072, length((fract(vec2(yan, d.y) / .034 + vec2(step(.5, fract(d.y / .068)) * .5, 0.)) - .5) * .034))', 'smoothstep(-.06, .06, sin(d.y * 41. + sin(yan * 33.) * 2.1) + sin(yan * 47. + sin(d.y * 29. + d.z * 9.) * 1.9) - .25)'][tur];
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 dsR; varying float vDs; varying vec3 vDur;\nvoid main() {').replace('#include <color_fragment>', '#include <color_fragment>\n if (vDs > .5) { vec3 d = vDur; float yan = abs(d.x) > .23 ? d.z : d.x; float dk = ' + f + '; float ton = dot(diffuseColor.rgb, vec3(.333)) / max(.02, dot(vColor.rgb, vec3(.333))); diffuseColor.rgb = mix(diffuseColor.rgb, dsR * min(ton, 1.2), clamp(dk, 0., 1.)); }');
  };
  m.customProgramCacheKey = () => 'insan-desen' + tur;
}
// el kapanması. ad: acik | gevsek | kamis | kol | yumruk
export function tut(kisi, gltf, yan, ad) {
  const { e } = hazirla(gltf), [a, b] = TUTUS[ad], x = new THREE.Vector3();
  for (const f of ['isaret', 'orta', 'yuzuk', 'serce']) [1.15, 1.5, .9].forEach((q, i) => kisi.p[`${f}${i + 1}${yan}`].quaternion.setFromAxisAngle(x.fromArray(e.eksen[f + yan]), -q * a * (f === 'isaret' ? .92 : f === 'serce' ? 1.08 : 1)));
  [.35, .55, .6].forEach((q, i) => kisi.p[`bas${i + 1}${yan}`].quaternion.setFromAxisAngle(x.fromArray(e.eksen['bas' + yan]), q * b));
}
