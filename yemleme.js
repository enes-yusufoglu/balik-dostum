// Yemleme: kova, nişan halkası (basılı tuttukça uzar), dip torbası, balık doğrama, yıkama ve kaptanın mera yorumları.
import * as THREE from 'three';
import { KOVA, TURLER } from './turler.js';
import { genislik, kamarada, tekneIci } from './tekne.js';
import { ayar } from './ayar.js';
import { simge } from './simge.js';

const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const DOLU = 16;
const YOL = { avuc: ['Avuçla', 1, 8, 'en çok 8 m'], kepce: ['Kepçeyle', 2, 12, 'en çok 12 m'], torba: ['Dip torbası', 3, 0, 'dibe iner, yem orada dağılır'] };
const RESIM = { ekmek: 'hamur', avuc: 'kova', torba: 'canta', dogra: 'balik', yika: 'simit' };
const INER = { hamur: 0.45, yengec: 0.25, karides: 0.12, sardalya: 0.1, ekmek: 0.015 };

export function yemlemeKur({ izin, yemlik = () => null, sahne, dunya, balik, kir, paylas = () => {}, kutu, bildir, bosMu, S, titret, konum, mera, bakisYonu, dipDerin, akisHizi, dalga, kolay }) {
  let hak = DOLU, tur = 'yengec', yol = 'avuc', acik = false, sure = 0, html = '', basim = null, torba = null;
  const halka = new THREE.Group();
  const cizgi = (r1, r2, op) => new THREE.Mesh(new THREE.RingGeometry(r1, r2, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: op, depthTest: false, side: THREE.DoubleSide }));
  halka.add(cizgi(0.93, 1, 0.95), cizgi(0, 0.93, 0.16), cizgi(0, 0.07, 0.9)); halka.renderOrder = 5; halka.visible = false; sahne.add(halka);
  const ip = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1, 6).translate(0, -0.5, 0), new THREE.MeshStandardMaterial({ color: 0xe8e0c8, roughness: 0.9 }));
  ip.visible = false; dunya.tekne.add(ip);

  // odadaki öbür oyuncuların yemi aynı suya düşer, torbaları aynı dibe iner
  const digerTorba = new Map();
  function disaridan(kim, y) {
    const n = (v, a, b) => sinirla(Number.isFinite(v) ? v : 0, a, b);
    if (y.ne === 'torbaAl') { balik.torbaAl(digerTorba.get(kim)); digerTorba.delete(kim); return; }
    if (!Object.hasOwn(KOVA, y.tur)) return;
    const x = n(y.x, -20, 20), z = n(y.z, -25, 25);
    if (y.ne === 'at') balik.yemAt({ x: n(y.el?.[0], -4, 4), y: 1.25, z: n(y.el?.[1], -12, 10) }, x, z, y.tur, n(y.miktar, 0.1, 3));
    if (y.ne === 'torba') { balik.torbaAl(digerTorba.get(kim)); const t = balik.torbaIndir(x, z, y.tur, 3); if (y.kalan != null) { t.kalan = n(y.kalan, 0, 3); t.derin = n(y.derin, 0, 100); } digerTorba.set(kim, t); }
  }

  const torbalar = () => [...(torba ? [['k', torba]] : []), ...digerTorba].filter(([, t]) => t.kalan > 0).map(([kim, t]) => [kim, { ne: 'torba', x: t.x, z: t.z, tur: t.tur, kalan: t.kalan, derin: t.derin }]);
  const torbaKaldir = (m) => { if (!torba) return; balik.torbaAl(torba); torba = null; paylas({ ne: 'torbaAl' }); ip.visible = false; if (m) bildir(m, 3.5); };
  function torbaKoy() {
    const yan = Math.sign(konum.x) || 1, z = sinirla(konum.z, -2.5, 6), x = yan * (genislik(z) + 0.18);
    torba = balik.torbaIndir(x, z, tur, 3); torba.yan = yan; paylas({ ne: 'torba', x, z, tur });
    ip.position.set(yan * (genislik(z) + 0.02), 0.66, z); ip.rotation.z = yan * 0.12; ip.scale.y = 0.75; ip.visible = true;
    S.sicrama(0.25); titret([0.2, 0.3, 0.1]);
    bildir(`${KOVA[tur].ad} torbası dibe iniyor (${dipDerin(x, z).toFixed(0)} m). Olta da bu yanda olsun.`, 4);
  }
  const secenekler = () => [
    ...Object.entries(KOVA).map(([k, m]) => ['tur', k, m.ad, Object.keys(mera().balik).filter((id) => m.ceker[id] >= 0.5).map((id) => TURLER[id].ad).join(', ') || 'burada seveni az']),
    ...Object.entries(YOL).map(([k, [ad, bedel, , not]]) => ['yol', k, k === 'torba' && torba ? 'Torbayı topla' : ad, k === 'torba' && torba ? 'boşalan torba kendiliğinden toplanır' : `${bedel} avuç · ${not}`]),
    ['is', 'dogra', 'Balık doğra', yemlik() ? `${yemlik().ad} · ${yemlik().avuc} avuç (kasanda ${yemlik().adet} yemlik balık)` : 'kasanda ufak ya da bayat balık yok'],
    ['is', 'yika', 'Güverteyi yıka', kir.kirlilik() > 6 ? 'bir kova deniz suyu, çevreni temizler' : 'güverte temiz'],
  ];
  let imlec = 0;
  function sec(i) {
    const [tip, k] = secenekler()[i]; imlec = i;
    if (tip === 'tur') { tur = k; S.secim(); }
    else if (tip === 'is') { acik = false; k === 'dogra' ? dogra() : yika(); }
    else if (k !== 'torba') { yol = k; acik = false; S.secim(); bildir(`${KOVA[tur].ad} elinde. Basılı tut: halka uzar, bırakınca atarsın.`, 4); }
    else {
      acik = false;
      if (torba) torbaKaldir('Dip torbasını topladın.');
      else if (hak < 3) bildir('Torbayı dolduracak yem kalmadı.', 3);
      else { hak -= 3; torbaKoy(); }
    }
  }
  function dogra() {
    const y = yemlik(); if (!y) return bildir('Doğrayacak ufak balık yok.', 2.5);
    if (hak >= DOLU) return bildir('Kova dolu.', 2.5);
    y.al(); dograndi(y.avuc); bildir(`${y.ad} doğrandı: ${y.avuc} avuç yem oldu.`, 3);
  }
  function dograndi(avuc) {
    hak = Math.min(DOLU, hak + avuc); tur = 'sardalya';
    const x = konum.x * 0.75, z = konum.z;
    for (let i = 0; i < 4; i++) kir.kan(x, z, 0.13); kir.pul(x, z, 16, 0.4); for (let i = 0; i < 5; i++) kir.kirinti(x + (Math.random() - 0.5) * 0.5, z + (Math.random() - 0.5) * 0.5, 'sardalya');
    S.guverte(); titret([0.4, 0.2, 0.08], [0.4, 0.2, 0.08, 0.25]);
  }
  function yika() {
    const n = kir.yika(konum.x * 0.85, konum.z, 2);
    S.sicrama(0.6); titret([0.3, 0.5, 0.25]); bildir(n ? 'Güverteyi yıkadın.' : 'Güverte ıslandı.', 2);
  }
  function ciz() {
    kutu.hidden = !acik; if (!acik) return;
    const BASLIK = { tur: 'Kovadaki yem', yol: 'Nasıl atılsın', is: 'Güvertede' }; let son = '';
    const h = `<div id="kovaBas">Kova <span>${hak}/${DOLU}</span><div class="cubuk"><i style="width:${hak / DOLU * 100}%"></i></div><button data-kapat>Kapat</button></div>` + secenekler().map(([tip, k, ad, not], i) => {
      const bas = tip === son ? '' : `<h4>${BASLIK[son = tip]}</h4>`, sec = (tip === 'tur' && k === tur) || (tip === 'yol' && k === yol);
      return `${bas}<button data-i="${i}" class="${tip}${sec ? ' sec' : ''}${i === imlec ? ' secili' : ''}">${simge(RESIM[k] ?? k)}<span>${ad}</span><small>${not}</small></button>`;
    }).join('');
    if (h !== html) { kutu.innerHTML = html = h; kutu.querySelector('.secili')?.scrollIntoView({ block: 'nearest' }); }
  }
  kutu.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; b.blur(); if (b.dataset.kapat != null) acik = false; else { sure = 12; sec(+b.dataset.i); } ciz(); });
  kutu.addEventListener('scroll', () => { sure = 12; });

  const el = () => { const f = bakisYonu(); return { x: konum.x + f.x * 0.3 - f.z * 0.25, y: 1.25, z: konum.z + f.z * 0.3 + f.x * 0.25 }; };
  const menzil = (t) => 1 + (YOL[yol][2] - 1) * sinirla((t - 0.25) / 1.6, 0, 1);
  function firlat(m) {
    const f = bakisYonu(), x = konum.x + f.x * m, z = konum.z + f.z * m, bedel = Math.min(hak, YOL[yol][1]), ic = tekneIci(x, z);
    hak -= bedel; const e = el(); balik.yemAt(e, x, z, tur, bedel); paylas({ ne: 'at', el: [e.x, e.z], x, z, tur, miktar: bedel });
    S.savurma(0.1 + m / 40); titret([0.25, 0.6, 0.12]);
    const d = dipDerin(x, z), kayma = akisHizi() * 0.7 * d / INER[tur];
    if (ic) bildir('Yem teknenin içine gitti! Halka denize düşünce bırak.', 3.5);
    else if (tur === 'ekmek') bildir('Ekmek bir dakika kadar yüzer, sonra ağır ağır batar: kefal, melanur, zargana toplar.', 3.5);
    else if (kayma > 10) bildir(`Kaptan: ${d.toFixed(0)} metrede bu yem ${kayma.toFixed(0)} m ileriye düşer. Dibi yemlemek için dip torbası indir.`, 5.5);
    else bildir(`${bedel < 2 && d / INER[tur] > 60 ? 'Az yem: çoğunu inerken ufaklar yer. ' : ''}${KOVA[tur].ad} dibe ${Math.round(d / INER[tur])} saniyede iner${kayma > 3 ? `, akıntı ${kayma.toFixed(0)} m sürükler` : ''}.`, 3.5);
  }

  // ---- kaptan meraya bakar: aşamaları ve yanlış giden şeyi söyler ----
  let kaptanT = 4, sus = 0, sonYer = null, gorulen = 0, bosSure = 0;
  function kaptan(dt, x, z, suda) {
    sus -= dt; if ((kaptanT -= dt) > 0) return; kaptanT = 1;
    const { yer, say } = balik.durum(x, z), top = say[1] + say[2] + say[3] + say[4];
    if (yer !== sonYer) { sonYer = yer; gorulen = yer?.taban ? 2 : 0; }
    const soyle = (m, bek = 30) => { if (sus > 0 || !bosMu() || !izin.sor(m)) return false; izin.soylendi(m); bildir('Kaptan: ' + m, 5.5); sus = bek; return true; };
    const adlar = (a) => [...new Set(balik.liste.filter((f) => (f.obek?.asama ?? 1) === a && Math.hypot(f.x - x, f.z - z) < 12).map((f) => f.ad))].join(', ');
    if (yer) {
      if (say[4] && gorulen < 4 && yer.puan >= 3) { if (soyle('Bulucuda iri bir iz var, kalamana ve kösteğine bak!')) gorulen = 4; }
      else if (say[3] && gorulen < 3 && yer.puan >= 2.3) { if (soyle(`Dibe ${adlar(3).toLocaleLowerCase('tr')} oturdu. Yemi dipte tut, acele etme.`)) gorulen = 3; }
      else if (say[2] > 2 && gorulen < 2) { if (soyle(`${adlar(2)} sürüsü geldi. Sabret, irisi bunların arkasından gelir.`)) gorulen = 2; }
      else if (say[1] > 2 && gorulen < 1) { if (soyle('Kıpırtı başladı, ufaklar yeme geldi. Yemi kesme.')) gorulen = 1; }
      else if (yer.koku > 1.5) soyle('Çok yemledin, balık doyar. Biraz bekle.', 60);
      else if (yer.koku < 0.12 && yer.puan > 0.5 && !yer.taban) soyle('Yemin kokusu bitti, tazelemezsen balık dağılır.', 60);
    }
    bosSure = suda && !top && !(yer?.koku > 0.12) ? bosSure + 1 : 0;
    if (bosSure > 25 && soyle('Burada balık yok. Yemle de toplansın, ya da bulucuya bakıp yer değiştir.', 70)) bosSure = 0;
  }

  // g.yemle: tuşa basıldı, g.yemleTut: basılı duruyor. Kısa basış kovayı açar, basılı tutmak nişan alır.
  function guncelle(dt, g, { olur, iptal, x, z, suda, hiz, ok }) {
    if (acik) {
      const n = secenekler().length, yon = (g.yan || 0) - (g.ust || 0);
      if (yon) { imlec = (imlec + Math.sign(yon) + n) % n; sure = 12; S.secim(); }
      if (g.onay || g.yemle) { sec(imlec); if (acik) { sure = 12; imlec = secenekler().findIndex(([, k]) => k === yol); } g.yemle = false; }
      else if (iptal || g.dumen || !olur || (sure -= dt) < 0) acik = false;
      Object.assign(g, { onay: false, dumen: false, ust: 0, yan: 0, kalama: 0, tel: 0, yukari: 0 });
      basim = null;
    } else if (g.yemle && olur) basim = 0;
    halka.visible = false;
    if (basim != null) {
      if (iptal || !olur || g.dumen) { basim = null; if (g.dumen) g.dumen = false; }
      else if (!g.yemleTut) {
        const t = basim; basim = null;
        if (t < 0.25) { acik = true; sure = 12; imlec = secenekler().findIndex(([, k]) => k === tur); S.secim(); }
        else if (yol !== 'torba' && hak) firlat(menzil(t));
      } else if ((basim += dt) >= 0.25) {
        if (!hak || kamarada(konum.x, konum.z)) { bildir(hak ? 'Kamaradan yem atılmaz, güverteye çık.' : 'Kovan boş: iskelede yemciden doldur ya da ufak balık doğra.', 4); basim = null; }
        else {
          const m = menzil(basim), f = bakisYonu(), hx = konum.x + f.x * m, hz = konum.z + f.z * m, ic = tekneIci(hx, hz), r = 0.3 + m * 0.075;
          halka.visible = true; halka.position.set(hx, ic ? 0.3 : dalga(hx, hz) + 0.05, hz); halka.scale.setScalar(r);
          for (const n of halka.children) n.material.color.set(ic ? 0xff5a4a : 0xffd166);
        }
      }
    }
    if (torba) {
      if (Math.abs(hiz) > 0.4) torbaKaldir('Tekne yürüyünce dip torbasını topladık.');
      else if (torba.kalan <= 0) torbaKaldir('Dip torbası boşaldı, yukarı aldık.');
    }
    if (ok) kaptan(dt, x, z, suda);
    ciz();
  }
  return {
    guncelle, ciz, disaridan, torbalar, kapat() { acik = false; ciz(); },
    get acik() { return acik; }, get hak() { return hak; }, geriYukle(h) { hak = Math.max(0, Math.min(DOLU, Math.round(h) || 0)); }, dograndi, get yer() { return DOLU - hak; }, get nisan() { return basim != null && basim > 0.25; }, get torba() { return torba; }, 
    ozet: () => `Kova ${hak}/${DOLU}${torba ? ` · torba dipte %${Math.round(torba.kalan / torba.miktar * 100)}` : ''}`,
    ekle(n) { hak = Math.min(DOLU, hak + n); }, doldur() { hak = DOLU; torbaKaldir(); sonYer = null; gorulen = 0; },
    mera() { torbaKaldir(); digerTorba.clear(); sonYer = null; gorulen = 0; bosSure = 0; basim = null; acik = false; },
  };
}
