// Karnını doyur: marketten alınanlar kamaradaki küçük buzdolabında durur. Tokluk 35 ile 110 arası iyidir; çok aç ya da çok tokken el biraz ağırlaşır.
import * as THREE from 'three';
import { yuvKutu } from './yuvkutu.js';
import { usta } from './filo.js';
import { kamarada } from './tekne.js';
import { YEMEK, TOK, para } from './para.js';
import { cizim } from './simge.js';

const DOLAP = { x: -0.655, z: -3.65, en: 0.5, alt: 0.25, boy: 0.66 }; // tezgâhın kapıya yakın gözü
const RENK = { on: '#4cc777', ac: '#f0913a', cok: '#e2574c', fazla: '#f2cf4a' };
export const tokRenk = (t) => (t < TOK.cokAc ? RENK.cok : t < TOK.ac ? RENK.ac : t > TOK.fazla ? RENK.fazla : RENK.on);
export const tokAd = (t) => (t < TOK.cokAc ? 'Çok açsın' : t < TOK.ac ? 'Acıktın' : t > TOK.fazla ? 'Fazla doydun' : t >= 85 ? 'Karnın tok' : 'İyisin');
const kacar = (s) => s.replace(/[<&]/g, '');

// ambalaj: marka adı düz yazıyla, kendi çizimimiz (logo kopyası yok). KATI: içecek olmayanlar
export const KATI = ['paket', 'cips', 'kese', 'simit', 'sandvic', 'kavanoz', 'kutu'];
const DEFS = '<defs><linearGradient id="ykP"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".22" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient><linearGradient id="ykF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient></defs>';
const SEKIL = { // paketin üstündeki ürün resmi
  biskuvi: '<g transform="translate(46 45)"><circle r="9" fill="#d79a4a"/><circle r="9" fill="none" stroke="#a8692a" stroke-width="1.400" stroke-dasharray="2 1.300"/><g fill="#a8692a"><circle cx="-3" cy="-3" r=".9"/><circle cx="3" cy="-3" r=".9"/><circle cy="1" r=".9"/><circle cx="-4" cy="3.500" r=".9"/><circle cx="4" cy="3.500" r=".9"/></g></g>',
  cubuk: '<g stroke="#b9732c" stroke-width="3.200" stroke-linecap="round"><path d="M38 52l12-13M43 54l12-12M37 45l10-10"/></g><g fill="#fff"><circle cx="43" cy="46" r=".8"/><circle cx="49" cy="48" r=".8"/><circle cx="42" cy="40" r=".8"/></g>',
  cikolata: '<g transform="rotate(-14 46 45)"><rect x="37" y="38" width="18" height="14" rx="1.500" fill="#4a2413"/><path d="M43 38v14M49 38v14M37 45h18" stroke="#7a4526" stroke-width="1.200"/></g>',
  gofret: '<g transform="rotate(-16 46 45)"><rect x="36" y="40" width="20" height="10" rx="1" fill="#e0ad5e"/><path d="M36 43.300h20M36 46.700h20" stroke="#5b2a16" stroke-width="1.700"/></g>',
  kek: '<path d="M37 47c0-9 19-9 19 0l-2 6H39z" fill="#8a5226"/><path d="M37 47c0-9 19-9 19 0-3 3-5 0-7 2s-5-1-7 0-4-1-5-2z" fill="#5b2a16"/><circle cx="46" cy="40.500" r="2" fill="#b0203a"/>',
};
export function paketCiz(k) {
  const y = YEMEK[k], [a, b, c] = y.renk, yaz = (x, yy, s, m, r = c, en = 34) => (m ? `<text x="${x}" y="${yy}" font-size="${s}" font-weight="800" font-family="system-ui" text-anchor="middle" fill="${r}"${m.length * s * 0.6 > en ? ` textLength="${en}" lengthAdjust="spacingAndGlyphs"` : ''}>${kacar(m)}</text>` : '');
  const sise = 'M27 6h10v9c0 5 8 7 8 15v31q0 5-5 5H24q-5 0-5-5V30c0-8 8-10 8-15z', cam = 'M28 7h8v12c0 5 7 7 7 14v28q0 5-5 5H26q-5 0-5-5V33c0-7 7-9 7-14z', pkt = 'M6 19l3-2 3 2 3-2 3 2h28l3-2 3 2 3-2 3 2v34l-3 2-3-2-3 2-3-2H18l-3 2-3-2-3 2-3-2z';
  const torba = 'M14 10l3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3c-3 14 3 24 1 38l-1 14-3 2-3-2-3 2-3-2-3 2-3-2-3 2-3-2-3 2-3-2-3 2-3-2c-2-20 1-34 0-52z';
  const ic = {
    sise: `<path d="${sise}" fill="${a}" opacity=".94"/><rect x="26" y="3" width="12" height="6" rx="1.500" fill="${b}"/><rect x="19" y="31" width="26" height="18" fill="${b}"/>${y.marka ? yaz(32, 39, 7, y.marka, c, 23) + yaz(32, 46.5, 6, y.kisa, c, 20) : yaz(32, 43, 8, y.kisa, c, 23)}<path d="${sise}" fill="url(#ykP)"/>`,
    cam: `<path d="${cam}" fill="${a}"/><rect x="26.500" y="3" width="11" height="5" rx="1.500" fill="#d9dee0"/><path d="M26.500 6.500h11" stroke="#8d979c" stroke-dasharray="1 1"/><rect x="21" y="35" width="22" height="17" fill="${b}"/>${yaz(32, 43, 6.5, y.marka, c, 20)}${yaz(32, 50, 5, y.kisa, c, 16)}<path d="${cam}" fill="url(#ykP)"/><g fill="#fff" opacity=".7"><circle cx="25" cy="58" r="1"/><circle cx="38" cy="60" r="1.300"/><circle cx="31" cy="24" r=".8"/></g>`,
    teneke: `<rect x="19" y="9" width="26" height="56" rx="5" fill="${a}"/><path d="M19 27l26-7v24l-26 7z" fill="${b}"/>${yaz(32, 35, 7.5, y.marka, c, 23)}${yaz(32, 42, 6, y.kisa, c, 18)}<rect x="19" y="9" width="26" height="56" rx="5" fill="url(#ykP)"/><rect x="21" y="6" width="22" height="5" rx="2" fill="#cfd5d8"/><rect x="28" y="4.500" width="8" height="2.500" rx="1.200" fill="#aab3b8"/><rect x="21" y="62" width="22" height="4" rx="2" fill="#aab3b8"/>`,
    paket: `<path d="${pkt}" fill="${a}"/><path d="M12 24c14-6 26-6 40 0v7c-14-5-26-5-40 0z" fill="${b}" opacity=".45"/>${SEKIL[y.sekil] ?? ''}${yaz(29, 33, 11, y.marka, c, 40)}${yaz(24.5, 47, 7.5, y.kisa, c, 23)}<path d="${pkt}" fill="url(#ykF)"/><path d="M11 18v36M53 18v36" stroke="#0003"/>`,
    karton: `<path d="M18 20l6-12h16l6 12v45H18z" fill="${a}"/><path d="M18 20l6-12h16l-6 12z" fill="#0001"/><path d="M18 20h28" stroke="#0002" stroke-width="1.500"/><rect x="18" y="38" width="28" height="13" fill="${b}"/>${yaz(32, 33, 9, y.marka, b, 25)}${yaz(32, 47.5, 8, y.kisa, c, 24)}${y.marka ? '' : `<circle cx="28" cy="29" r="4.500" fill="${b}"/><circle cx="36" cy="30" r="4.500" fill="${b}"/><path d="M28 25q3-5 8-4" stroke="#3f8f3a" stroke-width="1.500" fill="none"/>`}<path d="M40 8l6 12v45h-6z" fill="#0002"/>`,
    bardak: `<path d="M17 20h30l-4 43q-.4 3-4 3H25q-3.600 0-4-3z" fill="${a}"/><path d="M18.500 34h27l-1.500 17h-24z" fill="${b}"/>${yaz(32, 42, 6.5, y.marka, c, 23)}${yaz(32, 49, 5.5, y.kisa, c, 18)}<path d="M17 20h30l-4 43q-.4 3-4 3H25q-3.600 0-4-3z" fill="url(#ykP)"/><ellipse cx="32" cy="19.500" rx="16" ry="3.200" fill="#dfe5e8"/><ellipse cx="32" cy="19" rx="14" ry="2.200" fill="#f8fafb"/>`,
    cips: `<path d="${torba}" fill="${a}"/><ellipse cx="32" cy="27" rx="16" ry="8" fill="${b}"/>${yaz(32, 30, 8, y.kisa, c, 28)}${k === 'misir' ? '<g fill="#f2b233" stroke="#b9732c"><path d="M24 54l5-11 6 10zM35 55l4-11 7 9z"/></g>' : '<g fill="#f4d57a" stroke="#c79a3a"><ellipse cx="26" cy="49" rx="7" ry="5" transform="rotate(-20 26 49)"/><ellipse cx="38" cy="51" rx="7" ry="5" transform="rotate(25 38 51)"/><ellipse cx="32" cy="45" rx="7" ry="4.500"/></g>'}<path d="${torba}" fill="url(#ykF)"/>`,
    kese: `<path d="M20 12h24l4 48q0 5-6 5H22q-6 0-6-5z" fill="#d8b98a"/><path d="M20 12l2-3 3 3 3-3 4 3 4-3 3 3 3-3 2 3z" fill="#c9a673"/><rect x="21" y="19" width="22" height="13" rx="2" fill="${b}"/>${yaz(32, 28, 6.5, y.kisa, c, 20)}<rect x="22" y="38" width="20" height="18" rx="7" fill="#fff5"/><g fill="${a}" stroke="#0003" stroke-width=".6">${[[26, 44], [32, 43], [38, 44], [28, 49], [35, 49], [31, 53], [38, 52]].map(([p, q]) => (k === 'cekirdek' ? `<ellipse cx="${p}" cy="${q}" rx="1.700" ry="3.200" transform="rotate(${p * 9} ${p} ${q})"/>` : `<circle cx="${p}" cy="${q}" r="3"/>`)).join('')}</g><path d="M20 12h24l4 48q0 5-6 5H22q-6 0-6-5z" fill="url(#ykF)"/>`,
    simit: `<circle cx="32" cy="38" r="18" fill="none" stroke="${a}" stroke-width="11"/><circle cx="32" cy="38" r="18" fill="none" stroke="#8a4f1a" stroke-width="11" stroke-dasharray="7 5" opacity=".3"/><circle cx="30.500" cy="36" r="18.500" fill="none" stroke="#e8ab5c" stroke-width="3" opacity=".7"/><g fill="${b}">${Array.from({ length: 34 }, (_, i) => { const t = i * 2.4, r = 14.5 + (i * 37 % 8); return `<ellipse cx="${(32 + Math.cos(t) * r).toFixed(1)}" cy="${(38 + Math.sin(t) * r).toFixed(1)}" rx="1.300" ry=".7" transform="rotate(${i * 50} ${(32 + Math.cos(t) * r).toFixed(1)} ${(38 + Math.sin(t) * r).toFixed(1)})"/>`; }).join('')}</g>`,
    sandvic: `<path d="M8 36c0-16 48-16 48 0v3H8z" fill="${a}"/><path d="M12 32c3-9 37-9 40-1" stroke="#fff6" stroke-width="2.500" fill="none"/><path d="M7 39q4 5 8 1t8 1 8-1 8 1 8-1 10-1v4H7z" fill="#5fa544"/><path d="M9 43h46l-6 5-5-4-7 5-6-5z" fill="${b}"/><rect x="10" y="43" width="44" height="3.500" rx="1.700" fill="#d23a2a"/><path d="M8 48h48v4q0 6-6 6H14q-6 0-6-6z" fill="#c98f48"/>`,
    kavanoz: `<path d="M18 20h28v4c3 2 4 4 4 8v28q0 6-6 6H20q-6 0-6-6V32c0-4 1-6 4-8z" fill="${a}"/><rect x="17" y="9" width="30" height="12" rx="3" fill="${b}"/><path d="M20 11v8M24 11v8M28 11v8M32 11v8M36 11v8M40 11v8M44 11v8" stroke="#0002"/><rect x="14" y="36" width="36" height="19" fill="#fbf4e4"/>${yaz(32, 44, 7.5, y.marka, b, 30)}${yaz(32, 52, 7, y.kisa, a, 30)}<path d="M18 20h28v4c3 2 4 4 4 8v28q0 6-6 6H20q-6 0-6-6V32c0-4 1-6 4-8z" fill="url(#ykP)"/>`,
    kutu: `<path d="M8 30l6-8h42l-6 8z" fill="${b}"/><rect x="8" y="30" width="42" height="26" rx="2" fill="${a}"/><path d="M50 30l6-8v25l-6 9z" fill="#0004"/><rect x="8" y="36" width="42" height="14" fill="${b}"/>${yaz(29, 42.5, 6.5, y.marka, c, 34)}${yaz(29, 48.5, 5.5, y.kisa, c, 30)}`,
  }[y.kap];
  return `<svg class="yk" viewBox="0 0 64 72" aria-hidden="true">${DEFS}${ic}</svg>`;
}
// kahvede oturup içilen ve yenilenler: dolaba girmez, hemen doyurur
export const IKRAM = {
  oralet: { ad: 'Portakallı oralet', tl: 8, tok: 2, kap: 'ince', renk: '#ee8a24', not: 'Sıcak, tatlı' },
  ihlamur: { ad: 'Ihlamur', tl: 15, tok: 2, kap: 'ince', renk: '#d9b04a', not: 'Ballı, limonlu' },
  kahve: { ad: 'Türk kahvesi', tl: 35, tok: 2, kap: 'fincan', renk: '#3a2014', not: 'Bol köpüklü, yanında su' },
  salep: { ad: 'Salep', tl: 40, tok: 8, kap: 'fincan', renk: '#f3ead8', not: 'Üstü tarçınlı' },
  maden: { ad: 'Sade soda', tl: 18, tok: 1, rahat: 30, kap: 'uzun', renk: '#d5edf2', not: 'Fazla doyunca rahatlatır' },
  limon: { ad: 'Naneli limonata', tl: 35, tok: 4, kap: 'uzun', renk: '#f0dc5a', not: 'Buzlu' },
  kayran: { ad: 'Yayık ayranı', tl: 20, tok: 7, kap: 'uzun', renk: '#f7f9f8', not: 'Köpüklü' },
  tost: { ad: 'Kaşarlı tost', tl: 60, tok: 30, kap: 'tabak', renk: '#d9a045', not: 'Çift kaşarlı' },
  gozleme: { ad: 'Otlu gözleme', tl: 60, tok: 34, kap: 'tabak', renk: '#e8c98a', not: 'Sacda, Ege otlarıyla' },
  menemen: { ad: 'Menemen', tl: 75, tok: 42, kap: 'tabak', renk: '#e0562c', not: 'Bakır sahanda' },
};
export function ikramCiz(k) {
  const y = IKRAM[k], r = y.renk, buhar = '<path d="M27 16q-4-5 0-9M35 16q-4-5 0-9" stroke="#fff" stroke-opacity=".55" stroke-width="2" fill="none" stroke-linecap="round"/>';
  const ic = {
    ince: `${buhar}<ellipse cx="32" cy="62" rx="22" ry="5" fill="#e9edef"/><ellipse cx="32" cy="61" rx="14" ry="2.600" fill="#c8342b"/><path d="M22 20h20c0 9-6 12-5 20 1 7 5 10 3 20H24c-2-10 2-13 3-20 1-8-5-11-5-20z" fill="#eaf6fa" opacity=".55"/><path d="M23 25h18c-1 6-5 9-4.500 15 1 7 4.500 10 2.500 19H25c-2-9 1.500-12 2.500-19 .5-6-3.500-9-4.500-15z" fill="${r}"/><path d="M26 27c1 6 4 9 3 14" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/>`,
    fincan: `${buhar}<ellipse cx="30" cy="60" rx="24" ry="6" fill="#dfe6ea"/><ellipse cx="30" cy="58.500" rx="15" ry="3" fill="#b9c6cd"/><path d="M46 32c12-2 12 15-3 15" stroke="#f3f6f7" stroke-width="4" fill="none"/><path d="M12 26h36c0 20-6 31-18 31S12 46 12 26z" fill="#f6f8f9"/><path d="M14 35q16 7 32 0" stroke="#2f6fb0" stroke-width="2.500" fill="none"/><ellipse cx="30" cy="26" rx="18" ry="5.500" fill="#fff"/><ellipse cx="30" cy="26.500" rx="15.500" ry="4.200" fill="${r}"/>${k === 'salep' ? '<g fill="#a8602a"><circle cx="25" cy="26" r="1"/><circle cx="31" cy="27.500" r="1.200"/><circle cx="36" cy="25.500" r="1"/></g>' : '<ellipse cx="27" cy="26" rx="6" ry="1.600" fill="#a8733f"/>'}`,
    uzun: `<path d="M19 12h26l-3 50q-.3 4-4 4H26q-3.700 0-4-4z" fill="#eaf6fa" opacity=".45"/><path d="M20 21h24l-2.500 40q-.2 3-3.500 3H26q-3.300 0-3.500-3z" fill="${r}"/>${k === 'kayran' ? '<path d="M20 21q3-6 6-2t6-1 6 1 6 2v4H20z" fill="#fff"/>' : '<g fill="#fff" opacity=".6"><rect x="24" y="25" width="7" height="7" rx="1.500" transform="rotate(14 27 28)"/><rect x="33" y="28" width="7" height="7" rx="1.500" transform="rotate(-12 36 31)"/></g>'}${k === 'limon' ? '<circle cx="44" cy="15" r="7" fill="#f7e46a" stroke="#d9b92a" stroke-width="1.500"/><path d="M26 20q-6-9 3-11 3 6-3 11z" fill="#3f8f3a"/>' : ''}<path d="M23 16l2 44" stroke="#fff" stroke-opacity=".6" stroke-width="2.500"/>`,
    tabak: `<ellipse cx="32" cy="50" rx="30" ry="13" fill="#cfd8dd"/><ellipse cx="32" cy="47.500" rx="30" ry="13" fill="#f7fafb"/><ellipse cx="32" cy="47.500" rx="21" ry="8.500" fill="#e6ecef"/>${{ tost: `<path d="M12 44l18-14 22 9-17 15z" fill="#a8692a"/><path d="M12 40l18-14 22 9-17 15z" fill="${r}"/><path d="M20 41l16-12M27 44l16-12M34 47l13-10" stroke="#8a4f1a" stroke-width="2"/><path d="M12 42l23 10 17-15" stroke="#f7d94a" stroke-width="2.500" fill="none"/>`, gozleme: `<path d="M10 45l22-18 23 14-20 14z" fill="${r}"/><path d="M10 45l25 10 20-14" stroke="#b98a45" stroke-width="2.500" fill="none"/><g fill="#a8692a" opacity=".6"><circle cx="28" cy="38" r="2.500"/><circle cx="38" cy="42" r="2"/><circle cx="32" cy="47" r="2.200"/><circle cx="20" cy="44" r="1.600"/></g><path d="M35 55l4-3 3 1 3-4" stroke="#3f8f3a" stroke-width="2" fill="none"/>`, menemen: `<ellipse cx="32" cy="44" rx="21" ry="10" fill="#b5673a"/><ellipse cx="32" cy="42" rx="18" ry="7.500" fill="${r}"/><g fill="#f7d14a"><ellipse cx="26" cy="41" rx="5" ry="2.200"/><ellipse cx="38" cy="43" rx="5" ry="2"/><ellipse cx="34" cy="38.500" rx="4" ry="1.600"/></g><g fill="#3f8f3a"><circle cx="30" cy="44.500" r="1.200"/><circle cx="22" cy="43" r="1.200"/><circle cx="42" cy="40" r="1.200"/></g>` }[k] ?? ''}${buhar}`,
  }[y.kap];
  return `<svg class="yk" viewBox="0 0 64 72" aria-hidden="true">${ic}</svg>`;
}
export const tokCubuk = (t) => `<span class="tokc" style="--w:${Math.min(100, t / TOK.en * 100)}%;--r:${tokRenk(t)};--a:${TOK.ac / TOK.en * 100}%;--b:${TOK.fazla / TOK.en * 100}%"><i></i></span>`;

document.head.append(Object.assign(document.createElement('style'), { textContent: `svg.yk{width:46px;height:52px}
.tokc{position:relative;display:block;height:9px;border-radius:5px;background:linear-gradient(90deg,#ffffff22 var(--a),#4cc77755 var(--a) var(--b),#ffffff22 var(--b));overflow:hidden} .tokc i{position:absolute;inset:0 auto 0 0;width:var(--w);background:var(--r);border-radius:5px;opacity:.95}
#dolapPen{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:26;width:min(520px,calc(100vw - 24px));max-height:calc(100vh - 28px);overflow:auto;box-sizing:border-box;padding:12px;border-radius:18px;background:#0f1a2cf2;color:#fff;font:600 14px system-ui;box-shadow:0 12px 40px #000a}
#dolapPen[hidden]{display:none} #dolapPen button{min-height:42px;border:0;border-radius:12px;background:#1f355c;color:#fff;font:600 13px system-ui;padding:6px 10px;cursor:pointer;touch-action:manipulation} #dolapPen button svg:not(.yk){width:20px;height:20px;vertical-align:middle}
#dolapPen .bas{display:flex;align-items:center;gap:10px;font-size:16px} #dolapPen .bas b{flex:1} #dolapPen .dur{display:flex;justify-content:space-between;margin:8px 0 5px;font-size:13px} #dolapPen .dur small{opacity:.75;font-weight:500}
#dolapPen .l{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:7px;margin-top:11px} #dolapPen .l button{display:grid;justify-items:center;gap:1px;min-width:0;line-height:1.25} #dolapPen .l small{font-weight:500;opacity:.75} #dolapPen button:focus-visible{outline:3px solid #fff;outline-offset:1px}
#dolapPen p{margin:12px 0 4px;font-weight:500} body:has(#dolapPen:not([hidden])) :is(#orta,#cihaz,#tuslar){visibility:hidden}
@media (min-width:1000px){#dolapPen{left:auto;right:24px;transform:none;bottom:50%;translate:0 50%;width:380px}}
@media (max-height:520px){#dolapPen{padding:9px} #dolapPen svg.yk{width:36px;height:40px}}` }));

export function yemekKur({ tekne, bildir, S, paylas, masaya }) {
  // ---------- tezgâh altı buzdolabı: kapak açılınca içi görünür ----------
  const g = new THREE.Group(), D = DOLAP, mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.1 }); g.name = 'buzdolabi'; g.position.set(D.x, D.alt, D.z); tekne.add(g);
  const cv = document.createElement('canvas'); cv.width = 400; cv.height = 528; const doku = new THREE.CanvasTexture(cv); doku.colorSpace = THREE.SRGBColorSpace;
  { const u = usta(), h = D.boy, e = D.en, kr = '#dfe5e6'; u.kutu(0.05, 0.025, e, kr, 0.005, 0.0125, 0); u.kutu(0.05, 0.025, e, kr, 0.005, h - 0.0125, 0); for (const z of [-1, 1]) u.kutu(0.05, h, 0.025, kr, 0.005, h / 2, z * (e / 2 - 0.0125)); const m = new THREE.Mesh(u.bitir(), mat); m.receiveShadow = true; g.add(m); }
  const ic = new THREE.Mesh(new THREE.PlaneGeometry(D.en - 0.04, D.boy - 0.04), new THREE.MeshBasicMaterial({ map: doku })); ic.rotation.y = Math.PI / 2; ic.position.set(0.024, D.boy / 2, 0); ic.visible = false; g.add(ic);
  const kapak = new THREE.Group(); kapak.position.set(0.032, 0, -D.en / 2); g.add(kapak);
  { const u = usta(), h = D.boy, e = D.en; { u.koy(yuvKutu(e, h, 0.036, 0.022, 0.009).rotateY(Math.PI / 2), '#f3f6f6', 0.018, h / 2, e / 2); u.kutu(0.004, h - 0.03, e - 0.03, '#7d868a', -0.002, h / 2, e / 2);
    for (const [y, z, r, k] of [[0.5, 0.17, 0.017, '#1746b8'], [0.44, 0.27, 0.014, '#d42a3a'], [0.39, 0.15, 0.013, '#e0b52f']]) { u.koy(new THREE.CylinderGeometry(r, r, 0.006, 16).rotateZ(Math.PI / 2), k, 0.038, y, z); if (k === '#1746b8') { u.koy(new THREE.CylinderGeometry(r * 0.6, r * 0.6, 0.006, 14).rotateZ(Math.PI / 2), '#ffffff', 0.0395, y, z); u.koy(new THREE.CylinderGeometry(r * 0.32, r * 0.32, 0.006, 12).rotateZ(Math.PI / 2), '#0c1a2c', 0.041, y, z); } } } u.boru([0.052, h - 0.1, e - 0.06], [0.052, h - 0.32, e - 0.06], 8, 0.008, '#a9afb4'); for (const y of [h - 0.11, h - 0.31]) u.boru([0.03, y, e - 0.06], [0.052, y, e - 0.06], 6, 0.006, '#a9afb4'); u.kutu(0.004, 0.022, 0.1, '#1746b8', 0.04, h - 0.07, 0.1); const m = new THREE.Mesh(u.bitir(), mat); m.castShadow = m.receiveShadow = true; kapak.add(m); }
  // içi: üç cam raf, ürünler ambalaj resimlerinin aynısı; arkadakiler biraz yukarıda ve koyu durur
  const resim = new Map(), resmi = (k) => { let r = resim.get(k); if (!r) { r = new Image(); r.width = 128; r.height = 144; r.onload = () => { r.hazir = true; if (ic.visible) icCiz(); }; r.src = 'data:image/svg+xml,' + encodeURIComponent(paketCiz(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="144" ')); resim.set(k, r); } return r; };
  function icCiz() {
    const c = cv.getContext('2d'), W = 400, H = 528, l = dolu(), dg = c.createLinearGradient(0, 0, 0, H); dg.addColorStop(0, '#f7fcff'); dg.addColorStop(1, '#c3d6df'); c.fillStyle = dg; c.fillRect(0, 0, W, H);
    for (const [x0, x1] of [[0, 34], [W, W - 34]]) { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#8fa7b3'); g.addColorStop(1, '#8fa7b300'); c.fillStyle = g; c.fillRect(Math.min(x0, x1), 0, 34, H); }
    { const g = c.createRadialGradient(W / 2, 12, 4, W / 2, 12, 190); g.addColorStop(0, '#fffbe8'); g.addColorStop(1, '#fffbe800'); c.fillStyle = g; c.fillRect(0, 0, W, 200); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(W / 2 - 42, 6, 84, 12, 6); c.fill(); }
    const goz = []; for (const k of l) goz.push([k, Math.min(3, para.yemekVar(k))]); const RAF = [166, 336, 506], sut = Math.max(4, Math.ceil(goz.length / 3)), en = (W - 28) / sut;
    RAF.forEach((t, r) => {
      goz.slice(r * sut, (r + 1) * sut).forEach(([k, n], i) => { const im = resmi(k); if (!im.hazir) return; const w = Math.min(104, en * 1.12), h = w * 1.125, x = 14 + en * (i + 0.5) - w / 2;
        for (let j = n - 1; j >= 0; j--) { c.filter = j ? `brightness(${1 - j * 0.16})` : 'none'; const s = 1 - j * 0.07; c.drawImage(im, x + j * 9 + w * (1 - s) / 2, t - h * s * 0.985 - j * 9, w * s, h * s); } c.filter = 'none'; });
      c.fillStyle = '#ffffff90'; c.fillRect(6, t - 3, W - 12, 5); c.fillStyle = '#7fa3b2'; c.fillRect(6, t + 2, W - 12, 5); c.fillStyle = '#5f7f8d30'; c.fillRect(6, t + 7, W - 12, 12); });
    doku.needsUpdate = true;
  }
  const dolu = () => Object.keys(YEMEK).filter((k) => para.yemekVar(k) > 0);

  // ---------- pencere ----------
  const el = (t, o = {}, ...k) => { const e = Object.assign(document.createElement(t), o); e.append(...k); return e; };
  const pen = el('div', { id: 'dolapPen', hidden: true }); document.body.append(pen); let dedi = 0, son = 0, masa = false; // masa: seçilen yiyecek güverte masasına konur
  const kapat = () => { pen.hidden = true; masa = false; };
  function ciz(odak) {
    const t = para.tok, l = dolu(), kap = el('button', { innerHTML: cizim('carpi'), title: 'Kapat', onclick: kapat }); kap.dataset.k = 'tamam';
    const ls = el('div', { className: 'l' }, ...l.map((k) => { const y = YEMEK[k], b = el('button', { innerHTML: `${paketCiz(k)}<span>${tamAdi(k)}</span><small>${y.rahat ? 'rahatlatır' : `+%${y.tok}`} · ${para.yemekVar(k)} tane</small>`, onclick: () => (masa ? koy(k) : ye(k)) }); b.dataset.y = k; return b; }));
    pen.replaceChildren(el('div', { className: 'bas' }, el('b', { textContent: masa ? 'Masaya ne koyalım?' : 'Buzdolabı' }), kap), el('div', { className: 'dur', innerHTML: `<span>${tokAd(t)} · %${Math.round(t)}</span><small>${t < TOK.cokAc ? 'Kolun tutmuyor, bir şeyler ye' : t > TOK.fazla ? 'Ağırlaştın, soda iyi gelir' : 'Yeşil aralık iyi'}</small>` }), Object.assign(el('div', { innerHTML: tokCubuk(t) })), l.length ? ls : el('p', { textContent: 'Dolap boş. İskeledeki Çarşı Market ile doldur ya da mangalda balık pişir.' }), ...(l.length ? [el('button', { textContent: masa ? 'Yemeğe dön' : 'Masaya koy, birlikte yiyin', style: 'width:100%;margin-top:9px', onclick: () => { masa = !masa; S.secim(); ciz(); } })] : []), ...(paylas?.() ? [el('button', { textContent: 'Arkadaşına ver ya da iste', style: 'width:100%;margin-top:9px', onclick: () => { const f = paylas(); kapat(); f?.(); } })] : []));
    pen.odak = pen.querySelector(`[data-y="${odak}"]`) ?? pen.querySelector('.l button') ?? kap; if (odak) pen.odak.focus({ preventScroll: true });
  }
  function koy(k) { if (!para.yemekVer(k, 1)) return; const n = masaya(k); if (n) { para.yemekKoy(k, 1); S.carpma(0.05); return bildir(n, 2.5); } S.carpma(0.06); bildir(`${tamAdi(k)} güverte masasında.`, 2); icCiz(); ciz(k); }
  function ye(k) { const n = yut(k); if (n) { S.carpma(0.05); bildir(n, 2.5); return; } icCiz(); ciz(k); }
  function yut(k) {
    const n = para.yemekYe(k); if (n) return n;
    if (YEMEK[k].rahat && mide > Date.now()) { mide = 0; bildir('Soda iyi geldi, miden düzeldi.', 3); }
    S.secim(); if (KATI.includes(YEMEK[k].kap)) S.carpma(0.03); else S.cay?.(); bildir(`${tamAdi(k)}: afiyet olsun. ${tokAd(para.tok)}, %${Math.round(para.tok)}.`, 2.5); return '';
  }
  addEventListener('keydown', (e) => { if (!pen.hidden && e.code === 'Escape') kapat(); }, true);
  return {
    kapat, get acik() { return !pen.hidden; }, dolap: g,
    ac() { if (!pen.hidden) return kapat(); icCiz(); pen.hidden = false; S.secim(); ciz(); },
    yakin(k, yaw) { if (!kamarada(k.x, k.z)) return false; const dx = D.x - k.x, dz = D.z - k.z, m = Math.hypot(dx, dz) || 1; return m < 1.15 && (dx * -Math.sin(yaw) + dz * -Math.cos(yaw)) / m > 0.6; },
    // masadan yenen: '' ya da neden yenmediği
    masadan(k) { para.yemekKoy(k, 1); const n = yut(k); if (n) para.yemekVer(k, 1); return n; },
    // mangaldan pay: iyi pişmiş balık daha çok doyurur
    balik(kg, iyi, cig) { para.doy(Math.min(55, 18 + kg * 70) * (cig ? 0.35 : iyi ? 1 : 0.75)); if (cig) { mide = Date.now() + 120000; S.midem?.(); } },
    // çok aç ya da çok tokken av biraz zorlaşır; arada fark yok
    etki() { const t = para.tok; if (mide > Date.now()) return MIDE; return t < TOK.cokAc ? AC : para.borc > para.tl ? BORC : t > TOK.fazla ? FAZLA : null; },
    guncelle(dt, k) {
      const hedef = pen.hidden ? 0 : -1.75, r = kapak.rotation.y; if (Math.abs(hedef - r) > 0.002) { kapak.rotation.y = r + (hedef - r) * Math.min(1, dt * 7); ic.visible = kapak.rotation.y < -0.02; }
      if ((son += dt) < 2) return; son = 0; g.visible = Math.hypot(k.x - D.x, k.z - D.z) < 14;
      const t = para.tok, d = t < TOK.cokAc ? 2 : t < TOK.ac ? 1 : 0; // her basamakta bir kez söylenir
      if (d > dedi) { dedi = d; bildir(d === 2 ? 'Çok acıktın: kolun yoruluyor. Buzdolabına ya da mangala uğra.' : 'Karnın acıkmaya başladı. Kamarada buzdolabı var.', 4.5); } else if (d < dedi) dedi = d;
    },
  };
}
let mide = 0; const MIDE = { guc: 1.08, pencere: 0.88, dinc: 0.9 }; // çiğ balık: iki dakika mide bulantısı, soda geçirir
const AC = { guc: 1.12, pencere: 0.84, dinc: 0.86 }, FAZLA = { guc: 1.05, pencere: 0.87, dinc: 0.93 }, BORC = { guc: 1.1, pencere: 0.82, dinc: 0.86 }; // ödenemeyen borç: akıl orada kalır
export const tamAdi = (k) => { const y = YEMEK[k]; return `${y.marka} ${y.ad}`.trim(); };

