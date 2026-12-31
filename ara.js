// Menüde arama: ana menü, olta menüsü, ayarlar, balıklar, meralar ve yemler tek listeden bulunur.
// Kayıt: { ic, ad, yol, es, not, yap }. ad en ağır, es (halk ağzı karşılıkları) sonra, not en hafif sayılır.
const HARF = { ı: 'i', ş: 's', ğ: 'g', ü: 'u', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u' };
export const duz = (s) => String(s ?? '').toLocaleLowerCase('tr').replace(/[ışğüöçâîû]/g, (h) => HARF[h]).replace(/[^a-z0-9]+/g, ' ').trim();

// aranan söz → satırın adı. Oyuncunun aklına gelen kelime ekrandaki addan farklı olabilir
const ES = {
  'Grafik kalitesi': 'goruntu kasma kasiyor takiliyor donuyor yavas hizlandir akici fps performans grafik',
  'Bana uygun olanı bul': 'kasma kasiyor yavas otomatik fps performans',
  'Kare sınırı': 'fps hz isinma', 'Kare sayısını göster': 'fps', 'Pil koruma': 'sarj batarya isinma', 'Çözünürlük': 'bulanik net piksel',
  'Hareketle oynama': 'jiroskop gyro ivme sensor telefonla hareket', 'Jiroskopla bakış': 'gyro sensor hareket', 'Kalibrasyon': 'jiroskop gyro ayar kayma',
  'Titreşim gücü': 'vibrasyon titresim', 'Titreşim nerede': 'vibrasyon telefon', 'Tetik sertliği': 'r2 l2 adaptif dualsense',
  Jiroskop: 'dualsense ps5 kol bagla bluetooth tam baglanti hareket', 'Tuşlarını ata': 'tus degistir kontrol dugme atama', Tuşlar: 'kontrol dugme yardim klavye',
  'Radyo ve televizyon': 'youtube video muzik sarki tv film izle', 'Televizyon görüntüsü': 'youtube video internet veri kota',
  'Hitap şekli': 'isim seslenme abi reis', 'Adın soyadın': 'isim', 'Kaptan ne kadar konuşsun': 'osman kaptan sus', 'Kaptanın sesi': 'osman kaptan sus',
  'Kaptanla konuş': 'osman sohbet soru', Karakterim: 'kiyafet giysi elbise sapka sac sakal gorunum avatar', Oda: 'arkadas coklu birlikte davet', 'Tekneye bin': 'oda arkadas',
  'Takım ve yem': 'mera olta kamis makine misina igne canta', 'Tekne kirala': 'tekne degistir gemi', İşler: 'gorev odul', Telefon: 'banka para ceza havale gonder',
  Harita: 'yol git mera konum', 'Demir at': 'capa irgat', 'Demiri al': 'capa irgat', 'Saati değiştir': 'gece gunduz sabah aksam vakit', 'Oyun saati': 'gece gunduz vakit',
  'Rüzgâr ve dalga': 'firtina deniz sakin', Hava: 'yagmur gunes bulut firtina', Zorluk: 'kolay zor seviye', 'Oyun şekli': 'kolay basit detayli sade', 'Balık yoğunluğu': 'cok az balik suru bolluk', 'Saate göre balık': 'sabah aksam vakit', 'Oyun türü': 'gercek keyif', 'Vuruş sıklığı': 'balik vurmuyor sik',
  'Hedef balık': 'hangi balik', 'Önerilen takımı kur': 'otomatik hazir takim oner', Bağlanış: 'kostek kac igne coklu', Yem: 'karides midye yengec sulunez hamur', 'Kaptandan yem al': 'cuval yem yemleme chum',
  'Balık bulucu': 'sonar radar', 'Yön göstergesi': 'sonar radar', 'Çevre sonarı': 'radar', 'Yazı boyu': 'buyuk kucuk okunmuyor', 'Telefon tuşlarının boyu': 'dugme buyuk kucuk',
  'Misina kalınlığı': 'ip gorunmuyor', 'Dalga sallantısı': 'mide bulanti sallanma', 'Fare hızı': 'mouse hassasiyet', 'Namaz vakti': 'ezan kible il sehir mescit',
  Şifren: 'parola pin', 'Çıkış yap': 'hesap degistir', 'Teknenin sesi': 'sustur sessiz', 'Genel ses': 'ses kis yukselt', 'Oltayı küpeşteye tak': 'birak elinden',
};

const TABAN = [6, 4, 2.6, 1]; // ad başı, ad içinde kelime başı, eş söz, açıklama
function puan(k, sozler) {
  let t = 0;
  for (const s of sozler) {
    const ad = k._ad, i = (' ' + ad).indexOf(' ' + s);
    let p = ad.startsWith(s) ? TABAN[0] : i >= 0 ? TABAN[1] : (' ' + k._es).includes(' ' + s) ? TABAN[2] : s.length > 2 && ad.includes(s) ? 2 : s.length > 2 && (' ' + k._not).includes(' ' + s) ? TABAN[3] : 0;
    if (!p) return 0; // yazılan her söz bir yerde geçmeli
    if (ad === s) p += 3;
    t += p;
  }
  return t / sozler.length + (k.on ?? 0) - k._ad.length * 0.004;
}
export function araBul(liste, metin, encok = 8) {
  const sozler = duz(metin).split(' ').filter(Boolean); if (!sozler.length) return [];
  const gorulen = new Set();
  return liste.map((k) => { k._ad ??= duz(k.ad); k._es ??= duz(`${k.es ?? ''} ${ES[k.ad] ?? ''} ${k.yol ?? ''}`); k._not ??= duz(k.not); return [puan(k, sozler), k]; })
    .filter(([p]) => p > 0).sort((a, b) => b[0] - a[0]).map(([, k]) => k)
    .filter((k) => { const a = k._ad + '|' + k.yol; return gorulen.has(a) ? false : (gorulen.add(a), true); }).slice(0, encok);
}
