// Ayarlar › Karakterim: seçim satırları ve dönen canlı önizleme.
import * as THREE from 'three';
import { insanYap } from './insan.js';
import { GRUPLAR, sozCal } from './sozler.js';
import { giysiVar, eksikler, giysiAdi } from './giyim.js';
import { uygun, GIYIM, ALANLAR, BOLUMLER, KISISEL, TAKIMLAR, coz, kodla, gorunum, gorunumTipi, gecerliKod, kilosu, boyu, eskiyeUydur } from './gorunum.js';

const simdiki = () => gorunum.kod || TAKIMLAR[0][1];
const DOLAP = 'balik-kombin' + (location.port === '8084' ? '-deneme' : ''); // kendi kombinlerin bu cihazda durur
export const dolapOku = () => { try { const d = JSON.parse(localStorage.getItem(DOLAP)); return [0, 1, 2].map((i) => gecerliKod(d?.[i])); } catch { return ['', '', '']; } };
let bolum = 0, bekle = 0, taslak = null, kilitNot = '', kilitAn = 0; // taslak: kaydırırken henüz yazılmamış kod
const kiyafet = (kod) => { const c = coz(kod); return ALANLAR.filter((a) => !KISISEL.includes(a.k)).map((a) => c[a.k]).join(); };
// yalnız kıyafet ve aksesuar değişir; beden, yüz ve ten kişinin kendisinde kalır
let sira = 0; const dinlet = () => { const l = GRUPLAR.flatMap((g) => g[2]); sozCal(l[(sira++ * 5) % l.length][0], simdiki()); };
const giyin = (kod) => { const yeni = coz(kod); return kodla({ ...coz(simdiki()), ...Object.fromEntries(ALANLAR.filter((a) => !KISISEL.includes(a.k)).map((a) => [a.k, yeni[a.k]])) }); };

export function karakterSatirlari(sonra) {
  const kod = taslak ?? simdiki(), g = coz(kod);
  // sende olmayan parça birkaç saniye üstünde görünür, sonra eski hâline döner
  const denet = (yeni, giyilen = '') => {
    const e = eksikler(yeni); if (!e.length) return yaz(yeni);
    const n = coz(yeni), s = coz(simdiki()); for (const [k] of e) n[k] = s[k];
    if (giyilen) gorunum.yaz(kodla(n));
    kilitAn = Date.now(); kilitNot = 'Giyim tezgâhında satılıyor: ' + e.map(([k, v]) => `${giysiAdi(k, v)} ${GIYIM[k][v]} TL`).join(', ') + '.';
    clearTimeout(bekle); taslak = yeni; sonra(); bekle = setTimeout(() => { taslak = null; sonra(); }, 3500);
  };
  const kilitli = (y) => (Date.now() - kilitAn < 1500 ? kilitNot : y);
  const yaz = (yeni) => { clearTimeout(bekle); taslak = null; gorunum.yaz(yeni); sonra(); };
  const kay = (a) => { // kilo ve boy: sürüklerken önizleme akar, odaya durunca gider
    const [enaz, encok, adim, birim] = a.kay, sesMi = a.k.startsWith('ses'), su = () => { const c = coz(taslak ?? simdiki()); return sesMi ? a.liste[c[a.k]] || 0 : (a.k === 'kilo' ? kilosu : boyu)(c); };
    return { ad: a.ad, tur: 'kay', enaz, encok, adim, al: () => Math.min(encok, enaz + Math.round((su() - enaz) / adim) * adim), goster: (v) => (!sesMi ? v + ' ' + birim : !v ? 'Normal' : (Math.abs(v) > 4 ? 'Çok ' : Math.abs(v) < 3 ? 'Biraz ' : '') + (a.k === 'sesTon' ? (v < 0 ? 'kalın' : 'ince') : v < 0 ? 'yavaş' : 'hızlı')),
      ver: (v) => { taslak = kodla(eskiyeUydur({ ...coz(taslak ?? simdiki()), [a.k]: a.liste.indexOf(v) })); sonra(); clearTimeout(bekle); bekle = setTimeout(() => { const t = taslak; taslak = null; if (t) gorunum.yaz(t); if (sesMi) dinlet(); }, 500); },
      not: sesMi ? '' : a.k === 'kilo' ? 'Vücudun boyuna göre zayıflar ya da kilo alır.' : 'Boyu değiştirince kilon aynı kalır, duruşun incelir ya da kalınlaşır.' };
  };
  const sat = (a) => a.kay ? kay(a) : ({
    ad: a.ad, tur: 'sec', renk: a.renk ? a.liste.map((x) => x[1]) : null, liste: a.liste.map((x, i) => [i, a.renk ? x[0] : giysiVar(a.k, i) ? x : x + ' · ' + GIYIM[a.k][i] + ' TL']).filter(([i]) => a.renk || uygun(a.k, i, g.cins)), al: () => coz(simdiki())[a.k],
    ver: (v) => { const e = coz(simdiki()), n = { ...e, [a.k]: v }; if (a.k === 'cins') { n.kilo = 0; n.cm = 0; } if (a.k === 'cins') n.ses = 0; denet(kodla(a.k === 'cins' ? eskiyeUydur(n) : n)); if (a.k === 'ses') dinlet(); }, not: kilitli('') || (a.renk ? a.liste[g[a.k]][0] : a.k === 'cins' ? 'Boy ve kilo ortalamaya döner, istediğin gibi ayarla.' : ''),
  });
  const ust = { ad: 'Bölüm', tur: 'sec', liste: ['Kombin', ...BOLUMLER.map((b) => b[0])].map((ad, i) => [i, ad]), al: () => bolum, ver: (v) => { bolum = v; }, not: 'Yaptığın her değişikliği yanda görürsün; teknedeki herkes seni böyle görür.' };
  if (bolum) return [ust, ...BOLUMLER[bolum - 1][1].map((k) => ALANLAR.find((a) => a.k === k)).filter((a) => !a.var_ || a.var_(g)).map(sat),
    ...(BOLUMLER[bolum - 1][0] === 'Ses' ? [{ ad: 'Sesini dinle', tur: 'is', yazi: () => 'Dinle', yap: dinlet, not: 'Hazır sözleri bu sesle söylersin, teknedeki herkes duyar. Oyunda açmak için: klavyede U, kolda sol çubuğa bas.' }] : [])];
  const dolap = dolapOku(), bu = kiyafet(kod);
  return [
    ust,
    { ad: 'Hazır kombin', tur: 'sec', liste: TAKIMLAR.map(([ad, t]) => [t, eksikler(t).length ? ad + ' 🔒' : ad]), al: () => TAKIMLAR.find(([, t]) => kiyafet(t) === bu)?.[1], ver: (t) => denet(giyin(t), 1), not: kilitli('Yalnız kıyafet ve aksesuar değişir. Kilitli kombinin sende olan parçalarını giyersin, kalanı rıhtımdaki giyim tezgâhında.') },
    ...dolap.map((d, i) => ({ ad: `Kombinim ${i + 1}`, tur: 'sec', liste: d ? [['giy', 'Giy'], ['yaz', 'Üstüne kaydet']] : [['yaz', 'Şu anki kıyafeti kaydet']], al: () => (d && kiyafet(d) === bu ? 'giy' : ''),
      ver: (v) => { if (v === 'giy') return denet(giyin(d), 1); const y = dolapOku(); y[i] = simdiki(); try { localStorage.setItem(DOLAP, JSON.stringify(y)); } catch { /* yer yok */ } }, not: d ? 'Bu cihazda saklı.' : 'Boş. Beğendiğin kıyafeti buraya koy, sonra tek dokunuşla giy.' })),
    { ad: 'Şansına', tur: 'is', yazi: () => 'Rastgele giydir', yap: () => { const s = coz(simdiki()); yaz(giyin(kodla(Object.fromEntries(ALANLAR.map((a) => { const v = Math.random() < 0.45 && !/Renk$|^(ust|alt|ayak|dis)$/.test(a.k) ? 0 : Math.floor(Math.random() * a.liste.length); return [a.k, giysiVar(a.k, v) && uygun(a.k, v, s.cins) ? v : s[a.k]]; }))))); }, not: 'Yalnız kıyafet ve aksesuar karışır.' },
  ];
}

// kutu: önizlemenin duracağı yer. Pencere kapanınca ekran kartındaki yeri geri verilir
export const dene = (kod) => { clearTimeout(bekle); taslak = kod; }; // giyim kabini: henüz alınmamış kıyafet
export function onizleme(kutu, yuzeYakin = () => (bolum === 2 ? 1 : 0)) {
  let cizici = null, sahne, kamera, kisi = null, kod = '', kare = 0, yakin = 0, don = 0.45, tut = null, istek = 0;
  const kur = () => {
    const c = document.createElement('canvas'); kutu.replaceChildren(c);
    cizici = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, powerPreference: 'low-power' });
    cizici.setPixelRatio(Math.min(2, devicePixelRatio)); cizici.toneMapping = THREE.ACESFilmicToneMapping; cizici.toneMappingExposure = 1.15;
    sahne = new THREE.Scene(); kamera = new THREE.PerspectiveCamera(26, 1, 0.1, 20);
    sahne.add(new THREE.HemisphereLight(0xdcefff, 0x6b5a48, 1.5));
    const g = new THREE.DirectionalLight(0xfff0d8, 2.4); g.position.set(-2, 3, -3); sahne.add(g);
    const a = new THREE.DirectionalLight(0xa8d4ff, 1); a.position.set(3, 2, 3); sahne.add(a);
    const yer = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), new THREE.MeshBasicMaterial({ color: 0x03101a, transparent: true, opacity: 0.35 })); yer.rotation.x = -Math.PI / 2; sahne.add(yer);
    c.onpointerdown = (e) => { tut = e.clientX; c.setPointerCapture(e.pointerId); };
    c.onpointermove = (e) => { if (tut !== null) { don += (e.clientX - tut) * 0.012; tut = e.clientX; } };
    c.onpointerup = c.onpointercancel = () => { tut = null; };
  };
  const dongu = (t) => {
    kare = requestAnimationFrame(dongu);
    const w = kutu.clientWidth, h = kutu.clientHeight; if (!w || !h) return;
    const c = cizici.domElement, o = cizici.getPixelRatio();
    if (Math.abs(c.width - w * o) > 1 || Math.abs(c.height - h * o) > 1) { cizici.setSize(w, h); kamera.aspect = w / h; kamera.updateProjectionMatrix(); }
    const genis = w > h * 0.8, yuz = yuzeYakin(), buyu = kisi?.g.scale.y ?? 1; yakin += (yuz - yakin) * 0.09; // yüz bölümünde başa yaklaşır; alçak kutuda bele kadar
    const L = THREE.MathUtils.lerp, uz = L(genis ? 2.9 : Math.max(4.25, 2.2 / kamera.aspect), genis ? 1.25 : 1.5, yakin);
    kamera.position.set(0, L(genis ? 1.45 : 1.15, 1.64 * buyu, yakin), -uz); kamera.lookAt(0, L(genis ? 1.35 : 0.93, 1.6 * buyu, yakin), 0);
    if (tut === null) don += 0.004;
    if (kisi) { kisi.g.rotation.y = Math.sin(don) * 0.9; kisi.poz(t / 1000, 'ayakta', 0, 0, 0); }
    cizici.render(sahne, kamera);
  };
  return {
    goster() {
      if (!cizici) { kur(); dongu(0); }
      const yeni = taslak ?? simdiki(); if (yeni === kod && kisi) return;
      kod = yeni; const bu = ++istek;
      insanYap(gorunumTipi(kod), false).then((i) => { if (!i) return; if (bu !== istek || !cizici) { i.birak(); return; } kisi?.birak(); kisi = i; sahne.add(i.g); });
    },
    don: (y) => { don += y; },
    kapat() { if (!cizici) return; istek++; cancelAnimationFrame(kare); cizici.dispose(); cizici.forceContextLoss(); cizici = null; kisi = null; kod = ''; kutu.replaceChildren(); },
  };
}
