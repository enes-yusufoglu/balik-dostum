// Osman Kaptan'ın işleri: aynı anda üç iş; bitince ödül verilir, yerine yenisi gelir. Seviye arttıkça defterden yeni sayfa açılır.
import { TURLER } from './turler.js';
import { para, tl } from './para.js';
import { kayit } from './kayit.js';

const KOLAY = ['isparoz', 'kupes', 'izmarit', 'istavrit', 'melanur', 'karagoz', 'sarpa', 'hani', 'yazili'], ORTA = ['cipura', 'kefal', 'mirmir', 'barbun', 'tekir', 'sarigoz', 'sivriburun', 'sargoz', 'zargana', 'kolyoz'], ZOR = ['levrek', 'sinarit', 'mercan', 'eskina', 'lufer', 'palamut'];
const AD = () => 'balikdostum.is.' + (kayit.id ?? '');
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), biri = (l) => l[r(0, l.length - 1)];
const YAP = {
  tur(s) { const l = s >= 8 ? [...ORTA, ...ZOR] : s >= 4 ? [...KOLAY, ...ORTA] : KOLAY, t = biri(l), zor = ZOR.includes(t) ? 3 : ORTA.includes(t) ? 1.6 : 1, n = zor > 2 ? r(1, 2) : r(2, 4); return { t, n, tl: Math.round(n * zor * 45 / 10) * 10, xp: Math.round(n * zor * 12) }; },
  iri(s) { const g = [0.3, 0.5, 0.8, 1.2, 1.8, 2.5, 4][Math.min(6, Math.floor(s / 2.5))]; return { g, n: 1, tl: Math.round(80 + g * 130), xp: Math.round(25 + g * 25) }; },
  sat(s) { const n = 200 + Math.min(10, s) * 100; return { n, tl: Math.round(n * 0.3), xp: 25 + s * 4 }; },
  kesif() { return { n: 1, tl: 120, xp: 40 }; },
  cesit(s) { const n = s < 4 ? 3 : 4; return { n, l: [], tl: 50 * n, xp: 14 * n }; },
  gece(s) { return { n: s < 4 ? 2 : 3, tl: 150, xp: 40 }; },
  pati() { return { n: 1, tl: 60, xp: 20 }; },
};
const tamAd = (t) => (TURLER[t]?.ad ?? t).replace(/ \(.*/, '').toLocaleLowerCase('tr');
export const isYazi = (g) => ({
  tur: () => [`${g.n} ${tamAd(g.t)} tut`, 'Kaptan akşama misafir bekliyor.'], iri: () => [`${String(g.g).replace('.', ',')} kilodan büyük balık tut`, 'Kahvede laf açıldı, mahcup etme.'],
  sat: () => [`Halde ${tl(g.n)} satış yap`, 'Mazot parası çıksın.'], kesif: () => ['Yeni bir av noktası bul', 'Haritada soru işaretli yerlere git.'],
  cesit: () => [`${g.n} ayrı tür balık tut`, 'Çorbanın hası karışık balıktan olur.'], gece: () => [`Gece ${g.n} balık tut`, 'Gece balığı başkadır.'], pati: () => ['Kediye ya da köpeğe balık ver', 'Limanın muhtarları acıktı.'],
}[g.k]?.() ?? ['', '']);
export const isBalik = (g) => (g.k === 'tur' ? g.t : null);
// defter: kaptanın kendi ağzından; [seviye, başlık, yazı]
export const DEFTER = [
  [1, 'Bozkırdan denize', 'Dedem Özbekistan’dan gelmiş. İzmir’de vapurdan inince suya bakmış, bu kadar suyu kim döktü demiş. Bir daha da ayrılmamış başından.'],
  [2, 'İlk kürek', 'Altı yaşındaydım. Babam küreği elime verdi, çek dedi. Avucum su topladı, ağlamadım. O gün bir kupez tuttum, bir hafta anlattım.'],
  [3, 'Teknenin adı', 'Bu tekne babamdan kaldı. Kırk küsur senelik. Adını değiştir diyen çok oldu. Teknenin adı değişmez, uğuru kaçar.'],
  [5, 'Büyük lodos', 'Doksanlarda bir lodos patladı, dalga köprüüstünü aştı. Üç saat burnu dalgaya tuttum. Döndüğümde hanım rıhtımdaydı. Hiç konuşmadı, çay koydu.'],
  [7, 'Kaçan sinarit', 'Taş Burun’da bir sinarit bindi. Kırk dakika. Tam kepçeye geldi, gözüme baktı, misinayı kesti gitti. Hâlâ onu ararım.'],
  [9, 'Hüseyin’le küslük', 'Hüseyin’le bir mera yüzünden iki sene konuşmadık. Bir gece motoru sustu, telsizden beni çağırdı. Çektim getirdim. O merayı şimdi beraber avlarız.'],
  [12, 'Kızlar', 'Büyüğü öğretmen oldu. Küçüğü dümene geçti, benden iyi tutar. Bir gün bu tekne onun. Daha kendisine söylemedim.'],
  [15, 'Fazlasını alma', 'Babam derdi ki: deniz ambar değil, komşu. Komşudan her gün tencere istenmez. Küçüğü bırak, seneye büyüğünü alırsın.'],
  [18, 'Babamın kerterizi', 'Defterin arasında babamın el yazısı var: minareyi çınara getir, burnu fenere kapat. Haritada yazmaz. Sana gösterdim, sende kalsın.'],
  [20, 'Dümen sende', 'Artık anlatacak bir şey kalmadı, hepsini gördün. Balığı iğneye ben değil, sen takıyorsun. Ben biraz oturayım. Dümen sende.'],
];
// günün avı: gerçek takvim gününden çıkar, o gün herkese aynı iş gelir
const gunNo = () => Math.floor((Date.now() + 3 * 3600e3) / 864e5);
const GUNLUK = [...['istavrit', 'isparoz', 'karagoz', 'melanur', 'kupes'].map((t) => ({ k: 'tur', t, n: 3 })), ...['cipura', 'sargoz', 'mirmir', 'kolyoz'].map((t) => ({ k: 'tur', t, n: 2 })), { k: 'cesit', n: 4 }, { k: 'iri', g: 0.4, n: 1 }, { k: 'gece', n: 3 }, { k: 'sat', n: 400 }];
const gunIsi = (gun) => ({ ...GUNLUK[(gun * 5) % GUNLUK.length], y: 0, l: [], tl: 150, xp: 40 });
export function gorevKur({ bildir, S }) {
  let v = null, sahip = null; const dinle = new Set();
  const yeni = (haric = []) => { const s = para.seviye, l = Object.keys(YAP).filter((k) => !haric.includes(k) && (k !== 'gece' || s >= 2) && (k !== 'iri' || s >= 2)), k = biri([...l, ...(l.includes('tur') ? ['tur', 'tur'] : [])]); return { k, y: 0, ...YAP[k](s) }; };
  const sakla = () => { try { localStorage.setItem(AD(), JSON.stringify(v)); } catch { /* gizli pencere */ } dinle.forEach((f) => f()); };
  const gunAl = () => { const d = gunNo(); if (v.g?.gun !== d || !Number.isFinite(v.g.y)) v.g = { gun: d, y: 0, l: [], tamam: false }; const g = gunIsi(d); g.y = v.g.y; g.l = Array.isArray(v.g.l) ? v.g.l : []; g.tamam = !!v.g.tamam; return g; };
  function gunOlay(k, o) {
    const g = gunAl(); if (g.tamam) return; let n = 0;
    if (k === 'balik') { if (g.k === 'tur' && g.t === o.t) n = o.n ?? 1; if (g.k === 'iri' && o.kg >= g.g) n = 1; if (g.k === 'gece' && o.gece) n = o.n ?? 1; if (g.k === 'cesit' && !g.l.includes(o.t)) { g.l.push(o.t); n = 1; } } else if (g.k === k) n = o.n ?? 1;
    if (!n) return; v.g.y = Math.min(g.n, g.y + n); v.g.l = g.l;
    if (v.g.y >= g.n) { v.g.tamam = true; para.kazan(g.tl); const s = para.ogren(g.xp); setTimeout(() => { bildir(`Günün avı tamam: ${isYazi(g)[0]}. ${tl(g.tl)} ve ${g.xp} puan senin.${s ? ` Seviye ${s} oldun!` : ''}`, 5); S.para(); }, 4600); }
  }
  const al = () => {
    if (v && sahip === AD()) return v; sahip = AD();
    try { v = JSON.parse(localStorage.getItem(sahip)); } catch { v = null; }
    if (!v || !Array.isArray(v.l)) v = { l: [], b: 0, d: 0 };
    v.l = v.l.filter((g) => g && YAP[g.k] && g.n > 0 && Number.isFinite(g.tl) && Number.isFinite(g.y) && (g.k !== 'tur' || TURLER[g.t])).slice(0, 3); v.b = Number(v.b) || 0; v.d = Number(v.d) || 0;
    while (v.l.length < 3) v.l.push(yeni(v.l.map((g) => g.k).filter((k) => k !== 'tur')));
    return v;
  };
  function ilerle(g, n) { if (g.y >= g.n) return; g.y = Math.min(g.n, g.y + n); if (g.y >= g.n) setTimeout(() => { bildir(`İş bitti: ${isYazi(g)[0]}. Ödülünü İşler sayfasından al.`, 5); S.para(); }, 4200); }
  return {
    get liste() { return al().l; }, get gunun() { al(); return gunAl(); }, get biten() { return al().b; }, get hazir() { return al().l.filter((g) => g.y >= g.n).length; },
    get yeniSayfa() { const n = DEFTER.filter((d) => d[0] <= para.seviye).length; return Math.max(0, n - al().d); }, okundu() { al().d = DEFTER.filter((d) => d[0] <= para.seviye).length; sakla(); },
    olay(k, o = {}) {
      al(); gunOlay(k, o);
      for (const g of al().l) {
        if (k === 'balik') { if (g.k === 'tur' && g.t === o.t) ilerle(g, o.n ?? 1); if (g.k === 'iri' && o.kg >= g.g) ilerle(g, 1); if (g.k === 'gece' && o.gece) ilerle(g, o.n ?? 1); if (g.k === 'cesit' && !g.l?.includes(o.t)) { (g.l ??= []).push(o.t); ilerle(g, 1); } }
        else if (g.k === k) ilerle(g, o.n ?? 1);
      }
      sakla();
    },
    odul(i) { const g = al().l[i]; if (!g || g.y < g.n) return null; para.kazan(g.tl); const s = para.ogren(g.xp); v.b++; v.l[i] = yeni(v.l.filter((x) => x !== g).map((x) => x.k).filter((k) => k !== 'tur')); sakla(); return { ...g, seviye: s }; },
    degis(i) { if (!al().l[i]) return; v.l[i] = yeni([v.l[i].k]); sakla(); },
    dinle(f) { dinle.add(f); },
  };
}
