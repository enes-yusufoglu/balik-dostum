// Kamışın kendine özgü biçimi: sapın yapısı, ek yeri, dip tapası ve yükteki huyu
// Sap ölçüleri metredir, kamışın dibinden sayılır. Makine yatağı (0.15 - 0.34) hepsinde aynı yerde durur ki el ve makine oynamasın
const SAPLAR = {
  duz: { ad: 'düz köpük sap', alt: [[-0.02, 0.17, 0.0165, 0.018]], on: [0.33, 0.12, 0.0125, 0.016], tapa: 'duz' },
  eskiSap: { ad: 'ip sarılı ahşap sap', alt: [[-0.02, 0.17, 0.0155, 0.0175]], on: [0.33, 0.06, 0.012, 0.0145], tapa: 'pirinc', sarim: 5 },
  mantarUzun: { ad: 'ince uzun mantar sap', alt: [[-0.1, 0.25, 0.0128, 0.0138]], on: [0.33, 0.17, 0.0095, 0.0132], tapa: 'mantar', dilim: 0.021 },
  mantarAyrik: { ad: 'bölmeli mantar sap', alt: [[-0.1, -0.02, 0.0135, 0.0165], [0.07, 0.15, 0.0142, 0.0118]], on: [0.33, 0.055, 0.0095, 0.013], tapa: 'mantar', dilim: 0.016 },
  ayrik: { ad: 'bölmeli köpük sap', alt: [[-0.1, -0.03, 0.013, 0.0165], [0.06, 0.15, 0.0148, 0.012]], on: [0.33, 0.055, 0.0095, 0.0135], tapa: 'duz' },
  minik: { ad: 'kısa hafif sap', alt: [[-0.04, 0.005, 0.0105, 0.0138], [0.1, 0.15, 0.0128, 0.0105]], on: [0.33, 0.03, 0.0078, 0.0118], tapa: 'ince' },
  guc: { ad: 'uzun dipli güç sapı', alt: [[-0.12, 0.17, 0.0155, 0.0172]], on: [0.33, 0.17, 0.0135, 0.0185], tapa: 'iri' },
  agir: { ad: 'kalın ahşap dipli güç sapı', alt: [[-0.12, 0.17, 0.0165, 0.0185]], on: [0.33, 0.2, 0.016, 0.0215], tapa: 'yuva', onKopuk: true },
};
// ek: 'tek' tek parça, 'iki' ortadan geçme, 'cek' iç içe çekmeli (teleskopik); yazılmayan kamış iki parça sayılır
const OZEL = {
  eski: { sap: 'eskiSap', ek: 'iki' }, sparrow: { sap: 'duz' }, diputun: { sap: 'guc' }, catbot: { sap: 'ayrik' }, alivio: { sap: 'duz' }, vengbot: { sap: 'duz', ek: 'cek' }, catspin: { sap: 'duz', ek: 'cek' },
  sam27: { sap: 'mantarUzun' }, sam30: { sap: 'mantarUzun' }, lrfust: { sap: 'mantarAyrik' }, spin: { sap: 'mantarAyrik' }, vengspin: { sap: 'mantarAyrik' }, agir: { sap: 'agir', ek: 'tek' }, jigyavas: { sap: 'ayrik', ek: 'tek' }, jig: { sap: 'guc', ek: 'tek' },
};
const TUR = { dip: 'duz', sam: 'mantarUzun', lrf: 'minik', spin: 'ayrik', jig: 'guc' };
export function kamisBicim(K, id) {
  const o = OZEL[id] ?? {};
  return { ...SAPLAR[o.sap ?? TUR[K.tur] ?? 'duz'], ek: o.ek ?? 'iki' };
}
export const EK_ADI = { tek: 'tek parça', iki: 'iki parça', cek: 'iç içe çekmeli' };
// Yükteki huy. tas: iğneyi oturtma, yut: balığın kafa atışını yutma (iğnenin ağızda kalması), ses: savurunca çıkan sesin tizliği
export const HUY = {
  hizli: { tas: 1.05, yut: 0.9, yazi: 'İğneyi sert oturtur; balık kafa atarken gevşeklik affetmez.' },
  orta: { tas: 1, yut: 1, yazi: 'Hem iğneyi oturtur hem balığın kafa atışını karşılar.' },
  yavas: { tas: 0.94, yut: 1.14, yazi: 'Boydan boya eğilip kafa atışını yutar; uzakta iğneyi biraz geç oturtur.' },
};
export const huyu = (K) => HUY[K.aksiyon] ?? HUY.orta;
