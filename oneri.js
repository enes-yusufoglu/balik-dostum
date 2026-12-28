// "Bu balığı tutmak istiyorsan şu takım": tür ve hedef kiloya göre takım önerisi. Saf hesap, node ile ölçülür.
import { TURLER, TAKIMLAR, KAMISLAR, MAKINELER, MISINALAR, KOSTEKLER, IGNELER, kamisUygun, kapali } from './turler.js';
import { takimGucu } from './takim.js';
import { cesitOner } from './cesit.js';

const kamisKg = (k) => 5.9 * k.guc ** 2;
const makineKg = (m) => 7 * m.drag ** 1.8;
const ipKg = (m) => m.kg * (m.tip === 'ip' ? 1 : 1.1);
const enAz = (tablo, kg, gerek) => { const l = Object.keys(tablo).sort((a, b) => kg(tablo[a]) - kg(tablo[b])); return l.find((k) => kg(tablo[k]) >= gerek) ?? l.at(-1); };
const IPLER = Object.fromEntries(Object.entries(MISINALAR).filter(([, m]) => m.tip === 'ip')); // tekne avında örgü ip
const ASIL = { spin: 'spin', samandira: 'sam' }; // takımın asıl kamışı
const cekim = (t) => 0.6 + 0.35 * t.guc; // takim.js yukOrani ile aynı
// türün iri örneği: önerilen takım bunu rahat taşır
export const hedefKilo = (id) => { const [a, b] = TURLER[id].kg; return a + (b - a) * 0.6; };
// bu takımla rahat getirilen en iri balık (kg)
export const rahatKilo = (id, kamis, makine, misina, kostek, igne) => 0.9 * takimGucu(kamis, makine, misina, kostek, igne).kg / cekim(TURLER[id]);

// türün durduğu yere uyan takımlar, tercih sırasıyla
function takimlar(id, yem) {
  const t = TURLER[id], dipte = t.derin >= 0.6;
  if (yem === 'tuy') return ['capari'];
  if (yem === 'rapala' || yem === 'kasik') return ['spin'];
  if (yem === 'silikon' || yem === 'jig' || yem === 'zoka') return ['atcek'];
  if (!dipte) return ['samandira', 'daldirma'];
  if (yem === 'hamur') return ['yaylitek'];
  return hedefKilo(id) >= 4 ? ['daldirma'] : t.urkek >= 0.6 ? ['surgulu', 'dip'] : hedefKilo(id) < 0.3 ? ['uclu'] : ['dip', 'daldirma'];
}
// sahip: yalnız eldeki parçalardan kurulan takım için süzgeç
const suz = (t, ad, sahip) => { const l = Object.entries(t).filter(([k]) => sahip(ad, k) && !kapali(ad, k)); return l.length ? Object.fromEntries(l) : t; };
export const baglanisOner = (id, takim, su) => cesitOner(takim, { urkek: TURLER[id].urkek, disli: !!TURLER[id].disli, ...su });
export function takimOner(id, sahip = () => true, yemVar = () => true) {
  const RAFTA = suz(KAMISLAR, 'kamis', sahip);
  const t = TURLER[id], kilo = hedefKilo(id), gerek = kilo * cekim(t) / 0.9;
  let en = null;
  for (const [yem, deger] of Object.entries(t.yem)) takimlar(id, yem).forEach((takim, i) => {
    if (kapali('yem', yem) || kapali('takim', takim) || !TAKIMLAR[takim].yem.includes(yem)) return;
    const eksik = (sahip('takim', takim) ? 0 : 1) + (yemVar(yem) ? 0 : 0.5);
    let uygun = Object.keys(RAFTA).filter((k) => (ASIL[takim] ? KAMISLAR[k].tur === ASIL[takim] : kamisUygun(KAMISLAR[k], takim)));
    const elde = uygun.length > 0; if (!elde) uygun = Object.keys(RAFTA);
    const yeten = uygun.filter((k) => kamisKg(KAMISLAR[k]) >= gerek).sort((a, b) => KAMISLAR[b].hassas - KAMISLAR[a].hassas);
    const kamis = yeten[0] ?? uygun.sort((a, b) => KAMISLAR[b].guc - KAMISLAR[a].guc)[0];
    const puan = deger - i * 0.05 - (yeten.length ? 0 : 0.6) - (elde ? 0 : 0.8) - eksik;
    if (!en || puan > en.puan) en = { puan, yem, takim, kamis };
  });
  const { yem, takim, kamis } = en;
  return { id, kilo, yem, takim, kamis, makine: enAz(suz(MAKINELER, 'makine', sahip), makineKg, gerek), misina: enAz(suz(suz(IPLER, 'misina', sahip) === IPLER && !Object.keys(IPLER).some((k) => sahip('misina', k)) ? MISINALAR : IPLER, 'misina', sahip), ipKg, gerek),
    kostek: enAz(suz(KOSTEKLER, 'kostek', sahip), (k) => k.kg, t.disli ? Math.max(gerek, 8) : gerek),
    igne: enAz(suz(IGNELER, 'igne', sahip), (k) => Math.min(k.kg, k.cok / kilo * gerek), gerek) };
}
