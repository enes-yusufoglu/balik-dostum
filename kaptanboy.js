// Güverteye gelen balığa kaptanın lafı: türün gerçek boyuna göre. Ufağa "takoz" denmez, irisi de sıradan geçmez.
import { TURLER } from './turler.js';
import { boyCm, kucukMu } from './para.js';

const UFAK = ['al_ufak', 'al_ufak2', 'al_ufak3', 'al_ufak4'], ORTA = ['al_orta2', 'al_orta3', 'sevin1', 'sevin3', 'sevin5', 'sevin6', 'sevin7'];
// [şundan küçükse, basamak, sözler]; ölçü tür başına kilo ya da boy
const KG = {
  cipura: [[0.12, 'ufak', ['al_ilidaki1', 'al_ilidaki2']], [0.25, 'ufak', ['al_lidaki', 'al_lidaki2', 'al_lidaki3', 'al_lidaki4']], [0.5, 'ufak', ['al_klidaki1', 'al_klidaki2', 'al_klidaki3']], [1, 'orta', ['al_cupra1', 'al_cupra2', 'al_cupra3']], [1.5, 'iri', ['al_cipura', 'al_cipura2', 'al_cipura3']], [99, 'iri', ['al_alyanak1', 'al_alyanak2']]],
  sinarit: [[1.2, 'ufak', ['al_ksinarit1']], [99, 'iri', ['al_sinarit', 'al_sinarit2']]],
  mercan: [[0.5, 'ufak', ['al_kmercan1', 'al_mercan']], [1.2, 'orta', ['al_mercan', 'al_orta1']], [99, 'iri', ['al_mercan2']]],
  akya: [[6, 'ufak', ['al_kakya1']], [99, 'iri', ['al_akya', 'al_akya2']]],
  barbun: [[0.06, 'ufak', ['al_kbarbun1']], [0.18, 'orta', ['al_barbun']], [99, 'iri', ['al_barbun2', 'al_barbun']]],
  tekir: [[0.06, 'ufak', UFAK], [99, 'orta', ORTA]],
  sargoz: [[0.25, 'ufak', ['al_ksargoz1']], [99, 'orta', ['al_sargoz', 'al_sargoz2']]],
  karagoz: [[0.2, 'ufak', ['al_kkaragoz1']], [99, 'orta', ['al_karagoz1', 'al_karagoz2']]],
};
const CM = {
  levrek: [[40, 'ufak', ['al_ispendek1', 'al_ispendek2']], [58, 'orta', ['al_levrek', 'al_orta1']], [999, 'iri', ['al_levrek2', 'al_levrek3']]],
  lufer: [[16, 'ufak', ['al_cinekop1']], [23, 'ufak', ['al_sarikanat1']], [35, 'orta', ['al_lufer', 'al_lufer2']], [999, 'iri', ['al_kofana1']]],
  palamut: [[32, 'ufak', ['al_cingene1']], [60, 'orta', ['al_palamut', 'al_palamut2']], [999, 'iri', ['al_torik1']]],
};
// { basamak: 'yasak' | 'ufak' | 'orta' | 'iri', l: uyan sözler }
export function boyTepki(tur, kilo) {
  const T = TURLER[tur]; if (!T) return null; const cm = boyCm(tur, kilo);
  if (kucukMu(tur, cm)) return { basamak: 'yasak', l: ['kucuk1', 'kucuk2', 'kucuk3', 'kucuk4'] };
  const olcu = KG[tur] ? kilo : cm, c = (KG[tur] ?? CM[tur])?.find(([u]) => olcu < u); if (c) return { basamak: c[1], l: c[2] };
  const oran = (kilo - T.kg[0]) / (T.kg[1] - T.kg[0]);
  if (kilo < 0.25 || oran < 0.12) return { basamak: 'ufak', l: UFAK };
  return oran > 0.4 && kilo > 1 ? { basamak: 'iri', l: ['sevin2', 'sevin4'] } : { basamak: 'orta', l: kilo > 0.4 && kilo < 2 ? ['al_orta1', ...ORTA] : ORTA };
}
