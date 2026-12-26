// Büyük harita: kaptanın eski işaretleri, taranan dip ve teknen. Bir yere dokun, "Oraya gidelim" de, kaptan götürür.
import { derinlikAl, noktaBul } from './turler.js';
import { yolDisi, iskelePozu } from './iskele.js';
import { tarananDip, kaptanIsareti, hedefBayragi } from './radar.js';
import { cizim } from './simge.js';

const GEN = 150, E = 900, DIP = { kum: 'kum', kaya: 'taşlık', ot: 'erişte', camur: 'çamur' };
const stil = document.createElement('style');
stil.textContent = `#haritaPen{position:fixed;inset:0;margin:auto;width:min(94vw,calc(100dvh - 116px),760px);height:max-content;z-index:30;background:#0b2230f7;border:1px solid #ffd16655;border-radius:18px;box-shadow:0 14px 50px #000a;padding:8px;box-sizing:border-box;color:#eef6fa}
#haritaPen[hidden]{display:none} #haritaPen .kap{position:relative;border-radius:12px;overflow:hidden} #haritaPen canvas{display:block;width:100%;aspect-ratio:1;cursor:crosshair;touch-action:manipulation}
#haritaPen .nk{position:absolute;transform:translate(-50%,-50%);min-height:44px;min-width:44px;padding:26px 8px 2px;background:none;border:2px solid transparent;border-radius:12px;color:#fff4dc;font:700 14px "Segoe Print","Bradley Hand",cursive;text-shadow:0 1px 3px #000,0 0 6px #000;line-height:1.15;white-space:nowrap;cursor:pointer} #haritaPen .nk small{display:block;font:600 11.5px system-ui;color:#cfe4ec} #haritaPen .nk.sec{border-color:#ffd166}
#haritaPen .alt{display:flex;gap:8px;align-items:center;padding:8px 2px 0} #haritaPen .alt span{flex:1;font-size:15px;font-weight:600} #haritaPen .alt button{min-height:46px;padding:0 16px;font-size:15px;font-weight:700;display:flex;align-items:center;gap:7px;background:#2a4a5e;color:#eef6fa;border-radius:12px} #haritaPen .alt button svg{width:22px;height:22px} #haritaPen .alt .git{background:var(--altin);color:var(--koyu)} #haritaPen .alt .git:disabled{opacity:.4}
@media (max-height:520px){#haritaPen{display:flex;width:max-content;max-width:96vw;gap:8px;height:calc(100dvh - 20px)} #haritaPen[hidden]{display:none} #haritaPen .kap{height:100%;aspect-ratio:1} #haritaPen .alt{flex-direction:column;align-items:stretch;justify-content:flex-end;width:150px} #haritaPen .nk{font-size:11px;padding-top:20px}}`;
document.head.append(stil);

// engel: dunya.carpma; seçilen yer gidilebilir mi, değilse kaptanın cevabı
export function yerDenetle({ meraId, tekne, carpma }, x, z) {
  if (Math.hypot(x - tekne.x, z - tekne.z) < 9) return 'oradayiz';
  if ([0, 0.8, 1.57, 2.36].some((h) => carpma({ x, z, h }) > -3)) return meraId === 'kazikli' ? 'yasak' : 'kara';
  return yolDisi(meraId, x, z, true) > -3 ? 'uzak' : '';
}
// kaptanın işareti sınırın dışında kalıyorsa gidilebilen en yakın yere çekilir
export function isaretYeri(d, n) { for (let u = 1; u > 0.3; u -= 0.04) if (!['yasak', 'kara', 'uzak'].includes(yerDenetle(d, n.x * u, n.z * u))) return [n.x * u, n.z * u]; return [n.x, n.z]; }

export function haritaKur({ bilgi, git, S, kol, kapandi }) {
  const p = Object.assign(document.createElement('div'), { id: 'haritaPen', hidden: true }), kap = document.createElement('div'), t = document.createElement('canvas'), alt = document.createElement('div'), yazi = document.createElement('span');
  kap.className = 'kap'; alt.className = 'alt'; t.width = t.height = E; const c = t.getContext('2d');
  const dg = (sinif, simge, ad, f) => { const b = document.createElement('button'); b.className = sinif; b.innerHTML = cizim(simge) + `<span>${ad}</span>`; b.onclick = () => { b.blur(); f(); }; return b; };
  const gitD = dg('git', 'capa', 'Oraya gidelim', () => { if (!imlec) return; const [x, z] = imlec; kapat(); git(x, z); }), kapD = dg('', 'hayir', 'Kapat', () => kapat());
  alt.append(yazi, gitD, kapD); kap.append(t); p.append(kap, alt); document.body.append(p);
  let imlec = null, dugmeler = [], secili = -1, no = 0;
  const px = (v) => (v / GEN + 1) / 2 * E, sig = (v) => Math.max(-GEN + 4, Math.min(GEN - 4, v));
  function sec(x, z, i = -1) {
    const d = bilgi(); imlec = [sig(x), sig(z)]; secili = i; const [X, Z] = imlec, yok = yerDenetle(d, X, Z), n = noktaBul(d.mera, X, Z), m = Math.round(Math.hypot(X - d.tekne.x, Z - d.tekne.z));
    dugmeler.forEach((b, k) => b.classList.toggle('sec', k === i)); gitD.disabled = !!yok;
    yazi.textContent = yok ? { oradayiz: 'Zaten buradasın', yasak: 'Kafeslere çok yakın, avlanmak yasak', kara: 'Taşlık, tekne girmez', uzak: 'Av sahasının dışı' }[yok] : `${n ? n.ad + ' · ' : ''}${Math.round(derinlikAl(d.mera, X, Z))} m ${DIP[n?.dip ?? 'kum'] ?? ''} · ${m} m ötede`;
  }
  t.onclick = (e) => { const r = t.getBoundingClientRect(); S.secim?.(); sec(((e.clientX - r.left) / r.width * 2 - 1) * GEN, ((e.clientY - r.top) / r.height * 2 - 1) * GEN); };
  function kur() {
    const d = bilgi(); dugmeler.forEach((b) => b.remove());
    dugmeler = d.mera.noktalar.map((n, i) => { const b = document.createElement('button'), s = document.createElement('small'); b.className = 'nk'; b.textContent = n.ad; s.textContent = `${n.derin} m`; b.append(s); b.style.left = Math.max(9, Math.min(91, px(n.x) / E * 100)) + '%'; b.style.top = Math.max(5, Math.min(93, px(n.z) / E * 100)) + '%'; b.onclick = () => { S.secim?.(); sec(...isaretYeri(d, n), i); if (kol()) p.odak = gitD; }; kap.append(b); return b; });
  }
  function ciz() {
    if (p.hidden) return; const d = bilgi(), an = performance.now(), { resim, yarim } = tarananDip();
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#06222d'; c.fillRect(0, 0, E, E);
    c.strokeStyle = '#7dffdc14'; c.lineWidth = 1.5; for (let i = 0; i <= 10; i++) { const a = i * E / 10; c.beginPath(); c.moveTo(a, 0); c.lineTo(a, E); c.moveTo(0, a); c.lineTo(E, a); c.stroke(); }
    if (resim) c.drawImage(resim, yarim - GEN, yarim - GEN, GEN * 2, GEN * 2, 0, 0, E, E);
    // av sahasının sınırı ve teknenin sonar halkaları
    c.strokeStyle = '#7dffdc44'; c.lineWidth = 3; c.setLineDash([12, 12]); c.beginPath(); c.arc(px(0), px(0), 130 / GEN * E / 2, 0, 7); c.stroke(); c.setLineDash([]);
    const tx = px(d.tekne.x), tz = px(d.tekne.z), nab = (an % 2600) / 2600; c.strokeStyle = `rgba(125,255,220,${0.7 * (1 - nab)})`; c.lineWidth = 4; c.beginPath(); c.arc(tx, tz, 10 + nab * 110, 0, 7); c.stroke();
    d.mera.noktalar.forEach((n, i) => { c.strokeStyle = '#d8362a77'; c.lineWidth = 3; c.beginPath(); c.ellipse(px(n.x), px(n.z), n.r / GEN * E / 2, n.r / GEN * E / 2 * 0.93, i, 0.2, 6.2); c.stroke(); const b = dugmeler[i]; if (b) kaptanIsareti(c, parseFloat(b.style.left) / 100 * E, parseFloat(b.style.top) / 100 * E - E / kap.offsetWidth * 9, E / kap.offsetWidth * 9, i); });
    { const k = iskelePozu(d.meraId), u = Math.hypot(k.x, k.z), x = px(k.x / u * GEN * 0.93), z = px(k.z / u * GEN * 0.93), b = E / kap.offsetWidth; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#9ddcff'; c.strokeStyle = '#04202f'; c.lineWidth = 4 * b; for (const [m, dy, s] of [['⚓', -8, 20], [`İskele ${Math.round(Math.hypot(k.x - d.tekne.x, k.z - d.tekne.z))} m`, 10, 12]]) { c.font = `800 ${s * b}px system-ui`; c.strokeText(m, x, z + dy * b); c.fillText(m, x, z + dy * b); } }
    const s = E / kap.offsetWidth; c.save(); c.translate(tx, tz); c.rotate(-d.tekne.h); c.scale(s * 1.5, s * 1.5); c.fillStyle = '#f3ead6'; c.strokeStyle = '#2c6e9b'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -11); c.quadraticCurveTo(5.5, -4, 4.5, 8); c.lineTo(-4.5, 8); c.quadraticCurveTo(-5.5, -4, 0, -11); c.fill(); c.stroke(); c.restore();
    if (d.hedef) hedefBayragi(c, px(d.hedef[0]), px(d.hedef[1]), s * 9, an);
    if (imlec) { const x = px(imlec[0]), z = px(imlec[1]), b = s * 15; c.strokeStyle = '#ffd166'; c.setLineDash([8, 8]); c.lineWidth = 2.5 * s * 0.7; c.beginPath(); c.moveTo(tx, tz); c.lineTo(x, z); c.stroke(); c.setLineDash([]); c.lineWidth = 2 * s; c.beginPath(); c.arc(x, z, b, 0, 7); for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(x + a * b * 0.6, z + e * b * 0.6); c.lineTo(x + a * b * 1.5, z + e * b * 1.5); } c.stroke(); }
    if (++no % 3) return void requestAnimationFrame(ciz); setTimeout(ciz, 30);
  }
  function ac() { if (!p.hidden) return; p.hidden = false; imlec = null; secili = -1; kur(); gitD.disabled = true; yazi.textContent = kol() ? 'Sağ çubukla ya da ✕ ile yer seç' : 'Gitmek istediğin yere dokun'; const h = bilgi().hedef; if (h) sec(...h); ciz(); }
  function kapat() { if (p.hidden) return; p.hidden = true; kapandi?.(); }
  // kolda sağ çubuk imleci gezdirir
  p.imlec = ([x, y], dt) => { if (!x && !y) return; const b = imlec ?? [bilgi().tekne.x, bilgi().tekne.z]; sec(b[0] + x * dt * 110, b[1] + y * dt * 110); p.odak = gitD; };
  addEventListener('keydown', (e) => { if (e.code === 'Escape' && !p.hidden) kapat(); });
  return { ac, kapat, get acik() { return !p.hidden; } };
}
