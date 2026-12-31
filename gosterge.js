// Ekrandaki göstergeye basınca açılan küçük açıklama ve "yol göster" oku.
// Uyarının işi başka yerdeyse (çanta, yem kutusu, buzdolabı) oyuncuya oraya giden yolu gösterir.
import * as THREE from 'three';
import { para, tl, tamAd } from './para.js';
import { kesir, havaSimge, okResim } from './denizhava.js';
import { saatYaz, DOGUS, BATIS } from './saat.js';

const el = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
const stil = document.createElement('style');
stil.textContent = `#gosPen{position:fixed;z-index:12;box-sizing:border-box;width:264px;max-width:calc(100vw - 20px);padding:12px 14px;border-radius:11px;background:#0c1423f2;box-shadow:0 8px 26px #0009;color:#dbe7ec;font:500 13px/1.45 system-ui;text-shadow:none;pointer-events:auto} #gosPen[hidden]{display:none}
#gosPen *{text-shadow:none} #gosPen h5{margin:0 0 4px;font:600 15px system-ui;color:#fff} #gosPen p{margin:0} #gosPen .uy{margin-top:7px;padding:6px 9px;border-radius:7px;background:#ffb84a24;color:#ffd38a} #gosPen .dg{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px} #gosPen .dg:empty{display:none}
#gosPen button{all:unset;box-sizing:border-box;padding:7px 12px;border-radius:8px;background:#ffffff1c;font:600 13px system-ui;color:#fff;cursor:pointer} #gosPen button:first-child{background:#f0874f;color:#1b1503} #gosPen button:focus-visible{outline:2px solid #fff} body.dokun #gosPen button{padding:10px 14px}
.dikkat{display:inline-flex;align-items:center;gap:4px;height:17px;padding:0 6px;border-radius:9px;background:#ffb03a;color:#1d1200!important;font:700 11.5px system-ui;animation:dikkat 1.1s ease-in-out infinite} .dikkat.gor{animation:none;opacity:.85} @keyframes dikkat{50%{opacity:.28;transform:scale(.9)}}
#yolHap{display:flex;align-items:center;gap:8px;width:max-content;margin:8px auto 0;padding:6px 12px 6px 10px;border-radius:9px;background:#0c1423d9;color:#ffe08a;font:600 14px system-ui;font-variant-numeric:tabular-nums;pointer-events:auto;cursor:pointer} #yolHap[hidden]{display:none} body.dokun #yolHap{margin-left:0;font-size:13px;padding:5px 10px 5px 8px} #yolHap svg{transition:transform .12s linear}`;
document.head.append(stil);

const HAVA = { yagmur: ['Yağmurlu', 'Yağmurda vuruş biraz artar. Güverte ıslanır, su kendiliğinden tahliye olur.'], bulut: ['Bulutlu', 'Bulut güneşi kesti, kararırsa yağmur gelebilir.'], ay: ['Açık gece', 'Gece levrek, karagöz ve lüfer cesurlaşır.'], gunes: ['Açık hava', 'Gökyüzü açık, yağmur görünmüyor.'] };
const RUZGAR = { İmbat: 'İmbat, gündüz denizden karaya esen serin rüzgârdır.', Günbatısı: 'Günbatısı, batıdan esen rüzgârdır.' };
const EKIP = { kamis: ['Kamışın yoruldu', 'Zorlarsan kırılır. Limana dönünce Nermin Abla tamir eder.'], makine: ['Makinen yoruldu', 'Frenin gücü düşer. Limana dönünce Nermin Abla tamir eder.'], yag: ['Makine yağsız kaldı', 'Yağsız makine çabuk aşınır. Limanda Nermin Abla yağlar.'], ip: ['İpin yıprandı', 'Büyük balıkta kopabilir. Limanda yeni ip sardır ya da çantandan başka ip seç.'], igne: ['İğnenin ucu köreldi', 'Balık zor takılır. Yem takarken yem kutunun başında yenisini bağla.'] };

// g: { konum, bakis, tekne, yer: { canta, kutu, dolap } → {x, z, y}, ac: { takim, kova, ayrinti }, cantada(), kutuda(), hazir() }
export function gostergeKur(g) {
  const pen = el('div', { id: 'gosPen', hidden: true }), hap = el('div', { id: 'yolHap', hidden: true, title: 'Kapat' });
  document.body.append(pen); document.getElementById('orta').append(hap);
  let D = null, bit = 0, hedef = null, ok3 = null, son = ''; const gorulen = new Set();
  const dug = (ad, f) => el('button', { textContent: ad, onclick: () => { kapat(); f(); } });
  const kapat = () => { pen.hidden = true; };
  const yol = (k) => dug({ canta: 'Çantama yol göster', kutu: 'Yem kutuma yol göster', dolap: 'Buzdolabına yol göster' }[k], () => yolGoster(k));
  const takim = () => (g.cantada() ? dug('Takımı değiştir', g.ac.takim) : yol('canta'));
  const TARIF = {
    saat: () => [`Oyun saati ${saatYaz(D.dh.saat)}`, `Güneş ${saatYaz(DOGUS)} gibi doğar, ${saatYaz(BATIS)} gibi batar. Balık en çok bu iki vakitte yer.`],
    hava: () => { const [a, b] = HAVA[havaSimge(D.dh)]; return [`${a}, ${Math.round(D.dh.hava)}°`, b]; },
    ruzgar: () => [`Rüzgâr ${Math.round(D.dh.ruzgar)} knot`, `${RUZGAR[D.dh.ruzgarAd] ?? ''} Ok estiği yönü gösterir. ${D.demir ? 'Demirde olduğun için tekne yerinde kalır.' : 'Demir atmazsan tekneyi sürükler.'}`],
    akinti: () => [`Akıntı ${kesir(D.dh.akinti)} knot`, 'Denizin altında suyun aktığı yön ve hız. Yemini o yöne taşır; hızlandıkça daha ağır kurşun ister.'],
    yem: () => (D.bos ? ['İğnen boş', 'Yemsiz iğneye balık gelmez.', '', D.kutuda ? null : yol('kutu')] : [`Takılı yem: ${D.yemAd}`, D.yemSay ? `Kutunda ${D.yemSay} tane var.` : 'Sahte yem, bitmez.', '', D.kutuda ? null : yol('kutu'), takim()]),
    kursun: () => [`Kurşun ${D.kursun} g`, 'Oltanı dibe indiren ağırlık. Derin suda ve sert akıntıda ağırı gerekir.', D.uygun ? '' : D.kursun < D.ideal ? `Buraya hafif kalıyor: akıntı yemini sürükler. ${D.ideal} g tak.` : `Buraya fazla ağır: küçük vuruşu hissetmezsin. ${D.ideal} g yeter.`, takim()],
    kova: () => { const l = para.liste, kg = para.toplamKg(), b = l.reduce((a, f) => (!a || f.kg > a.kg ? f : a), null); return ['Buzluğun', l.length ? `${l.length} balık, ${kesir(kg)} kg. Halde ${tl(para.toplamTl())} eder. En büyüğü ${tamAd(b)}, ${kesir(b.kg, 2)} kg.` : 'Şimdilik boş. Tuttuğun balık buraya girer.', kg > para.sigar() ? `Buzluk ${para.sigar()} kg alır, taştı. Limana dönüp sat.` : '', dug('Buzluğu aç', g.ac.kova)]; },
    su: () => ['Sudaki yemlemen', 'Attığın yemleme suda dağılıyor. Azaldıkça balık da dağılır, yenisini at.'],
    ac: () => ['Acıktın', 'Açken kolun zayıflar, tasmayı geç vurursun.', '', yol('dolap')],
    borc: () => [`Ceza borcun ${tl(para.borc)}`, para.borc > para.tl ? 'Ödeyecek paran yok: aklın orada, vuruşa geç kalırsın, çabuk yorulursun. Satışın yarısı borcuna gider.' : 'Telefonundan karekodla ödeyebilirsin.', '', dug('Telefonu aç', g.ac.telefon)],
    enerji: () => D.enerji.anlat(),
    tok: () => ['Fazla doydun', 'Bir süre ağırlaşırsın, kendiliğinden geçer.'],
    ...Object.fromEntries(Object.entries(EKIP).map(([k, [a, b]]) => [k, () => [a, b, '', k === 'igne' ? (D.kutuda ? null : yol('kutu')) : k === 'ip' ? takim() : null]])),
  };
  function anlat(k, kaynak) {
    const f = D && TARIF[k]; if (!f) return false;
    if (!pen.hidden && pen.dataset.k === k) return kapat(), true;
    const [ad, yazi, uyari, ...d] = f(); gorulen.add(imza(k)); pen.dataset.k = k;
    pen.replaceChildren(el('h5', { textContent: ad }), el('p', { textContent: yazi }), ...(uyari ? [el('p', { className: 'uy', textContent: uyari })] : []), el('div', { className: 'dg' }, ...d.filter(Boolean), dug('Ayrıntılar', () => g.ac.ayrinti(k === 'yem' || k === 'kursun' || EKIP[k] ? 'Takım' : k === 'kova' ? 'Buzluk' : k === 'ac' || k === 'enerji' || k === 'tok' || k === 'su' ? '' : 'Deniz'))));
    pen.hidden = false; bit = performance.now() + 12000;
    const r = kaynak.getBoundingClientRect(), b = pen.offsetWidth, h = pen.offsetHeight, ust = r.top < innerHeight / 2;
    pen.style.left = Math.max(10, Math.min(innerWidth - b - 10, document.body.classList.contains('dokun') && innerWidth > innerHeight ? Math.min(r.left, innerWidth - b - 180) : ust ? r.left : r.right - b)) + 'px'; pen.style.top = Math.max(8, Math.min(innerHeight - h - 8, ust ? r.bottom + 10 : r.top - h - 10)) + 'px';
    return true;
  }
  addEventListener('pointerdown', (e) => { if (!pen.hidden && !pen.contains(e.target) && !e.target.closest?.('[data-git]')) kapat(); }, true);
  addEventListener('keydown', () => kapat(), true);
  // Ayrıntılar penceresinin başındaki uyarılar (kolla da gezilir)
  const acik = () => (D ? [...(D.bos ? ['yem'] : []), ...(D.kursun && !D.uygun ? ['kursun'] : []), ...(para.toplamKg() > para.sigar() ? ['kova'] : []), ...(D.hal ?? []).map((h) => h[3])] : []);
  const uyarilar = (git) => acik().map((k) => { const [ad, yazi, uyari, ...d] = TARIF[k](); d.filter(Boolean).forEach((b) => { const f = b.onclick; b.onclick = git(f); }); return el('div', { className: 'uyr' }, el('b', { textContent: ad }), el('span', { textContent: uyari || yazi }), ...d.filter(Boolean).slice(0, 1)); });
  const imza = (k) => k + (k === 'kursun' ? D?.kursun + '/' + D?.ideal : '');

  // ---- yol gösteren ok: teknede hedefin üstünde süzülür, ekranda yönü ve adımı yazar ----
  function yolGoster(k) {
    const y = g.yer[k]?.(); if (!y) return;
    hedef = { k, ...y, ad: { canta: 'Çantan', kutu: 'Yem kutun', dolap: 'Buzdolabı' }[k], t: performance.now() };
    if (!ok3) {
      const m = new THREE.MeshBasicMaterial({ color: 0xffcf4a, transparent: true, opacity: 0.92, depthTest: false, fog: false, toneMapped: false });
      ok3 = new THREE.Group(); ok3.name = 'yolOku';
      ok3.add(new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.16, 20).rotateX(Math.PI), m), new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 14).translate(0, 0.15, 0), m)); ok3.children.forEach((c) => { c.renderOrder = 30; c.raycast = () => {}; }); g.tekne.add(ok3);
    }
    ok3.visible = true; hap.hidden = false; son = '';
  }
  const birak = () => { hedef = null; hap.hidden = true; if (ok3) ok3.visible = false; };
  hap.onclick = birak;
  return {
    anlat, yolGoster, kapat, uyarilar, get dikkatVar() { return acik().some((k) => !gorulen.has(imza(k))); }, gordum() { acik().forEach((k) => gorulen.add(imza(k))); }, get hedef() { return hedef; },
    // uyarı ilk çıktığında yanıp söner; oyuncu bakınca sakinleşir
    dikkat: (k, yazi) => `<b class="dikkat${gorulen.has(imza(k)) ? ' gor' : ''}">${yazi}</b>`,
    veri(d) { D = d; if (d.uygun) gorulen.forEach((k) => k.startsWith('kursun') && gorulen.delete(k)); if (!pen.hidden && performance.now() > bit) kapat(); },
    sil(k) { gorulen.delete(k); },
    guncelle() {
      if (!hedef) return;
      const now = performance.now(), dx = hedef.x - g.konum.x, dz = hedef.z - g.konum.z, m = Math.hypot(dx, dz);
      if (m < 1.25 || now - hedef.t > 60000 || g.dur()) return birak();
      ok3.position.set(hedef.x, hedef.y + 0.42 + Math.sin(now / 260) * 0.05, hedef.z); ok3.rotation.y = now / 700;
      const aci = -(Math.atan2(-dx, -dz) - g.bakis.yaw) * 180 / Math.PI, s = `${Math.round(aci / 6) * 6}|${Math.max(1, Math.round(m / 0.7))}`;
      if (s !== son) { son = s; const [a, n] = s.split('|'); hap.innerHTML = okResim(+a, '#ffcf4a', 18) + `<span>${hedef.ad} · ${n} adım</span>`; }
    },
  };
}
