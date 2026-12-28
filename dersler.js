// Öğreticinin dersleri. Yeni özellik gelince yalnız burası güncellenir; kod ogretici.js'te.
// adım: b başlık · k klavye, p kol, y jiroskopsuz kol (yoksa p), t telefon yazısı · ek küçük not
//   bitti(d): iş yapıldı mı · yer(d): okun göstereceği [x, z] · isik: telefonda parlayacak düğme · sn: yalnız okunacak adımın süresi
//   geri: [koşul(d), adım no]: iş yarıda kalırsa dönülecek adım
// d: hal, yem, secici, masada, x, z, bak, ilk {x, z, bak}, kat, kamara, dumen, demirli, bagli, karada, dukkan, harita, konus, otur, yemli, yemliIlk, kovaPen, kepce, masa, mod
const SUDA = ['ucus', 'suzul', 'bekle', 'vurdu', 'cekim', 'kaldir', 'guverte', 'tuttun'], CEKIM = ['cekim', 'kaldir', 'guverte', 'tuttun'], KOY = ['kaldir', 'guverte', 'tuttun'];
const uzak = (d, x, z) => Math.hypot(d.x - x, d.z - z);
export const DERSLER = [
  { id: 'ilk', ad: 'İlk balığın', simge: 'igne', soz: 'Yem tak, at, tasmala, çek', son: 'İlk balığın kovada. Böyle böyle ustalaşılır.', adim: [
    { b: 'Biraz dolaş', k: 'WASD ile yürü, fareyle etrafına bak', p: 'LS ile yürü, RS ile etrafına bak', t: 'Soldaki çubukla yürü, ekranı sürükleyip etrafına bak', bitti: (d) => uzak(d, d.ilk.x, d.ilk.z) > 1.5 || SUDA.includes(d.hal) },
    { b: 'Yem kutuna git', k: 'Masadaki kutun okun gösterdiği yerde', yer: (d) => d.masa, bitti: (d) => d.masada || d.yem },
    { b: 'Yemini tak', k: 'Enter: kutuyu aç, yemi seç, Enter: tak', p: '✕: kutuyu aç, yemi seç, ✕: tak', t: 'YEM TAK’a bas, yemi seç, bir daha bas', isik: '.at', ek: 'Balık yemine göre gelir. Hangi balığın neyi sevdiği kılavuzda.', bitti: (d) => d.yem && !d.secici },
    { b: 'Oltayı at', k: 'Küpeşteye git, denize dön. Sol tık: basılı tut, güç dolunca bırak', p: 'Küpeşteye git, denize dön. R2: tut, kolu öne savurup bırak', y: 'Küpeşteye git, denize dön. R2: basılı tut, güç dolunca bırak', t: 'Küpeşteye git, denize dön. AT’a basılı tut, güç dolunca bırak', isik: '.at', bitti: (d) => SUDA.includes(d.hal) },
    { b: 'Bekle, vurunca tasmala', k: 'Kamış ucu titreyip eğilince ↑: kamışı hızla kaldır', p: 'Kamış ucu titreyip eğilince kolu sertçe yukarı kaldır', y: 'Kamış ucu titreyip eğilince R1: kamışı kaldır', t: 'Kamış ucu titreyip eğilince kamış kolunu hızla yukarı çek', isik: '.kamis', ek: 'Erken çekersen yem ağzından kaçar, geç kalırsan yemini yer gider.', bitti: (d) => CEKIM.includes(d.hal), geri: [(d) => d.hal === 'hazir', 2] },
    { b: 'Yorarak çek', k: '↑ ile kamışı kaldır, ↓ ile indirirken Sol tık: sar', p: 'Kolu kaldır, indirirken R2: sar', y: 'R1 ile kamışı kaldır, indirirken R2: sar', t: 'Kamışı kaldır, indirirken SAR’a bas', isik: '.sar', ek: 'Balık kaçarken sarma, bırak yorulsun. Tel çok gerilirse kopar.', bitti: (d) => d.kepce || KOY.includes(d.hal), geri: [(d) => d.hal === 'hazir', 2] },
    { b: 'Tekneye al', k: 'Balık yanaşınca Enter: kepçele', p: 'Balık yanaşınca ✕: kepçele', t: 'Balık yanaşınca KEPÇE’ye bas', isik: '.at', bitti: (d) => d.hal === 'tuttun', geri: [(d) => d.hal === 'hazir', 2] },
    { b: 'Kovana koy', k: 'Balığına bak, sonra kovana koy. Boyu küçükse denize bırak, puanı var', bitti: (d) => d.hal === 'hazir' },
  ] },
  { id: 'yemle', ad: 'Yemleme', simge: 'kova', soz: 'Balığı teknenin yanına topla', son: 'Leke solup gidene kadar balık oradadır. Azaldıkça tazele.', adim: [
    { b: 'Kovayı aç', k: 'F: yem kovası', p: '▢: yem kovası', t: 'Yemle’ye bas', isik: '.yemle', ek: 'Yemin yoksa yemciden hamur ya da çuval yem al.', bitti: (d) => d.kovaPen || d.yemli > d.yemliIlk },
    { b: 'Yemi suya at', k: 'Yemi ve atma şeklini seç, denize dön. F: basılı tut, bırak', p: 'Yemi ve atma şeklini seç, denize dön. ▢: basılı tut, bırak', t: 'Yemi ve atma şeklini seç, denize dön. Yemle’ye basılı tut, bırak', isik: '.yemle', bitti: (d) => d.yemli > d.yemliIlk },
    { b: 'Lekeye bak', k: 'Suyun üstünde kalan leke yemlediğin yer. Haritada ve sonarda da görünür', sn: 8 },
    { b: 'Oltanı lekeye at', k: 'Balık kalabalıksa bir avuç yetmez, birkaç kez at', bitti: (d) => SUDA.includes(d.hal), sn: 25 },
  ] },
  { id: 'tekne', ad: 'Tekneyi tanı', simge: 'simit', soz: 'Kamara, üst kat, oturma', son: 'Artık tekne senin de evin.', adim: [
    { b: 'Kamaraya gir', k: 'Radyo, televizyon, dolap ve çay burada', yer: () => [0, -4], bitti: (d) => d.kamara },
    { b: 'Üst kata çık', k: 'Merdiven kamaranın solunda, dibine gidip yürü', yer: (d) => (d.kat > 0 ? null : d.z < -1.2 && d.x > -1.7 ? [-1.4, -0.4] : [-2, -0.6]), bitti: (d) => d.kat > 0 },
    { b: 'Aşağı in, bir yere otur', k: 'Sandalyenin yanında G: otur, bir daha G: kalk', p: 'Sandalyenin yanında R3: otur, bir daha R3: kalk', t: 'Sandalyenin yanında Otur’a bas', isik: '.koltuk', bitti: (d) => d.otur },
    { b: 'Radyoyu aç', k: 'Kamaranın solundaki radyoya dön, X: kanal seç', p: 'Kamaranın solundaki radyoya dön, ✕: kanal seç', t: 'Kamaranın solundaki radyoya dön, ekrandaki yazıya dokun', yer: (d) => (d.kamara ? null : [0, -4]), ek: 'Çalan kanalı teknedeki herkes duyar.', sn: 14, bitti: (d) => d.yayin },
  ] },
  { id: 'carsi', ad: 'Hal ve çarşı', simge: 'kasa', soz: 'Balığını sat, takım ve yem al', son: 'Hepsi bu. Kaptan haritadan seni yine balığa götürür.', adim: [
    { b: 'İskeleye dön', k: 'P: harita, İskele’yi seç. Kaptan götürür', p: 'Options: menü, Harita. İskele’yi seç, kaptan götürür', t: 'Menüden Harita’yı aç, İskele’yi seç. Kaptan götürür', isik: '#cekmeceAc', bitti: (d) => d.bagli },
    { b: 'Hale git, balığını sat', k: 'Tezgâhın önünde Enter: sat', p: 'Tezgâhın önünde ✕: sat', t: 'Tezgâhın önünde SAT’a bas', isik: '.at', yer: () => [4, 21], ek: 'Taze ve iri balık daha çok eder. Buz da haldedir.', bitti: (d) => d.dukkan === 'sat' },
    { b: 'Yemciye uğra', k: 'Enter: dükkâna bak', p: '✕: dükkâna bak', t: 'YEMCİ’ye bas', isik: '.at', yer: () => [13, 22], bitti: (d) => d.dukkan === 'yemci' },
    { b: 'Mağazaya bak', k: 'Kamış, makine, misina, iğne burada. Üstteki kümelerden seç', yer: () => [20.5, 22], bitti: (d) => d.dukkan === 'magaza' },
    { b: 'Çarşı Market', k: 'Yiyecek, içecek. İstediğini bakkal getirir', yer: () => [-9.2, 21], bitti: (d) => d.dukkan === 'market' },
    { b: 'Kahvede çay', k: 'Kahvehane çarşının ucunda', yer: () => [-16.5, 22.3], bitti: (d) => d.dukkan === 'kahve' },
  ] },
  { id: 'dumen', ad: 'Dümene geç', simge: 'dumen', soz: 'Kaptandan izin al, tekneyi sür', son: 'Dümeni bıraktığında kaptan devralır.', adim: [
    { b: 'Kaptandan izin iste', k: 'Kaptanın yanında X: dümene geçmek istediğini söyle', p: 'Kaptanın yanında ✕: dümene geçmek istediğini söyle', t: 'Menüden Kaptanla konuş: dümene geçmek istediğini söyle', isik: '#cekmeceAc', yer: () => [0, -4.6], ek: 'Tekne iskeleye bağlıysa önce haritadan bir meraya gidin.', bitti: (d) => d.dumen || d.anahtar },
    { b: 'Kaptanı bekle', k: 'Kaptan demiri çeker, anahtarı takıp motoru çalıştırır', bitti: (d) => d.dumen || d.takili, geri: [(d) => !d.dumen && !d.anahtar, 0] },
    { b: 'Dümene geç', k: 'Dümenin yanında T: geç', p: 'Dümenin yanında ◯: geç', t: 'Dümenin yanında Dümen’e bas', isik: '.dumen', yer: () => [0, -5.05], bitti: (d) => d.dumen },
    { b: 'Biraz sür', k: 'WASD: gaz ve dümen. Kıyıya fazla yanaşma', p: 'LS: gaz ve dümen. Kıyıya fazla yanaşma', t: 'Soldaki çubuk gaz ve dümen. Kıyıya fazla yanaşma', sn: 20, geri: [(d) => !d.dumen, 2] },
  ] },
  { id: 'cihaz', ad: 'Balık bulucu ve sonar', simge: 'dalga', soz: 'Ekrandaki izleri oku', son: 'İzi gördüğün derinliğe yem indir, gerisi sabır.', adim: [
    { b: 'Balık bulucu', k: 'Teknenin altını gösterir. Yukarısı yüzey, aşağıdaki kalın çizgi dip', sn: 10 },
    { b: 'Renkler', k: 'Kırmızı ve sarı güçlü iz, mavi zayıf iz. Kalın kırmızı leke sürüdür', sn: 10 },
    { b: 'Çevre sonarı', k: 'Yuvarlak ekran teknenin etrafını tarar. Parlak nokta balık olabilir, kayalık da', sn: 10 },
    { b: 'Kesin değildir', k: 'Cihaz balığın türünü de, vuracağını da söylemez. Derinliğini öğren, yemini oraya indir', sn: 10 },
  ] },
  { id: 'arkadas', ad: 'Arkadaşlarla', simge: 'sohbet', soz: 'Konuş, yem paylaş, yardım et', son: 'Rastgele olsun.', adim: [
    { b: 'Konuş', k: 'C: basılı tut, konuş. Y: yazış', p: 'L1: basılı tut, konuş', t: 'Mikrofona basılı tut, konuş. Üstteki balondan yazış', ek: 'Sesin yakındakine yüksek, uzaktakine kısık gider.', sn: 11 },
    { b: 'Paylaş', k: 'Menüde Paylaş: arkadaşından yem, yiyecek, para iste ya da ver', sn: 9 },
    { b: 'Kepçe tut', k: 'Arkadaşın balığı yanaştırınca yanına git, G: kepçesini tut', p: 'Arkadaşın balığı yanaştırınca yanına git, R3: kepçesini tut', t: 'Arkadaşın balığı yanaştırınca yanına git, Kepçe tut’a bas', sn: 10 },
    { b: 'Oltalar dolaşırsa', k: 'Yan yana atınca misinalar dolaşabilir. Yanına gidip birlikte çözün ya da oltanı topla', sn: 10 },
  ] },
];
