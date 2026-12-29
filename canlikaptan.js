// Kaptanın canlı cevabı: yazılan ya da söylenen serbest soru ara sunucuya (kaptan-sunucu), oradan Claude'a gider. Varsayılan kapalıdır.
// Giden: soru, son üç konuşma ve o anki deniz durumu. Ad, kullanıcı adı ve oda gitmez. Cevap gelmezse oyun hazır sözüne döner; balığa, oltaya, paraya dokunmaz.
import { KAPTAN_SUNUCU } from './bulutayar.js';
import { ayar } from './ayar.js';
import { SOZ, kayitsiz } from './kaptansoz.js';
import { TURLER, YEMLER, noktaBul, derinlikAl } from './turler.js';
import { gorunum, coz, ALANLAR } from './gorunum.js';
import { hitap } from './hitap.js';

const SURE = 6000, GUNLUK = 20; // ms; sunucu da aynı günlük sayıyı uygular
const oku = (k) => { try { return localStorage.getItem(k) ?? ''; } catch { return ''; } }, yaz = (k, v) => { try { localStorage.setItem(k, v); } catch { /* yer yok: yalnız bu açılışta sayılır */ } };
let kim = '', hazir = null, durAn = 0, gecmis = [], no = 0, sayi = 0, gun = '';
const kimim = () => { if (!kim) { kim = oku('balik-canli-kim'); if (!/^[a-z0-9]{8,24}$/.test(kim)) { kim = Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) => (x % 36).toString(36)).join(''); yaz('balik-canli-kim', kim); } } return kim; };
function kalan() { const b = new Date().toISOString().slice(0, 10); if (b !== gun) { gun = b; const [g, n] = oku('balik-canli-gun').split(' '); sayi = g === b ? Number(n) || 0 : 0; } return GUNLUK - sayi; }

export const canli = {
  get kurulu() { return !!KAPTAN_SUNUCU; },
  get acik() { return !!KAPTAN_SUNUCU && ayar.canli === 1; },
  get hazir() { return hazir; }, // null: daha sorulmadı
  // anahtar takılı mı; ayar açılınca sorulur
  async yokla() { try { const c = await fetch(KAPTAN_SUNUCU, { signal: AbortSignal.timeout(SURE), cache: 'no-store' }); hazir = !!(await c.json()).hazir; } catch { hazir = false; } durAn = hazir ? 0 : Date.now() + 300000; return hazir; },
  // hazır sözle verilen cevaplar da konuşmanın parçasıdır
  ekle(s, c) { if (this.acik && s && c) gecmis = [...gecmis, { s: s.slice(0, 200), c: c.slice(0, 320) }].slice(-3); },
  // { id } ya da { neden: 'kisisel' | 'sinir' | 'yok' }
  async sor(soru, durum) {
    if (!this.acik || navigator.onLine === false || Date.now() < durAn) return { neden: 'yok' }; if (kalan() <= 0) return { neden: 'sinir' };
    try {
      sayi++; yaz('balik-canli-gun', gun + ' ' + sayi);
      const c = await fetch(KAPTAN_SUNUCU, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(SURE), body: JSON.stringify({ soru: soru.slice(0, 200), gecmis, durum, kim: kimim() }) });
      const y = await c.json(); if (y.hata === 'kisisel' || y.hata === 'sinir') return { neden: y.hata };
      if (typeof y.cevap !== 'string' || !y.cevap) { if (c.status === 503) { hazir = false; durAn = Date.now() + 300000; } return { neden: 'yok' }; }
      hazir = true; const h = hitap(), t = y.cevap.replaceAll('{h}', h).replace(/[{}]/g, '').slice(0, 340), s = t.charAt(0).toLocaleUpperCase('tr') + t.slice(1), id = 'canli' + (no = (no + 1) % 4);
      gecmis = [...gecmis, { s: soru.slice(0, 200), c: y.cevap }].slice(-3); SOZ[id] = s; kayitsiz.add(id); return { id, yazi: y.cevap };
    } catch { return { neden: 'yok' }; }
  },
  unut() { gecmis = gecmis.slice(0, -1); },
};

const OLTA = { hazir: 'olta toplu, suda değil', ucus: 'olta atılıyor', suzul: 'takım dibe iniyor', bekle: 'olta suda, tık bekliyor', vurdu: 'balık şu an vuruyor', cekim: 'balık oltada, çekiliyor', kaldir: 'balık yüzeyde, tekneye alınıyor', tuttun: 'balık az önce tekneye alındı' };
const VAKIT = { gece: 'gece', sabah: 'sabah', batim: 'akşam', gunduz: 'gündüz' }, DIP = { kum: 'kum', kaya: 'kaya', ot: 'otluk' };
const secili = (g, k) => { const v = ALANLAR.find((a) => a.k === k)?.liste[g[k]]; return typeof v === 'string' && !['Yok', 'Başörtüsü', 'Pardösü'].includes(v) ? v : ''; };
// d: { mera, tekne, hal, yem, taze, takili, yemSay, bekle, kova, vakit, yagmur, bulut, ruzgar, enerji, kisi, yol }
export function durumTopla(d) {
  const n = noktaBul(d.mera, d.tekne.x, d.tekne.z), g = coz(gorunum.kod || ''), iyi = Object.entries(n?.carpan ?? {}).filter(([k, v]) => v > 1 && TURLER[k]).sort((a, b) => b[1] - a[1]), bas = iyi.length ? iyi : Object.entries(d.mera.balik ?? {}).filter(([k]) => TURLER[k]).sort((a, b) => b[1] - a[1]), ad = (k) => TURLER[k]?.ad.split(' (')[0];
  return {
    yer: d.mera.ad.split(' · ')[0] + (n ? ', ' + n.ad : ''), tekne: d.yol, derin: Math.round(derinlikAl(d.mera, d.tekne.x, d.tekne.z)), dip: DIP[n?.dip ?? 'kum'], cikar: bas.slice(0, 5).map(([k]) => ad(k)),
    vakit: VAKIT[d.vakit] ?? '', hava: d.yagmur > 0.25 ? 'yağmurlu' : d.bulut > 0.6 ? 'kapalı' : d.bulut > 0.3 ? 'parçalı bulutlu' : 'açık', ruzgar: d.ruzgar > 0.7 ? 'sert' : d.ruzgar > 0.35 ? 'orta' : 'hafif',
    olta: OLTA[d.hal] ?? '', yem: (d.takili || d.hal !== 'hazir') ? (YEMLER[d.yem] ?? '').replace(/ \(.*/, '') : 'iğne boş', taze: d.takili ? Math.round(d.taze) : undefined, yemSay: d.yemSay, bekle: d.hal === 'bekle' ? Math.round(d.bekle / 60) : undefined,
    kova: d.kova.length, son: d.kova.slice(-3).map((f) => ad(f.t)).filter(Boolean), giyim: ['bas', 'gozluk', 'ust', 'dis'].map((k) => secili(g, k)).filter(Boolean), yorgun: d.enerji < 25 ? 'çok yorgun' : d.enerji < 55 ? 'biraz yorgun' : 'dinç', kisi: d.kisi,
  };
}
