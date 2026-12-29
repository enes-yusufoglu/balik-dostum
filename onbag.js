// Ön bağlantı: oyun dosyaları açılırken oda sunucularına bağlanılır, tekneye binerken bağlantı beklenmez.
const q = new URLSearchParams(location.search);
export const yerel = location.port === '8084'; // yerel denemede her sekme ayrı kişi olabilsin: ?kim=…
export const kimlik = (yerel && q.get('kim'))
  || (() => { let k = localStorage.getItem('balik-kim'); if (!/^[a-z0-9]{6,12}$/.test(k ?? '')) { k = Math.random().toString(36).slice(2, 10); try { localStorage.setItem('balik-kim', k); } catch { /* yer yok */ } } return k; })();
// üç oda: hangi kişinin hangisini göreceğini yönetici seçer. Ek almayan (Aile) 317 ve öncesinin tek odasıdır
export const ODALAR = [['aile', 'Aile', ''], ['is', 'İş', '-is'], ['yedek', 'Yedek', '-yedek']];
export const odaDuzelt = (id) => (ODALAR.some((o) => o[0] === id) ? id : 'aile'), odaAdi = (id) => ODALAR.find((o) => o[0] === odaDuzelt(id))[1];
const TEMEL = yerel ? `egebalik7/deneme${(q.get('kanal') ?? '').replace(/[^a-z0-9]/g, '')}` : 'egebalik7/ozbek'; // ?kanal=… yalnız yerelde: denemeyi başkasının odasından ayırır
export const kokYolu = (id) => TEMEL + ODALAR.find((o) => o[0] === odaDuzelt(id))[2] + '/';
// teknenin sahibi girişte istediği odayı seçer (odaSec), öbürleri yöneticinin atadığına girer
// panelden açılan hesabın kişi numarası (k) rastgeledir, sahibi kullanıcı adından (u) tanınır
export const sahipMi = (u) => [u?.k, u?.u].some((a) => String(a ?? '').toLocaleLowerCase('tr').replace(/ı/g, 'i') === 'enesyusufi');
export const uyeOdasi = (u) => odaDuzelt((sahipMi(u) && u.odaSec) || u?.oda);
// kişinin bu cihazda bilinen odası (kayit.js'in sakladığı); bağlantı kayıt okunmadan kurulduğu için buradan bakılır
export const ilkOda = (() => { try { const h = JSON.parse(localStorage.getItem('balik-hesaplar')); return uyeOdasi(h[localStorage.getItem('balik-hesap' + (yerel && q.get('kim') ? '-' + q.get('kim') : ''))].uye); } catch { return 'aile'; } })();
const SUNUCULAR = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];

async function kitaplik() {
  const yol = 'mqtt@5.10.1/dist/mqtt.esm.js';
  // internet yoksa gelene kadar denenir; başarısız adres tarayıcıda "olmadı" diye kalabildiğinden her seferinde adres değişir
  for (let i = 0; ; i++) {
    const ek = i ? '?d=' + i : '';
    try { return (await import('https://cdn.jsdelivr.net/npm/' + yol + ek).catch(() => import('https://unpkg.com/' + yol + ek))).default; } catch { await new Promise((r) => setTimeout(r, Math.min(15000, 2000 * (i + 1)))); }
  }
}
// iki sunucuya açılmış bağlantılar; aboneliği ve mesajları ag.js yürütür
export const baglar = kitaplik().then((mqtt) => SUNUCULAR.map((url) => {
  const c = mqtt.connect(url, {
    connectTimeout: 7000, keepalive: 15, reconnectPeriod: 2000, queueQoSZero: false,
    will: { topic: kokYolu(ilkOda) + 'u/' + kimlik, payload: '', retain: true, qos: 0 }, // sekme aniden kapanırsa kaydı sunucu siler
  });
  c.on('error', () => {}); return c;
}));
