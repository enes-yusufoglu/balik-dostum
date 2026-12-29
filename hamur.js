// Hamur kovası: yaylı kurşunun yayına sıkılan hamur. İğnedeki yeme göre katkısı değişir, dipte beş dakikada dağılır, bitince kovadan yeniden sıkılır.
// koku: turler.js KOVA türü. Eski sürümler de bu türleri bilir, odada ayrı bir şey gönderilmez.
export const HAMUR = {
  sade: { ad: 'Sade hamur', koku: 'hamur', not: 'kefal, kupes, sarpa sever' },
  peynirli: { ad: 'Peynirli ekmek hamuru', koku: 'ekmek', not: 'melanur ve kefal sever' },
  karidesli: { ad: 'Karidesli hamur', koku: 'karides', not: 'mırmır, barbun, mercan sever' },
  midyeli: { ad: 'Midyeli hamur', koku: 'yengec', not: 'çupra, sargoz, karagöz sever' },
  sardalyali: { ad: 'Sardalyalı hamur', koku: 'sardalya', not: 'yırtıcı balık sever' },
};
const UYAN = { hamur: 'sade', karides: 'karidesli', mamun: 'karidesli', cimcim: 'karidesli', kurt: 'karidesli', midye: 'midyeli', sulunez: 'midyeli', yengec: 'midyeli', sardalya: 'sardalyali', hamsi: 'sardalyali', kalamar: 'sardalyali', ahtapot: 'sardalyali' };
export const uyanHamur = (yem) => UYAN[yem] ?? 'sade';
export const HAMUR_SURE = 300; // saniye: dipte tamamen dağılması
export function hamurKur({ stok, harca }) {
  let d = 1, k = 'sade', siz = 0, elle = false;
  return {
    get d() { return d; }, get k() { return k; }, get ad() { return HAMUR[k].ad; }, get dolu() { return d > 0.05; },
    // ilk sıkışta iğnedeki yeme uyanı sıkar, yay doluyken her sıkışta sıradaki hamura geçer
    sik(yem, oto) {
      const l = Object.keys(HAMUR), dolu = d > 0.9; if (oto && d > 0.15) return null;
      let y = dolu && elle ? l[(l.indexOf(k) + 1) % l.length] : uyanHamur(yem);
      const var_ = stok() > 0; if (!var_) y = 'sade'; if (dolu && y === k) return { ad: HAMUR[k].ad, not: HAMUR[k].not, ayni: true };
      if (var_) harca(); d = 1; k = y; siz = 0; elle = true; return { ad: HAMUR[k].ad, not: HAMUR[k].not, kaptan: !var_, kalan: stok() };
    },
    // dipte dağılır: { m, koku } dönerse o kadar koku suya karışır; bitti: yay az önce boşaldı
    dagil(dt) {
      if (d <= 0) return null; const m = Math.min(d, dt / HAMUR_SURE); d -= m; siz += m; const bitti = d <= 0;
      if (siz <= 0.004 && !bitti) return null; const s = siz; siz = 0; return { m: s, koku: HAMUR[k].koku, bitti };
    },
  };
}
