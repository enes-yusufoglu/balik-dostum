// Enerji: ayakta olta beklemek, iri balık çekmek ve koşmak yorar; oturmak dinlendirir, ranzada uyumak çok daha çabuk. Oyun kapalıyken değişmez. Aç karnına güç çabuk dolmaz.
// 40'ın üstünde hiçbir etkisi yoktur; altında balık biraz ağır gelir, makara biraz yavaş döner.
import { TOK } from './para.js';

const AD = 'balik-enerji', $ = (k) => document.getElementById(k), sin = (v, a, b) => Math.max(a, Math.min(b, v));
export const enerjiRenk = (v) => (v < 20 ? '#e2574c' : v < 40 ? '#f0913a' : '#4cc777');
const DK = { uyku: 95, otur: 18, oturOlta: 8, bos: 5, olta: -1.6, kosu: -9, dalga: -1.5 }; // dakikada kaç puan

export function enerjiKur({ para, bildir, kolay }) {
  let v = 100, dedi = 0, sakT = 0, cizT = 0, sonYaz = '';
  try { const [n, t] = JSON.parse(localStorage.getItem(AD)) ?? []; if (Number.isFinite(n) && Number.isFinite(t)) v = sin(n, 5, 100); } catch { /* yeni gün, taze kol */ }
  const satir = document.createElement('div'); satir.className = 'gSat'; satir.dataset.ad = 'Enerji'; satir.id = 'enerjiSat'; satir.innerHTML = '<div class="cubuk"><div id="enerjiDolu"></div></div>'; $('mucadele').append(satir);
  const stil = document.createElement('style'); stil.textContent = `#enerjiDolu{height:100%;border-radius:inherit;transition:width .3s} #kovaHap .s5{display:flex;align-items:center;gap:7px;justify-content:flex-end;font-size:12.5px} #kovaHap .s5 u{display:block;width:74px;height:6px;border-radius:4px;background:#ffffff26;overflow:hidden;text-decoration:none} #kovaHap .s5 u i{display:block;height:100%;border-radius:4px} body.dokun #kovaHap .s5{font-size:11.5px;gap:5px} body.dokun #kovaHap .s5 u{width:50px}`; document.head.append(stil);
  const tavan = () => (para.tok < TOK.cokAc ? 55 : para.tok < TOK.ac ? 80 : 100);
  const yorgun = () => sin((40 - v) / 40, 0, 1);
  return {
    get v() { return v; }, set v(n) { v = sin(n, 0, 100); }, get tavan() { return tavan(); }, get yorgun() { return yorgun(); },
    // makarayı çeviren kol ve balığın gözde büyümesi
    get kol() { return 1 - 0.18 * yorgun(); },
    etki: (z) => { const y = yorgun(); return y ? { ...z, guc: z.guc * (1 + 0.1 * y), pencere: z.pencere * (1 - 0.12 * y), dinc: z.dinc * (1 - 0.1 * y) } : z; },
    // d: { balik: kg ya da 0, gerilim, sariyor, oturuyor, olta, kosu, dalga }
    guncelle(dt, d) {
      if (!(dt > 0)) return;
      let h;
      if (d.balik) h = -60 * (0.05 + Math.min(2.4, d.balik ** 0.6) * (0.06 + 0.24 * sin(d.gerilim, 0, 1.2)) + (d.sariyor ? 0.03 : 0)) * (d.oturuyor ? 0.55 : 1);
      else h = d.uyku ? DK.uyku : d.kosu ? DK.kosu : d.oturuyor ? (d.olta ? DK.oturOlta : DK.otur) : (d.olta ? DK.olta : DK.bos) + (d.dalga > 0.6 ? DK.dalga : 0);
      if (h < 0) h *= kolay() ? 0.5 : 1; else { if (para.tok < TOK.ac) h *= para.tok < TOK.cokAc ? 0.4 : 0.65; if (v >= tavan()) h = 0; }
      v = sin(v + h * dt / 60, 0, 100);
      if ((sakT += dt) > 10) { sakT = 0; try { localStorage.setItem(AD, JSON.stringify([Math.round(v), Date.now()])); } catch { /* yer yok */ } }
      if ((cizT += dt) > 0.3) { cizT = 0; const y = Math.round(v) + '%' + enerjiRenk(v); if (y !== sonYaz) { sonYaz = y; const e = $('enerjiDolu'); e.style.width = v + '%'; e.style.background = enerjiRenk(v); } }
      const b = v < 15 ? 2 : v < 38 ? 1 : 0;
      if (b > dedi && !d.balik) { dedi = b; bildir(b === 2 ? 'Kolun tutmuyor artık. Alt kattaki ranzada uyu ya da otur, soluklan.' : para.tok < TOK.ac ? 'Yoruldun, karnın da aç. Bir şeyler ye, biraz otur.' : 'Yoruldun. Otur, oltanı oradan da tutarsın.', 4.5); }
      else if (dedi && v > 70) { dedi = 0; bildir('Dinlendin, kolun yerine geldi.', 2.5); }
    },
    yazi: () => `<u><i style="width:${Math.round(v)}%;background:${enerjiRenk(v)}"></i></u>`,
    anlat: () => ['Enerjin %' + Math.round(v), 'Ayakta beklemek, koşmak ve iri balık çekmek yorar. Oturunca toparlanırsın, alt kattaki ranzada uyursan bir dakikada dinlenirsin.', para.tok < TOK.ac ? 'Karnın aç: enerjin tam dolmaz.' : v < 40 ? 'Yorgunken balık ağır gelir, makara yavaş döner.' : ''],
  };
}
