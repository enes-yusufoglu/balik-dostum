// Sahil güvenlik baskını: çiftlik sınırına yüz metreden yakın avlananın üstüne gelir. Kaptan görünce kaçar; yakalanan cezasını öder.
// Botu odayı yöneten yürütür, ötekiler gelen konumu izler. Yeri filo.js'teki sahil botunun b.el alanıyla verilir.
import { KAFES } from './dunya.js';
import { ciftlikli } from './turler.js';
import { tl, kucuk } from './para.js';

const YASAK = 100, KURTAR = 180, GEL = 8, KOVALA = 9.8, YAKALA = 24;
export const CEZA = { yasak: 240, boy: 300, boyTane: 100 }; // boy altı balık: kaç kez uyarıldığına bakılmaz, her denetimde kesin ceza
const UYARI = 7200; // saniye: bu süre içinde yeniden gelirse ceza yazabilir, sonra yine önce uyarır
export const ciftlikM = (x, z) => Math.min(...KAFES.map(([a, b]) => Math.hypot(x - a, z - b) - 8.5));

const stil = document.createElement('style');
stil.textContent = `#sahilKart{position:fixed;left:50%;top:max(84px,calc(env(safe-area-inset-top) + 78px));transform:translateX(-50%);z-index:24;display:flex;gap:10px;align-items:center;padding:7px 8px 7px 14px;border-radius:14px;background:#0f1a2cee;border:1px solid #ff7a5c88;color:#eef6fa;font-size:14px;font-weight:600;white-space:nowrap}
#sahilKart[hidden]{display:none} #sahilKart i{width:9px;height:9px;border-radius:50%;background:#4aa8ff;animation:sgYan .5s steps(2) infinite} #sahilKart.sakin{border-color:#f0874f55} #sahilKart.sakin i{display:none} #sahilKart button{min-height:36px;padding:3px 13px;border-radius:10px;font-size:14px;font-weight:700;background:var(--altin);color:var(--koyu)} #sahilKart button[hidden]{display:none}
@keyframes sgYan{50%{background:#ff5a4a}} body:has(#sahilKart:not([hidden])) #alt{visibility:hidden} body:has(#sahilKart:not([hidden])) #bildirim{margin-top:48px !important} body.dokun #sahilKart{font-size:13px;top:max(46px,calc(env(safe-area-inset-top) + 40px))} body.dokun:has(#sahilKart:not([hidden])) #bildirim{margin-top:92px !important} body:has(#diyalog:not([hidden])) #sahilKart{visibility:hidden}`;
document.head.append(stil);

export function sahilKur({ oda, balik, dunya, bakis, bildir, S, mera, sefer, dumende, para, de, oltaBos, oltaTopla, herkesBos, uyuyor, uygun, tus, titret = () => {}, cezaGel }) {
  const T = balik.tekne, r = (a, b) => a + Math.random() * (b - a);
  let hal = '', x = 0, z = 0, h = 0, v = 0, fark = false, farkM = 200, sure = 0, kac = false, yakin = 0, yakinda = 0, sayac = r(5400, 10800), boySay = r(3000, 6000), boyMu = false, uyariAn = -1e9, uyar = false, yanT = 0, gonderT = 0, sonHaber = 0, uzakT = 0, teklif = 0, teklifOldu = false, diger = null, topT = 0, yan = 1, zaman = 0, cizT = 0, hedef = null;
  const kart = Object.assign(document.createElement('div'), { id: 'sahilKart', hidden: true }), isik = document.createElement('i'), yazi = document.createElement('span'), dugme = document.createElement('button'); kart.append(isik, yazi, dugme); document.body.append(kart); dugme.onclick = () => evet();
  const bot = () => dunya.filo?.liste?.find((b) => b.tip === 'sahil'), m = () => Math.hypot(x - T.x, z - T.z), yol = (o) => { if (oda().acik) oda().olay({ ne: 'sefer', t: 'sahil', ...o }); };
  const paket = () => ({ h: hal, x: +x.toFixed(1), z: +z.toFixed(1), y: +h.toFixed(3), v: +v.toFixed(1), f: fark ? 1 : 0, k: kac ? 1 : 0, ...(uyar ? { u: 1 } : {}), ...(boyMu ? { b: 1 } : {}), ...(diger ? { d: [diger.i, +diger.x.toFixed(1), +diger.z.toFixed(1), +diger.h.toFixed(2)] } : {}) });
  const acik = (X, Z, pay = 6) => dunya.engel.every(([a, b, c]) => Math.hypot(X - a, Z - b) > c + pay), temiz = (ax, az, bx, bz, pay) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 12); for (let i = 0; i <= n; i++) if (!acik(ax + (bx - ax) * i / n, az + (bz - az) * i / n, pay)) return false; return true; };
  const disBos = (b) => { if (b) { b.el = null; b.elden = true; b.alarm = false; } };

  // ---------- başlangıç ----------
  function yerSec() { // devriye görünüyorsa olduğu yerden, yoksa açık denizden gelir
    const b = bot(); if (!b) return null; if (b.g.visible && Math.hypot(b.x - T.x, b.z - T.z) > 230) return [b.x, b.z, b.h];
    if (b.g.visible) return null; const a0 = Math.random() * 6.28; let en = null, ep = -1;
    for (let i = 0; i < 20; i++) { const a = a0 + i * 0.314, X = T.x + Math.sin(a) * 430, Z = T.z + Math.cos(a) * 430; if (!acik(X, Z, 14)) continue; const p = (temiz(X, Z, T.x, T.z, 9) ? 2 : 0) + Math.random(); if (p > ep) { ep = p; en = [X, Z, Math.atan2(X - T.x, Z - T.z)]; } }
    return en;
  }
  function baslat(boy = false) {
    const y = yerSec(); if (!y) return false; [x, z, h] = y; hal = 'gel'; v = GEL; fark = kac = false; farkM = r(190, 330); sure = yakin = yanT = topT = 0; diger = null; yan = 1; gonderT = 0; boyMu = boy; uyar = boy || zaman - uyariAn > UYARI;
    if (!uyar && Math.random() < 0.45) { const l = dunya.filo.liste, i = l.findIndex((b) => ['kayik', 'taka', 'yelken'].includes(b.tip) && b.g.visible && !b.duz && ciftlikM(b.x, b.z) < 190 && Math.hypot(b.x - T.x, b.z - T.z) > 40); if (i >= 0) diger = { i, x: l[i].x, z: l[i].z, h: l[i].h, v: 0, kac: false }; }
    yol(paket()); return true;
  }
  const bitir = () => { disBos(bot()); if (diger) disBos(dunya.filo?.liste?.[diger.i]); diger = null; hal = ''; fark = false; S.siren?.(null); sayac = r(5400, 10800); if (boyMu) boySay = r(4200, 8400); uyar = boyMu = false; };

  // ---------- kaçış ----------
  function kacis() { // çiftlikten iki yüz metre açık, bottan uzak ve önü boş yer
    let en = null, ep = -1e9; for (let i = 0; i < 32; i++) for (const u of [215, 260]) { const a = i * 0.196, X = T.x + Math.sin(a) * u, Z = T.z + Math.cos(a) * u; if (Math.hypot(X, Z) > 255 || !acik(X, Z, 14)) continue; const c = ciftlikM(X, Z), bx = X - x, bz = Z - z, dik = (Math.sin(a) * (T.x - x) + Math.cos(a) * (T.z - z)) / Math.max(1, m()); const p = Math.min(c, KURTAR + 10) * 1.2 + Math.hypot(bx, bz) * 0.35 + dik * 60 + (temiz(T.x, T.z, X, Z, 11) ? 70 : 0) + 45 * (-Math.sin(T.h) * Math.sin(a) - Math.cos(T.h) * Math.cos(a)); if (p > ep) { ep = p; en = [X, Z]; } }
    return en;
  }
  function gorundu(ad = '', erken = false) { // kaptan gördü ya da haber verildi
    if (fark) return; fark = true; topT = 0; S.siren?.(m(), 0);
    if (oda().yonetir) { de(erken ? ['shaber' + (1 + (Math.random() * 2 | 0))] : ['sgor' + (1 + (Math.random() * 3 | 0))]); gonderT = 0; }
    setTimeout(() => bildir(`${ad ? ad + ' haber verdi. ' : ''}${oltaBos() ? 'Kaçıyoruz, tutunun!' : 'Oltanı topla, kaçıyoruz!'}`, 4), 2600); titret([0.4, 0.2, 0.2]);
  }
  // ilk gelişte ceza yok: hoparlörden uyarır, döner gider
  function uyarildi() { uyariAn = zaman; if (boyDenet()) return void setTimeout(() => bildir('Sahil güvenlik uyardı: çiftliğe yüz metreden yakın avlanmak da yasak. Bir dahakine o da ceza.', 7), 9500); S.telsiz?.(); bildir('Sahil güvenlik uyardı: çiftliğe yüz metreden yakın avlanmak yasak. Bir daha gelirse ceza yazabilir.', 9); }
  // boy denetimi: herkes kendi buzluğundan sorumlu, boyu küçük balık varsa ceza kesin
  const yaz = (c) => { para.borclan(c); para.cezaYeni = { n: c, an: Date.now() }; setTimeout(() => cezaGel?.(), 3200); };
  function boyDenet(sor) {
    const n = para.liste.filter(kucuk).length; if (!n && !sor) return false; S.telsiz?.();
    if (!n) { bildir(para.liste.length ? 'Sahil güvenlik buzluğuna baktı: boylar uygun. Rastgele!' : 'Sahil güvenlik buzluğuna baktı, selam verip gidiyor.', 6); return false; }
    const c = CEZA.boy + CEZA.boyTane * Math.min(n, 5); yaz(c); bildir(`Buzluğunda boyu küçük ${n} balık var: ceza ${tl(c)}. Küçükleri buzluktan denize bırak, yoksa bir dahakine yine yazar.`, 10); return true;
  }
  function haberVer() { if (hal !== 'gel' || fark || uyar) return; if (oda().yonetir) gorundu('', true); else { yol({ h: 'haber' }); bildir('Kaptana seslendin!', 2); } }
  function sonuc(kacti) { // herkes kendi cezasını öder
    const n = para.liste.filter(kucuk).length, c = CEZA.yasak + (n ? CEZA.boy + CEZA.boyTane * Math.min(n, 5) : 0); void kacti; yaz(c); S.telsiz?.();
    bildir(`Sahil güvenlik cezası: ${tl(c)}. Uyarıdan sonra yine yasak bölgedeydik${n ? `, buzluğunda da boyu küçük ${n} balık var` : ''}. Telefonundan karekodla öde: hemen ödersen dörtte bir eksik.`, 9);
  }

  // ---------- bot sürüşü ----------
  function sur(hx, hz, hiz, dt, en = 0) {
    let a = Math.atan2(-(hx - x), -(hz - z)); const u = Math.hypot(hx - x, hz - z);
    for (const [ex, ez, er] of dunya.engel) { const dx = ex - x, dz = ez - z, d = Math.hypot(dx, dz); if (d > er + 34 || dx * -Math.sin(a) + dz * -Math.cos(a) < -2) continue; const capraz = -Math.sin(a) * dz + Math.cos(a) * dx, g = Math.max(0, 1 - (d - er - 9) / 25); if (Math.abs(capraz) < er + 12) a += (capraz >= 0 ? 1 : -1) * g * 1.3; }
    const f = Math.atan2(Math.sin(a - h), Math.cos(a - h)); h += Math.max(-0.75 * dt, Math.min(0.75 * dt, f)); const is = u < en ? 0 : hiz * Math.max(0.35, Math.cos(Math.min(1.4, Math.abs(f)))); v += Math.max(-3.5 * dt, Math.min(2.4 * dt, is - v));
    x -= Math.sin(h) * v * dt; z -= Math.cos(h) * v * dt; for (const [ex, ez, er] of dunya.engel) { const d = Math.hypot(x - ex, z - ez); if (d < er + 5) { x = ex + (x - ex) / Math.max(0.1, d) * (er + 5); z = ez + (z - ez) / Math.max(0.1, d) * (er + 5); } }
    { const dx = x - T.x, dz = z - T.z, sx = Math.cos(T.h), sz = -Math.sin(T.h), l = dx * sx + dz * sz, b = -dx * Math.sin(T.h) - dz * Math.cos(T.h); if (Math.abs(l) < 8.8 && Math.abs(b) < 17) { const it = Math.min(8.8 - Math.abs(l), 3 * dt) * (l < 0 ? -1 : 1); x += sx * it; z += sz * it; v = Math.min(v, Math.max(1, sefer().suruyor ? 9 : 2)); } } // teknenin içine girmez
    return u;
  }
  function yanas(dt) { // yanaşınca bordaya paralel durur
    const f = [-Math.sin(T.h), -Math.cos(T.h)], s = [Math.cos(T.h), -Math.sin(T.h)], hx = T.x + s[0] * 9.6 * yan, hz = T.z + s[1] * 9.6 * yan, dx = hx - x, dz = hz - z, u = Math.hypot(dx, dz), n = Math.min(u, Math.min(6, 0.6 + u * 0.5) * dt); if (u > 0.01) { x += dx / u * n; z += dz / u * n; } v = Math.min(v, u * 0.4);
    const ters = Math.cos(h - T.h) < 0 ? Math.PI : 0, q = Math.atan2(Math.sin(T.h + ters - h), Math.cos(T.h + ters - h)); h += q * Math.min(1, dt * 0.9); void f;
  }
  function digerSur(dt) { const d = diger; const kx = d.x - x, kz = d.z - z, u = Math.hypot(kx, kz) || 1; if (!d.kac && u < 190) d.kac = true; if (!d.kac) return u; const a = Math.atan2(-kx, -kz); d.h += Math.max(-0.5 * dt, Math.min(0.5 * dt, Math.atan2(Math.sin(a - d.h), Math.cos(a - d.h)))); d.v = Math.min(8, d.v + dt * 0.9); const X = d.x - Math.sin(d.h) * d.v * dt, Z = d.z - Math.cos(d.h) * d.v * dt; if (acik(X, Z, 7)) { d.x = X; d.z = Z; } else d.h += dt * 0.9; return u; }

  function yurut(dt) {
    sure += dt; const d = m(), c = ciftlikM(T.x, T.z);
    if (hal === 'gel' && uyar) { sur(T.x, T.z, GEL, dt, 34); if (!boyMu && c > KURTAR || sure > 150) { hal = 'git'; sure = 0; gonderT = 0; } else if (d < 48 && (yakin += dt) > 3) { if (boyMu) { boyDenet(true); yol({ h: 'boy' }); } else { uyarildi(); yol({ h: 'uyari' }); } hal = 'git'; sure = 0; gonderT = 0.5; } }
    else if (hal === 'gel') {
      const uyku = uyuyor(); if (!fark && d < (uyku ? 60 : farkM)) gorundu();
      if (diger) { const u = digerSur(dt); sur(diger.x, diger.z, fark ? KOVALA : GEL, dt, 14); if (diger.kac && !diger.soz) { diger.soz = true; if (!uyku) de(['sdiger' + (1 + (Math.random() * 2 | 0))]); fark = true; gonderT = 0; } if (u < 26 && (yanT += dt) > 5 || sure > 100) { hal = 'git'; sure = 0; gonderT = 0; } return; }
      if (fark) {
        topT += dt; if (!kac && c > KURTAR) return kurtul(); 
        if (!kac && (dumende() || oda().surucu)) { if (Math.abs(T.v ?? 0) > 1 || topT > 4) { kac = true; sure = 0; gonderT = 0; } } else if (!kac && topT > 5 && (herkesBos() || topT > 14)) { const y = kacis(); if (y) sefer().kac(...y); kac = true; sure = 0; gonderT = 0; }
      }
      sur(T.x, T.z, kac ? KOVALA : GEL, dt, 16);
      if (kac && (c > KURTAR || sure > 55)) return kurtul();
      if (d < YAKALA) { if ((yakin += dt) > (kac ? 2.5 : 1)) yakala(); } else yakin = Math.max(0, yakin - dt);
    } else if (hal === 'denetim') { yanas(dt); if (sure > 16) { hal = 'git'; sure = 0; gonderT = 0; } }
    else if (hal === 'git') { const kx = x - T.x, kz = z - T.z, u = Math.hypot(kx, kz) || 1; if (diger) { digerSur(dt); } sur(x + kx / u * 200, z + kz / u * 200, 10, dt); if (u > 520 || sure > 75) { yol({ h: '' }); bitir(); } }
  }
  function kurtul() { hal = 'git'; sure = 0; gonderT = 0; fark = false; S.siren?.(null); if (kac) { de(['skurt' + (1 + (Math.random() * 3 | 0))]); yol({ h: 'kurt' }); bildir('Sahil güvenlik peşimizi bıraktı.', 4); } }
  function yakala() { const k = kac; hal = 'denetim'; sure = 0; gonderT = 0; yan = Math.cos(T.h) * (x - T.x) - Math.sin(T.h) * (z - T.z) >= 0 ? 1 : -1; if (!dumende() && !oda().surucu) sefer().dur(); de(['syaka' + (1 + (Math.random() * 3 | 0))]); yol({ h: 'ceza', k: k ? 1 : 0 }); setTimeout(() => sonuc(k), 5000); }

  function evet() { if (kart.hidden || dugme.hidden) return false; if (teklif > 0) { teklif = 0; const y = sefer().gotur(-22, -108); if (!y) bildir('Kaptan çiftliğe sokuluyor. Gözün ufukta olsun.', 4); } else haberVer(); ciz(); return true; }
  addEventListener('keydown', (e) => { if (e.code === 'KeyK' && !e.repeat && !e.target.closest?.('input,textarea')) evet(); });
  function ciz() {
    const d = m(); let y = '', b = '';
    if (hal === 'gel' && boyMu && d < 430 && uygun()) y = `Sahil güvenlik boy denetimine geliyor, ${Math.round(d / 10) * 10} m`;
    else if (hal === 'gel' && !fark && !diger && d < 430 && uygun()) { const a = Math.atan2(-(x - T.x), -(z - T.z)) - T.h - bakis.yaw; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.65) { y = `Sahil güvenlik geliyor, ${Math.round(d / 10) * 10} m`; b = uyar ? '' : 'Haber ver'; } }
    else if (hal === 'gel' && fark && !diger) y = `Sahil güvenlik ${Math.round(d / 5) * 5} m${dumende() ? ', çiftlikten uzaklaş' : ''}`;
    else if (hal === 'denetim') y = 'Denetim';
    else if (teklif > 0) { y = 'Kaptan: çiftliğin dibine sokulalım mı?'; b = 'Olur'; }
    kart.hidden = !y; if (!y) return; kart.classList.toggle('sakin', !hal); if (yazi.textContent !== y) yazi.textContent = y; dugme.hidden = !b; const t = b && tus() ? `${tus()}: ${b}` : b; if (dugme.textContent !== t) dugme.textContent = t;
  }

  return {
    get hal() { return hal; }, get kaciyor() { return hal === 'gel' && fark && !diger; }, evet, haberVer,
    geldi(y, ad) {
      if (y.h === 'haber') { if (oda().yonetir && hal === 'gel') gorundu(ad ?? 'Biri', true); return; }
      if (oda().yonetir && y.h !== 'ceza') return; sonHaber = 0; if (y.h === 'uyari') return uyarildi(); if (y.h === 'boy') return void boyDenet(true); uyar = !!y.u; boyMu = !!y.b;
      if (y.h === 'kurt') { S.siren?.(null); return void bildir('Sahil güvenlik peşimizi bıraktı.', 4); }
      if (y.h === 'ceza') { S.siren?.(null); return void setTimeout(() => sonuc(!!y.k), 5000); }
      if (!['gel', 'denetim', 'git'].includes(y.h)) { if (hal) bitir(); return; }
      if (![y.x, y.z, y.y, y.v].every(Number.isFinite)) return; const ilk = !hal; hal = y.h; kac = !!y.k; v = Math.max(0, Math.min(16, y.v)); if (ilk || Math.hypot(x - y.x, z - y.z) > 60) { x = y.x; z = y.z; h = y.y; } hedef = [y.x, y.z, y.y];
      if (Array.isArray(y.d) && y.d.every(Number.isFinite)) { diger ??= { i: y.d[0], x: y.d[1], z: y.d[2], h: y.d[3], v: 8 }; Object.assign(diger, { h: y.d[3], hx: y.d[1], hz: y.d[2] }); }
      if (y.f && !fark) { if (diger) fark = true; else gorundu(); }
    },
    guncelle(dt) {
      zaman += dt; const yon = oda().yonetir, kaz = ciftlikli(mera()), bagli = sefer().bagli;
      if (hal && (!kaz && !boyMu || bagli)) { if (yon) yol({ h: '' }); bitir(); }
      if (!hal) {
        if (yon && !kaz && !bagli && !sefer().suruyor && !dumende() && !oda().surucu && (boySay -= dt) < 0 && !baslat(true)) boySay = 20;
        if (kaz && !bagli) { const c = ciftlikM(T.x, T.z), dur = !sefer().suruyor && !dumende() && !oda().surucu;
          if (yon && c < YASAK) { if ((yakinda += dt) > 90 && dur && (sayac -= dt) < 0 && !baslat()) sayac = 20; } else yakinda = 0;
          if (yon && dur && c > YASAK && !teklifOldu && uygun() && !uyuyor() && oltaBos()) { if ((uzakT += dt) > 150) { teklifOldu = true; teklif = 25; de(['sotek' + (1 + (Math.random() * 2 | 0))], false); } }
        } else yakinda = 0;
        if (teklif > 0) teklif -= dt;
      } else if (yon) { hedef = null; yurut(dt); if (hal && (gonderT -= dt) < 0) { gonderT = 2; yol(paket()); } }
      else {
        if ((sonHaber += dt) > 9) bitir(); else if (hedef) { hedef[0] -= Math.sin(hedef[2]) * v * dt; hedef[1] -= Math.cos(hedef[2]) * v * dt; const n = Math.min(1, dt * 1.6); x += (hedef[0] - x) * n; z += (hedef[1] - z) * n; h += Math.atan2(Math.sin(hedef[2] - h), Math.cos(hedef[2] - h)) * n; if (diger?.hx != null) { diger.hx -= Math.sin(diger.h) * 8 * dt * (hal === 'gel'); diger.hz -= Math.cos(diger.h) * 8 * dt * (hal === 'gel'); diger.x += (diger.hx - diger.x) * n; diger.z += (diger.hz - diger.z) * n; } }
        if (fark && !diger && hal === 'gel') topT += dt;
      }
      if (fark && !diger && hal === 'gel' && topT > 4 && !oltaBos()) oltaTopla();
      const b = hal ? bot() : null; if (b) { b.el = { x, z, h, v }; b.alarm = hal === 'denetim' || hal === 'gel' && (fark || !!diger?.kac); if (diger) { const e = dunya.filo.liste[diger.i]; if (e) e.el = { x: diger.x, z: diger.z, h: diger.h, v: diger.v }; } }
      if ((cizT -= dt) < 0) { cizT = 0.25; if (hal || !kart.hidden || teklif > 0) ciz(); if (hal === 'gel' && b?.alarm) { const a = Math.atan2(-(x - T.x), -(z - T.z)) - T.h - bakis.yaw; S.siren?.(m(), -Math.sin(a)); } else if (hal) S.siren?.(null); }
    },
    _: { baslat: (b) => baslat(b), dene(o) { ({ x, z, h, farkM, sayac, uzakT } = { x, z, h, farkM, sayac, uzakT, ...o }); if (o.uyariAn != null) uyariAn = o.uyariAn; }, get uyar() { return uyar; }, get zaman() { return zaman; }, get d() { return { hal, x, z, h, v, fark, kac, sure, m: m(), c: ciftlikM(T.x, T.z), farkM, diger: !!diger, sayac, uzakT, teklif }; }, digersiz() { diger = null; } },
  };
}
