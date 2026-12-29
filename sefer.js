// Sefer: iskeleden kalkış, meraya gidiş, oylamayla dönüş ve yanaşma. Işınlanma yok; dümende kimse yoksa kaptan sürer.
// Teknenin yerini odada tek kişi hesaplar (oda.yonetir); kararlar olay olarak herkese gider, bağlı bilgisi tekne haberiyle de yayılır.
import { karada, adim, KAPI, kara, kiyiya, TERS } from './tekne.js';
import { dunyaya, yerele } from './yon.js';
import { gemi, kaptanHiz, varisHizi, yumusakYol } from './gemi.js';
import { SURUM } from './surum.js';
import { tusCiz } from './tus.js';
import { UZAK, SAHA, iskelePozu, yanasmaPozu, donusYolu } from './iskele.js';
import { cizim } from './simge.js';
import { MERALAR } from './turler.js';
import { menzil, acikYon, nokta, pusOrani, kisaAd } from './yolculuk.js';

const ILK_SURUM = 125, SURE = 40, KALKIS = 35, HIZ = 11;
const aci = (a) => Math.atan2(Math.sin(a), Math.cos(a)), sinirla = (v, a, b) => Math.max(a, Math.min(b, v));
export const KARA_YER = (no = 0) => kiyiya((kara.ters ? 5.3 : 2) + (no % 5) * 0.75, 18.3 + Math.floor(no / 5) * 0.9); // güverte ekseninde
const TERS_SURUM = 282; // burundan yanaşmayı bilen ilk sürüm
const GUVERTE_YER = [0.5, 2.5];

export function seferKur({ oda, balik, dunya, konum, bakis, bildir, S, mera, oynat, hiz, dumende, dumenBirak, demir, oltaBos, oltaTopla, otur, ayaga, kol, degisti, kaptan, hizK = () => 1, carpti, dumenci = () => true, meraDegis = () => true }) {
  let yol = null; // başka yöreye gidiş: { m: varılacak, n: çıkılan }. Eski sürümler bunu bilmez, meranın ortasına gider
  let vardiNo = Math.floor(Math.random() * 5), bagli = true, rota = '', yer = null, // yer: kaptana haritada gösterilen nokta; rota 'mera' kalır, eski sürümler de anlar
     bacak = null, kalkis = null, oylama = null, topla = null, zaman = 0, sayac = 0, rotaDe = 0, yolBak = 0, yolSap = 0, tikandi = 0, otoYol = null, sonBag = -10, takildi = 0, bekler = 0, acele = false;
  const T = balik.tekne, poz = () => iskelePozu(mera());
  const gonder = (y) => { if (oda().acik) oda().olay({ ne: 'sefer', ...y }); };
  // odada eski sürüm varsa tekne eski yerine, eski usulle bağlanır: onun ekranında rıhtım yerinde kalsın
  const eskiVar = () => oda().acik && oda().kisiler.some((k) => k.id !== oda().kimlik && !k.yenile && !((k.s ?? 0) >= Math.min(TERS_SURUM, SURUM.no)));
  const bilen = (k) => k.id === oda().kimlik || (!k.gizli && !k.yenile && k.s >= Math.min(ILK_SURUM, SURUM.no));
  const oyVeren = () => (oda().acik ? oda().kisiler.filter(bilen) : []);
  const yalniz = () => oyVeren().length < 2;

  function bagla(v) { if (bagli === v) return; bagli = v; sonBag = zaman; dunya.kiyi.bagla(v); otoYol = null; if (v) { rota = ''; yer = null; yol = null; bacak = null; kalkis = null; topla = null; cikti = false; } degisti?.(); }
  // mera kurulunca tekne iskeledeyse yeni iskeleye geçer (yeri zaten değişmez: aynı iskele, başka deniz)
  function yerles() { if (!bagli) return; const p = yanasmaPozu(mera(), oda()?.acik && !oda().yonetir ? kara.ters : !eskiVar()); oynat(p.x - T.x, p.z - T.z, aci(p.h - T.h), true); hiz(0); }
  const yerMi = (y) => (Number.isFinite(y?.x) && Number.isFinite(y?.z) && Math.abs(y.x) < 330 && Math.abs(y.z) < 330 ? [y.x, y.z] : null);
  const yore = (m, n) => (Object.hasOwn(MERALAR, m ?? '') && Object.hasOwn(MERALAR, n ?? '') && m !== n ? { m, n } : null);
  function rotaYaz(r, h = null, y = null) { acele = false; const yolda = rota === 'iskele' && r === 'yanas'; rota = bagli ? '' : r; yer = rota === 'mera' && !y ? h : null; yol = rota === 'mera' || !rota ? y : null; yolYon = {}; bacak = null; tikandi = 0; yolSap = 0; bekler = r && !yolda ? 14 : 0; if (r) demir(false); }
  function rotaVer(r, h = null, y = null) { rotaYaz(r, h, y); gonder({ t: 'rota', r, ...(h && !y ? { x: h[0], z: h[1] } : {}), ...(y ?? {}) }); }
  // kaptan gösterilen yere götürür; önce oltalar toplanır. Dönen söz götüremeyişinin nedenidir.
  function gotur(x, z) {
    if (bagli) return 'bagliyiz'; if (dumende() || oda().surucu) return 'dumendesin';
    if (rota === 'iskele' || rota === 'yanas' || topla && !topla.yer) return 'donelim';
    topla = { son: zaman + 90, soyle: zaman + 6, yer: [x, z] }; gonder({ t: 'git', x, z }); toplaIzle(); return '';
  }
  // başka yöreye gidiş. Tekne bağlıysa önce kalkılır; dönen söz götüremeyişinin nedenidir.
  function gec(m) {
    const y = yore(m, mera()); if (!y) return 'oradayiz';
    if (bagli) { if (dumende()) return 'dumendesin'; kalk(m); return ''; }
    if (dumende()) { topla = null; rotaVer('', null, y); return ''; } // dümendeyken yolu kendin gidersin
    if (oda().surucu) return 'dumendesin';
    if (rota === 'iskele' || rota === 'yanas' || topla && !topla.yer) return 'donelim';
    topla = { son: zaman + 90, soyle: zaman + 6, yer: [0, 0], m }; gonder({ t: 'git', x: 0, z: 0, m }); toplaIzle(); return '';
  }
  // ---------- açık deniz yolu ----------
  let yolYon = {};
  const yolR = () => menzil(yol.n, yol.m), girdi = () => mera() === yol.m, yon = () => (yolYon[mera()] ??= girdi() ? acikYon(yol.m, yol.n, dunya.engel, yolR()) : acikYon(yol.n, yol.m, dunya.engel, yolR()));
  const girisYeri = () => { const a = yon(), [x, z] = nokta(a, yolR()); return { x, z, h: aci(Math.PI - a) }; };
  function yolAdim(dt) { // varınca true
    const R = yolR(), r = Math.hypot(T.x, T.z);
    if (girdi()) { const [x, z] = r > 190 ? nokta(yon(), 130) : [0, 0]; return git(x, z, dt, r > 190 ? 0 : 5); }
    if (r >= R) { if (meraDegis(yol.m, girisYeri)) bildir(kisaAd(yol.m) + ' suları. Pus açılıyor.', 4); else hiz(hiz() * Math.exp(-dt)); return false; }
    const [x, z] = nokta(yon(), r < 170 ? 260 : R + 90); git(x, z, dt, 0); return false;
  }
  const yolKalan = () => { const R = yolR(), r = Math.hypot(T.x, T.z); return girdi() ? r : Math.max(0, R - r) + R; };
  // yoldayken "dur": olduğu yere demir atar
  function dur() { if (topla?.yer) { topla = null; gonder({ t: 'serbest' }); } if (rota !== 'mera') return; rotaYaz(''); demir(true); gonder({ t: 'vardi', d: 1 }); } // yol kesilir, tekne süzülerek durur
  const vardik = (sozlu) => { bildir('⚓ Meradayız. Rastgele!', 4); if (sozlu) kaptan?.('vardi' + (vardiNo = (vardiNo + Math.floor(Math.random() * 4)) % 5 + 1)); };

  // ---------- kalkış ----------
  function kalk(m) {
    if (!bagli) return;
    if (kalkis) return bildir('Kaptan zaten kalkıyor.', 2);
    if (!oltaBos()) { oltaTopla(); if (!oltaBos()) return bildir('Önce balığı al, sonra kalkarız.', 2.5); }
    kalkis = { son: zaman + (oda().acik && !yalniz() ? KALKIS : 0), bekledim: false, m }; gonder({ t: 'kalk', ...(m ? { m } : {}) }); S.secim();
    if (!karada(konum.x, konum.z)) bildir(yalniz() ? 'Halatlar çözülüyor.' : 'Herkes binince kalkıyoruz.', 3);
  }
  function coz(benden) {
    const y = yore(kalkis?.m, mera());
    if (benden) gonder({ t: 'coz', ...(y ?? {}) });
    kalkis = null; bagla(false); demir(false); if (karada(konum.x, konum.z)) otur(GUVERTE_YER);
    if (dumende() || oda().surucu || !oda().yonetir) S.motor?.(0.4); if (!dumende() && !oda().surucu) rotaYaz('mera', null, y);
    bildir(dumende() ? 'Halat çözüldü, yol senin.' : `Halat çözüldü, ${y ? 'yolumuz ' + kisaAd(y.m) : 'meraya gidiyoruz'}.`, 3);
  }
  // geçit yalnız z 2,5'te: küpeşte dibinde duran da teknededir, kalkışta yerinden oynatılmaz
  const gecitte = (x, z, pay = 0) => x > KAPI + pay && Math.abs(z - 2.5) < 0.5;
  const binen = (x, z) => !karada(x, z) && !gecitte(x, z, -0.28);
  function kalkisIzle() {
    if (!kalkis || !oda().yonetir) return;
    const herkes = oltaBos() && binen(konum.x, konum.z) && (!oda().acik || oyVeren().every((k) => { if (k.id === oda().kimlik) return true; const d = oda()._.durumlar.get(k.id); return !d || binen(d.x, d.z); }));
    if (herkes || zaman > kalkis.son + 15) coz(true);
  }

  // ---------- dönüş oylaması ----------
  function don() {
    if (bagli || rota === 'iskele' || rota === 'yanas') return;
    if (yalniz()) return donusOldu(true);
    if (oylama) return bildir('Oylama zaten sürüyor.', 2);
    oylama = { id: Math.random().toString(36).slice(2, 9), kim: oda().kimlik, ad: oda().ad, son: Date.now() + SURE * 1000, benim: true, verdim: true, oylar: new Map([[oda().kimlik, 1]]) };
    gonder({ t: 'ac', id: oylama.id }); kartCiz();
  }
  function donusOldu(benden) { oylama = null; topla = { son: zaman + 45, soyle: 0 }; kartCiz(); if (benden) gonder({ t: 'son', ok: 1 }); if (!oltaBos()) bildir('⚓ Dönüyoruz, oltanı topla.', 4); }
  function oyVer(e) { if (!oylama || oylama.verdim) return; oylama.verdim = true; oylama.oylar.set(oda().kimlik, e ? 1 : 0); gonder({ t: 'oy', id: oylama.id, e: e ? 1 : 0 }); kartCiz(); say(); }
  const durum = () => { const l = oyVeren(), gerek = Math.floor(l.length / 2) + 1, e = l.filter((k) => oylama.oylar.get(k.id) === 1).length, h = l.filter((k) => oylama.oylar.get(k.id) === 0).length; return { n: l.length, gerek, e, h, olmaz: l.length - h < gerek }; };
  function say(bitti) {
    if (!oylama?.benim) return;
    const d = durum(); if (d.e >= d.gerek) return donusOldu(true);
    if (d.olmaz || bitti) { gonder({ t: 'son', ok: 0 }); oylama = null; kartCiz(); bildir('Dönüş oylaması geçmedi, ava devam.', 3); }
  }
  function toplaIzle() { // oltalar toplanmadan tekne yola çıkmaz
    if (!topla) return;
    if (!oltaBos() && zaman > topla.soyle) { topla.soyle = zaman + 8; bildir(topla.yer ? '🎣 Oltanı topla, yer değiştiriyoruz.' : '🎣 Oltanı topla, dönüyoruz.', 4); }
    if (zaman > topla.son - 3 && !oltaBos()) oltaTopla();
    if (!oda().yonetir) { if (zaman > topla.son + 5) topla = null; return; }
    const hepsi = oltaBos() && (!oda().acik || oyVeren().every((k) => { if (k.id === oda().kimlik) return true; const d = oda()._.durumlar.get(k.id); return !d || d.h === 0 || d.h === 6; }));
    if ((hepsi || zaman > topla.son) && topla.yer) { const h = topla.yer, y = yore(topla.m, mera()); topla = null; if (dumende() || oda().surucu) gonder({ t: 'serbest' }); else rotaVer('mera', h, y); return; }
    if (hepsi || zaman > topla.son) { topla = null; if (dumende() || oda().surucu) { gonder({ t: 'serbest' }); bildir('⚓ Oylama geçti: iskeleye sür.', 4); } else { rotaVer('iskele'); bildir('⚓ İskeleye dönüyoruz.', 3); } }
  }

  // ---------- kendi giden tekne ----------
  // önü kapalıysa en az sapan açık yöne döner
  function yolBul(h) {
    if ((yolBak -= 1) > 0) return h + yolSap; yolBak = 15;
    const acik = (a) => [10, 18, 28, 40, 58].every((m) => dunya.carpma({ x: T.x - Math.sin(a) * m, z: T.z - Math.cos(a) * m, h: a }) < -1.5);
    yolSap = [0, 0.3, -0.3, 0.6, -0.6, 0.95, -0.95, 1.4, -1.4].find((s) => acik(h + s)) ?? 0; return h + yolSap;
  }
  let donH = 0, yakinda = 0, ilerSure = 0, ilerX = 0, ilerZ = 0, sikisti = 0;
  function git(hx, hz, dt, dur) { // hedefe doğru sürer; varınca true
    const dx = hx - T.x, dz = hz - T.z, m = Math.hypot(dx, dz); if (m < dur) return true;
    if (rota === 'mera' && m < 22 && (yakinda += dt) > 14) { yakinda = 0; return true; } if (m > 22) yakinda = 0; // kayanın dibinde tam yerini aramasın
    // dört saniyede bir metre gidemediyse sıkışmıştır: en yakın kayadan açılıp burnunu hedefe çevirir
    if ((ilerSure += dt) > 4) { sikisti = Math.hypot(T.x - ilerX, T.z - ilerZ) < 1 ? 7 : sikisti; ilerSure = 0; ilerX = T.x; ilerZ = T.z; }
    if (sikisti > 0) {
      sikisti -= dt; let ux = Math.sin(T.h), uz = Math.cos(T.h), en = 1e9; for (const [x, z, r] of dunya.engel) { const u = Math.hypot(T.x - x, T.z - z); if (u - r < en) { en = u - r; ux = (T.x - x) / u; uz = (T.z - z) / u; } }
      hiz(0); yolBak = 0; oynat(ux * 1.7 * dt, uz * 1.7 * dt, sinirla(aci(Math.atan2(-dx, -dz) - T.h), -0.25, 0.25) * dt, true); return false;
    }
    const e = aci(yolBul(Math.atan2(-dx, -dz)) - T.h), v = hiz();
    const istek = Math.min(yolSap ? 6 : HIZ * hizK() * (acele ? 1.15 : 1), varisHizi(m - dur)) * (Math.abs(e) > 0.5 ? 0.45 : 1), yeni = kaptanHiz(v, istek, dt, hizK() * (acele ? 1.6 : 1));
    donH += (sinirla(e * 0.9, acele ? -0.42 : -0.3, acele ? 0.42 : 0.3) - donH) * Math.min(1, dt * 2.4); // dümen kırılınca burun ağır ağır döner
    const dh = donH * dt * sinirla(yeni / 1.5, 0.2, 1), a = T.h + dh;
    hiz(yeni, dh / dt);
    if (oynat(-Math.sin(a) * yeni * dt, -Math.cos(a) * yeni * dt, dh)) tikandi = 0; else { if (yeni > 1.2) carpti?.(-Math.sin(a) * yeni * dt, -Math.cos(a) * yeni * dt, dh, yeni); hiz(0); gemi.a = 0; yolBak = 0; }
    return false;
  }
  // ---------- burundan yanaşma ----------
  // Kıyı ekseninde: x yerin ortasından kaç metre yana, k rıhtıma kalan yol, e burnun rıhtımdan sapması
  let cikti = false, duruldu = 0;
  const burun = () => { const p = poz(), [x, z] = yerele(p, T.x, T.z); return { x: x - TERS[0], k: TERS[1] - z, e: aci(T.h - p.h - Math.PI) }; };
  // Pervane iter, dümen çevirir: tekne yana kaymaz, hep burnunun gittiği yere gider. Yol azaldıkça ağırlaşır.
  function burunAdim(dt) {
    const b = burun();
    if (b.k < 26 && !(Math.abs(b.x) < 0.8 + Math.max(0, b.k - 6) * 0.3 && Math.abs(b.e) < 0.7)) bacak = 'acil'; // yanlış yerden girilmez, önce açılıp hizaya gelinir
    if (bacak === 'acil') { const [hx, hz] = dunyaya(poz(), TERS[0], -46); if (Math.hypot(hx - T.x, hz - T.z) < 9 || b.k > 40) bacak = null; else return void git(hx, hz, dt, 0); }
    const bak = sinirla(b.k * 0.5, 4, 15), hata = aci(Math.atan2(-b.x, bak) - b.e);
    let istek = b.k < 0.03 ? 0 : Math.min(3.2, 0.2 + b.k * 0.09); if (Math.abs(hata) > 0.5) istek = Math.min(istek, 1.3);
    const v = kaptanHiz(hiz(), istek, dt, 1, 0.5); donH += (sinirla(hata * 0.8, -0.24, 0.24) - donH) * Math.min(1, dt * 1.8);
    const dh = donH * dt * sinirla(Math.abs(v) / 1.1, 0.25, 1), a = T.h + dh; hiz(v, dh / dt); oynat(-Math.sin(a) * v * dt, -Math.cos(a) * v * dt, dh, true);
    if (b.k > 0.06) { duruldu = 0; return; }
    hiz(0); gemi.a = 0; if ((duruldu += dt) < 1.4) return; // durur, sonra halat verilir
    duruldu = 0; bagla(true); yerles(); gonder({ t: 'bagla' }); baglandi();
  }
  // kalkış: ağır ağır geri çıkar, açılınca kıçını savurup burnunu yola verir. Bitince false
  function geriCik(dt) {
    const b = burun(); if (!cikti && !(b.k < 18 && Math.abs(b.x) < 5 && Math.abs(b.e) < 0.6)) return false;
    const [hx, hz] = yer ?? [0, 0], fark = aci(Math.atan2(T.x - hx, T.z - hz) - T.h);
    cikti = b.k < 42 && !(b.k > 20 && (Math.abs(fark) < 0.8 || Math.abs(b.e) > 1.65)) && Math.abs(b.x) < 22; // kıyıya yan dönünce ileri yola geçer if (!cikti) return false;
    const v = kaptanHiz(hiz(), b.k < 2.5 ? -0.6 : -2.1, dt, 1, 0.5); donH += ((b.k > 17 ? sinirla(fark, -0.2, 0.2) : sinirla(-b.e * 0.6, -0.1, 0.1)) - donH) * Math.min(1, dt * 1.2);
    const dh = donH * dt, a = T.h + dh; hiz(v, donH); oynat(-Math.sin(a) * v * dt, -Math.cos(a) * v * dt, dh, true); return true;
  }
  // eski yanaşma (odada eski sürüm varken): önce iskelenin ucunda döner, sonra geri geri yerine girer
  function yanasAdim(dt) {
    const p = poz();
    if (!bacak) {
      const [x, z] = yerele(p, T.x, T.z), h = aci(T.h - p.h), ikinci = z < -12 && z > -30 && Math.abs(x) < 3 && Math.abs(h) < 0.12;
      const [hx, hz] = ikinci ? [0, 0] : [-0.9, -21], d = Math.hypot(hx - x, hz - z);
      const [vx, vz] = yerele(p, T.x - Math.sin(T.h), T.z - Math.cos(T.h)), v0 = ikinci ? 0 : hiz(); // eldeki hızla girer, birden durmaz
      bacak = { x, z, h, hx, hz, ikinci, vx: (vx - x) * v0, vz: (vz - z) * v0, t: 0, s: ikinci ? Math.max(9, d / 1.1) : Math.max(5, d / 2.6, Math.abs(h) / 0.22) }; gemi.a = 0;
    }
    const b = bacak; b.t += dt; const u = Math.min(1, b.t / b.s), y = yumusakYol(u), g = b.s * u * (1 - u) * (1 - u), lx = b.x + (b.hx - b.x) * y + b.vx * g, lz = b.z + (b.hz - b.z) * y + b.vz * g;
    const [X, Z] = dunyaya(p, lx, lz), h = p.h + b.h * (1 - y), dh = aci(h - T.h);
    hiz(-((X - T.x) * Math.sin(T.h) + (Z - T.z) * Math.cos(T.h)) / dt, dh / dt); oynat(X - T.x, Z - T.z, dh, true);
    if (b.t < b.s) return;
    if (!b.ikinci) { bacak = null; return; }
    hiz(0); bagla(true); yerles(); gonder({ t: 'bagla' }); baglandi();
  }
  const baglandi = () => { S.carpma?.(0.12); bildir('⚓ Bağlandık. Hal rıhtımda.', 4); };
  function yanas() { // dümendeki iskeleye yaklaşınca
    const [x, z] = yerele(poz(), T.x, T.z), b = burun(); if (eskiVar() ? x > 0 && z > -11 : z > -11 && !(Math.abs(b.x) < 3 && Math.abs(b.e) < 0.7)) return bildir('Önce biraz açıl, burnunu rıhtıma ver.', 3);
    dumenBirak(); rotaVer('yanas'); bildir('⚓ Yanaşıyoruz.', 3);
  }
  const uzak = () => { const p = poz(); return Math.hypot(T.x - p.x, T.z - p.z); };

  // ---------- oylama ve kalkış kartı ----------
  const stil = document.createElement('style');
  stil.textContent = `#seferOy{position:fixed;left:50%;bottom:118px;transform:translateX(-50%);z-index:28;box-sizing:border-box;padding:9px 12px;border-radius:14px;background:#0d2635ee;border:1px solid #ffd16699;box-shadow:0 6px 20px #0008;display:flex;gap:10px;align-items:center;font-size:15px;font-weight:700;white-space:nowrap}
#seferOy[hidden]{display:none} #seferOy svg{width:26px;height:26px;color:var(--altin)} #seferOy small{display:block;color:var(--soluk);font-weight:500} #seferOy button{min-height:44px;min-width:58px;font-size:15px;font-weight:700;background:#2a4a5e;color:#eef6fa;display:flex;gap:6px;align-items:center;justify-content:center} #seferOy button svg{width:22px;height:22px;color:inherit} #seferOy .evet{background:var(--altin);color:var(--koyu)}
body.dokun #seferOy{bottom:auto;top:calc(var(--ust) + 52px)} #oylama:not([hidden])~#seferOy{bottom:190px}
@media (max-height:480px){body.dokun #seferOy{max-width:calc(100vw - 410px);padding:6px 10px;font-size:13px}}`;
  document.head.append(stil);
  const kart = Object.assign(document.createElement('div'), { id: 'seferOy', hidden: true }); document.body.append(kart);
  const dg = (sinif, simge, yazi, f) => { const b = document.createElement('button'); b.className = sinif; b.innerHTML = cizim(simge) + (yazi ? `<span>${yazi}</span>` : ''); b.onclick = () => { b.blur(); f(); }; return b; };
  let kartNo = '';
  function kartCiz() {
    const kb = kol(), tus = kb ? tusCiz('Create') : document.body.classList.contains('dokun') ? 'Evet' : tusCiz('K'), kisiKalan = kalkis && !yalniz() ? Math.max(0, Math.ceil(kalkis.son - zaman)) : 0;
    const no = oylama ? 'o' + oylama.id + oylama.verdim + kb : kisiKalan ? 'k' + kalkis.bekledim + kb : '';
    kart.hidden = !no; if (!no) return void (kartNo = '');
    const y = document.createElement('div');
    if (oylama) { const d = durum(); y.append(oylama.benim ? 'İskeleye dönelim mi?' : `${oylama.ad}: iskeleye dönelim mi?`, Object.assign(document.createElement('small'), { textContent: `${d.e}/${d.gerek} evet · ${d.h} hayır · ${Math.max(0, Math.ceil((oylama.son - Date.now()) / 1000))} sn` })); }
    else y.append('Kalkıyoruz', Object.assign(document.createElement('small'), { textContent: `${kisiKalan} sn` }));
    if (no === kartNo) return void kart.children[1].replaceWith(y);
    kartNo = no; const s = document.createElement('span'); s.innerHTML = cizim('capa');
    kart.replaceChildren(s, y, ...(oylama ? (oylama.verdim ? [] : [dg('evet', 'evet', tus, () => oyVer(true)), dg('', 'hayir', '', () => oyVer(false))]) : kalkis.bekledim || !karada(konum.x, konum.z) ? [] : [dg('', 'el', '+30 sn' + (tus === 'Evet' ? '' : ' ' + tus), bekle)]));
  }
  function bekle() { if (!kalkis || kalkis.bekledim) return false; kalkis.bekledim = true; kalkis.son = Math.max(kalkis.son, zaman) + 30; otoYol = null; gonder({ t: 'bekle' }); kartCiz(); return true; }
  addEventListener('keydown', (e) => { if (e.code === 'KeyK' && !e.repeat && !e.target.closest?.('input')) evet(); });
  const evet = () => { if (oylama && !oylama.verdim) { oyVer(true); return true; } return kalkis && karada(konum.x, konum.z) && !yalniz() ? bekle() : false; };

  // kalkışta karada kalan, gemiye kendi yürür
  function otoYuru(dt) {
    if (!kalkis || !(karada(konum.x, konum.z) || gecitte(konum.x, konum.z, -0.3))) { otoYol = null; return false; }
    if (!otoYol) {
      const y = donusYolu(konum.x, konum.z); let m = 0, [a, b] = [konum.x, konum.z]; for (const [x, z] of y) { m += Math.hypot(x - a, z - b); [a, b] = [x, z]; }
      if (kalkis.son - zaman > m / 2.4 + 1) return false;
      ayaga(); otoYol = y; takildi = 0;
    }
    const h = otoYol[0]; if (!h) return false;
    const dx = h[0] - konum.x, dz = h[1] - konum.z, m = Math.hypot(dx, dz); if (m < 0.16) { otoYol.shift(); return true; }
    const yon = Math.atan2(-dx, -dz), f = aci(yon - bakis.yaw); bakis.yaw += f * Math.min(1, dt * 4);
    const g = aci(yon - bakis.yaw), ex = konum.x, ez = konum.z; adim(konum, bakis.yaw, -Math.sin(g), Math.cos(g), Math.min(m, 2.4 * dt));
    if (Math.hypot(konum.x - ex, konum.z - ez) < 0.6 * dt) { if ((takildi += dt) > 1.2) { konum.x += dx / m * 1.5 * dt; konum.z += dz / m * 1.5 * dt; } } else takildi = 0;
    return true;
  }

  dunya.kiyi.bagla(true);
  return {
    get bagli() { return bagli; }, get rota() { return rota; }, get yanasiyor() { return rota === 'yanas'; }, get gidecek() { return !!topla?.yer; }, get hedef() { return bagli || topla?.m ? null : topla?.yer ?? yer; }, gotur, gec, girisYeri,
    get yol() { return yol && !bagli ? { ad: kisaAd(yol.m), girdi: girdi(), kalan: yolKalan() } : null; },
    get yore() { return yol; }, yoreMi: (y) => yore(y?.m, y?.n),
    get pus() { return yol && !bagli ? pusOrani(Math.hypot(T.x, T.z), yolR()) : 0; }, dur, get donuyor() { return !!topla && !topla.yer || rota === 'iskele' || rota === 'yanas'; }, get kalkiyor() { return !!kalkis; },
    get suruyor() { return !!rota; }, get oylaniyor() { return !!oylama && !oylama.verdim; }, get uzak() { return uzak(); },
    kalk, don, yanas, evet, otoYuru, yerles,
    get yanasir() { return !bagli && !rota && uzak() < 60; },
    // dümene geçen kaptanı durdurur
    iptal() { if (rota) rotaVer('', null, yol); topla = null; }, // yarı yolda dümene geçen aynı yolu sürdürür
    baslat(b) { if (bagli !== b) bagla(b); else dunya.kiyi.bagla(b); },
    tekneHaberi(b) { if (zaman - sonBag < 1.5 || b === bagli) return; bagla(b); if (!b && karada(konum.x, konum.z)) otur(null); },
    haber: () => ({ ne: 'sefer', t: 'hal', r: rota, k: kalkis ? Math.max(0, kalkis.son - zaman) : null, ...(yer ? { x: yer[0], z: yer[1] } : {}), ...(yol ?? {}) }),
    geldi(kim, y, ad) {
      if (y.t === 'kalk') { if (!bagli) return; kalkis = { son: zaman + KALKIS, bekledim: false, m: y.m }; S.secim(); if (karada(konum.x, konum.z)) bildir('⚓ Tekne kalkıyor, bin!', 4); }
      else if (y.t === 'bekle') { if (kalkis) { kalkis.son = Math.max(kalkis.son, zaman) + 30; otoYol = null; bildir(`${ad ?? 'Biri'} biraz bekletti.`, 2.5); } }
      else if (y.t === 'coz') { if (bagli) { if (kalkis) kalkis.m = y.m; else if (y.m) kalkis = { m: y.m }; coz(false); } else if (!rota && !dumende() && !oda().surucu) rotaYaz('mera', null, yore(y.m, y.n)); } // teknenin yeri çözülme haberinden önce gelmiş olabilir
      else if (y.t === 'rota') { rotaYaz(['mera', 'iskele', 'yanas'].includes(y.r) ? y.r : '', yerMi(y), yore(y.m, y.n)); if (y.r) topla = null; if (y.r === 'iskele' || y.r === 'yanas') bildir(y.r === 'yanas' ? '⚓ Yanaşıyoruz.' : '⚓ İskeleye dönüyoruz.', 3); }
      else if (y.t === 'git') { const h = yerMi(y); if (!h || bagli || rota === 'iskele' || rota === 'yanas' || topla && !topla.yer) return; topla = { son: zaman + 90, soyle: zaman + 8, yer: h, m: yore(y.m, mera())?.m }; bildir(`${ad ?? 'Biri'} kaptana yer gösterdi.${oltaBos() ? '' : ' Oltanı topla.'}`, 4); }
      else if (y.t === 'serbest') topla = null;
      else if (y.t === 'bagla') { if (!bagli) { bagla(true); baglandi(); } }
      else if (y.t === 'vardi') { const s = !!yer && !y.d; rotaYaz(''); demir(true); if (y.d) bildir('⚓ Durduk.', 2.5); else vardik(s); }
      else if (y.t === 'hal') { if (typeof y.r === 'string' && !bagli) { rota = y.r; const ym = rota === 'mera' || !rota ? yore(y.m, y.n) : null; if (yol?.m !== ym?.m || yol?.n !== ym?.n) { yol = ym; yolYon = {}; } yer = rota === 'mera' && !yol ? yerMi(y) : null; } if (Number.isFinite(y.k)) kalkis ??= { son: zaman + sinirla(y.k, 0, 60), bekledim: false }; }
      else if (y.t === 'ac') { if (!oylama && !bagli) { oylama = { id: String(y.id).slice(0, 12), kim, ad: ad ?? 'Biri', son: Date.now() + SURE * 1000, benim: false, verdim: false, oylar: new Map([[kim, 1]]) }; S.secim(); kartCiz(); } }
      else if (y.t === 'oy') { if (oylama?.id === y.id) { oylama.oylar.set(kim, y.e ? 1 : 0); kartCiz(); say(); } }
      else if (y.t === 'son') { if (oylama && kim !== oylama.kim) return; if (y.ok) donusOldu(false); else if (oylama) { oylama = null; kartCiz(); bildir('Dönüş oylaması geçmedi, ava devam.', 3); } }
    },
    guncelle(dt) {
      zaman += dt;
      if (rota && bekler > 0 && oda().yonetir) { bekler -= dt; if (dumenci()) bekler = 0; if (bekler <= 0) { bekler = 0; if (hiz() < 0.3) S.motor?.(0.4); } else { let v = hiz() * Math.exp(-dt * 0.7); if (Math.abs(v) < 0.08 || !oynat(-Math.sin(T.h) * v * dt, -Math.cos(T.h) * v * dt, 0)) v = 0; hiz(v, 0); } } // kaptan dümene geçmeden tekne kıpırdamaz
      else if (rota && oda().yonetir) {
        const p = poz();
        if (rota === 'mera') { const [x, z] = yerele(p, T.x, T.z); if (geriCik(dt)); else if (z > -26 && Math.abs(x) < 6 && Math.abs(aci(T.h - p.h)) < 0.6) { const yeni = kaptanHiz(hiz(), 3.4, dt, 1, 0.5); hiz(yeni, 0); /* limanda ağır yol */ const h = p.h; oynat(-Math.sin(h) * yeni * dt, -Math.cos(h) * yeni * dt, 0, true); } else if (yol ? yolAdim(dt) : git(yer?.[0] ?? 0, yer?.[1] ?? 0, dt, yer ? 3 : 5)) { const s = !!yer; rotaYaz(''); demir(true); gonder({ t: 'vardi' }); vardik(s); } }
        else if (rota === 'iskele' && !eskiVar()) { const [hx, hz] = dunyaya(p, TERS[0], -48); git(hx, hz, dt, 0); if (Math.hypot(hx - T.x, hz - T.z) < 14) rotaVer('yanas'); }
        else if (rota === 'iskele') { const [hx, hz] = dunyaya(p, -4, -42); if (git(hx, hz, dt, 12)) rotaVer('yanas'); }
        else if (rota === 'yanas') { if (eskiVar()) { if (typeof bacak === 'string') bacak = null; yanasAdim(dt); } else burunAdim(dt); }
      }
      if ((sayac -= dt) > 0) return; sayac = 0.25;
      if (kalkis && !bagli) kalkis = null;
      if (bagli && kara.ters && oda().yonetir && eskiVar()) yerles(); // eski sürümden biri bindi: rıhtım onda da yerinde dursun
      if (yol && !rota && !bagli && oda().yonetir) { // yolu dümendeki sürüyor
        const r = Math.hypot(T.x, T.z);
        if (!dumende()) { rotaVer('mera', null, yol); bildir('Yolun kalanını kaptan götürüyor.', 3.5); }
        else if (girdi()) { if (r < 230) { bildir(kisaAd(yol.m) + ': av sahasındasın.', 4); rotaVer(''); } }
        else if (r >= yolR() && meraDegis(yol.m, girisYeri)) bildir(kisaAd(yol.m) + ' suları. Pus açılıyor.', 4);
      }
      if ((rota || yol) && oda().yonetir && (rotaDe -= 0.25) <= 0) { rotaDe = 5; gonder({ t: 'hal', r: rota, k: null, ...(yer ? { x: yer[0], z: yer[1] } : {}), ...(yol ?? {}) }); } // kaçıran ya da yeni kaptan olan da yolu bilsin
      kalkisIzle(); toplaIzle();
      if (oylama) { if (!oda().acik) oylama = null; else if (Date.now() > oylama.son) { if (oylama.benim) say(true); else if (Date.now() > oylama.son + 3000) oylama = null; } else if (oylama.benim) say(); }
      kartCiz();
    },
    // ekrandaki ok: nereye, kaç metre, hangi yanda
    ok() {
      if (bagli) return null;
      if (yol) { const [x, z] = yerele(T, ...(girdi() ? [0, 0] : nokta(yon(), yolR() + 90))); return { kiyiya: false, m: yolKalan(), aci: Math.atan2(-x, -z) }; }
      const p = poz(), kiyiya = rota === 'iskele' || rota === 'yanas' || (rota !== 'mera' && Math.hypot(T.x, T.z) < SAHA), [X, Z] = kiyiya ? [p.x, p.z] : yer ?? [0, 0], [x, z] = yerele(T, X, Z);
      return { kiyiya, m: Math.hypot(x, z), aci: Math.atan2(-x, -z) };
    },
    kac(x, z) { rotaVer('mera', [x, z]); acele = true; bekler = 7; }, // sahil güvenlikten kaçış: kaptan dümene koşar
    _: { get bacak() { return bacak; }, get oylama() { return oylama; }, get topla() { return topla; }, coz, rotaVer },
  };
}
