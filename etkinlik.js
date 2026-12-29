// Oyun kaydı: kim ne zaman girdi, ne kadar oynadı, hangi merada kaldı, ne tuttu. Yalnız teknenin yöneticisi görür (firestore.rules, iz).
// Konuşma, yazışma ve yer bilgisi tutulmaz. Kayıt önce cihazda durur; bulut kabul etmezse sırada bekler, oyunu hiç etkilemez.
import { kayit } from './kayit.js';
import { bulut } from './bulut.js';
import { SURUM } from './surum.js';

// düğme kullanımı: yalnız oyun düğmesinin adı ve kaç kez basıldığı. K: klavye, P: oyun kolu, D: ekran düğmesi
const TUS_AD = { Space: 'Sar', Enter: 'At / hızlı sar', ArrowUp: 'Tasmala / ileri', ArrowDown: 'Kamışı indir / geri', KeyB: 'Telini aç', KeyN: 'Demir / kapı', KeyG: 'Otur', KeyF: 'Yemle / kepçe', Tab: 'Takım', KeyR: 'Olta al', KeyV: 'Oltayı kaldır', KeyX: 'Kullan', KeyT: 'Dümen', KeyO: 'Oda', KeyK: 'Evet', KeyE: 'Kalama sık', KeyQ: 'Kalama gevşet', Digit0: 'Yayın', Digit1: 'Ayrıntılar', Digit2: 'Çömel', KeyU: 'Hazır söz', KeyP: 'Harita', Digit9: 'Sualtı kamerası', KeyM: 'Mikrofon', KeyL: 'Ses', KeyC: 'Bas konuş', KeyY: 'Sohbet', KeyJ: 'Skor', KeyH: 'Tuş listesi', KeyZ: 'Saat', KeyI: 'Çanta', Escape: 'Bırak' };
const KOL_AD = { carpi: '✕', daire: '◯', kare: '▢', ucgen: '△', yt: 'Yukarı ok', at: 'Aşağı ok', sg: 'Sağ ok', sl: 'Sol ok', pad: 'Dokunmatik yüzey', mik: 'Mikrofon', create: 'Create', options: 'Options', l1: 'L1', r1: 'R1', l2: 'L2', r2: 'R2', l3: 'L3', r3: 'R3' };
export const dugmeAdi = (k) => { const a = k.slice(2); return k[0] === 'K' ? `${TUS_AD[a] ?? 'tuş'} (${a.replace(/^Key|^Digit/, '')})` : k[0] === 'P' ? `Kol ${KOL_AD[a] ?? a}` : `Ekran: ${a}`; };

const ARA = 5, BOSTA = 300, KOPUK = 180000, SIRA_EN = 20, OLAY_EN = 100; // sn: bakma aralığı, kıpırdamadan geçen bu süreden sonrası sayılmaz; ms: bu kadar kopunca yeni giriş
const anahtar = (id) => 'balik-iz-' + id;
const oku = (id) => { try { const v = JSON.parse(localStorage.getItem(anahtar(id))); return Array.isArray(v) ? v.filter((x) => x && Number.isFinite(x.b)) : []; } catch { return []; } };

// durum(): { mera, yer: 'tekne'|'kiyi'|'giris', im (kıpırtı izi), tl, telefon }
export function etkinlikKur({ durum }) {
  let id = null, l = [], su = null, sonIm = '', imT = 0, sonTl = null, sonYer = '', sonMera = '', gor = null, gonT = 0, gidiyor = false, dur = 0, yazT = 0, bosIm = '', bosT = 0;
  const yaz = () => { if (id) try { localStorage.setItem(anahtar(id), JSON.stringify(l.slice(-SIRA_EN))); } catch { /* yer yok: bu giriş yalnız buluta gider */ } };
  const olay = (kod, deger) => { if (!su) return; su.o.push([Math.round((Date.now() - su.b) / 60000), kod, String(deger).slice(0, 24)]); if (su.o.length > OLAY_EN) su.o.shift(); };
  function basla() {
    const n = Date.now(), d = durum(), son = l.at(-1);
    if (son && !son.e && n - son.s < KOPUK) su = son; // sayfa yenilendi: aynı giriş sürer
    else { if (son) son.e = 1; su = { b: n, s: n, n: 0, m: {}, y: {}, a: 0, g: 0, kz: 0, hr: 0, o: [], c: d.telefon ? 't' : 'b', v: SURUM.no, e: 0 }; l.push(su); l = l.slice(-SIRA_EN); }
    gor = new Set(kayit.hepsi().map((b) => b[0])); sonTl = d.tl; sonYer = d.yer; sonMera = d.mera; sonIm = ''; imT = 0; gonT = 40;
  }
  const bas = (ad) => { if (!su) return; const t = su.t ??= {}; if (t[ad] || Object.keys(t).length < 45) t[ad] = (t[ad] ?? 0) + 1; };
  // "Bu sözü bildir": yalnız kaptanın sözü yazılır, oyuncunun sorusu yazılmaz. Bir girişte en çok beş
  const bildirim = (s) => { if (!su || su.o.filter((x) => x[1] === 'k').length >= 5) return false; su.o.push([Math.round((Date.now() - su.b) / 60000), 'k', String(s).slice(0, 220)]); if (su.o.length > OLAY_EN) su.o.shift(); yaz(); return true; };
  const bitir = () => { if (su) { su.e = 1; su = null; yaz(); } };
  function kisi() { // yalnız kullanıcı adıyla girenler
    const y = kayit.uye && !kayit.uye.gecmez ? kayit.id : null;
    if (y !== id) { bitir(); id = y; l = id ? oku(id) : []; }
    return id;
  }
  function bak() {
    { const d = durum(); if (d.im !== bosIm) { bosIm = d.im; bosT = 0; } else bosT += ARA; if (d.yer === 'giris') bosT = BOSTA; }
    if (!kisi()) return;
    if (document.hidden) { if (su && Date.now() - su.s > KOPUK) { bitir(); yolla(); } return; }
    const d = durum();
    if (su && Date.now() - su.s > KOPUK) bitir(); // bilgisayar uyumuş ya da pencere uzun süre arkada kalmış
    if (!su) { if (d.yer === 'giris') return; basla(); }
    su.s = Date.now();
    if (d.im !== sonIm) { sonIm = d.im; imT = 0; } else imT += ARA;
    if (imT < BOSTA) { su.n += ARA; su.m[d.mera] = (su.m[d.mera] ?? 0) + ARA; su.y[d.yer] = (su.y[d.yer] ?? 0) + ARA; }
    if (d.mera !== sonMera) { sonMera = d.mera; olay('m', d.mera); }
    if (d.yer !== sonYer) { sonYer = d.yer; olay('y', d.yer); }
    if (Number.isFinite(d.tl)) { const f = Math.round(d.tl - (sonTl ?? d.tl)); if (f > 0) { su.kz += f; olay('+', f); } else if (f < 0) { su.hr -= f; olay('-', -f); } sonTl = d.tl; }
    if ((yazT += ARA) >= 30) { yazT = 0; yaz(); }
    if ((gonT -= ARA) <= 0) { gonT = 300; yolla(); }
  }
  // tutulan balık: buluttan gelen eskiler sayılmaz
  kayit.dinle(() => {
    if (!su || kayit.id !== id) return;
    for (const b of kayit.hepsi()) if (!gor.has(b[0])) { gor.add(b[0]); if (b[3] >= su.b - 60000) { su.a++; su.g = Math.round((su.g + b[2]) * 1000) / 1000; olay('b', b[1] + ' ' + b[2]); } }
  });
  async function yolla() {
    if (gidiyor || !id || Date.now() < dur || navigator.onLine === false) return;
    gidiyor = true; const kim = id, g = l.filter((x) => x.gs !== x.s + ':' + x.e && x.n >= 30).slice(-10), iz = g.map((x) => x.s + ':' + x.e); // yarım dakikadan kısa uğrama yazılmaz
    try {
      if (g.length) await bulut.etkinlikYolla(g);
      g.forEach((x, i) => { x.gs = iz[i]; });
      if (kim === id) { l = l.filter((x) => x === su || x.gs !== x.s + ':' + x.e || !x.e); yaz(); }
    } catch (e) { dur = Date.now() + (e.kod === 403 ? 3600000 : 60000); } // kural daha yayınlanmamışsa saatte bir denenir
    gidiyor = false;
  }
  setInterval(bak, ARA * 1000);
  addEventListener('pagehide', () => { yaz(); });
  addEventListener('visibilitychange', () => { if (document.hidden && su) { yaz(); yolla(); } });
  return { bas, bildirim, get oynuyor() { return bosT < BOSTA; }, yolla, get simdi() { return su; }, get sirada() { return l; } };
}

// ---------- yöneticinin ekranı için özet ----------
export const sure = (sn) => { const d = Math.round(sn / 60); return d < 60 ? `${d} dk` : `${Math.floor(d / 60)} sa${d % 60 ? ` ${d % 60} dk` : ''}`; };
export function ozetle(girisler, simdi = Date.now()) {
  const gun = 86400000, bas = new Date(simdi); bas.setHours(0, 0, 0, 0);
  const t = (l, k) => l.reduce((a, x) => a + (x[k] || 0), 0), son = Math.max(...girisler.map((x) => x.s));
  const dugme = {}; for (const x of girisler) for (const [d, n] of Object.entries(x.t ?? {})) dugme[d] = (dugme[d] ?? 0) + n;
  const hafta = girisler.filter((x) => x.b > simdi - 7 * gun), ay = girisler.filter((x) => x.b > simdi - 30 * gun), mera = {}, saat = Array(24).fill(0);
  for (const x of ay) {
    for (const [m, n] of Object.entries(x.m)) mera[m] = (mera[m] ?? 0) + n;
    for (let a = x.b; a < x.s; a += 600000) saat[new Date(a).getHours()]++;
  }
  return { son, oyunda: girisler.some((x) => !x.e && simdi - x.s < 420000), bugun: t(girisler.filter((x) => x.b >= bas.getTime()), 'n'), hafta: t(hafta, 'n'), ay: t(ay, 'n'), giris: ay.length, balik: t(ay, 'a'), kg: t(ay, 'g'), mera: Object.entries(mera).sort((a, b) => b[1] - a[1]), saat, dugme: Object.entries(dugme).sort((a, b) => b[1] - a[1]) };
}
