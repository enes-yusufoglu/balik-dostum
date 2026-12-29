// Gezi defteri: kıyıdaki yapıların ve denizin sürprizlerinin yanına varınca damga basılır, kaptan oranın hikâyesini anlatır.
import { kayit } from './kayit.js';
import { para } from './para.js';
import { MERALAR } from './turler.js';
import { kerterizler } from './yapilar.js';
import { SAHA } from './iskele.js';

const SOZ = {
  'foca:Foça': 'Foça adını kıyısında yatan foklardan almış. Rahmetli babam ağdaki balığı onlarla paylaşırdı, kızmazdı.',
  'foca:Yel değirmenleri': 'Bunlar bizim ilçenin elektriğini çevirir. Kanat hızlandıysa imbat patlamıştır. Ben sabah ona bakar çıkarım.',
  'foca:Fener': 'Fenerin çakarını say. Her fenerin sayısı başkadır, siste nerede olduğunu ondan bilirsin.',
  'tasburun:Yel değirmenleri': 'Güller hızlı döndü mü demir tutmaz burada. Dönmüyorsa keyfine bak, deniz çarşaftır.',
  'tasburun:Taş köy': 'Bu köyün taşını kayıkla taşımışlar. Duvarı kalın yapmışlar, yazın içi serin olur.',
  'tasburun:Fener': 'Babam gece dönüşü bu feneri görünce motoru yavaşlatırdı. Eve geldik demekti.',
  'kazikli:Balıkçı köyü': 'Burada kahvede kimse kimseye balığın yerini söylemez. Güler geçer. Sen de sorma.',
  'kazikli:Fener': 'Dolunayda balık naz yapar. Fenerin dibi karanlıktır, orada bir şansın olur.',
  'kazikli:Yel değirmenleri': 'Kanadının bir ucu benim tekneden uzun. Getirirken yolu genişletmişlerdi, köy ayağa kalktıydı.',
  'didim:Didim': 'Eskiden burada üç beş ev vardı. Şimdi yazın adım atacak yer kalmıyor. Kışı güzeldir, kışın gel.',
  'didim:Apollon Tapınağı': 'Apollon’un evi. Yüzlerce yıl uğraşmışlar, yine de bitirememişler. Fal sormaya dünyanın öbür ucundan gelirlermiş.',
  'didim:Yel değirmenleri': 'Bakımcısı Rıza, tepeye asansörle çıkar. Rüzgâr kesilince iner bizimle balığa gelir.',
  'bodrum:Bodrum Kalesi': 'Şövalyeler yapmış. İçi şimdi batıklardan çıkan testiyle, camla dolu. Süngerciler bulmuş çoğunu.',
  'bodrum:Bodrum': 'Eskiden sünger çıkarılırdı burada. Evler hep beyaz, kapılar mavi. Hiç bozmamışlar.',
  'bodrum:Yel değirmenleri': 'İki koyun arasında dururlar, iki yandan da rüzgâr alırlar. Gece tepesindeki kırmızıdan yolunu bulursun.',
  'bodrum:Fener': 'Bu fenerin önü akıntılıdır. Tekneyi başına buyruk bırakma, alır götürür.',
  'kusadasi:Fener': 'Boğazın karşısı Sisam. Geceleyin bizim fenerle onların ışığı karışır, haritaya bakmadan geçme.',
  'kusadasi:Yel değirmenleri': 'Bunların durduğunu pek görmedim. Boğaz rüzgârı kısar kısar, burada bırakır.',
  'karaburun:Fener': 'Karaburun’u dönen gemiler hep bu feneri arar. Dedem derdi ki, bunu gördün mü yarı yol bitmiştir.',
  'karaburun:Yel değirmenleri': 'Karaburun’un poyrazı meşhurdur. Boşuna dikmediler bunları buraya.',
  flamingo: 'Allı turna derler bizde. Gediz’in ağzında yuva yaparlar. Karidesten alır o pembeyi.',
  caretta: 'Caretta. Hangi kumda doğduysa yumurtlamaya oraya döner. Motoru yavaşlat, ürkütme.',
  yunus: 'Yunus geldi mi içim açılır. Balığı kaçırır ama kızılmaz. Denizin çocuğudur o.',
  kusak: 'Yağmurdan sonra çıktı mı hava döner. Altından geçilmez, onu da çocukken denedik.',
};
const DENIZ = [['flamingo', 'Flamingo sürüsü', 'Çok seyrek. Foça ve Kazıklı, sabah ya da akşamüstü'], ['caretta', 'Caretta', 'Çok seyrek. Didim ve Bodrum, sakin sığ su'], ['yunus', 'Yunus sürüsü', 'Seyrek. Kıyıdan açık, derin su'], ['kusak', 'Gökkuşağı', 'Yağmur dinerken']];
export const DAMGALAR = [...Object.keys(MERALAR).flatMap((m) => kerterizler(m).map((k) => ({ no: m + ':' + (k.tur === 'gul' ? 'Yel değirmenleri' : k.ad), ad: k.ad, yer: MERALAR[m].ad.split(' · ')[0], mera: m, tur: k.tur, x: k.x, z: k.z, uz: Math.max(105, Math.hypot(k.x, k.z) - SAHA + 48) }))), ...DENIZ.map(([no, ad, yer]) => ({ no, ad, yer, tur: no }))];
export const soz = (d) => SOZ[d.no] ?? '';
const CIZIM = {
  koy: '<path d="M8 40V28l8-7 8 7v12zM26 40V22l3-3 3 3v18M29 19v-6M34 40V30l7-6 7 6v10z"/>',
  gul: '<path d="M26 45l1.500-24h1L30 45zM28 20V5M28 20l13 8M28 20l-13 8"/><circle cx="28" cy="20" r="2.500"/>',
  fener: '<path d="M23 44l2-24h6l2 24zM23 20h10v-6H23zM22 14l6-5 6 5M37 16l9-3M37 19l9 3M19 16l-9-3M19 19l-9 3"/>',
  kale: '<path d="M8 43V18h4v4h4v-4h4v8h4v-3h8v3h4v-8h4v4h4v-4h4v25zM24 43v-8a4 4 0 018 0v8"/>',
  tapinak: '<path d="M9 21l19-9 19 9zM12 21v19M20 21v19M28 21v19M36 21v19M44 21v19M8 43h40"/>',
  flamingo: '<path d="M30 44V32M30 32c-9 1-14-4-12-9 3-5 14-5 17 0 3 5 0 9-5 9zM34 23c8-3 2-9 5-13 3-3 7 0 5 4l-3 1"/>',
  caretta: '<path d="M28 15c9 0 13 7 13 13s-5 12-13 12-13-6-13-12 4-13 13-13zM28 15c-4-6 4-6 0 0M17 20L8 15M39 20l9-5M18 36l-6 7M38 36l6 7M22 22l12 12M34 22L22 34"/>',
  yunus: '<path d="M8 34c5-15 20-20 32-10l8 1-6 4c-2 6-6 9-11 10 1-3 0-5-2-7-8-2-14-1-21 2zM26 19l4-7 2 9"/>',
  kusak: '<path d="M8 38a20 20 0 0140 0M14 38a14 14 0 0128 0M20 38a8 8 0 0116 0M6 43h44"/>',
};
const RENK = { koy: '#a5482f', gul: '#2b6c91', fener: '#b3342a', kale: '#7a5a23', tapinak: '#5b5488', flamingo: '#c74d76', caretta: '#3f7a43', yunus: '#256a9e', kusak: '#8a4aa0' };
export const damgaCiz = (d, var_) => { const r = var_ ? RENK[d.tur] : '#8d8264', a = var_ ? (d.no.length * 37 % 25) - 12 : 0; return `<svg viewBox="0 0 56 56" style="transform:rotate(${a}deg)" fill="none" stroke="${r}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" opacity="${var_ ? 1 : 0.4}"><circle cx="28" cy="28" r="26.5" ${var_ ? 'stroke-width="2.4"' : 'stroke-dasharray="3 5"'}/>${var_ ? '<circle cx="28" cy="28" r="23.4" stroke-width=".9"/>' : ''}<g transform="translate(28 28) scale(.74) translate(-28 -28)">${CIZIM[d.tur]}</g></svg>`; };

export function geziKur({ bildir, S, seviye }) {
  let v = null, sahip = null, ara = 0, sus = 0;
  const AD = () => 'balikdostum.gezi.' + (kayit.id ?? '');
  const al = () => { if (v && sahip === AD()) return v; sahip = AD(); try { v = JSON.parse(localStorage.getItem(sahip)); } catch { v = null; } return (v = v && typeof v === 'object' && !Array.isArray(v) ? v : {}); };
  function bas(d) {
    if (!d || al()[d.no]) return false; v[d.no] = Date.now(); try { localStorage.setItem(AD(), JSON.stringify(v)); } catch { /* gizli pencere */ }
    const hepsi = DAMGALAR.every((x) => v[x.no]), odul = hepsi ? 1000 : 40; para.kazan(odul); const s = para.ogren(hepsi ? 300 : 40); sus = 20; S.para();
    bildir(`Gezi damgası: ${d.ad} · +${odul} TL`, 4.2);
    setTimeout(() => bildir('Kaptan: ' + soz(d), 9), 4400);
    if (hepsi) setTimeout(() => bildir('Gezi defterin doldu! Kaptan 1.000 TL verdi.', 6), 13800); if (s) setTimeout(() => seviye?.(s), hepsi ? 20000 : 13800);
    return true;
  }
  return {
    var: (d) => al()[d.no] ?? 0, get say() { return DAMGALAR.filter((d) => al()[d.no]).length; }, toplam: DAMGALAR.length,
    // mesgul: oltada balık varken ya da pencere açıkken bekler
    guncelle(dt, { mera, x, z, mesgul, gorulen }) {
      if ((sus -= dt) > 0 || (ara -= dt) > 0 || mesgul) return; ara = 1;
      const k = DAMGALAR.find((d) => d.mera === mera && !al()[d.no] && Math.hypot(d.x - x, d.z - z) < d.uz); if (k) return void bas(k);
      const g = gorulen(); for (const d of DAMGALAR) if (!d.mera && g[d.no] && !al()[d.no]) return void bas(d);
    },
  };
}
