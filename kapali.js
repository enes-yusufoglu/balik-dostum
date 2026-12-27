// Kapalı ve diz altı kıyafetler: modele yeni dosya eklemeden, var olan beden ve giysi ölçülerinden açılışta kurulur (kisi.js çağırır).
// dizalti: kaprinin diz altında biten hâli · etek · tunik_ek (uzun kollunun eteği) · basortu · mont, pardosu_ek
export const EKLI = ['dizalti', 'etek', 'tunik_ek', 'basortu', 'mont', 'pardosu_ek'];
const yum = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const YON = 48;
export function kapaliKur(P, e) {
  const K = (ad) => e.kemikler.indexOf(ad), duz = e.duz, km = P.uzunkol; if (!km || !P.pantolon || !P.kapri) return;
  const yer = (ad, b) => { const p = P[ad], d = b && p.hedef[b]; if (!d) return p.pos; const y = p.pos.slice(); for (let i = 0; i < y.length; i++) y[i] += d[i]; return y; };
  // y yüksekliğinde gövdeyi saran gergin kumaşın yarıçapı: dışbükey zarf
  const zarf = (A, y, pay, zc = 0) => { const h = new Float32Array(YON).fill(0.02);
    for (let i = 0; i < A.length; i += 3) if (Math.abs(A[i + 1] - y) < pay) for (let k = 0; k < YON; k++) { const t = k / YON * Math.PI * 2, d = Math.sin(t) * A[i] - Math.cos(t) * (A[i + 2] - zc); if (d > h[k]) h[k] = d; }
    return (t) => { let r = 9; for (let k = 0; k < YON; k++) { const c = Math.cos(t - k / YON * Math.PI * 2); if (c > 0.2) r = Math.min(r, h[k] / c); } return r; }; };
  const HEP = [...new Set(['ten_bas', 'pantolon', 'uzunkol'].flatMap((a) => Object.keys(P[a].hedef)))];
  // satır×sütun ağ. nokta(b) -> Float32Array; ag(satır, sütun, x, y) -> [[kemik, ağırlık]…]; golge(satır, sütun)
  const kur = (ad, S, N, nokta, ag, golge, giz = {}, malz = km) => {
    const M = N + 1, n = S * M, pos = nokta(null), hedef = {}, uv = new Float32Array(n * 2), renk = new Float32Array(n * 3), kay = new Uint32Array(n), sj = new Uint8Array(n * 4), sw = new Float32Array(n * 4), ix = [], nor = new Float32Array(n * 3);
    for (const b of HEP) { const y = nokta(b); let en = 0; for (let i = 0; i < y.length; i++) { y[i] -= pos[i]; en = Math.max(en, Math.abs(y[i])); } if (en > 8e-4) hedef[b] = y; }
    for (let s = 0; s < S; s++) for (let k = 0; k < M; k++) { const i = s * M + k; kay[i] = s * M + k % N; uv[i * 2] = duz[0]; uv[i * 2 + 1] = duz[1]; const g = golge(s, k); renk[i * 3] = renk[i * 3 + 1] = renk[i * 3 + 2] = g;
      const w = ag(s, k, pos[i * 3], pos[i * 3 + 1]).filter((q) => q[1] > 0.004).sort((a, c) => c[1] - a[1]).slice(0, 4), t = w.reduce((a, q) => a + q[1], 0); w.forEach((q, j) => { sj[i * 4 + j] = q[0]; sw[i * 4 + j] = q[1] / t; });
      if (s < S - 1 && k < N) ix.push(i, i + 1, i + M, i + 1, i + M + 1, i + M); }
    // yüzler dışa baksın
    let hac = 0; for (let t = 0; t < ix.length; t += 3) { const [a, b, c] = [ix[t] * 3, ix[t + 1] * 3, ix[t + 2] * 3]; hac += pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1]) - (pos[a + 1] - 1) * (pos[b] * pos[c + 2] - pos[b + 2] * pos[c]) + pos[a + 2] * (pos[b] * (pos[c + 1] - 1) - (pos[b + 1] - 1) * pos[c]); }
    if (hac < 0) for (let t = 0; t < ix.length; t += 3) { const q = ix[t + 1]; ix[t + 1] = ix[t + 2]; ix[t + 2] = q; }
    for (let t = 0; t < ix.length; t += 3) { const [i, j, k] = [ix[t] * 3, ix[t + 1] * 3, ix[t + 2] * 3], ax = pos[j] - pos[i], ay = pos[j + 1] - pos[i + 1], az = pos[j + 2] - pos[i + 2], bx = pos[k] - pos[i], by = pos[k + 1] - pos[i + 1], bz = pos[k + 2] - pos[i + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; for (const q of [ix[t], ix[t + 1], ix[t + 2]]) { const c = kay[q] * 3; nor[c] += x; nor[c + 1] += y; nor[c + 2] += z; } }
    for (let i = 0; i < n; i++) { const c = kay[i] * 3, l = Math.hypot(nor[c], nor[c + 1], nor[c + 2]) || 1, v = [nor[c] / l, nor[c + 1] / l, nor[c + 2] / l]; if (kay[i] !== i) nor.set(v, i * 3); } for (let i = 0; i < n; i++) if (kay[i] === i) { const c = i * 3, l = Math.hypot(nor[c], nor[c + 1], nor[c + 2]) || 1; nor[c] /= l; nor[c + 1] /= l; nor[c + 2] /= l; }
    P[ad] = { n, pos, hedef, kay, giz, nor, uv, renk, sj, sw, ix: Uint16Array.from(ix), malz: malz.malz, mad: malz.mad, etekli: ad !== 'basortu' };
  };
  // bacaklara asılı kumaş: üstte kalçaya, aşağıda iki bacağa birlikte bağlı; adımda gerilir, oturunca dize serilir
  const bacakAg = (enc) => (s, k, x, y) => { const u = yum(0.93, 0.76, y) * enc, d = yum(0.56, 0.42, y) * 0.9 * u, sag = yum(-0.13, 0.13, x); return [[K('kalca'), 1 - u], [K('uylukS'), (u - d) * (1 - sag)], [K('uylukD'), (u - d) * sag], [K('dizS'), d * (1 - sag)], [K('dizD'), d * sag]]; };
  const kat = (t, y) => Math.sin(t * 9 + 1.3 * Math.sin(t * 2 + 0.6)) * 0.6 + Math.sin(t * 5 + y * 3) * 0.4; // pili
  const ince = P.ten_bas?.n > 1800, N1 = ince ? 44 : 22;
  const etekli = (ad, ust, alt, S, pay, acil, enc, kaynak, malz) => {
    const Y = Array.from({ length: S }, (_, s) => ust + (alt - ust) * (s / (S - 1)) ** 0.85); Y.push(alt + 0.012); // son satır içe kıvrık kenar
    kur(ad, S + 1, N1, (b) => {
      const o = new Float32Array((S + 1) * (N1 + 1) * 3), A = kaynak.map((q) => yer(q, b)), once = new Float32Array(N1 + 1);
      Y.forEach((y, s) => { const z = A.map((q) => zarf(q, y, 0.05)); for (let k = 0; k <= N1; k++) { const t = (k % N1) / N1 * Math.PI * 2, in_ = yum(ust, alt, y);
        let r = s === S ? once[k] - 0.012 : Math.max(...z.map((f) => f(t))) + pay(y) + acil * in_ + kat(t, y) * 0.013 * in_; if (s && s < S) r = Math.max(r, once[k] - (Y[s - 1] - y) * 0.16); once[k] = r;
        const i = (s * (N1 + 1) + k) * 3; o[i] = Math.sin(t) * r; o[i + 1] = y; o[i + 2] = -Math.cos(t) * r; } });
      return o;
    }, bacakAg(enc), (s, k) => (s === S ? 0.55 : 0.9 + 0.1 * kat(k / N1 * Math.PI * 2, 0) * yum(0.93, 0.5, Y[s])), {}, malz);
  };
  etekli('etek', 0.985, 0.095, ince ? 16 : 9, (y) => -0.012 + 0.024 * yum(0.86, 0.76, y), 0.05, 1, ['pantolon']);
  etekli('tunik_ek', 0.893, 0.6, ince ? 9 : 5, (y) => 0.004 + 0.022 * yum(0.89, 0.8, y), 0.034, 1, ['pantolon', 'uzunkol']);
  // --- diz altı şort
  { const q = P.kapri, tas = (y) => (y < 0.66 ? 0.66 - (0.66 - y) * ((0.66 - 0.385) / (0.66 - 0.265)) : y), pos = q.pos.slice(), giz = {};
    for (let i = 0; i < q.n; i++) { const y = pos[i * 3 + 1], a = yum(0.62, 0.45, tas(y)); pos[i * 3 + 1] = tas(y); for (const j of [0, 2]) pos[i * 3 + j] += q.nor[i * 3 + j] * 0.007 * a; }
    P.dizalti = { ...q, pos };
    for (const p of Object.values(P)) if (p.giz.kapri && p !== P.dizalti) { const g = p.giz.kapri.slice(); for (let t = 0; t * 3 < p.ix.length; t++) if (Math.min(p.pos[p.ix[t * 3] * 3 + 1], p.pos[p.ix[t * 3 + 1] * 3 + 1], p.pos[p.ix[t * 3 + 2] * 3 + 1]) < 0.52) g[t >> 3] &= ~(1 << (t & 7)); p.giz.dizalti = g; } }
  // --- mont (yağmurluk kesimi, kumaş) ve uzun pardösü eteği
  if (P.yagmurluk) {
    P.mont = { ...P.yagmurluk, malz: km.malz, mad: 'kumas', renk: P.yagmurluk.renk.slice() };
    for (const p of Object.values(P)) if (p.giz.yagmurluk) p.giz.mont = p.giz.yagmurluk;
    etekli('pardosu_ek', 0.868, 0.17, ince ? 14 : 8, (y) => 0.006 + 0.016 * yum(0.87, 0.78, y), 0.055, 1, ['pantolon', 'mont']);
  }
  // etek ve pardösü altında bacak çizilmez
  for (const ad of ['etek', 'pardosu_ek']) for (const b of ['ten_bacak', 'pantolon', 'kapri', 'dizalti', 'kot_ek', 'esofman_ek']) { const p = P[b]; if (!p || (ad === 'etek' && b !== 'ten_bacak')) continue; const alt = ad === 'etek' ? 0.15 : 0.24, g = new Uint8Array(Math.ceil(p.ix.length / 24)); for (let t = 0; t * 3 < p.ix.length; t++) if (Math.min(p.pos[p.ix[t * 3] * 3 + 1], p.pos[p.ix[t * 3 + 1] * 3 + 1], p.pos[p.ix[t * 3 + 2] * 3 + 1]) > alt) g[t >> 3] |= 1 << (t & 7); p.giz[ad] = g; }
  // üstteki kumaşın altında kalan etek beli çizilmez
  { const p = P.etek, ust = (y0) => { const g = new Uint8Array(Math.ceil(p.ix.length / 24)); for (let t = 0; t * 3 < p.ix.length; t++) if (Math.min(p.pos[p.ix[t * 3] * 3 + 1], p.pos[p.ix[t * 3 + 1] * 3 + 1], p.pos[p.ix[t * 3 + 2] * 3 + 1]) > y0) g[t >> 3] |= 1 << (t & 7); return g; }, a = ust(0.64), b = ust(0.9), c = ust(0.22);
    p.giz = { ...p.giz, tunik_ek: a, pardosu_ek: c }; for (const ad of ['tisort', 'uzunkol', 'kazak', 'yagmurluk', 'mont']) p.giz[ad] = b;
    const t = P.tunik_ek; if (P.pardosu_ek) t.giz = { ...t.giz, pardosu_ek: new Uint8Array(Math.ceil(t.ix.length / 24)).fill(255) }; }
  basortu(P, K, kur, yer, zarf, ince);
}
// başörtüsü: yüzü açık bırakan örtü + çenenin altından yakaya inen boyun parçası (tek ağ; ortadaki satır ikisini gizlice bağlar)
function basortu(P, K, kur, yer, zarf, ince) {
  const N = ince ? 36 : 20, S1 = ince ? 11 : 7, S2 = ince ? 8 : 5, C = [0, 1.655, -0.005], BAS = K('bas'), GOV = K('govde'), D = [];
  for (let i = 0; i < 260; i++) { const y = 1 - 2 * (i + 0.5) / 260, r = Math.sqrt(1 - y * y), a = i * 2.39996; D.push([r * Math.cos(a), y, r * Math.sin(a)]); }
  const aci = (f) => { const s = Math.sin(f); return (58 - (s > 0 ? 15 : 10) * s * s) * Math.PI / 180; }; // yüz açıklığı
  const SAT = S1 + 1 + S2;
  kur('basortu', SAT, N, (b) => {
    const A = yer('ten_bas', b), o = new Float32Array(SAT * (N + 1) * 3), H = new Float32Array(D.length);
    for (let i = 0; i < A.length; i += 3) { if (A[i + 1] < 1.572) continue; const x = Math.max(-0.079, Math.min(0.079, A[i])) - C[0], y = A[i + 1] - C[1], z = A[i + 2] - C[2]; if (z < -0.118) continue; for (let k = 0; k < D.length; k++) { const d = D[k], h = d[0] * x + d[1] * y + d[2] * z; if (h > H[k]) H[k] = h; } }
    const R = (d) => { let r = 9; for (let k = 0; k < D.length; k++) { const c = D[k][0] * d[0] + D[k][1] * d[1] + D[k][2] * d[2]; if (c > 0.25) r = Math.min(r, H[k] / c); } return r; };
    const koy = (s, k, x, y, z) => { const i = (s * (N + 1) + k) * 3; o[i] = x; o[i + 1] = y; o[i + 2] = z; };
    for (let k = 0; k <= N; k++) {
      const f = (k % N) / N * Math.PI * 2 + Math.PI / 2, a0 = aci(f);
      for (let s = 0; s <= S1; s++) { // 0: içe kıvrık dudak, 1: yüz kenarı … S1: ense
        const u = Math.max(0, s - 1) / (S1 - 1), a = a0 + (Math.PI - 0.02 - a0) * u, d = [Math.sin(a) * Math.cos(f), Math.sin(a) * Math.sin(f), -Math.cos(a)];
        const r = R(d) + (s ? 0.011 + 0.0035 * Math.sin(u * 24 + Math.sin(f) * 2) * (1 - u) : -0.004); koy(s, k, C[0] + d[0] * r, C[1] + d[1] * r, C[2] + d[2] * r); }
    }
    const zc = 0.012;
    for (let s = 0; s < S2; s++) { const y = 1.615 - s / (S2 - 1) * 0.172, z = zarf(A, Math.min(y, 1.585), 0.02, zc), bo = zarf(A, 1.51, 0.02, zc), w = yum(1.60, 1.50, y);
      for (let k = 0; k <= N; k++) { const t = (k % N) / N * Math.PI * 2, ge = y > 1.5 ? Math.min(z(t), 0.088) : z(t), r = Math.max(0.05, Math.min(ge, y < 1.475 ? bo(t) + 0.03 : 9) * (1 - w) + Math.min(ge, bo(t) + 0.03) * w) + 0.010 + 0.004 * Math.sin(y * 150 + Math.sin(t + 0.8) * 2.6); koy(S1 + 1 + s, k, Math.sin(t) * r, y, zc - Math.cos(t) * r); } }
    return o;
  }, (s, k, x, y) => { const w = s <= S1 ? 1 : yum(1.46, 1.56, y); return [[BAS, w], [GOV, 1 - w]]; }, (s) => (s === 0 ? 0.6 : s > S1 ? 0.86 : 1));
  const q = P.basortu, M = N + 1, ix = [...q.ix].filter((_, i, a) => { const t = i - i % 3, e = Math.min(a[t], a[t + 1], a[t + 2]); return !(e >= S1 * M && e < (S1 + 1) * M); }); q.ix = Uint16Array.from(ix); // iki parçayı bağlayan sıra çizilmez
  if (P.ten_bas) { const p = P.ten_bas, g = new Uint8Array(Math.ceil(p.ix.length / 24)); for (let t = 0; t * 3 < p.ix.length; t++) { let ic = true; for (let j = 0; j < 3; j++) { const i = p.ix[t * 3 + j] * 3; if (p.pos[i + 2] < 0.0 || p.pos[i + 1] < 1.5) ic = false; } if (ic) g[t >> 3] |= 1 << (t & 7); } p.giz.basortu = g; }
}
