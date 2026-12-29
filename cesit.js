// Takım çeşitleri: aynı takımın duruma göre farklı bağlanışı. Parası yok, aynı parçalarla kendin bağlarsın. Saf bilgi: çizim ve oyun durumu yok.
// kos: kurşundan iğneye köstek (m) · kanca: iğne sayısı · serbest: yem ne kadar rahat gezer (ürkek balığa iyi, sert akıntıda dolaşır)
// hiz: vuruş sıklığı · tut: tasmada oturma · takil: taşa takılma · harami: ufakların yeme gelme arası · celik: dişli balık kesemez
const UZUN = { serbest: 1, tut: 0.95 }, CELIK = { celik: true, gorunur: 0.35 };
export const CESITLER = {
  dip: {
    kisa: { ad: 'Kısa köstek', not: 'Yem kurşunun hemen yanında, dolaşmaz. Akıntılı yerde ilk tercih.' },
    uzun: { ad: 'Uzun köstek', not: 'Yem kurşundan uzakta serbest gezer, ürkek balık kuşkulanmaz. Sert akıntıda dolaşır.', ...UZUN },
    ikili: { ad: 'İki iğneli', not: 'İki ayrı yem, iki ayrı şans. Taşlıkta daha çok takılır.', kanca: 2, hiz: 1.18, takil: 1.3 },
    mantar: { ad: 'Mantarlı', not: 'Kösteğe takılan mantar yemi dipten bir karış kaldırır. Yengeç ve ufaklar daha az yer.', harami: 1.7, hiz: 0.95 },
  },
  daldirma: {
    tek: { ad: 'Tek köstek', not: 'Kurşun altta, iğne yanında. Vuruş ele net gelir.' },
    ikili: { ad: 'İki iğneli', not: 'İki ayrı derinlikte iki yem. Taşlıkta daha çok takılır.', kanca: 2, hiz: 1.18, takil: 1.3 },
    uzun: { ad: 'Uzun köstek', not: 'İri ve canlı yem rahat oynar, büyük balık kuşkulanmaz. Sert akıntıda ana ipe dolanır.', ...UZUN },
  },
  samandira: {
    kisa: { ad: 'Kısa köstek', not: 'Yem altındaki kurşunla çabuk iner, şamandıra her kıpırtıyı gösterir.' },
    uzun: { ad: 'Uzun köstek', not: 'Yem kurşunun altında doğal süzülür. Durgun suda ürkek balığa iyi gelir.', kos: 0.6, ...UZUN },
  },
  surgulu: {
    kisa: { ad: 'Kısa köstek', not: 'Köstek iki karış. Akıntıda yem dolaşmadan durur.' },
    uzun: { ad: 'Uzun köstek', not: 'Yem akıntıyla gezer, kurşun uzakta kalır. En ürkek balık için.', kos: 0.7, ...UZUN },
  },
  uclu: {
    kisa: { ad: 'Üç iğneli, kısa kollu', not: 'Üç kısa kol birbirine dolanmaz. Akıntıda ve derinde iyi.' },
    uzun: { ad: 'Üç iğneli, uzun kollu', not: 'Kollar uzun, yemler daha serbest. Durgun suda iyi, akıntıda birbirine dolanır.', ...UZUN },
    iki: { ad: 'İki iğneli', not: 'İki kol, iki yem. Taşa daha az takılır, yem idareli gider.', kanca: 2, hiz: 0.87, takil: 1.3 },
    dort: { ad: 'Dört iğneli', not: 'Dört kısa kol. Sürü altındaysa ikişer üçer çıkar; taşta takılır, dört yem ister.', kanca: 4, hiz: 1.08, takil: 1.9 },
    bes: { ad: 'Beş iğneli', not: 'Hazır satılan en kalabalık dip takımı. Ufak sürü balığı ve düz dip için; taşlıkta uzak dur.', kanca: 5, hiz: 1.14, takil: 2.2 },
  },
  yayli: {
    uc: { ad: 'Üç iğneli', not: 'Biri yayın dibinde, ikisi yukarıda. Hamur dağıldıkça üçü de kokunun içinde.' },
    iki: { ad: 'İki iğneli', not: 'İkisi de yaya yakın. Az dolaşır, taşa az takılır.', kanca: 2, hiz: 0.9, takil: 1.3 },
    dort: { ad: 'Dört iğneli', not: 'Kupes, isparoz gibi sürü balığında ikişer üçer çıkar. Taşta takılır, dört yem ister.', kanca: 4, hiz: 1.07, takil: 1.9 },
  },
  yaylitek: {
    kisa: { ad: 'Kısa köstek', not: 'İğne yayın yanında, dağılan yemin tam içinde.' },
    mantar: { ad: 'Mantarlı', not: 'Mantar yemi yayın üstünde kaldırır, dipteki ufaklar daha az yer.', harami: 1.7, hiz: 0.95 },
  },
  capari: {
    bes: { ad: '5 iğneli', not: 'Dolaşmaz, balığı kolay alırsın. Yeni başlayana uygun.' },
    uc: { ad: '7 iğneli', not: 'Sürüye denk gelince üçer dörder çıkar. Beşliden biraz çok takılır.', kanca: 7, hiz: 1.08, takil: 1.9 },
    sekiz: { ad: '10 iğneli', not: 'Kalabalık sürüde beşer altışar çıkar. Taşta çok takılır, dolu gelince ağırdır.', kanca: 10, hiz: 1.15, takil: 2.4 },
  },
  spin: {
    floro: { ad: 'Misina uç', not: 'Suda görünmez, sahte yem rahat yüzer.' },
    celik: { ad: 'Çelik tel uç', not: 'Lüfer gibi dişli balık kesemez. Berrak suda ürkek balık teli görür.', ...CELIK },
  },
  atcek: {
    floro: { ad: 'Misina uç', not: 'Suda görünmez, sahte yem rahat oynar.' },
    celik: { ad: 'Çelik tel uç', not: 'Lüfer gibi dişli balık kesemez. Berrak suda ürkek balık teli görür.', ...CELIK },
  },
};
export const cesitSirasi = (takim) => Object.keys(CESITLER[takim] ?? {});
export const cesitId = (takim, id) => (CESITLER[takim]?.[id] ? id : cesitSirasi(takim)[0] ?? '');
export const cesitBilgi = (takim, id) => CESITLER[takim]?.[cesitId(takim, id)] ?? {};
// akinti: 0-1 · serbest yem durgun suda ürkek balığı kandırır, sert akıntıda ana ipe dolanır; çelik teli ürkek balık görür
export const cesitIstah = (c, urkek, akinti) => (c.serbest ? (1 + 0.35 * urkek) * (1 - 0.45 * Math.min(1, Math.max(0, akinti - 0.35) / 0.4)) : 1) * (1 - (c.gorunur ?? 0) * urkek);
// hedef balığa ve suya en uyan bağlanış
export function cesitOner(takim, { urkek = 0, disli = false, akinti = 0, kaya = false } = {}) {
  const l = CESITLER[takim]; if (!l) return '';
  if (l.celik) return disli ? 'celik' : 'floro';
  if (l.uzun && cesitIstah(l.uzun, urkek, akinti) > 1.12) return 'uzun';
  return l.ikili && !kaya && urkek < 0.3 ? 'ikili' : cesitSirasi(takim)[0];
}
