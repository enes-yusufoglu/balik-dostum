// Açık pencereleri (oda, kol ayarı) kolla yönetmek: yön tuşları / sol çubuk gezer, ✕ seçer, ○ geri.
// Yazı kutuları için ekran klavyesi açılır. Menü ve balık kılavuzu oyun.js içinde yönetilir.
const HARF = [...'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'];
const RAKAM = [...'1234567890'];
import { pencereGeri, kapatDugmesi } from './pencere.js';
let sira = 0, tus = null, hedef = null, bekle = 0, sonPencere = null, odakli = null, donus = null, listeYeri = 0; // donus: klavye kapanınca seçim yazılan kutuda kalır

const stil = document.createElement('style');
stil.textContent = `.kolodak{outline:3px solid #fff !important;outline-offset:2px;box-shadow:0 0 14px #ffd166}
#kolTus{position:fixed;left:50%;bottom:6%;transform:translateX(-50%);z-index:40;background:#0b2233;padding:12px;border-radius:14px;display:grid;gap:6px;box-shadow:0 8px 30px #000a;font:600 18px system-ui;color:#eef6fa}
#kolTus b{grid-column:1/-1;text-align:center;letter-spacing:3px;min-height:24px}
#kolTus button{font:inherit;padding:9px 0;width:46px;border:0;border-radius:8px;background:#2a4a5e;color:#eef6fa}
#kolTus button.genis{width:auto;grid-column:span 3;background:#ffd166;color:#10222c}`;
document.head.append(stil);

const gorunur = (el) => el && !el.hidden && getComputedStyle(el).display !== 'none';
const bulunan = new Map(), bul = (id) => { let e = bulunan.get(id); if (!e?.isConnected) bulunan.set(id, e = document.getElementById(id)); return e; };
function pencere() {
  if (tus) return tus;
  const av = bul('avKaydi');
  if (gorunur(av)) return av;
  const oda = bul('oda'), ayar = bul('ayar');
  if (gorunur(ayar)) return ayar;
  for (const id of ['ayrinti', 'haritaPen', 'yayinPen', 'mangalPen', 'yemPen', 'susPen', 'ogrPen', 'dolapPen', 'masaPen', 'yarisPen', 'sozPen', 'diyalog']) { const e = bul(id); if (gorunur(e)) return e; }
  const hal = bul('halPen');
  if (gorunur(hal)) return hal;
  const saat = bul('saatPen');
  if (gorunur(saat)) return saat;
  const yonetim = bul('yonetim');
  if (gorunur(yonetim)) return yonetim;
  if (gorunur(bul('menu')) || gorunur(bul('ayarlar'))) return null; // menüyü oyun.js yönetir (giriş ekranından açılan Ayarlar)
  if (gorunur(oda)) return oda;
  const sohbet = bul('sohbet');
  return gorunur(sohbet) ? sohbet : null;
}
// ızgarada yön tuşu: o yöndeki en yakın öge, yoksa yerinde kalır
const kutusu = (e) => { for (let k = e.parentElement; k && k !== document.body; k = k.parentElement) if (k.scrollHeight > k.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(k).overflowY)) return k; return null; };
// kayan listede önce listenin kendi ögeleri gezilir (kayıp gizlenen sıra atlanmaz); dışarıdan gelince yalnız görünen öge seçilir
export function komsu(ogeler, el, dx, dy) {
  if (!dy) return enYakin(ogeler, el, dx, dy);
  const kutu = kutusu(el);
  if (kutu) { const n = enYakin(ogeler.filter((e) => kutu.contains(e)), el, dx, dy); if (n !== el) return n; }
  return enYakin(ogeler.filter((e) => {
    const k = kutusu(e); if (!k || k === kutu) return true;
    const a = k.getBoundingClientRect(), b = e.getBoundingClientRect(), o = b.top + b.height / 2;
    return o > a.top && o < a.bottom;
  }), el, dx, dy);
}
function enYakin(ogeler, el, dx, dy) {
  const r = el.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
  let en = el, puan = Infinity;
  for (const n of ogeler) {
    if (n === el) continue;
    const q = n.getBoundingClientRect(), x = q.left + q.width / 2 - ox, y = q.top + q.height / 2 - oy;
    const ileri = x * dx + y * dy, yana = dy ? Math.max(0, q.left - ox, ox - q.right) : Math.max(0, q.top - oy, oy - q.bottom);
    if (ileri < 6 || (dx && yana && !(yana <= ileri && (el.closest('#haritaPen') || n.closest('.kmd') !== el.closest('.kmd'))))) continue; // haritada yerler hizalı değil: çaprazdaki de komşudur
    const p = ileri + yana * (el.closest('#yayinPen') ? 0.5 : 3); // teypte önce bir alt sıra: şarkılar atlanmasın
    if (p < puan) { puan = p; en = n; }
  }
  return en;
}
export const arayuzAcik = () => !!pencere() || !!(document.getElementById('sehirSec') ?? document.getElementById('telefon'));

function klavyeKapat() { if (tus) hedef?.dispatchEvent(new Event('change', { bubbles: true })); if (tus) donus = hedef; tus?.remove(); tus = null; }
export function klavyeAc(kutu) {
  hedef = kutu;
  const sayi = kutu.inputMode === 'numeric', adi = kutu.maxLength === 12, tuslar = sayi ? RAKAM : adi ? [...HARF, ...RAKAM] : HARF, gizli = kutu.type === 'password', sutun = sayi ? 5 : 8;
  tus = document.createElement('div'); tus.id = 'kolTus';
  tus.style.gridTemplateColumns = `repeat(${sutun}, 46px)`; tus.dataset.sutun = sutun;
  const yazi = document.createElement('b'); const goster = () => { yazi.textContent = gizli ? '•'.repeat(kutu.value.length) : kutu.value; }; goster();
  const yaz = (v) => { kutu.value = v.slice(0, kutu.maxLength > 0 ? kutu.maxLength : 40); goster(); kutu.dispatchEvent(new Event('input', { bubbles: true })); };
  const dugme = (ad, is, sinif = '') => { const b = document.createElement('button'); b.textContent = ad; b.className = sinif; b.onclick = is; return b; };
  tus.append(yazi, ...tuslar.map((h) => dugme(h, () => yaz(kutu.value + (!sayi && kutu.value && !/\s$/.test(kutu.value) ? h.toLocaleLowerCase('tr') : h)))),
    ...(sayi ? [] : [dugme('Boşluk', () => { if (/\S$/.test(kutu.value)) yaz(kutu.value + ' '); }, 'genis')]),
    dugme('⌫ Sil (▢)', () => yaz(kutu.value.slice(0, -1)), 'genis'), dugme('Tamam (○)', klavyeKapat, 'genis'));
  tus.sil = () => yaz(kutu.value.slice(0, -1));
  document.body.append(tus); sira = 0;
}

function degistir(el, y) {
  if (el.tagName === 'SELECT') el.selectedIndex = (el.selectedIndex + y + el.options.length) % el.options.length;
  else el.value = Number(el.value) + y * Number(el.step || 1);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

const SIFIR = { kalama: 0, kalTut: 0, kaldir: 0, // yön tuşu pencerede gezerken arkada kalama dönmez, misina sarılmaz
  onay: false, yemle: false, menu: false, dumen: false, sifirla: false, ust: 0, yan: 0, tel: 0, r2: 0, l2: 0, yukari: 0, asagi: 0 };

// g'yi okur; pencere açıksa oyuna hiçbir kol girdisi geçmez
export function kolArayuz(g, dt, bagli) {
  const p = pencere();
  const son = document.getElementById('ayarSon');
  const anahtar = p && p.id + (p.id === 'ayar' ? son.hidden : p.id === 'halPen' ? (p.querySelector('.fis')?.dataset.a ?? !!p.querySelector('.fis')) : '');
  let ilk = false, kaldigi = -1;
  if (anahtar !== sonPencere) {
    // çantada bir ürünün kartı açılıp kapanınca seçim listede kaldığı yerde durur
    if (sonPencere === 'halPenfalse' && anahtar?.startsWith('halPen')) listeYeri = sira; else if (anahtar === 'halPenfalse' && sonPencere?.startsWith('halPen')) kaldigi = listeYeri;
    sira = 0; sonPencere = anahtar; ilk = true;
  }
  if (odakli) { odakli.classList.remove('kolodak'); odakli = null; }
  if (!p || !bagli) return false;
  // kol ayarının ölçüm adımlarında ✕ ölçüme aittir; yalnız ○ ile çıkılır
  if (p.id === 'ayar' && document.getElementById('ayarSon').hidden) {
    if (g.dumen) document.getElementById('ayarKapat').click();
    Object.assign(g, SIFIR, { git: [0, 0] });
    return true;
  }
  let dikey = -g.ust, yatay = g.yan;
  const [x, y] = g.git;
  bekle -= dt;
  if (!dikey && !yatay && Math.hypot(x, y) > 0.6) {
    if (bekle <= 0) { if (Math.abs(y) > Math.abs(x)) dikey = Math.sign(y); else yatay = Math.sign(x); bekle = 0.22; }
  } else if (Math.hypot(x, y) < 0.3) bekle = 0;
  if (dikey && p.kaydir?.(dikey)) dikey = 0;
  if (g.sag && p.imlec) p.imlec(g.sag, dt);
  const ogeler = [...p.querySelectorAll(p.classList.contains('ev') ? '.sec button,.sec input' : 'button,input,select')].filter((e) => !e.disabled && e.offsetParent !== null && !kapatDugmesi(e));
  if (ogeler.length) {
    if (donus && !tus) { sira = Math.max(0, ogeler.indexOf(donus)); donus = null; }
    if (ilk && p.id === 'halPen') sira = kaldigi > 0 ? Math.min(kaldigi, ogeler.length - 1) : Math.max(0, ogeler.findIndex((e) => e.closest('.ic'))); // ilk balıkta başlar
    if (ilk && p.id === 'ayar') sira = Math.max(0, ogeler.findIndex((e) => e.id === 'ayarKaydet'));
    if (p.odak) { const i = ogeler.indexOf(p.odak); if (i >= 0 || !p.classList.contains('sade')) sira = Math.max(0, i); p.odak = null; }
    let el = ogeler[Math.min(sira, ogeler.length - 1)];
    const ayarli = el.tagName === 'SELECT' || el.type === 'range';
    let adim = 0;
    if ((p.id === 'ayrinti' || p.id === 'haritaPen' || p.id === 'mangalPen' || p.id === 'yemPen' || p.id === 'susPen' || p.id === 'ogrPen' || p.id === 'dolapPen' || p.id === 'masaPen' || p.id === 'yarisPen' || p.id === 'diyalog' || p.id === 'sozPen' || (p.id === 'yayinPen' && !(yatay && ayarli)) || p.id === 'avKaydi' || p.id === 'saatPen' || p.id === 'halPen' || p.id === 'yonetim' || (p.id === 'sohbet' && !(yatay && ayarli))) && (dikey || yatay)) adim = ogeler.indexOf(komsu(ogeler, el, dikey ? 0 : yatay, dikey)) - ogeler.indexOf(el);
    else if (dikey) adim = dikey * (tus ? Number(p.dataset.sutun) : 1);
    else if (yatay && ayarli) degistir(el, yatay);
    else if (yatay) adim = yatay;
    sira = (Math.min(sira, ogeler.length - 1) + adim % ogeler.length + ogeler.length) % ogeler.length;
    el = ogeler[sira];
    el.classList.add('kolodak'); odakli = el;
    if (adim) el.scrollIntoView({ block: 'nearest' });
    if (g.onay) {
      if (el.tagName === 'SELECT') degistir(el, 1);
      else if (el.tagName === 'INPUT' && el.type !== 'range') klavyeAc(el);
      else el.click();
    }
  }
  if (tus) { if (g.yemle) tus.sil(); if (g.dumen || g.menu) klavyeKapat(); }
  else if (g.dumen || g.menu) { // ○ / △: geri dön
    const geri = p.querySelector('.fis [data-k=mcek]') ?? p.querySelector('.fis .dug button') ?? [...p.querySelectorAll('button')].find((b) => !b.disabled && (/Ava dön|^Vazgeç|Tek başıma|^Kapat/.test(b.textContent) || b.dataset.k === 'tamam'));
    if (!p.geri?.() && !pencereGeri()) geri?.click();
  }
  if (p.id === 'ayrinti') { if (g.l1) p.sekme(-1); if (g.r1) p.sekme(1); if (g.yemle) p.goster(); }
  else if (p.id === 'avKaydi') { if (g.l1) p.yanTur(-1); if (g.r1) p.yanTur(1); }
  else if (p.id === 'masaPen') { if (g.yemle) p.at?.(); }
  else if (p.id === 'sohbet') { if (g.l1) p.sekme(-1); if (g.r1) p.sekme(1); }
  else if ((g.l1 || g.r1) && !tus && (p.id === 'halPen' || p.id === 'yayinPen') && !gorunur(p.querySelector('.fis'))) { // L1/R1: komşu sekme
    const on = p.querySelector('button.on'), l = on ? [...on.parentElement.children].filter((b) => b.tagName === 'BUTTON' && !b.disabled && !kapatDugmesi(b)) : [];
    if (l.length > 1) l[(l.indexOf(on) + (g.r1 ? 1 : -1) + l.length) % l.length].click();
  }
  g.demir = g.l1 = g.r1 = false;
  Object.assign(g, SIFIR, { git: [0, 0] });
  return true;
}
