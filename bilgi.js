// Balık bilgileri: familya, akrabalar, boya göre adlar, mera, teknik, vuruş.
// Boy adları yöreye göre değişir; kaynaklar birbiriyle tam uyuşmuyor.
const AILE = {
  sparidae: 'Çipuragiller (Sparidae)', moronidae: 'Levrekgiller (Moronidae)', mugilidae: 'Kefalgiller (Mugilidae)',
  mullidae: 'Barbungiller (Mullidae)', carangidae: 'İstavritgiller (Carangidae)', scombridae: 'Uskumrugiller (Scombridae)',
  pomatomidae: 'Lüfergiller (Pomatomidae)',
  loliginidae: 'Kalamargiller, kafadanbacaklı (Loliginidae)', congridae: 'Mığrıgiller (Congridae)', belonidae: 'Zarganagiller (Belonidae)',
  epinephelidae: 'Orfozgiller (Epinephelidae)', serranidae: 'Hanigiller (Serranidae)', scorpaenidae: 'İskorpitgiller (Scorpaenidae)', sciaenidae: 'Gölge balığıgiller (Sciaenidae)',
  trachinidae: 'Trakonyagiller (Trachinidae)', tetraodontidae: 'Balon balığıgiller (Tetraodontidae)', octopodidae: 'Ahtapotgiller, kafadanbacaklı (Octopodidae)',
  coryphaenidae: 'Lambukagiller (Coryphaenidae)', sphyraenidae: 'İskarmozgiller (Sphyraenidae)', triglidae: 'Kırlangıçgiller (Triglidae)',
};
// boylar: [üst sınır, ad] küçükten büyüğe; olcu: 'kg' ya da 'cm'
export const BILGI = {
  cipura: { latin: 'Sparus aurata', aile: 'sparidae', olcu: 'kg', boylar: [[0.12, 'İnce lidaki'], [0.25, 'Lidaki'], [0.5, 'Kaba lidaki'], [1.5, 'Çupra'], [99, 'Alyanak']],
    yer: 'Dip balığı: yemini dibe yakın aranır. Kum, otluk, kafes altı. Çoğunlukla 1–30 m, irisi daha derine iner (FishBase: 150 m).', teknik: 'Dibe bırakma ya da dibe yakın şamandıra. İnce köstek.',
    vurus: 'Önce bir tık, sonra uzun uzun ezer, tükürür. Kamış ucu çekilip kalınca vur.', saat: 'Gün doğumu ve batımı.' },
  levrek: { latin: 'Dicentrarchus labrax', aile: 'moronidae', olcu: 'cm', boylar: [[40, 'İspendek'], [999, 'Levrek']],
    yer: 'Kafes dibi, taşlık burun, dere ağzı, köpüklü sular.', teknik: 'Mamun ya da sahte balık; şamandıra ve at-çek.',
    vurus: 'Yemi emer, sonra yürür gider.', saat: 'Alacakaranlık, bulanık ve dalgalı hava.' },
  sargoz: { latin: 'Diplodus sargus', aile: 'sparidae', olcu: 'kg', boylar: [],
    yer: 'Kayalık dip, 5–30 m.', teknik: 'Dip takımı; midye, karides, deniz kurdu.',
    vurus: 'Sert, aralıklı tak tak; vurunca kayaya kaçar.', saat: 'Sabah erken; çalkantılı su.' },
  karagoz: { latin: 'Diplodus vulgaris', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Kayalık ve taşlık.', teknik: 'Dip ya da taş üstünde kısa şamandıra.',
    vurus: 'Hızlı iki üç sert tık, ardından kapar.', saat: 'Sabah ve akşam.' },
  melanur: { latin: 'Oblada melanura', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Kayalık üstünde su yüzüne yakın.', teknik: 'Hafif şamandıra, hamur yemleme.',
    vurus: 'Üst suda ani, tek ve hızlı.', saat: 'Akşamüstü.' },
  isparoz: { latin: 'Diplodus annularis', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Otluk sığlık.', teknik: 'Küçük iğne, hafif takım.',
    vurus: 'Durmadan küçük küçük çekiştirir.', saat: 'Gün boyu.' },
  mirmir: { latin: 'Lithognathus mormyrus', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Kumluk; gündüz derinde, gece sığda.', teknik: 'Dip takımı; sülünez, boru kurdu, mamun.',
    vurus: 'Çok ince, tel gibi titretir.', saat: 'Gece ve gün batımı.' },
  mercan: { latin: 'Pagrus pagrus', aile: 'sparidae', olcu: 'kg', boylar: [[0.5, 'Küçük mercan'], [99, 'Fangri mercan']],
    yer: 'Derin kırık dip ve kumluk, 20 m altı.', teknik: 'Ağır kurşunla dip; çimçim, kalamar, karides.',
    vurus: 'Ağır iki vuruş, kafa atarak iner.', saat: 'Sabah.' },
  sinarit: { latin: 'Dentex dentex', aile: 'sparidae', olcu: 'kg', boylar: [],
    yer: 'Deniz tepeleri, derin kayalık.', teknik: 'Canlı ya da bütün yem.',
    vurus: 'Tek, çok sert asılır.', saat: 'Gün doğumu.' },
  kefal: { latin: 'Mugil cephalus', aile: 'mugilidae', olcu: 'cm', boylar: [[25, 'İlarya'], [50, 'Kefal'], [999, 'Gambot']],
    yer: 'Liman, kafes yüzeyi, sığ koy.', teknik: 'Hamur, ince köstek, şamandıra; yemlemek şart.',
    vurus: 'Belli belirsiz emer; şamandıra hafifçe kıpırdar.', saat: 'Durgun sabah.' },
  kupes: { latin: 'Boops boops', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Orta suda sürü halinde.', teknik: 'Küçük iğne, hamur ya da kurt.',
    vurus: 'Pıt pıt, çok hızlı; yemi anında soyar.', saat: 'Gündüz.' },
  barbun: { latin: 'Mullus barbatus', aile: 'mullidae', olcu: 'kg', boylar: [[0.06, 'Küçük barbun'], [99, 'Barbun']],
    yer: 'Kum ve çamur dip.', teknik: 'Dipte küçük iğne; kurt, sülünez.',
    vurus: 'Dipte hafif tıkırtı.', saat: 'Gündüz.' },
  istavrit: { latin: 'Trachurus trachurus', aile: 'carangidae', olcu: 'cm', boylar: [[14, 'Kraça'], [22, 'İstavrit'], [999, 'İri istavrit']],
    yer: 'Açık suda ve kafes çevresinde sürü.', teknik: 'Çapari.',
    vurus: 'Titrek iki üç silkme, sonra çeker.', saat: 'Akşam ve ışık altında gece.' },
  kolyoz: { latin: 'Scomber colias', aile: 'scombridae', olcu: 'cm', boylar: [],
    yer: 'Açık suda hızlı sürü.', teknik: 'Sardalya parçası ya da çapari; yemle sürüyü tut.',
    vurus: 'Uyarmadan kapar, yana koşar.', saat: 'Sabah ve öğleden sonra.' },
  lufer: { latin: 'Pomatomus saltatrix', aile: 'pomatomidae', olcu: 'cm',
    boylar: [[10, 'Defne yaprağı'], [13, 'Çinekop'], [16, 'Kaba çinekop'], [20, 'Sarıkanat'], [30, 'Lüfer'], [35, 'Kaba lüfer'], [999, 'Kofana']],
    yer: 'Akıntılı burunlar, sürü üstü.', teknik: 'Sardalya şeridi; kalın köstek (dişli).',
    vurus: 'Hiddetle saldırır, havaya sıçrar.', saat: 'Sonbahar akşamları.' },
  palamut: { latin: 'Sarda sarda', aile: 'scombridae', olcu: 'cm',
    boylar: [[20, 'Vonoz'], [25, 'Gaco'], [32, 'Çingene palamudu'], [45, 'Palamut'], [50, 'Kestane palamudu'], [60, 'Torik'], [65, 'Sivri'], [70, 'Altıparmak'], [999, 'Zindandelen']],
    yer: 'Açık su, bank üstü.', teknik: 'Çapari ya da orta suda sardalya.', vurus: 'Çarpar ve durmadan koşar.', saat: 'Sonbahar.' },
  akya: { latin: 'Lichia amia', aile: 'carangidae', olcu: 'kg', boylar: [],
    yer: 'Kafes kenarı, akıntılı burun.', teknik: 'Canlı yem, iri sahte; kalın takım.',
    vurus: 'Sert kapar, çok uzun koşar.', saat: 'Sabah erken.' },
  migri: { latin: 'Conger conger', aile: 'congridae', olcu: 'cm', boylar: [],
    yer: 'Kayalık dip, batık, iskele ayağı. Dibe yapışık yaşar.', teknik: 'Balık etli ya da kalamarlı dip takımı, kalın köstek.',
    vurus: 'Ağır ağır çeker; hemen kovuğuna girmeye çalışır.', saat: 'Gece ve alacakaranlık.' },
  zargana: { latin: 'Belone belone', aile: 'belonidae', olcu: 'cm', boylar: [],
    yer: 'Açık suda yüzeye yakın, sürüyle.', teknik: 'Şamandıra sığ ayarlı ya da küçük sahte.',
    vurus: 'Gagasıyla yoklar, birkaç denemede alır.', saat: 'Gündüz, sakin deniz.' },
  lahoz: { latin: 'Epinephelus aeneus', aile: 'epinephelidae', olcu: 'kg', boylar: [],
    yer: 'Derin taşlık ve kırık dip.', teknik: 'Dibe bırakma; sağlam takım, kalın köstek.',
    vurus: 'Tek ağır asılış, sonra kovuğa.', saat: 'Sabah ve akşam. Gerçekte 1 Haziran–31 Ağustos avı yasak.' },
  iskorpit: { latin: 'Scorpaena porcus', aile: 'scorpaenidae', olcu: 'kg', boylar: [],
    yer: 'Sığ taşlık, otluk kenarı.', teknik: 'Dipte çimçim ya da küçük karides.', vurus: 'Yutar, ağırlık gibi gelir.', saat: 'Akşam ve gece.' },
  lipsoz: { latin: 'Scorpaena scrofa', aile: 'scorpaenidae', olcu: 'kg', boylar: [],
    yer: 'Derin kayalık, 20 m altı.', teknik: 'Sardalya ya da kalamarla dibe bırakma.', vurus: 'Ağır iki asılış.', saat: 'Gün boyu.' },
  hani: { latin: 'Serranus cabrilla', aile: 'serranidae', olcu: 'cm', boylar: [],
    yer: 'Taşlık ve otluk.', teknik: 'Küçük iğne, dipte kurt ya da karides.', vurus: 'İki üç hızlı tık, kapar.', saat: 'Gündüz.' },
  eskina: { latin: 'Sciaena umbra', aile: 'sciaenidae', olcu: 'cm', boylar: [],
    yer: 'Kaya kovukları, otluk kenarı.', teknik: 'Çimçim ya da mamunla dip takımı.', vurus: 'Sert tıklar, kayaya döner.', saat: 'Alacakaranlık ve gece.' },
  minekop: { latin: 'Umbrina cirrosa', aile: 'sciaenidae', olcu: 'kg', boylar: [],
    yer: 'Kumluk, kumla taşın sınırı.', teknik: 'Sürgülü kurşun; kurt, sülünez.', vurus: 'Önce tıkırtı, sonra uzun çekiş.', saat: 'Akşam, çalkantılı su.' },
  tranca: { latin: 'Dentex gibbosus', aile: 'sparidae', olcu: 'kg', boylar: [],
    yer: 'Derin taşlık, deniz tepesi.', teknik: 'Dibe bırakılmış bütün kalamar; sağlam takım.', vurus: 'Çok ağır asılır, kafa atar.', saat: 'Gün doğumu.' },
  kirma: { latin: 'Pagellus erythrinus', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Kumlu ve kırık dip, 15–60 m.', teknik: 'Üç iğneli dip; karides, kalamar şeridi.', vurus: 'Hızlı sert tıklar.', saat: 'Sabah ve gündüz.' },
  lambuka: { latin: 'Coryphaena hippurus', aile: 'coryphaenidae', olcu: 'cm', boylar: [],
    yer: 'Açık su yüzeyi, yüzen cisim altı.', teknik: 'Sardalyalı şamandıra.', vurus: 'Hızla kapar, sudan fırlar.', saat: 'Yaz sonu ve sonbahar, gündüz.' },
  avci: { latin: 'Seriola dumerili', aile: 'carangidae', olcu: 'kg', boylar: [],
    yer: 'Deniz tepesi, kafes ve batık çevresi.', teknik: 'Bütün kalamar ya da sardalya; en sağlam kamış, makine ve köstek.', vurus: 'Sert kapar, dibe koşar.', saat: 'Sabah erken.' },
  iskarmoz: { latin: 'Sphyraena sphyraena', aile: 'sphyraenidae', olcu: 'cm', boylar: [],
    yer: 'Burun açıkları, tepe üstü.', teknik: 'Sardalya; dişine karşı kalın köstek.', vurus: 'Yandan vurur, koşar.', saat: 'Alacakaranlık.' },
  tombik: { latin: 'Auxis rochei', aile: 'scombridae', olcu: 'cm', boylar: [],
    yer: 'Açık suda hızlı sürü.', teknik: 'Çapari.', vurus: 'Kapar, durmadan koşar.', saat: 'Yaz ve sonbahar, gündüz.' },
  izmarit: { latin: 'Spicara maena', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Otluk ve taş üstü.', teknik: 'Küçük iğne; kurt, hamur, çapari.', vurus: 'Pıt pıt, yemi soyar.', saat: 'Gündüz.' },
  sarpa: { latin: 'Sarpa salpa', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Sığ otluk ve yosunlu taş.', teknik: 'Hamurla şamandıra ya da yaylı kurşun.', vurus: 'Yumuşak emer, sonra hızla koşar.', saat: 'Gündüz.' },
  loligo: { latin: 'Loligo vulgaris', aile: 'loliginidae', olcu: 'kg', boylar: [],
    yer: 'Gece bütün meralarda, teknenin lambası altında orta suda.', teknik: 'Lamba altında sardalyayla arada bir gelir.', vurus: 'Birden ağırlaşır, kafa atmaz.', saat: 'Yalnız gece; aysız gecede ışığa daha çok toplanır.' },
  sarigoz: { latin: 'Spondyliosoma cantharus', aile: 'sparidae', olcu: 'kg', boylar: [],
    yer: 'Taşlık ve otluk kenarı, 10–50 m; dibin birkaç metre üstünde sürü.', teknik: 'Dip takımı; dibi bulup birkaç tur sar. Karides, çimçim, mamun.', vurus: 'İki üç sert tak, sonra kafa atar.', saat: 'Sabah ve akşamüstü.' },
  sivriburun: { latin: 'Diplodus puntazzo', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Kayalık, taş yarıkları; çoğunlukla 5–40 m.', teknik: 'Küçük sağlam iğne; midye, çimçim, karides.', vurus: 'Yemi kemirir, sonra taşa doğru çeker.', saat: 'Akşam, dalgalı hava.' },
  yabani: { latin: 'Pagellus acarne', aile: 'sparidae', olcu: 'cm', boylar: [],
    yer: 'Kum ve kırık dip, 30 m altı.', teknik: 'Ağır kurşunla dip; karides, çimçim, kalamar.', vurus: 'Hızlı iki üç tak.', saat: 'Gündüz.' },
  tekir: { latin: 'Mullus surmuletus', aile: 'mullidae', olcu: 'cm', boylar: [],
    yer: 'Taşlık, otluk ve aralarındaki kumluk, 5–60 m.', teknik: 'Dipte küçük iğne; kurt, küçük karides.', vurus: 'İnce ince tıkırdatır.', saat: 'Gün doğumu ve gündüz.' },
  yazili: { latin: 'Serranus scriba', aile: 'serranidae', olcu: 'cm', boylar: [],
    yer: 'Sığ taşlık ve otluk, 3–40 m.', teknik: 'Dipte küçük iğne; hemen her yem.', vurus: 'Beklemez, kapar.', saat: 'Gündüz.' },
  benekli: { latin: 'Serranus hepatus', aile: 'serranidae', olcu: 'cm', boylar: [],
    yer: 'Kum, çamur ve otluk dip, 5–100 m.', teknik: 'En küçük iğneye bile gelir; genelde istenmeden tutulur.', vurus: 'Tek küçük tak.', saat: 'Gündüz.' },
  trakonya: { latin: 'Trachinus draco', aile: 'trachinidae', olcu: 'cm', boylar: [],
    yer: 'Kum dip; gövdesini kuma gömer.', teknik: 'Dipte balık eti ya da karides. Dikeni zehirli: eldiven ve pense kullan.', vurus: 'Yutar, ağır ağır gelir.', saat: 'Akşam ve gece daha hareketli.' },
  balon: { latin: 'Lagocephalus sceleratus', aile: 'tetraodontidae', olcu: 'kg', boylar: [],
    yer: 'Kumluk ve otluk, kıyıdan açığa her yerde.', teknik: 'Bilerek aranmaz. Eti zehirlidir: yenmez, satılmaz.', vurus: 'Yemi keser gibi ısırır; ince köstek kopabilir.', saat: 'Gündüz.' },
  ahtapotb: { latin: 'Octopus vulgaris', aile: 'octopodidae', olcu: 'kg', boylar: [],
    yer: 'Taş altı ve kovuklar, 3–60 m.', teknik: 'Dipte yengeç ya da balık eti. Takılmış gibi gelirse yavaşça kaldır.', vurus: 'Tık yok; takım birden ağırlaşır.', saat: 'Gece ve alacakaranlık.' },
  kirlangic: { latin: 'Chelidonichthys lucerna', aile: 'triglidae', olcu: 'kg', boylar: [],
    yer: 'Kum ve çamur dip.', teknik: 'Dip takımı; karides, balık eti.', vurus: 'Ağır ağır çeker.', saat: 'Gündüz.' },
};

const deger = (id, b) => (BILGI[id].olcu === 'kg' ? b.kilo : b.uzunluk);
export function boyAdi(id, balik, turAdi) {
  return BILGI[id].boylar.find(([ust]) => deger(id, balik) < ust + (BILGI[id].olcu === 'cm' ? 0.5 : 0))?.[1] ?? turAdi;
}

// kart ve kılavuz için HTML; balik verilirse kendi boy basamağı işaretlenir
export function bilgiHTML(id, turler, meralar, balik) {
  const b = BILGI[id];
  const akraba = Object.keys(BILGI).filter((k) => k !== id && BILGI[k].aile === b.aile).map((k) => turler[k].ad);
  const cins = b.latin.split(' ')[0];
  const ayniCins = Object.keys(BILGI).filter((k) => k !== id && BILGI[k].latin.startsWith(cins + ' ')).map((k) => turler[k].ad);
  const mera = Object.values(meralar).filter((m) => m.balik[id]).map((m) => `${m.ad.split(' ·')[0]} ~${Math.max(1, Math.round(turler[id].derin * m.derin))} m`);
  let alt = 0;
  const birim = b.olcu;
  const boylar = b.boylar.map(([ust, ad]) => {
    const aralik = ust > 90 ? `${alt} ${birim} üstü` : `${alt}–${ust} ${birim}`;
    alt = ust;
    const bu = balik && boyAdi(id, balik, turler[id].ad) === ad;
    return bu ? `<b>▶ ${ad} (${aralik})</b>` : `${ad} (${aralik})`;
  });
  const satir = (ad, m) => `<div><em>${ad}</em> ${m}</div>`;
  return satir('Familya', `${AILE[b.aile]} · <i>${b.latin}</i>`)
    + (ayniCins.length ? satir('Aynı cins', ayniCins.join(', ') + ' (yakın akraba, ayrı tür)') : '')
    + (akraba.length ? satir('Aynı familya', akraba.join(', ')) : satir('Akraba', 'oyunda aynı familyadan başka tür yok'))
    + (boylar.length ? satir('Boy adları', boylar.join(' · ')) : '')
    + satir('Yer', b.yer) + satir('Teknik', b.teknik) + satir('Vuruş', b.vurus) + satir('Saat', b.saat)
    + satir('Meralar', turler[id].kafadan && !turler[id].kollu ? 'Hepsi, geceleyin' : mera.join(', '));
}
