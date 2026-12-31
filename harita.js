// Büyük harita: kaptanın eski işaretleri, taranan dip ve teknen. Bir yere dokun, "Oraya gidelim" de, kaptan götürür.
import { kerterizler } from './yapilar.js';
import { derinlikAl, noktaBul } from './turler.js';
import { yolDisi, iskelePozu, SAHA } from './iskele.js';
import { tarananDip, kaptanIsareti, hedefBayragi } from './radar.js';
import { cizim } from './simge.js';
import { gizli, kesifSay } from './kesif.js';
import { MERALAR, ciftlikli } from './turler.js';
import { TURLER } from './turler.js';
import { grafik } from './grafik.js';
import { yogunResim, yogunYer, yogunAd } from './yogunluk.js';
import { kisaAd, yolSuresi, sureYaz } from './yolculuk.js';
import { YORE, KENT, bolgeZemini, kiyiYolu, meraZemini } from './fizikharita.js';

const GEN = 290, E = 900, DIP = { kum: 'kum', kaya: 'taşlık', ot: 'otluk', camur: 'çamur' };
const stil = document.createElement('style');
stil.textContent = `#haritaPen{position:fixed;inset:0;margin:auto;width:min(94vw,calc(100dvh - 116px),760px);height:max-content;z-index:30;background:#0f1a2cf7;border:1px solid #f0874f55;border-radius:18px;box-shadow:0 14px 50px #000a;padding:8px;box-sizing:border-box;color:#eef6fa}
#haritaPen[hidden]{display:none} #haritaPen .kap{position:relative;border-radius:12px;overflow:hidden} #haritaPen canvas{display:block;width:100%;aspect-ratio:1;cursor:crosshair} #haritaPen .kap{touch-action:none} #haritaPen .kat{position:relative;transform-origin:0 0;--z:1}
#haritaPen .nk{position:absolute;transform:translate(-50%,-50%) scale(calc(1/var(--z)));min-height:44px;min-width:44px;padding:26px 8px 2px;background:none;border:2px solid transparent;border-radius:12px;color:#fff4dc;font:700 12.5px "Segoe Print","Bradley Hand",cursive;text-shadow:0 1px 3px #000,0 0 6px #000;line-height:1.15;white-space:nowrap;cursor:pointer} #haritaPen .nk small{display:block;font:600 11.5px system-ui;color:#cfe4ec} #haritaPen .nk.sec{border-color:#f0874f} #haritaPen .nk.dar:not(.sec) b,#haritaPen .nk.yok:not(.sec) small{visibility:hidden;width:0;height:0;display:block;overflow:hidden} #haritaPen .nk b{font:inherit} #haritaPen .nk.sec{z-index:2;background:#0f1a2caa} #haritaPen .nk.giz{color:#f0874f;font-size:20px;padding-top:20px}
#haritaPen .tur{position:absolute;left:0;right:0;bottom:0;display:flex;gap:6px;overflow-x:auto;padding:14px 8px 7px;background:linear-gradient(#0d172600,#0d1726ee 40%);scrollbar-width:none;z-index:2;touch-action:pan-x} #haritaPen .tur[hidden]{display:none} #haritaPen .tur::-webkit-scrollbar{display:none} #haritaPen .tur button{flex:none;min-height:44px;padding:0 12px;border-radius:22px;background:#172945f2;border:2px solid #ffffff22;color:#e6f2f7;font-size:13px;font-weight:600;white-space:nowrap} #haritaPen .tur button.sec{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem);border-color:transparent} #haritaPen .alt [hidden]{display:none} #haritaPen .alt .isi.sec{background:#7a3a22}
#haritaPen .alt{display:flex;gap:8px;align-items:center;padding:8px 2px 0} #haritaPen .alt span{flex:1;font-size:15px;font-weight:600} #haritaPen .alt button{min-height:46px;padding:0 16px;font-size:15px;font-weight:700;display:flex;align-items:center;gap:7px;background:#2a3e5e;color:#eef6fa;border-radius:12px} #haritaPen .alt button svg{width:22px;height:22px} #haritaPen .alt .git{background:var(--altin);color:var(--koyu)} #haritaPen .alt .git:disabled{opacity:.4}
@media (max-height:520px){#haritaPen{display:flex;width:max-content;max-width:96vw;gap:8px;height:calc(100dvh - 20px)} #haritaPen[hidden]{display:none} #haritaPen .kap{height:100%;aspect-ratio:1} #haritaPen .alt{flex-direction:column;align-items:stretch;justify-content:flex-end;width:150px} #haritaPen .alt button{padding:0 10px;font-size:14px} #haritaPen .alt button span{white-space:nowrap;flex:none} #haritaPen .alt button svg{flex:none;width:18px;height:18px} #haritaPen .nk{font-size:11px;padding-top:20px}}
@media (max-width:520px){#haritaPen .alt{flex-wrap:wrap} #haritaPen .alt>span{flex:1 0 100%} #haritaPen .alt button{flex:1;justify-content:center;white-space:nowrap}}`;
document.head.append(stil);

// engel: dunya.carpma; seçilen yer gidilebilir mi, değilse kaptanın cevabı
export function yerDenetle({ meraId, tekne, carpma }, x, z) {
  if (Math.hypot(x - tekne.x, z - tekne.z) < 9) return 'oradayiz';
  if ([0, 0.8, 1.57, 2.36].some((h) => carpma({ x, z, h }) > -3)) return ciftlikli(meraId) ? 'yasak' : 'kara';
  return yolDisi(meraId, x, z, true) > -3 ? 'uzak' : '';
}
// kaptanın işareti sınırın dışında kalıyorsa gidilebilen en yakın yere çekilir
export function isaretYeri(d, n) { for (let u = 1; u > 0.3; u -= 0.04) if (!['yasak', 'kara', 'uzak'].includes(yerDenetle(d, n.x * u, n.z * u))) return [n.x * u, n.z * u]; return [n.x, n.z]; }

// kıyı kerterizleri: rüzgâr gülü, fener
function kerterizCiz(c, tur, x, z, s) {
  c.save(); c.translate(x, z); c.scale(s, s); c.fillStyle = '#ffe9c4'; c.strokeStyle = '#04202f'; c.lineWidth = 1.2; c.lineJoin = 'round';
  const yol = (...n) => { c.beginPath(); n.forEach(([a, b]) => c.lineTo(a, b)); c.closePath(); c.stroke(); c.fill(); };
  if (tur === 'gul') { yol([-1.4, 9], [-0.8, -2], [0.8, -2], [1.4, 9]); for (let i = 0; i < 3; i++) { const a = i * 2.094 - 1.2, x = Math.cos(a), y = Math.sin(a); yol([-y * 1.3, -2 + x * 1.3], [x * 9.5, -2 + y * 9.5], [y * 1.1, -2 - x * 1.1]); } }
  else if (tur === 'fener') { yol([-3, 8], [-1.8, -4], [1.8, -4], [3, 8]); c.fillStyle = '#ff6a55'; yol([-2.6, -4], [0, -9], [2.6, -4]); }
  else if (tur === 'kale') yol([-8, 8], [-8, -6], [-5, -6], [-5, -3], [-1.6, -3], [-1.6, -6], [1.6, -6], [1.6, -3], [5, -3], [5, -6], [8, -6], [8, 8]);
  else if (tur === 'tapinak') { yol([-8, -4], [0, -9], [8, -4]); for (const q of [-6, -2, 2, 6]) yol([q - 1, -3], [q + 1, -3], [q + 1, 6], [q - 1, 6]); yol([-8, 6], [8, 6], [8, 8], [-8, 8]); }
  else { yol([-8, 8], [-8, 0], [-4, -4], [0, 0], [0, 8]); yol([2, 8], [2, -7], [3.4, -10], [4.8, -7], [4.8, 8]); }
  c.restore();
}
export function haritaKur({ bilgi, git, gec, S, kol, kapandi, yogunluk, gecenler }) {
  const p = Object.assign(document.createElement('div'), { id: 'haritaPen', hidden: true }), kap = document.createElement('div'), t = document.createElement('canvas'), alt = document.createElement('div'), yazi = document.createElement('span');
  const kat = document.createElement('div'); kat.className = 'kat'; kap.className = 'kap'; alt.className = 'alt'; t.width = t.height = E; const c = t.getContext('2d');
  const dg = (sinif, simge, ad, f) => { const b = document.createElement('button'); b.className = sinif; b.innerHTML = cizim(simge) + `<span>${ad}</span>`; b.onclick = () => { b.blur(); f(); }; return b; };
  const gitD = dg('git', 'capa', 'Oraya gidelim', () => { if (bolge) { const m = yoreSec; if (m) { kapat(); gec(m); } return; } if (!imlec) return; const [x, z] = imlec; kapat(); git(x, z); }), kapD = dg('hk', 'carpi', 'Kapat', () => kapat());
  let bolge = false, yoreSec = '';
  const gecisD = dg('', 'pusula', 'Tüm harita', () => { S.secim?.(); goster(!bolge); });
  // yoğunluk: tür seçilince olasılığın yüksek olduğu sular sıcak renge döner
  const turS = Object.assign(document.createElement('div'), { className: 'tur', hidden: true }); let yg = null, ygAn = '', tur = '', isi = null, sonTur = '';
  const turAd = (k) => TURLER[k].ad.replace(/ \(.*/, '');
  const isiD = dg('isi', 'balik', 'Yoğunluk', () => { S.secim?.(); if (tur) return turKapat(); const d = bilgi(), an = d.meraId + new Date().getMonth(); if (ygAn !== an) { yg = yogunluk(GEN); ygAn = an; } turS.replaceChildren(...yg.sira.map((k) => { const b = document.createElement('button'); b.textContent = turAd(k); b.dataset.tur = k; b.onclick = () => { S.secim?.(); turSec(k); }; return b; })); turS.hidden = false; turSec([sonTur, d.aranan, yg.sira[0]].find((k) => yg.sira.includes(k))); if (kol()) p.odak = turS.querySelector('.sec'); });
  function turKapat() { tur = ''; isi = null; turS.hidden = true; isiD.classList.remove('sec'); if (!bolge) yazi.textContent = kol() ? 'Sağ çubukla ya da ✕ ile yer seç' : 'Gitmek istediğin yere dokun'; }
  function turSec(k) { tur = sonTur = k; isi = yogunResim(yg, k); isiD.classList.add('sec'); for (const b of turS.children) { const s = b.dataset.tur === k; b.classList.toggle('sec', s); if (s) turS.scrollLeft = b.offsetLeft - turS.clientWidth / 2 + b.offsetWidth / 2; } if (imlec) sec(...imlec, secili); else yazi.textContent = gecenler().some((g) => g.id === k) ? turAd(k) + ' sürüsü geçiyor, yolu çizgide' : turAd(k) + ': sarı ve kırmızı sularda bol'; }
  alt.append(yazi, isiD, gecisD, gitD, kapD); kat.append(t); kap.append(kat, turS); p.append(kap, alt); document.body.append(p);
  let imlec = null, dugmeler = [], secili = -1, no = 0;
  const px = (v) => (v / GEN + 1) / 2 * E, sig = (v) => Math.max(-GEN + 4, Math.min(GEN - 4, v));
  // ---------- tüm harita: yöreler krokideki yerinde ----------
  const by = (v) => v / 100 * E, ID = Object.keys(YORE);
  function yoreSecildi(m) {
    const d = bilgi(); yoreSec = m === d.meraId || d.yol ? '' : m; secili = ID.indexOf(m); imlec = YORE[m].slice(); gitD.disabled = !yoreSec; dugmeler.forEach((b, k) => b.classList.toggle('sec', k === secili));
    yazi.textContent = d.yol ? d.yol.ad + ' yolundayız' : m === d.meraId ? kisaAd(m) + ': buradayız' : `${kisaAd(m)} · yol ${sureYaz(yolSuresi(d.meraId, m, d.hiz))}`;
  }
  function bolgeKur() {
    const d = bilgi(); dugmeler.forEach((b) => b.remove());
    dugmeler = ID.map((m) => { const b = document.createElement('button'), y = document.createElement('b'), s = document.createElement('small'); b.className = 'nk'; y.textContent = kisaAd(m).split(' ')[0]; s.textContent = m === d.meraId ? 'buradayız' : sureYaz(yolSuresi(d.meraId, m, d.hiz)); b.append(y, s); b.style.left = Math.max(11, YORE[m][0]) + '%'; b.style.top = YORE[m][1] + '%'; b.style.marginTop = 'calc(9px/var(--z))'; b.onclick = () => { S.secim?.(); yoreSecildi(m); if (kol()) p.odak = gitD; }; kat.append(b); return b; });
  }
  function bolgeCiz(d, s) {
    const an = performance.now(); c.lineJoin = 'round';
    c.imageSmoothingQuality = 'high'; c.drawImage(bolgeZemini(grafik.telefon ? (grafik.zayif ? 180 : 260) : 400), 0, 0, E, E); kiyiYolu(c, E / 100); c.strokeStyle = '#2f4a45b0'; c.lineWidth = 2.2; c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 ${11 * s}px system-ui`; for (const [ad, x, y] of KENT) { c.fillStyle = '#2a2114'; c.beginPath(); c.arc(by(x), by(y), 2.4 * s, 0, 7); c.fill(); c.strokeStyle = '#fff6dfb0'; c.lineWidth = 2.6 * s; c.strokeText(ad, by(x), by(y) - 9 * s); c.fillText(ad, by(x), by(y) - 9 * s); }
    const [bx, bz] = YORE[d.meraId], h = d.yol ? ID.find((m) => kisaAd(m) === d.yol.ad) : yoreSec;
    if (h && h !== d.meraId) { const [x, y] = YORE[h]; c.strokeStyle = '#ffd166'; c.lineWidth = 2.4 * s; c.setLineDash([7 * s, 6 * s]); c.lineDashOffset = -(an / 40) % (13 * s); c.beginPath(); c.moveTo(by(bx), by(bz)); c.quadraticCurveTo(by(Math.min(bx, x) - Math.hypot(x - bx, y - bz) * 0.28), by((bz + y) / 2), by(x), by(y)); c.stroke(); c.setLineDash([]); }
    for (const m of ID) { const [x, y] = YORE[m]; c.fillStyle = m === d.meraId ? '#ffd166' : '#d8362a'; c.strokeStyle = '#fff4dc'; c.lineWidth = 1.6 * s; c.beginPath(); c.arc(by(x), by(y), 6 * s, 0, 7); c.fill(); c.stroke(); }
    const n = (an % 2200) / 2200; c.strokeStyle = `rgba(255,209,102,${1 - n})`; c.lineWidth = 2 * s; c.beginPath(); c.arc(by(bx), by(bz), (7 + n * 16) * s, 0, 7); c.stroke();
    c.font = `500 ${9.5 * s}px system-ui`; c.textAlign = 'left'; c.fillStyle = '#9ddcffaa'; c.fillText('Elle çizilmiş harita', 10 * s, E - 12 * s);
  }
  function goster(b) {
    bolge = b; Z = 1; ox = oy = 0; yerles(); turKapat(); isiD.hidden = b; imlec = null; secili = -1; yoreSec = ''; imk = null; gitD.disabled = true; gecisD.lastChild.textContent = b ? 'Bu mera' : 'Tüm harita';
    if (b) { bolgeKur(); const d = bilgi(); yazi.textContent = d.yol ? d.yol.ad + ' yolundayız' : (kol() ? 'Yöreyi ✕ ile seç · R2, L2: yakınlaş' : 'Gideceğin yöreye dokun'); return; }
    kur(); ayikla(); const d = bilgi(), [a, k] = kesifSay(d.meraId, d.mera); yazi.textContent = (kol() ? 'Sağ çubukla ya da ✕ ile yer seç' : 'Gitmek istediğin yere dokun') + (k ? ` · Keşif ${a}/${k}` : ''); if (d.hedef) sec(...d.hedef);
  }
  const yakinYore = (x, y) => ID.reduce((a, m) => (Math.hypot(YORE[m][0] - x, YORE[m][1] - y) < Math.hypot(YORE[a][0] - x, YORE[a][1] - y) ? m : a));
  function sec(x, z, i = -1) {
    const d = bilgi(); imlec = [sig(x), sig(z)]; secili = i; const [X, Z] = imlec, yok = yerDenetle(d, X, Z), n = noktaBul(d.mera, X, Z), m = Math.round(Math.hypot(X - d.tekne.x, Z - d.tekne.z));
    dugmeler.forEach((b, k) => b.classList.toggle('sec', k === i)); gitD.disabled = !!yok;
    yazi.textContent = yok ? { oradayiz: 'Zaten buradasın', yasak: 'Kafeslere çok yakın, avlanmak yasak', kara: 'Taşlık, tekne girmez', uzak: 'Av sahasının dışı' }[yok] : `${n ? (gizli(d.meraId, n) ? 'Bilinmeyen mera' : n.ad) + ' · ' : ''}${Math.round(derinlikAl(d.mera, X, Z))} m ${DIP[n?.dip ?? 'kum'] ?? ''} · ${m} m ötede${tur ? ` · ${turAd(tur)} ${yogunAd(yogunYer(yg, tur, X, Z))}` : ''}`;
  }
  t.onclick = (e) => { const r = t.getBoundingClientRect(); S.secim?.(); if (bolge) return yoreSecildi(yakinYore((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100)); sec(((e.clientX - r.left) / r.width * 2 - 1) * GEN, ((e.clientY - r.top) / r.height * 2 - 1) * GEN); };
  function kur() {
    const d = bilgi(); dugmeler.forEach((b) => b.remove());
    dugmeler = d.mera.noktalar.map((n, i) => { const b = document.createElement('button'), s = document.createElement('small'); b.className = 'nk'; const g = gizli(d.meraId, n); { const y = document.createElement('b'); y.textContent = g ? '?' : n.ad; b.append(y); } s.textContent = g ? 'keşfet' : `${n.derin} m`; if (g) b.classList.add('giz'); b.append(s); b.style.left = Math.max(9, Math.min(91, px(n.x) / E * 100)) + '%'; b.style.top = Math.max(5, Math.min(93, px(n.z) / E * 100)) + '%'; b.onclick = () => { S.secim?.(); sec(...isaretYeri(d, n), i); if (kol()) p.odak = gitD; }; kat.append(b); return b; });
  }
  // adlar üst üste binerse önce ad, gerekirse derinlik gizlenir; seçilince yine görünür
  function ayikla() {
    // ad komşu işaretin ya da adın üstüne biniyorsa yana kayar, olmazsa işaretin üstüne çıkar
    const kr = kap.getBoundingClientRect(), isaret = dugmeler.map((b) => { const r = b.getBoundingClientRect(), x = (r.left + r.right) / 2; return [x - 11, r.top + 4, x + 11, r.top + 26]; }), kt = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
    dugmeler.forEach((b) => { b.classList.remove('dar', 'yok'); b.firstChild.style.cssText = 'display:inline-block'; });
    dugmeler.forEach((b, i) => { const r = b.firstChild.getBoundingClientRect(), engel = [...isaret.filter((_, j) => j !== i), ...dugmeler.flatMap((q, j) => j === i ? [] : [kt(q.firstChild), kt(q.lastChild)])], bos = ([k, y]) => r.left + k > kr.left + 3 && r.right + k < kr.right - 3 && r.top + y > kr.top + 2 && !engel.some((m) => r.left + k < m[2] - 1 && r.right + k > m[0] + 1 && r.top + y < m[3] - 1 && r.bottom + y > m[1] + 1);
      const k = [[0, 0], ...[12, -12, 24, -24, 36, -36, 48, -48].map((v) => [v, 0]), ...[0, 14, -14, 28, -28].map((v) => [v, -38])].find(bos); if (k && (k[0] || k[1])) b.firstChild.style.transform = `translate(${k[0]}px,${k[1]}px)`; });
    const dolu = [], kutu = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, bin = (a, ben) => dolu.some((b) => b !== ben && a[0] < b[2] - 2 && a[2] > b[0] + 2 && a[1] < b[3] - 2 && a[3] > b[1] + 2);
    const ol = dugmeler.map((b) => { const y = document.createRange(), s = document.createRange(); y.selectNodeContents(b.firstChild); s.selectNodeContents(b.lastChild); return [b, kutu(y), kutu(s)]; });
    for (const [b, y, s] of ol) { if (!bin(y)) dolu.push(y); else b.classList.add('dar'); }
    for (const [b, y, s] of ol) { if (b.classList.contains('dar')) { const k = [s[0], y[1], s[2], y[3]]; if (bin(k)) b.classList.add('yok'); else dolu.push(k); } else if (bin(s, y)) b.classList.add('yok'); else dolu.push(s); }
  }
  // o an geçen sürünün yolu: kesik parlak çizgi, ucunda ok
  function gecitCiz(yol) {
    const l = yol.map(([x, z]) => [px(x), px(z)]), [a, b, d] = l, u = Math.atan2(d[1] - b[1], d[0] - b[0]);
    c.save(); c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...b, ...d);
    c.strokeStyle = 'rgba(4,20,34,.75)'; c.lineWidth = 11; c.stroke(); c.strokeStyle = '#ffe27a'; c.lineWidth = 5; c.setLineDash([14, 13]); c.stroke(); c.setLineDash([]);
    c.translate(...d); c.rotate(u); c.beginPath(); c.moveTo(16, 0); c.lineTo(-9, -12); c.lineTo(-9, 12); c.closePath(); c.fillStyle = '#ffe27a'; c.fill(); c.restore();
  }
  // dip kabartması: radarın taradığı yer açık, taranmamış yer loş görünür; saniyede bir tazelenir
  let zm = null, zmAn = '', zk = null, zkAn = -1e9;
  function zeminCiz(d, resim, yarim, an) {
    const gor = d.mera.noktalar.filter((n) => !gizli(d.meraId, n)), a = d.meraId + gor.length;
    if (zmAn !== a) { zmAn = a; zkAn = -1e9; const m = { ...d.mera, noktalar: gor }; zm = meraZemini({ gen: GEN, derin: (x, z) => derinlikAl(m, x, z), kara: (d.engel ?? []).filter(([, , r, burun]) => r >= 5 && r !== 8.5 && !burun), n: grafik.telefon ? 180 : 260 }); }
    if (an - zkAn > 1000) { zkAn = an; zk ??= Object.assign(document.createElement('canvas'), { width: 450, height: 450 }); const k = zk.getContext('2d'); k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, 450, 450); if (resim) { k.drawImage(resim, yarim - GEN, yarim - GEN, GEN * 2, GEN * 2, 0, 0, 450, 450); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = 0.86; k.drawImage(zm, 0, 0, 450, 450); k.globalAlpha = 1; } }
    c.imageSmoothingQuality = 'high'; c.drawImage(zm, 0, 0, E, E); c.fillStyle = 'rgba(5,24,38,.4)'; c.fillRect(0, 0, E, E); c.drawImage(zk, 0, 0, E, E);
  }
  function ciz() {
    if (p.hidden) return; const d = bilgi(), an = performance.now(), { resim, yarim } = tarananDip();
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = bolge ? '#0c3a4b' : '#06222d'; c.fillRect(0, 0, E, E); if (bolge) { bolgeCiz(d, E / (kap.offsetWidth * Z)); return void setTimeout(ciz, 40); }
    c.strokeStyle = '#7dffdc14'; c.lineWidth = 1.5; for (let i = 0; i <= 10; i++) { const a = i * E / 10; c.beginPath(); c.moveTo(a, 0); c.lineTo(a, E); c.moveTo(0, a); c.lineTo(E, a); c.stroke(); }
    zeminCiz(d, resim, yarim, an); if (isi) { c.imageSmoothingQuality = 'high'; c.drawImage(isi, 0, 0, E, E); for (const g of gecenler()) if (g.id === tur) gecitCiz(g.yol); }
    // kara ve kayalıklar
    for (const [x, z, r, burun] of d.engel ?? []) { if (r < 5 || r === 8.5 || burun) continue; const X = px(x), Z = px(z), R = r / GEN * E / 2; c.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.2832, q = R * (0.94 + 0.07 * Math.sin(a * 3 + x) + 0.05 * Math.sin(a * 7 + z)); c.lineTo(X + Math.cos(a) * q, Z + Math.sin(a) * q); } c.save(); c.clip(); c.drawImage(zm, 0, 0, E, E); c.restore(); c.strokeStyle = '#f0e6bcb0'; c.lineWidth = 2.5; c.stroke(); }
    // av sahasının sınırı ve teknenin sonar halkaları
    c.strokeStyle = '#7dffdc44'; c.lineWidth = 3; c.setLineDash([12, 12]); c.beginPath(); c.arc(px(0), px(0), SAHA / GEN * E / 2, 0, 7); c.stroke(); c.setLineDash([]);
    const tx = px(d.tekne.x), tz = px(d.tekne.z), nab = (an % 2600) / 2600; c.strokeStyle = `rgba(125,255,220,${0.7 * (1 - nab)})`; c.lineWidth = 4; c.beginPath(); c.arc(tx, tz, 10 + nab * 110, 0, 7); c.stroke();
    d.mera.noktalar.forEach((n, i) => { c.strokeStyle = '#d8362a77'; c.lineWidth = 3; c.beginPath(); c.ellipse(px(n.x), px(n.z), n.r / GEN * E / 2, n.r / GEN * E / 2 * 0.93, i, 0.2, 6.2); c.stroke(); const b = dugmeler[i]; if (b && !gizli(d.meraId, n)) kaptanIsareti(c, parseFloat(b.style.left) / 100 * E, parseFloat(b.style.top) / 100 * E - E / (kap.offsetWidth * Z) * 17, E / (kap.offsetWidth * Z) * 9, i); });
    { const k = iskelePozu(d.meraId), u = Math.hypot(k.x, k.z), x = px(k.x / u * GEN * 0.93), z = px(k.z / u * GEN * 0.93), b = E / (kap.offsetWidth * Z); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#9ddcff'; c.strokeStyle = '#04202f'; c.lineWidth = 4 * b; for (const [m, dy, s] of [['⚓', -8, 20], [`İskele ${Math.round(Math.hypot(k.x - d.tekne.x, k.z - d.tekne.z))} m`, 10, 12]]) { c.font = `800 ${s * b}px system-ui`; const en = c.measureText(m).width / 2 + 5 * b, X = Math.max(en, Math.min(E - en, x)), ust = dy > 0 && Math.abs(tx - X) < en + 14 * b && Math.abs(tz - z - dy * b) < 24 * b ? -28 : dy; c.strokeText(m, X, z + ust * b); c.fillText(m, X, z + ust * b); } } // yazı kenarda kesilmez, teknenin altında kalmaz
    const s = E / (kap.offsetWidth * Z), dolu = []; for (const k of kerterizler(d.meraId)) { const u = Math.hypot(k.x, k.z), o = Math.min(u, GEN * 0.9), x = px(k.x / u * o), z = px(k.z / u * o); kerterizCiz(c, k.tur, x, z, s); c.font = `700 ${9.5 * s}px system-ui`; c.textAlign = k.x / u > 0.75 ? 'right' : k.x / u < -0.75 ? 'left' : 'center'; c.textBaseline = 'middle'; const kay = c.textAlign === 'right' ? 10 * s : c.textAlign === 'left' ? -10 * s : 0; c.strokeStyle = '#04202f'; c.lineWidth = 3 * s; c.fillStyle = '#ffe9c4';
      // yakın yerlerin adları üst üste binmesin: boş satır bulunur
      const en = c.measureText(k.ad).width, sol = x + kay - (c.textAlign === 'right' ? en : c.textAlign === 'left' ? 0 : en / 2), bos = (y) => !dolu.some((q) => Math.abs(q[1] - y) < 11 * s && sol < q[2] && sol + en > q[0]);
      const y = [14, -14, 26, -26, 38].map((v) => z + v * s).find(bos) ?? z + 14 * s; dolu.push([sol, y, sol + en]); c.strokeText(k.ad, x + kay, y); c.fillText(k.ad, x + kay, y); }
    c.save(); c.translate(tx, tz); c.rotate(-d.tekne.h); c.scale(s * 1.5, s * 1.5); c.fillStyle = '#f3ead6'; c.strokeStyle = '#2c6e9b'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -11); c.quadraticCurveTo(5.5, -4, 4.5, 8); c.lineTo(-4.5, 8); c.quadraticCurveTo(-5.5, -4, 0, -11); c.fill(); c.stroke(); c.restore();
    for (const b of d.filo ?? []) { const x = px(b.x), z = px(b.z); if (!b.g.visible || x < 0 || z < 0 || x > E || z > E) continue; c.save(); c.translate(x, z); c.rotate(-b.h); c.fillStyle = '#ffe9b0'; c.beginPath(); c.moveTo(0, -7 * s); c.lineTo(3.5 * s, 5 * s); c.lineTo(-3.5 * s, 5 * s); c.fill(); c.restore(); c.font = `600 ${9.5 * s}px system-ui`; c.textAlign = 'center'; c.fillStyle = '#ffe9b0'; if (kap.offsetWidth > 460 && !d.mera.noktalar.some((n) => Math.abs(px(n.x) - x) < 75 * s && Math.abs(px(n.z) - z) < 42 * s)) c.fillText(b.ad, x, z + 12 * s); }
    if (d.hedef) hedefBayragi(c, px(d.hedef[0]), px(d.hedef[1]), s * 9, an);
    if (imlec) { const x = px(imlec[0]), z = px(imlec[1]), b = s * 15; c.strokeStyle = '#ffd166'; c.setLineDash([8, 8]); c.lineWidth = 2.5 * s * 0.7; c.beginPath(); c.moveTo(tx, tz); c.lineTo(x, z); c.stroke(); c.setLineDash([]); c.lineWidth = 2 * s; c.beginPath(); c.arc(x, z, b, 0, 7); for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(x + a * b * 0.6, z + e * b * 0.6); c.lineTo(x + a * b * 1.5, z + e * b * 1.5); } c.stroke(); }
    if (++no % 3) return void requestAnimationFrame(ciz); setTimeout(ciz, 30);
  }
  function ac() { if (!p.hidden) return; p.hidden = false; const d = bilgi(); goster(!!(d.bagli || d.yol)); ciz(); }
  function kapat() { if (p.hidden) return; p.hidden = true; kapandi?.(); }
  // yakınlaştırma: iki parmak, tekerlek, kolda dokunmatik yüzey ya da R2 ile L2. ox, oy: görünen köşenin yeri (0..1)
  let Z = 1, ox = 0, oy = 0, adT = 0, kayT = 0, kay = false, sonSec = null, iz = null; const par = new Map();
  function yerles() {
    const s = 1 - 1 / Z; ox = Math.max(0, Math.min(s, ox)); oy = Math.max(0, Math.min(s, oy));
    kat.style.setProperty('--z', Z); kat.style.transform = Z === 1 ? '' : `translate(${-ox * Z * 100}%,${-oy * Z * 100}%) scale(${Z})`;
  }
  function yakinlas(k, fx, fy) {
    const z = Math.max(1, Math.min(3, Z * k)); if (z === Z) return;
    ox += fx / Z - fx / z; oy += fy / Z - fy / z; Z = z; yerles(); clearTimeout(adT); adT = setTimeout(() => { if (!p.hidden) ayikla(); }, 160);
  }
  const ora = (x, y) => { const r = kap.getBoundingClientRect(); return [(x - r.left) / r.width, (y - r.top) / r.height]; };
  function gorunsun(x, y) { if (Z === 1) return; const k = 0.18 / Z, g = 1 / Z; ox = Math.min(x - k, Math.max(ox, x + k - g)); oy = Math.min(y - k, Math.max(oy, y + k - g)); yerles(); }
  kap.addEventListener('wheel', (e) => { if (turS.contains(e.target)) return; e.preventDefault(); yakinlas(Math.exp(-e.deltaY * 0.0022), ...ora(e.clientX, e.clientY)); }, { passive: false });
  kap.addEventListener('pointerdown', (e) => { if (turS.contains(e.target)) return; if (e.isPrimary) { par.clear(); kay = false; kayT = 0; } par.set(e.pointerId, [e.clientX, e.clientY]); });
  addEventListener('pointermove', (e) => {
    const a = par.get(e.pointerId); if (!a) return; const yeni = [e.clientX, e.clientY], b = [...par].find(([i]) => i !== e.pointerId)?.[1], w = kap.offsetWidth;
    if (!b) { if (Z === 1 || (!kay && Math.hypot(yeni[0] - a[0], yeni[1] - a[1]) < 8)) return; kay = true; ox -= (yeni[0] - a[0]) / w / Z; oy -= (yeni[1] - a[1]) / w / Z; yerles(); } else {
      kay = true; const u = Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])), v = Math.max(20, Math.hypot(yeni[0] - b[0], yeni[1] - b[1]));
      yakinlas(v / u, ...ora((yeni[0] + b[0]) / 2, (yeni[1] + b[1]) / 2)); ox -= (yeni[0] - a[0]) / 2 / w / Z; oy -= (yeni[1] - a[1]) / 2 / w / Z; yerles();
    }
    par.set(e.pointerId, yeni);
  });
  for (const ad of ['pointerup', 'pointercancel']) addEventListener(ad, (e) => { if (par.delete(e.pointerId) && kay) kayT = performance.now(); });
  kap.addEventListener('click', (e) => { if (e.isTrusted && kayT && performance.now() - kayT < 350) { e.stopPropagation(); e.preventDefault(); } }, true); // sürükleme yer seçmez
  function kolla(v, dt) {
    if (p.hidden || !v) return void (iz = null);
    const s = kat.querySelector('.kolodak'); if (s !== sonSec) { sonSec = s; if (s) gorunsun(parseFloat(s.style.left) / 100, parseFloat(s.style.top) / 100); }
    const n = bolge ? (imk ?? imlec)?.map((q) => q / 100) : imlec?.map((q) => px(q) / E), o = n && Z > 1 ? [(n[0] - ox) * Z, (n[1] - oy) * Z] : n ?? [0.5, 0.5];
    const g = (v.r2 > 0.1 ? v.r2 : 0) - (v.l2 > 0.1 ? v.l2 : 0); if (g) yakinlas(Math.exp(g * dt * 1.6), ...o);
    if (v.dokX == null || v.dok2X == null) { if (v.dokX != null && iz?.length === 2 && Z > 1) { ox -= (v.dokX - iz[0]) / Z; oy -= (v.dokY - iz[1]) * 0.56 / Z; yerles(); } iz = v.dokX == null ? null : [v.dokX, v.dokY]; return; }
    const u = Math.max(0.08, Math.hypot(v.dokX - v.dok2X, (v.dokY - v.dok2Y) * 0.56)); if (iz?.length === 1) yakinlas(u / iz[0], ...o); iz = [u];
  }
  let imk = null; // tüm haritada çubuğun gezdiği yer
  // kolda sağ çubuk imleci gezdirir
  p.imlec = ([x, y], dt) => { if (!x && !y) return; if (bolge) { const b = imk ?? imlec ?? YORE[bilgi().meraId]; imk = [Math.max(0, Math.min(100, b[0] + x * dt * 45 / Z)), Math.max(0, Math.min(100, b[1] + y * dt * 45 / Z))]; yoreSecildi(yakinYore(...imk)); gorunsun(imk[0] / 100, imk[1] / 100); p.odak = gitD; return; } const b = imlec ?? [bilgi().tekne.x, bilgi().tekne.z]; sec(b[0] + x * dt * 200 / Z, b[1] + y * dt * 200 / Z); gorunsun(px(imlec[0]) / E, px(imlec[1]) / E); p.odak = gitD; };
  addEventListener('keydown', (e) => { if (e.code === 'Escape' && !p.hidden) kapat(); });
  return { ac, kapat, kolla, get acik() { return !p.hidden; } };
}
