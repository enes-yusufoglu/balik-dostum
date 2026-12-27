// Kamış ve makinenin yıpranması. Saf hesap: çizim ve oyun durumu yok, node ile ölçülür.
// Her parçanın iki sayısı var: d sağlamlık (0 kırık), b bakım (yalnız makine: yağ ve tuz).
const kis = (v, a, b) => (v < a ? a : v > b ? b : v);
export const DEDE = 'eski'; // dededen kalanlar kırılıp çöpe gitmez: kimse oltasız kalmaz
export const MAKINE_KALITE = { eski: 1, kucuk: 1, ares: 2, buyuk: 2, m8000: 3, m10000: 3, sienna25: 1, sienna40: 2, ninja25: 2, ninja40: 2, battle60: 3, battle80: 3 };
export const kaliteOf = (tablo, id, p) => (tablo === 'makine' ? MAKINE_KALITE[id] ?? 2 : p?.kalite ?? 2);
export const KALITE = ['Giriş', 'Orta', 'Üst'];
// kaliteli parça daha çok yüklenir ve zarar görmez: rahat taşıdığı yükün kaçta kaçına kadar yıpranmaz
export const RAHAT = [0.62, 0.85, 1.1];
// makaranın aldığı ip (metre): küçük makineye kalın misina az sığar
const HACIM = { eski: 6, kucuk: 10, ares: 18, buyuk: 32, m8000: 48, m10000: 72, sienna25: 10, sienna40: 18, ninja25: 10, ninja40: 17, battle60: 34, battle80: 50 };
export const kapasite = (makineId, misina) => Math.min(600, Math.round((HACIM[makineId] ?? 18) / (misina.mm * misina.mm) / 10) * 10);
// çantadaki yedekler: iğne ve köstek 10'lu, kurşun 5'li pakettir. Kaydı olmayan eski oyuncu dolu çantayla başlar
export const STOK_BASLA = { igne: 20, kostek: 15, kursun: 6 }, STOK_PAKET = { igne: 10, kostek: 10, kursun: 5 }, STOK_EN = 99;
export const IGNE_KALITE = ['', 'zayıf çelik', 'iyi çelik', 'karbon çelik'];
// iğne yükte kırılır ya da ucu açılır: kötü iğnede sık, iyisinde yok denecek kadar az
export const igneRisk = (igne, kilo) => [0, 0.09, 0.022, 0.005][igne.k ?? 2] * kis(0.35 + 2.2 * kilo / igne.kg, 0.35, 2.2);
export const IP_BOY = [100, 200, 300]; // satılan bobinler
export const yeni = () => ({ d: 100, b: 100 });

// saniyelik yıpranma. y: o anki çekişin parçanın taşıma gücüne oranı
export function kamisYipranma(y, kalite, dt) {
  const r = RAHAT[kalite - 1], asim = Math.max(0, y - r);
  return dt * ([0.035, 0.026, 0.02][kalite - 1] * kis(y, 0.15, 1) + kis(asim * asim * [0.6, 0.42, 0.3][kalite - 1], 0, 0.6));
}
// bakımsız makinede sürtünme artar, dişli daha çabuk aşınır; kayan kalamaya karşı kol çevirmek de dişliyi yer
export function makineYipranma(y, kalite, b, kayarkenSar, dt) {
  return (kamisYipranma(y, kalite, dt) + (kayarkenSar ? 0.03 * dt : 0)) * (1 + 1.5 * kis((45 - b) / 45, 0, 1));
}
// birden binen iri yük: tek seferlik hasar
export const darbeHasari = (y, kalite) => kis((y - RAHAT[kalite - 1] * 1.15) * [2.5, 1.8, 1.2][kalite - 1], 0, 5);
export const bakimDus = (metre, kalite) => metre * [0.05, 0.038, 0.028][kalite - 1]; // yağ ve tuz: sarılan metre başına
// ip: yükte yorulur, kayaya ve halata sürtününce çabuk incelir (örgü ip sürtünmeye daha dayanıksız). y: çekişin ipin taşıdığına oranı
export const ipYipranma = (y, orgu, dt) => dt * 0.1 * kis(y, 0.1, 1.6) * (orgu ? 0.85 : 1);
export const ipSurtme = (orgu, dt) => dt * (orgu ? 1.6 : 1.1);
// iğnenin ucu: her tutuşta biraz körelir, sert damakta ve kayada çok. Kör iğne zor oturur
export const sivriKayip = (k, damak, kilo) => [0, 2.2, 1.5, 1][k ?? 2] * (damak ? 1.7 : 1) * kis(0.8 + kilo / 6, 0.8, 1.8);
export const KOR = 35, sivriEtki = (s) => 1 - 0.25 * kis((55 - s) / 55, 0, 1);
export const sivriAdi = (s) => (s < 15 ? 'küt' : s < KOR ? 'kör' : s < 60 ? 'azalmış' : 'sivri'), ipAdi = (b) => (b < 12 ? 'kopmak üzere' : b < 30 ? 'incelmiş' : b < 60 ? 'yıpranmış' : 'sağlam');
// saniyede tutukluk olasılığı: 35'in altında başlar
export const tutukluk = (b, d) => (b < 35 ? 0.03 + 0.2 * (35 - b) / 35 : 0) + (d < 15 ? 0.08 : 0);

// yıpranmış parça zayıflar ve hissi azalır; 60'ın üstünde fark yok
const guc = (d) => 1 - 0.32 * kis((60 - d) / 60, 0, 1), his = (d) => 1 - 0.18 * kis((60 - d) / 60, 0, 1);
const kutu = new Map();
export function asinmis(tablo, id, p, h) {
  if (!h) return p;
  const d = Math.ceil(h.d / 5) * 5, b = tablo === 'makine' ? Math.ceil(h.b / 5) * 5 : 100;
  if (tablo === 'misina') { const c = Math.ceil(h.b / 5) * 5, a = id + c; if (c >= 60) return p; if (!kutu.has(a)) kutu.set(a, { ...p, kg: p.kg * guc(c) }); return kutu.get(a); }
  if (d >= 60 && b >= 40) return p;
  const a = tablo + id + d + '/' + b; let y = kutu.get(a);
  if (!y) {
    const yag = 1 - 0.22 * kis((40 - b) / 40, 0, 1);
    y = tablo === 'kamis' ? { ...p, guc: p.guc * guc(d), hassas: p.hassas * his(d) } : { ...p, drag: p.drag * guc(d), hiz: p.hiz * yag, hassas: p.hassas * his(d) * yag };
    kutu.set(a, y);
  }
  return y;
}
export const halAdi = (d) => (d <= 0 ? 'Kırık' : d < 12 ? 'Kırılmak üzere' : d < 30 ? 'Tamir ister' : d < 60 ? 'Yıpranmış' : d < 85 ? 'İyi' : 'Sağlam');
export const bakimAdi = (b) => (b < 15 ? 'Kupkuru' : b < 35 ? 'Tutukluk yapıyor' : b < 60 ? 'Yağ ister' : 'Yağlı, temiz');
export const halRenk = (d) => (d < 12 ? '#ff5a4d' : d < 30 ? '#ff9a3d' : d < 60 ? '#f2cf4a' : '#4cc777');
export const tamirTl = (fiyat, d) => (d > 97 ? 0 : Math.max(10, Math.round((fiyat || 260) * 0.32 * (100 - d) / 100 / 5) * 5)); // dibe vurmuş parçanın tamiri fiyatının üçte biri
export const bakimTl = (fiyat, b) => (b > 95 ? 0 : 20 + Math.round((fiyat || 0) * 0.012 / 5) * 5);

// defterdeki yazılış: kamis.eski:87.5:100,…
export const yaz = (e) => Object.entries(e).map(([k, h]) => `${k}:${Math.round(h.d * 10) / 10}:${Math.round(h.b * 10) / 10}`).join(',');
export function oku(m, varMi) {
  if (typeof m !== 'string') return null;
  const e = {};
  for (const p of m.split(',')) { const [k, d, b] = p.split(':'); if (varMi(k) && Number.isFinite(+d) && Number.isFinite(+b)) e[k] = { d: kis(+d, 0, 100), b: kis(+b, 0, 100) }; }
  return e;
}
