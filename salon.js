// Alt kattaki oyun salonu: hangi masanın başında olduğun, oyuna oturup kalkma, rakip (bilgisayar ya da arkadaş), üstteki skor ve alttaki güç çubuğu.
// Oyunların kendisi ayrı dosyalarda; alt kata ilk inişte yüklenir. Oyun sürerken teknedeki her şey işlemeye devam eder.
import { rafKur } from './oyunraf.js';
import * as THREE from 'three';
import { ALT, SALON, basilir } from './tekne.js';

export const ZEMIN = ALT.y;
// masanın neresinde durursan dur, ona dönükse
const basinda = (mx, mz, ex, ez, u = 0.72) => (x, z, y) => { const a = Math.max(mx - ex, Math.min(mx + ex, x)), b = Math.max(mz - ez, Math.min(mz + ez, z)), dx = (a + mx) / 2 - x, dz = (b + mz) / 2 - z; return Math.hypot(a - x, b - z) < u && (-Math.sin(y) * dx - Math.cos(y) * dz) / (Math.hypot(dx, dz) || 1) > 0.6; };
const [BX, BZ] = SALON.bilardo, [LX, LZ] = SALON.langirt, [KX, KZ] = SALON.kule;
const MASA = { ad: 'Oyun masası', bak: basinda(KX, KZ - 0.22, 0.27, 0.48) }; // pişti, okey: kendi penceresinde
const YERLER = {
  langirt: { ad: 'Langırt', x: LX + 0.84, z: LZ, iki: [LX - 0.84, LZ], yerler: [[LX + 0.84, LZ, 1.57], [LX - 0.82, LZ, -1.57], [LX + 0.84, LZ + 0.5, 1.57], [LX - 0.82, LZ + 0.5, -1.57]], cok: 4, tekUst: 2, tur: ['tek', 'es', 'yalniz'], yaw: 1.57, ikiYaw: -1.57, yukle: () => import('./langirt.js'), bak: basinda(LX, LZ, 0.29, 0.56) },
  kule: { ad: 'Denge kulesi', x: KX - 0.54, z: KZ - 0.04, iki: [KX + 0.5, KZ - 0.04], yaw: -1.57, ikiYaw: 1.57, jiro: [1.5, 0], yukle: () => import('./kule.js'), bak: () => false }, // oyun masasından seçilir
  konsol: { ad: 'Oyun konsolu', kat: 0, x: 0.72, z: -2.35, iki: [0.12, -2.35], yaw: 0, yukle: () => import('./tvoyun.js'), bak: () => false }, // güvertedeki televizyonda, kumandadan açılır
  dart: { ad: 'Dart', x: SALON.dart[0], z: 3.23, iki: [0.5, 3.3], yerler: [[SALON.dart[0], 3.23], [0.5, 3.3], [SALON.dart[0], 2.75], [0.5, 2.8]], cok: 4, tur: ['tek', 'es', 'yalniz'], jiro: [1.3, 1.3], yaw: Math.PI, yukle: () => import('./dart.js'), bak: (x, z, y) => x > 0.55 && z > 2.7 && z < 4.9 && Math.cos(y) < -0.6 },
  uyku: { ad: 'Ranza', x: 0.18, z: -3.1, iki: [0.18, -3.3], yaw: -1.57, yukle: () => import('./uyku.js'), bak: (x, z, y) => z < -2.62 && Math.sin(y) < -0.45 },
  bilardo: { ad: 'Bilardo', x: BX + 0.9, z: BZ - 0.75, iki: [BX + 0.9, BZ + 0.75], yerler: [[BX + 0.9, BZ - 0.75, 1.57], [BX + 0.9, BZ + 0.75, 1.57], [BX - 0.83, BZ - 0.5, -1.57], [BX - 0.83, BZ + 0.5, -1.57]], cok: 4, tekUst: 2, tur: ['tek', 'es', 'yalniz'], jiro: [0.6, 0], yaw: 1.57, yukle: () => import('./bilardo.js'), bak: basinda(BX, BZ, 0.46, 0.86) },
};

// Kaç kişi, kim kiminle: koltukları masayı kuran (ilk oturan) dağıtır. 'es' oyunda karşılıklı oturanlar aynı takımdır (0-2, 1-3); boş koltukta bilgisayar oynar
const TUR = { tek: ['Herkes tek', 'Herkes kendi hesabına oynar.'], es: ['Eşli', 'İkişer kişilik iki takım, boş yeri bilgisayar doldurur.'], yalniz: ['Alıştırma', 'Rakip yok, elini alıştır.'] };
export function koltukla(m, ids) {
  if (m === 'yalniz') return ids.slice(0, 1); if (m === 'es') { const k = ['bot', 'bot', 'bot', 'bot']; ids.slice(0, 4).forEach((id, i) => (k[[0, 2, 1, 3][i]] = id)); return k; }
  return ids.length < 2 ? [ids[0], 'bot'] : ids.slice(0, 4);
}

// renkli parçaları tek ağda toplar; ışık köşe renginde pişer (alt katın geri kalanıyla aynı malzeme)
export function parca(malzeme) {
  const l = [], C = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  const koy = (g, renk, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    g = g.index ? g.toNonIndexed() : g; g.applyMatrix4(M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    const n = g.attributes.normal, r = new Float32Array(n.count * 3); C.set(renk);
    for (let i = 0; i < n.count; i++) { const k = 0.66 + 0.34 * Math.max(0, n.getY(i)) + 0.1 * n.getZ(i) - 0.2 * Math.max(0, -n.getY(i)); r[i * 3] = C.r * k; r[i * 3 + 1] = C.g * k; r[i * 3 + 2] = C.b * k; }
    l.push([g.attributes.position.array, r]);
  };
  return {
    koy, kutu: (w, h, d, renk, x, y, z, ry = 0) => koy(new THREE.BoxGeometry(w, h, d), renk, x, y, z, 0, ry), sil: (a, b, h, renk, x, y, z, rx = 0, rz = 0, k = 14) => koy(new THREE.CylinderGeometry(a, b, h, k), renk, x, y, z, rx, 0, rz),
    ag: () => {
      const n = l.reduce((t, [p]) => t + p.length, 0), p = new Float32Array(n), r = new Float32Array(n); let i = 0; for (const [a, b] of l) { p.set(a, i); r.set(b, i); i += a.length; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(r, 3)); return new THREE.Mesh(g, malzeme);
    },
  };
}
// top gibi yuvarlak, parlak şeyler: ışık hesabı olmadan parlaklık veren küçük resim
let parlakM = null;
export function parlak() {
  if (parlakM) return parlakM;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); let g = x.createRadialGradient(27, 20, 3, 32, 32, 33);
  g.addColorStop(0, '#fff'); g.addColorStop(0.45, '#d8d8d8'); g.addColorStop(0.85, '#8a8a8a'); g.addColorStop(1, '#5c5c5c'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace; return parlakM = new THREE.MeshMatcapMaterial({ matcap: d });
}

export function salonKur({ tekne, konum, bakis, kamera, S, bildir, titret, oda, klavye, kolX, dokunda, mesgul, tv, seviye, enerji, telNisan }) {
  const masaKok = document.createElement('div'); masaKok.id = 'masaPen'; masaKok.hidden = true; document.body.append(masaKok); let masa = null, masaB = null;
  const masaYukle = () => (masaB ??= import('./masa.js').then((m) => (masa = m.masaKur({ kok: masaKok, S, bildir, oda, yolla: (v) => yolla('masa', v), kutu: () => rafi().ust, baska: () => { masa.kapat(); bildir('Öbür oyun kutuları rafta, tuvaletin yanında. Alıp masaya kur.', 4); } }))).catch((e) => { masaB = null; throw e; }));
  const masada = () => altta && konum.kat === -1 && !mesgul() && MASA.bak(konum.x, konum.z, bakis.yaw), RAF = basinda(1.6, -0.07, 0.06, 0.36, 0.8), rafta = () => altta && konum.kat === -1 && !mesgul() && RAF(konum.x, konum.z, bakis.yaw), masaAc = () => { if (rafi().elde && !rafi().kur()) return true; if (rafi().ust === 'kule') return gir('kule'); masaYukle().then((m) => { if (konum.kat === -1) m.ac(); }).catch(() => bildir('Oyun yüklenemedi, internete bak.', 3)); return true; };
  const oyunlar = {}, digerleri = { dart: new Map(), bilardo: new Map(), langirt: new Map(), kule: new Map(), konsol: new Map(), uyku: new Map() }, tvBas = () => !konum.kat && konum.z > -3.1 && Math.hypot(konum.x - 0.9, konum.z + 3) < 7; // masanın başındaki arkadaşlar: kimlik -> { ad, s, t }
  let yatak = 0, aktif = null, geldim = 0, varT = 0, tut = false, dokTut = false, eskiTut = false, saat = 0, hud = null, altta = false, son = '';
  let raf_ = null; const rafi = () => (raf_ ??= rafKur({ tekne, parca: () => parca(sey()), F: ZEMIN, konum, bakis, S, bildir, yolla: (v) => yolla('masa', v), dolu: () => !!(masa?.digerleri.size || digerleri.kule.size) }));
  const sey = () => tekne.getObjectByName('altkat')?.material;
  const yukle = (ad) => (oyunlar[ad] ??= { bekliyor: YERLER[ad].yukle().then((m) => {
    const grup = new THREE.Group(); grup.name = 'salon-' + ad; tekne.add(grup); grup.updateMatrixWorld(true);
    const y = oyunlar[ad]; y.grup = grup; y.oyun = m.kur({ grup, S, titret, bildir, parca: () => parca(sey()), F: ZEMIN, yolla: (v) => yolla(ad, v), rakipAd: () => rakip(ad)?.ad ?? 'Bilgisayar', bendeMi: () => aktif === ad, duyulur: ad === 'konsol' ? tvBas : () => altta, kamera, ekranVer: (t) => tv().oyun(t), kareSn: () => (aktif !== ad ? 10 : seviye() <= 3 ? 24 : 30), adlar, enerji, kat: () => yatak, kalk: () => cik(), kadro: () => kadroVer(ad) }); return y;
  }).catch((e) => { delete oyunlar[ad]; throw e; }) });
  const yolla = (i, v) => { if (v.t === 'basla' && !v.k && kad[i] && aktif === i && kurucu(i)) v = { ...v, m: kad[i].m, k: kad[i].k }; if (oda.acik) oda.olay({ ne: 'oyun', i, ...v }); };
  const rakip = (ad) => { const l = [...digerleri[ad]].map(([id, v]) => ({ id, ...v })).sort((a, b) => a.s - b.s || (a.id < b.id ? -1 : 1)); return l[0] ?? null; };
  const adlar = (ben) => { const l = [...digerleri.konsol.values()].sort((a, b) => a.s - b.s); return [0, 1].map((i) => (aktif !== 'konsol' ? l[i]?.ad : i === ben ? oda.adim || 'Sen' : l[0]?.ad) ?? 'Bilgisayar'); };
  // masaya ilk gelen kurucudur: topu o dizer, sırayı o başlatır
  const kurucu = (ad) => { const r = rakip(ad); return !r || geldim < r.s || (geldim === r.s && oda.kimlik < r.id); };

  const kad = {}; for (const a in YERLER) if (YERLER[a].cok) kad[a] = { m: 'tek', k: [] };
  const benId = () => oda.kimlik || 'ben', herkes = (ad) => [...digerleri[ad]].map(([id, v]) => ({ id, ...v })).sort((a, b) => a.s - b.s || (a.id < b.id ? -1 : 1)).map((v) => v.id), kuran = (ad) => (aktif === ad && kurucu(ad) ? benId() : rakip(ad)?.id ?? null);
  const kadroVer = (ad) => { const q = kad[ad], botlar = q.k.filter((id) => id === 'bot').length; return { m: q.m, k: q.k, ben: aktif === ad ? q.k.indexOf(benId()) : -1, yonet: aktif === ad && kurucu(ad), ad: (i) => (q.k[i] === 'bot' ? 'Bilgisayar' + (botlar > 1 ? ' ' + q.k.slice(0, i + 1).filter((id) => id === 'bot').length : '') : q.k[i] === benId() ? oda.adim || 'Sen' : digerleri[ad].get(q.k[i])?.ad ?? 'Arkadaşın') }; };
  const duyurK = (ad) => yolla(ad, { t: 'basla', m: kad[ad].m, k: kad[ad].k, d: oyunlar[ad].oyun.durum() });
  function katil(ad, id) { // kuran çağırır: gelen boş yere geçer; ikinci kişiyle oyun baştan kurulur
    const q = kad[ad], oy = oyunlar[ad]?.oyun; if (!oy || q.k.includes(id)) return false;
    if (q.k.filter((x) => x !== 'bot').length < 2) { if (q.m === 'yalniz') q.m = 'tek'; q.k = koltukla(q.m, [benId(), id]); oy.basla(); }
    else if (q.k.includes('bot')) q.k[q.k.indexOf('bot')] = id; else if (q.m === 'tek' && q.k.length < (YERLER[ad].tekUst ?? YERLER[ad].cok)) { q.k.push(id); oy.eklendi?.(); }
    else if (q.m === 'tek' && YERLER[ad].tekUst) { q.m = 'es'; q.k = [...q.k, id, 'bot']; } /* üçüncü kişi gelince oyun sürer, eşli olur */ else return false;
    duyurK(ad); return true;
  }
  const ayril = (ad, id) => { const q = kad[ad], i = q.k.indexOf(id); if (i >= 0) q.k[i] = 'bot'; };
  function turDegis() {
    const ad = aktif, q = kad[ad], oy = oyunlar[ad]?.oyun; if (!q || !oy) return; if (!kurucu(ad)) return bildir(`Oyun türünü masayı kuran seçer: ${rakip(ad).ad}`, 2.5);
    const l = [benId(), ...herkes(ad)], t = YERLER[ad].tur.filter((m) => (m !== 'yalniz' || l.length < 2) && (m !== 'tek' || l.length <= (YERLER[ad].tekUst ?? 4))), m = t[(t.indexOf(q.m) + 1) % t.length]; if (m === q.m) return bildir('Üç dört kişi olunca bu masa eşli oynanır.', 2.5); q.m = m; q.k = koltukla(q.m, l); oy.basla(); duyurK(ad); S.secim(); bildir(TUR[q.m][0] + '. ' + TUR[q.m][1], 3);
  }

  const gorunen = () => (!konum.kat && digerleri.konsol.size === 1 && !mesgul() && tv().yakin(konum, bakis.yaw) === 't' ? 'konsol' : altta && konum.kat === -1 && !mesgul() ? Object.keys(YERLER).find((k) => YERLER[k].bak(konum.x, konum.z, bakis.yaw)) ?? null : null);
  function gir(ad) {
    if (aktif) return true; if (digerleri[ad].size >= (YERLER[ad].cok ?? 2)) { bildir(ad === 'uyku' ? 'İki yatak da dolu, biraz bekle.' : 'Masa dolu, izleyebilirsin.', 2.5); return true; }
    if (ad === 'uyku') yatak = [...digerleri.uyku.values()].some((v) => !v.y) ? 1 : 0;
    const y = YERLER[ad]; aktif = ad; geldim = Date.now(); Object.assign(konum, rakip(ad) ? { x: y.iki[0], z: y.iki[1], kat: y.kat ?? -1 } : { x: y.x, z: y.z, kat: y.kat ?? -1 }); bakis.yaw = rakip(ad) ? y.ikiYaw ?? y.yaw : y.yaw; bakis.pitch = -0.1; if (y.yerler) { const [a, b, yon] = y.yerler[digerleri[ad].size]; konum.x = a; konum.z = b; if (yon) bakis.yaw = yon; } tut = eskiTut = true; dokTut = false; varT = 0; S.secim();
    document.body.classList.add('salonda'); hudKur(); yukle(ad).bekliyor.then(() => { if (aktif === ad) basla(ad); }).catch(() => { bildir('Oyun yüklenemedi, internete bak.', 3); cik(); });
    return true;
  }
  function basla(ad) {
    const oy = oyunlar[ad].oyun, r = rakip(ad); if (YERLER[ad].jiro) telNisan?.ac(true);
    if (kad[ad]) { if (!r) { kad[ad].k = koltukla(kad[ad].m, [benId()]); oy.basla(); } else if (kurucu(ad)) herkes(ad).forEach((id) => katil(ad, id)); varT = 0; return; }
    if (!r) oy.basla(0, 'bot'); else if (kurucu(ad)) { oy.basla(0, 'dost'); yolla(ad, { t: 'basla', d: oy.durum() }); } else oy.basla(1, 'dost'); // kurucunun dizilişi 'var' ile gelir
  }
  function cik() {
    if (!aktif) return; telNisan?.ac(false); yolla(aktif, { t: 'cik' }); oyunlar[aktif]?.oyun?.birak(); if (konum.kat === -1 && !basilir(konum.x, konum.z, -1)) Object.assign(konum, { x: YERLER[aktif].x, z: YERLER[aktif].z }); aktif = null; document.body.classList.remove('salonda'); if (hud) hud.kok.hidden = true; S.secim();
  }
  function geldi(kim, y, ad) {
    if (y.i === 'masa') { if (y.t === 'kutu') { if (!masa?.acik && aktif !== 'kule') rafi().ust_(y.o); return; } if (y.t === 'var' && y.d?.o && !masa?.acik) rafi().ust_(y.d.o); return masa?.geldi(kim, y, ad); }
    if (y.i === 'kule' && y.t === 'var' && !masa?.acik) rafi().ust_('kule');
    const l = digerleri[y.i]; if (!l || !kim) return; if (y.i === 'konsol' && y.t !== 'cik') yukle('konsol').bekliyor?.catch(() => {}); const oy = oyunlar[y.i]?.oyun; if (kad[y.i]) return geldiK(kim, y, ad, l, oy);
    if (y.t === 'cik') { if (l.delete(kim) && y.i !== 'uyku' && aktif === y.i && oy) { bildir(`${ad ?? 'Arkadaşın'} kalktı, bilgisayar devam ediyor.`, 3); oy.rakipVer('bot'); } return; }
    if (y.t === 'var') {
      const yeni = !l.has(kim); l.set(kim, { ad: String(ad ?? 'Arkadaşın').slice(0, 14), s: +y.s || 0, t: saat, y: +y.y || 0 });
      if (y.i === 'uyku') { const o = l.get(kim); if (aktif === 'uyku' && yeni) { if (o.y === yatak && (o.s < geldim || (o.s === geldim && kim < oda.kimlik))) yatak = 1 - yatak; varT = 0; } return; } // aynı yatağa denk gelinirse sonra gelen öbürüne geçer
      if (yeni && aktif === y.i && oy && l.size === 1) { bildir(`${ad ?? 'Arkadaşın'} oyuna katıldı.`, 3); S.secim(); varT = 0; basla(y.i); return; }
    }
    if (!oy || (aktif === y.i && rakip(y.i)?.id !== kim)) return;
    if (y.t === 'var') { if (y.d) oy.esitle(y.d, false, aktif === y.i ? !kurucu(y.i) : rakip(y.i)?.id === kim); }
    else if (y.t === 'basla') { if (y.d) oy.esitle(y.d, true); }
    else oy.geldi(y);
  }
  function geldiK(kim, y, ad, l, oy) { // çok kişilik masalar
    const i = y.i, q = kad[i], burada = aktif === i;
    if (y.t === 'cik') { if (l.delete(kim)) { ayril(i, kim); if (burada) bildir(`${ad ?? 'Arkadaşın'} kalktı, yerine bilgisayar oynuyor.`, 3); } return; }
    if (y.t === 'var') { l.set(kim, { ad: String(ad ?? 'Arkadaşın').slice(0, 14), s: +y.s || 0, t: saat }); if (burada && kurucu(i) && katil(i, kim)) { bildir(`${ad ?? 'Arkadaşın'} oyuna katıldı.`, 3); S.secim(); return; } }
    const kurandan = kim === kuran(i), once = burada && q.k.includes(benId());
    if (kurandan && (y.t === 'var' || y.t === 'basla')) { if (Array.isArray(y.k) && y.k.length && y.k.length <= 4 && y.k.every((v) => typeof v === 'string' && v.length < 40)) { q.k = [...y.k]; q.m = TUR[y.m] ? y.m : 'tek'; } else if (!y.k) { q.m = 'tek'; q.k = [kim, burada ? benId() : 'bot']; } }
    if (!oy) return; if (y.t === 'var') { if (y.d) oy.esitle(y.d, burada && kurandan && !once, kurandan); } else if (y.t === 'basla') { if (y.d && (kurandan || q.k.includes(kim))) oy.esitle(y.d, true); } else if (q.k.includes(kim)) oy.geldi(y, q.k.indexOf(kim));
  }
  // oyundayken girişler: bakışın değişimi nişandır; başı yerinde kalır
  const BOS = { r2: 0, l2: 0, yatis: 0, egim: 0, kamisYan: 0, git: [0, 0], yukari: 0, asagi: 0, tel: 0, ust: 0, yan: 0, yanTut: 0, kaldir: 0, kalama: 0, kalTut: 0, sag: [0, 0], dumen: false, onay: false, yemle: false, yemleTut: false, sifirla: false, egil: false, demir: false, canli: false, l1: false, r1: false };
  let yemEski = false;
  function girdi(g, dt, yaw0, pitch0, bosta) {
    saat += dt;
    if (!aktif) { if (bosta && g.onay) { const k = gorunen(); if (k) { gir(k); g.onay = false; } else if (masada()) { masaAc(); g.onay = false; } else if (rafta()) { rafi().rafBas(); g.onay = false; } } return g; }
    const dy = bakis.yaw - yaw0, dp = bakis.pitch - pitch0; bakis.yaw = yaw0; bakis.pitch = pitch0;
    if (!bosta) { eskiTut = true; return g; }
    if (g.dumen || klavye.has('bas:Escape')) { klavye.delete('bas:Escape'); cik(); return { ...g, ...BOS }; }
    const kol = kolX(); tut = dokTut || klavye.has('Space') || klavye.has('Enter') || g.r2 > 0.4 || !!kol?.carpi;
    const ok = (a, b) => (klavye.has(a) ? 1 : 0) - (klavye.has(b) ? 1 : 0), ileri = ok('KeyW', 'KeyS') - (g.git?.[1] ?? 0);
    const oy = oyunlar[aktif]?.oyun, jk = YERLER[aktif].jiro ?? [0, 0], jx = (g.jx ?? 0) * jk[0], jy = (g.jy ?? 0) * jk[1]; if (g.yemle && !yemEski) turDegis(); yemEski = !!g.yemle;
    if (oy) oy.girdi({ jiro: !!g.jx || !!g.jy, dx: -dy - jx - ok('ArrowLeft', 'ArrowRight') * dt * 0.25, dy: dp + jy + ok('ArrowUp', 'ArrowDown') * dt * 0.25, tut, bas: tut && !eskiTut, birak: !tut && eskiTut, yan: ok('KeyD', 'KeyA') + (g.git?.[0] ?? 0), savur: Math.max(g.canli ? Math.max(g.yukari, g.asagi) : 0), ileri }, dt);
    eskiTut = tut; return { ...g, ...BOS, menu: g.menu };
  }
  function adim(dt) {
    const a = konum.kat === -1; if (a !== altta) { altta = a; if (a) { masaYukle().catch(() => {}); for (const k in YERLER) if (k !== 'konsol') yukle(k).bekliyor?.catch(() => {}); } else { masa?.kapat(); raf_?.birak(true); } }
    if (altta || raf_) rafi().adim(altta, masa?.acik || aktif === 'kule');
    masa?.adim(dt);
    if (aktif && (konum.kat || 0) !== (YERLER[aktif].kat ?? -1)) cik();
    for (const ad in digerleri) for (const [id, v] of digerleri[ad]) if (saat - v.t > 11 || !oda.acik) { digerleri[ad].delete(id); if (kad[ad]) ayril(ad, id); else if (aktif === ad && !rakip(ad)) oyunlar[ad]?.oyun?.rakipVer('bot'); }
    for (const ad in oyunlar) { const y = oyunlar[ad]; if (!y.grup) continue; const g = ad === 'kule' ? a && (aktif === 'kule' || digerleri.kule.size > 0 || rafi().ust === 'kule') : a; if (y.grup.visible !== g) y.grup.visible = g; if (a || aktif === ad || ad === 'konsol') y.oyun.adim(dt); }
    if (aktif && (varT -= dt) <= 0) { varT = 3; yolla(aktif, { t: 'var', s: geldim, ...(aktif === 'uyku' ? { y: yatak } : oyunlar[aktif]?.oyun ? { d: oyunlar[aktif].oyun.durum(), ...(kad[aktif] && kurucu(aktif) ? { m: kad[aktif].m, k: kad[aktif].k } : {}) } : {}) }); }
    if (aktif) hudCiz();
  }
  const V = new THREE.Vector3(), H = new THREE.Vector3();
  function kameraKoy() { const y = aktif && oyunlar[aktif]?.oyun; if (!y) return; y.goz(V, H); tekne.localToWorld(V); tekne.localToWorld(H); kamera.position.copy(V); if (aktif === 'konsol') { kamera.up.set(0, 1, 0).applyQuaternion(tekne.quaternion); kamera.lookAt(H); kamera.up.set(0, 1, 0); } else kamera.lookAt(H); }

  function hudKur() {
    if (!hud) {
      const s = document.createElement('style'); s.textContent = `#salonHud{position:fixed;inset:0;z-index:3;pointer-events:none;font-size:13px;user-select:none;-webkit-user-select:none}
#salonHud .skor{position:absolute;top:calc(10px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:4px;background:#0d1730b8;border-radius:12px;padding:4px}
#salonHud .kisi{min-width:92px;padding:4px 10px 5px;border-radius:9px;text-align:center;opacity:.6} #salonHud .kisi.sira{background:#ffffff1f;opacity:1} #salonHud .kisi b{display:block;font-size:19px;line-height:1.15;font-variant-numeric:tabular-nums} #salonHud .kisi span{font-size:11px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:150px;margin:auto} #salonHud .dort .kisi{min-width:66px;padding:4px 6px 5px} #salonHud .dort .kisi span{max-width:74px}
#salonHud .alt{position:absolute;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);text-align:center;background:#0d1730a8;border-radius:10px;padding:5px 12px;max-width:88vw;font-size:12px} #salonHud .alt:empty,#salonHud.ekranda .skor,#salonHud button[hidden]{display:none!important} body.dokun #salonHud .vur:empty{display:none}
#salonHud .guc{position:absolute;left:50%;bottom:calc(54px + env(safe-area-inset-bottom));transform:translateX(-50%);width:190px;height:9px;border-radius:5px;background:#0d1730c0;overflow:hidden} #salonHud .guc i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7fd18a,#ffd35c 60%,#ff7a4d)}
#salonHud button{display:none;position:absolute;pointer-events:auto;touch-action:none;border:0;color:#fff;font:600 14px system-ui;background:#0d1730b0;box-shadow:inset 0 0 0 1.5px #ffffff40} body.dokun #salonHud button{display:block}
#salonHud .vur{right:calc(20px + env(safe-area-inset-right));bottom:calc(24px + env(safe-area-inset-bottom));width:86px;height:86px;border-radius:50%} #salonHud .vur.basili{background:#ff8a3dcc} #salonHud .kalk{left:calc(14px + env(safe-area-inset-left));top:calc(12px + env(safe-area-inset-top));height:44px;padding:0 18px;border-radius:12px}
#salonHud .tur,#salonHud .jiro{right:calc(14px + env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top));height:44px;padding:0 14px;border-radius:12px} #salonHud .jiro{top:calc(62px + env(safe-area-inset-top))} #salonHud .jiro.on{background:#2f8f6bd0}
@media (max-width:620px){#salonHud .skor{top:calc(64px + env(safe-area-inset-top))} #salonHud .jiro{top:calc(120px + env(safe-area-inset-top))}}
body.salonda :is(#cihaz,#kovaHap,#dokun,#sol,#skor,#takim,#durumKart,#bulucu,#mucadele,#guc,#kova,#ust){visibility:hidden!important} body.salonda :is(#cihaz,#kovaHap,#dokun,#sol,#skor,#takim,#ust) *{visibility:hidden!important;pointer-events:none!important}`; document.head.append(s);
      const kok = document.createElement('div'); kok.id = 'salonHud'; kok.innerHTML = '<div class="skor"></div><div class="guc" hidden><i></i></div><div class="alt"></div><button class="kalk">Kalk</button><button class="tur"></button><button class="jiro">Elinle nişan</button><button class="vur"></button>'; document.body.append(kok);
      const q = (a) => kok.querySelector(a), vur = q('.vur'); hud = { kok, skor: q('.skor'), kisi: [], tur: q('.tur'), jiro: q('.jiro'), guc: q('.guc'), dol: q('.guc i'), alt: q('.alt'), vur };
      vur.onpointerdown = (e) => { e.preventDefault(); try { vur.setPointerCapture(e.pointerId); } catch {} vur.classList.add('basili'); dokTut = true; }; vur.onpointerup = vur.onpointercancel = vur.onlostpointercapture = () => { vur.classList.remove('basili'); dokTut = false; };
      q('.kalk').onclick = () => cik(); hud.tur.onclick = turDegis; hud.jiro.onclick = async () => { const s = await telNisan.sec(); son = ''; bildir(s === 'acik' ? 'Telefonu çevir, nişan döner. Basılı tut, savurup bırak.' : s === 'kapali' ? 'Nişan parmakla.' : 'Telefondan hareket gelmiyor ya da izin verilmedi.', 3); }; kok.oncontextmenu = (e) => e.preventDefault();
    }
    hud.kok.hidden = false; hud.kok.classList.toggle('ekranda', aktif === 'konsol' || aktif === 'uyku'); son = '';
  }
  function hudCiz() {
    const y = oyunlar[aktif]?.oyun?.hud(); if (!y || !hud) return;
    const kol = !!kolX(), dok = dokunda(), bas = dok ? 'Basılı tut' : kol ? 'R2 tut' : 'Sol tuşu tut', turY = kad[aktif] && kurucu(aktif) ? TUR[kad[aktif].m][0] : '', cikis = dok ? '' : (turY ? (kol ? ' · □ ' : ' · F ') + turY : '') + (kol ? ' · ◯ kalk' : ' · X kalk'), yazi = y.alt.replace('{tut}', bas).replace('{bas}', dok ? 'Düğmeye bas' : kol ? '✕' : 'Sol tuş') + (y.alt ? cikis : cikis.slice(3));
    const kutu = y.kutu ?? [oda.adim || 'Sen', rakip(aktif)?.ad ?? 'Bilgisayar'].map((ad, i) => ({ ad, puan: y.puan[i] })), imza = [yazi, y.sira, y.dugme, turY, telNisan?.acik, ...kutu.map((v) => v.ad + v.puan)].join('|');
    if (imza !== son) { son = imza; if (hud.kisi.length !== kutu.length) { hud.skor.innerHTML = '<div class="kisi"><span></span><b></b></div>'.repeat(kutu.length); hud.skor.classList.toggle('dort', kutu.length > 2); hud.kisi = [...hud.skor.children]; } hud.kisi.forEach((k, i) => { k.classList.toggle('sira', y.sira === i); k.firstChild.textContent = kutu[i].ad; k.lastChild.textContent = kutu[i].puan; }); hud.tur.hidden = !turY; hud.tur.textContent = turY; hud.jiro.hidden = !(YERLER[aktif].jiro && telNisan?.var); hud.jiro.classList.toggle('on', !!telNisan?.acik); hud.alt.textContent = yazi; hud.vur.textContent = y.dugme; }
    if (hud.guc.hidden === y.guc >= 0) hud.guc.hidden = !(y.guc >= 0); if (y.guc >= 0) hud.dol.style.width = Math.round(y.guc * 100) + '%';
  }
  return { get aktif() { return aktif; }, get jiro() { return !!(aktif && YERLER[aktif].jiro); }, get yatak() { return aktif === 'uyku' ? yatak + 1 : 0; }, gir, girdi, adim, kameraKoy, geldi, cik, tus: () => { if (aktif) { cik(); return true; } const k = gorunen(); return k ? gir(k) : masada() ? masaAc() : rafta() ? rafi().rafBas() : false; },
    masaKapat: () => masa ? masa.kapat() : (masaKok.hidden = true),
    yazi: () => { const k = !aktif && gorunen(); if (!k) { if (aktif) return null; if (!masada()) return rafta() ? rafi().rafYazi() : null; if (rafi().elde) return rafi().masaYazi(); const l = masa ? [...masa.digerleri.values(), ...digerleri.kule.values()] : []; return [MASA.ad, l.length ? `${l[0].ad}${l.length > 1 ? ` ve ${l.length - 1} kişi` : ''} ile otur` : `${{ okey: 'okey', pisti: 'pişti', tavla: 'tavla', kule: 'denge kulesi' }[rafi().ust]} oyna`]; } if (k === 'uyku') return ['Ranza', digerleri.uyku.size > 1 ? '' : 'uyu, çabuk dinlen']; const r = rakip(k); return [YERLER[k].ad, r ? (digerleri[k].size > (YERLER[k].cok ?? 2) - 1 ? '' : digerleri[k].size > 1 ? `${r.ad} ve ${digerleri[k].size - 1} kişiyle oyna` : `${r.ad} ile oyna`) : 'oyna']; }, _: { oyunlar, digerleri, kad, turDegis, gir, masaAc, get masa() { return masa; }, get raf() { return rafi(); } } };
}
