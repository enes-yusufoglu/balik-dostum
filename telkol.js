// Telefonda kol: tarayıcı kolun jiroskopunu vermiyorsa kola takılı telefonun kendi hareketi okunur; titreşim gerekirse telefondan verilir.
import { kol } from './dualsense.js';
import { ayar, sakla } from './ayar.js';

const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const android = /Android/.test(navigator.userAgent), RAD = Math.PI / 180;
let dinler = false, sonAn = 0, izin = '', hata = [0, 0], onceG = null, son = null, durgun = 0;
let surum = { chrome: 0, android: 0 };
navigator.userAgentData?.getHighEntropyValues?.(['platformVersion', 'fullVersionList']).then((h) => {
  surum = { chrome: parseInt((h.fullVersionList ?? []).find((b) => /Chromium/.test(b.brand))?.version ?? 0, 10), android: android ? parseInt(h.platformVersion, 10) || 0 : 0 };
}).catch(() => {});

// Telefonun ekseni → ekranın sağı, yukarısı, dışı. Yan tutuş hangi yöne olursa olsun doğru çıkar
function ekrana([x, y, z]) { const a = (screen.orientation?.angle ?? window.orientation ?? 0) * RAD, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c, z]; }
// ekran ekseni → kolun ekseni; telefon kola eğik takılı olduğu için aradaki açı kadar çevrilir
function kola([r, u, d], aci) { const c = Math.cos(aci * RAD), s = Math.sin(aci * RAD), y = d, z = -u; return [r, y * c - z * s, z * c + y * s]; }

function olay(e) {
  const g = e.accelerationIncludingGravity, w = e.rotationRate; if (g?.x == null || w?.alpha == null) return;
  const an = performance.now(), yon = ios ? -1 : 1, G = [g.x * yon / 9.81, g.y * yon / 9.81, g.z * yon / 9.81];
  // tarayıcılar alpha, beta, gamma sırasında anlaşamıyor: yerçekiminin dönüşüne hangisi uyuyorsa o alınır
  const A = [[w.alpha, w.beta, w.gamma], [w.beta, w.gamma, w.alpha]];
  if (onceG && an - onceG.an < 100 && an > onceG.an) {
    const dt = (an - onceG.an) / 1000, n = Math.hypot(...G);
    if (n > 0.85 && n < 1.15) A.forEach(([p, q, r], i) => {
      const [a, b, c] = onceG.G, P = [(b * r - c * q) * RAD, (c * p - a * r) * RAD, (a * q - b * p) * RAD]; // dg/dt = g × ω
      hata[i] = hata[i] * 0.995 + G.reduce((t, v, k) => t + ((v - onceG.G[k]) / dt - P[k]) ** 2, 0);
    });
  }
  onceG = { an, G };
  const W = hata[0] < hata[1] * 0.8 ? A[0] : A[1], eg = ekrana(G);
  // duruş: ilk durgun saniyede telefonun kola göre açısı bulunur
  if (ayar.telAci == null) { if (Math.hypot(...W) > 12) durgun = an; else if (an - durgun > 700) ortala(eg); }
  const aci = ayar.telAci ?? 0, d = kola(ekrana(W), aci), i = kola(eg, aci);
  son = { gx: d[0], gy: d[1], gz: d[2], ax: i[0], ay: i[1], az: i[2], eg }; sonAn = an;
  if (telKol.acik) { kol._tepe.arti = Math.max(kol._tepe.arti, son.gx); kol._tepe.eksi = Math.min(kol._tepe.eksi, son.gx); }
}
function ortala(eg = son?.eg) {
  if (!eg) return false;
  ayar.telAci = Math.round(Math.atan2(eg[1], eg[2]) / RAD - (ayar.sifirEgim ?? 0)); sakla(); return true;
}
const dinle = (v) => { if (v === dinler) return; dinler = v; onceG = null; (v ? addEventListener : removeEventListener)('devicemotion', olay); if (!v) son = null; };

export const telKol = {
  ios, android,
  get var() { return 'DeviceMotionEvent' in window && navigator.maxTouchPoints > 0; },
  // kol sade bağlı, telefonun hareketi geliyor
  get acik() { return !!(ayar.telJiro && kol.duz && son && ayar.telAci != null && performance.now() - sonAn < 1000); },
  get egim() { return son; },
  ortala: () => ortala(),
  async ac(v, ilk = false) {
    if (v && typeof DeviceMotionEvent.requestPermission === 'function') {
      try { izin = await DeviceMotionEvent.requestPermission(); } catch { izin = 'dokun'; }
      if (izin !== 'granted') return false;
    }
    ayar.telJiro = v ? 1 : 0; if (v && !ilk) { delete ayar.telAci; durgun = performance.now(); } sakla(); dinle(!!v); return true;
  },
  durum() {
    if (kol.aygit?.opened) return `DualSense · ${kol.bluetooth ? 'Bluetooth' : 'kablo'} · jiroskop açık`;
    if (kol.duz) return kol.duz.ad + (telKol.acik ? ' · jiroskop telefondan' : ' · jiroskop yok');
    return 'Bağlı değil';
  },
  // kola doğrudan bağlanılamıyorsa nedeni
  engel() {
    if (navigator.hid) return '';
    if (ios) return 'iPhone ve iPad tarayıcıları kolun jiroskopunu oyunlara vermiyor. Aşağıdan telefonun jiroskopunu aç.';
    if (android) return `Bunun için Chrome 158 ve Android 17 gerekiyor.${surum.chrome ? ` Sende Chrome ${surum.chrome}${surum.android ? `, Android ${surum.android}` : ''} var.` : ''} O zamana kadar telefonun jiroskopunu kullanabilirsin.`;
    return 'Bu tarayıcı kola doğrudan bağlanamıyor. Chrome ya da Edge kullan.';
  },
};

kol.hareket = (v) => { if (!telKol.acik) return false; v.gx = son.gx; v.gy = son.gy; v.gz = son.gz; v.ax = son.ax; v.ay = son.ay; v.az = son.az; return true; };
// telefon titreşimi: şiddet, titreşimin dolu süresiyle verilir
let telTit = 0;
kol.telTitret = (sol, sag, oynatici) => {
  const yer = ayar.titYer ?? 'oto'; if (!navigator.vibrate) return true;
  if (yer === 'kol' || (yer === 'oto' && oynatici)) { if (telTit) { navigator.vibrate(0); telTit = 0; } return true; }
  const g = Math.min(1, Math.max(sol, sag * 0.7)), an = performance.now();
  if (g < 0.06) { if (telTit) navigator.vibrate(0); telTit = 0; } else if (an - telTit > 150) { telTit = an; const a = Math.max(6, Math.round(g * 40)), k = []; for (let t = 0; t < 200; t += 40) k.push(a, Math.max(1, 40 - a)); navigator.vibrate(g > 0.9 ? 200 : k); }
  return yer !== 'telefon';
};
if (ayar.telJiro && telKol.var) {
  dinle(true);
  // iPhone her açılışta dokunuşla izin ister
  if (typeof DeviceMotionEvent.requestPermission === 'function') addEventListener('click', () => telKol.ac(1, true), { once: true });
}
