// Yemleme: kova, nişan halkası (basılı tuttukça uzar), dip torbası, balık doğrama, yıkama ve kaptanın mera yorumları.
import * as THREE from 'three';
import { KOVA, TURLER } from './turler.js';
import { KIC, genislik, kamarada, tekneIci } from './tekne.js';
import { ayar } from './ayar.js';
import { para, KOVA_DOLU } from './para.js';
import { simge } from './simge.js';
import { batis, yemDagil } from './balik.js';

const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
// kova gerçek ölçüde: bir avuç 125 gram, dolu kova 3 kilo. Her yem kendi bölmesinde durur
const DOLU = KOVA_DOLU, KG = 0.125;
export const kovaKg = (n) => (n * KG).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' kg';
const YOL = { avuc: ['Avuçla', 1, 8, 'en çok 8 m'], kepce: ['Kepçeyle', 3, 12, 'en çok 12 m'], torba: ['Dip torbası', 4, 0, 'dibe iner, yem orada ağır ağır dökülür'], file: ['Yüzey filesi', 4, 0, 'bordadan sarkar, 8 dakika iz bırakır'] };
const MIKTAR = { avuc: [0.25, 0.5, 1, 2, 3], kepce: [1, 2, 3, 4, 6], torba: [2, 3, 4], file: [2, 3, 4] }; // kaç avuç: her usulde seçilir
const AGIR = { hamur: 1.1, yengec: 1.05, karides: 0.85, sardalya: 0.95, ekmek: 0.65 }; // aynı kolla ne kadar uzağa gider: hafif yem yakına düşer
const miktarAd = (n) => (n === 0.25 ? '3-5 tane' : n === 0.5 ? 'yarım avuç' : n * KG * 1000 + ' g');
const sureYaz = (s) => { if (s < 90) return Math.round(s) + ' sn'; const o = Math.round(s / 10) * 10, k = o % 60; return `${Math.floor(o / 60)} dk${k ? ` ${k} sn` : ''}`; };
const asilir = (k) => k === 'torba' || k === 'file';
const YEM_RENK = { hamur: 0xd8b070, yengec: 0x9a4f2c, karides: 0xe39a78, sardalya: 0xb9c4cc, ekmek: 0xe6d3a4 };
const RESIM = { ekmek: 'hamur', avuc: 'kova', torba: 'canta', file: 'canta', dogra: 'balik', yika: 'simit' };

export function yemlemeKur({ izin, yemlik = () => null, sahne, dunya, balik, kir, suDok, paylas = () => {}, kutu, bildir, bosMu, S, titret, konum, mera, bakisYonu, kamera, dipDerin, akisHizi, dalga, kolay }) {
  const stokta = (k) => para.kova[k] ?? 0, say = () => Object.values(para.kova).reduce((t, n) => t + n, 0), koy = (k, n) => { n = Math.max(0, Math.min(Math.floor(n * 4) / 4, DOLU - say())); para.kovaDegis(k, n); return n; };
  const sakli = (() => { try { return JSON.parse(localStorage.getItem('balik-yemleme')) || {}; } catch { return {}; } })();
  let tur = Object.hasOwn(KOVA, sakli.tur) ? sakli.tur : 'yengec', yol = KOVA[tur].yol.includes(sakli.yol) ? sakli.yol : KOVA[tur].yol.includes('kepce') ? 'kepce' : KOVA[tur].yol[0];
  const mik = Object.fromEntries(Object.entries(MIKTAR).map(([k, l]) => [k, l.includes(sakli.mik?.[k]) ? sakli.mik[k] : YOL[k][1]]));
  const saklaYem = () => { try { localStorage.setItem('balik-yemleme', JSON.stringify({ tur, yol, mik })); } catch { /* gizli pencere */ } };
  let acik = false, sure = 0, html = '', basim = null, torba = null, sonAtis = null, savur = 0, dususler = [];
  // kepçe elde: nişan alırken geriye gerilir, bırakınca öne savrulur; yem kepçe öne gelince çıkar
  const SAVUR = 0.42, CIKIS = 0.13, kep = new THREE.Group(), kepYem = new THREE.Group(), kepce = new THREE.Group(), avuc = new THREE.Group(), madeni = new THREE.MeshStandardMaterial({ color: 0xaeb8bd, roughness: 0.42, metalness: 0.55, side: THREE.DoubleSide }), yemMat = new THREE.MeshStandardMaterial({ roughness: 0.85 });
  { const tas = new THREE.Mesh(new THREE.SphereGeometry(0.062, 16, 8, 0, 6.2832, Math.PI / 2, Math.PI / 2), madeni), sap = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.24, 8).rotateX(Math.PI / 2).translate(0, 0, 0.18), new THREE.MeshStandardMaterial({ color: 0x7a5231, roughness: 0.7 }));
    const top = new THREE.DodecahedronGeometry(0.02, 0); for (let i = 0; i < 16; i++) { const n = new THREE.Mesh(top, yemMat), a = i * 2.4, r = Math.sqrt(i / 16) * 0.046; n.position.set(Math.cos(a) * r, 0.012 - r * 0.28, Math.sin(a) * r); n.rotation.set(i, i * 2, 0); kepYem.add(n); }
    kepce.add(tas, sap); kep.add(kepce, avuc, kepYem); kep.visible = false; sahne.add(kep);
    // avuç: el ayası çukur, dört parmak öne kıvrık, başparmak yanda; tek ağ, tek çizim
    const kap = (r, b, x, y, z, rx, ry) => new THREE.CapsuleGeometry(r, b, 3, 7).rotateX(Math.PI / 2).rotateX(rx).rotateY(ry).translate(x, y, z);
    const ten = new THREE.MeshStandardMaterial({ color: 0xc28a68, roughness: 0.75 }), koy = (g) => avuc.add(new THREE.Mesh(g, ten));
    koy(new THREE.SphereGeometry(0.046, 12, 8).scale(1, 0.42, 1.05).translate(0, -0.026, 0.012));
    for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 0.021, b = [0.03, 0.038, 0.036, 0.026][i]; koy(kap(0.0105, b, x, -0.014, -0.05, 0.42, 0)); koy(kap(0.0095, 0.02, x * 0.94, 0.006, -0.078 - (b - 0.026), 1.05, 0)); }
    koy(kap(0.012, 0.036, 0.05, -0.008, -0.004, 0.3, -0.5)); koy(new THREE.CylinderGeometry(0.027, 0.036, 0.2, 10).rotateX(Math.PI / 2).translate(0, -0.03, 0.14)); }
  const kepV = new THREE.Vector3(), kepE = new THREE.Euler(), kepQ = new THREE.Quaternion();
  function kepceCiz(dt) {
    const gerili = basim != null && basim > 0.25; if (savur > 0) savur = Math.max(0, savur - dt);
    kep.visible = !!kamera && !asilir(yol) && (gerili || savur > 0); if (!kep.visible) return;
    kepce.visible = yol === 'kepce'; avuc.visible = !kepce.visible; kepYem.scale.setScalar(kepce.visible ? 1 : 0.72); kepYem.children.forEach((n, i) => { n.visible = kepce.visible || i < 4 + mik.avuc * 6; });
    const g = gerili ? sinirla((basim - 0.25) / 1.6, 0, 1) : 0, t = 1 - savur / SAVUR, ileri = gerili ? -g : Math.sin(Math.min(1, t * 1.6) * Math.PI / 2) * 1.5 - 0.6, in_ = !gerili && t > 0.65 ? (t - 0.65) / 0.35 : 0;
    kepYem.visible = gerili || savur > SAVUR - CIKIS; if (gerili) yemMat.color.set(YEM_RENK[tur]);
    kepV.set(-Math.min(0.24, 0.29 / kamera.projectionMatrix.elements[0]) + ileri * 0.03, -0.25 + Math.max(0, ileri) * 0.11 - in_ * 0.3, -0.5 - ileri * 0.13); kep.position.copy(kepV).applyQuaternion(kamera.quaternion).add(kamera.position);
    kep.quaternion.copy(kamera.quaternion).multiply(kepQ.setFromEuler(kepE.set(0.3 - ileri * 0.55, -0.25, 0)));
  }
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
    if (y.ne === 'at') balik.yemAt({ x: n(y.el?.[0], -4, 4), y: 1.25, z: n(y.el?.[1], -12, 10) }, x, z, y.tur, n(y.miktar, 0.1, 6));
    if (y.ne === 'torba') { balik.torbaAl(digerTorba.get(kim)); const t = balik.torbaIndir(x, z, y.tur, n(y.dolu ?? 3, 1, 4), n(y.asili, 0, 3)); if (y.kalan != null) { t.kalan = n(y.kalan, 0, 4); t.derin = n(y.derin, 0, 100); } digerTorba.set(kim, t); }
  }

  const torbalar = () => [...(torba ? [['k', torba]] : []), ...digerTorba].filter(([, t]) => t.kalan > 0).map(([kim, t]) => [kim, { ne: 'torba', x: t.x, z: t.z, tur: t.tur, dolu: t.miktar, asili: t.asili, kalan: t.kalan, derin: t.derin }]);
  const torbaKaldir = (m) => { if (!torba) return; balik.torbaAl(torba); const geri = koy(torba.tur, torba.kalan * balik.torbaKalite(torba)); if (m && geri) m += ` ${kovaKg(geri)} işe yarar yem kovaya döndü.`; torba = null; paylas({ ne: 'torbaAl' }); ip.visible = false; if (m) bildir(m, 3.5); };
  function torbaKoy(dolu, file) {
    const yan = Math.sign(konum.x) || 1, z = sinirla(konum.z, -2.5, KIC - 1), x = yan * (genislik(z) + 0.18);
    torba = balik.torbaIndir(x, z, tur, dolu, file ? 1.3 : 0); torba.yan = yan; paylas({ ne: 'torba', x, z, tur, dolu, asili: torba.asili });
    ip.position.set(yan * (genislik(z) + 0.02), 0.66, z); ip.rotation.z = yan * 0.12; ip.scale.y = 0.75; ip.visible = true;
    S.sicrama(0.25); titret([0.2, 0.3, 0.1]);
    bildir(file ? 'File suda. Kopan parçalar akıntıyla iz bırakır, oltayı o yana ver.' : `${KOVA[tur].ad} torbası dibe iniyor (${dipDerin(x, z).toFixed(0)} m). Olta da bu yanda olsun.`, 4);
  }
  const secenekler = () => [
    ...Object.entries(KOVA).map(([k, m]) => ['tur', k, `${m.ad} · ${stokta(k) ? kovaKg(stokta(k)) : 'bitti'}`, (k === 'ekmek' ? 'önce yüzer, ' : '') + `dibe ${sureYaz(batis(k, dipDerin(konum.x, konum.z)).sure)} · ` + (Object.keys(mera().balik).filter((id) => m.ceker[id] >= 0.5).map((id) => TURLER[id].ad).join(', ') || 'burada seveni az')]),
    ...KOVA[tur].yol.map((k, i) => { const [ad, , , not] = YOL[k], bedel = mik[k], al = torba && asilir(k); return ['yol', k, al ? (torba.asili ? 'Fileyi topla' : 'Torbayı topla') : ad, al ? 'boşalınca kendiliğinden toplanır' : `${i ? '' : 'en doğrusu · '}${miktarAd(bedel)} · ${not}`]; }),
    ['is', 'dogra', 'Balık doğra', yemlik() ? `${yemlik().ad} · ${yemlik().avuc * 125} gram (kasanda ${yemlik().adet} yemlik balık)` : 'kasanda ufak ya da bayat balık yok'],
    ['is', 'yika', 'Güverteyi yıka', kir.kirlilik() > 6 ? 'bir kova deniz suyu, çevreni temizler' : 'güverte temiz'],
  ];
  let imlec = 0;
  const grupSira = (tip) => secenekler().map(([t], i) => (t === tip ? i : -1)).filter((i) => i >= 0);
  const evreye = (tip) => { const l = secenekler(); imlec = Math.max(0, l.findIndex(([t, k]) => t === tip && k === (tip === 'tur' ? tur : yol))); };
  function miktarDegis(y) {
    const [tip, k] = secenekler()[imlec], u = tip === 'yol' ? k : yol, l = MIKTAR[u]; if (torba && asilir(u)) return;
    mik[u] = l[sinirla(l.indexOf(mik[u]) + y, 0, l.length - 1)]; saklaYem(); S.secim();
  }
  function sec(i) {
    const [tip, k] = secenekler()[i]; imlec = i;
    if (tip === 'tur') { tur = k; if (!KOVA[k].yol.includes(yol)) yol = KOVA[k].yol[0]; saklaYem(); S.secim(); bildir(KOVA[k].not, 4.5); }
    else if (tip === 'is') { acik = false; k === 'dogra' ? dogra() : yika(); }
    else if (!asilir(k)) { yol = k; saklaYem(); acik = false; S.secim(); bildir(`${KOVA[tur].ad} elinde. Basılı tut: halka uzar, bırakınca atarsın.`, 4); }
    else {
      acik = false;
      if (torba) torbaKaldir(torba.asili ? 'Fileyi topladın.' : 'Dip torbasını topladın.');
      else if (stokta(tur) < 2) bildir(`${KOVA[tur].ad} yetmez, en az çeyrek kilo gerek.`, 3);
      else { const n = Math.min(mik[k], stokta(tur)); para.kovaDegis(tur, -n); torbaKoy(n, k === 'file'); }
    }
  }
  function dogra() {
    const y = yemlik(); if (!y) return bildir('Doğrayacak ufak balık yok.', 2.5);
    if (say() >= DOLU) return bildir('Kova dolu.', 2.5);
    y.al(); dograndi(y.avuc); bildir(`${y.ad} doğrandı, kovaya girdi.`, 3);
  }
  function dograndi(avuc) {
    koy(tur = 'sardalya', avuc); if (!KOVA[tur].yol.includes(yol)) yol = KOVA[tur].yol[0];
    const x = konum.x * 0.75, z = konum.z;
    for (let i = 0; i < 4; i++) kir.kan(x, z, 0.13); kir.pul(x, z, 16, 0.4); for (let i = 0; i < 5; i++) kir.kirinti(x + (Math.random() - 0.5) * 0.5, z + (Math.random() - 0.5) * 0.5, 'sardalya');
    S.guverte(); titret([0.4, 0.2, 0.08], [0.4, 0.2, 0.08, 0.25]);
  }
  function yika() {
    const n = kir.yika(konum.x * 0.85, konum.z, 2); suDok?.(konum.x * 0.85, konum.z);
    S.sicrama(0.6); titret([0.3, 0.5, 0.25]); bildir(n ? 'Güverteyi yıkadın.' : 'Güverte ıslandı.', 2);
  }
  function ciz() {
    kutu.hidden = !acik; if (!acik) return;
    const evre = secenekler()[imlec][0], u = evre === 'yol' ? secenekler()[imlec][1] : yol, BASLIK = { tur: '1 · Kovadaki yem', yol: `2 · Nasıl ve ne kadar atılsın <span class="mik"><button data-mik="-1" aria-label="azalt">−</button><b>${miktarAd(mik[u])}</b><button data-mik="1" aria-label="artır">+</button></span>`, is: 'Güvertede' }; let son = '';
    const h = `<div id="kovaBas">Kova <span>${kovaKg(say())}</span><div class="cubuk"><i style="width:${say() / DOLU * 100}%"></i></div><button data-kapat>Kapat</button></div>` + secenekler().map(([tip, k, ad, not], i) => {
      const bas = tip === son ? '' : `<h4 class="${tip === evre ? 'bu' : ''}">${BASLIK[son = tip]}</h4>`, sec = (tip === 'tur' && k === tur) || (tip === 'yol' && k === yol);
      return `${bas}<button data-i="${i}" class="${tip}${sec ? ' sec' : ''}${i === imlec ? ' secili' : ''}">${simge(RESIM[k] ?? k)}<span>${ad}</span><small>${not}</small></button>`;
    }).join('') + `<h4 class="tarif"${document.body.matches('.dokun:not(.kolda)') ? ' hidden' : ''}>${evre === 'yol' ? 'Sağ sol: usul · yukarı aşağı: miktar · ✕ hazır · ○ yeme dön' : 'Sağ sol: yem · ✕ seç, miktara geç · ○ kapat'}</h4>`;
    if (h !== html) { kutu.innerHTML = html = h; kutu.querySelector('.secili')?.scrollIntoView({ block: 'nearest' }); }
  }
  kutu.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; b.blur(); if (b.dataset.kapat != null) acik = false; else if (b.dataset.mik) { sure = 40; miktarDegis(+b.dataset.mik); } else { sure = 40; const t = secenekler()[+b.dataset.i][0]; sec(+b.dataset.i); if (acik && t === 'tur') evreye('yol'); } ciz(); });
  kutu.addEventListener('scroll', () => { sure = 40; });

  const el = () => { const f = bakisYonu(); return { x: konum.x + f.x * 0.35 + f.z * 0.25, y: 1.25, z: konum.z + f.z * 0.35 - f.x * 0.25 }; }; // sol el: sağda olta var
  const enUzak = () => YOL[yol][2] * AGIR[tur] * (1 - 0.03 * Math.min(stokta(tur), mik[yol])); // dolu kepçe ağırdır, biraz yakına düşer
  const menzil = (t) => 1 + (enUzak() - 1) * sinirla((t - 0.25) / 1.6, 0, 1) ** 0.85;
  function firlat(m) {
    const f = bakisYonu(), x = konum.x + f.x * m, z = konum.z + f.z * m, bedel = Math.min(stokta(tur), mik[yol]), ic = tekneIci(x, z);
    para.kovaDegis(tur, -bedel); const e = el(); sonAtis = balik.yemAt(e, x, z, tur, bedel, CIKIS); savur = SAVUR; paylas({ ne: 'at', el: [e.x, e.z], x, z, tur, miktar: bedel });
    S.savurma(0.1 + m / 40); if (!ic) for (let i = 0; i < 3; i++) dususler.push([CIKIS + 0.5 + m * 0.055 + i * 0.09, (0.05 + bedel * 0.025) * (1 - i * 0.25)]); // taneler suya ardı ardına çarpar
    titret([0.25, 0.6, 0.12]);
    const d = dipDerin(x, z), sn = batis(tur, d).sure, kayma = akisHizi() * 0.7 * sn;
    if (ic) bildir('Yem teknenin içine gitti! Halka denize düşünce bırak.', 3.5);
    else if (tur === 'ekmek') bildir('Ekmek bir dakika kadar yüzer, sonra ağır ağır batar: kefal, melanur, zargana toplar.', 3.5);
    else if (kayma > 10) bildir(`Kaptan: ${d.toFixed(0)} metrede bu yem ${kayma.toFixed(0)} m ileriye düşer. Dibi yemlemek için dip torbası indir.`, 5.5);
    else bildir(`${KOVA[tur].ad} dibe ${sureYaz(sn)} içinde iner${kayma > 3 ? `, akıntı ${kayma.toFixed(0)} m sürükler` : ''}.`, 3.5);
  }

  // son atılan yem ve torba şu an nerede, ne kadarı duruyor
  function sudaki() {
    const l = [], y = sonAtis?.yem, gr = (n) => Math.max(5, Math.round(n * KG * 200) * 5) + ' g';
    if (y && y.bitti) sonAtis = null;
    else if (y) { const d = dipDerin(y.x, y.z); l.push([y.tur, KOVA[y.tur].ad, `${gr(y.kalan)} · ${y.dipte ? 'dipte' : y.derin < 0.8 ? 'yüzüyor' : `${Math.round(y.derin)} / ${Math.round(d)} m`}${y.yiyen ? ' · yeniyor' : ''}`]); }
    if (torba) l.push([torba.tur, torba.asili ? 'File' : 'Torba', `%${Math.round(torba.kalan / torba.miktar * 100)} · koku %${Math.round(balik.torbaKalite(torba) * 100)}`]);
    return l;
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
      else if (balik.durum(x, z).tok > 0.62 && top > 3) soyle('Balığın karnı doydu, artık nazlanır. Yemi kes, biraz bekle.', 90);
      else if (yer.koku < 0.12 && yer.puan > 0.5 && !yer.taban) soyle('Yemin kokusu bitti, tazelemezsen balık dağılır.', 60);
    }
    bosSure = suda && !top && !(yer?.koku > 0.12) ? bosSure + 1 : 0;
    if (bosSure > 25 && soyle('Burada balık yok. Yemle de toplansın, ya da bulucuya bakıp yer değiştir.', 70)) bosSure = 0;
  }

  // g.yemle: tuşa basıldı, g.yemleTut: basılı duruyor. Kısa basış kovayı açar, basılı tutmak nişan alır.
  function guncelle(dt, g, { olur, iptal, x, z, suda, hiz, ok }) {
    if (dususler.length) dususler = dususler.filter((d) => { if ((d[0] -= dt) > 0) return true; S.sicrama(d[1]); return false; });
    if (acik) {
      // adım adım: önce yem (✕), sonra usul ve miktar (✕). Yön tuşu bir sonraki adıma geçirmez; ○ bir adım geri döner
      const evre = secenekler()[imlec][0];
      if (g.yan) { const l = grupSira(evre); imlec = l[(l.indexOf(imlec) + Math.sign(g.yan) + l.length) % l.length]; sure = 40; S.secim(); }
      if (g.ust) { sure = 40; if (evre === 'yol') miktarDegis(Math.sign(g.ust)); else { if (evre === 'is') evreye('tur'); else imlec = grupSira('is')[0]; S.secim(); } }
      if (g.onay || g.yemle) { sec(imlec); if (acik) { sure = 40; if (evre === 'tur') evreye('yol'); } g.yemle = false; }
      else if (g.dumen && evre === 'yol') { sure = 40; evreye('tur'); S.secim(); }
      else if (iptal || g.dumen || !olur || (sure -= dt) < 0) acik = false;
      Object.assign(g, { onay: false, dumen: false, ust: 0, yan: 0, kalama: 0, tel: 0, yukari: 0 });
      basim = null;
    } else if (g.yemle && olur) basim = 0;
    halka.visible = false;
    if (basim != null) {
      if (iptal || !olur || g.dumen) { basim = null; if (g.dumen) g.dumen = false; }
      else if (!g.yemleTut) {
        const t = basim; basim = null;
        if (t < 0.25) { acik = true; sure = 40; evreye('tur'); S.secim(); }
        else if (!asilir(yol) && stokta(tur)) firlat(menzil(t));
      } else if ((basim += dt) >= 0.25) {
        if (!stokta(tur) || konum.kat || kamarada(konum.x, konum.z)) { bildir(stokta(tur) ? (konum.kat ? (konum.kat < 0 ? 'Alt kattan yem atılmaz, güverteye çık.' : 'Üst kattan yem atılmaz, güverteye in.') : 'Kamaradan yem atılmaz, güverteye çık.') : say() ? `${KOVA[tur].ad} bitti. Kovadan başka yem seç.` : 'Kovan boş: iskelede yemciden doldur ya da ufak balık doğra.', 4); basim = null; }
        else {
          const m = menzil(basim), f = bakisYonu(), hx = konum.x + f.x * m, hz = konum.z + f.z * m, ic = tekneIci(hx, hz), r = yemDagil(tur, m) * 1.1, uzun = tur === 'hamur' ? 1 : 1.6, dar = tur === 'hamur' ? 1 : 0.85; // halka yemin gerçekten serpileceği yeri gösterir
          halka.visible = true; halka.position.set(hx, ic ? 0.3 : dalga(hx, hz) + 0.05, hz); halka.rotation.y = Math.atan2(f.x, f.z); halka.scale.set(r * dar, r, r * uzun);
          for (const n of halka.children) n.material.color.set(ic ? 0xff5a4a : 0xffd166);
        }
      }
    }
    if (torba) {
      if (Math.abs(hiz) > 0.4) torbaKaldir('Tekne yürüyünce suda asılı yemi topladık.');
      else if (torba.kalan <= 0) torbaKaldir(torba.asili ? 'File boşaldı, yukarı aldık.' : 'Dip torbası boşaldı, yukarı aldık.');
    }
    if (ok) kaptan(dt, x, z, suda);
    ciz();
  }
  return {
    guncelle, ciz, kepceCiz, disaridan, torbalar, sudaki, kapat() { acik = false; ciz(); },
    get acik() { return acik; }, get hak() { return say(); }, dolu: DOLU, dograndi, get yer() { return DOLU - say(); }, get nisan() { return basim != null && basim > 0.25; }, get torba() { return torba; }, 
    ozet: () => `Kova ${kovaKg(say())}${torba ? ` · ${torba.asili ? 'file suda' : 'torba dipte'} %${Math.round(torba.kalan / torba.miktar * 100)}` : ''}`,
    ekle(n, k = 'yengec') { return koy(k, n); }, doldur() { torbaKaldir(); sonYer = null; gorulen = 0; },
    mera() { torbaKaldir(); digerTorba.clear(); sonYer = null; gorulen = 0; bosSure = 0; basim = null; acik = false; sonAtis = null; },
  };
}
