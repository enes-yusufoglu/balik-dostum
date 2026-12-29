// Meranın babası: her merada herkesin bildiği, kimsenin çıkaramadığı tek bir iri balık. Yalnız kendi yerinde ve kendi vaktinde yem yer.
import { kayit } from './kayit.js';
import { para, tl } from './para.js';
import { MERALAR } from './turler.js';

export const BABALAR = {
  foca: { tur: 'sinarit', ad: 'Reis', kilo: 9.2, cm: 88, nokta: 'Kırık dip', vakit: ['sabah', 'gunduz'], ne: 'gündüz', yem: 'kalamar ya da sardalya', odul: 1200,
    soz: 'Kırık dipte bir sinarit yatar, adına Reis deriz. Üç kişinin kamışını aldı benim gördüğüm.', geldi: 'Buralarda dikkat et. Reis’in kapısının önündeyiz.', tut: 'Vay vay vay. Reis bu, tanırım ben bunu. Elini öpeyim, koca balık.' },
  tasburun: { tur: 'levrek', ad: 'Boz Paşa', kilo: 5.6, cm: 78, nokta: 'Dalyan ağzı', vakit: ['sabah', 'batim'], ne: 'sabah ve akşam alacasında', yem: 'canlı mamun ya da çimçim', odul: 900,
    soz: 'Dalyan ağzında bir levrek gezer, sırtı bozarmış. Boz Paşa. Alacada çıkar, gün yükseldi mi yok olur.', geldi: 'Ses etme şimdi. Boz Paşa bu suda dolanıyordur.', tut: 'Boz Paşa’yı aldın ha! Kahvede kimse inanmaz, fotoğrafını çek.' },
  kazikli: { tur: 'cipura', ad: 'Altınkaş', kilo: 3.4, cm: 57, nokta: 'Çam burnu', vakit: ['batim', 'gece'], ne: 'akşam ve gece', yem: 'yengeç ya da midye', odul: 900,
    soz: 'Çam burnunda takoz gibi bir çupra var. Alnındaki sarısı fener gibi parlar, Altınkaş derler. Yengecin kabuğunu bırakır, içini yer.', geldi: 'Burası Altınkaş’ın yeri. Yengecin varsa şimdi tak.', tut: 'Altınkaş bu. Takoza bak takoza, maşallah. Ben otuz senedir uğraşıyorum bununla.' },
  didim: { tur: 'lahoz', ad: 'Kovuk Dede', kilo: 11.2, cm: 93, nokta: 'Uçak batığı', vakit: ['gunduz', 'batim'], ne: 'gündüz ve akşam', yem: 'kalamar ya da sardalya', odul: 1300,
    soz: 'Batığın kanadının altında yaşlı bir lahoz oturur. Kovuk Dede. Yemi alır almaz deliğine girer, dipten kaldıramazsan geçmiş olsun.', geldi: 'Batığın üstündeyiz. Kovuk Dede aşağıda bizi dinliyor.', tut: 'Kovuk Dede’yi deliğinden çıkardın. Helal olsun, bileğine sağlık.' },
  bodrum: { tur: 'akya', ad: 'Kamçı', kilo: 22.5, cm: 132, nokta: 'Pınar batığı', vakit: ['sabah', 'gunduz'], ne: 'gündüz', yem: 'sardalya ya da kalamar', odul: 1800,
    soz: 'Pınar batığında bir akya var, vurdu mu misinayı kamçı gibi öttürür. Adı oradan. Makaran boşsa hiç bulaşma.', geldi: 'Kamçı’nın suyundayız. Kalaman ayarlı mı, bir bak.', tut: 'Kamçı bu, Kamçı! Kolun kopmadı mı senin? Böylesini ben de az gördüm.' },
  kusadasi: { tur: 'tranca', ad: 'Kızıl Ağa', kilo: 10.4, cm: 84, nokta: 'Boğaz yarı', vakit: ['sabah', 'gunduz'], ne: 'gündüz', yem: 'kalamar ya da sardalya', odul: 1300,
    soz: 'Boğazın yarında, seksen metrede bir trança yatar. Kızıl Ağa derler. Dipten ilk on metreyi alırsan gerisi kolay.', geldi: 'Altımız derin. Kızıl Ağa’nın katındayız.', tut: 'Kızıl Ağa bu! Seksen metreden koca balığı getirdin, kolların sağ olsun.' },
  karaburun: { tur: 'eskina', ad: 'Davulcu', kilo: 2.45, cm: 57, nokta: 'Eşkina kovuğu', vakit: ['batim', 'gece'], ne: 'akşam ve gece', yem: 'karides ya da mamun', odul: 900,
    soz: 'Kovukta bir eşkina var. Gece karnını davul gibi gümletir, tekneden duyulur. Davulcu deriz ona.', geldi: 'Kulak ver. Davulcu’nun kovuğunun üstündeyiz.', tut: 'Davulcu’yu susturdun demek! Bunun kafasındaki taşı sakla, uğurdur.' },
};
const BEKLE = { tut: 3 * 864e5, birak: 864e5 }; // tutulunca üç gün, denize bırakılınca ertesi gün yine yerindedir

export function babaKur({ bildir, S, seviye, koy, kaldir }) {
  let v = null, sahip = null, sonra = 0, ara = 0, o = null, kavga = false, ipucu = {}, sus = 0;
  const AD = () => 'balikdostum.baba.' + (kayit.id ?? '');
  const al = () => { if (v && sahip === AD()) return v; sahip = AD(); try { v = JSON.parse(localStorage.getItem(sahip)); } catch { v = null; } return (v = v && typeof v === 'object' && !Array.isArray(v) ? v : {}); };
  const sakla = () => { try { localStorage.setItem(AD(), JSON.stringify(v)); } catch { /* gizli pencere */ } };
  const kaptan = (s, sure = 7, gec = 0) => setTimeout(() => bildir('Kaptan: ' + s, sure), gec);
  const yeri = (m) => MERALAR[m].noktalar.find((n) => n.ad === BABALAR[m].nokta);
  const evde = (m) => !(al()[m]?.don > Date.now());
  return {
    al: (m) => al()[m] ?? null, evde, get say() { return Object.keys(BABALAR).filter((m) => al()[m]?.n).length; }, toplam: Object.keys(BABALAR).length,
    get obek() { return o; },
    // oltadaki: iğnedeki balık ya da null. mesgul: söz kesilmesin diye bekletir
    guncelle(dt, { mera, x, z, vakit, oltadaki, mesgul, obekler }) {
      sus -= dt;
      if (oltadaki?.baba && !kavga) { kavga = oltadaki; kaptan(`Bu o! ${BABALAR[mera]?.ad ?? oltadaki.ad}! Sakın acele etme, yorulsun.`, 5); S.uyari(); }
      else if (kavga && oltadaki !== kavga) {
        if (!kavga.tutuldu) { const b = BABALAR[mera], k = (al()[mera] ??= {}); k.kac = (k.kac ?? 0) + 1; sakla(); if (b) kaptan(k.kac > 1 ? `${b.ad} yine gitti. ${k.kac} oldu, unutmuyor o.` : `Gitti ${b.ad}. Üzülme, kimlerden kaçtı o. Takımını sağlamlaştır, yine gel.`, 6, 3600); }
        kavga = false;
      }
      if ((ara -= dt) > 0) return; ara = 1;
      const b = BABALAR[mera]; if (o && !obekler.includes(o)) { o = null; sonra = Date.now() + 6e5; } // odada başkası tuttu: hemen geri gelmez
      if (!b) return;
      const n = yeri(mera), var_ = evde(mera) && b.vakit.includes(vakit);
      if (var_ && !o && Date.now() > sonra) o = koy({ id: b.tur, kilo: b.kilo, cm: b.cm, x: n.x, z: n.z, r: n.r });
      else if (!var_ && o && !kavga) { kaldir(o); o = null; }
      if (mesgul || kavga || sus > 0 || Math.hypot(n.x - x, n.z - z) > n.r + 16 || !evde(mera)) return;
      const k = mera + (var_ ? '1' : '0'); if (ipucu[k]) return; ipucu[k] = 1; sus = 25;
      if (var_) kaptan(`${b.geldi} Suyu önce yemle, en sevdiği ${b.yem}.`, 8); else kaptan(`${b.soz} ${b.ne[0].toLocaleUpperCase('tr') + b.ne.slice(1)} gelmek lazım.`, 9);
    },
    tutuldu(mera, balik) {
      const b = BABALAR[mera]; if (!b || !balik.baba) return; balik.tutuldu = true; o = null; sonra = 0;
      const k = (al()[mera] ??= {}), ilk = !k.n; k.n = (k.n ?? 0) + 1; k.t = Date.now(); k.kg = balik.kilo; k.don = Date.now() + BEKLE.tut; sakla();
      const odul = ilk ? b.odul : Math.round(b.odul / 3); para.kazan(odul); const s = para.ogren(ilk ? 250 : 80); S.para();
      kaptan(b.tut, 7, 1800); setTimeout(() => bildir(`Meranın babası: ${b.ad} · +${tl(odul)}`, 5), 9000); if (s) setTimeout(() => seviye?.(s), 14500);
    },
    birakildi(mera, balik) {
      const b = BABALAR[mera]; if (!b || !balik.baba) return; const k = (al()[mera] ??= {}); k.don = Date.now() + BEKLE.birak; k.sal = (k.sal ?? 0) + 1; sakla();
      para.ogren(120); kaptan(`İyi ettin. ${b.ad} yarın yine yerinde olur. Balıkçılık biraz da budur.`, 7, 3200);
    },
  };
}
