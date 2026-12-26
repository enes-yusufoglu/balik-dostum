// Ayarlar › Karakterim: seçim satırları ve dönen canlı önizleme.
import * as THREE from 'three';
import { insanYap } from './insan.js';
import { ALANLAR, TAKIMLAR, coz, kodla, gorunum, gorunumTipi } from './gorunum.js';

const simdiki = () => gorunum.kod || TAKIMLAR[0][1];

export function karakterSatirlari(sonra) {
  const g = coz(simdiki()), yaz = (kod) => { gorunum.yaz(kod); sonra(); };
  return [
    { ad: 'Hazır takım', tur: 'sec', liste: TAKIMLAR.map(([ad, kod]) => [kod, ad]), al: () => simdiki(), ver: yaz, not: 'Beğendiğini seç, sonra aşağıdan parça parça değiştir. Teknedeki herkes seni böyle görür.' },
    { ad: 'Şansına', tur: 'is', yazi: () => 'Rastgele giydir', yap: () => yaz(kodla(Object.fromEntries(ALANLAR.map((a) => [a.k, a.k === 'ten' || a.k === 'boy' || a.k === 'yapi' ? g[a.k] : Math.floor(Math.random() * a.liste.length)])))), not: 'Yapın, boyun ve tenin aynı kalır, gerisi karışık gelir.' },
    ...ALANLAR.filter((a) => !a.var_ || a.var_(g)).map((a) => ({
      ad: a.ad, tur: 'sec', renk: a.renk ? a.liste.map((x) => x[1]) : null, liste: a.liste.map((x, i) => [i, a.renk ? x[0] : x]), al: () => coz(simdiki())[a.k], ver: (v) => yaz(kodla({ ...coz(simdiki()), [a.k]: v })), not: a.renk ? a.liste[g[a.k]][0] : '',
    })),
  ];
}

// kutu: önizlemenin duracağı yer. Pencere kapanınca ekran kartındaki yeri geri verilir
export function onizleme(kutu) {
  let cizici = null, sahne, kamera, kisi = null, kod = '', kare = 0, don = 0.45, tut = null, istek = 0;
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
    const genis = w > h * 0.8, uz = genis ? 2.9 : Math.max(4.25, 2.2 / kamera.aspect); // alçak kutuda bele kadar
    kamera.position.set(0, genis ? 1.45 : 1.15, -uz); kamera.lookAt(0, genis ? 1.35 : 0.93, 0);
    if (tut === null) don += 0.004;
    if (kisi) { kisi.g.rotation.y = Math.sin(don) * 0.9; kisi.poz(t / 1000, 'ayakta', 0, 0, 0); }
    cizici.render(sahne, kamera);
  };
  return {
    goster() {
      if (!cizici) { kur(); dongu(0); }
      const yeni = simdiki(); if (yeni === kod && kisi) return;
      kod = yeni; const bu = ++istek;
      insanYap(gorunumTipi(kod), false).then((i) => { if (!i || bu !== istek || !cizici) return; kisi?.g.removeFromParent(); kisi = i; sahne.add(i.g); });
    },
    don: (y) => { don += y; },
    kapat() { if (!cizici) return; istek++; cancelAnimationFrame(kare); cizici.dispose(); cizici.forceContextLoss(); cizici = null; kisi = null; kod = ''; kutu.replaceChildren(); },
  };
}
