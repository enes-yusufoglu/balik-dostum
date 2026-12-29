// İzmir Büyükşehir Belediyesi açık verisi: balık halinin günlük en az ve en çok fiyatı.
// Bülten her gün çıkmaz; en son çıkanı bulana kadar gün gün geri gidilir. Erişilemezse son bilinen, o da yoksa oyundaki sabit liste kullanılır.
const ADRES = 'https://openapi.izmir.bel.tr/api/ibb/halfiyatlari/balik/', DEPO = 'balik-hal-bulten';
const sade = (s) => String(s).toLocaleUpperCase('tr').replace(/[İÇŞĞÜÖ]/g, (h) => ({ İ: 'I', Ç: 'C', Ş: 'S', Ğ: 'G', Ü: 'U', Ö: 'O' })[h]).replace(/[^A-Z]/g, '');
let B = null, surum = 0; // { t: 'YYYY-MM-DD', z: ne zaman bakıldı, f: { AD: [az, çok] } }
const dinleyen = new Set();
const gecerli = (b) => b && /^\d{4}-\d\d-\d\d$/.test(b.t) && b.f && Object.values(b.f).every((v) => Array.isArray(v) && v[0] > 0 && v[1] >= v[0] && v[1] < 20000) && Object.keys(b.f).length >= 15;
try { const b = JSON.parse(localStorage.getItem(DEPO)); if (gecerli(b)) B = b; } catch { /* yok */ }

// türün boyuna ve kökenine göre bültendeki adı
function ad(t, kg, cm, c) {
  switch (t) {
    case 'cipura': return c ? 'CIPURAKULTUR' : kg < 0.25 ? 'LIDAKIDENIZ' : '';
    case 'levrek': return c ? 'LEVREKKULTUR' : 'LEVREKDENIZ';
    case 'mercan': return kg < 0.5 ? 'MERCANKUCUKBOY' : 'MERCANBUYUKBOY';
    case 'barbun': return kg < 0.12 ? 'BARBUNTEKIR' : 'BARBUNKAYA';
    case 'lufer': return cm < 13 ? '' : cm < 20 ? 'LUFERKUCUK' : cm < 35 ? 'LUFERDENIZ' : 'KOFANADENIZ';
    case 'istavrit': return cm < 14 ? 'KRACADENIZ' : cm < 22 ? 'ISTAVRITDENIZ' : 'ISTAVRITSARIKANAT';
    case 'tekir': return 'BARBUNTEKIR';
    default: return { palamut: 'PALAMUTTORIKDENIZ', karagoz: 'KARAGOZDENIZ', kirlangic: 'KIRLANGICDENIZ', lahoz: 'LAHOZDENIZ', tranca: 'TRANCADENIZ', mirmir: 'MIRMIRDENIZ', akya: 'AKYADENIZ', zargana: 'ZARGANADENIZ', sarpa: 'SARPADENIZ', izmarit: 'IZMARITDENIZ', kolyoz: 'KOLYOZDENIZ', kupes: 'KUPEZDENIZ', kefal: 'KEFALDENIZ', isparoz: 'ISPAROZDENIZ', hani: 'HANOSDENIZ' }[t] ?? '';
  }
}
// kilo fiyatı (TL): bültende varsa en az ile en çok arasında, balığın irisi üst uca yakın; yoksa null
export function canliFiyat(t, kg, cm, c, iri) {
  const v = B?.f[ad(t, kg, cm, c)]; return v ? v[0] + (v[1] - v[0]) * (0.25 + 0.55 * iri) : null;
}
export const bulten = () => (B ? new Date(B.t + 'T12:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
export const fiyatSurum = () => surum;
export const fiyatDinle = (f) => dinleyen.add(f);

const gunYaz = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let calisiyor = false;
export async function fiyatGetir() {
  if (calisiyor || (B && Date.now() - B.z < 3 * 3600e3)) return; calisiyor = true;
  try {
    for (let i = 0; i < 12; i++) {
      const gun = gunYaz(new Date(Date.now() - i * 864e5));
      if (B?.t === gun) { B.z = Date.now(); break; }
      const y = await fetch(ADRES + gun, { signal: AbortSignal.timeout(8000), credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (y.status !== 200) continue;
      const f = {}; for (const m of (await y.json())?.HalFiyatListesi ?? []) { const a = +m.AsgariUcret, u = +m.AzamiUcret; if (a > 0 && u >= a) f[sade(m.MalAdi)] = [Math.round(a), Math.round(u)]; }
      const yeni = { t: gun, z: Date.now(), f }; if (!gecerli(yeni)) continue;
      B = yeni; surum++; break;
    }
    if (B) { try { localStorage.setItem(DEPO, JSON.stringify(B)); } catch { /* yer yok */ } if (surum) dinleyen.forEach((g) => g()); }
  } catch { /* ağ yok: eldeki fiyatla sürer */ }
  calisiyor = false;
}
