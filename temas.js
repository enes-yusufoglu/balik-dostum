// Güvertede bedene bedene temas: kimse kimsenin içinden geçmez. Hafif değince ikisi de biraz kayar, koşarak çarpınca karşıdaki sendeler, sen de durursun; kimse düşmez.
// Kaptanla Cemil çarpmanın şiddetine, üst üste gelmesine ve senin cevabına göre konuşur (sözler kaptansoz.js ve micosoz.js, "t" ile başlar).
const R = 0.52, SERT = 2.3, DEGME = 0.7; // iki gövde arası (m); koşar gibi çarpma, söz edilecek en az hız (m/sn)
const sinirla = (v, a, b) => Math.max(a, Math.min(b, v));
export function temasKur({ konum, kisiler, de, konusur, bosMu, dalga, vur, gonder, digerleri, dur, uyar, uykulu }) {
  const e = { x: konum.x, z: konum.z }, K = {}, kam = { p: 0, r: 0, vp: 0, vr: 0 };
  let t = 0, hx = 0, hz = 0, yavas = 0, sonOmuz = -9; const sayac = {};
  const kisi = (ad) => (K[ad] ??= { son: -9, n: 0, ilk: -99, zor: 0, degdi: false, soz: null, sozT: -99, kirgin: 0, laf: -99, r: R });
  const sirayla = (ad, n) => ad + (1 + (sayac[ad] = (sayac[ad] ?? Math.floor(Math.random() * n)) + 1) % n);
  // oyuncunun başına ve eline gelen etki; nx, nz: itildiği yön
  function sars(nx, nz, g, yaw) { const s = Math.sin(yaw), c = Math.cos(yaw); kam.vp += -(nx * s + nz * c) * 0.55 * g; kam.vr += -(nx * c - nz * s) * 0.55 * g; }
  function soyle(ad, k, v, denizden) {
    const sert = v > SERT; if (t - k.ilk > 75) { k.ilk = t; k.n = 0; } k.n++;
    if (!konusur() || t - k.laf < (sert ? 5 : k.n >= 3 ? 9 : 24)) return;
    const id = denizden ? sirayla('tdalga', 2) : k.n >= 3 ? sirayla('ttek', 3) : k.kirgin ? sirayla('tkir', 2) : sert ? sirayla('tsert', 4) : sirayla('thaf', 4);
    k.laf = t; k.soz = denizden ? null : id; k.sozT = t; k.sert = sert; de(ad, id);
  }
  return {
    // yürüyüş hızı çarpanı: sert çarpınca adımın kesilir
    get hiz() { return 1 - 0.75 * sinirla(yavas / 0.45, 0, 1); }, kam,
    guncelle(dt, yaw, var_) {
      t += dt; yavas = Math.max(0, yavas - dt);
      kam.vp += (-120 * kam.p - 14 * kam.vp) * dt; kam.vr += (-120 * kam.r - 14 * kam.vr) * dt; kam.p += kam.vp * dt; kam.r += kam.vr * dt;
      let vx = (konum.x - e.x) / Math.max(dt, 1e-3), vz = (konum.z - e.z) / Math.max(dt, 1e-3); if (Math.hypot(vx, vz) > 7) vx = vz = hx = hz = 0;
      const a = Math.min(1, dt * 18); hx += (vx - hx) * a; hz += (vz - hz) * a;
      if (var_) for (const [ad, g] of kisiler()) {
        if (!g) continue; const k = kisi(ad), y = g.uyuyor ? g.durum.oturak : g.yer, dx = y.x - konum.x, dz = y.z - konum.z, d = Math.hypot(dx, dz);
        if (d >= k.r) { if (d > R + 0.06) { k.degdi = false; k.zor = 0; k.r = R; } continue; }
        const nx = d > 0.02 ? dx / d : -Math.sin(yaw), nz = d > 0.02 ? dz / d : -Math.cos(yaw), v = Math.max(0, hx * nx + hz * nz), ic = k.r - d, sabit = g.is === 'dumen' || g.is === 'demir' || g.is === 'uyku';
        if (!k.degdi && t - k.son > 0.5) {
          k.degdi = true; k.son = t;
          if (v > DEGME) { const guc = sinirla((v - 0.4) / 3, 0.1, 1); g.it(nx, nz, sabit ? guc * 0.5 : guc); gonder({ ne: 'temas', k: ad, n: [+nx.toFixed(2), +nz.toFixed(2)], g: +guc.toFixed(2) }); sars(-nx, -nz, guc, yaw); vur(guc); if (v > SERT) { yavas = 0.45; hx = hz = 0; dur(); } if (!uyar?.(ad, v > SERT)) soyle(ad, k, v, dalga() && v < SERT); }
        }
        // iç içe kalan pay paylaşılır; o kayamıyorsa sen durursun
        const it = (a, b) => g.kay(a * ic * 0.55, b * ic * 0.55), pay = sabit ? 0 : it(nx, nz) || it(nx * 0.4 - nz, nz * 0.4 + nx) || it(nx * 0.4 + nz, nz * 0.4 - nx) ? 0.45 : 1, bx = konum.x - nx * ic * (pay || 1), bz = konum.z - nz * ic * (pay || 1);
        if (bosMu(bx, bz, konum.x, konum.z)) { konum.x = bx; konum.z = bz; }
        // açıkta yanından dolanılır, içinden geçilmez. Kamarada ve kapısında kimse kilitlenmez: bir buçuk saniye dayanınca yan yana sıkışıp geçilir
        const dar = konum.z < -2.6 && Math.abs(konum.x) < 1.25; if ((k.zor += dt) > 1.5) k.r = Math.max(g.is === 'dumen' ? 0.44 : !dar ? 0.42 : k.zor > 8 ? 0.12 : 0.3, k.r - dt * 0.4);
      }
      // odadaki öbür oyuncular: yol zaten kesilir, burada yalnız çarpmanın etkisi var
      const h = Math.hypot(hx, hz); if (var_ && h > 1.2 && t - sonOmuz > 0.9) for (const [x, z] of digerleri()) { const dx = x - konum.x, dz = z - konum.z, d = Math.hypot(dx, dz) || 1, v = (hx * dx + hz * dz) / d; if (d < 0.62 && v > 1.2) { sonOmuz = t; const guc = sinirla((v - 0.4) / 3, 0.1, 1); sars(-dx / d, -dz / d, guc, yaw); vur(guc); if (v > SERT) { yavas = 0.45; dur(); } gonder({ ne: 'temas', x: +x.toFixed(2), z: +z.toFixed(2), n: [+(dx / d).toFixed(2), +(dz / d).toFixed(2)], g: +guc.toFixed(2) }); break; } }
      e.x = konum.x; e.z = konum.z;
    },
    // başkasının çarpması: kaptan herkeste sendeler, çarpılan oyuncu itişi hisseder
    disaridan(y, yaw, kim) {
      const n = Array.isArray(y.n) ? y.n.map(Number) : [], g = sinirla(+y.g || 0, 0, 1); if (n.length !== 2 || !n.every(Number.isFinite)) return null; const u = Math.hypot(...n) || 1, nx = n[0] / u, nz = n[1] / u;
      if (y.k) { kisiler().find(([ad]) => ad === y.k)?.[1]?.it(nx, nz, g); return null; }
      if (Math.hypot(+y.x - konum.x, +y.z - konum.z) > 0.6 || t - sonOmuz < 0.6) return null;
      sonOmuz = t; sars(nx, nz, g, yaw); vur(g * 0.8); const bx = konum.x + nx * 0.12 * g, bz = konum.z + nz * 0.12 * g; if (bosMu(bx, bz, konum.x, konum.z)) { konum.x = bx; konum.z = bz; }
      return g > 0.6 ? `${kim} sana çarptı.` : null;
    },
    bekler: (ad) => !!K[ad]?.soz && t - K[ad].sozT < 12,
    // konuşma penceresi: az önce çarptıysan ona cevap verirsin, kırgınsa önce gönlünü alırsın
    acilis(ad) {
      if (ad === 'kaptan' && uykulu?.()) return { soz: sirayla('uykon', 4), yeni: false, sayfa: (api) => () => [['el', 'Kusura bakma kaptan, uyandırdım', (b) => { api.cevap(sirayla('uyozur', 2), b); api.ana(); }], ['yukari', 'Bir şey soracaktım', () => api.ana()]], anla: () => false };
      const k = K[ad]; if (!k) return null; const yeni = k.soz && t - k.sozT < 12; if (!yeni && !k.kirgin) return null;
      const soz = yeni ? k.soz : sirayla('tkir', 2), bitir = (api, id, b) => { k.soz = null; api.cevap(id, b); api.kapatirken(3000); };
      const ozur = (api) => (b) => { const barisma = k.kirgin > 0; k.kirgin = 0; k.n = 0; bitir(api, barisma ? sirayla('tbaris', 2) : sirayla('tozur', 3), b); };
      const saka = (api) => (b) => bitir(api, k.kirgin || k.n >= 3 ? sirayla('tkizdi', 2) : sirayla('tsaka', 3), b), ters = (api) => (b) => { k.kirgin = Math.min(3, k.kirgin + 1); bitir(api, sirayla('tters', 3), b); };
      return { soz, yeni, sayfa: (api) => () => [['el', 'Kusura bakma, görmedim', ozur(api)], ['sohbet', 'Güverte dar, ben ne yapayım', saka(api)], ['hayir', 'Önümde durma o zaman', ters(api)], ['yukari', 'Başka bir şey diyecektim', () => { k.soz = null; api.ana(); }]],
        anla: (s, b, api) => (/özür|kusura|pardon|affed|affet|görmedim|bilerek/.test(s) ? ozur(api)(b) : /önümde|çekil|sana ne|bana ne|karışma/.test(s) ? ters(api)(b) : /dar|şaka|dalga|kaydım|deniz/.test(s) ? saka(api)(b) : false) !== false };
    },
    get durum() { return K; },
  };
}
