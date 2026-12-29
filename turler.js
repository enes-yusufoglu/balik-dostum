// Ege av verileri: yemler, takımlar, malzeme, balıklar, meralar.
// Vuruş ve alışkanlıklar amatör balıkçılık kaynaklarına ve genel olta bilgisine dayanır; sayılar oyun için ayarlanmıştır.
export const YEMLER = {
  kurt: 'Boru kurdu', mamun: 'Mamun', cimcim: 'Çimçim', karides: 'Ayıklanmış karides', midye: 'Midye içi', sulunez: 'Sülünez',
  yengec: 'Yengeç', hamur: 'Ekmek hamuru', sardalya: 'Sardalya fileto', hamsi: 'Hamsi', kalamar: 'Kalamar', ahtapot: 'Ahtapot',
  kasik: 'Parlak kaşık', rapala: 'Sahte balık (rapala)', silikon: 'Silikon (LRF)', jig: 'Metal jig', zoka: 'Kalamar zokası', tuy: 'Tüylü çapari',
};
export const YEM_BOY = ['Küçük', 'Orta', 'İri'];
const DOGAL = ['kurt', 'mamun', 'cimcim', 'karides', 'midye', 'sulunez', 'yengec', 'sardalya', 'hamsi', 'kalamar', 'ahtapot'];
export const TAKIMLAR = {
  samandira: { ad: 'Şamandıralı (boy ayarlı)', yem: ['mamun', 'cimcim', 'kurt', 'karides', 'midye', 'hamur', 'sardalya', 'hamsi'] },
  dip: { ad: 'Kurşunlu dip (atıp bekle)', yem: DOGAL },
  daldirma: { ad: 'Dibe bırakma (tekne altı)', yem: DOGAL },
  uclu: { ad: 'Üçlü köstek (3 iğne)', yem: [...DOGAL, 'hamur'] },
  yayli: { ad: 'Yaylı kurşun · 3 iğne', yem: [...DOGAL, 'hamur'] },
  yaylitek: { ad: 'Yaylı kurşun · tek iğne', yem: [...DOGAL, 'hamur'] },
  surgulu: { ad: 'Sürgülü kurşun (ürkek balık)', yem: DOGAL },
  capari: { ad: 'Çapari (tüylü, sürü avı)', yem: ['tuy'] },
  spin: { ad: 'Spin (sahte, sabit sarım)', yem: ['rapala', 'kasik'] },
  atcek: { ad: 'At-çek (jig, silikon, zoka; zıplatma)', yem: ['silikon', 'jig', 'zoka'] },
};

// hassas: tıkırtıyı ele iletme · guc: balığa karşı koyma · atis: menzil · agirlik: atar (g), aralık dışı kurşun kamışı köreltir ya da yorar
// aksiyon: yükte nereden büküldüğü (hizli: yalnız uçtan, orta: yarıdan, yavas: dibe kadar) · kalite: 1 giriş, 2 orta, 3 üst
// dipMm / ucMm: çubuğun gerçek çapı · halka: halka sayısı · ilkMm: ilk halkanın çapı · uc: ucun rengi · sapTur: mantar ya da köpük
export const KAMIS_TUR = {
  dip: { ad: 'Dip kamışı', not: 'Kurşunu taşır, ucu tıkırtıyı gösterir. Çupra, mırmır, mercan, karagöz.', takim: ['dip', 'daldirma', 'uclu', 'yayli', 'yaylitek', 'surgulu', 'capari'] },
  sam: { ad: 'Şamandıra kamışı', not: 'Uzun ve yumuşaktır: ipi sudan uzak tutar, ince kösteği korur.', takim: ['samandira', 'surgulu'] },
  lrf: { ad: 'LRF (hafif sahte)', not: 'Birkaç gramlık silikonla kıyı ve kaya balığı. İnce ip ister.', takim: ['atcek', 'spin', 'samandira'] },
  spin: { ad: 'Spin (at-çek)', not: 'Rapala ve kaşıkla levrek, lüfer, palamut. Uzağa atar.', takim: ['spin', 'atcek'] },
  jig: { ad: 'Ağır tekne', not: 'Kısa ve güçlüdür: ağır kurşun, derin su, iri balık.', takim: ['atcek', 'daldirma', 'dip'] },
};
export const AKSIYON = { hizli: 'Uçtan bükülür (hızlı)', orta: 'Yarıdan bükülür (orta)', yavas: 'Dibe kadar bükülür (yavaş)' };
export const KAMISLAR = {
  eski: { ad: 'Dededen kalma 1.80 m · cam elyaf', tur: 'dip', kalite: 1, aksiyon: 'yavas', boy: 1.8, agirlik: [20, 100], hassas: 0.62, guc: 0.66, atis: 0.75, blank: 0x7a5a34, sap: 0x3a2413, dipMm: 11, ucMm: 2.4, halka: 5, ilkMm: 24, uc: 0xe8dcc0, yazi: '', yaziRenk: '#e8dcc0' },
  sparrow: { ad: 'Ryuji Sparrow 1.70 m · 15-200 g (senin)', tur: 'dip', kalite: 2, aksiyon: 'orta', boy: 1.7, agirlik: [15, 200], hassas: 0.9, guc: 1.3, atis: 0.85, blank: 0xc4dc2c, sap: 0x151617, dipMm: 12, ucMm: 2.2, halka: 6, ilkMm: 30, yazi: 'SPARROW 170', yaziRenk: '#111111' },
  dipcam: { ad: 'Dip 2.10 m · 60-180 g · cam elyaf', tur: 'dip', kalite: 1, aksiyon: 'yavas', boy: 2.1, agirlik: [60, 180], hassas: 0.75, guc: 1.3, atis: 0.9, blank: 0x9c2f22, sap: 0x1a1a1c, dipMm: 14, ucMm: 2.8, halka: 6, ilkMm: 30, uc: 0xf2efe6, yazi: 'BOAT 210', yaziRenk: '#f2e3c0' },
  dip: { ad: 'Dip 2.10 m · 50-150 g · karışık karbon', tur: 'dip', kalite: 2, aksiyon: 'orta', boy: 2.1, agirlik: [50, 150], hassas: 1, guc: 1.2, atis: 1.05, blank: 0x5a1f22, sap: 0x1a1a1c, dipMm: 12.5, ucMm: 2.2, halka: 7, ilkMm: 28, uc: 0xff7a2a, yazi: 'BOTTOM 210', yaziRenk: '#f0c878' },
  dipkarbon: { ad: 'Dip 2.40 m · 40-120 g · karbon, ince uç', tur: 'dip', kalite: 3, aksiyon: 'hizli', boy: 2.4, agirlik: [40, 120], hassas: 1.25, guc: 1.15, atis: 1.15, blank: 0x17191d, sap: 0x222326, dipMm: 12, ucMm: 1.6, halka: 8, ilkMm: 25, uc: 0xf4f6f2, yazi: 'SENSITIP 240', yaziRenk: '#cfd8dd' },
  diputun: { ad: 'Dip 2.70 m · 80-200 g · karbon, uzun', tur: 'dip', kalite: 3, aksiyon: 'orta', boy: 2.7, agirlik: [80, 200], hassas: 1.1, guc: 1.4, atis: 1.3, blank: 0x1f3b2c, sap: 0x1a1a1c, dipMm: 15, ucMm: 2.2, halka: 8, ilkMm: 30, uc: 0xff7a2a, yazi: 'DEEP 270', yaziRenk: '#d8c070' },
  sam27: { ad: 'Şamandıra 2.70 m · 5-25 g', tur: 'sam', kalite: 1, aksiyon: 'yavas', boy: 2.7, agirlik: [5, 25], hassas: 1.05, guc: 0.75, atis: 1.05, blank: 0x24406b, sap: 0xb58a58, sapTur: 'mantar', dipMm: 10.5, ucMm: 1.6, halka: 8, ilkMm: 25, yazi: 'FLOAT 270', yaziRenk: '#e8e2cc' },
  sam30: { ad: 'Şamandıra 3.00 m · 5-20 g · karbon', tur: 'sam', kalite: 3, aksiyon: 'orta', boy: 3, agirlik: [5, 20], hassas: 1.2, guc: 0.8, atis: 1.2, blank: 0x1b2430, sap: 0xb58a58, sapTur: 'mantar', dipMm: 10, ucMm: 1.3, halka: 9, ilkMm: 22, uc: 0xffd23a, yazi: 'MATCH 300', yaziRenk: '#9fd0e8' },
  lrfgiris: { ad: 'LRF 1.98 m · 2-12 g', tur: 'lrf', kalite: 1, aksiyon: 'orta', boy: 1.98, agirlik: [2, 12], hassas: 1.2, guc: 0.65, atis: 0.95, blank: 0x3a3f46, sap: 0x222222, dipMm: 8, ucMm: 1.4, halka: 7, ilkMm: 20, yazi: 'LIGHT 198', yaziRenk: '#d0d6da' },
  lrf: { ad: 'LRF 2.10 m · 1-10 g', tur: 'lrf', kalite: 2, aksiyon: 'hizli', boy: 2.1, agirlik: [1, 10], hassas: 1.35, guc: 0.6, atis: 1, blank: 0x23272d, sap: 0x222222, dipMm: 7.5, ucMm: 1.1, halka: 8, ilkMm: 20, yazi: 'LRF 210', yaziRenk: '#7fd4e0' },
  lrfust: { ad: 'LRF 2.28 m · 0.6-8 g · dolu uç', tur: 'lrf', kalite: 3, aksiyon: 'hizli', boy: 2.28, agirlik: [0.6, 8], hassas: 1.5, guc: 0.6, atis: 1.1, blank: 0x111318, sap: 0xb58a58, sapTur: 'mantar', dipMm: 7.2, ucMm: 0.8, halka: 9, ilkMm: 16, uc: 0xffffff, yazi: 'SOLID 228', yaziRenk: '#e2b84a' },
  spingiris: { ad: 'Spin 2.10 m · 7-28 g', tur: 'spin', kalite: 1, aksiyon: 'orta', boy: 2.1, agirlik: [7, 28], hassas: 0.95, guc: 0.85, atis: 1.1, blank: 0x5b2730, sap: 0x1b1b1d, dipMm: 10, ucMm: 1.8, halka: 7, ilkMm: 25, yazi: 'SPIN 210', yaziRenk: '#e8d8c0' },
  spin: { ad: 'Spin 2.40 m · 10-40 g', tur: 'spin', kalite: 2, aksiyon: 'hizli', boy: 2.4, agirlik: [10, 40], hassas: 1.1, guc: 0.9, atis: 1.25, blank: 0x1d3552, sap: 0xb58a58, sapTur: 'mantar', dipMm: 11, ucMm: 1.7, halka: 8, ilkMm: 25, yazi: 'SEABASS 240', yaziRenk: '#dfe8ee' },
  spinust: { ad: 'Spin 2.70 m · 15-60 g · yüksek karbon', tur: 'spin', kalite: 3, aksiyon: 'hizli', boy: 2.7, agirlik: [15, 60], hassas: 1.2, guc: 1.05, atis: 1.45, blank: 0x14161a, sap: 0x1b1c1f, dipMm: 12, ucMm: 1.7, halka: 9, ilkMm: 25, yazi: 'LONGCAST 270', yaziRenk: '#e05a3a' },
  jig: { ad: 'Jig 1.83 m · 100-250 g', tur: 'jig', kalite: 2, aksiyon: 'orta', boy: 1.83, agirlik: [100, 250], hassas: 0.8, guc: 1.6, atis: 0.8, blank: 0x14213d, sap: 0x222222, dipMm: 13, ucMm: 2.6, halka: 7, ilkMm: 30, yazi: 'JIG 183', yaziRenk: '#e2b84a' },
  jigyavas: { ad: 'Yavaş jig 1.98 m · 80-220 g', tur: 'jig', kalite: 3, aksiyon: 'yavas', boy: 1.98, agirlik: [80, 220], hassas: 1.05, guc: 1.5, atis: 0.85, blank: 0x1a1d22, sap: 0x222222, dipMm: 10.5, ucMm: 1.9, halka: 9, ilkMm: 22, yazi: 'SLOW 198', yaziRenk: '#64c8b0' },
  agir: { ad: 'Ağır tekne 1.65 m · 150-400 g', tur: 'jig', kalite: 2, aksiyon: 'orta', boy: 1.65, agirlik: [150, 400], hassas: 0.6, guc: 1.9, atis: 0.7, blank: 0x2b2b2e, sap: 0x3a2413, dipMm: 17, ucMm: 3.4, halka: 5, ilkMm: 35, yazi: 'HEAVY 165', yaziRenk: '#d8a040' },
  // çarşıda satılan modeller: boy ve atar üretici ya da satıcı künyesinden; güç ve hassaslık bizim tahminimiz
  alivio: { ad: 'Shimano Alivio Boat 1.50 m · 200 g', tur: 'dip', kalite: 1, aksiyon: 'orta', boy: 1.5, agirlik: [50, 200], hassas: 0.82, guc: 1.32, atis: 0.75, blank: 0x24507e, sap: 0x1a1a1c, dipMm: 12.5, ucMm: 2.4, halka: 5, ilkMm: 28, uc: 0xf2efe6, yazi: 'ALIVIO BOAT 150', yaziRenk: '#e6eef4' },
  vengbot: { ad: 'Shimano Vengeance AX Boat Tele 2.40 m · 150 g', tur: 'dip', kalite: 2, aksiyon: 'orta', boy: 2.4, agirlik: [40, 150], hassas: 0.98, guc: 1.25, atis: 1.05, blank: 0x23262b, sap: 0x1a1a1c, dipMm: 14, ucMm: 2.1, halka: 7, ilkMm: 28, uc: 0xe03a2e, yazi: 'VENGEANCE BOAT 240', yaziRenk: '#e2574a' },
  catbot: { ad: 'Shimano Catana CX Boat Quiver 2.40 m · 150 g', tur: 'dip', kalite: 2, aksiyon: 'hizli', boy: 2.4, agirlik: [30, 150], hassas: 1.16, guc: 1.18, atis: 1.08, blank: 0x5a1f22, sap: 0x1a1a1c, dipMm: 13.5, ucMm: 1.6, halka: 8, ilkMm: 26, uc: 0xffd23a, yazi: 'CATANA BOAT 240', yaziRenk: '#f0d8d0' },
  matrix: { ad: 'Ryuji Matrix 2.28 m · 2-15 g', tur: 'lrf', kalite: 1, aksiyon: 'hizli', boy: 2.28, agirlik: [2, 15], hassas: 1.28, guc: 0.66, atis: 1.05, blank: 0x2b2f36, sap: 0x222222, dipMm: 8.2, ucMm: 1.2, halka: 8, ilkMm: 20, yazi: 'MATRIX 228', yaziRenk: '#8fe08a' },
  rockfish: { ad: 'Kudos Rock Fish 2.30 m · 1-14 g', tur: 'lrf', kalite: 2, aksiyon: 'hizli', boy: 2.3, agirlik: [1, 14], hassas: 1.38, guc: 0.68, atis: 1.08, blank: 0x1c2f3f, sap: 0x222222, dipMm: 7.8, ucMm: 1.1, halka: 8, ilkMm: 18, uc: 0xff8a3a, yazi: 'ROCK FISH 230', yaziRenk: '#ffb27a' },
  catspin: { ad: 'Shimano Catana GX Tele 2.40 m · 10-30 g', tur: 'spin', kalite: 1, aksiyon: 'orta', boy: 2.4, agirlik: [10, 30], hassas: 0.98, guc: 0.86, atis: 1.16, blank: 0x6b2026, sap: 0x1b1b1d, dipMm: 12, ucMm: 1.8, halka: 7, ilkMm: 25, yazi: 'CATANA GX 240', yaziRenk: '#f0d8d0' },
  vengspin: { ad: 'Shimano Vengeance CX 2.40 m · 10-35 g', tur: 'spin', kalite: 2, aksiyon: 'orta', boy: 2.4, agirlik: [10, 35], hassas: 1.08, guc: 0.92, atis: 1.22, blank: 0x1d1f24, sap: 0xb58a58, sapTur: 'mantar', dipMm: 11, ucMm: 1.7, halka: 8, ilkMm: 25, yazi: 'VENGEANCE CX 240', yaziRenk: '#e2574a' },
  strobe: { ad: 'Ryuji Strobe II 1.98 m · 40-110 g', tur: 'jig', kalite: 2, aksiyon: 'orta', boy: 1.98, agirlik: [40, 110], hassas: 0.95, guc: 1.32, atis: 0.95, blank: 0x1f2a5a, sap: 0x222222, dipMm: 12, ucMm: 2.1, halka: 7, ilkMm: 28, yazi: 'STROBE II 198', yaziRenk: '#7fd4e0' },
  spectra: { ad: 'Ryuji Spectra 1.85 m · 50-300 g', tur: 'jig', kalite: 2, aksiyon: 'orta', boy: 1.85, agirlik: [50, 300], hassas: 0.86, guc: 1.65, atis: 0.82, blank: 0x4a2a6a, sap: 0x222222, dipMm: 14, ucMm: 2.7, halka: 7, ilkMm: 30, yazi: 'SPECTRA 185', yaziRenk: '#e6d0f4' },
};
// kamışın seçili takıma uyması: yanlış tür kamış hissi ve atışı biraz düşürür
// Oyun tekneden dibe bırakmaya odaklı: atıp çekilen sahte yemler, takımları ve hafif kamışları şimdilik kapalı.
// Tablolar durur (eski sürümdeki arkadaşın elinde görünürler); raf, menü, öneri ve çanta bu süzgeçten geçer.
const KAPALI = { takim: ['spin', 'atcek'], yem: ['kasik', 'rapala', 'silikon', 'jig', 'zoka'], kamisTur: ['spin', 'lrf'], tur: ['loligo'] };
export const kapali = (tablo, id) => (tablo === 'kamis' ? KAPALI.kamisTur.includes(KAMISLAR[id]?.tur) : !!KAPALI[tablo]?.includes(id));
export const kamisUygun = (k, takim) => KAMIS_TUR[k.tur].takim.includes(takim);
export const MAKINELER = {
  eski: { ad: 'Eski 2000 · gıcırtılı', boy: 0.76, drag: 0.56, hiz: 0.76, oran: 4.7, hassas: 0.92, govde: 0x5d5a52, sus: 0x7a4a2c, puruz: 0.62, yazi: 'DEDE 2000', yaziRenk: '#b8a888' },
  kucuk: { ad: '2500 · hafif', boy: 0.82, drag: 0.75, hiz: 0.85, oran: 5.2, hassas: 1.05, govde: 0xb9c2c8, sus: 0x2f7fd0, yazi: 'LIGHT 2500', yaziRenk: '#123a66' },
  ares: { ad: 'Ryuji Ares X 4000 (senin)', boy: 1, drag: 1, hiz: 1, oran: 5.2, hassas: 1 },
  buyuk: { ad: '6000 · orta-büyük', boy: 1.16, drag: 1.35, hiz: 1.12, oran: 5, hassas: 0.96, govde: 0x14202e, sus: 0xc23a2e, yazi: 'POWER 6000', yaziRenk: '#f0d8d0' },
  m8000: { ad: '8000 · büyük', boy: 1.28, drag: 1.7, hiz: 1.25, oran: 4.9, hassas: 0.92, govde: 0x18382e, sus: 0xd8b04a, yazi: 'DEEP 8000', yaziRenk: '#ecd48a' },
  m10000: { ad: '10000 · iri balık / jig', boy: 1.4, drag: 2.1, hiz: 1.38, oran: 4.6, hassas: 0.87, govde: 0xe2e6e8, sus: 0xe0a020, yazi: 'OCEAN 10000', yaziRenk: '#1c2a38' },
  // fren, tur oranı, turda sarım ve ağırlık üreticinin künyesinden (fren kg = 7 × drag^1.8, sarım cm = 82 × hiz)
  sienna25: { ad: 'Shimano Sienna FG 2500 · 250 g', boy: 0.82, drag: 0.733, hiz: 0.866, oran: 5, hassas: 1.04, govde: 0x2a2d31, sus: 0xc9a24a, yazi: 'SIENNA 2500', yaziRenk: '#e8d9a8' },
  sienna40: { ad: 'Shimano Sienna FG 4000 · 320 g', boy: 0.98, drag: 1.114, hiz: 1, oran: 5.2, hassas: 1, govde: 0x2a2d31, sus: 0xc9a24a, yazi: 'SIENNA 4000', yaziRenk: '#e8d9a8' },
  ninja25: { ad: 'Daiwa Ninja LT 2500 · 235 g', boy: 0.8, drag: 1.219, hiz: 0.915, oran: 5.3, hassas: 1.12, govde: 0x17191c, sus: 0xc23a2e, yazi: 'NINJA LT 2500', yaziRenk: '#f0d8d0' },
  ninja40: { ad: 'Daiwa Ninja LT 4000-C · 270 g', boy: 0.95, drag: 1.349, hiz: 1, oran: 5.2, hassas: 1.08, govde: 0x17191c, sus: 0xc23a2e, yazi: 'NINJA LT 4000', yaziRenk: '#f0d8d0' },
  battle60: { ad: 'Penn Battle III 6000 · hızlı sarar', boy: 1.18, drag: 1.305, hiz: 1.27, oran: 5.6, hassas: 0.96, govde: 0x1b1d20, sus: 0xc8a038, yazi: 'BATTLE III 6000', yaziRenk: '#e6c264' },
  battle80: { ad: 'Penn Battle III 8000 · güçlü fren', boy: 1.3, drag: 1.446, hiz: 1.18, oran: 4.7, hassas: 0.92, govde: 0x1b1d20, sus: 0xc8a038, yazi: 'BATTLE III 8000', yaziRenk: '#e6c264' },
};
// kolun bir turunda makaraya sarılan misina (cm): büyük makara bir turda daha çok toplar
export const turCm = (m) => Math.round(82 * m.hiz);
// tip: ip (örgü) esnemez, dibi ve vuruşu net iletir; misina (monofil) hafif esner. cap: akıntının ipe bindirdiği yük
// mm: gerçek çap (görünen kalınlık ve suyun sürüklemesi) · renkler: jig ipi her 10 m'de renk değiştirir, derinlik ipten okunur · say: saydamlık
export const MISINALAR = {
  ince: { ad: 'İp · örgü 0.12 · 5 kg', tip: 'ip', mm: 0.12, kg: 5, cap: 0.8, hassas: 1.32, renk: 0xe9ede6, boy: 150, esnek: 0.95 },
  winx: { ad: 'İp · Winx X8 örgü 0.18 · 7,5 kg (senin)', tip: 'ip', mm: 0.18, kg: 7.5, cap: 0.9, hassas: 1.25, renk: 0x3fb257, boy: 150, esnek: 1 },
  kalin: { ad: 'İp · örgü 0.25 · 17 kg', tip: 'ip', mm: 0.25, kg: 17, cap: 1, hassas: 1.15, renk: 0x5d6b34, boy: 200, esnek: 1 },
  jig: { ad: 'İp · 5 renkli jig örgüsü 0.40 · 30 kg', tip: 'ip', mm: 0.4, kg: 30, cap: 1.2, hassas: 1.05, renk: 0xe07b2a, renkler: [0xe07b2a, 0x3a7fd0, 0x46a850, 0xd8407a, 0xe2c93a], boy: 300, esnek: 1 },
  mono20: { ad: 'Misina · şeffaf 0.20 · 3 kg', tip: 'misina', mm: 0.2, kg: 3, cap: 1.05, hassas: 0.72, renk: 0xeaf3f5, say: 0.5, boy: 120, esnek: 1.45 },
  mono25: { ad: 'Misina · şeffaf 0.25 · 5 kg', tip: 'misina', mm: 0.25, kg: 5, cap: 1.15, hassas: 0.75, renk: 0xeaf3f5, say: 0.5, boy: 150, esnek: 1.45 },
  mono: { ad: 'Misina · şeffaf 0.30 · 6,5 kg', tip: 'misina', mm: 0.3, kg: 6.5, cap: 1.3, hassas: 0.7, renk: 0xe8f2f4, say: 0.52, boy: 150, esnek: 1.45 },
  mono45: { ad: 'Misina · mavi 0.45 · 13 kg', tip: 'misina', mm: 0.45, kg: 13, cap: 1.6, hassas: 0.6, renk: 0x9cc8ee, say: 0.6, boy: 200, esnek: 1.45 },
  jb13: { ad: 'İp · Daiwa J-Braid Grand X8 0.13 · 8,5 kg', tip: 'ip', mm: 0.13, kg: 8.5, cap: 0.82, hassas: 1.32, renk: 0xb9c2c6, boy: 135, esnek: 0.95 },
  jb18: { ad: 'İp · Daiwa J-Braid Grand X8 0.18 · 12,5 kg', tip: 'ip', mm: 0.18, kg: 12.5, cap: 0.9, hassas: 1.27, renk: 0xc9e23a, boy: 135, esnek: 1 },
  jb24: { ad: 'İp · Daiwa J-Braid Grand X8 0.24 · 22 kg', tip: 'ip', mm: 0.24, kg: 22, cap: 1, hassas: 1.18, renk: 0x2f7fb8, boy: 135, esnek: 1 },
  invizi: { ad: 'Misina · Ryuji Invizi florokarbon 0.20 · 2,95 kg', tip: 'misina', mm: 0.2, kg: 2.95, cap: 1, hassas: 0.84, renk: 0xeaf3f5, say: 0.32, boy: 150, esnek: 1.25 },
};
export const ipRengi = (m, metre) => (m.renkler ? m.renkler[Math.floor(Math.max(0, metre) / 10) % m.renkler.length] : m.renk);
// urkme: temkinli balığın yemden kaçınma payı
export const KOSTEKLER = {
  ince: { ad: 'Florokarbon 0.20', kg: 3.6, urkme: 0 },
  orta: { ad: 'Florokarbon 0.30', kg: 7, urkme: 0.2 },
  kalin: { ad: 'Florokarbon 0.45', kg: 14, urkme: 0.45 },
  kalin60: { ad: 'Florokarbon 0.60 · iri balık', kg: 22, urkme: 0.65 },
  kalin80: { ad: 'Florokarbon 0.80 · dev balık', kg: 36, urkme: 0.85 },
};
// iğneler. no: numarası · tel: kalınlık (mm) · kg: bundan ağır yükte açılır · az: bundan hafif balığın ağzına sığmaz · cok: bundan irisinde küçük kalır, iyi oturmaz
// urk: kalın demiri gören ürkek balık · dayan: yemi tutma çarpanı · canli: uzun, ince yemi iyi taşır · kendi: balığı kendi yakalar (ağız kenarından)
export const IGNELER = {
  sode10: { k: 1, ad: 'Sode · no 10', no: '10', tel: 0.45, kg: 2.5, az: 0, cok: 0.6, urk: -0.05, dayan: 0.9, boy: 0.7, agiz: 0.5, sap: 0.9, not: 'İncecik. Ufak ağızlı balık: isparoz, kupes, istavrit.' },
  aber6: { k: 1, ad: 'Aberdeen · no 6 uzun pala', no: '6', tel: 0.6, kg: 5, az: 0.03, cok: 1.2, urk: -0.02, dayan: 1, canli: 1.4, boy: 0.85, agiz: 0.55, sap: 1.35, not: 'Uzun saplı. Kurt, mamun ve sülünez boylu boyunca takılır.' },
  cinu4: { k: 2, ad: 'Chinu · no 4 (senin)', no: '4', tel: 0.85, kg: 14, az: 0.03, cok: 3.5, urk: 0, dayan: 1, boy: 1, agiz: 0.72, sap: 0.8, not: 'Kıyının her işe yarayan iğnesi. Çupra, karagöz, mercan.' },
  cinu4u: { k: 1, ad: 'Chinu · no 4 ucuz tel', no: '4', tel: 0.8, kg: 9, az: 0.03, cok: 3, urk: 0, dayan: 0.95, boy: 1, agiz: 0.72, sap: 0.8, not: 'Paketi üç kuruş ama teli yumuşak: çabuk açılır, bazen kırılır.' },
  cinu4c: { k: 3, ad: 'Chinu karbon · no 4', no: '4', tel: 0.8, kg: 18, az: 0.03, cok: 4, urk: -0.02, dayan: 1.05, boy: 1, agiz: 0.72, sap: 0.8, not: 'Karbon çelik, ucu jilet gibi. Kolay kolay açılmaz.' },
  beak1: { k: 2, ad: 'Damaklı Beak · no 1', no: '1', tel: 1, kg: 16, az: 0.12, cok: 5, urk: 0.05, dayan: 1.25, damak: 1, boy: 1.1, agiz: 0.75, sap: 1, not: 'Sapındaki çentikler yemi bırakmaz. Levrek, mırmır, mercan.' },
  daire30: { k: 3, ad: 'Daire · 3/0', no: '3/0', tel: 1.25, kg: 26, az: 0.5, cok: 15, urk: 0.08, dayan: 1.1, kendi: 1, daire: 1, boy: 1.25, agiz: 0.95, sap: 0.7, not: 'Balık kendini takar, ağız kenarından tutar, kolay çıkmaz.' },
  oshau50: { k: 3, ad: "O'Shaughnessy · 5/0", no: '5/0', tel: 1.7, kg: 40, az: 1.5, cok: 99, urk: 0.15, dayan: 1.1, boy: 1.5, agiz: 1, sap: 1.05, not: 'Kalın dövme iğne. Akya, sinarit, mığrı. Ufak balık yalnız yemi yer.' },
  maruto16: { k: 2, ad: 'Maruto 2498 nikel · no 16', no: '16', tel: 0.38, kg: 2.2, az: 0, cok: 0.4, urk: -0.06, dayan: 0.85, boy: 0.55, agiz: 0.5, sap: 0.9, not: 'En ufak iğne. İzmarit, kupes, gümüş gibi küçük ağızlılara.' },
  mustad1: { k: 3, ad: 'Mustad 10829 siyah · no 1', no: '1', tel: 0.95, kg: 21, az: 0.1, cok: 6, urk: -0.01, dayan: 1.05, boy: 1.1, agiz: 0.75, sap: 0.8, not: 'Siyah nikel, kısa pala. İri çupra, sargoz, levrek.' },
  owner10: { k: 3, ad: 'Owner 50343 Chinu · 1/0', no: '1/0', tel: 1.05, kg: 24, az: 0.2, cok: 9, urk: 0.02, dayan: 1.08, boy: 1.18, agiz: 0.78, sap: 0.8, not: 'Japon çeliği, çok sivri. İri mercan, sinarit yavrusu, levrek.' },
  mustad30: { k: 2, ad: 'Mustad 530 bronz · 3/0', no: '3/0', tel: 1.2, kg: 24, az: 0.5, cok: 13, urk: 0.1, dayan: 1.05, boy: 1.28, agiz: 0.9, sap: 1.15, not: 'Sağlam, hesaplı. Mercan, karagöz ve daha irisi.' },
  mutu10: { k: 3, ad: 'Owner Mutu Light daire · 1/0', no: '1/0', tel: 0.85, kg: 11, az: 0.15, cok: 5, urk: 0, dayan: 1.05, kendi: 1, daire: 1, boy: 1.1, agiz: 0.9, sap: 0.7, not: 'İnce telli daire iğne: balık kendini takar. İnce takıma göre.' },
  beak20: { k: 2, ad: "Mustad 94140 Beak · 2/0", no: '2/0', tel: 1.35, kg: 30, az: 0.4, cok: 14, urk: 0.09, dayan: 1.2, damak: 1, boy: 1.25, agiz: 0.88, sap: 1.05, not: 'Kalın tel, eğik uç. Lahoz, sinarit, iri levrek.' },
};
export const KURSUNLAR = [20, 30, 40, 60, 80, 100, 125, 150, 200];

// Yandan profil: [s, y] noktaları; s 0 kuyruk sapı → 1 burun, y boyun kesri olarak.
const ust = (...n) => n;
const SEKIL = {
  cipura: { ust: ust([0, .045], [.18, .11], [.45, .2], [.66, .225], [.8, .19], [.9, .13], [.965, .065], [1, -.005]), alt: ust([0, -.045], [.18, -.09], [.45, -.17], [.7, -.165], [.86, -.11], [.96, -.06], [1, -.035]) },
  levrek: { ust: ust([0, .04], [.2, .075], [.45, .125], [.65, .12], [.82, .085], [.93, .045], [1, .005]), alt: ust([0, -.04], [.2, -.07], [.45, -.11], [.7, -.105], [.86, -.07], [.95, -.045], [1.02, -.025]) },
  oval: { ust: ust([0, .045], [.18, .11], [.45, .2], [.64, .2], [.8, .14], [.91, .08], [1, 0]), alt: ust([0, -.045], [.2, -.11], [.45, -.18], [.68, -.165], [.84, -.11], [.95, -.055], [1, -.025]) },
  ince: { ust: ust([0, .032], [.2, .075], [.45, .115], [.68, .11], [.84, .075], [.94, .04], [1, 0]), alt: ust([0, -.032], [.2, -.065], [.45, -.11], [.68, -.1], [.85, -.065], [.95, -.038], [1, -.02]) },
  sinarit: { ust: ust([0, .042], [.18, .1], [.45, .175], [.65, .185], [.77, .185], [.86, .13], [.95, .085], [1, .02]), alt: ust([0, -.042], [.2, -.095], [.45, -.15], [.7, -.14], [.86, -.105], [.95, -.075], [1, -.05]) },
  kefal: { ust: ust([0, .048], [.2, .09], [.5, .11], [.75, .09], [.9, .06], [.97, .032], [1, .005]), alt: ust([0, -.048], [.2, -.08], [.5, -.115], [.75, -.1], [.9, -.06], [.97, -.032], [1, -.01]) },
  barbun: { ust: ust([0, .03], [.25, .075], [.55, .115], [.75, .13], [.88, .11], [.95, .06], [1, -.02]), alt: ust([0, -.03], [.25, -.065], [.55, -.085], [.8, -.08], [.93, -.065], [1, -.055]) },
  mirmir: { ust: ust([0, .038], [.2, .09], [.45, .145], [.65, .145], [.8, .1], [.92, .045], [1.03, -.03]), alt: ust([0, -.038], [.2, -.07], [.45, -.11], [.7, -.1], [.86, -.08], [.96, -.065], [1.03, -.05]) },
  torpido: { ust: ust([0, .018], [.14, .05], [.4, .11], [.62, .12], [.8, .09], [.92, .05], [1, 0]), alt: ust([0, -.018], [.14, -.045], [.4, -.105], [.62, -.11], [.8, -.085], [.92, -.045], [1, -.015]) },
  sargoz: { ust: ust([0, .04], [.17, .11], [.42, .215], [.62, .215], [.78, .165], [.89, .09], [.96, .04], [1, 0]), alt: ust([0, -.04], [.18, -.11], [.42, -.19], [.66, -.17], [.82, -.115], [.93, -.06], [1, -.028]) },
  karagoz: { ust: ust([0, .042], [.18, .105], [.44, .19], [.64, .19], [.8, .145], [.91, .085], [1, 0]), alt: ust([0, -.042], [.2, -.1], [.45, -.17], [.68, -.155], [.84, -.11], [.95, -.058], [1, -.028]) },
  mercan: { ust: ust([0, .042], [.18, .1], [.42, .185], [.62, .215], [.76, .21], [.87, .155], [.94, .09], [1, .005]), alt: ust([0, -.042], [.2, -.1], [.45, -.165], [.7, -.15], [.86, -.11], [.95, -.07], [1, -.035]) },
  melanur: { ust: ust([0, .034], [.2, .09], [.45, .142], [.66, .138], [.82, .098], [.93, .052], [1, .002]), alt: ust([0, -.034], [.2, -.085], [.45, -.135], [.68, -.122], [.85, -.08], [.95, -.045], [1, -.022]) },
  istavrit: { ust: ust([0, .016], [.14, .042], [.35, .1], [.62, .125], [.8, .1], [.93, .055], [1, .008]), alt: ust([0, -.016], [.14, -.038], [.35, -.088], [.62, -.11], [.8, -.092], [.93, -.056], [1.02, -.02]) },
  kolyoz: { ust: ust([0, .014], [.16, .045], [.42, .092], [.66, .095], [.82, .072], [.93, .038], [1, -.002]), alt: ust([0, -.014], [.16, -.042], [.42, -.088], [.66, -.09], [.82, -.068], [.93, -.036], [1, -.01]) },
  lufer: { ust: ust([0, .032], [.2, .078], [.45, .128], [.66, .13], [.83, .098], [.93, .055], [.99, .012]), alt: ust([0, -.032], [.2, -.07], [.45, -.11], [.68, -.112], [.86, -.082], [.96, -.052], [1.03, -.01]) },
  migri: { ust: ust([0, .008], [.2, .03], [.5, .046], [.78, .05], [.92, .04], [1, .006]), alt: ust([0, -.008], [.2, -.03], [.5, -.046], [.78, -.048], [.92, -.036], [1, -.01]) },
  zargana: { ust: ust([0, .012], [.2, .03], [.45, .04], [.66, .038], [.76, .024], [.84, .007], [1, .002]), alt: ust([0, -.012], [.2, -.028], [.45, -.04], [.66, -.038], [.76, -.026], [.84, -.01], [1, -.004]) },
  akya: { ust: ust([0, .022], [.18, .07], [.45, .16], [.68, .165], [.84, .11], [.94, .055], [1, .005]), alt: ust([0, -.022], [.18, -.065], [.45, -.13], [.68, -.125], [.84, -.085], [.95, -.045], [1, -.02]) },
  lahoz: { ust: ust([0, .046], [.2, .095], [.45, .152], [.66, .158], [.82, .118], [.93, .064], [1, .01]), alt: ust([0, -.046], [.2, -.09], [.45, -.138], [.68, -.135], [.85, -.098], [.96, -.056], [1.02, -.02]) },
  iskorpit: { ust: ust([0, .042], [.2, .095], [.45, .155], [.65, .185], [.78, .165], [.9, .1], [1, .012]), alt: ust([0, -.042], [.2, -.085], [.45, -.135], [.68, -.152], [.86, -.115], [.96, -.062], [1.02, -.02]) },
  eskina: { ust: ust([0, .035], [.18, .085], [.42, .165], [.62, .2], [.78, .165], [.9, .088], [1, -.018]), alt: ust([0, -.035], [.2, -.078], [.45, -.115], [.7, -.112], [.87, -.086], [.97, -.056], [1, -.045]) },
  minekop: { ust: ust([0, .034], [.2, .085], [.45, .145], [.64, .155], [.8, .118], [.92, .06], [1, -.014]), alt: ust([0, -.034], [.2, -.07], [.45, -.1], [.7, -.1], [.87, -.08], [.97, -.055], [1, -.04]) },
  tranca: { ust: ust([0, .042], [.18, .1], [.45, .175], [.65, .195], [.78, .208], [.88, .168], [.955, .1], [1, .02]), alt: ust([0, -.042], [.2, -.095], [.45, -.155], [.7, -.145], [.86, -.11], [.95, -.078], [1, -.05]) },
  kirma: { ust: ust([0, .036], [.18, .09], [.43, .162], [.63, .172], [.78, .138], [.9, .08], [1, -.004]), alt: ust([0, -.036], [.2, -.08], [.45, -.125], [.7, -.12], [.86, -.085], [.95, -.055], [1, -.03]) },
  lambuka: { ust: ust([0, .018], [.2, .052], [.5, .1], [.75, .134], [.88, .134], [.96, .088], [1, .005]), alt: ust([0, -.018], [.2, -.046], [.5, -.085], [.75, -.1], [.9, -.078], [1, -.034]) },
  avci: { ust: ust([0, .022], [.18, .064], [.45, .134], [.68, .138], [.84, .1], [.94, .055], [1, .005]), alt: ust([0, -.022], [.18, -.06], [.45, -.12], [.68, -.12], [.84, -.085], [.95, -.045], [1, -.016]) },
  iskarmoz: { ust: ust([0, .026], [.2, .05], [.45, .062], [.7, .056], [.86, .036], [1, .002]), alt: ust([0, -.026], [.2, -.048], [.45, -.06], [.7, -.055], [.86, -.036], [1.02, -.008]) },
  loligo: { ust: ust([0, .004], [.05, .026], [.18, .056], [.38, .07], [.54, .068], [.605, .062], [.625, .046], [.69, .054], [.73, .044], [.76, .03]), alt: ust([0, -.004], [.05, -.026], [.18, -.056], [.38, -.07], [.54, -.068], [.605, -.062], [.625, -.046], [.69, -.054], [.73, -.044], [.76, -.03]) },
  sivriburun: { ust: ust([0, 0.045], [0.18, 0.11], [0.45, 0.2], [0.64, 0.205], [0.78, 0.155], [0.9, 0.075], [0.97, 0.024], [1.02, -0.012]), alt: ust([0, -0.045], [0.2, -0.11], [0.45, -0.18], [0.68, -0.165], [0.84, -0.11], [0.94, -0.062], [1.02, -0.032]) },
  trakonya: { ust: ust([0, 0.03], [0.3, 0.06], [0.6, 0.084], [0.8, 0.08], [0.92, 0.058], [1, 0.012]), alt: ust([0, -0.03], [0.3, -0.06], [0.6, -0.076], [0.85, -0.07], [0.95, -0.05], [1, -0.022]) },
  balon: { ust: ust([0, 0.022], [0.15, 0.036], [0.35, 0.085], [0.6, 0.12], [0.8, 0.106], [0.92, 0.066], [1, 0.012]), alt: ust([0, -0.022], [0.15, -0.036], [0.35, -0.09], [0.6, -0.126], [0.8, -0.1], [0.92, -0.06], [1, -0.03]) },
  ahtapot: { ust: ust([0, 0.02], [0.05, 0.075], [0.15, 0.115], [0.26, 0.11], [0.34, 0.075], [0.4, 0.06], [0.46, 0.055], [0.52, 0.03]), alt: ust([0, -0.02], [0.05, -0.075], [0.15, -0.115], [0.26, -0.11], [0.34, -0.075], [0.4, -0.06], [0.46, -0.055], [0.52, -0.03]) },
  kirlangic: { ust: ust([0, .022], [.25, .055], [.55, .1], [.75, .125], [.87, .108], [.95, .058], [1, -.008]), alt: ust([0, -.022], [.25, -.05], [.55, -.08], [.8, -.086], [.93, -.07], [1, -.044]) },
};

// derin: sevdiği katman (0 yüzey, 1 dip) · guc: mücadele sertliği · yem: iştah · vurus: yeme vuruş biçimi
// huy: mücadele karakteri · urkek: kalın takımdan çekinme
// yemleme kovası: her malzeme ayrı balıkları toplar (0..1) ve ayrı derinliğe batar
// yol: o yemin gerçekte atılış biçimleri, ilki en doğrusu · tl: kilosu
export const KOVA = {
  hamur: { ad: 'Hamur topu', batis: 'orta', yol: ['avuc', 'torba'], tl: 50, not: 'Sıkılmış top olarak atılır, hızla iner, dipte dağılır.', ceker: { kefal: 1, kupes: 1, isparoz: 0.8, melanur: 0.7, sargoz: 0.5, cipura: 0.4, sarpa: 1, izmarit: 0.7 } },
  yengec: { ad: 'Kırık yengeç ve midye', batis: 'dip', yol: ['kepce', 'torba'], tl: 90, not: 'Kabuğuyla kırılır, kepçeyle dökülür. Dibi yemler, yavaş doyurur.', ceker: { cipura: 1, sargoz: 0.9, karagoz: 0.8, mirmir: 0.6, mercan: 0.5, sinarit: 0.4, minekop: 0.8, tranca: 0.4, iskorpit: 0.4 } },
  karides: { ad: 'Karides kırığı', batis: 'dip', yol: ['avuc', 'torba'], tl: 140, not: 'Azar azar serpilir. Ağır iner, inerken de yenir.', ceker: { mirmir: 1, barbun: 1, mercan: 0.8, levrek: 0.7, sargoz: 0.6, cipura: 0.5, karagoz: 0.5, isparoz: 0.5, kirma: 1, eskina: 0.9, hani: 0.8, iskorpit: 0.8, kirlangic: 0.8, minekop: 0.6 } },
  sardalya: { ad: 'Doğranmış sardalya', batis: 'orta', yol: ['file', 'avuc', 'torba'], tl: 100, not: 'Fileyle bordadan sarkıtılır, yağı akıntıyla iz bırakır. Yırtıcı çeker, çabuk doyurur.', ceker: { istavrit: 1, kolyoz: 1, lufer: 0.9, palamut: 0.8, migri: 0.8, akya: 0.6, sinarit: 0.6, levrek: 0.6, mercan: 0.4, tombik: 0.9, lambuka: 0.9, avci: 0.7, iskarmoz: 0.7, lahoz: 0.7, lipsoz: 0.6, tranca: 0.6 } },
  ekmek: { ad: 'Ekmek ve balık unu', batis: 'ust', yol: ['avuc', 'file'], tl: 40, not: 'Islatılıp serpilir, bir dakika yüzer. Yüzey balığı için.', ceker: { kefal: 1, melanur: 1, zargana: 0.8, kupes: 0.6, istavrit: 0.4, sarpa: 0.9, izmarit: 0.4 } },
};

export const TURLER = {
  cipura: { ad: 'Çupra', kg: [0.09, 3.5], cm: [17, 58], guc: 1.15, derin: 0.93, vurus: 'cupra', huy: 'kafaci', urkek: 1,
    yem: { yengec: 1, midye: 1, sulunez: 1, mamun: 1, karides: 0.45, kurt: 0.6, sardalya: 0.35, cimcim: 0.25 }, sirt: '#5b6a78', yan: '#c3ccd2', karin: '#f1f3f2', yuzgec: '#6f7d88', sekil: 'cipura', en: 0.29, kuyruk: 'catal',
    not: 'Alnında gözlerin arasında altın bant, solungaç üstünde koyu leke. Yemi ağzında ezer: önce ufak tıkırtılar, sonra ağır çekiş. Yarım kilonun altındakine lidaki denir; sürüyle, daha sığda ve otlukta gezer.' },
  levrek: { ad: 'Levrek', kg: [0.33, 6], cm: [30, 80], guc: 1.15, derin: 0.3, vurus: 'emme', huy: 'sicrayan', urkek: 0.7,
    yem: { mamun: 0.9, rapala: 0.9, silikon: 0.8, karides: 0.7, kurt: 0.6, sardalya: 0.6, kasik: 0.4, cimcim: 0.7, hamsi: 0.6 }, sirt: '#56666a', yan: '#c2ccca', karin: '#f4f4ee', yuzgec: '#7d8986', sekil: 'levrek', en: 0.48, kuyruk: 'duz',
    not: 'Uzun gümüş gövde, iri ağız, iki ayrı sırt yüzgeci. Yemi emer, sonra yürür; sudan sıçrar.' },
  sargoz: { ad: 'Sargoz', kg: [0.13, 1.8], cm: [18, 44], guc: 1.1, derin: 0.8, vurus: 'sargoz', huy: 'kayaci', urkek: 0.8,
    yem: { midye: 1, mamun: 0.8, karides: 0.8, yengec: 0.9, kurt: 0.8, sulunez: 0.6, hamur: 0.2, cimcim: 0.9 }, sirt: '#6f777a', yan: '#c9cecd', karin: '#e9ebe6', yuzgec: '#5f6466', sekil: 'sargoz', en: 0.31, kuyruk: 'catal',
    not: 'Yuvarlak gövdede ince dikey çizgiler, kuyruk sapında eyer leke. Sert tıklar, vurunca kayaya kaçar.' },
  karagoz: { ad: 'Karagöz', kg: [0.07, 1.1], cm: [15, 38], guc: 0.95, derin: 0.72, vurus: 'karagoz', huy: 'kayaci', urkek: 0.6,
    yem: { kurt: 1, mamun: 1, karides: 0.85, midye: 0.8, hamur: 0.4, cimcim: 0.95 }, sirt: '#6a6f66', yan: '#c6c9bd', karin: '#e8e8dc', yuzgec: '#4d5048', sekil: 'karagoz', en: 0.36, kuyruk: 'catal',
    not: 'Ensede ve kuyruk sapında iki kalın siyah kuşak. Kısa, sert iki üç tık, ardından kapıp çeker.' },
  melanur: { ad: 'Melanur', kg: [0.06, 0.7], cm: [14, 32], guc: 0.75, derin: 0.12, vurus: 'kucuk', huy: 'duz', urkek: 0.7,
    yem: { tuy: 0.4, hamur: 1, kurt: 0.6, mamun: 0.5, karides: 0.4, sardalya: 0.5, silikon: 0.25, cimcim: 0.5 }, sirt: '#5d7280', yan: '#c5d2d8', karin: '#f2f5f5', yuzgec: '#76878f', sekil: 'melanur', en: 0.64, kuyruk: 'catal',
    not: 'İri göz, kuyruk dibinde beyaz halkalı siyah benek. Üst suda hızlı hızlı vurur.' },
  isparoz: { ad: 'İsparoz', kg: [0.015, 0.3], cm: [9, 25], guc: 0.45, derin: 0.75, vurus: 'kucuk', huy: 'duz', urkek: 0,
    yem: { tuy: 0.3, kurt: 1, hamur: 0.8, midye: 0.55, karides: 0.55, mamun: 0.8, cimcim: 0.8, hamsi: 0.3 }, sirt: '#8f8f55', yan: '#d2cc8e', karin: '#eee9c4', yuzgec: '#d8b52e', sekil: 'oval', en: 0.31, kuyruk: 'catal',
    not: 'Sarımsı küçük gövde, kuyruk sapında siyah halka. Yemi hemen çekiştirir.' },
  mirmir: { ad: 'Mırmır', kg: [0.055, 1], cm: [15, 40], guc: 0.8, derin: 0.98, vurus: 'ince', huy: 'duz', urkek: 0.5,
    yem: { sulunez: 1, kurt: 1, mamun: 0.9, midye: 0.4 }, sirt: '#8d8877', yan: '#d6d2c2', karin: '#f0eee4', yuzgec: '#8d8877', sekil: 'mirmir', en: 0.53, kuyruk: 'catal',
    not: 'Sivri uzun burun, on iki kadar ince dikey çizgi. Kumlukta çok hafif yoklar.' },
  mercan: { ad: 'Fangri mercan', kg: [0.33, 5], cm: [26, 65], guc: 1.25, derin: 0.94, vurus: 'agir', huy: 'kafaci', urkek: 0.5,
    yem: { kalamar: 1, mamun: 0.5, sardalya: 0.8, karides: 0.8, sulunez: 0.7, jig: 0.5, cimcim: 1, ahtapot: 0.5, hamsi: 0.5 }, sirt: '#c65158', yan: '#eda39c', karin: '#f8dcd2', yuzgec: '#d5615f', sekil: 'mercan', en: 0.32, kuyruk: 'catal',
    not: 'Pembe-kızıl gövde, mavi benekler, kuyruk uçları beyaz. Ağır iki vuruş, kafa atarak dibe iner.' },
  sinarit: { ad: 'Sinarit', kg: [0.9, 10], cm: [40, 90], guc: 1.4, derin: 0.82, vurus: 'agir', huy: 'kayaci', urkek: 0.9,
    yem: { kalamar: 1, sardalya: 0.8, jig: 0.7, rapala: 0.5, ahtapot: 1, hamsi: 0.5 }, sirt: '#4f6784', yan: '#aab6c4', karin: '#e6dcdd', yuzgec: '#8a7f9c', sekil: 'sinarit', en: 0.36, kuyruk: 'catal',
    not: 'Tümsek alın, köpek dişleri, sırtta mavi benekler. Sert vurur, uzun direnir.' },
  kefal: { ad: 'Kefal', kg: [0.3, 3], cm: [28, 60], guc: 1, derin: 0.06, vurus: 'emme', huy: 'sicrayan', urkek: 1,
    yem: { hamur: 1, kurt: 0.2 }, sirt: '#55625a', yan: '#bac3bd', karin: '#eef0ea', yuzgec: '#6d786e', sekil: 'kefal', en: 0.59, kuyruk: 'catal',
    not: 'Torpido gövde, küt baş, yanlarda uzunlamasına çizgiler. Hamuru çok yumuşak emer.' },
  kupes: { ad: 'Kupez', kg: [0.04, 0.45], cm: [14, 32], guc: 0.55, derin: 0.4, vurus: 'kucuk', huy: 'duz', urkek: 0,
    yem: { tuy: 0.6, hamur: 1, kurt: 0.8, karides: 0.35, silikon: 0.3, cimcim: 0.5, mamun: 0.4, sardalya: 0.4, hamsi: 0.4, midye: 0.3 }, sirt: '#67805a', yan: '#cfd6b6', karin: '#f2f0dc', yuzgec: '#a8a878', sekil: 'ince', en: 0.63, kuyruk: 'catal',
    not: 'İnce gövde, iri göz, yanlarda altın sarısı çizgiler. Sürüyle gelir, anında çekiştirir.' },
  barbun: { ad: 'Barbun', kg: [0.03, 0.4], cm: [12, 28], guc: 0.5, derin: 1, vurus: 'ince', huy: 'duz', urkek: 0.3,
    yem: { kurt: 1, sulunez: 0.8, karides: 0.5, mamun: 0.3, cimcim: 0.5 }, sirt: '#b9473a', yan: '#e99073', karin: '#f6d3b4', yuzgec: '#e0b23c', sekil: 'barbun', en: 0.8, kuyruk: 'catal', biyik: true,
    not: 'Kırmızı gövde, sarı çizgi, çenede iki bıyık. Dipte belli belirsiz tıkırdatır.' },
  istavrit: { ad: 'İstavrit', kg: [0.02, 0.3], cm: [11, 28], guc: 0.45, derin: 0.45, vurus: 'kucuk', huy: 'duz', urkek: 0,
    yem: { tuy: 1, silikon: 1, kurt: 0.6, karides: 0.6, kasik: 0.5, sardalya: 0.5, mamun: 0.4, hamsi: 0.8, cimcim: 0.6 }, sirt: '#3d665e', yan: '#b4c6c0', karin: '#e8efec', yuzgec: '#7d948c', sekil: 'istavrit', en: 0.61, kuyruk: 'catal',
    not: 'Yanında boydan boya sert pul dizisi, solungaçta siyah leke.' },
  kolyoz: { ad: 'Kolyoz', kg: [0.12, 1], cm: [22, 45], guc: 0.95, derin: 0.25, vurus: 'kapma', huy: 'kosucu', urkek: 0,
    yem: { tuy: 1, sardalya: 1, silikon: 0.8, kasik: 0.8, jig: 0.6, karides: 0.5, kurt: 0.4, hamur: 0.3, hamsi: 1 }, sirt: '#1f6b6a', yan: '#a9c4bd', karin: '#e6ece6', yuzgec: '#59706c', sekil: 'kolyoz', en: 0.72, kuyruk: 'hilal', finlet: true,
    not: 'Sırtında zikzak dalgalı koyu çizgiler, karnında benekler, kuyruk önünde minik yüzgeçler. Kapar kaçar.' },
  lufer: { ad: 'Lüfer', kg: [0.025, 4], cm: [13, 70], guc: 1.3, derin: 0.25, vurus: 'saldiri', huy: 'sicrayan', urkek: 0, disli: true,
    yem: { kasik: 1, sardalya: 0.9, rapala: 0.8, jig: 0.6, hamsi: 0.9 }, sirt: '#2b5862', yan: '#a8c0bd', karin: '#e8eee8', yuzgec: '#6f8a80', sekil: 'lufer', en: 0.43, kuyruk: 'catal',
    not: 'Mavi-yeşil sırt, ileri çıkık alt çene, keskin dişler. Yeme hiddetle saldırır, ince kösteği keser.' },
  palamut: { ad: 'Palamut', kg: [0.11, 5], cm: [20, 72], guc: 1.35, derin: 0.3, vurus: 'saldiri', huy: 'kosucu', urkek: 0,
    yem: { tuy: 0.3, kasik: 1, jig: 0.9, rapala: 0.7, sardalya: 0.4, hamsi: 0.5 }, sirt: '#1a3b66', yan: '#9fb2c6', karin: '#e2e8ee', yuzgec: '#2f4a6a', sekil: 'torpido', en: 0.6, kuyruk: 'hilal', finlet: true,
    not: 'Mekik gövde, sırtta eğik koyu çizgiler, hilal kuyruk. Vurup uzun koşar.' },
  akya: { ad: 'Akya', kg: [2.76, 24], cm: [65, 135], guc: 1.5, derin: 0.35, vurus: 'saldiri', huy: 'kosucu', urkek: 0.4,
    yem: { rapala: 1, jig: 0.8, sardalya: 0.6, kalamar: 0.5, hamsi: 0.5 }, sirt: '#3a5862', yan: '#b7c4c2', karin: '#eef1ec', yuzgec: '#445c62', sekil: 'akya', en: 0.27, kuyruk: 'hilal',
    not: 'İri, yassı gövde, yan çizgisi S gibi kıvrımlı. Çok güçlü, uzun koşar.' },
  migri: { ad: 'Mığrı (yılan balığı gibi)', kg: [0.46, 9], cm: [55, 150], guc: 1.3, derin: 0.97, vurus: 'agir', huy: 'kayaci', urkek: 0.1,
    yem: { sardalya: 1, kalamar: 0.9, karides: 0.4, yengec: 0.3, ahtapot: 0.9, hamsi: 0.8 }, sirt: '#3b3a36', yan: '#77736a', karin: '#cfcbbe', yuzgec: '#2a2926', sekil: 'migri', en: 0.78, kuyruk: 'yilan',
    not: 'Yılan gibi uzun gövde, sırttan kuyruğa kesintisiz yüzgeç. Kaya kovuğunda yaşar, gece beslenir; asılınca deliğine girer.' },
  zargana: { ad: 'Zargana', kg: [0.055, 0.8], cm: [30, 75], guc: 0.65, derin: 0.08, vurus: 'ince', huy: 'sicrayan', urkek: 0.1,
    yem: { sardalya: 0.9, hamur: 0.4, kurt: 0.4, silikon: 0.5, kasik: 0.45, karides: 0.3, hamsi: 0.7, cimcim: 0.4 }, sirt: '#1f6a66', yan: '#b9d3d6', karin: '#eef4f4', yuzgec: '#4d7a78', sekil: 'zargana', en: 0.72, kuyruk: 'catal',
    not: 'İğne gibi ince gövde, uzun gaga. Yüzeyde gezer, yakalanınca sıçrar; kılçığı yeşildir.' },
  // Yeni tür yalnız SONA eklenir (kasada türün sırası yazılı) ve toplam 36'yı geçemez.
  // sever: durduğu dip; o noktalarda çok, ötekilerde seyrek
  lahoz: { ad: 'Lahoz', kg: [0.5, 12], cm: [34, 95], guc: 1.35, derin: 0.96, vurus: 'agir', huy: 'kayaci', urkek: 0.5, sever: 'kaya',
    yem: { kalamar: 1, sardalya: 1, jig: 0.8, mamun: 0.5, rapala: 0.5, ahtapot: 0.9, hamsi: 0.5 }, sirt: '#6d6250', yan: '#b3a68c', karin: '#e6ddc8', yuzgec: '#6a5f4e', sekil: 'lahoz', en: 0.43, kuyruk: 'duz',
    not: 'Orfozgillerden, yanağında açık eğik bantlar. Yemi kapar kapmaz kovuğuna döner: ilk saniyelerde dipten kaldır.' },
  iskorpit: { ad: 'İskorpit', kg: [0.05, 0.6], cm: [13, 30], guc: 0.55, derin: 1, vurus: 'agir', huy: 'duz', urkek: 0, sever: 'kaya',
    yem: { karides: 1, mamun: 0.9, sardalya: 0.8, kalamar: 0.7, silikon: 0.7, yengec: 0.5, cimcim: 0.9, hamsi: 0.8, ahtapot: 0.4 }, sirt: '#5a4334', yan: '#9a7a5c', karin: '#d9c3a4', yuzgec: '#6b4a36', sekil: 'iskorpit', en: 0.53, kuyruk: 'duz',
    not: 'Dikenleri zehirlidir, elle tutulmaz. Taş gibi durur, yem önüne gelince yutar; az direnir. Çorbası makbuldür.' },
  lipsoz: { ad: 'Lipsoz', kg: [0.22, 2.5], cm: [22, 50], guc: 0.85, derin: 1, vurus: 'agir', huy: 'kayaci', urkek: 0.1, sever: 'kaya',
    yem: { sardalya: 1, kalamar: 1, karides: 0.7, jig: 0.5, yengec: 0.5, ahtapot: 0.7, hamsi: 0.8 }, sirt: '#a8432f', yan: '#d8805f', karin: '#f2cdb0', yuzgec: '#b5472f', sekil: 'iskorpit', en: 0.53, kuyruk: 'duz',
    not: 'İskorpitin iri ve kırmızı akrabası, dikenleri zehirli. Derin kayalıkta tek durur, ağır ağır asılır.' },
  hani: { ad: 'Hani', kg: [0.03, 0.25], cm: [13, 27], guc: 0.5, derin: 0.98, vurus: 'karagoz', huy: 'duz', urkek: 0, sever: 'kaya',
    yem: { kurt: 1, karides: 1, mamun: 0.8, sardalya: 0.6, silikon: 0.6, kalamar: 0.5, midye: 0.4, cimcim: 1, hamsi: 0.6, ahtapot: 0.2 }, sirt: '#8a4a2e', yan: '#d59a62', karin: '#f1dcb2', yuzgec: '#c98a3e', sekil: 'levrek', en: 0.52, kuyruk: 'duz',
    not: 'Küçük ama iri ağızlı, dikey bantlı kaya balığı. Dibe inen her yeme ilk o atılır.' },
  eskina: { ad: 'Eşkina', kg: [0.3, 2.5], cm: [28, 57], guc: 1, derin: 0.92, vurus: 'karagoz', huy: 'kayaci', urkek: 0.7, sever: 'kaya',
    yem: { mamun: 1, karides: 0.9, kurt: 0.8, yengec: 0.5, sulunez: 0.5, kalamar: 0.4, cimcim: 0.9 }, sirt: '#4a4236', yan: '#8f8160', karin: '#c9bb94', yuzgec: '#2c271f', sekil: 'eskina', en: 0.34, kuyruk: 'duz',
    not: 'Tunç rengi kambur sırt, siyah kenarlı yüzgeçler. Gündüz kovukta durur, gece ve alacakaranlıkta çıkar.' },
  minekop: { ad: 'Minekop', kg: [0.4, 6], cm: [33, 80], guc: 1.15, derin: 0.98, vurus: 'cupra', huy: 'kafaci', urkek: 0.6, sever: 'kum',
    yem: { kurt: 1, sulunez: 1, yengec: 0.7, karides: 0.6, mamun: 0.8 }, sirt: '#7a7360', yan: '#cbbf98', karin: '#ece6cf', yuzgec: '#5f5846', sekil: 'minekop', en: 0.4, kuyruk: 'duz',
    not: 'Altın sarısı gövdede eğik dalgalı çizgiler, çenesinde tek kısa bıyık. Kumda eşelenir; iyi çeker.' },
  tranca: { ad: 'Trança', kg: [1.34, 14], cm: [43, 95], guc: 1.4, derin: 0.94, vurus: 'agir', huy: 'kafaci', urkek: 0.7, sever: 'kaya',
    yem: { kalamar: 1, sardalya: 0.9, jig: 0.7, yengec: 0.5, karides: 0.4, ahtapot: 1, hamsi: 0.5 }, sirt: '#c05a5e', yan: '#eab0a8', karin: '#f6ddd6', yuzgec: '#cc6a6a', sekil: 'tranca', en: 0.36, kuyruk: 'catal',
    not: 'Sinaritin pembe akrabası; irisinin alnı kambur olur. Derin taşlıkta gezer, kafa atarak ağır direnir.' },
  kirma: { ad: 'Kırma mercan', kg: [0.07, 1.2], cm: [17, 44], guc: 0.8, derin: 0.96, vurus: 'karagoz', huy: 'kafaci', urkek: 0.3, sever: 'kum',
    yem: { karides: 1, kalamar: 0.9, kurt: 0.8, mamun: 0.9, sulunez: 0.6, sardalya: 0.5, cimcim: 1, hamsi: 0.4, ahtapot: 0.3 }, sirt: '#d4676a', yan: '#f0b3a8', karin: '#fae6dc', yuzgec: '#e08a80', sekil: 'kirma', en: 0.37, kuyruk: 'catal',
    not: 'Fangriden ince, açık pembe, sırtında küçük mavi noktalar. Kumla taşın birleştiği yerde sürüyle durur.' },
  lambuka: { ad: 'Lambuka', kg: [0.75, 10], cm: [45, 108], guc: 1.35, derin: 0.06, vurus: 'saldiri', huy: 'sicrayan', urkek: 0.1,
    yem: { sardalya: 1, rapala: 0.9, kasik: 0.8, kalamar: 0.8, jig: 0.6, silikon: 0.4, hamsi: 0.9 }, sirt: '#1f7f86', yan: '#c9c24a', karin: '#f0e79a', yuzgec: '#1f6f93', sekil: 'lambuka', en: 0.37, kuyruk: 'hilal',
    not: 'Altın sarısı ve turkuaz; baştan kuyruğa tek yüzgeç. Yaz sonu açık suda, yüzen cisimlerin altında gezer, havaya fırlar.' },
  avci: { ad: 'Sarıkuyruk (avcı)', kg: [0.75, 25], cm: [40, 130], guc: 1.55, derin: 0.6, vurus: 'saldiri', huy: 'kosucu', urkek: 0.4, sever: 'kaya',
    yem: { jig: 1, kalamar: 0.9, sardalya: 0.8, rapala: 0.8, kasik: 0.3, ahtapot: 0.3 }, sirt: '#4d6a80', yan: '#c3cbc6', karin: '#f1f0e6', yuzgec: '#8d8a4a', sekil: 'avci', en: 0.39, kuyruk: 'hilal',
    not: 'Yanında sarı şerit, gözünden sırtına koyu bant. Teknenin çekebileceği en güçlü balıklardan: durmadan dibe ve taşa koşar.' },
  iskarmoz: { ad: 'İskarmoz (deniz turnası)', kg: [0.23, 4], cm: [38, 100], guc: 0.95, derin: 0.25, vurus: 'saldiri', huy: 'kosucu', urkek: 0, disli: true,
    yem: { rapala: 1, kasik: 0.8, sardalya: 0.7, silikon: 0.6, jig: 0.5, hamsi: 0.6 }, sirt: '#35505e', yan: '#b4c2c4', karin: '#eef1ee', yuzgec: '#5d7078', sekil: 'iskarmoz', en: 0.64, kuyruk: 'catal',
    not: 'Akdeniz barakudası: uzun gövde, sivri çene, iğne gibi dişler. Sürüyle gezer, ince kösteği keser.' },
  tombik: { ad: 'Tombik', kg: [0.35, 1.8], cm: [28, 47], guc: 1.15, derin: 0.2, vurus: 'kapma', huy: 'kosucu', urkek: 0,
    yem: { kasik: 1, tuy: 0.8, silikon: 0.7, jig: 0.7, sardalya: 0.5, rapala: 0.3, hamsi: 0.6 }, sirt: '#1d3a5e', yan: '#a4b6c4', karin: '#e6ebee', yuzgec: '#34495f', sekil: 'torpido', en: 0.78, kuyruk: 'hilal', finlet: true,
    not: 'Palamuttan tombul, sırtının arkasında koyu dalgalı desen. Boyuna göre çok hızlıdır; eti koyu, fiyatı düşüktür.' },
  izmarit: { ad: 'İzmarit', kg: [0.04, 0.2], cm: [14, 23], guc: 0.45, derin: 0.7, vurus: 'kucuk', huy: 'duz', urkek: 0,
    yem: { kurt: 1, hamur: 0.8, karides: 0.8, tuy: 0.5, midye: 0.5, cimcim: 0.7, mamun: 0.5, hamsi: 0.3 }, sirt: '#6d7f8c', yan: '#c0ccd0', karin: '#eef1ee', yuzgec: '#7f9aa8', sekil: 'melanur', en: 0.5, kuyruk: 'catal',
    not: 'Yanında tek koyu dikdörtgen leke. Otluk ve taş üstünde sürüyle gezer, küçük ağzıyla yemi soyar.' },
  sarpa: { ad: 'Sarpa', kg: [0.12, 1.3], cm: [20, 43], guc: 0.9, derin: 0.5, vurus: 'emme', huy: 'kosucu', urkek: 0.5, sever: 'ot kaya',
    yem: { hamur: 1, kurt: 0.3 }, sirt: '#5f7d74', yan: '#c9d2c6', karin: '#eef0e6', yuzgec: '#8f9668', sekil: 'oval', en: 0.34, kuyruk: 'catal',
    not: 'Boydan boya on kadar altın çizgi. Ot yer, bu yüzden hamura gelir. Küt burunlu, beklenmedik kadar hızlıdır.' },
  kirlangic: { ad: 'Kırlangıç', kg: [0.15, 2.5], cm: [25, 62], guc: 0.8, derin: 1, vurus: 'agir', huy: 'duz', urkek: 0.1, sever: 'kum',
    yem: { karides: 1, kurt: 0.8, sardalya: 0.8, kalamar: 0.6, sulunez: 0.6, silikon: 0.5, cimcim: 0.8, hamsi: 0.8 }, sirt: '#b04a34', yan: '#dd8f6c', karin: '#f4dcc6', yuzgec: '#b9583c', sekil: 'kirlangic', en: 0.6, kuyruk: 'catal', kanat: '#2f5f9e',
    not: 'Zırhlı baş, kelebek gibi açılan mavi kenarlı göğüs yüzgeci. Kumda yürür, sudan çıkınca gurlar.' },
  loligo: { ad: 'Kalamar', kg: [0.04, 1.5], cm: [18, 60], guc: 0.55, derin: 0.35, vurus: 'agir', huy: 'duz', urkek: 0.15, kafadan: true,
    yem: { zoka: 1, silikon: 0.12, sardalya: 0.1 }, sirt: '#b9786c', yan: '#e6c6bd', karin: '#f4e6e0', yuzgec: '#dcb3a8', sekil: 'loligo', en: 1, kuyruk: 'duz',
    not: 'Balık değil, kafadanbacaklı. Gece teknenin ışığına toplanan ufak balığın peşinden gelir. Zokaya kollarıyla sarılır; ağırlaşınca yavaş ve gergin sar, sudan çıkarken mürekkep püskürtür.' },
  sarigoz: { ad: 'Sarıgöz', kg: [0.09, 1.2], cm: [17, 42], guc: 0.95, derin: 0.9, vurus: 'karagoz', huy: 'kafaci', urkek: 0.3, sever: 'ot kaya',
    yem: { karides: 1, kurt: 0.9, mamun: 0.9, midye: 0.7, cimcim: 1, kalamar: 0.6, hamsi: 0.4, sulunez: 0.5, sardalya: 0.3, ahtapot: 0.2 }, sirt: '#5f6f78', yan: '#b9bfae', karin: '#ecece2', yuzgec: '#6f7f8a', sekil: 'oval', en: 0.36, kuyruk: 'catal',
    not: 'Gri gövdede soluk altın çizgiler, solungacın ardında koyu bir gölge. Taşla otun arasında, dibin az üstünde sürüyle durur.' },
  sivriburun: { ad: 'Sivriburun karagöz', kg: [0.1, 1.5], cm: [18, 45], guc: 1, derin: 0.94, vurus: 'karagoz', huy: 'kayaci', urkek: 0.4, sever: 'kaya',
    yem: { karides: 1, midye: 0.9, kurt: 0.8, mamun: 0.9, yengec: 0.6, sulunez: 0.7, cimcim: 1, kalamar: 0.5, hamsi: 0.3, sardalya: 0.3, ahtapot: 0.2 }, sirt: '#5a646c', yan: '#b7bfc2', karin: '#e9ebe8', yuzgec: '#5b646a', sekil: 'sivriburun', en: 0.34, kuyruk: 'catal',
    not: 'Karagözün uzun burunlusu; yanında dokuz on dik çizgi. Burnunu taş yarığına sokup yemi oradan çeker.' },
  yabani: { ad: 'Yabani mercan', kg: [0.06, 0.7], cm: [15, 36], guc: 0.75, derin: 0.94, vurus: 'karagoz', huy: 'kafaci', urkek: 0.2, sever: 'kum',
    yem: { karides: 1, kurt: 0.8, mamun: 0.9, kalamar: 0.8, cimcim: 1, sulunez: 0.5, sardalya: 0.5, hamsi: 0.5, ahtapot: 0.3 }, sirt: '#c9777a', yan: '#ecc4bc', karin: '#f8ebe4', yuzgec: '#dc9a90', sekil: 'kirma', en: 0.38, kuyruk: 'catal',
    not: 'Soluk pembe, göğüs yüzgecinin dibinde koyu bir leke. Derin kumlukta sürüyle gezer; biri geldiyse ardı gelir.' },
  tekir: { ad: 'Tekir', kg: [0.03, 0.5], cm: [12, 32], guc: 0.55, derin: 1, vurus: 'ince', huy: 'duz', urkek: 0.3, sever: 'kaya', biyik: true,
    yem: { kurt: 1, karides: 0.7, mamun: 0.7, cimcim: 0.9, sulunez: 0.6, midye: 0.2, kalamar: 0.2, hamsi: 0.2 }, sirt: '#a8452f', yan: '#dc8a5e', karin: '#f6e0cf', yuzgec: '#d99a4a', sekil: 'barbun', en: 0.6, kuyruk: 'catal',
    not: 'Barbunun taşlık akrabası: yüzü daha yatık, sırt yüzgeci sarılı siyahlı, yanında sarı çizgiler. Bıyığıyla dibi yoklar.' },
  yazili: { ad: 'Yazılı hani', kg: [0.04, 0.45], cm: [13, 30], guc: 0.55, derin: 0.97, vurus: 'karagoz', huy: 'duz', urkek: 0, sever: 'ot kaya',
    yem: { karides: 1, kurt: 0.9, mamun: 0.8, cimcim: 1, hamsi: 0.6, sardalya: 0.6, kalamar: 0.5, silikon: 0.5, midye: 0.3, ahtapot: 0.2 }, sirt: '#7a4634', yan: '#d2a184', karin: '#efe3d6', yuzgec: '#c9a14e', sekil: 'levrek', en: 0.5, kuyruk: 'duz',
    not: 'Yanağındaki eğri büğrü mavi çizgiler yazıya benzer, karnında mor-mavi bir leke var. Taşının başını bekler, önüne düşeni kapar.' },
  benekli: { ad: 'Benekli hani', kg: [0.008, 0.045], cm: [8, 14], guc: 0.4, derin: 0.98, vurus: 'kucuk', huy: 'duz', urkek: 0, sever: 'ot kum',
    yem: { kurt: 1, karides: 0.8, mamun: 0.6, cimcim: 1, hamsi: 0.4, midye: 0.3 }, sirt: '#8b6248', yan: '#cfae90', karin: '#efe6d8', yuzgec: '#b99a78', sekil: 'levrek', en: 0.55, kuyruk: 'duz',
    not: 'Haninin parmak kadarı; sırt yüzgecinde kara bir benek taşır. Küçücük ağzıyla koca yeme saldırır.' },
  trakonya: { ad: 'Trakonya', kg: [0.05, 0.9], cm: [17, 45], guc: 0.7, derin: 1, vurus: 'agir', huy: 'duz', urkek: 0, sever: 'kum', dikenli: true,
    yem: { karides: 1, sardalya: 0.9, hamsi: 1, kalamar: 0.5, cimcim: 0.7, mamun: 0.6, kurt: 0.6, silikon: 0.4, ahtapot: 0.2 }, sirt: '#7d6a3e', yan: '#c9b988', karin: '#f1ecdc', yuzgec: '#b8a86a', sekil: 'trakonya', en: 0.62, kuyruk: 'duz',
    not: 'Kuma gömülüp gözlerini dışarıda bırakır. Siyah sırt yüzgeci ve solungaç dikeni zehirlidir: çıplak elle tutulmaz.' },
  balon: { ad: 'Balon balığı', kg: [0.15, 4], cm: [20, 65], guc: 0.85, derin: 0.9, vurus: 'emme', huy: 'duz', urkek: 0, sever: 'kum', disli: true, yenmez: true,
    yem: { karides: 0.9, kalamar: 1, sardalya: 1, hamsi: 1, ahtapot: 0.8, midye: 0.6, mamun: 0.7, cimcim: 0.7, yengec: 0.8, kurt: 0.4 }, sirt: '#6f7466', yan: '#c4c9c6', karin: '#f7f7f2', yuzgec: '#b7ac74', sekil: 'balon', en: 0.86, kuyruk: 'catal',
    not: 'Sıcak denizlerden gelen yabancı bir tür. Eti zehirlidir, yenmez ve satılmaz. Gaga gibi dişleri ince kösteği keser.' },
  ahtapotb: { ad: 'Ahtapot', kg: [0.3, 4.5], cm: [40, 110], guc: 0.9, derin: 1, vurus: 'agir', huy: 'kayaci', urkek: 0, sever: 'kaya', kafadan: true, kollu: true,
    yem: { yengec: 1, sardalya: 0.8, karides: 0.6, hamsi: 0.7, kalamar: 0.6, midye: 0.7, cimcim: 0.3, mamun: 0.3 }, sirt: '#8a5a3e', yan: '#b98a66', karin: '#e4cdb4', yuzgec: '#a87450', sekil: 'ahtapot', en: 0.95, kuyruk: 'duz',
    not: 'Balık değil, sekiz kollu bir yumuşakça. Yemin üstüne oturur, kendini taşa yapıştırır; takıldım sanırsın. Yavaş ve sürekli sar.' },
};
for (const t of Object.values(TURLER)) t.profil = SEKIL[t.sekil];

// noktalar: mera içindeki avlaklar (x, z metre; başlangıç 0,0; -z ileri). carpan o noktada tür ağırlığını katlar.
// balığın dipten yüksekliği (m). "10 tur yukarıda geliyor" denen kat: kupes, kolyoz, istavrit. Yazılmayan dip balığı dibin üstünde durur
const KAT = { sarigoz: [0.6, 4], sivriburun: [0.5, 3], yabani: [0.5, 4], karagoz: [0.6, 3], sargoz: [0.6, 3], isparoz: [0.4, 4], kirma: [0.3, 2.5], mercan: [0.3, 3], sinarit: [1, 4], izmarit: [1, 7], kupes: [1.5, 9], kolyoz: [3, 13], istavrit: [3, 13], sarpa: [0.5, 4], levrek: [1, 7] };
const ATILGAN = { izmarit: 4.5, kupes: 6.5, kolyoz: 7, istavrit: 6.5 }; // yem için kaç metre iner çıkar
for (const [id, kat] of Object.entries(KAT)) Object.assign(TURLER[id], { kat, atilgan: ATILGAN[id] ?? 0 });
// boy aralığı sahadakine açıldı (aynı boy-ağırlık eğrisinde): çiftlik çevresinde 40 cm'lik kupes, dipte avuç içi kadar mercan da var
Object.assign(TURLER.kupes, { kg: [0.04, 0.88], cm: [14, 40] }); Object.assign(TURLER.mercan, { kg: [0.12, 5], cm: [18, 65] });
// yemin başında ne kadar oyalanır: kopez ve istavrit görür görmez dalar, çupra uzun uzun yoklar
export const OYALAN = { kupes: 0.3, kolyoz: 0.2, istavrit: 0.2, isparoz: 0.5, hani: 0.5, yazili: 0.5, benekli: 0.4, yabani: 0.6, izmarit: 0.6, kirma: 0.7, cipura: 1.25, sinarit: 1.4, lahoz: 1.4 };
for (const [id, d] of Object.entries({ izmarit: 0.85, kupes: 0.8, kolyoz: 0.72, istavrit: 0.72 })) TURLER[id].derin = d;
Object.assign(TURLER.levrek, { derin: 0.5, atilgan: 5 });
for (const [id, y] of Object.entries({ kolyoz: { cimcim: 0.5, mamun: 0.35 }, sinarit: { cimcim: 0.2, mamun: 0.15 }, sarpa: { cimcim: 0.2, mamun: 0.2 }, migri: { cimcim: 0.15, mamun: 0.3 }, lipsoz: { cimcim: 0.5, mamun: 0.3 }, tranca: { cimcim: 0.2, mamun: 0.2 }, mirmir: { cimcim: 0.6 }, kirlangic: { mamun: 0.4 }, kefal: { mamun: 0.25 } })) for (const k in y) TURLER[id].yem[k] ??= y[k];
// balik: vuruş payı, yüzde (mamun ve çimçimle, yemlemeden; saha ölçümlerinden). kafes: çiftliğin dibindeki pay, uzaklaştıkça açık koya döner
export const MERALAR = {
  kazikli: { ad: 'Kazıklı Koyu · çiftlik', derin: 25, akinti: 0.25, not: 'Kafes yemiyle beslenen iri çupra, levrek, kefal',
    balik: { kirma: 17, isparoz: 17, kupes: 14, cipura: 9, karagoz: 7.2, sivriburun: 0.8, hani: 5, yazili: 1.8, benekli: 1.2, yabani: 1, izmarit: 7, mirmir: 4, kolyoz: 4, barbun: 1.8, tekir: 1.2, trakonya: 0.4, balon: 0.8, ahtapotb: 0.3, mercan: 2, istavrit: 2, levrek: 1, kefal: 0.8, migri: 0.5, kirlangic: 0.5, sarigoz: 0.4, sargoz: 0.4, iskorpit: 0.6, zargana: 0.6, melanur: 0.5, sarpa: 0.5, lufer: 0.4, tombik: 0.4, akya: 0.3, eskina: 0.3, minekop: 0.3, iskarmoz: 0.2, avci: 0.1 },
    kafes: { kupes: 38, isparoz: 10, cipura: 12, kolyoz: 9, izmarit: 7, istavrit: 5, kirma: 4, karagoz: 4, levrek: 3, mercan: 1, sargoz: 0.7, sarigoz: 0.4, balon: 0.4, melanur: 1.5, sarpa: 1.5, kefal: 1.5, lufer: 0.7, akya: 0.5, palamut: 0.3, migri: 0.4, zargana: 0.5, tombik: 0.5, iskarmoz: 0.3, avci: 0.2, hani: 0.4, eskina: 0.3 },
    noktalar: [
      { ad: 'Kafes açığı', x: -5, z: -6, r: 20, derin: 36, dip: 'ot', ciftlik: true, carpan: { cipura: 2.2, levrek: 1.8, kefal: 1.5, akya: 2, kupes: 2 } },
      { ad: 'Kafes kenarı', x: -22, z: -132, r: 34, derin: 40, dip: 'ot', ciftlik: true, carpan: { cipura: 2.4, levrek: 2.2, kefal: 1.6, akya: 2.5, kupes: 2 } },
      { ad: 'Otluk sığlık', x: 55, z: 20, r: 22, derin: 9, dip: 'ot', carpan: { cipura: 1.6, isparoz: 3, sargoz: 1.6, melanur: 2, levrek: 0.7, akya: 0 } },
      { ad: 'Açık su', x: 10, z: 70, r: 25, derin: 50, dip: 'kum', carpan: { kolyoz: 3, istavrit: 2.5, lufer: 2, kefal: 0.3, cipura: 0.5 } },
      { ad: 'Derin çukur', uzak: true, x: -150, z: 40, r: 30, derin: 54, dip: 'kum', carpan: { kolyoz: 2.5, akya: 2.5, lufer: 2, tombik: 2.5, cipura: 0.4, isparoz: 0.2 } },
      { ad: 'Batık mavna', uzak: true, x: 120, z: -150, r: 20, derin: 30, dip: 'kaya', carpan: { sargoz: 3, melanur: 2, levrek: 1.8, iskorpit: 3, akya: 2 } },
      { ad: 'Ada gölgesi', uzak: true, x: -205, z: -60, r: 22, derin: 16, dip: 'kaya', carpan: { sargoz: 2.6, melanur: 2.4, isparoz: 1.6, akya: 0.4 } },
      { ad: 'Çam burnu', uzak: true, x: 40, z: 135, r: 22, derin: 12, dip: 'ot', carpan: { cipura: 2.2, sarpa: 3, isparoz: 2, levrek: 1.6, akya: 0 } },
    ] },
  foca: { ad: 'Foça · Siren Kayalıkları', derin: 25, akinti: 0.55, not: 'Kayalık dip, akıntılı: sargoz, karagöz, sinarit',
    balik: { karagoz: 15, sivriburun: 2, kupes: 14, isparoz: 12, hani: 6.5, yazili: 4, benekli: 1.5, kirma: 8, sargoz: 5, sarigoz: 2, mercan: 4.5, yabani: 1.5, tekir: 0.4, trakonya: 0.2, ahtapotb: 0.5, izmarit: 6, istavrit: 3, kolyoz: 3, cipura: 3, melanur: 2.5, iskorpit: 2, sarpa: 1.5, levrek: 0.7, sinarit: 0.7, lufer: 0.7, zargana: 0.6, eskina: 0.5, migri: 0.5, lahoz: 0.4, lipsoz: 0.4, iskarmoz: 0.4, barbun: 0.2, mirmir: 0.3, tranca: 0.2 },
    noktalar: [
      { ad: 'Siren kayalığı dibi', x: 16, z: -28, r: 15, derin: 17, dip: 'kaya', carpan: { sargoz: 2, karagoz: 2, levrek: 1.6 } },
      { ad: 'Kırık dip', x: -45, z: -10, r: 18, derin: 42, dip: 'kaya', carpan: { sinarit: 3.5, mercan: 2.5, melanur: 0.3 } },
      { ad: 'Kumluk açık', x: 20, z: 60, r: 22, derin: 30, dip: 'kum', carpan: { kolyoz: 2.5, lufer: 2, sargoz: 0.4, karagoz: 0.4 } },
      { ad: 'Orak Adası ağzı', uzak: true, x: -40, z: -150, r: 24, derin: 21, dip: 'kaya', carpan: { levrek: 3, sargoz: 1.8, lufer: 1.6, eskina: 2 } },
      { ad: 'Fener bankı', uzak: true, x: 175, z: -60, r: 22, derin: 34, dip: 'kaya', carpan: { sinarit: 3, mercan: 2.4, lahoz: 3, melanur: 0.4 } },
      { ad: 'Batık tekne', uzak: true, x: -150, z: -10, r: 16, derin: 45, dip: 'kaya', carpan: { lahoz: 3.5, tranca: 4, mercan: 2, lipsoz: 3, karagoz: 0.4 } },
      { ad: 'Derin yar', uzak: true, x: 110, z: 130, r: 28, derin: 50, dip: 'kum', carpan: { tranca: 5, mercan: 2.5, sinarit: 2, sargoz: 0.1, karagoz: 0.1, melanur: 0.1 } },
    ] },
  tasburun: { ad: 'Taşburun', derin: 12, akinti: 0.2, not: 'Sığ taşlık: levrek, sargoz, melanur, mırmır',
    balik: { isparoz: 20, karagoz: 15, sivriburun: 2, hani: 6, yazili: 3.5, benekli: 1.5, cipura: 8, sargoz: 6, sarigoz: 2, mirmir: 8, kupes: 7, melanur: 4, izmarit: 4, kirma: 3, barbun: 1.2, tekir: 1.8, trakonya: 0.2, balon: 0.2, ahtapotb: 0.4, sarpa: 2, istavrit: 1.5, levrek: 1.3, kefal: 1, iskorpit: 0.8, migri: 0.6, kolyoz: 0.5, zargana: 0.5, minekop: 0.4, eskina: 0.4, kirlangic: 0.3 },
    noktalar: [
      { ad: 'Taşlık burun', x: -14, z: -22, r: 14, derin: 8, dip: 'kaya', carpan: { levrek: 2, sargoz: 1.8, karagoz: 1.5 } },
      { ad: 'Kum dili', x: 35, z: 5, r: 18, derin: 10, dip: 'kum', carpan: { mirmir: 4, cipura: 2.5, barbun: 2.5, sargoz: 0.3 } },
      { ad: 'Kanal', x: 0, z: 55, r: 20, derin: 18, dip: 'kum', carpan: { levrek: 1.5, isparoz: 0.5 } },
      { ad: 'Dalyan ağzı', uzak: true, x: 95, z: 60, r: 20, derin: 6, dip: 'kum', carpan: { kefal: 4, levrek: 2.5, cipura: 2.2, karagoz: 0.3 } },
      { ad: 'Akıntı burnu', uzak: true, x: 140, z: -70, r: 18, derin: 16, dip: 'kaya', carpan: { levrek: 3, sargoz: 2.2, eskina: 2.5 } },
      { ad: 'Batık kayık', uzak: true, x: -30, z: -150, r: 16, derin: 19, dip: 'kaya', carpan: { karagoz: 2.5, eskina: 4, iskorpit: 2.5, mirmir: 0.2 } },
      { ad: 'Açık boğaz', uzak: true, x: 60, z: -190, r: 28, derin: 22, dip: 'kum', carpan: { minekop: 4, barbun: 2.5, kirlangic: 6, melanur: 0.2, isparoz: 0.2 } },
    ] },
  didim: { ad: 'Didim Açıkları', derin: 35, akinti: 0.45, not: 'Kumluk derinlik: mercan, barbun, çupra',
    balik: { kirma: 19, kupes: 14, mercan: 6.5, yabani: 2.5, hani: 5.5, yazili: 1.5, benekli: 2, isparoz: 8, cipura: 7, izmarit: 7, kolyoz: 5, barbun: 3.5, tekir: 1.5, karagoz: 3.5, sivriburun: 0.5, istavrit: 4, mirmir: 3, sargoz: 1.2, sarigoz: 0.8, trakonya: 0.4, balon: 0.5, ahtapotb: 0.3, kirlangic: 0.8, palamut: 0.8, sinarit: 0.7, migri: 0.5, tombik: 0.5, tranca: 0.4, minekop: 0.4, lipsoz: 0.4, zargana: 0.4, lahoz: 0.3, levrek: 0.3 },
    noktalar: [
      { ad: 'Taşlık tümsek', x: -30, z: -30, r: 18, derin: 28, dip: 'kaya', carpan: { sinarit: 3, mercan: 2, barbun: 0.3, mirmir: 0.2 } },
      { ad: 'Kumluk', x: 40, z: 10, r: 24, derin: 38, dip: 'kum', carpan: { barbun: 2.5, mirmir: 2, cipura: 1.6 } },
      { ad: 'Fener dibi', uzak: true, x: -102, z: -70, r: 18, derin: 25, dip: 'kaya', carpan: { mirmir: 1.5, cipura: 2.4, hani: 2, mercan: 0.2 } },
      { ad: 'Uçak batığı', uzak: true, x: 120, z: -120, r: 18, derin: 32, dip: 'kaya', carpan: { sinarit: 4, lahoz: 4, lipsoz: 3, barbun: 0.2 } },
      { ad: 'Derin çukur', uzak: true, x: -190, z: 60, r: 30, derin: 58, dip: 'kum', carpan: { tranca: 5, mercan: 2.6, kirma: 2, cipura: 0.2 } },
      { ad: 'Gezgin yolu', uzak: true, x: 190, z: 40, r: 34, derin: 52, dip: 'kum', carpan: { palamut: 4, tombik: 3, kolyoz: 2.5, barbun: 0.3 } },
    ] },
  bodrum: { ad: 'Bodrum Açıkları', derin: 55, akinti: 0.75, not: 'Mavi su, sert akıntı: akya, palamut, lüfer, sinarit',
    balik: { kirma: 17, kupes: 16, mercan: 9, yabani: 4, hani: 7, yazili: 3, benekli: 2, izmarit: 7, kolyoz: 7, istavrit: 6, karagoz: 4.3, sivriburun: 0.7, isparoz: 3, sargoz: 1.8, sarigoz: 1.2, tekir: 0.4, trakonya: 0.3, balon: 0.6, ahtapotb: 0.5, cipura: 2, sinarit: 2, lipsoz: 1.2, palamut: 1.2, lahoz: 1, akya: 1, tranca: 0.8, tombik: 0.8, lufer: 0.7, melanur: 0.7, migri: 0.6, lambuka: 0.6, avci: 0.5, iskarmoz: 0.5, zargana: 0.5 },
    noktalar: [
      { ad: 'Deniz tepesi (bank)', x: -25, z: -35, r: 20, derin: 42, dip: 'kaya', carpan: { sinarit: 2.8, mercan: 2, akya: 1.6 } },
      { ad: 'Mavi su', x: 30, z: 45, r: 28, derin: 62, dip: 'kum', carpan: { palamut: 2, akya: 1.8, mercan: 0.3 } },
      { ad: 'Orak resifi', uzak: true, x: -120, z: 120, r: 24, derin: 40, dip: 'kaya', carpan: { melanur: 3, sinarit: 2.4, iskarmoz: 3, lahoz: 2.5 } },
      { ad: 'Pınar batığı', uzak: true, x: 140, z: -60, r: 18, derin: 46, dip: 'kaya', carpan: { lahoz: 4, akya: 3, lipsoz: 3, sinarit: 2 } },
      { ad: 'Derin yar', uzak: true, x: -190, z: -130, r: 32, derin: 70, dip: 'kum', carpan: { tranca: 5, mercan: 3, melanur: 0.1 } },
      { ad: 'Orkinos yolu', uzak: true, x: 40, z: 200, r: 36, derin: 70, dip: 'kum', carpan: { tombik: 3.5, lambuka: 4, palamut: 2.5, avci: 3, akya: 2 } },
    ] },
  kusadasi: { ad: 'Kuşadası · Dilek Boğazı', derin: 38, akinti: 0.6, not: 'Mercan merası: kum ile taşın karıştığı orta derinlik',
    balik: { kupes: 20, kirma: 14, mercan: 15, yabani: 7, cipura: 8, hani: 6, yazili: 1.5, benekli: 2.5, izmarit: 7, kolyoz: 4.5, istavrit: 2.5, karagoz: 3.5, sivriburun: 0.5, isparoz: 3, sinarit: 0.9, tranca: 0.8, lahoz: 0.3, akya: 0.3, palamut: 0.4, lufer: 0.3, kirlangic: 0.5, lipsoz: 0.4, migri: 0.3, trakonya: 0.3, balon: 0.3, ahtapotb: 0.2, barbun: 0.2, tekir: 0.2 },
    noktalar: [
      { ad: 'Mercan taşı', x: -28, z: -24, r: 20, derin: 42, dip: 'kaya', carpan: { mercan: 1.8, yabani: 1.6, sinarit: 2.2, cipura: 0.7 } },
      { ad: 'Kum düzlüğü', x: 38, z: 22, r: 24, derin: 30, dip: 'kum', carpan: { cipura: 1.8, barbun: 2.5, kirma: 1.4, hani: 0.6 } },
      { ad: 'Güvercin sığı', uzak: true, x: 70, z: -140, r: 22, derin: 18, dip: 'kaya', carpan: { karagoz: 2.6, isparoz: 2.4, cipura: 1.5, mercan: 0.2, kolyoz: 0.5 } },
      { ad: 'Kolyoz yolu', uzak: true, x: 165, z: 30, r: 32, derin: 54, dip: 'kum', carpan: { kolyoz: 3.5, istavrit: 2.5, palamut: 3, hani: 0.3 } },
      { ad: 'Boğaz yarı', uzak: true, x: -170, z: 20, r: 30, derin: 80, dip: 'kum', carpan: { tranca: 5, mercan: 1.8, yabani: 1.5, isparoz: 0.1, karagoz: 0.1, cipura: 0.2 } },
      { ad: 'Kayıp çapalar', uzak: true, x: -60, z: 165, r: 20, derin: 48, dip: 'kaya', carpan: { lahoz: 4, lipsoz: 3, sinarit: 2.4, migri: 2.5 } },
    ] },
  karaburun: { ad: 'Karaburun · Gerence', derin: 34, akinti: 0.4, not: 'Taşlık kıyı ve balık çiftliği: mercan, karagöz, kopez',
    balik: { kupes: 17, kirma: 11, mercan: 11, yabani: 4, karagoz: 9, sivriburun: 2, isparoz: 8, hani: 6.5, yazili: 3, benekli: 1.5, izmarit: 7, kolyoz: 4.5, istavrit: 3.5, cipura: 3, sargoz: 3, sarigoz: 1, melanur: 0.7, sinarit: 0.9, lahoz: 0.6, akya: 0.4, levrek: 0.4, tranca: 0.4, eskina: 0.3, lufer: 0.3, iskorpit: 0.5, lipsoz: 0.5, ahtapotb: 0.5, migri: 0.4, trakonya: 0.2, balon: 0.2, kirlangic: 0.2 },
    kafes: { kupes: 38, isparoz: 10, cipura: 12, kolyoz: 9, izmarit: 7, istavrit: 5, kirma: 4, karagoz: 4, levrek: 3, mercan: 1, sargoz: 0.7, sarigoz: 0.4, balon: 0.4, melanur: 1.5, sarpa: 1.5, kefal: 1.5, lufer: 0.7, akya: 0.5, palamut: 0.3, migri: 0.4, zargana: 0.5, tombik: 0.5, iskarmoz: 0.3, avci: 0.2, hani: 0.4, eskina: 0.3 },
    noktalar: [
      { ad: 'Kafes açığı', x: -5, z: -6, r: 20, derin: 38, dip: 'kaya', ciftlik: true, carpan: { cipura: 2, levrek: 1.8, kefal: 1.5, akya: 2, kupes: 2 } },
      { ad: 'Kafes kenarı', x: -22, z: -132, r: 34, derin: 44, dip: 'kaya', ciftlik: true, carpan: { cipura: 2.2, levrek: 2, kefal: 1.6, akya: 2.5, kupes: 2 } },
      { ad: 'Keçi burnu taşlığı', x: 60, z: 24, r: 22, derin: 16, dip: 'kaya', carpan: { karagoz: 2, sargoz: 2.4, sivriburun: 2, isparoz: 1.6, mercan: 0.2, kolyoz: 0.4 } },
      { ad: 'Kör kaya', uzak: true, x: -150, z: 30, r: 20, derin: 36, dip: 'kaya', carpan: { sinarit: 3.5, lahoz: 3, mercan: 2, izmarit: 0.6 } },
      { ad: 'Mercan düzü', uzak: true, x: 30, z: 150, r: 28, derin: 56, dip: 'kum', carpan: { mercan: 2.6, yabani: 2, kirma: 1.6, tranca: 3, karagoz: 0.2, isparoz: 0.2 } },
      { ad: 'Eşkina kovuğu', uzak: true, x: 150, z: -90, r: 18, derin: 24, dip: 'kaya', carpan: { eskina: 6, karagoz: 2, ahtapotb: 3, iskorpit: 3 } },
    ] },
};
export const ciftlikli = (id) => !!MERALAR[id]?.kafes; // kafeslerin durduğu meralar

export const noktaBul = (mera, x, z) => mera.noktalar.find((n) => Math.hypot(x - n.x, z - n.z) < n.r) ?? null;
export function derinlikAl(mera, x, z) {
  let d = mera.derin;
  for (const n of mera.noktalar) {
    const w = Math.max(0, Math.min(1, 1.6 - 1.6 * Math.hypot(x - n.x, z - n.z) / (n.r * 1.3)));
    d += (n.derin - d) * w;
  }
  if (mera.liman) { const w = Math.max(0, Math.min(1, (115 - Math.hypot(x - mera.liman.x, z - mera.liman.z)) / 75)); d += (5.8 - d) * w; } // liman içi sığdır (mera.liman: iskele.js)
  return Math.max(3, d + Math.sin(x * 0.13) * Math.cos(z * 0.11) * 1.2);
}
// dip seçen türler yalnız sevdikleri noktada toplanır
for (const m of Object.values(MERALAR)) for (const n of m.noktalar) for (const id of Object.keys(m.balik)) { const s = TURLER[id].sever; if (s && !(id in n.carpan)) n.carpan[id] = s.includes(n.dip) ? 1.6 : 0.25; }
