// Karnını doyur: marketten alınanlar kamaradaki küçük buzdolabında durur. Tokluk 35 ile 110 arası iyidir; çok aç ya da çok tokken el biraz ağırlaşır.
import * as THREE from 'three';
import { usta } from './filo.js';
import { kamarada } from './tekne.js';
import { YEMEK, TOK, para } from './para.js';
import { cizim } from './simge.js';

const DOLAP = { x: -0.655, z: -3.65, en: 0.5, alt: 0.25, boy: 0.66 }; // tezgâhın kapıya yakın gözü
const RENK = { on: '#4cc777', ac: '#f0913a', cok: '#e2574c', fazla: '#f2cf4a' };
export const tokRenk = (t) => (t < TOK.cokAc ? RENK.cok : t < TOK.ac ? RENK.ac : t > TOK.fazla ? RENK.fazla : RENK.on);
export const tokAd = (t) => (t < TOK.cokAc ? 'Çok açsın' : t < TOK.ac ? 'Acıktın' : t > TOK.fazla ? 'Fazla doydun' : t >= 85 ? 'Karnın tok' : 'İyisin');
const kacar = (s) => s.replace(/[<&]/g, '');

// ambalaj: marka adı düz yazıyla, kendi çizimimiz (logo kopyası yok)
export function paketCiz(k) {
  const y = YEMEK[k], [a, b, c] = y.renk, yaz = (x, yy, s, m, r = c, en = 34) => `<text x="${x}" y="${yy}" font-size="${s}" font-weight="800" font-family="system-ui" text-anchor="middle" fill="${r}"${m.length * s * 0.6 > en ? ` textLength="${en}" lengthAdjust="spacingAndGlyphs"` : ''}>${kacar(m)}</text>`;
  const ic = {
    sise: `<path d="M27 6h10v9c0 5 8 7 8 15v31q0 5-5 5H24q-5 0-5-5V30c0-8 8-10 8-15z" fill="${a}" opacity=".92"/><rect x="26" y="3" width="12" height="6" rx="1.500" fill="${b}"/><rect x="19" y="32" width="26" height="16" fill="${b}"/>${yaz(32, 43, 8, y.marka || y.ad, c, 23)}`,
    cam: `<path d="M28 7h8v12c0 5 7 7 7 14v28q0 5-5 5H26q-5 0-5-5V33c0-7 7-9 7-14z" fill="${a}"/><rect x="26.500" y="3" width="11" height="5" rx="1.500" fill="#d9dee0"/><rect x="21" y="35" width="22" height="17" fill="${b}"/>${yaz(32, 43, 6.5, y.marka, c, 20)}${yaz(32, 50, 5, 'soda', c, 16)}`,
    teneke: `<rect x="19" y="9" width="26" height="56" rx="5" fill="${a}"/><rect x="21" y="6" width="22" height="5" rx="2" fill="#cfd5d8"/><rect x="21" y="62" width="22" height="4" rx="2" fill="#cfd5d8"/><path d="M19 27l26-7v24l-26 7z" fill="${b}"/>${yaz(32, 38, 8, y.marka, c, 23)}`,
    paket: `<path d="M6 19l3-2 3 2 3-2 3 2h28l3-2 3 2 3-2 3 2v34l-3 2-3-2-3 2-3-2H18l-3 2-3-2-3 2-3-2z" fill="${a}"/><circle cx="46" cy="45" r="8" fill="${b}"/>${yaz(29, 33, 12, y.marka, c, 40)}${yaz(27, 46, 7.5, y.kisa, c, 27)}`,
    karton: `<path d="M18 20l6-12h16l6 12v45H18z" fill="${a}"/><path d="M18 20h28" stroke="#0002" stroke-width="1.500"/><rect x="18" y="38" width="28" height="13" fill="${b}"/>${yaz(32, 33, 9, y.marka, b, 25)}${yaz(32, 47.5, 8, y.kisa, c, 24)}`,
  }[y.kap];
  return `<svg class="yk" viewBox="0 0 64 72" aria-hidden="true">${ic}</svg>`;
}
export const tokCubuk = (t) => `<span class="tokc" style="--w:${Math.min(100, t / TOK.en * 100)}%;--r:${tokRenk(t)};--a:${TOK.ac / TOK.en * 100}%;--b:${TOK.fazla / TOK.en * 100}%"><i></i></span>`;

document.head.append(Object.assign(document.createElement('style'), { textContent: `svg.yk{width:46px;height:52px}
.tokc{position:relative;display:block;height:9px;border-radius:5px;background:linear-gradient(90deg,#ffffff22 var(--a),#4cc77755 var(--a) var(--b),#ffffff22 var(--b));overflow:hidden} .tokc i{position:absolute;inset:0 auto 0 0;width:var(--w);background:var(--r);border-radius:5px;opacity:.95}
#dolapPen{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:26;width:min(520px,calc(100vw - 24px));max-height:calc(100vh - 28px);overflow:auto;box-sizing:border-box;padding:12px;border-radius:18px;background:#0b2230f2;color:#fff;font:600 14px system-ui;box-shadow:0 12px 40px #000a}
#dolapPen[hidden]{display:none} #dolapPen button{min-height:42px;border:0;border-radius:12px;background:#1c3b4c;color:#fff;font:600 13px system-ui;padding:6px 10px;cursor:pointer;touch-action:manipulation} #dolapPen button svg:not(.yk){width:20px;height:20px;vertical-align:middle}
#dolapPen .bas{display:flex;align-items:center;gap:10px;font-size:16px} #dolapPen .bas b{flex:1} #dolapPen .dur{display:flex;justify-content:space-between;margin:8px 0 5px;font-size:13px} #dolapPen .dur small{opacity:.75;font-weight:500}
#dolapPen .l{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:7px;margin-top:11px} #dolapPen .l button{display:grid;justify-items:center;gap:1px;min-width:0;line-height:1.25} #dolapPen .l small{font-weight:500;opacity:.75} #dolapPen button:focus-visible{outline:3px solid #fff;outline-offset:1px}
#dolapPen p{margin:12px 0 4px;font-weight:500} body:has(#dolapPen:not([hidden])) :is(#orta,#cihaz,#tuslar){visibility:hidden}
@media (min-width:1000px){#dolapPen{left:auto;right:24px;transform:none;bottom:50%;translate:0 50%;width:380px}}
@media (max-height:520px){#dolapPen{padding:9px} #dolapPen svg.yk{width:36px;height:40px}}` }));

export function yemekKur({ tekne, bildir, S }) {
  // ---------- tezgâh altı buzdolabı: kapak açılınca içi görünür ----------
  const g = new THREE.Group(), D = DOLAP, mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.1 }); g.name = 'buzdolabi'; g.position.set(D.x, D.alt, D.z); tekne.add(g);
  const cv = document.createElement('canvas'); cv.width = 200; cv.height = 264; const doku = new THREE.CanvasTexture(cv); doku.colorSpace = THREE.SRGBColorSpace;
  { const u = usta(), h = D.boy, e = D.en, kr = '#dfe5e6'; u.kutu(0.05, 0.025, e, kr, 0.005, 0.0125, 0); u.kutu(0.05, 0.025, e, kr, 0.005, h - 0.0125, 0); for (const z of [-1, 1]) u.kutu(0.05, h, 0.025, kr, 0.005, h / 2, z * (e / 2 - 0.0125)); const m = new THREE.Mesh(u.bitir(), mat); m.receiveShadow = true; g.add(m); }
  const ic = new THREE.Mesh(new THREE.PlaneGeometry(D.en - 0.04, D.boy - 0.04), new THREE.MeshBasicMaterial({ map: doku })); ic.rotation.y = Math.PI / 2; ic.position.set(0.024, D.boy / 2, 0); ic.visible = false; g.add(ic);
  const kapak = new THREE.Group(); kapak.position.set(0.032, 0, -D.en / 2); g.add(kapak);
  { const u = usta(), h = D.boy, e = D.en; u.kutu(0.034, h, e, '#eef2f2', 0.017, h / 2, e / 2); u.kutu(0.006, h - 0.05, e - 0.05, '#f8fafa', 0.035, h / 2, e / 2); u.boru([0.052, h - 0.1, e - 0.06], [0.052, h - 0.32, e - 0.06], 8, 0.008, '#a9afb4'); for (const y of [h - 0.11, h - 0.31]) u.boru([0.03, y, e - 0.06], [0.052, y, e - 0.06], 6, 0.006, '#a9afb4'); u.kutu(0.004, 0.022, 0.1, '#1746b8', 0.04, h - 0.07, 0.1); const m = new THREE.Mesh(u.bitir(), mat); m.castShadow = m.receiveShadow = true; kapak.add(m); }
  function icCiz() {
    const c = cv.getContext('2d'); c.fillStyle = '#eaf4f7'; c.fillRect(0, 0, 200, 264); let n = 0;
    for (const k of dolu()) for (let i = 0; i < Math.min(4, para.yemekVar(k)) && n < 18; i++, n++) { const r = n / 6 | 0, x = 8 + (n % 6) * 31, y = YEMEK[k], dik = y.kap !== 'paket', h = dik ? 62 : 38, t = 80 + r * 84; c.fillStyle = y.renk[0]; c.fillRect(x, t - h, 26, h); c.fillStyle = y.renk[1]; c.fillRect(x, t - h * 0.6, 26, h * 0.3); if (dik) { c.fillStyle = '#cfd5d8'; c.fillRect(x + 8, t - h - 5, 10, 6); } }
    c.fillStyle = '#9fb7c0'; for (const y of [81, 165, 249]) c.fillRect(0, y, 200, 4); doku.needsUpdate = true;
  }
  const dolu = () => Object.keys(YEMEK).filter((k) => para.yemekVar(k) > 0);

  // ---------- pencere ----------
  const el = (t, o = {}, ...k) => { const e = Object.assign(document.createElement(t), o); e.append(...k); return e; };
  const pen = el('div', { id: 'dolapPen', hidden: true }); document.body.append(pen); let dedi = 0, son = 0;
  const kapat = () => { pen.hidden = true; };
  function ciz(odak) {
    const t = para.tok, l = dolu(), kap = el('button', { innerHTML: cizim('carpi'), title: 'Kapat', onclick: kapat }); kap.dataset.k = 'tamam';
    const ls = el('div', { className: 'l' }, ...l.map((k) => { const y = YEMEK[k], b = el('button', { innerHTML: `${paketCiz(k)}<span>${tamAdi(k)}</span><small>${y.rahat ? 'rahatlatır' : `+%${y.tok}`} · ${para.yemekVar(k)} tane</small>`, onclick: () => ye(k) }); b.dataset.y = k; return b; }));
    pen.replaceChildren(el('div', { className: 'bas' }, el('b', { textContent: 'Buzdolabı' }), kap), el('div', { className: 'dur', innerHTML: `<span>${tokAd(t)} · %${Math.round(t)}</span><small>${t < TOK.cokAc ? 'Kolun tutmuyor, bir şeyler ye' : t > TOK.fazla ? 'Ağırlaştın, soda iyi gelir' : 'Yeşil aralık iyi'}</small>` }), Object.assign(el('div', { innerHTML: tokCubuk(t) })), l.length ? ls : el('p', { textContent: 'Dolap boş. İskeledeki mağazanın Market rafından doldur ya da mangalda balık pişir.' }));
    pen.odak = pen.querySelector(`[data-y="${odak}"]`) ?? pen.querySelector('.l button') ?? kap; if (odak) pen.odak.focus({ preventScroll: true });
  }
  function ye(k) {
    const n = para.yemekYe(k); if (n) { S.carpma(0.05); bildir(n, 2.5); return; }
    S.secim(); if (YEMEK[k].kap === 'paket') S.carpma(0.03); else S.cay?.(); bildir(`${tamAdi(k)}: afiyet olsun. ${tokAd(para.tok)}, %${Math.round(para.tok)}.`, 2.5); icCiz(); ciz(k);
  }
  addEventListener('keydown', (e) => { if (!pen.hidden && e.code === 'Escape') kapat(); }, true);
  return {
    kapat, get acik() { return !pen.hidden; }, dolap: g,
    ac() { if (!pen.hidden) return kapat(); icCiz(); pen.hidden = false; S.secim(); ciz(); },
    yakin(k, yaw) { if (!kamarada(k.x, k.z)) return false; const dx = D.x - k.x, dz = D.z - k.z, m = Math.hypot(dx, dz) || 1; return m < 1.15 && (dx * -Math.sin(yaw) + dz * -Math.cos(yaw)) / m > 0.6; },
    // mangaldan pay: iyi pişmiş balık daha çok doyurur
    balik(kg, iyi) { para.doy(Math.min(55, 18 + kg * 70) * (iyi ? 1 : 0.75)); },
    // çok aç ya da çok tokken av biraz zorlaşır; arada fark yok
    etki() { const t = para.tok; return t < TOK.cokAc ? AC : t > TOK.fazla ? FAZLA : null; },
    guncelle(dt, k) {
      const hedef = pen.hidden ? 0 : -1.75, r = kapak.rotation.y; if (Math.abs(hedef - r) > 0.002) { kapak.rotation.y = r + (hedef - r) * Math.min(1, dt * 7); ic.visible = kapak.rotation.y < -0.02; }
      if ((son += dt) < 2) return; son = 0; g.visible = Math.hypot(k.x - D.x, k.z - D.z) < 14;
      const t = para.tok, d = t < TOK.cokAc ? 2 : t < TOK.ac ? 1 : 0; // her basamakta bir kez söylenir
      if (d > dedi) { dedi = d; bildir(d === 2 ? 'Çok acıktın: kolun yoruluyor. Buzdolabına ya da mangala uğra.' : 'Karnın acıkmaya başladı. Kamarada buzdolabı var.', 4.5); } else if (d < dedi) dedi = d;
    },
  };
}
const AC = { guc: 1.12, pencere: 0.84, dinc: 0.86 }, FAZLA = { guc: 1.05, pencere: 0.87, dinc: 0.93 };
export const tamAdi = (k) => { const y = YEMEK[k]; return `${y.marka} ${y.ad}`.trim(); };
