// Küpeşte mangalı: kasadaki balık ızgaraya konur, vaktinde çevrilir, teknedekilerle yenir. Herkes aynı ızgarayı görür.
import * as THREE from 'three';
import { usta } from './filo.js';
import { kupeste, genislik, KIC } from './tekne.js';
import { TURLER } from './turler.js';
import { balikModeli } from './balik.js';
import { balikCiz } from './balikcizim.js';
import { boyCm, tamAd, kucuk } from './para.js';
import { cizim } from './simge.js';
import { yayinKis, cizz } from './ses.js';

// saniye: ilk yüz ne zaman çevrilir, ikinci yüz ne zaman olur, ne zaman yanar
export const PISME = { cevir: 14, gec: 26, ol: 13, yan: 40, unut: 90 };
export const YER = { x: 0.1 - genislik(KIC - 0.72), z: KIC - 0.72 }; // iskele kıç omuzluğunda, küpeştenin üstünde: kıçın ortası boş kalır
const EN_BOY = 46, RAF = 30; // ızgaranın boyu ve eni, cm
const sigar = (f) => boyCm(f.t, f.kg) <= EN_BOY, yer = (f) => Math.max(5, boyCm(f.t, f.kg) * 0.36);

const stil = document.createElement('style');
stil.textContent = `#mangalPen{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:26;width:min(560px,calc(100vw - 24px));max-height:calc(100vh - 28px);overflow:auto;box-sizing:border-box;padding:14px;border-radius:20px;background:#0b2230f2;color:#fff;font:600 15px system-ui;box-shadow:0 12px 40px #000a}
#mangalPen[hidden]{display:none} #mangalPen button{min-height:46px;border:0;border-radius:12px;background:#1c3b4c;color:#fff;font:600 15px system-ui;padding:4px 12px;cursor:pointer;touch-action:manipulation} #mangalPen button svg{width:22px;height:22px;vertical-align:middle}
#mangalPen .bas{display:flex;align-items:center;gap:10px;margin-bottom:10px;font-size:18px} #mangalPen .bas b{flex:1} #mangalPen .bas small{display:block;font:500 13px system-ui;opacity:.75}
#mangalPen .l{display:grid;grid-template-columns:repeat(4,1fr);gap:8px} #mangalPen .l button{display:grid;justify-items:center;gap:2px;padding:6px;font-size:13px;min-width:0} #mangalPen .l canvas{width:100%;height:auto;max-width:120px} #mangalPen .l button.on{box-shadow:0 0 0 2px var(--altin) inset;background:#2f5468} #mangalPen .l button:disabled{opacity:.35} #mangalPen .l small{font-weight:500;opacity:.75}
#mangalPen .yak{width:100%;margin-top:10px;background:var(--altin)!important;color:var(--koyu)!important;font-size:17px} #mangalPen .yak:disabled{opacity:.4} #mangalPen button:focus-visible{outline:3px solid #fff;outline-offset:1px} body:has(#mangalPen:not([hidden])) :is(#orta,#cihaz,#tuslar){visibility:hidden}
@media (max-height:520px){#mangalPen{padding:9px} #mangalPen .l{grid-template-columns:repeat(6,1fr)} #mangalPen .bas{margin-bottom:6px;font-size:16px} #mangalPen .yak{margin-top:7px;min-height:40px}}`;
document.head.append(stil);

export function mangalKur({ tekne, gonder, bildir, S, liste, cikar, seviye, olay, doyur }) {
  // ---------- eşya: borunun üstünde yarım fıçı, közler, ızgara teli ----------
  const g = new THREE.Group(), KY = kupeste(YER.z); g.position.set(YER.x, KY, YER.z); g.rotation.y = -Math.PI / 2; tekne.add(g);
  const u = usta(), demir = '#3b4146', parlak = '#a9afb4', U = 0.2;
  u.boru([0, -0.02, -0.02], [0, U, 0], 10, 0.02, parlak); u.kutu(0.13, 0.02, 0.1, parlak, 0, 0.005, 0); u.kutu(0.13, 0.1, 0.015, parlak, 0, -0.045, -0.06);
  u.koy(new THREE.CylinderGeometry(0.17, 0.17, 0.54, 18, 1, false, -Math.PI / 2, Math.PI), demir, 0, U + 0.17, 0, 0, 0, Math.PI / 2);
  u.koy(new THREE.CylinderGeometry(0.155, 0.155, 0.52, 18, 1, true, -Math.PI / 2, Math.PI), '#15171a', 0, U + 0.17, 0, 0, 0, Math.PI / 2);
  for (const z of [-0.168, 0.168]) u.kutu(0.56, 0.018, 0.018, parlak, 0, U + 0.175, z); for (const x of [-0.27, 0.27]) u.kutu(0.018, 0.018, 0.34, parlak, x, U + 0.175, 0);
  for (let i = 0; i < 15; i++) u.kutu(0.004, 0.004, 0.33, '#b9bec2', -0.245 + i * 0.035, U + 0.187, 0);
  u.boru([-0.33, U + 0.15, -0.05], [-0.33, U + 0.15, 0.05], 8, 0.012, '#7a4a26'); for (const z of [-0.05, 0.05]) u.boru([-0.27, U + 0.15, z], [-0.33, U + 0.15, z], 6, 0.005, parlak);
  u.boru([0.3, U + 0.16, 0.1], [0.3, U - 0.16, 0.12], 6, 0.006, parlak); u.kutu(0.03, 0.09, 0.006, parlak, 0.3, U - 0.19, 0.12); // maşa
  const govde = new THREE.Mesh(u.bitir(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.25, side: THREE.DoubleSide })); govde.castShadow = true; g.add(govde);
  const w = usta(); for (let i = 0; i < 46; i++) { const x = -0.23 + (i % 12) * 0.042 + (i * 7 % 5) * 0.004, z = -0.09 + (i / 12 | 0) * 0.06; w.koy(new THREE.DodecahedronGeometry(0.024 + (i * 13 % 7) * 0.0016), ['#8d8580', '#4a4542', '#c2b8b0', '#5f5955', '#a39a93'][i * 7 % 5], x, U + 0.075 + Math.abs(z) * 0.35, z, i, i * 2); }
  const koz = new THREE.Mesh(w.bitir(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, emissive: '#ff4a12', emissiveIntensity: 0 })); g.add(koz);
  koz.material.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vColor * vColor * vColor * 9.0;'); };
  const raf = new THREE.Group(); raf.position.y = U + 0.19; g.add(raf);
  // duman
  const t2 = document.createElement('canvas'); t2.width = t2.height = 64; { const c = t2.getContext('2d'), r = c.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(235,238,240,.75)'); r.addColorStop(0.5, 'rgba(225,230,233,.28)'); r.addColorStop(1, 'rgba(220,225,230,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); }
  const dt2 = new THREE.CanvasTexture(t2), duman = Array.from({ length: 7 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dt2, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; s.renderOrder = 6; s.userData.f = i / 7; g.add(s); return s; });

  // ---------- durum: b konulduğu an, c çevrildiği an (0: çevrilmedi) ----------
  let l = [], b = 0, c = 0, an = 0, modeller = [], sesAn = 0, uyardi = 0, tok = 0;
  const simdi = () => Date.now(), gecen = () => (simdi() - (c || b)) / 1000;
  const evre = () => (!l.length ? 'bos' : !c ? (gecen() < PISME.cevir ? 'pis' : gecen() < PISME.gec ? 'cevir' : 'gec') : gecen() < PISME.ol ? 'pis2' : gecen() < PISME.yan ? 'oldu' : 'yandi');
  const puan = () => { const ilk = c ? (c - b) / 1000 : 99; return evre() === 'yandi' || ilk > PISME.gec + 14 ? 0 : ilk <= PISME.gec && ilk >= PISME.cevir - 1 ? 2 : 1; };
  function sokum() { for (const m of modeller) { raf.remove(m.kap); m.kap.traverse((e) => { e.geometry?.dispose(); if (e.material) e.material.dispose(); }); } modeller = []; }
  function diz() {
    sokum(); let z = -Math.min(RAF, l.reduce((t, f) => t + yer(f), 0)) / 200;
    for (const f of l) {
      const boy = boyCm(f.t, f.kg) / 100, m = balikModeli(TURLER[f.t]), en = yer(f) / 100, kap = new THREE.Group(), renk = [];
      m.scale.setScalar(boy); m.traverse((e) => { if (e.material) { e.material = e.material.clone(); renk.push([e.material, e.material.color?.clone()]); } });
      const k = new THREE.Box3().setFromObject(m), s = k.getSize(new THREE.Vector3()), o = k.getCenter(new THREE.Vector3()); m.position.sub(o);
      const ic = new THREE.Group(); ic.add(m); ic.rotation.y = s.z > s.x ? Math.PI / 2 : 0; const yat = new THREE.Group(); yat.add(ic); kap.add(yat);
      kap.position.set((f.kg * 971 % 1 - 0.5) * 0.03, Math.min(s.x, s.z) * 0.36 + 0.004, z + en / 2); z += en; raf.add(kap); modeller.push({ kap, yat, renk });
    }
  }
  const yolla = (ne) => { an = Math.max(simdi(), an + 1); gonder({ ...haber(), i: ne }); };
  const haber = () => ({ ne: 'sefer', t: 'mangal', l: l.map((f) => [f.t, f.kg]), g: l.length ? Math.round((simdi() - b) / 100) / 10 : 0, h: c ? Math.round((simdi() - c) / 100) / 10 : -1, an });
  function ye(kim) { const p = puan(), kg = l.reduce((t, f) => t + f.kg, 0), ad = l.length === 1 ? tamAd({ ...l[0], c: 0 }) : `${l.length} balık`; l = []; b = c = 0; sokum(); if (p) { tok = Math.max(tok, (p === 2 ? 5 : 3) + Math.min(3, Math.floor(kg / 0.3))); S.para?.(); doyur?.(kg, p === 2); } bildir(p === 2 ? `${kim}${ad} tam kıvamında. Karnın doydu: sıradaki ${tok} balık %25 fazla öğretir.` : p ? `${kim}${ad} yenir. Karnın doydu: sıradaki ${tok} balık %25 fazla öğretir.` : `${kim}${ad} kömür oldu, martılara gitti.`, 5); olay(p ? 'yendi' : 'yandi', !kim); }

  // ---------- pencere: ızgaraya ne konacak ----------
  const pen = Object.assign(document.createElement('div'), { id: 'mangalPen', hidden: true }); document.body.append(pen); let secili = [];
  const kapat = () => { pen.hidden = true; };
  function ciz(odak) {
    const el = (t, o = {}, ...k) => { const e = Object.assign(document.createElement(t), o); e.append(...k); return e; }, hepsi = liste().filter(sigar).sort((a, b) => kucuk(b) - kucuk(a) || a.kg - b.kg).slice(0, 12), dolu = secili.reduce((t, f) => t + yer(f), 0);
    const kap = el('button', { innerHTML: cizim('carpi') ?? '×', title: 'Kapat', onclick: kapat }); kap.dataset.k = 'tamam'; const yak = el('button', { className: 'yak', textContent: secili.length ? `Pişir (${secili.length})` : 'Balık seç', disabled: !secili.length, onclick: koy });
    const ic = el('div', { className: 'l' }, ...hepsi.map((f) => { const on = secili.includes(f), c2 = el('canvas', { width: 160, height: 72 }); balikCiz(c2.getContext('2d'), TURLER[f.t], 85, 35, 118, {}); const d = el('button', { className: on ? 'on' : '', disabled: !on && secili.length > 0 && dolu + yer(f) > RAF, onclick: () => { S.secim(); secili = on ? secili.filter((x) => x !== f) : [...secili, f]; ciz(f.no); } }, c2, el('span', { textContent: tamAd(f) }), el('small', { textContent: `${Math.round(boyCm(f.t, f.kg))} cm${kucuk(f) ? ' · hal almaz' : ''}` })); d.dataset.no = f.no; return d; }));
    pen.replaceChildren(el('div', { className: 'bas' }, el('b', { innerHTML: 'Mangal<small>Vakti gelince çevir, yanmadan al</small>' }), kap), hepsi.length ? ic : el('p', { textContent: liste().length ? 'Kasandaki balıklar ızgaraya sığmaz.' : 'Kasanda balık yok. Önce tut, sonra ye.' }), yak);
    pen.odak = pen.querySelector(`[data-no="${odak}"]`) ?? pen.querySelector('.l button') ?? kap; if (odak) pen.odak.focus({ preventScroll: true });
  }
  function koy() { if (l.length) return kapat(); const v = cikar(secili.map((f) => f.no)); if (!v.length) return kapat(); l = v.map((f) => ({ t: f.t, kg: f.kg, c: f.c })); b = simdi(); c = 0; uyardi = 0; diz(); kapat(); yolla('koy'); cizz(1); olay('kondu', true); }
  addEventListener('keydown', (e) => { if (!pen.hidden && e.code === 'Escape') kapat(); }, true);

  return {
    kapat, haber, get acik() { return !pen.hidden; }, get evre() { return evre(); }, get tok() { return tok; }, tokYe() { if (tok > 0) { tok--; return true; } return false; }, _: { get l() { return l; }, ileri: (sn) => { b -= sn * 1000; if (c) c -= sn * 1000; } },
    yakin(k, yaw) { const dx = YER.x - k.x, dz = YER.z - k.z, m = Math.hypot(dx, dz); return m < 1.45 && (dx * -Math.sin(yaw) + dz * -Math.cos(yaw)) / m > 0.8; },
    // tuşa basınca: boşsa pencere, değilse çevir ya da al
    kullan() {
      const e = evre(); if (!pen.hidden) return kapat();
      if (e === 'bos') { secili = []; pen.hidden = false; S.secim(); return ciz(); }
      if (!c) { if (gecen() < PISME.cevir - 4) return bildir('Daha erken, altı tutmadı.', 2); c = simdi(); uyardi = 0; yolla('cevir'); return cizz(1); }
      if (e === 'pis2') return bildir('Az daha dursun, öbür yüzü pişiyor.', 2);
      ye(''); yolla('ye');
    },
    yazi: () => ({ bos: ['Mangal', 'balık pişir'], pis: ['Pişiyor', 'bekle, sonra çevir'], cevir: ['Çevir!', 'çevir'], gec: ['Altı yanıyor!', 'çevir'], pis2: ['Az kaldı', 'bekle'], oldu: ['Balık hazır', 'al, ye'], yandi: ['Yandı', 'temizle'] })[evre()],
    geldi(v, kim) {
      if (!Array.isArray(v.l) || !(v.an > an) || v.an > simdi() + 864e5) return;
      const y = v.l.slice(0, 6).filter((f) => Array.isArray(f) && Object.hasOwn(TURLER, f[0]) && f[1] > 0 && f[1] < 5).map(([t, kg]) => ({ t, kg, c: 0 })), g2 = Math.max(0, Math.min(300, +v.g || 0)), h = +v.h; an = v.an;
      if (!y.length) { if (l.length && v.i === 'ye') ye(`${kim ?? 'Biri'} dağıttı: `); else if (l.length) { l = []; b = c = 0; sokum(); } return; }
      const yeni = JSON.stringify(y.map((f) => [f.t, f.kg])) !== JSON.stringify(l.map((f) => [f.t, f.kg])); l = y; b = simdi() - g2 * 1000; c = h >= 0 ? simdi() - h * 1000 : 0; if (yeni) { diz(); uyardi = 0; } if (v.i && kim) { cizz(0.5); bildir(v.i === 'koy' ? `${kim} mangala balık koydu.` : `${kim} balığı çevirdi.`, 3); }
    },
    guncelle(t, k, hizli) {
      const e = evre(), yanar = e !== 'bos', m = Math.hypot(k.x - YER.x, k.z - YER.z);
      koz.material.emissiveIntensity += ((yanar ? 1.15 + Math.sin(t * 3.1) * 0.25 + Math.sin(t * 7.7) * 0.15 : 0.12) - koz.material.emissiveIntensity) * 0.05;
      const n = !yanar || m > 25 ? 0 : seviye() <= 2 ? 4 : 7, koyu = e === 'yandi' || e === 'gec' ? 1 : 0;
      duman.forEach((s, i) => { s.visible = i < n; if (!s.visible) return; const f = (t * 0.28 + s.userData.f * (n === 4 ? 1.75 : 1)) % 1, y = 0.1 + f * 0.95; s.position.set(Math.sin(t * 0.9 + i * 2) * 0.05 * (1 + f * 2) + (i % 3 - 1) * 0.1, U + 0.15 + y, 0.12 * f + (hizli ? f * f * 1.6 : 0)); s.scale.setScalar(0.1 + f * 0.42); s.material.opacity = Math.sin(f * Math.PI) * (koyu ? 0.95 : 0.7); s.material.color.setScalar(koyu ? 0.45 : 1); });
      if (!yanar) return;
      if (evre() === 'yandi' && gecen() > PISME.unut) { if (m < 25) bildir('Mangaldaki balık kömür oldu.', 3); l = []; b = c = 0; return sokum(); }
      const p1 = Math.min(1.35, (c ? c - b : simdi() - b) / 1000 / PISME.gec), kizar = Math.min(1, p1) * 0.75 + (c ? Math.min(0.25, gecen() / PISME.ol * 0.25) : 0), kara = e === 'yandi' ? 0.25 : e === 'gec' ? 0.6 : 1, don = c ? Math.min(1, gecen() / 0.45) : 0;
      for (const [i, x] of modeller.entries()) { x.yat.rotation.x = Math.PI / 2 + don * Math.PI + Math.sin(t * 9 + i) * 0.004; x.yat.position.y = Math.sin(don * Math.PI) * 0.09; for (const [ma, r] of x.renk) if (r) ma.emissive?.setRGB(0.1 * kara, 0.028 * kara, 0.006), ma.color.copy(r).lerp(KIZARIK, kizar * 0.72).multiplyScalar(kara); }
      if (t > sesAn || t < sesAn - 5) { sesAn = t + 0.07 + Math.random() * 0.12; const v = yayinKis() / (1 + (m / 2.2) ** 1.7); if (v > 0.02) cizz(v * (0.35 + Math.random() * 0.4)); }
      const soyle = e === 'cevir' && uyardi < 1 ? 1 : e === 'oldu' && uyardi < 2 ? 2 : e === 'gec' && uyardi < 1.5 ? 1.5 : 0; // teknede olan herkes duyar
      if (soyle) { uyardi = soyle; if (k.z < KIC + 2 && Math.abs(k.x) < 3) bildir(soyle === 1 ? 'Mangal: balığın altı oldu, çevir.' : soyle === 2 ? 'Mangal: balık hazır, yanmadan al.' : 'Mangal: balığın altı yanıyor!', 3.5); }
    },
  };
}
const KIZARIK = new THREE.Color('#ffa548');
